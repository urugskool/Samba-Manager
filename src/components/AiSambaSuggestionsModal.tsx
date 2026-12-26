import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Loader2,
  Music,
  PenTool,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Users,
  Wand2,
  X
} from 'lucide-react';
import { DivisionId, School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AuthoredMelodyChoiceId,
  AuthoredSambaXRayReport,
  SambaEnredoDisputeState
} from '../types/sambaDispute';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { VenueEconomyService } from '../services/venueEconomyService';
import { ParadeScriptService } from '../services/paradeScriptService';
import { OriginalSambaComposer } from '../services/originalSambaComposer';
import { CustomSambaDraft, CustomSambaService } from '../services/customSambaService';
import {
  AiSambaCreativeMode,
  AiSambaSuggestion,
  SambaAiSuggestionService
} from '../services/sambaAiSuggestionService';

interface AiSambaSuggestionsModalProps {
  school: School;
  allSchools?: School[];
  division?: DivisionId;
  currentYear: number;
  currentSeasonMonth: SeasonMonthId;
  existingDispute?: SambaEnredoDisputeState;
  onComplete: (
    updatedSchool: School,
    report: AuthoredSambaXRayReport,
    newsPayload: { headline: string; newsBody: string; refrain: string }
  ) => void;
  onSendToManualStudio?: (draft: CustomSambaDraft) => void;
  onClose: () => void;
}

const CREATIVE_MODE_OPTIONS: Array<{
  id: AiSambaCreativeMode;
  title: string;
  description: string;
}> = [
  {
    id: 'fiel_ao_roteiro',
    title: 'Fiel ao Roteiro & Sinopse',
    description: 'Percorre os setores do desfile com alta precisão narrativa.'
  },
  {
    id: 'poetico_autoral',
    title: 'Poético & Autoral',
    description: 'Valoriza metáforas originais e desenho melódico técnico.'
  },
  {
    id: 'explosao_quadra',
    title: 'Explosão de Arquibancada',
    description: 'Foco em canto popular imediato e refrão vibrante na pista.'
  }
];

const MELODY_STYLE_OPTIONS: Array<{
  value: AuthoredMelodyChoiceId | 'auto';
  label: string;
}> = [
  { value: 'auto', label: 'Automático (IA varia as 3 propostas)' },
  { value: 'cadencia_classica', label: 'Cadência Clássica (Tom Maior)' },
  { value: 'melodia_ousada', label: 'Modulação Ousada (Tom Menor)' },
  { value: 'refrao_explosivo', label: 'Refrão Explosivo de Arquibancada' }
];

export const AiSambaSuggestionsModal: React.FC<AiSambaSuggestionsModalProps> = ({
  school,
  allSchools = [],
  division,
  currentYear,
  currentSeasonMonth,
  existingDispute,
  onComplete,
  onSendToManualStudio,
  onClose
}) => {
  const effectiveDivision = division || school.division;
  const schoolName = cleanSchoolName(school);
  const venue = useMemo(
    () => VenueEconomyService.getVenueProfile(effectiveDivision),
    [effectiveDivision]
  );

  const initialContext = useMemo(
    () => SambaAiSuggestionService.extractSchoolSambaContext(school, effectiveDivision),
    [school, effectiveDivision]
  );

  const currentScript = useMemo(() => {
    if (!school.currentEnredo) return null;
    try {
      return ParadeScriptService.getOrGenerateParadeScript(school, effectiveDivision);
    } catch {
      return null;
    }
  }, [school, effectiveDivision]);

  const [creativeMode, setCreativeMode] = useState<AiSambaCreativeMode>('fiel_ao_roteiro');
  const [musicalFocus, setMusicalFocus] = useState<string>('');
  const [melodyStyle, setMelodyStyle] = useState<AuthoredMelodyChoiceId | 'auto'>('auto');
  const [synopsisReference, setSynopsisReference] = useState<string>(
    initialContext.currentSynopsis
  );
  const [scriptReference, setScriptReference] = useState<string>(
    initialContext.currentScriptSummary
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [curationSummary, setCurationSummary] = useState<string>('');
  const [suggestions, setSuggestions] = useState<AiSambaSuggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const [editedTitles, setEditedTitles] = useState<Record<number, string>>({});
  const [editedComposers, setEditedComposers] = useState<Record<number, string>>({});
  const [editedLyrics, setEditedLyrics] = useState<Record<number, string>>({});
  const [generatedHistoryTitles, setGeneratedHistoryTitles] = useState<string[]>(
    initialContext.previousTitles
  );

  const canEnrollInDispute = !existingDispute || existingDispute.stage === 'inscricoes';
  const selectedSuggestion = suggestions[selectedIndex] || null;

  const selectedTitle = selectedSuggestion
    ? editedTitles[selectedIndex] ?? selectedSuggestion.title
    : '';
  const selectedComposers = selectedSuggestion
    ? editedComposers[selectedIndex] ?? selectedSuggestion.composers
    : '';
  const selectedLyrics = selectedSuggestion
    ? editedLyrics[selectedIndex] ?? selectedSuggestion.fullLyrics
    : '';

  const selectedDraft = useMemo(() => {
    if (!selectedSuggestion) return null;
    return SambaAiSuggestionService.buildCustomSambaDraftFromSuggestion(
      school,
      selectedSuggestion,
      {
        titleLabel: selectedTitle,
        composers: selectedComposers,
        freeLyrics: selectedLyrics
      }
    );
  }, [school, selectedSuggestion, selectedTitle, selectedComposers, selectedLyrics]);

  const selectedEvaluation = useMemo(() => {
    if (!selectedDraft) return null;
    return CustomSambaService.evaluateDraft(school, selectedDraft, allSchools, existingDispute);
  }, [school, selectedDraft, allSchools, existingDispute]);

  const selectedAudit = useMemo(() => {
    if (!selectedDraft || !school.currentEnredo) return null;
    return OriginalSambaComposer.auditLyricsAgainstEnredo(
      selectedDraft.freeLyrics,
      school.currentEnredo,
      currentScript
    );
  }, [selectedDraft, school.currentEnredo, currentScript]);

  const handleGenerate = async (avoidCurrentBatch = false) => {
    setErrorMessage(null);
    setIsLoading(true);

    const avoidTitles = Array.from(
      new Set([
        ...generatedHistoryTitles,
        ...(avoidCurrentBatch ? suggestions.map((s) => s.title) : [])
      ])
    ).filter(Boolean);

    try {
      const response = await SambaAiSuggestionService.requestAiSambaSuggestions({
        school,
        division: effectiveDivision,
        creativeMode,
        enredoTitle: initialContext.enredoTitle,
        musicalFocus: musicalFocus.trim(),
        melodyStyle,
        synopsisReference: synopsisReference.trim(),
        scriptReference: scriptReference.trim(),
        avoidTitles
      });

      setCurationSummary(response.curationSummary || '');
      setSuggestions(response.suggestions);
      setSelectedIndex(0);

      const nextTitles: Record<number, string> = {};
      const nextComposers: Record<number, string> = {};
      const nextLyrics: Record<number, string> = {};
      response.suggestions.forEach((item, idx) => {
        nextTitles[idx] = item.title;
        nextComposers[idx] = item.composers;
        nextLyrics[idx] = item.fullLyrics;
      });
      setEditedTitles(nextTitles);
      setEditedComposers(nextComposers);
      setEditedLyrics(nextLyrics);

      setGeneratedHistoryTitles((prev) =>
        Array.from(new Set([...prev, ...response.suggestions.map((s) => s.title)]))
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível gerar sugestões de samba-enredo no momento.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCommit = (mode: 'encomenda_direta' | 'inscrito_eliminatorias') => {
    if (!selectedDraft || !selectedEvaluation || selectedEvaluation.readinessIssue) return;

    const result =
      mode === 'encomenda_direta'
        ? CustomSambaService.commitDirectAuthoredSamba(
            school,
            selectedDraft,
            currentYear,
            currentSeasonMonth,
            allSchools
          )
        : CustomSambaService.enrollAuthoredSambaInDispute(
            school,
            selectedDraft,
            currentYear,
            currentSeasonMonth,
            allSchools
          );

    onComplete(result.updatedSchool, result.report, {
      headline: result.headline,
      newsBody: result.newsBody,
      refrain: result.refrain
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-samba-modal-title"
    >
      <div className="w-full max-w-6xl max-h-[92vh] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
              <Wand2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ai-samba-modal-title"
                className="text-lg font-black text-white tracking-tight truncate"
              >
                Composição de Samba-Enredo com IA
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {schoolName} · {venue.shortName} · Enredo "{initialContext.enredoTitle || 'Oficial'}"
                (sem alusivo)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Fechar sugestões de samba-enredo com IA"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Left Column: Briefing */}
          <div className="lg:col-span-5 p-5 sm:p-6 space-y-5 bg-slate-950">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Direção Criativa
              </div>
              <div className="grid grid-cols-1 gap-2">
                {CREATIVE_MODE_OPTIONS.map((mode) => {
                  const active = creativeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setCreativeMode(mode.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition cursor-pointer ${
                        active
                          ? 'bg-sky-500/10 border-sky-500/50 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{mode.title}</span>
                        {active && <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {mode.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Focus & Melody */}
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="ai-samba-focus"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5 mb-1.5"
                >
                  <Music className="w-3.5 h-3.5 text-sky-400" />
                  Diretriz Musical ou Ideia de Refrão (opcional)
                </label>
                <input
                  id="ai-samba-focus"
                  type="text"
                  value={musicalFocus}
                  onChange={(e) => setMusicalFocus(e.target.value)}
                  placeholder="Ex.: Destacar a força do tambor e fechar com clamor pela comunidade..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/60"
                />
              </div>

              <div>
                <label
                  htmlFor="ai-samba-melody"
                  className="block text-xs font-bold text-slate-200 mb-1.5"
                >
                  Perfil Melódico Preferido
                </label>
                <select
                  id="ai-samba-melody"
                  value={melodyStyle}
                  onChange={(e) =>
                    setMelodyStyle(e.target.value as AuthoredMelodyChoiceId | 'auto')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500/60"
                >
                  {MELODY_STYLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Synopsis Reference */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="ai-samba-synopsis-ref"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-sky-400" />
                  Sinopse do Enredo (Referência)
                </label>
                <div className="flex items-center gap-2">
                  {initialContext.currentSynopsis &&
                    synopsisReference !== initialContext.currentSynopsis && (
                      <button
                        type="button"
                        onClick={() => setSynopsisReference(initialContext.currentSynopsis)}
                        className="text-[11px] text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
                      >
                        Puxar atual
                      </button>
                    )}
                  {synopsisReference && (
                    <button
                      type="button"
                      onClick={() => setSynopsisReference('')}
                      className="text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>
              <textarea
                id="ai-samba-synopsis-ref"
                rows={4}
                value={synopsisReference}
                onChange={(e) => setSynopsisReference(e.target.value)}
                placeholder="Sinopse oficial do enredo que guiará a letra do samba..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 leading-relaxed focus:outline-none focus:border-sky-500/60 resize-y"
              />
            </div>

            {/* Script Reference */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="ai-samba-script-ref"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5 text-sky-400" />
                  Roteiro do Desfile (Setores e Alegorias)
                </label>
                <div className="flex items-center gap-2">
                  {initialContext.currentScriptSummary &&
                    scriptReference !== initialContext.currentScriptSummary && (
                      <button
                        type="button"
                        onClick={() => setScriptReference(initialContext.currentScriptSummary)}
                        className="text-[11px] text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
                      >
                        Puxar atual
                      </button>
                    )}
                  {scriptReference && (
                    <button
                      type="button"
                      onClick={() => setScriptReference('')}
                      className="text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>
              <textarea
                id="ai-samba-script-ref"
                rows={4}
                value={scriptReference}
                onChange={(e) => setScriptReference(e.target.value)}
                placeholder="Setores e alegorias oficiais que a letra deve narrar..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 leading-relaxed focus:outline-none focus:border-sky-500/60 resize-y"
              />
            </div>

            {/* Generate Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGenerate(false)}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Compondo 3 Sambas Originais...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Gerar 3 Sambas Originais com IA</span>
                  </>
                )}
              </button>

              {suggestions.length > 0 && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleGenerate(true)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
                  title="Compor 3 novas obras inéditas sem repetir títulos anteriores"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Mais 3 Inéditos</span>
                </button>
              )}
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 space-y-2">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <div className="font-bold text-rose-100">Falha na composição com IA</div>
                    <p className="mt-0.5 text-rose-200/90">{errorMessage}</p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleGenerate(false)}
                  className="text-xs font-bold text-rose-100 hover:text-white underline cursor-pointer"
                >
                  Tentar novamente
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Proposals & Inspection */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-950/60 flex flex-col">
            {suggestions.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400">
                  <Music className="w-7 h-7" />
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="text-base font-black text-white">
                    Pronto para compor o hino de "{initialContext.enredoTitle || 'seu enredo'}"
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    A IA lê o tema, a sinopse e os setores do roteiro ao lado para compor 3
                    sambas-enredo 100% originais (sem alusivo), com letra editável, direção
                    melódica e auditoria narrativa imediata.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-lg pt-2 text-left">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-sky-400">1. Sem Pré-Definições</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      3 letras inéditas compostas a partir do enredo atual.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-sky-400">2. Auditado ao Vivo</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Mede fidelidade a Tema, Sinopse e Setores em tempo real.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-sky-400">3. Pronto p/ Quadra</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Oficialize direto, inscreva na disputa ou ajuste no estúdio.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {curationSummary && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      Parecer da Curadoria Musical
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{curationSummary}</p>
                  </div>
                )}

                {/* 3 Proposal Selector Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {suggestions.map((item, idx) => {
                    const active = idx === selectedIndex;
                    const itemLyrics = editedLyrics[idx] ?? item.fullLyrics;
                    const itemAudit = school.currentEnredo
                      ? OriginalSambaComposer.auditLyricsAgainstEnredo(
                          itemLyrics,
                          school.currentEnredo,
                          currentScript
                        )
                      : null;

                    return (
                      <button
                        key={`${item.title}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-2 ${
                          active
                            ? 'bg-slate-900 border-sky-500/70 text-white'
                            : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <span>Obra {idx + 1}</span>
                            <span className="text-sky-400 truncate">{item.profileLabel}</span>
                          </div>
                          <div className="text-xs font-black text-white mt-1 leading-snug line-clamp-2">
                            {editedTitles[idx] ?? item.title}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                            {editedComposers[idx] ?? item.composers}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono tabular-nums">
                          <span className="text-slate-400">Fidelidade</span>
                          <span
                            className={`font-bold ${
                              (itemAudit?.overallCoverage ?? 75) >= 80
                                ? 'text-emerald-400'
                                : (itemAudit?.overallCoverage ?? 75) >= 65
                                ? 'text-amber-300'
                                : 'text-rose-400'
                            }`}
                          >
                            {itemAudit ? `${itemAudit.overallCoverage}%` : '--'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Proposal Dossier */}
                {selectedSuggestion && (
                  <div className="space-y-4">
                    {/* Title / Composers + Narrative Audit */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="space-y-1 block">
                          <span className="text-[11px] font-bold text-slate-400">
                            Título da Obra (editável)
                          </span>
                          <input
                            type="text"
                            value={selectedTitle}
                            onChange={(e) =>
                              setEditedTitles((prev) => ({
                                ...prev,
                                [selectedIndex]: e.target.value
                              }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white focus:outline-none focus:border-sky-400"
                          />
                        </label>
                        <label className="space-y-1 block">
                          <span className="text-[11px] font-bold text-slate-400">
                            Parceria de Compositores
                          </span>
                          <input
                            type="text"
                            value={selectedComposers}
                            onChange={(e) =>
                              setEditedComposers((prev) => ({
                                ...prev,
                                [selectedIndex]: e.target.value
                              }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-400"
                          />
                        </label>
                      </div>

                      <div className="text-xs text-slate-300 space-y-1 pt-1 border-t border-slate-800">
                        <div>
                          <strong className="text-sky-300">Recorte Original: </strong>
                          {selectedSuggestion.narrativeAngle}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          <strong className="text-slate-200">
                            Conexão com Tema, Sinopse e Roteiro:{' '}
                          </strong>
                          {selectedSuggestion.enredoConnectionNote}
                        </div>
                      </div>

                      {selectedAudit && selectedEvaluation && (
                        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                          <div className="flex flex-wrap items-center gap-3 text-slate-400">
                            <span>
                              Nota Técnica{' '}
                              <strong className="text-white">
                                {selectedEvaluation.ratings.overall}
                              </strong>
                            </span>
                            <span>
                              Tema <strong className="text-white">{selectedAudit.themeScore}%</strong>
                            </span>
                            <span>
                              Sinopse{' '}
                              <strong className="text-amber-300">
                                {selectedAudit.synopsisScore}%
                              </strong>
                            </span>
                            <span>
                              Roteiro{' '}
                              <strong className="text-emerald-400">
                                {selectedAudit.scriptScore}%
                              </strong>
                            </span>
                          </div>
                          <span className="font-bold text-emerald-400">
                            Cobertura {selectedAudit.overallCoverage}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Editable Full Lyrics */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="ai-selected-samba-lyrics"
                          className="text-xs font-bold text-white flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                          Letra Completa do Samba-Enredo (editável · sem alusivo)
                        </label>
                        {selectedLyrics !== selectedSuggestion.fullLyrics && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditedLyrics((prev) => ({
                                ...prev,
                                [selectedIndex]: selectedSuggestion.fullLyrics
                              }))
                            }
                            className="text-[11px] text-slate-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Restaurar original
                          </button>
                        )}
                      </div>
                      <textarea
                        id="ai-selected-samba-lyrics"
                        rows={11}
                        value={selectedLyrics}
                        onChange={(e) =>
                          setEditedLyrics((prev) => ({
                            ...prev,
                            [selectedIndex]: e.target.value
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-sky-500/60 resize-y"
                      />
                      {selectedEvaluation?.readinessIssue && (
                        <p className="text-[11px] text-amber-300">
                          {selectedEvaluation.readinessIssue}
                        </p>
                      )}
                    </div>

                    {/* Melodic Direction & Jury Notes */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                      <div>
                        <div className="text-[11px] font-bold text-slate-400">
                          Condução Melódica &amp; Bateria
                        </div>
                        <p className="text-slate-200 leading-relaxed mt-0.5">
                          {selectedSuggestion.melodicDirection}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-800">
                        <div className="text-[11px] font-bold text-slate-400">
                          Análise para o Júri
                        </div>
                        <p className="text-slate-300 leading-relaxed mt-0.5">
                          {selectedSuggestion.juryNotes}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {selectedDraft && onSendToManualStudio && (
              <button
                type="button"
                onClick={() => {
                  onSendToManualStudio(selectedDraft);
                  onClose();
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                title="Abrir esta obra no Estúdio Manual para ajustar decisões de risco e ver o comparativo detalhado com rivais"
              >
                <PenTool className="w-3.5 h-3.5 text-amber-400" />
                <span>Ajustar no Estúdio Manual</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition cursor-pointer"
            >
              Fechar
            </button>

            {canEnrollInDispute && (
              <button
                type="button"
                disabled={
                  !selectedDraft || Boolean(selectedEvaluation?.readinessIssue) || isLoading
                }
                onClick={() => handleCommit('inscrito_eliminatorias')}
                className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Inscrever nas Eliminatórias</span>
              </button>
            )}

            <button
              type="button"
              disabled={
                !selectedDraft || Boolean(selectedEvaluation?.readinessIssue) || isLoading
              }
              onClick={() => handleCommit('encomenda_direta')}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Oficializar Hino (Encomenda Direta)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
