import React from 'react';
import {
  MarketPostEventXRay,
  StaffSeasonImpactSummary
} from '../types/professionals';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Hammer,
  Music,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  X
} from 'lucide-react';

interface NegotiationXRayModalProps {
  xray?: MarketPostEventXRay | null;
  squadSummary?: StaffSeasonImpactSummary | null;
  schoolName: string;
  currentYear: number;
  onClose: () => void;
  onSelectAlternative?: (professionalId: string) => void;
}

const formatBRL = (val: number): string =>
  val.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });

const formatSigned = (val: number, decimals = 1): string => {
  if (Math.abs(val) < 0.001) return '0.0';
  return `${val > 0 ? '+' : ''}${val.toFixed(decimals)}`;
};

const STANCE_LABELS: Record<string, string> = {
  conservador: 'Postura Conservadora',
  mercado: 'Proposta de Mercado',
  agressivo: 'Cartada Agressiva'
};

export const NegotiationXRayModal: React.FC<NegotiationXRayModalProps> = ({
  xray,
  squadSummary,
  schoolName,
  currentYear,
  onClose,
  onSelectAlternative
}) => {
  if (!xray && !squadSummary) return null;

  const isPositiveOutcome =
    xray?.eventType === 'contratacao_vencida' || xray?.eventType === 'renovacao_fechada';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-4xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{xray ? 'Relatório Pós-Evento · Raio-X da Negociação' : `Raio-X do Elenco · Carnaval ${currentYear}`}</span>
              {xray?.roleLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300 font-medium">{xray.roleLabel}</span>
                </>
              )}
              {xray?.stanceUsed && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{STANCE_LABELS[xray.stanceUsed] || xray.stanceUsed}</span>
                </>
              )}
              {typeof xray?.probabilityAtDecision === 'number' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Chance na decisão: {xray.probabilityAtDecision}%</span>
                </>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
              {xray ? xray.headline : `Desempenho e Contratos da Comissão — ${schoolName}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Fechar relatório"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* MODO A: RELATÓRIO PÓS-EVENTO */}
          {xray && (
            <>
              {/* Resumo do Desfecho */}
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-3">
                {isPositiveOutcome ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 text-sm">
                  <p className="text-slate-200 leading-relaxed">{xray.summary}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 pt-1">
                    <span>
                      Cláusula: <strong className="text-slate-200">{xray.financials.performanceClause}</strong>
                    </span>
                    {xray.rivalInvolved && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          Rival envolvido: <strong className="text-amber-300">{xray.rivalInvolved}</strong>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 4 KPIs Comparativos Antes x Depois */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Nível Técnico do Cargo</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-white">{xray.beforeAfter.ratingAfter}</span>
                    <span className="text-xs text-slate-500">antes {xray.beforeAfter.ratingBefore}</span>
                    {xray.beforeAfter.ratingAfter !== xray.beforeAfter.ratingBefore && (
                      <span
                        className={`text-xs font-semibold ${
                          xray.beforeAfter.ratingAfter > xray.beforeAfter.ratingBefore
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                        }`}
                      >
                        ({formatSigned(xray.beforeAfter.ratingAfter - xray.beforeAfter.ratingBefore, 0)})
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 truncate">
                    {xray.beforeAfter.newHolderName}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Entrosamento no Cargo</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-white">{xray.beforeAfter.chemistryAfter}%</span>
                    <span
                      className={`text-xs font-semibold ${
                        xray.beforeAfter.chemistryAfter >= xray.beforeAfter.chemistryBefore
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(xray.beforeAfter.chemistryAfter - xray.beforeAfter.chemistryBefore, 0)}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    Antes: {xray.beforeAfter.chemistryBefore}%
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Projeção na Apuração</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-amber-400">
                      {xray.beforeAfter.projectedTotalAfter.toFixed(1)}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        xray.beforeAfter.projectedTotalDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(xray.beforeAfter.projectedTotalDelta)} pts
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    Escala oficial 270,0 pts
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Impacto Imediato no Caixa</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span
                      className={`text-xl font-bold ${
                        xray.financials.upfrontCashDelta > 0
                          ? 'text-emerald-400'
                          : xray.financials.upfrontCashDelta < 0
                          ? 'text-rose-300'
                          : 'text-slate-200'
                      }`}
                    >
                      {xray.financials.upfrontCashDelta > 0
                        ? `+${formatBRL(xray.financials.upfrontCashDelta)}`
                        : xray.financials.upfrontCashDelta < 0
                        ? `-${formatBRL(Math.abs(xray.financials.upfrontCashDelta))}`
                        : 'R$ 0'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    Folha anual:{' '}
                    {xray.financials.annualPayrollDelta >= 0 ? '+' : '-'}
                    {formatBRL(Math.abs(xray.financials.annualPayrollDelta))}
                  </div>
                </div>
              </div>

              {/* Conexão Direta com a Temporada (4 Pilares) */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-white">
                  Conexão Direta com a Temporada
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Enredo e Laboratório</div>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">{xray.seasonConnections.enredo}</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                    <Music className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Samba-Enredo e Quadra</div>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">{xray.seasonConnections.samba}</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                    <Hammer className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Barracão e Finanças</div>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">{xray.seasonConnections.barracao}</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                    <BarChart3 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Notas Finais na Avenida</div>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">{xray.seasonConnections.notasFinais}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabela Enxuta dos 9 Quesitos */}
              <div className="rounded-lg border border-slate-800 overflow-hidden bg-slate-950/60">
                <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Modificador Ativo de Contratos e Entrosamento nos Quesitos</span>
                  <span className="text-slate-400">Aplicado na simulação da apuração</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-3 divide-x divide-y divide-slate-800/70 text-xs tabular-nums">
                  {xray.quesitoImpacts.map((q) => (
                    <div key={q.label} className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-slate-300 truncate">{q.label}</span>
                      <span
                        className={`font-semibold shrink-0 ${
                          q.delta > 0 ? 'text-emerald-400' : q.delta < 0 ? 'text-rose-400' : 'text-slate-500'
                        }`}
                      >
                        {formatSigned(q.delta)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alternativas imediatas se a negociação falhou ou perdeu profissional */}
              {xray.alternativeTargets && xray.alternativeTargets.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-white">
                    Plano B Imediato no Mercado ({xray.roleLabel})
                  </h3>
                  <div className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60 overflow-hidden">
                    {xray.alternativeTargets.map((alt) => (
                      <div
                        key={alt.id}
                        className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{alt.name}</div>
                          <div className="text-slate-400 tabular-nums mt-0.5">
                            Rating {alt.rating} · {formatBRL(alt.salary)}/ano ·{' '}
                            {alt.status === 'free_agent' ? 'Agente Livre' : 'Em atividade'}
                          </div>
                        </div>
                        {onSelectAlternative && (
                          <button
                            type="button"
                            onClick={() => onSelectAlternative(alt.id)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>Abrir Disputa</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* MODO B: RAIO-X COMPLETO DO ELENCO */}
          {!xray && squadSummary && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Força da Comissão</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-white">{squadSummary.averageRating.toFixed(1)}</span>
                    <span className="text-xs text-slate-400">
                      vs média {squadSummary.divisionAverageRating.toFixed(1)}
                    </span>
                  </div>
                  <div className="text-xs text-amber-400 mt-1 tabular-nums">
                    #{squadSummary.staffRankInDivision} de {squadSummary.totalDivisionSchools} na divisão
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Entrosamento Médio</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-white">{squadSummary.averageChemistry}%</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1 tabular-nums">
                    {squadSummary.renewedCount}/7 blindados · {squadSummary.poachedThreatCount} sob assédio
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Impacto nas Notas (270)</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span
                      className={`text-xl font-bold ${
                        squadSummary.totalProjectedScoreDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(squadSummary.totalProjectedScoreDelta)} pts
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1 tabular-nums">
                    Enr {formatSigned(squadSummary.enredoModifier)} · Bar {formatSigned(squadSummary.barracaoModifier)} · Sam {formatSigned(squadSummary.sambaModifier)}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400">Folha Anual da Comissão</div>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold text-white">
                      {formatBRL(squadSummary.totalAnnualPayroll)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    7 cargos titulares na temporada
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Comparativo Cargo a Cargo vs Média da Divisão</span>
                  </div>
                  <span className="text-slate-400">Entrosamento e status contratual</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="text-left py-2.5 px-4 font-semibold">Cargo / Profissional</th>
                        <th className="text-right py-2.5 px-3 font-semibold">Nível</th>
                        <th className="text-right py-2.5 px-3 font-semibold">Média Div.</th>
                        <th className="text-right py-2.5 px-3 font-semibold">Entros.</th>
                        <th className="text-left py-2.5 px-3 font-semibold">Contrato</th>
                        <th className="text-right py-2.5 px-4 font-semibold">Delta Quesito</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 tabular-nums">
                      {squadSummary.roleBreakdown.map((row) => {
                        const aboveAvg = row.rating >= row.divisionAvgRoleRating;
                        return (
                          <tr key={row.roleKey} className="hover:bg-slate-900/50">
                            <td className="py-2.5 px-4">
                              <div className="font-semibold text-white">{row.name}</div>
                              <div className="text-slate-400">
                                {row.roleLabel} · {row.seasonImpactLabel}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right font-semibold text-white">
                              {row.rating}
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <span className={aboveAvg ? 'text-emerald-400' : 'text-rose-400'}>
                                {row.divisionAvgRoleRating.toFixed(1)}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-200">
                              {row.chemistry}%
                            </td>
                            <td className="py-2.5 px-3">
                              <span
                                className={
                                  row.contractStatus === 'renovado'
                                    ? 'text-emerald-400 font-medium'
                                    : row.contractStatus === 'assediado_rival'
                                    ? 'text-rose-400 font-semibold'
                                    : 'text-amber-300'
                                }
                              >
                                {row.contractStatus === 'renovado'
                                  ? `Blindado ${currentYear}`
                                  : row.contractStatus === 'assediado_rival'
                                  ? 'Assédio Rival'
                                  : 'Pendente'}
                              </span>
                            </td>
                            <td className="py-2.5 px-4 text-right font-semibold">
                              <span
                                className={`inline-flex items-center gap-1 ${
                                  row.quesitoDelta > 0
                                    ? 'text-emerald-400'
                                    : row.quesitoDelta < 0
                                    ? 'text-rose-400'
                                    : 'text-slate-400'
                                }`}
                              >
                                {row.quesitoDelta > 0 ? (
                                  <TrendingUp className="w-3.5 h-3.5" />
                                ) : row.quesitoDelta < 0 ? (
                                  <TrendingDown className="w-3.5 h-3.5" />
                                ) : null}
                                {formatSigned(row.quesitoDelta)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Fechar Relatório
          </button>
        </div>
      </div>
    </div>
  );
};
