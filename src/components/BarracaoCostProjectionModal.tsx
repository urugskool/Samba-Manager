import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Download,
  SlidersHorizontal,
  Search,
  RotateCcw,
  Check,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  TrendingUp
} from 'lucide-react';
import { School } from '../types/carnaval';
import {
  ParadeScript,
  ParadeScriptService,
  BarracaoFieldSource,
  BarracaoProductionStatus
} from '../services/paradeScriptService';
import {
  buildBarracaoCostProjection,
  generateBarracaoProjectionCsv,
  PROJECTION_SCENARIOS,
  ProjectionScenarioId,
  ProjectionSimulationInputs,
  CostCategoryId,
  CostLedgerItem
} from '../services/barracaoCostProjectionService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

interface BarracaoCostProjectionModalProps {
  school: School;
  currentYear?: number;
  onClose: () => void;
  onUpdateSchool?: (updatedSchool: School) => void;
  onShowMessage?: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

type ModalTab = 'resumo' | 'planilha' | 'fluxo';
type SortField = 'order' | 'cost_desc' | 'cost_asc' | 'sector';

const formatBRL = (value: number): string => {
  const rounded = Math.round(value || 0);
  const prefix = rounded < 0 ? '-R$ ' : 'R$ ';
  return `${prefix}${Math.abs(rounded).toLocaleString('pt-BR')}`;
};

const formatCompactBRL = (value: number): string => {
  const abs = Math.abs(value || 0);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}R$ ${(abs / 1_000_000).toFixed(2).replace('.', ',')} mi`;
  }
  if (abs >= 1_000) {
    return `${sign}R$ ${(abs / 1_000).toFixed(0)} mil`;
  }
  return formatBRL(value);
};

const STATUS_LABELS: Record<BarracaoProductionStatus, string> = {
  planejado: 'Planejado',
  em_construcao: 'Em construção',
  concluido: 'Concluído'
};

const SOURCE_LABELS: Record<BarracaoFieldSource, string> = {
  definido: 'Definido',
  estimativa: 'Estimativa',
  a_definir: 'A definir'
};

export const BarracaoCostProjectionModal: React.FC<BarracaoCostProjectionModalProps> = ({
  school,
  currentYear = 2027,
  onClose,
  onUpdateSchool,
  onShowMessage
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('resumo');
  const [inputs, setInputs] = useState<ProjectionSimulationInputs>({
    scenarioId: 'base',
    materialAdjustmentPct: 0,
    contingencyPct: 10,
    extraExpectedRevenue: 0,
    includeFixedInfrastructure: true,
    includeTechnicalStaffPayroll: true
  });

  // Ledger filters & sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CostCategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | BarracaoProductionStatus>('all');
  const [sectorFilter, setSectorFilter] = useState<'all' | number>('all');
  const [sortBy, setSortBy] = useState<SortField>('order');

  // Inline item cost editing (only when school.customParadeScript exists)
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [draftCost, setDraftCost] = useState<string>('');
  const [draftSource, setDraftSource] = useState<BarracaoFieldSource>('definido');
  const [draftStatus, setDraftStatus] = useState<BarracaoProductionStatus>('planejado');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const report = useMemo(() => buildBarracaoCostProjection(school, inputs), [school, inputs]);

  const handleSelectScenario = (scenarioId: ProjectionScenarioId) => {
    const preset = PROJECTION_SCENARIOS[scenarioId];
    setInputs((prev) => ({
      ...prev,
      scenarioId,
      materialAdjustmentPct: preset.materialAdjustmentPct,
      contingencyPct: preset.contingencyPct
    }));
  };

  const handleResetSimulation = () => {
    setInputs({
      scenarioId: 'base',
      materialAdjustmentPct: 0,
      contingencyPct: 10,
      extraExpectedRevenue: 0,
      includeFixedInfrastructure: true,
      includeTechnicalStaffPayroll: true
    });
  };

  const filteredLedger = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = report.ledgerItems.filter((item) => {
      if (categoryFilter !== 'all' && item.costCategory !== categoryFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (sectorFilter !== 'all' && item.sectorNumber !== sectorFilter) return false;
      if (q) {
        const hay = `${item.name} ${item.sectorTitle} ${item.categoryLabel} ${item.responsible}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.slice().sort((a, b) => {
      if (sortBy === 'cost_desc') return b.projectedCost - a.projectedCost;
      if (sortBy === 'cost_asc') return a.projectedCost - b.projectedCost;
      if (sortBy === 'sector') {
        if (a.sectorNumber !== b.sectorNumber) return a.sectorNumber - b.sectorNumber;
        return a.orderNumber - b.orderNumber;
      }
      return a.orderNumber - b.orderNumber;
    });
  }, [report.ledgerItems, searchQuery, categoryFilter, statusFilter, sectorFilter, sortBy]);

  const filteredTotals = useMemo(() => {
    return filteredLedger.reduce(
      (acc, item) => ({
        base: acc.base + item.baseCost,
        projected: acc.projected + item.projectedCost
      }),
      { base: 0, projected: 0 }
    );
  }, [filteredLedger]);

  const startInlineEdit = (item: CostLedgerItem) => {
    setEditingItemId(item.id);
    setDraftCost(item.baseCost > 0 ? String(item.baseCost) : '');
    setDraftSource(item.costSource === 'a_definir' ? 'definido' : item.costSource);
    setDraftStatus(item.status);
  };

  const handleSaveInlineEdit = (itemId: string) => {
    if (!school.customParadeScript || !onUpdateSchool) return;
    const parsedCost = Number(draftCost.replace(/[^\d]/g, ''));
    const validCost = draftSource === 'a_definir' ? undefined : Number.isFinite(parsedCost) ? parsedCost : 0;

    const normalized = ParadeScriptService.normalizeParadeScript(
      school.customParadeScript as ParadeScript,
      school
    );
    const updatedScript = ParadeScriptService.updateBarracaoElementProduction(normalized, itemId, {
      cost: validCost,
      costSource: draftSource,
      status: draftStatus
    });

    ParadeScriptService.clearCache(school.id);
    ParadeScriptService.registerCustomScript(school.id, updatedScript);
    onUpdateSchool({
      ...school,
      customParadeScript: updatedScript
    });
    setEditingItemId(null);
    onShowMessage?.('Custo planejado atualizado no roteiro do barracão.', 'success');
  };

  const handleExportCsv = () => {
    const csv = generateBarracaoProjectionCsv(report);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projecao-barracao-${school.id}-${currentYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowMessage?.('Planilha CSV da projeção de custos do barracão exportada.', 'success');
  };

  const maxMonthlyOutlay = useMemo(
    () => Math.max(1, ...report.monthlyCashflow.map((m) => m.totalOutlay)),
    [report.monthlyCashflow]
  );

  const lowestProjectedMonth = useMemo(() => {
    return report.monthlyCashflow.reduce(
      (min, row) => (row.projectedCashAfterMonth < min.projectedCashAfterMonth ? row : min),
      report.monthlyCashflow[0]
    );
  }, [report.monthlyCashflow]);

  const fiscalLabel =
    report.fiscalHealthStatus === 'deficit'
      ? 'Déficit projetado'
      : report.fiscalHealthStatus === 'atencao'
      ? 'Margem apertada'
      : 'Caixa coberto';

  const fiscalTextColor =
    report.fiscalHealthStatus === 'deficit'
      ? 'text-rose-400'
      : report.fiscalHealthStatus === 'atencao'
      ? 'text-amber-400'
      : 'text-emerald-400';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="barracao-projection-title"
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <header className="px-6 py-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 bg-slate-900/50">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
              <span className="font-medium text-slate-300">{cleanSchoolName(school)}</span>
              <span aria-hidden="true">·</span>
              <span>{report.divisionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Temporada {currentYear}</span>
              <span aria-hidden="true">·</span>
              <span>{report.scriptStatusLabel}</span>
            </div>
            <h2
              id="barracao-projection-title"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight"
            >
              Projeção de Custos e Gastos no Barracão
            </h2>
            <p className="text-xs text-slate-400 truncate max-w-2xl">
              Enredo: {report.enredoTitle} — {report.barracaoTypeLabel}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Exportar CSV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar modal de projeção financeira"
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Primary KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-800 bg-slate-900/30 shrink-0 divide-y lg:divide-y-0 divide-x divide-slate-800">
          <div className="px-6 py-4 space-y-1">
            <div className="text-xs text-slate-400">Caixa disponível (+ extras)</div>
            <div className="text-xl font-bold font-mono tabular-nums text-white">
              {formatBRL(report.availableFundsWithExtra)}
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              Caixa atual: {formatCompactBRL(report.currentCash)}
            </div>
          </div>

          <div className="px-6 py-4 space-y-1">
            <div className="text-xs text-slate-400">Custo total projetado</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-400">
              {formatBRL(report.grandTotalProjected)}
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              Produção: {formatCompactBRL(report.productionProjectedSubtotal)} · Reserva: {formatCompactBRL(report.contingencyAmount)}
            </div>
          </div>

          <div className="px-6 py-4 space-y-1">
            <div className="text-xs text-slate-400">Saldo projetado pós-barracão</div>
            <div className={`text-xl font-bold font-mono tabular-nums ${fiscalTextColor}`}>
              {formatBRL(report.projectedFinalBalance)}
            </div>
            <div className={`text-xs font-medium flex items-center gap-1.5 ${fiscalTextColor}`}>
              {report.fiscalHealthStatus === 'deficit' ? (
                <TrendingDown className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{fiscalLabel}</span>
              <span className="text-slate-500 font-mono tabular-nums">· Cobertura {report.coveragePct}%</span>
            </div>
          </div>

          <div className="px-6 py-4 space-y-1">
            <div className="text-xs text-slate-400">Mínimo da divisão ({report.divisionLabel})</div>
            <div className="text-xl font-bold font-mono tabular-nums text-slate-100">
              {formatBRL(report.divisionMinimumBudget)}
            </div>
            <div className="text-xs text-slate-400">
              {report.minimumGap > 0 ? (
                <span className="text-amber-400 font-mono tabular-nums">
                  Faltam {formatCompactBRL(report.minimumGap)} para o mínimo
                </span>
              ) : (
                <span className="text-emerald-400">Acima do mínimo regulamentar</span>
              )}
            </div>
          </div>
        </section>

        {/* Navigation Tabs + Scenario Quick Bar */}
        <div className="px-6 py-3 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shrink-0 bg-slate-950">
          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setActiveTab('resumo')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'resumo'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Resumo e Cenários
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('planilha')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'planilha'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Planilha por Elemento ({report.ledgerItems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fluxo')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'fluxo'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Cronograma Mensal (Abr–Fev)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Cenário:</span>
            <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
              {(Object.keys(PROJECTION_SCENARIOS) as ProjectionScenarioId[]).map((sid) => {
                const sc = PROJECTION_SCENARIOS[sid];
                const isActive = inputs.scenarioId === sid;
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => handleSelectScenario(sid)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleResetSimulation}
              className="px-2.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 flex items-center gap-1 transition whitespace-nowrap shrink-0 cursor-pointer"
              title="Restaurar parâmetros da simulação"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Honest notice when no confirmed script exists yet */}
          {!report.hasConfirmedScript && (
            <div className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-semibold text-slate-200">
                  {report.hasCustomScript
                    ? 'Roteiro ainda salvo como rascunho — valores sujeitos a confirmação.'
                    : 'Projeção calculada com estimativas base da divisão (nenhum roteiro confirmado ainda).'}
                </p>
                <p className="text-slate-400">
                  Esta simulação é exclusivamente para planejamento financeiro e não altera o saldo de caixa da escola.
                </p>
              </div>
            </div>
          )}

          {/* TAB 1: RESUMO & CENÁRIOS */}
          {activeTab === 'resumo' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 7 cols: Category breakdown */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-baseline justify-between border-b border-slate-800 pb-2.5">
                    <div>
                      <h3 className="text-sm font-semibold text-white">Distribuição por Centro de Custo</h3>
                      <p className="text-xs text-slate-400">
                        Composição dos gastos previstos no barracão, estrutura e equipe técnica
                      </p>
                    </div>
                    <span className="text-xs text-slate-400 font-mono tabular-nums">
                      {report.categories.length} frentes
                    </span>
                  </div>

                  <div className="divide-y divide-slate-800/80 border border-slate-800 rounded-xl bg-slate-900/40">
                    {report.categories.map((cat) => (
                      <div key={cat.id} className="p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-100">{cat.label}</div>
                            <div className="text-xs text-slate-400">{cat.description}</div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold font-mono tabular-nums text-white">
                              {formatBRL(cat.projectedTotal)}
                            </div>
                            <div className="text-xs text-slate-400 font-mono tabular-nums">
                              {cat.sharePct.toFixed(1)}% · {cat.itemCount} {cat.itemCount === 1 ? 'item' : 'itens'}
                            </div>
                          </div>
                        </div>

                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full transition-all duration-200"
                            style={{ width: `${Math.min(100, Math.max(2, cat.sharePct))}%` }}
                          />
                        </div>

                        {(cat.realizedTotal > 0 || cat.inProgressTotal > 0) && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
                            <span className="text-emerald-400">Concluído: {formatCompactBRL(cat.realizedTotal)}</span>
                            <span className="text-sky-400">Em construção: {formatCompactBRL(cat.inProgressTotal)}</span>
                            <span>Planejado: {formatCompactBRL(cat.plannedTotal)}</span>
                          </div>
                        )}
                      </div>
                    ))}

                    {report.contingencyAmount > 0 && (
                      <div className="p-4 flex items-center justify-between gap-4 bg-slate-900/60">
                        <div>
                          <div className="text-sm font-semibold text-slate-200">
                            Reserva de Contingência ({inputs.contingencyPct}%)
                          </div>
                          <div className="text-xs text-slate-400">
                            Margem de segurança sobre alegorias, fantasias e quesitos técnicos
                          </div>
                        </div>
                        <div className="text-sm font-bold font-mono tabular-nums text-amber-300">
                          {formatBRL(report.contingencyAmount)}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Execution & Provenance Summary Table */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                      <h4 className="text-xs font-semibold text-slate-300">Andamento Financeiro da Produção</h4>
                      <dl className="space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <dt className="text-emerald-400">Concluído no barracão</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {formatBRL(report.realizedTotal)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-sky-400">Em construção</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {formatBRL(report.inProgressTotal)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-amber-400">Planejado (não iniciado)</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {formatBRL(report.plannedTotal)}
                          </dd>
                        </div>
                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                          <dt className="text-slate-300 font-semibold">Saldo restante a desembolsar</dt>
                          <dd className="font-mono tabular-nums text-white font-bold">
                            {formatBRL(report.remainingToDisburse)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                      <h4 className="text-xs font-semibold text-slate-300">Confiabilidade dos Valores (Produção)</h4>
                      <dl className="space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <dt className="text-emerald-400">Definidos pelo jogador</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {formatBRL(report.definedCostTotal)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-amber-400">Estimativas indicativas</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {formatBRL(report.estimatedCostTotal)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-slate-400">Itens marcados &quot;A definir&quot;</dt>
                          <dd className="font-mono tabular-nums text-slate-200 font-semibold">
                            {report.undefinedCostCount} {report.undefinedCostCount === 1 ? 'item' : 'itens'}
                          </dd>
                        </div>
                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                          <dt className="text-slate-300 font-semibold">Base de produção sem ajustes</dt>
                          <dd className="font-mono tabular-nums text-white font-bold">
                            {formatBRL(report.productionBaseSubtotal)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Right 5 cols: Interactive Financial Simulator Controls */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                        <h3 className="text-sm font-semibold text-white">Simulador de Planejamento</h3>
                      </div>
                      <span className="text-xs text-slate-400">Não altera seu caixa</span>
                    </div>

                    {/* Material adjustment slider */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="material-adj-slider" className="text-slate-300 font-medium">
                          Ajuste de materiais e acabamento
                        </label>
                        <span
                          className={`font-mono tabular-nums font-bold ${
                            inputs.materialAdjustmentPct > 0
                              ? 'text-amber-400'
                              : inputs.materialAdjustmentPct < 0
                              ? 'text-emerald-400'
                              : 'text-slate-300'
                          }`}
                        >
                          {inputs.materialAdjustmentPct > 0 ? '+' : ''}
                          {inputs.materialAdjustmentPct}%
                        </span>
                      </div>
                      <input
                        id="material-adj-slider"
                        type="range"
                        min={-25}
                        max={35}
                        step={5}
                        value={inputs.materialAdjustmentPct}
                        onChange={(e) =>
                          setInputs((prev) => ({
                            ...prev,
                            materialAdjustmentPct: Number(e.target.value)
                          }))
                        }
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-slate-500 font-mono tabular-nums">
                        <span>-25% (Enxuto)</span>
                        <span>0% (Base)</span>
                        <span>+35% (Luxo)</span>
                      </div>
                    </div>

                    {/* Contingency reserve slider */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="contingency-slider" className="text-slate-300 font-medium">
                          Reserva para imprevistos
                        </label>
                        <span className="font-mono tabular-nums font-bold text-amber-300">
                          {inputs.contingencyPct}% ({formatCompactBRL(report.contingencyAmount)})
                        </span>
                      </div>
                      <input
                        id="contingency-slider"
                        type="range"
                        min={0}
                        max={20}
                        step={1}
                        value={inputs.contingencyPct}
                        onChange={(e) =>
                          setInputs((prev) => ({
                            ...prev,
                            contingencyPct: Number(e.target.value)
                          }))
                        }
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-slate-500 font-mono tabular-nums">
                        <span>0%</span>
                        <span>10%</span>
                        <span>20%</span>
                      </div>
                    </div>

                    {/* Additional expected revenue */}
                    <div className="space-y-1.5">
                      <label htmlFor="extra-revenue-input" className="block text-xs text-slate-300 font-medium">
                        Receitas extras previstas (eventos, feijoadas, patrocínios)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                          R$
                        </span>
                        <input
                          id="extra-revenue-input"
                          type="number"
                          min={0}
                          step={50000}
                          value={inputs.extraExpectedRevenue || ''}
                          placeholder="0"
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              extraExpectedRevenue: Math.max(0, Number(e.target.value) || 0)
                            }))
                          }
                          className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm font-mono tabular-nums text-white"
                        />
                      </div>
                    </div>

                    {/* Scope toggles */}
                    <div className="space-y-2.5 pt-2 border-t border-slate-800">
                      <label className="flex items-center justify-between gap-3 text-xs text-slate-300 cursor-pointer">
                        <span>Incluir infraestrutura fixa do barracão</span>
                        <input
                          type="checkbox"
                          checked={inputs.includeFixedInfrastructure}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              includeFixedInfrastructure: e.target.checked
                            }))
                          }
                          className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-3 text-xs text-slate-300 cursor-pointer">
                        <span>Incluir folha técnica anual do Carnaval</span>
                        <input
                          type="checkbox"
                          checked={inputs.includeTechnicalStaffPayroll}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              includeTechnicalStaffPayroll: e.target.checked
                            }))
                          }
                          className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                        />
                      </label>
                    </div>

                    {/* Diagnostic verdict */}
                    <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center gap-2 font-semibold">
                        {report.fiscalHealthStatus === 'deficit' ? (
                          <>
                            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                            <span className="text-rose-400">Atenção: projeção excede os recursos disponíveis</span>
                          </>
                        ) : report.fiscalHealthStatus === 'atencao' ? (
                          <>
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                            <span className="text-amber-400">Orçamento coberto, mas com folga abaixo de 12%</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="text-emerald-400">Planejamento equilibrado para a temporada</span>
                          </>
                        )}
                      </div>
                      <p className="text-slate-400 leading-relaxed">
                        {report.fiscalHealthStatus === 'deficit'
                          ? `Será necessário captar ao menos ${formatBRL(Math.abs(report.projectedFinalBalance))} em patrocínios/eventos ou reduzir custos no barracão para evitar déficit.`
                          : `Após cumprir toda a projeção do barracão, a tesouraria manteria ${formatBRL(report.projectedFinalBalance)} de saldo disponível.`}
                      </p>
                    </div>
                  </div>

                  {/* Sector cost breakdown */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <h4 className="text-xs font-semibold text-slate-300">Custo de Produção por Setor do Enredo</h4>
                    <div className="divide-y divide-slate-800/70">
                      {report.sectors.map((sec) => (
                        <div key={sec.sectorNumber} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                          <div className="min-w-0">
                            <div className="font-medium text-slate-200 truncate">
                              Setor {sec.sectorNumber} · {sec.sectorTitle.replace(/^Setor\s*\d+\s*[:\-–—]\s*/i, '')}
                            </div>
                            <div className="text-slate-500">
                              {sec.itemCount} elementos · {sec.concludedCount} concluídos
                            </div>
                          </div>
                          <div className="text-right shrink-0 font-mono tabular-nums">
                            <div className="font-semibold text-white">{formatCompactBRL(sec.projectedTotal)}</div>
                            <div className="text-[11px] text-slate-500">{sec.sharePct.toFixed(1)}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PLANILHA DETALHADA POR ELEMENTO */}
          {activeTab === 'planilha' && (
            <div className="space-y-4">
              {/* Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
                <div className="lg:col-span-4 relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar ala, alegoria, setor ou responsável..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-900 border border-slate-800 focus:border-amber-500 focus:outline-none text-xs text-white placeholder:text-slate-500"
                  />
                </div>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'all' | CostCategoryId)}
                  aria-label="Filtrar por categoria"
                  className="lg:col-span-3 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
                >
                  <option value="all">Todas as categorias</option>
                  <option value="alegorias_tripes">Alegorias, Abre-Alas e Tripés</option>
                  <option value="fantasias_alas">Fantasias e Alas</option>
                  <option value="quesitos_tecnicos">Comissão, Casais e Bateria</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | BarracaoProductionStatus)}
                  aria-label="Filtrar por status"
                  className="lg:col-span-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
                >
                  <option value="all">Todos os status</option>
                  <option value="planejado">Planejado</option>
                  <option value="em_construcao">Em construção</option>
                  <option value="concluido">Concluído</option>
                </select>

                <select
                  value={sectorFilter}
                  onChange={(e) =>
                    setSectorFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  aria-label="Filtrar por setor"
                  className="lg:col-span-1 px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
                >
                  <option value="all">Setor</option>
                  {report.sectors.map((s) => (
                    <option key={s.sectorNumber} value={s.sectorNumber}>
                      S{s.sectorNumber}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortField)}
                  aria-label="Ordenar planilha"
                  className="lg:col-span-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
                >
                  <option value="order">Ordem do desfile</option>
                  <option value="cost_desc">Maior custo</option>
                  <option value="cost_asc">Menor custo</option>
                  <option value="sector">Por setor</option>
                </select>
              </div>

              {/* Ledger Table */}
              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/30">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/70 text-[11px] font-semibold text-slate-400">
                        <th className="py-3 px-3 w-12">#</th>
                        <th className="py-3 px-3">Elemento e Setor</th>
                        <th className="py-3 px-3">Situação</th>
                        <th className="py-3 px-3">Origem</th>
                        <th className="py-3 px-3">Responsável / Prazo</th>
                        <th className="py-3 px-3 text-right">Custo Base</th>
                        <th className="py-3 px-3 text-right">Projeção</th>
                        {report.hasCustomScript && onUpdateSchool && (
                          <th className="py-3 px-3 text-right w-20">Ajuste</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 text-xs">
                      {filteredLedger.length === 0 ? (
                        <tr>
                          <td
                            colSpan={report.hasCustomScript && onUpdateSchool ? 8 : 7}
                            className="py-10 text-center text-slate-500"
                          >
                            Nenhum elemento encontrado com os filtros selecionados.
                          </td>
                        </tr>
                      ) : (
                        filteredLedger.map((item) => {
                          const isEditing = editingItemId === item.id;
                          return (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                              <td className="py-3 px-3 font-mono tabular-nums text-slate-500">
                                {String(item.orderNumber).padStart(2, '0')}
                              </td>
                              <td className="py-3 px-3">
                                <div className="font-semibold text-slate-100">{item.name}</div>
                                <div className="text-[11px] text-slate-400">
                                  Setor {item.sectorNumber} · {item.categoryLabel}
                                  {item.componentsCount > 0 ? ` · ${item.componentsCount} comp.` : ''}
                                </div>
                              </td>
                              <td className="py-3 px-3 whitespace-nowrap">
                                {isEditing ? (
                                  <select
                                    value={draftStatus}
                                    onChange={(e) => setDraftStatus(e.target.value as BarracaoProductionStatus)}
                                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-white"
                                  >
                                    <option value="planejado">Planejado</option>
                                    <option value="em_construcao">Em construção</option>
                                    <option value="concluido">Concluído</option>
                                  </select>
                                ) : (
                                  <span
                                    className={
                                      item.status === 'concluido'
                                        ? 'text-emerald-400 font-medium'
                                        : item.status === 'em_construcao'
                                        ? 'text-sky-400 font-medium'
                                        : 'text-slate-300'
                                    }
                                  >
                                    {STATUS_LABELS[item.status]}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 whitespace-nowrap">
                                {isEditing ? (
                                  <select
                                    value={draftSource}
                                    onChange={(e) => setDraftSource(e.target.value as BarracaoFieldSource)}
                                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-white"
                                  >
                                    <option value="definido">Definido</option>
                                    <option value="estimativa">Estimativa</option>
                                    <option value="a_definir">A definir</option>
                                  </select>
                                ) : (
                                  <span
                                    className={
                                      item.costSource === 'definido'
                                        ? 'text-emerald-400'
                                        : item.costSource === 'estimativa'
                                        ? 'text-amber-400'
                                        : 'text-slate-500'
                                    }
                                  >
                                    {SOURCE_LABELS[item.costSource]}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 text-slate-400">
                                <div className="truncate max-w-[190px] text-slate-300">{item.responsible}</div>
                                <div className="text-[11px] text-slate-500">{item.deadline}</div>
                              </td>
                              <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-300 whitespace-nowrap">
                                {isEditing ? (
                                  <input
                                    type="number"
                                    min={0}
                                    step={1000}
                                    disabled={draftSource === 'a_definir'}
                                    value={draftSource === 'a_definir' ? '' : draftCost}
                                    onChange={(e) => setDraftCost(e.target.value)}
                                    placeholder="0"
                                    className="w-28 px-2 py-1 rounded bg-slate-950 border border-amber-500 text-right text-xs font-mono text-white disabled:opacity-40"
                                  />
                                ) : item.costSource === 'a_definir' ? (
                                  <span className="text-slate-500">A definir</span>
                                ) : (
                                  formatBRL(item.baseCost)
                                )}
                              </td>
                              <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap">
                                {item.costSource === 'a_definir' ? '—' : formatBRL(item.projectedCost)}
                              </td>
                              {report.hasCustomScript && onUpdateSchool && (
                                <td className="py-3 px-3 text-right whitespace-nowrap">
                                  {isEditing ? (
                                    <div className="flex items-center justify-end gap-1">
                                      <button
                                        type="button"
                                        onClick={() => handleSaveInlineEdit(item.id)}
                                        aria-label="Salvar custo do elemento"
                                        className="p-1.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 cursor-pointer"
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingItemId(null)}
                                        aria-label="Cancelar edição"
                                        className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => startInlineEdit(item)}
                                      className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition cursor-pointer"
                                      title="Editar custo planejado deste elemento"
                                      aria-label={`Editar custo de ${item.name}`}
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </td>
                              )}
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-slate-800 bg-slate-900/80 text-xs font-semibold">
                        <td colSpan={5} className="py-3 px-3 text-slate-300">
                          Subtotal filtrado ({filteredLedger.length} {filteredLedger.length === 1 ? 'elemento' : 'elementos'})
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-300 whitespace-nowrap">
                          {formatBRL(filteredTotals.base)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-amber-400 whitespace-nowrap">
                          {formatBRL(filteredTotals.projected)}
                        </td>
                        {report.hasCustomScript && onUpdateSchool && <td />}
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CRONOGRAMA MENSAL DE DESEMBOLSO */}
          {activeTab === 'fluxo' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Curva Estimada de Desembolso Mensal (Abril a Fevereiro)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Distribuição proporcional por fase de barracão (pico entre setembro e dezembro) comparada aos recursos disponíveis
                  </p>
                </div>
                {lowestProjectedMonth && (
                  <div className="text-xs text-right font-mono tabular-nums">
                    <span className="text-slate-400">Menor saldo previsto: </span>
                    <span
                      className={
                        lowestProjectedMonth.projectedCashAfterMonth < 0
                          ? 'text-rose-400 font-bold'
                          : 'text-emerald-400 font-bold'
                      }
                    >
                      {formatBRL(lowestProjectedMonth.projectedCashAfterMonth)} ({lowestProjectedMonth.monthLabel})
                    </span>
                  </div>
                )}
              </div>

              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/30">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/70 text-[11px] font-semibold text-slate-400">
                        <th className="py-3 px-4">Mês</th>
                        <th className="py-3 px-4">Fase do Barracão</th>
                        <th className="py-3 px-4 w-44">Ritmo de Gasto</th>
                        <th className="py-3 px-4 text-right">Produção</th>
                        <th className="py-3 px-4 text-right">Fixo / Equipe</th>
                        <th className="py-3 px-4 text-right">Total Mês</th>
                        <th className="py-3 px-4 text-right">Acumulado</th>
                        <th className="py-3 px-4 text-right">Saldo Projetado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 text-xs">
                      {report.monthlyCashflow.map((row) => {
                        const barWidth = Math.round((row.totalOutlay / maxMonthlyOutlay) * 100);
                        const isNegative = row.projectedCashAfterMonth < 0;
                        return (
                          <tr key={row.monthId} className="hover:bg-slate-900/50 transition-colors">
                            <td className="py-3 px-4 font-semibold text-slate-200 whitespace-nowrap">
                              {row.monthLabel}
                            </td>
                            <td className="py-3 px-4 text-slate-400 whitespace-nowrap">{row.phaseLabel}</td>
                            <td className="py-3 px-4">
                              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${isNegative ? 'bg-rose-500' : 'bg-amber-400'}`}
                                  style={{ width: `${Math.max(4, barWidth)}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300 whitespace-nowrap">
                              {formatBRL(row.productionOutlay)}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400 whitespace-nowrap">
                              {formatBRL(row.fixedOutlay)}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-white whitespace-nowrap">
                              {formatBRL(row.totalOutlay)}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400 whitespace-nowrap">
                              {formatBRL(row.cumulativeOutlay)}
                            </td>
                            <td
                              className={`py-3 px-4 text-right font-mono tabular-nums font-bold whitespace-nowrap ${
                                isNegative ? 'text-rose-400' : 'text-emerald-400'
                              }`}
                            >
                              {formatBRL(row.projectedCashAfterMonth)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean Action Footer */}
        <footer className="px-6 py-4 border-t border-slate-800 bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400">
            Valores estimados servem apenas para planejamento financeiro e não debitam automaticamente o caixa da agremiação.
          </div>
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fechar Projeção
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
