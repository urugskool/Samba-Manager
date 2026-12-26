import React, { useMemo, useState } from 'react';
import {
  X,
  PenTool,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Music,
  Users,
  Award,
  Wand2
} from 'lucide-react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AuthoredSambaXRayReport,
  SambaEnredoDisputeState
} from '../types/sambaDispute';
import {
  CustomSambaDraft,
  CustomSambaService,
  ENREDO_APPROACH_DECISIONS,
  MELODY_DECISIONS,
  TEMPO_DECISIONS
} from '../services/customSambaService';
import { SambaRivalComparisonTable } from './SambaRivalComparisonTable';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface CustomSambaComposerModalProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  currentSeasonMonth: SeasonMonthId;
  existingDispute?: SambaEnredoDisputeState;
  initialDraft?: CustomSambaDraft;
  onOpenAiSuggestions?: () => void;
  onComplete: (
    updatedSchool: School,
    report: AuthoredSambaXRayReport,
    newsPayload: { headline: string; newsBody: string; refrain: string }
  ) => void;
  onClose: () => void;
}

const fmtDelta = (val: number): string => {
  const rounded = Math.round(val * 10) / 10;
  return rounded > 0 ? `+${rounded.toFixed(1)}` : rounded.toFixed(1);
};

const deltaColor = (val: number): string => {
  if (val > 0.05) return 'text-emerald-400';
  if (val < -0.05) return 'text-rose-400';
  return 'text-slate-400';
};

export const CustomSambaComposerModal: React.FC<CustomSambaComposerModalProps> = ({
  school,
  allSchools = [],
  currentYear,
  currentSeasonMonth,
  existingDispute,
  initialDraft,
  onOpenAiSuggestions,
  onComplete,
  onClose
}) => {
  const [draft, setDraft] = useState<CustomSambaDraft>(
    () => initialDraft || CustomSambaService.createEmptyDraft(school)
  );
  const [activeEditorTab, setActiveEditorTab] = useState<'letra' | 'decisoes'>('letra');
  const [finalReport, setFinalReport] = useState<AuthoredSambaXRayReport | null>(null);
  const [finalSchool, setFinalSchool] = useState<School | null>(null);

  const evaluation = useMemo(
    () => CustomSambaService.evaluateDraft(school, draft, allSchools, existingDispute),
    [school, draft, allSchools, existingDispute]
  );

  const finalRivalRows = useMemo(() => {
    if (!finalReport) return evaluation.rivalComparisonRows;
    return CustomSambaService.computeDetailedRivalComparison(
      finalSchool || school,
      allSchools,
      finalReport.finalBonuses
    );
  }, [finalReport, finalSchool, school, allSchools, evaluation.rivalComparisonRows]);

  const schoolName = cleanSchoolName(school);
  const canEnrollInDispute = !existingDispute || existingDispute.stage === 'inscricoes';

  const handleClearLyrics = () => {
    setDraft((prev) => ({ ...prev, freeLyrics: '' }));
  };

  const handleCommit = (mode: 'encomenda_direta' | 'inscrito_eliminatorias') => {
    if (evaluation.readinessIssue) return;

    const result =
      mode === 'encomenda_direta'
        ? CustomSambaService.commitDirectAuthoredSamba(
            school,
            draft,
            currentYear,
            currentSeasonMonth,
            allSchools
          )
        : CustomSambaService.enrollAuthoredSambaInDispute(
            school,
            draft,
            currentYear,
            currentSeasonMonth,
            allSchools
          );

    setFinalReport(result.report);
    setFinalSchool(result.updatedSchool);
    onComplete(result.updatedSchool, result.report, {
      headline: result.headline,
      newsBody: result.newsBody,
      refrain: result.refrain
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Estúdio Livre de Composição de Samba-Enredo"
    >
      <div className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0 bg-slate-900">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-amber-400">
              Samba-Enredo Puro (Sem Alusivo) · {schoolName} · Carnaval {currentYear}
            </div>
            <h3 className="text-lg font-black text-white truncate">
              {finalReport
                ? 'Raio-X Final & Comparativo com Rivais'
                : `Composição Livre · "${school.currentEnredo?.title || 'Enredo Oficial'}"`}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
            aria-label="Fechar estúdio de composição"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {finalReport ? (
            /* POST-DECISION EXECUTIVE X-RAY + DETAILED RIVAL TABLE */
            <div className="space-y-5 max-w-5xl mx-auto">
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {finalReport.mode === 'encomenda_direta'
                        ? 'Hino Oficial Consagrado · Registrado no Histórico e no Folia News'
                        : 'Samba Inscrito nas Eliminatórias · Publicado no Folia News'}
                    </span>
                  </div>
                  <h4 className="text-xl font-black text-white">{finalReport.titleLabel}</h4>
                  <div className="text-xs text-slate-400">
                    {finalReport.composers} · Aderência ao Enredo {finalReport.lyricAlignmentPercent}% · Completude {finalReport.lyricCompletenessPercent}%
                  </div>
                </div>

                <div className="text-left sm:text-right font-mono tabular-nums shrink-0">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">Nota Técnica</div>
                  <div className="text-3xl font-black text-white">{finalReport.ratings.overall}</div>
                  <div className="text-[11px] text-slate-400">
                    Média Rivais {finalReport.rivalDivisionAvg.overall.toFixed(1)}
                  </div>
                </div>
              </div>

              <SambaRivalComparisonTable
                rows={finalRivalRows}
                title="Tabela Comparativa Detalhada Quesito a Quesito vs Rivais da Divisão"
                subtitle="Comparação direta das 4 notas musicais com a média e a escola líder da sua divisão"
              />

              {/* Risk Rolls Breakdown */}
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 text-xs font-bold text-white">
                  Resultado das 3 Decisões de Composição &amp; Risco
                </div>
                <div className="divide-y divide-slate-800/80">
                  {finalReport.rollResults.map((roll, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 font-mono">{roll.axisLabel}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="font-bold text-white">{roll.choiceLabel}</span>
                        </div>
                        <div className="text-slate-400">{roll.summary}</div>
                      </div>

                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          roll.outcome === 'acerto'
                            ? 'text-emerald-400'
                            : roll.outcome === 'falha'
                            ? 'text-rose-400'
                            : 'text-slate-300'
                        }`}
                      >
                        {roll.outcome === 'acerto'
                          ? 'Aposta Encaixou'
                          : roll.outcome === 'falha'
                          ? 'Risco Cobrou Preço'
                          : 'Execução Segura'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition cursor-pointer"
                >
                  Concluir e Voltar à Quadra
                </button>
              </div>
            </div>
          ) : (
            /* FREEFORM COMPOSER + LIVE RIVAL TABLE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT 6 COLS: Freeform Pure Samba-Enredo Lyrics OR 3 Risk Decisions */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center rounded-xl bg-slate-950 border border-slate-800 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveEditorTab('letra')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        activeEditorTab === 'letra'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>1. Letra Livre ({evaluation.totalLinesCount} versos)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveEditorTab('decisoes')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        activeEditorTab === 'decisoes'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span>2. Decisões &amp; Risco (3)</span>
                    </button>
                  </div>

                  {activeEditorTab === 'letra' && (
                    <div className="flex items-center gap-2">
                      {onOpenAiSuggestions && (
                        <button
                          type="button"
                          onClick={onOpenAiSuggestions}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Wand2 className="w-3.5 h-3.5" />
                          <span>Sugestões de IA</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleClearLyrics}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Limpar</span>
                      </button>
                    </div>
                  )}
                </div>

                {activeEditorTab === 'letra' ? (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="space-y-1 block">
                        <span className="text-[11px] font-bold text-slate-400">Título do Samba-Enredo</span>
                        <input
                          type="text"
                          value={draft.titleLabel}
                          onChange={(e) => setDraft((prev) => ({ ...prev, titleLabel: e.target.value }))}
                          placeholder="Ex: Samba-Enredo Oficial"
                          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400/70"
                        />
                      </label>
                      <label className="space-y-1 block">
                        <span className="text-[11px] font-bold text-slate-400">Compositores</span>
                        <input
                          type="text"
                          value={draft.composers}
                          onChange={(e) => setDraft((prev) => ({ ...prev, composers: e.target.value }))}
                          placeholder="Ex: Seu nome e parceiros"
                          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400/70"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-amber-300">
                          Letra Livre do Samba-Enredo (Apenas narrando o enredo · sem alusivo)
                        </span>
                        <span className="font-mono tabular-nums text-slate-500">
                          {evaluation.stanzaCount} estrofes · {evaluation.totalLinesCount} versos
                        </span>
                      </div>
                      <textarea
                        rows={15}
                        value={draft.freeLyrics}
                        onChange={(e) => setDraft((prev) => ({ ...prev, freeLyrics: e.target.value }))}
                        placeholder={
                          'Escreva livremente o samba-enredo narrando a história do enredo...\n\nDeixe uma linha em branco entre as estrofes e refrãos. O Alusivo (esquenta da concentração) é composto em tela separada.'
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-400/70 text-xs sm:text-sm text-slate-100 leading-relaxed focus:outline-none resize-y"
                      />
                    </label>

                    <div className="flex items-center justify-between gap-3 text-[11px] text-slate-400">
                      <span>O alusivo de concentração é composto separadamente no painel da quadra.</span>
                      <button
                        type="button"
                        onClick={() => setActiveEditorTab('decisoes')}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition cursor-pointer shrink-0"
                      >
                        Decisões &amp; Risco →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      {
                        title: '1. Linha Melódica & Estrutura',
                        selectedId: draft.decisions.melody,
                        options: MELODY_DECISIONS,
                        onSelect: (id: any) =>
                          setDraft((prev) => ({
                            ...prev,
                            decisions: { ...prev.decisions, melody: id }
                          }))
                      },
                      {
                        title: '2. Andamento & Convenção de Bateria',
                        selectedId: draft.decisions.tempo,
                        options: TEMPO_DECISIONS,
                        onSelect: (id: any) =>
                          setDraft((prev) => ({
                            ...prev,
                            decisions: { ...prev.decisions, tempo: id }
                          }))
                      },
                      {
                        title: '3. Abordagem da Letra & Sinopse',
                        selectedId: draft.decisions.enredoApproach,
                        options: ENREDO_APPROACH_DECISIONS,
                        onSelect: (id: any) =>
                          setDraft((prev) => ({
                            ...prev,
                            decisions: { ...prev.decisions, enredoApproach: id }
                          }))
                      }
                    ].map((group) => (
                      <div key={group.title} className="space-y-2">
                        <div className="text-xs font-black text-white">{group.title}</div>
                        <div className="space-y-2">
                          {group.options.map((opt) => {
                            const isSelected = group.selectedId === opt.id;
                            const isRisky = opt.riskPercent > 0;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => group.onSelect(opt.id)}
                                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                                  isSelected
                                    ? 'bg-slate-800/90 border-amber-400/70'
                                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <div className="text-xs font-black text-white">{opt.label}</div>
                                    <div className="text-[11px] text-slate-400 mt-0.5">{opt.subtitle}</div>
                                  </div>
                                  <span
                                    className={`text-[11px] font-mono tabular-nums font-bold shrink-0 ${
                                      isRisky ? 'text-amber-300' : 'text-emerald-400'
                                    }`}
                                  >
                                    {isRisky ? `Risco ${opt.riskPercent}%` : 'Seguro 0%'}
                                  </span>
                                </div>
                                <div className="mt-2 pt-1.5 border-t border-slate-800/80 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] font-mono tabular-nums">
                                  <span className="text-emerald-400">{opt.upsideText}</span>
                                  <span aria-hidden="true" className="text-slate-600">·</span>
                                  <span className={isRisky ? 'text-rose-400' : 'text-slate-400'}>
                                    {opt.downsideText}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT 6 COLS: DETAILED QUESITO-BY-QUESITO RIVAL COMPARISON TABLE */}
              <div className="lg:col-span-6 space-y-4">
                {/* Compact Technical Strip */}
                <div className="px-4 py-3 rounded-xl bg-slate-950/85 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
                  <div>
                    <span className="text-slate-500">Obra </span>
                    <strong className="text-white text-sm">{evaluation.ratings.overall}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Enredo </span>
                    <strong className="text-emerald-400">{evaluation.lyricAlignmentPercent}%</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Risco </span>
                    <strong className={evaluation.combinedRiskPercent > 0 ? 'text-amber-300' : 'text-emerald-400'}>
                      {evaluation.combinedRiskPercent}%
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Quadra </span>
                    <strong className={deltaColor(evaluation.ratings.overall - evaluation.quadraBenchmarkOverall)}>
                      {fmtDelta(evaluation.ratings.overall - evaluation.quadraBenchmarkOverall)}
                    </strong>
                  </div>
                </div>

                {/* Detailed Quesito-by-Quesito Table vs Division Rivals */}
                <SambaRivalComparisonTable
                  rows={evaluation.rivalComparisonRows}
                  title="Tabela Comparativa Quesito a Quesito vs Rivais"
                  subtitle="Sua escola (projeção esperada) comparada à média e à líder de cada quesito na divisão"
                  compact
                />

                {/* Risk Range Mini Table */}
                <div className="rounded-xl bg-slate-950/85 border border-slate-800 overflow-hidden text-[11px] font-mono tabular-nums">
                  <div className="grid grid-cols-4 px-3 py-1.5 border-b border-slate-800 text-[10px] uppercase text-slate-500">
                    <span>Faixa de Risco</span>
                    <span className="text-right">Piso (Falha)</span>
                    <span className="text-right">Esperado</span>
                    <span className="text-right">Teto (Acerto)</span>
                  </div>
                  {(
                    [
                      { id: 'sambaEnredo', label: 'Samba-Enredo' },
                      { id: 'harmonia', label: 'Harmonia' },
                      { id: 'bateria', label: 'Bateria' },
                      { id: 'evolucao', label: 'Evolução' }
                    ] as const
                  ).map((q) => (
                    <div
                      key={q.id}
                      className="grid grid-cols-4 px-3 py-1.5 border-b last:border-b-0 border-slate-800/60"
                    >
                      <span className="text-slate-300 font-sans font-semibold">{q.label}</span>
                      <span className={`text-right ${deltaColor(evaluation.projectedRange.min[q.id])}`}>
                        {fmtDelta(evaluation.projectedRange.min[q.id])}
                      </span>
                      <span className={`text-right font-bold ${deltaColor(evaluation.projectedRange.expected[q.id])}`}>
                        {fmtDelta(evaluation.projectedRange.expected[q.id])}
                      </span>
                      <span className={`text-right ${deltaColor(evaluation.projectedRange.max[q.id])}`}>
                        {fmtDelta(evaluation.projectedRange.max[q.id])}
                      </span>
                    </div>
                  ))}
                </div>

                {evaluation.readinessIssue && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{evaluation.readinessIssue}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={Boolean(evaluation.readinessIssue)}
                    onClick={() => handleCommit('encomenda_direta')}
                    className={`w-full px-4 py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition ${
                      evaluation.readinessIssue
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    <span>Oficializar Samba-Enredo por Encomenda Direta</span>
                  </button>

                  {canEnrollInDispute && (
                    <button
                      type="button"
                      disabled={Boolean(evaluation.readinessIssue)}
                      onClick={() => handleCommit('inscrito_eliminatorias')}
                      className={`w-full px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition ${
                        evaluation.readinessIssue
                          ? 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-slate-200 cursor-pointer'
                      }`}
                    >
                      <Users className="w-4 h-4 text-emerald-400" />
                      <span>Inscrever nas Eliminatórias da Quadra</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
