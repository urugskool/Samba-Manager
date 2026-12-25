import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  Layers,
  Loader2,
  Palette,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Wand2,
  X
} from 'lucide-react';
import { DivisionId, Enredo, EnredoThemeType, School } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { ParadeScript } from '../services/paradeScriptService';
import { VenueEconomyService } from '../services/venueEconomyService';
import {
  AiEnredoCreativeMode,
  AiEnredoSuggestion,
  EnredoAiSuggestionService
} from '../services/enredoAiSuggestionService';

interface AiEnredoSuggestionsModalProps {
  school: School;
  division?: DivisionId;
  onApplyEnredoAndScript: (enredo: Enredo, script: ParadeScript) => boolean | void;
  onClose: () => void;
}

const THEME_GENRE_OPTIONS: Array<{ value: EnredoThemeType | 'auto'; label: string }> = [
  { value: 'auto', label: 'Automático (IA define a melhor vertente)' },
  { value: 'Cultural', label: 'Cultural' },
  { value: 'Histórico', label: 'Histórico' },
  { value: 'Afro-Brasileiro', label: 'Afro-Brasileiro' },
  { value: 'Indígena', label: 'Indígena' },
  { value: 'Social/Crítico', label: 'Social / Crítico' },
  { value: 'Folclore', label: 'Folclore' },
  { value: 'Fantasia/Lúdico', label: 'Fantasia / Lúdico' },
  { value: 'Homenagem', label: 'Homenagem' },
  { value: 'Ambiental/Ecológico', label: 'Ambiental / Ecológico' }
];

const CREATIVE_MODE_OPTIONS: Array<{
  id: AiEnredoCreativeMode;
  title: string;
  description: string;
}> = [
  {
    id: 'evoluir_sinopse_roteiro',
    title: 'Evoluir Sinopse & Roteiro',
    description: 'Reinterpreta e eleva o tema, sinopse e setores atuais.'
  },
  {
    id: 'explorar_do_zero',
    title: 'Partir do Tema',
    description: 'Cria 3 caminhos inéditos a partir da sua ideia-semente.'
  },
  {
    id: 'surpresa_autoral',
    title: 'Surpresa Autoral',
    description: '3 propostas originais sob medida para a identidade da escola.'
  }
];

const RISK_LABEL: Record<'baixo' | 'medio' | 'alto', { label: string; className: string }> = {
  baixo: { label: 'Risco Baixo', className: 'text-emerald-400' },
  medio: { label: 'Risco Moderado', className: 'text-amber-300' },
  alto: { label: 'Risco Ousado', className: 'text-rose-400' }
};

const STAGE_LABEL: Record<'abertura' | 'desenvolvimento' | 'encerramento', string> = {
  abertura: 'Abertura',
  desenvolvimento: 'Desenvolvimento',
  encerramento: 'Encerramento'
};

export const AiEnredoSuggestionsModal: React.FC<AiEnredoSuggestionsModalProps> = ({
  school,
  division,
  onApplyEnredoAndScript,
  onClose
}) => {
  const effectiveDivision = division || school.division;
  const venue = useMemo(
    () => VenueEconomyService.getVenueProfile(effectiveDivision),
    [effectiveDivision]
  );

  const initialContext = useMemo(
    () => EnredoAiSuggestionService.extractSchoolReferenceContext(school, effectiveDivision),
    [school, effectiveDivision]
  );

  const hasCurrentReference = Boolean(
    initialContext.currentTheme ||
      initialContext.currentSynopsis ||
      initialContext.currentScriptSummary
  );

  const [creativeMode, setCreativeMode] = useState<AiEnredoCreativeMode>(
    hasCurrentReference ? 'evoluir_sinopse_roteiro' : 'explorar_do_zero'
  );
  const [themeInput, setThemeInput] = useState<string>(initialContext.currentTheme);
  const [preferredGenre, setPreferredGenre] = useState<EnredoThemeType | 'auto'>(
    initialContext.currentGenre
  );
  const [synopsisReference, setSynopsisReference] = useState<string>(
    initialContext.currentSynopsis
  );
  const [scriptReference, setScriptReference] = useState<string>(
    initialContext.currentScriptSummary
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [curationSummary, setCurationSummary] = useState<string>('');
  const [suggestions, setSuggestions] = useState<AiEnredoSuggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [editedSynopses, setEditedSynopses] = useState<Record<number, string>>({});
  const [generatedHistoryTitles, setGeneratedHistoryTitles] = useState<string[]>(
    initialContext.previousTitles
  );

  const selectedSuggestion = suggestions[selectedIndex] || null;
  const selectedSynopsis = selectedSuggestion
    ? editedSynopses[selectedIndex] ?? selectedSuggestion.synopsis
    : '';
  const selectedCost = selectedSuggestion
    ? EnredoAiSuggestionService.computeProposalCost(
        effectiveDivision,
        selectedSuggestion.qualityBoost
      )
    : 0;
  const canAffordSelected = school.budget >= selectedCost;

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
      const response = await EnredoAiSuggestionService.requestAiSuggestions({
        school,
        division: effectiveDivision,
        creativeMode,
        themeInput: themeInput.trim(),
        preferredGenre,
        synopsisReference: synopsisReference.trim(),
        scriptReference: scriptReference.trim(),
        avoidTitles
      });

      setCurationSummary(response.curationSummary || '');
      setSuggestions(response.suggestions);
      setSelectedIndex(0);

      const initialEdits: Record<number, string> = {};
      response.suggestions.forEach((item, idx) => {
        initialEdits[idx] = item.synopsis;
      });
      setEditedSynopses(initialEdits);

      setGeneratedHistoryTitles((prev) =>
        Array.from(new Set([...prev, ...response.suggestions.map((s) => s.title)]))
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível gerar sugestões de enredo no momento.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdoptSuggestion = () => {
    if (!selectedSuggestion) return;

    const { enredo, script } = EnredoAiSuggestionService.buildEnredoAndScriptFromSuggestion(
      school,
      selectedSuggestion,
      selectedSynopsis,
      effectiveDivision
    );

    const result = onApplyEnredoAndScript(enredo, script);
    if (result !== false) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-enredo-modal-title"
    >
      <div className="w-full max-w-6xl max-h-[92vh] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Wand2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ai-enredo-modal-title"
                className="text-lg font-black text-white tracking-tight truncate"
              >
                Curadoria de Enredos Originais com IA
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {cleanSchoolName(school)} · {venue.shortName} · Gera propostas inéditas integradas a
                tema, sinopse e roteiro
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Left Column: Briefing Inputs */}
          <div className="lg:col-span-5 p-5 sm:p-6 space-y-5 bg-slate-950">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Modo de Criação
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
                          ? 'bg-amber-500/10 border-amber-500/50 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{mode.title}</span>
                        {active && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {mode.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Theme & Genre */}
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="ai-enredo-theme"
                    className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                  >
                    <Compass className="w-3.5 h-3.5 text-amber-400" />
                    Tema ou Ideia-Semente
                  </label>
                  {initialContext.currentTheme && themeInput !== initialContext.currentTheme && (
                    <button
                      type="button"
                      onClick={() => setThemeInput(initialContext.currentTheme)}
                      className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                    >
                      Usar tema atual
                    </button>
                  )}
                </div>
                <input
                  id="ai-enredo-theme"
                  type="text"
                  value={themeInput}
                  onChange={(e) => setThemeInput(e.target.value)}
                  placeholder="Ex.: As feiras livres do subúrbio carioca, memória dos quilombos..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                />
              </div>

              <div>
                <label
                  htmlFor="ai-enredo-genre"
                  className="block text-xs font-bold text-slate-200 mb-1.5"
                >
                  Vertente Preferida
                </label>
                <select
                  id="ai-enredo-genre"
                  value={preferredGenre}
                  onChange={(e) =>
                    setPreferredGenre(e.target.value as EnredoThemeType | 'auto')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500/60"
                >
                  {THEME_GENRE_OPTIONS.map((opt) => (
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
                  htmlFor="ai-enredo-synopsis-ref"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  Sinopse de Referência
                </label>
                <div className="flex items-center gap-2">
                  {initialContext.currentSynopsis &&
                    synopsisReference !== initialContext.currentSynopsis && (
                      <button
                        type="button"
                        onClick={() => setSynopsisReference(initialContext.currentSynopsis)}
                        className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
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
                id="ai-enredo-synopsis-ref"
                rows={4}
                value={synopsisReference}
                onChange={(e) => setSynopsisReference(e.target.value)}
                placeholder="Cole um rascunho de sinopse, referências históricas ou deixe em branco para criação livre."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 leading-relaxed focus:outline-none focus:border-amber-500/60 resize-y"
              />
            </div>

            {/* Script Reference */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="ai-enredo-script-ref"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  Roteiro de Referência (Setores e Alegorias)
                </label>
                <div className="flex items-center gap-2">
                  {initialContext.currentScriptSummary &&
                    scriptReference !== initialContext.currentScriptSummary && (
                      <button
                        type="button"
                        onClick={() => setScriptReference(initialContext.currentScriptSummary)}
                        className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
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
                id="ai-enredo-script-ref"
                rows={4}
                value={scriptReference}
                onChange={(e) => setScriptReference(e.target.value)}
                placeholder="Ex.: Setor 1: Abertura mística; Setor 2: Ofício popular; Abre-Alas com escultura monumental..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 leading-relaxed focus:outline-none focus:border-amber-500/60 resize-y"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGenerate(false)}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Elaborando 3 Propostas Originais...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Gerar 3 Sugestões Originais com IA</span>
                  </>
                )}
              </button>

              {suggestions.length > 0 && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleGenerate(true)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
                  title="Solicitar 3 novas propostas inéditas sem repetir os títulos já mostrados"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Mais 3 Inéditas</span>
                </button>
              )}
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 space-y-2">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <div className="font-bold text-rose-100">Falha na geração com IA</div>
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
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="text-base font-black text-white">
                    Pronto para conceber o próximo desfile da {cleanSchoolName(school)}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    A IA analisa o tema, a sinopse e o roteiro ao lado — junto às cores da escola e
                    ao perfil da {venue.fullName} — para propor 3 enredos originais completos, com
                    sinopse editável, 4 setores narrativos e plano plástico do barracão.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-lg pt-2 text-left">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-amber-400">1. Originais</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Sem clichês repetidos e alinhados ao histórico da escola.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-amber-400">2. Roteiro Pronto</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Setores, Comissão de Frente, Abre-Alas, Alegorias e Bateria.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold text-amber-400">3. Sincronizado</div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Alimenta Livro Abre-Alas, Alegorias 3D e Disputa de Samba.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {curationSummary && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      Parecer da Curadoria
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{curationSummary}</p>
                  </div>
                )}

                {/* 3 Proposal Selector Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {suggestions.map((item, idx) => {
                    const active = idx === selectedIndex;
                    const itemCost = EnredoAiSuggestionService.computeProposalCost(
                      effectiveDivision,
                      item.qualityBoost
                    );
                    const riskInfo = RISK_LABEL[item.juryRiskLevel] || RISK_LABEL.medio;

                    return (
                      <button
                        key={`${item.title}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-2 ${
                          active
                            ? 'bg-slate-900 border-amber-500/70 text-white'
                            : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <span>Proposta {idx + 1}</span>
                            <span className="text-amber-400">{item.themeType}</span>
                          </div>
                          <div className="text-xs font-black text-white mt-1 leading-snug line-clamp-2">
                            {item.title}
                          </div>
                        </div>
                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono tabular-nums">
                          <span className="text-slate-300">
                            R$ {(itemCost / 1000).toFixed(0)}k
                          </span>
                          <span className="text-emerald-400 font-bold">
                            +{item.qualityBoost} Enredo
                          </span>
                        </div>
                        <div className={`text-[10px] font-bold ${riskInfo.className}`}>
                          {riskInfo.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Proposal Full Dossier */}
                {selectedSuggestion && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                            {selectedSuggestion.themeType} · Proposta {selectedIndex + 1} de{' '}
                            {suggestions.length}
                          </div>
                          <h3 className="text-lg font-black text-white leading-tight mt-0.5">
                            {selectedSuggestion.title}
                          </h3>
                          {selectedSuggestion.subTitle && (
                            <p className="text-xs text-slate-400 mt-0.5">
                              {selectedSuggestion.subTitle}
                            </p>
                          )}
                        </div>
                        <div className="text-right font-mono tabular-nums">
                          <div className="text-xs font-bold text-emerald-400">
                            +{selectedSuggestion.qualityBoost} Potencial de Enredo
                          </div>
                          <div className="text-xs text-slate-400">
                            Custo: R$ {selectedCost.toLocaleString('pt-BR')}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed pt-1 border-t border-slate-800">
                        {selectedSuggestion.creativePitch}
                      </p>

                      {selectedSuggestion.connectionToInput && (
                        <div className="pt-2 text-[11px] text-slate-400">
                          <strong className="text-slate-200">
                            Conexão com Tema, Sinopse e Roteiro:{' '}
                          </strong>
                          {selectedSuggestion.connectionToInput}
                        </div>
                      )}
                    </div>

                    {/* Editable Synopsis */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="ai-selected-synopsis"
                          className="text-xs font-bold text-white flex items-center gap-1.5"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-400" />
                          Sinopse Oficial (editável antes de adotar)
                        </label>
                        {selectedSynopsis !== selectedSuggestion.synopsis && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditedSynopses((prev) => ({
                                ...prev,
                                [selectedIndex]: selectedSuggestion.synopsis
                              }))
                            }
                            className="text-[11px] text-slate-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Restaurar original
                          </button>
                        )}
                      </div>
                      <textarea
                        id="ai-selected-synopsis"
                        rows={6}
                        value={selectedSynopsis}
                        onChange={(e) =>
                          setEditedSynopses((prev) => ({
                            ...prev,
                            [selectedIndex]: e.target.value
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-amber-500/60 resize-y"
                      />
                    </div>

                    {/* Narrative Sectors */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400" />
                        Setores do Roteiro de Desfile ({selectedSuggestion.setores.length})
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedSuggestion.setores.map((setor) => (
                          <div
                            key={`${setor.sectorNumber}-${setor.title}`}
                            className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                              <span className="text-amber-400 font-mono tabular-nums">
                                Setor {setor.sectorNumber}
                              </span>
                              <span className="text-slate-400">
                                {STAGE_LABEL[setor.narrativeStage] || setor.narrativeStage}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-white leading-snug">
                              {setor.title}
                            </div>
                            <p className="text-[11px] text-slate-300 leading-relaxed">
                              {setor.summary}
                            </p>
                            <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                              <strong className="text-slate-300">Destaque plástico: </strong>
                              {setor.visualHighlight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual Plan */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Palette className="w-3.5 h-3.5 text-amber-400" />
                        Plano Plástico & Conceito do Barracão
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Comissão de Frente
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedSuggestion.visualPlan.comissaoDeFrente}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Carro Abre-Alas
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedSuggestion.visualPlan.abreAlas}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Alegorias Principais
                          </div>
                          <ul className="space-y-1 text-slate-200 list-disc list-inside">
                            {selectedSuggestion.visualPlan.alegoriasPrincipais.map((item, i) => (
                              <li key={i} className="leading-snug">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <div>
                            <div className="text-[11px] font-bold text-slate-400">
                              Fantasia & Conceito da Bateria
                            </div>
                            <p className="text-slate-200 leading-relaxed mt-0.5">
                              {selectedSuggestion.visualPlan.bateriaConcept}
                            </p>
                          </div>
                          {selectedSuggestion.visualPlan.colorPalette?.length > 0 && (
                            <div>
                              <div className="text-[11px] font-bold text-slate-400">
                                Paleta Dominante
                              </div>
                              <p className="text-slate-300 mt-0.5">
                                {selectedSuggestion.visualPlan.colorPalette.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Jury Justification & Risk */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white">Justificativa aos Jurados</span>
                        <span
                          className={`font-bold ${
                            (RISK_LABEL[selectedSuggestion.juryRiskLevel] || RISK_LABEL.medio)
                              .className
                          }`}
                        >
                          {(RISK_LABEL[selectedSuggestion.juryRiskLevel] || RISK_LABEL.medio).label}
                        </span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedSuggestion.justificativa}
                      </p>
                      {selectedSuggestion.juryRiskNote && (
                        <p className="text-[11px] text-slate-400 pt-1.5 border-t border-slate-800">
                          <strong className="text-slate-300">Ponto de atenção no julgamento: </strong>
                          {selectedSuggestion.juryRiskNote}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400 font-mono tabular-nums">
            Caixa atual:{' '}
            <strong className="text-white">R$ {school.budget.toLocaleString('pt-BR')}</strong>
            {selectedSuggestion && (
              <>
                <span className="mx-2 text-slate-600">|</span>
                Custo da proposta:{' '}
                <strong className={canAffordSelected ? 'text-emerald-400' : 'text-rose-400'}>
                  R$ {selectedCost.toLocaleString('pt-BR')}
                </strong>
                {!canAffordSelected && (
                  <span className="ml-2 font-sans text-rose-400 font-semibold">
                    (Orçamento insuficiente)
                  </span>
                )}
              </>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition cursor-pointer"
            >
              Fechar
            </button>
            <button
              type="button"
              disabled={!selectedSuggestion || !canAffordSelected || isLoading}
              onClick={handleAdoptSuggestion}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black text-xs flex items-center gap-2 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Adotar Enredo & Roteiro no Barracão</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
