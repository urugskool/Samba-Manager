import React, { useMemo, useState } from 'react';
import {
  X,
  PenTool,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Music,
  BarChart3,
  Users,
  Award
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
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface CustomSambaComposerModalProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  currentSeasonMonth: SeasonMonthId;
  existingDispute?: SambaEnredoDisputeState;
  onComplete: (updatedSchool: School, report: AuthoredSambaXRayReport) => void;
  onClose: () => void;
}

const fmtDelta = (val: number): string => {
  const rounded = Math.round(val * 10) / 10;
  if (rounded > 0) return `+${rounded.toFixed(1)}`;
  return rounded.toFixed(1);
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
  onComplete,
  onClose
}) => {
  const [draft, setDraft] = useState<CustomSambaDraft>(() =>
    CustomSambaService.generateEnredoSeedDraft(school)
  );
  const [activeEditorTab, setActiveEditorTab] = useState<'letra' | 'decisoes'>('letra');
  const [finalReport, setFinalReport] = useState<AuthoredSambaXRayReport | null>(null);

  const evaluation = useMemo(
    () => CustomSambaService.evaluateDraft(school, draft, allSchools, existingDispute),
    [school, draft, allSchools, existingDispute]
  );

  const schoolName = cleanSchoolName(school);
  const canEnrollInDispute =
    !existingDispute || existingDispute.stage === 'inscricoes';

  const handleSeedFromEnredo = () => {
    setDraft(CustomSambaService.generateEnredoSeedDraft(school, draft.decisions));
  };

  const handleClearLyrics = () => {
    setDraft((prev) => ({
      ...prev,
      abertura: '',
      primeiraParte: '',
      refraoMeio: '',
      segundaParte: '',
      refraoPrincipal: ''
    }));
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
    onComplete(result.updatedSchool, result.report);
  };

  const rivalDiff =
    Math.round((evaluation.ratings.overall - evaluation.rivalDivisionAvg.overall) * 10) / 10;
  const quadraDiff =
    Math.round((evaluation.ratings.overall - evaluation.quadraBenchmarkOverall) * 10) / 10;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Estúdio de Composição de Samba-Enredo Autoral"
    >
      <div className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Sticky Top Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0 bg-slate-900">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-amber-400">
              Composição Autoral · {schoolName} · Carnaval {currentYear}
            </div>
            <h3 className="text-lg font-black text-white truncate">
              {finalReport
                ? 'Raio-X Técnico da Obra Oficializada'
                : `Estúdio de Samba-Enredo · "${school.currentEnredo?.title || 'Enredo Oficial'}"`}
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
            /* POST-DECISION EXECUTIVE X-RAY REPORT */
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {finalReport.mode === 'encomenda_direta'
                        ? 'Hino Oficial Consagrado por Encomenda Direta'
                        : 'Samba Autoral Inscrito nas Eliminatórias da Quadra'}
                    </span>
                  </div>
                  <h4 className="text-xl font-black text-white">{finalReport.titleLabel}</h4>
                  <div className="text-xs text-slate-400">
                    {finalReport.composers} · Aderência ao Enredo {finalReport.lyricAlignmentPercent}% · Completude {finalReport.lyricCompletenessPercent}%
                  </div>
                </div>

                <div className="text-left sm:text-right font-mono tabular-nums shrink-0">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">Nota Técnica Geral</div>
                  <div className="text-3xl font-black text-white">{finalReport.ratings.overall}</div>
                  <div className="text-[11px] text-slate-400">
                    vs Rivais ({finalReport.rivalDivisionAvg.overall.toFixed(1)}):{' '}
                    <span className={deltaColor(finalReport.ratings.overall - finalReport.rivalDivisionAvg.overall)}>
                      {fmtDelta(finalReport.ratings.overall - finalReport.rivalDivisionAvg.overall)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Quesitos Final Parade Impact */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Impacto Real nas Notas dos Jurados na Avenida
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  {[
                    { label: 'Samba-Enredo', val: finalReport.finalBonuses.sambaEnredo, rival: finalReport.rivalDivisionAvg.sambaEnredo, rating: finalReport.ratings.melodia },
                    { label: 'Harmonia', val: finalReport.finalBonuses.harmonia, rival: finalReport.rivalDivisionAvg.harmonia, rating: finalReport.ratings.cantoComunidade },
                    { label: 'Bateria', val: finalReport.finalBonuses.bateria, rival: finalReport.rivalDivisionAvg.bateria, rating: finalReport.ratings.pegadaQuadra },
                    { label: 'Evolução', val: finalReport.finalBonuses.evolucao, rival: finalReport.rivalDivisionAvg.evolucao, rating: Math.round((finalReport.ratings.cantoComunidade + finalReport.ratings.pegadaQuadra) / 2) }
                  ].map((q) => (
                    <div key={q.label} className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1">
                      <div className="text-[11px] text-slate-400">{q.label}</div>
                      <div className={`text-xl font-black ${deltaColor(q.val)}`}>
                        {fmtDelta(q.val)} pts
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Obra {q.rating} · Rivais {q.rival.toFixed(1)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Rolls Breakdown */}
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 text-xs font-bold text-white">
                  Resultado das 3 Decisões de Composição &amp; Risco
                </div>
                <div className="divide-y divide-slate-800/80">
                  {finalReport.rollResults.map((roll, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 font-mono">{roll.axisLabel}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="font-bold text-white">{roll.choiceLabel}</span>
                        </div>
                        <div className="text-slate-400">{roll.summary}</div>
                      </div>

                      <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                        <span
                          className={`font-bold ${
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
            /* COMPOSER WORKSPACE: LEFT EDITOR + RIGHT LIVE X-RAY */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT 7 COLS: Lyrics & Key Decisions */}
              <div className="lg:col-span-7 space-y-5">
                {/* Sub-tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-xl bg-slate-950 border border-slate-800 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveEditorTab('letra')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        activeEditorTab === 'letra'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>1. Letra Completa ({evaluation.filledSectionsCount}/5)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveEditorTab('decisoes')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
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
                      <button
                        type="button"
                        onClick={handleSeedFromEnredo}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Rascunho do Enredo</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleClearLyrics}
                        className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Limpar</span>
                      </button>
                    </div>
                  )}
                </div>

                {activeEditorTab === 'letra' ? (
                  <div className="space-y-4">
                    {/* Metadata inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="space-y-1 block">
                        <span className="text-[11px] font-bold text-slate-400">Título da Obra</span>
                        <input
                          type="text"
                          value={draft.titleLabel}
                          onChange={(e) => setDraft((prev) => ({ ...prev, titleLabel: e.target.value }))}
                          placeholder="Ex: Samba Autoral da Escola"
                          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400/70"
                        />
                      </label>
                      <label className="space-y-1 block">
                        <span className="text-[11px] font-bold text-slate-400">Assinatura / Compositores</span>
                        <input
                          type="text"
                          value={draft.composers}
                          onChange={(e) => setDraft((prev) => ({ ...prev, composers: e.target.value }))}
                          placeholder="Ex: Seu nome e parceiros"
                          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400/70"
                        />
                      </label>
                    </div>

                    {/* 5 Lyric Sections */}
                    {(
                      [
                        { key: 'abertura', label: 'Abertura / Alusivo', rows: 2, placeholder: 'Versos de chamada para abrir o samba...' },
                        { key: 'primeiraParte', label: '1ª Parte (Desenvolvimento inicial do enredo)', rows: 4, placeholder: 'Desenvolva a primeira metade da história do enredo...' },
                        { key: 'refraoMeio', label: 'Refrão do Meio (BIS)', rows: 2, placeholder: 'Refrão intermediário para levantar a quadra...' },
                        { key: 'segundaParte', label: '2ª Parte (Clímax e conexão com a escola)', rows: 4, placeholder: 'Leve o enredo ao ápice até o encontro com o pavilhão...' },
                        { key: 'refraoPrincipal', label: 'Refrão Principal / Cabeça (BIS) · Obrigatório', rows: 3, placeholder: 'O refrão inesquecível que vai explodir na Marquês de Sapucaí...' }
                      ] as const
                    ).map((field) => {
                      const val = draft[field.key];
                      const linesCount = val
                        .split(/\r?\n/)
                        .map((l) => l.trim())
                        .filter(Boolean).length;
                      const isMainRefrain = field.key === 'refraoPrincipal';

                      return (
                        <label key={field.key} className="block space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className={isMainRefrain ? 'font-bold text-amber-300' : 'font-bold text-slate-300'}>
                              {field.label}
                            </span>
                            <span className="font-mono tabular-nums text-slate-500">
                              {linesCount} {linesCount === 1 ? 'verso' : 'versos'}
                            </span>
                          </div>
                          <textarea
                            rows={field.rows}
                            value={val}
                            onChange={(e) =>
                              setDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                            }
                            placeholder={field.placeholder}
                            className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border text-xs text-slate-100 leading-relaxed focus:outline-none resize-y ${
                              isMainRefrain
                                ? 'border-amber-500/40 focus:border-amber-400'
                                : 'border-slate-800 focus:border-slate-600'
                            }`}
                          />
                        </label>
                      );
                    })}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveEditorTab('decisoes')}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition cursor-pointer"
                      >
                        Avançar para Decisões &amp; Risco →
                      </button>
                    </div>
                  </div>
                ) : (
                  /* 3 QUICK HIGH-IMPACT DECISIONS WITH REAL RISK */
                  <div className="space-y-5">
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
                      <div key={group.title} className="space-y-2.5">
                        <div className="text-xs font-black text-white">{group.title}</div>
                        <div className="grid grid-cols-1 gap-2.5">
                          {group.options.map((opt) => {
                            const isSelected = group.selectedId === opt.id;
                            const isRisky = opt.riskPercent > 0;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => group.onSelect(opt.id)}
                                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                                  isSelected
                                    ? 'bg-slate-800/90 border-amber-400/70'
                                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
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

                                <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono tabular-nums">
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

              {/* RIGHT 5 COLS: LEAN NUMERIC X-RAY & RIVAL COMPARISON */}
              <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-0">
                <div className="p-4 rounded-xl bg-slate-950/85 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-black text-white">
                      <BarChart3 className="w-4 h-4 text-amber-400" />
                      <span>Raio-X Técnico &amp; Comparativo</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      {evaluation.profileLabel}
                    </span>
                  </div>

                  {/* Overall + Benchmarks */}
                  <div className="grid grid-cols-3 gap-2 text-center font-mono tabular-nums">
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-500">Seu Samba</div>
                      <div className="text-xl font-black text-white">{evaluation.ratings.overall}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-500">vs Rivais</div>
                      <div className={`text-base font-black mt-0.5 ${deltaColor(rivalDiff)}`}>
                        {fmtDelta(rivalDiff)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Méd {evaluation.rivalDivisionAvg.overall.toFixed(1)}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-500">vs Quadra</div>
                      <div className={`text-base font-black mt-0.5 ${deltaColor(quadraDiff)}`}>
                        {fmtDelta(quadraDiff)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Méd {evaluation.quadraBenchmarkOverall.toFixed(1)}
                      </div>
                    </div>
                  </div>

                  {/* 4 Technical Attributes */}
                  <div className="space-y-2 text-xs font-mono tabular-nums">
                    {[
                      { label: 'Melodia', val: evaluation.ratings.melodia, rival: evaluation.rivalDivisionAvg.sambaEnredo },
                      { label: 'Letra & Enredo', val: evaluation.ratings.letraEnredo, rival: evaluation.rivalDivisionAvg.sambaEnredo },
                      { label: 'Pegada Bateria', val: evaluation.ratings.pegadaQuadra, rival: evaluation.rivalDivisionAvg.bateria },
                      { label: 'Canto Comunidade', val: evaluation.ratings.cantoComunidade, rival: evaluation.rivalDivisionAvg.harmonia }
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-300">{row.label}</span>
                          <span>
                            <strong className="text-white">{row.val}</strong>
                            <span className="text-slate-500"> / rivais {row.rival.toFixed(0)}</span>
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full transition-all"
                            style={{ width: `${row.val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Diagnostic strip */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
                    <span>
                      Aderência Enredo <strong className="text-white">{evaluation.lyricAlignmentPercent}%</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Letra <strong className="text-white">{evaluation.lyricCompletenessPercent}%</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={evaluation.combinedRiskPercent > 0 ? 'text-amber-300' : 'text-emerald-400'}>
                      Risco <strong>{evaluation.combinedRiskPercent}%</strong>
                    </span>
                  </div>

                  {/* Projected Official Judge Impact Table */}
                  <div className="pt-3 border-t border-slate-800 space-y-2">
                    <div className="text-[11px] font-bold text-slate-300">
                      Projeção nas 4 Notas Oficiais da Avenida
                    </div>
                    <div className="rounded-lg bg-slate-900/80 border border-slate-800 overflow-hidden text-[11px] font-mono tabular-nums">
                      <div className="grid grid-cols-4 px-3 py-1.5 border-b border-slate-800 text-[10px] uppercase text-slate-500">
                        <span>Quesito</span>
                        <span className="text-right">Piso</span>
                        <span className="text-right">Esperado</span>
                        <span className="text-right">Teto</span>
                      </div>
                      {(
                        [
                          { id: 'sambaEnredo', label: 'Samba' },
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
                    <p className="text-[11px] text-slate-500">
                      Impacto exclusivo nas notas oficiais dos jurados na avenida — sem alterar caixa ou barracão.
                    </p>
                  </div>
                </div>

                {/* Readiness Warning */}
                {evaluation.readinessIssue && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{evaluation.readinessIssue}</span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2.5">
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
                    <span>Oficializar por Encomenda Direta (Hino Oficial)</span>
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
                      <span>Inscrever nas Eliminatórias da Quadra (Disputar Voto a Voto)</span>
                    </button>
                  )}

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                    <span>Você pode consagrar direto ou testar seu samba contra as 6 parcerias da quadra</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
