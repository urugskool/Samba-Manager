import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Compass,
  Crown,
  Drum,
  Edit3,
  Layers,
  Palette,
  Scroll,
  Users
} from 'lucide-react';
import { DivisionId, School } from '../types/carnaval';
import { ParadeScript } from '../services/paradeScriptService';
import {
  AiRoteiroCreativeMode,
  AiRoteiroSuggestion,
  RoteiroAiSuggestionService
} from '../services/roteiroAiSuggestionService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

interface AiRoteiroSuggestionsModalProps {
  school: School;
  division?: DivisionId;
  onApplyScript: (script: ParadeScript, conceptTitle: string) => void;
  onSendToManualEditor?: (script: ParadeScript) => void;
  onClose: () => void;
}

const CREATIVE_MODES: {
  id: AiRoteiroCreativeMode;
  label: string;
  description: string;
}[] = [
  {
    id: 'narrativa_imersiva',
    label: 'Narrativa Imersiva',
    description: 'Atmosfera teatral, simbologia densa e transição poética entre setores.'
  },
  {
    id: 'epico_monumental',
    label: 'Épico Monumental',
    description: 'Esculturas colossais, alto impacto plástico e grandiosidade de avenida.'
  },
  {
    id: 'raiz_comunidade',
    label: 'Raiz & Comunidade',
    description: 'Leitura direta, brilho popular e valorização do chão da agremiação.'
  }
];

type PreviewTab = 'visao_setores' | 'alegorias' | 'segmentos_alas';

export const AiRoteiroSuggestionsModal: React.FC<AiRoteiroSuggestionsModalProps> = ({
  school,
  division,
  onApplyScript,
  onSendToManualEditor,
  onClose
}) => {
  const effectiveDiv = division || school.division;
  const schoolCtx = useMemo(
    () => RoteiroAiSuggestionService.extractSchoolRoteiroContext(school, effectiveDiv),
    [school, effectiveDiv]
  );

  const [creativeMode, setCreativeMode] = useState<AiRoteiroCreativeMode>('narrativa_imersiva');
  const [enredoTitle, setEnredoTitle] = useState<string>(schoolCtx.enredoTitle);
  const [artisticDirective, setArtisticDirective] = useState<string>('');
  const [synopsisReference, setSynopsisReference] = useState<string>(schoolCtx.currentSynopsis);
  const [sambaLyricsReference, setSambaLyricsReference] = useState<string>(
    schoolCtx.currentSambaLyrics
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [curationSummary, setCurationSummary] = useState<string>('');
  const [suggestions, setSuggestions] = useState<AiRoteiroSuggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('visao_setores');
  const [editedJustificativa, setEditedJustificativa] = useState<string>('');
  const [generatedHistory, setGeneratedHistory] = useState<string[]>([]);

  const selectedSuggestion: AiRoteiroSuggestion | null = suggestions[selectedIndex] || null;

  useEffect(() => {
    if (selectedSuggestion) {
      setEditedJustificativa(selectedSuggestion.justificativaEnredo || '');
    }
  }, [selectedSuggestion]);

  const handleGenerate = async (avoidPrevious: boolean) => {
    if (!enredoTitle.trim() && !synopsisReference.trim()) {
      setErrorMessage(
        'Informe ao menos o título do enredo ou a sinopse para gerar concepções de roteiro.'
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const avoidConcepts = avoidPrevious
        ? Array.from(new Set([...generatedHistory, ...suggestions.map((s) => s.conceptTitle)]))
        : [];

      const response = await RoteiroAiSuggestionService.requestAiRoteiroSuggestions({
        school,
        division: effectiveDiv,
        creativeMode,
        enredoTitle: enredoTitle.trim() || schoolCtx.enredoTitle,
        artisticDirective: artisticDirective.trim(),
        synopsisReference: synopsisReference.trim(),
        sambaLyricsReference: sambaLyricsReference.trim(),
        avoidConcepts
      });

      setCurationSummary(response.curationSummary || '');
      setSuggestions(response.suggestions);
      setSelectedIndex(0);
      setPreviewTab('visao_setores');
      setGeneratedHistory((prev) =>
        Array.from(new Set([...prev, ...response.suggestions.map((s) => s.conceptTitle)]))
      );
    } catch (err: any) {
      setErrorMessage(
        err?.message || 'Não foi possível gerar sugestões de roteiro com IA no momento.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdoptScript = () => {
    if (!selectedSuggestion) return;
    const script = RoteiroAiSuggestionService.buildParadeScriptFromAiSuggestion(
      school,
      selectedSuggestion,
      {
        justificativaEnredo: editedJustificativa.trim() || selectedSuggestion.justificativaEnredo,
        status: 'confirmado'
      },
      effectiveDiv
    );
    onApplyScript(script, selectedSuggestion.conceptTitle);
    onClose();
  };

  const handleOpenManualEditor = () => {
    if (!selectedSuggestion || !onSendToManualEditor) return;
    const draftScript = RoteiroAiSuggestionService.buildParadeScriptFromAiSuggestion(
      school,
      selectedSuggestion,
      {
        justificativaEnredo: editedJustificativa.trim() || selectedSuggestion.justificativaEnredo,
        status: 'rascunho'
      },
      effectiveDiv
    );
    onSendToManualEditor(draftScript);
    onClose();
  };

  const getStageLabel = (stage: string) => {
    if (stage === 'abertura') return 'Abertura';
    if (stage === 'encerramento') return 'Apoteose';
    return 'Desenvolvimento';
  };

  const reg = schoolCtx.regulationSummary;

  return (
    <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 animate-fadeIn">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-6xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-800 bg-slate-900/90 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Curadoria de Roteiro com IA
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 normal-case font-medium">
                Livro Abre-Alas ({reg.governingBody})
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white truncate">
              {cleanSchoolName(school)} — Concepções de Desfile
            </h2>
            <p className="text-xs text-slate-400">
              {reg.divisionLabel} · {reg.venueName} ·{' '}
              <span className="tabular-nums">{reg.alegoriasCount} alegorias</span>
              {reg.tripesCount > 0 ? (
                <>
                  {' '}
                  · <span className="tabular-nums">{reg.tripesCount} tripés</span>
                </>
              ) : null}{' '}
              · <span className="tabular-nums">{reg.ritmistasCount} ritmistas</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer shrink-0"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Left Column: Briefing */}
          <div className="lg:col-span-4 p-5 space-y-4 bg-slate-950">
            <div className="space-y-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
                Briefing do Livro Abre-Alas
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                A IA lê o enredo, a sinopse e o samba-enredo para conceber 3 roteiros completos
                respeitando o regulamento da {reg.governingBody}.
              </p>
            </div>

            {/* Enredo Title */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-300">
                Enredo de Referência
              </label>
              <input
                type="text"
                value={enredoTitle}
                onChange={(e) => setEnredoTitle(e.target.value)}
                placeholder="Título do enredo oficial da escola"
                className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Creative Mode */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-300">
                Linha Estética do Desfile
              </label>
              <div className="space-y-1.5">
                {CREATIVE_MODES.map((mode) => {
                  const active = creativeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setCreativeMode(mode.id)}
                      className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${
                        active
                          ? 'bg-amber-500/10 border-amber-500/60 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{mode.label}</span>
                        {active && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {mode.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Artistic Directive */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-300">
                Diretriz Visual ou Cenográfica{' '}
                <span className="text-slate-500 font-normal">(opcional)</span>
              </label>
              <input
                type="text"
                value={artisticDirective}
                onChange={(e) => setArtisticDirective(e.target.value)}
                placeholder="Ex: Paleta em ouro velho e índigo, abre-alas com água e espelhos..."
                className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Synopsis Reference */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-300">
                  Sinopse Oficial
                </label>
                <div className="flex items-center gap-2 text-[11px]">
                  {schoolCtx.currentSynopsis && (
                    <button
                      type="button"
                      onClick={() => setSynopsisReference(schoolCtx.currentSynopsis)}
                      className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                    >
                      Puxar atual
                    </button>
                  )}
                  {synopsisReference && (
                    <button
                      type="button"
                      onClick={() => setSynopsisReference('')}
                      className="text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>
              <textarea
                rows={4}
                value={synopsisReference}
                onChange={(e) => setSynopsisReference(e.target.value)}
                placeholder="Cole ou revise a sinopse oficial que guiará os setores, alas e alegorias..."
                className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 leading-relaxed resize-y"
              />
            </div>

            {/* Samba Reference */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-300">
                  Samba-Enredo de Referência{' '}
                  <span className="text-slate-500 font-normal">(opcional)</span>
                </label>
                <div className="flex items-center gap-2 text-[11px]">
                  {schoolCtx.currentSambaLyrics && (
                    <button
                      type="button"
                      onClick={() => setSambaLyricsReference(schoolCtx.currentSambaLyrics)}
                      className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                    >
                      Puxar atual
                    </button>
                  )}
                  {sambaLyricsReference && (
                    <button
                      type="button"
                      onClick={() => setSambaLyricsReference('')}
                      className="text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>
              <textarea
                rows={3}
                value={sambaLyricsReference}
                onChange={(e) => setSambaLyricsReference(e.target.value)}
                placeholder="Se já houver samba definido, os versos orientam as bossas da bateria e o ritmo dos setores..."
                className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 leading-relaxed resize-y"
              />
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGenerate(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>
                  {isLoading
                    ? 'Elaborando 3 Concepções...'
                    : 'Gerar 3 Propostas de Roteiro com IA'}
                </span>
              </button>

              {suggestions.length > 0 && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleGenerate(true)}
                  className="w-full py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-slate-200 border border-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Gerar mais 3 concepções inéditas</span>
                </button>
              )}
            </div>

            {/* Real Error Banner */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 space-y-2">
                <div className="flex items-start gap-2 text-xs text-red-200">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{errorMessage}</p>
                </div>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleGenerate(false)}
                  className="text-[11px] font-bold text-red-300 hover:text-white underline cursor-pointer"
                >
                  Tentar novamente
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Curated Proposals & Immersive Preview */}
          <div className="lg:col-span-8 p-5 sm:p-6 bg-slate-950/60 space-y-5">
            {isLoading && (
              <div className="min-h-[380px] flex flex-col items-center justify-center text-center space-y-3 p-6">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
                </div>
                <div className="space-y-1 max-w-md">
                  <h4 className="text-sm font-black text-white">
                    Desenhando o Livro Abre-Alas na {reg.venueName}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Estruturando 3 propostas distintas com setores dramatúrgicos, Comissão de Frente,
                    Abre-Alas, alegorias, fantasias de alas, Baianas e bossas da Bateria...
                  </p>
                </div>
              </div>
            )}

            {!isLoading && suggestions.length === 0 && (
              <div className="min-h-[380px] flex flex-col items-center justify-center text-center space-y-4 p-6 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
                <Scroll className="w-9 h-9 text-amber-400/80" />
                <div className="space-y-1.5 max-w-md">
                  <h4 className="text-base font-black text-white">
                    Pronto para conceber o Roteiro Oficial
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ajuste o briefing ao lado e clique em{' '}
                    <strong className="text-slate-200">Gerar 3 Propostas de Roteiro com IA</strong>.
                    Você poderá comparar cada concepção visual, revisar a justificativa e adotar o
                    roteiro direto no Livro Abre-Alas — preservando todos os custos já salvos no
                    Barracão.
                  </p>
                </div>
              </div>
            )}

            {!isLoading && suggestions.length > 0 && selectedSuggestion && (
              <div className="space-y-5">
                {/* Curation Summary */}
                {curationSummary && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block mb-1">
                      Nota Curatorial da Direção de Carnaval
                    </span>
                    {curationSummary}
                  </div>
                )}

                {/* 3 Selectable Proposal Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {suggestions.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={`${item.conceptTitle}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer space-y-2.5 ${
                          isSelected
                            ? 'bg-slate-900 border-amber-400 ring-1 ring-amber-400/40'
                            : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono font-black uppercase text-amber-400">
                            Proposta 0{idx + 1}
                          </span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                        </div>

                        <div>
                          <div className="text-xs font-black text-white leading-snug line-clamp-2">
                            {item.conceptTitle}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                            {item.aestheticStyle}
                          </div>
                        </div>

                        {/* Palette Swatches */}
                        {item.colorPalette && item.colorPalette.length > 0 && (
                          <div className="flex items-center gap-1.5 pt-0.5">
                            {item.colorPalette.slice(0, 5).map((c, cIdx) => (
                              <span
                                key={`${c.hex}-${cIdx}`}
                                className="w-4 h-4 rounded-full border border-white/15 shrink-0"
                                style={{ backgroundColor: c.hex }}
                                title={`${c.name} (${c.hex})`}
                              />
                            ))}
                          </div>
                        )}

                        <div className="text-[10px] text-slate-500 tabular-nums pt-1 border-t border-slate-800/80">
                          {item.setores?.length || 4} setores · 1 Abre-Alas +{' '}
                          {item.alegorias?.length || 0} alegorias · {item.alasDestaque?.length || 0}{' '}
                          alas
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Proposal Dossier */}
                <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
                  {/* Proposal Title & Sub-tabs */}
                  <div className="px-4 pt-4 border-b border-slate-800 bg-slate-900/90 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-amber-400">
                          {selectedSuggestion.aestheticStyle}
                        </div>
                        <h3 className="text-base font-black text-white">
                          {selectedSuggestion.conceptTitle}
                        </h3>
                      </div>

                      {selectedSuggestion.colorPalette?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                          <Palette className="w-3.5 h-3.5 text-slate-500" />
                          {selectedSuggestion.colorPalette.slice(0, 4).map((c, i) => (
                            <span key={`${c.hex}-${i}`} className="inline-flex items-center gap-1">
                              <span
                                className="w-3 h-3 rounded-full border border-white/20"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                      <button
                        type="button"
                        onClick={() => setPreviewTab('visao_setores')}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                          previewTab === 'visao_setores'
                            ? 'border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>Visão & Setores ({selectedSuggestion.setores?.length || 0})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTab('alegorias')}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                          previewTab === 'alegorias'
                            ? 'border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          Alegorias & Abre-Alas ({1 + (selectedSuggestion.alegorias?.length || 0)})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTab('segmentos_alas')}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                          previewTab === 'segmentos_alas'
                            ? 'border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        <Crown className="w-3.5 h-3.5" />
                        <span>
                          Segmentos & Alas ({selectedSuggestion.alasDestaque?.length || 0})
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Preview Tab Content */}
                  <div className="p-4 sm:p-5 space-y-5 text-xs text-slate-300">
                    {/* SUBTAB 1: VISÃO & SETORES */}
                    {previewTab === 'visao_setores' && (
                      <>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-serif italic">
                          "{selectedSuggestion.editorialPitch}"
                        </p>

                        {/* 4-Sector Narrative Arc */}
                        <div className="space-y-2.5">
                          <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                            Caminho Dramatúrgico na Avenida
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {(selectedSuggestion.setores || []).map((sec) => (
                              <div
                                key={sec.sectorNumber}
                                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"
                              >
                                <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                  <span className="text-amber-400 tabular-nums">
                                    Setor 0{sec.sectorNumber}
                                  </span>
                                  <span className="text-slate-500">
                                    {getStageLabel(sec.narrativeStage)}
                                  </span>
                                </div>
                                <div className="text-xs font-black text-white leading-snug">
                                  {sec.title}
                                </div>
                                <p className="text-[11px] text-slate-300 leading-relaxed">
                                  {sec.resumoConceitual}
                                </p>
                                {sec.atmosphereNote && (
                                  <p className="text-[11px] text-amber-200/80 pt-1 border-t border-slate-800/80 italic">
                                    Atmosfera: {sec.atmosphereNote}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Editable Justificativa */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                              Justificativa do Enredo (editável antes de adotar)
                            </label>
                            <span className="text-[10px] text-slate-500">
                              Vai direto para o Livro Abre-Alas
                            </span>
                          </div>
                          <textarea
                            rows={4}
                            value={editedJustificativa}
                            onChange={(e) => setEditedJustificativa(e.target.value)}
                            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-amber-500 resize-y font-serif"
                          />
                        </div>

                        {/* Bibliografia */}
                        {selectedSuggestion.pesquisaBibliografica?.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-slate-800">
                            <div className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                              <span>Referências Bibliográficas & Documentais</span>
                            </div>
                            <ul className="space-y-1 text-[11px] text-slate-400 list-disc pl-4 font-serif">
                              {selectedSuggestion.pesquisaBibliografica.map((ref, i) => (
                                <li key={i}>{ref}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    )}

                    {/* SUBTAB 2: ALEGORIAS & ABRE-ALAS */}
                    {previewTab === 'alegorias' && (
                      <div className="space-y-3.5">
                        {[
                          { label: 'Carro Abre-Alas', item: selectedSuggestion.abreAlas },
                          ...(selectedSuggestion.alegorias || []).map((alg, idx) => ({
                            label:
                              idx === (selectedSuggestion.alegorias?.length || 1) - 1
                                ? `Alegoria ${idx + 2} (Apoteose)`
                                : `Alegoria ${idx + 2}`,
                            item: alg
                          }))
                        ]
                          .filter((entry) => Boolean(entry.item))
                          .map((entry, idx) => (
                            <div
                              key={`${entry.item.name}-${idx}`}
                              className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                                  {entry.label} · Setor 0{entry.item.sectorNumber || 1}
                                </span>
                              </div>
                              <h4 className="text-sm font-black text-white">{entry.item.name}</h4>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                {entry.item.defesaEnredo}
                              </p>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-[11px]">
                                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                                    Esculturas & Formas
                                  </span>
                                  <span className="text-slate-200">{entry.item.esculturas}</span>
                                </div>
                                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                                    Chassi & Arquitetura
                                  </span>
                                  <span className="text-slate-200">
                                    {entry.item.chassiOuModulos}
                                  </span>
                                </div>
                                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                                    Iluminação & Efeitos
                                  </span>
                                  <span className="text-slate-200">
                                    {entry.item.iluminacaoEEfeitos}
                                  </span>
                                </div>
                                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                                    Destaques & Adereços
                                  </span>
                                  <span className="text-slate-200">
                                    {entry.item.destaquesComposicoes} — {entry.item.aderecos}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* SUBTAB 3: SEGMENTOS & ALAS */}
                    {previewTab === 'segmentos_alas' && (
                      <div className="space-y-4">
                        {/* Comissão de Frente */}
                        {selectedSuggestion.comissaoDeFrente && (
                          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                            <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                              Comissão de Frente
                            </div>
                            <h4 className="text-sm font-black text-white">
                              {selectedSuggestion.comissaoDeFrente.nomeApresentacao}
                            </h4>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {selectedSuggestion.comissaoDeFrente.sinopseAcao}
                            </p>
                            <div className="text-[11px] text-slate-400">
                              <strong className="text-slate-200">Elemento cenográfico:</strong>{' '}
                              {selectedSuggestion.comissaoDeFrente.elementoCenografico}
                            </div>
                            {selectedSuggestion.comissaoDeFrente.atos?.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                                {selectedSuggestion.comissaoDeFrente.atos.map((ato, idx) => (
                                  <div
                                    key={idx}
                                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 space-y-1"
                                  >
                                    <div className="text-[10px] font-bold text-amber-300">
                                      {ato.ato}
                                    </div>
                                    <p className="text-[11px] text-slate-300 leading-snug">
                                      {ato.descricao}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* 1º Casal MSPB & Baianas & Velha Guarda */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {selectedSuggestion.casalMspb && (
                            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                              <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                                1º Casal de Mestre-Sala & Porta-Bandeira
                              </div>
                              <p className="text-[11px] text-slate-200">
                                {selectedSuggestion.casalMspb.fantasiaCasal}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                <strong className="text-slate-300">Guardiões:</strong>{' '}
                                {selectedSuggestion.casalMspb.fantasiaGuardioes}
                              </p>
                              <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                                {selectedSuggestion.casalMspb.defesaDanca}
                              </p>
                            </div>
                          )}

                          {selectedSuggestion.baianasConcept && (
                            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                              <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                                Ala das Baianas
                              </div>
                              <div className="text-xs font-black text-white">
                                {selectedSuggestion.baianasConcept.name}
                              </div>
                              <p className="text-[11px] text-slate-300">
                                {selectedSuggestion.baianasConcept.estruturaFantasia}
                              </p>
                              <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                                {selectedSuggestion.baianasConcept.defesaEnredo}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Bateria & Bossas */}
                        {selectedSuggestion.bateriaConcept && (
                          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-400">
                              <Drum className="w-3.5 h-3.5" />
                              <span>Bateria — {selectedSuggestion.bateriaConcept.name}</span>
                            </div>
                            <p className="text-[11px] text-slate-200">
                              <strong className="text-slate-400">Fantasia dos ritmistas:</strong>{' '}
                              {selectedSuggestion.bateriaConcept.fantasiaRitmistas}
                            </p>
                            <p className="text-[11px] text-slate-300">
                              {selectedSuggestion.bateriaConcept.particularidades}
                            </p>
                            {selectedSuggestion.bateriaConcept.bossas?.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {selectedSuggestion.bateriaConcept.bossas.map((b, idx) => (
                                  <div
                                    key={idx}
                                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 space-y-1"
                                  >
                                    <div className="text-[11px] font-bold text-white">
                                      Bossa {b.numero}: {b.nome}
                                    </div>
                                    <div className="text-[11px] text-amber-300 font-serif italic">
                                      "{b.trechoSamba}"
                                    </div>
                                    <div className="text-[10px] text-slate-400">
                                      Sinal: {b.sinal}
                                    </div>
                                    <p className="text-[11px] text-slate-300 leading-snug">
                                      {b.defesa}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Alas Temáticas */}
                        {selectedSuggestion.alasDestaque?.length > 0 && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-400">
                              <Users className="w-3.5 h-3.5" />
                              <span>
                                Alas Temáticas ({selectedSuggestion.alasDestaque.length})
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {selectedSuggestion.alasDestaque.map((ala, idx) => (
                                <div
                                  key={`${ala.name}-${idx}`}
                                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                                >
                                  <div className="text-[10px] font-bold text-slate-500 tabular-nums">
                                    Setor 0{ala.sectorNumber || 1}
                                  </div>
                                  <div className="text-xs font-black text-white">{ala.name}</div>
                                  <p className="text-[11px] text-slate-300 leading-snug">
                                    {ala.defesaEnredo}
                                  </p>
                                  <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                                    <strong className="text-slate-300">Fantasia:</strong>{' '}
                                    {ala.estruturaFantasia}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 sm:px-6 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {selectedSuggestion && onSendToManualEditor && (
              <button
                type="button"
                onClick={handleOpenManualEditor}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Ajustar no Editor Manual</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs transition cursor-pointer"
            >
              Fechar
            </button>
            <button
              type="button"
              disabled={!selectedSuggestion || isLoading}
              onClick={handleAdoptScript}
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Adotar Roteiro no Livro Abre-Alas</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
