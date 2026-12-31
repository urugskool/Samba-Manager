import { School, DivisionId } from '../types/carnaval';
import {
  ParadeScript,
  ParadeScriptElement,
  ParadeScriptService,
  BarracaoProductionStatus,
  BarracaoFieldSource
} from './paradeScriptService';
import { CUSTOS_FIXOS_BARRACAO } from './financasFMService';
import { REGRAS_ORCAMENTO_POR_DIVISAO } from './demonstrativoFinanceiroService';
import { TipoBarracao } from '../types/financasFM';

export type ProjectionScenarioId = 'enxuto' | 'base' | 'luxo';

export type CostCategoryId =
  | 'alegorias_tripes'
  | 'fantasias_alas'
  | 'quesitos_tecnicos'
  | 'infraestrutura_barracao'
  | 'folha_tecnica';

export interface ProjectionSimulationInputs {
  scenarioId: ProjectionScenarioId;
  materialAdjustmentPct: number; // -25 to +35 applied to non-completed production elements
  contingencyPct: number; // 0 to 20 applied to total production subtotal
  extraExpectedRevenue: number; // Additional planned revenue (events, sponsors, etc.)
  includeFixedInfrastructure: boolean;
  includeTechnicalStaffPayroll: boolean;
}

export interface CostLedgerItem {
  id: string;
  orderNumber: number;
  name: string;
  sectorNumber: number;
  sectorTitle: string;
  elementType: string;
  categoryLabel: string;
  costCategory: CostCategoryId;
  status: BarracaoProductionStatus;
  costSource: BarracaoFieldSource;
  baseCost: number;
  projectedCost: number;
  deadline: string;
  responsible: string;
  componentsCount: number;
  isEditableInScript: boolean;
}

export interface CategoryBreakdown {
  id: CostCategoryId;
  label: string;
  description: string;
  itemCount: number;
  baseTotal: number;
  projectedTotal: number;
  realizedTotal: number;
  inProgressTotal: number;
  plannedTotal: number;
  sharePct: number;
}

export interface SectorCostBreakdown {
  sectorNumber: number;
  sectorTitle: string;
  itemCount: number;
  baseTotal: number;
  projectedTotal: number;
  concludedCount: number;
  pendingCount: number;
  sharePct: number;
}

export interface MonthlyCashflowRow {
  monthId: string;
  monthLabel: string;
  phaseLabel: string;
  productionOutlay: number;
  fixedOutlay: number;
  totalOutlay: number;
  cumulativeOutlay: number;
  projectedCashAfterMonth: number;
}

export interface BarracaoCostProjectionReport {
  schoolName: string;
  division: DivisionId;
  divisionLabel: string;
  barracaoType: TipoBarracao;
  barracaoTypeLabel: string;
  hasConfirmedScript: boolean;
  hasCustomScript: boolean;
  scriptStatusLabel: string;
  enredoTitle: string;

  // Cash & division benchmarks
  currentCash: number;
  availableFundsWithExtra: number;
  divisionMinimumBudget: number;
  divisionIdealBudget: number;
  minimumGap: number;

  // Totals
  productionBaseSubtotal: number;
  productionProjectedSubtotal: number;
  fixedInfrastructureCost: number;
  technicalStaffCost: number;
  contingencyAmount: number;
  grandTotalProjected: number;
  projectedFinalBalance: number;
  coveragePct: number;
  fiscalHealthStatus: 'saudavel' | 'atencao' | 'deficit';

  // Execution status split (production elements)
  realizedTotal: number;
  inProgressTotal: number;
  plannedTotal: number;
  remainingToDisburse: number;

  // Source transparency split
  definedCostTotal: number;
  estimatedCostTotal: number;
  undefinedCostCount: number;

  // Detailed breakdowns
  categories: CategoryBreakdown[];
  sectors: SectorCostBreakdown[];
  ledgerItems: CostLedgerItem[];
  monthlyCashflow: MonthlyCashflowRow[];
}

export const PROJECTION_SCENARIOS: Record<
  ProjectionScenarioId,
  {
    id: ProjectionScenarioId;
    label: string;
    subtitle: string;
    materialAdjustmentPct: number;
    contingencyPct: number;
  }
> = {
  enxuto: {
    id: 'enxuto',
    label: 'Conservador',
    subtitle: 'Reaproveitamento de estruturas e materiais de menor custo (-15%)',
    materialAdjustmentPct: -15,
    contingencyPct: 5
  },
  base: {
    id: 'base',
    label: 'Plano Atual',
    subtitle: 'Valores cadastrados no barracão com reserva padrão de 10%',
    materialAdjustmentPct: 0,
    contingencyPct: 10
  },
  luxo: {
    id: 'luxo',
    label: 'Briga pelo Título',
    subtitle: 'Acabamento premium, iluminação especial e reserva de 15% (+20%)',
    materialAdjustmentPct: 20,
    contingencyPct: 15
  }
};

const BARRACAO_LABELS: Record<TipoBarracao, string> = {
  cidade_do_samba_1: 'Cidade do Samba 1 (LIESA)',
  cidade_do_samba_2: 'Cidade do Samba 2 (Série Ouro)',
  galpao_campinho: 'Galpão Coletivo / Campinho',
  galpao_comunitario: 'Galpão Comunitário Partilhado',
  galpao_quadra: 'Anexo da Quadra / Galpão Cedido',
  galpao_alugado_proprio: 'Galpão Particular Alugado'
};

const SEASON_DISBURSEMENT_CURVE: {
  monthId: string;
  monthLabel: string;
  phaseLabel: string;
  productionWeight: number;
  fixedWeight: number;
}[] = [
  { monthId: 'abr', monthLabel: 'Abril', phaseLabel: 'Enredo & Projetos', productionWeight: 0.04, fixedWeight: 0.09 },
  { monthId: 'mai', monthLabel: 'Maio', phaseLabel: 'Pesquisa & Protótipos', productionWeight: 0.05, fixedWeight: 0.09 },
  { monthId: 'jun', monthLabel: 'Junho', phaseLabel: 'Compras Iniciais', productionWeight: 0.07, fixedWeight: 0.09 },
  { monthId: 'jul', monthLabel: 'Julho', phaseLabel: 'Ferragem & Chassis', productionWeight: 0.09, fixedWeight: 0.09 },
  { monthId: 'ago', monthLabel: 'Agosto', phaseLabel: 'Escultura & Carpintaria', productionWeight: 0.11, fixedWeight: 0.09 },
  { monthId: 'set', monthLabel: 'Setembro', phaseLabel: 'Corte de Fantasias', productionWeight: 0.12, fixedWeight: 0.09 },
  { monthId: 'out', monthLabel: 'Outubro', phaseLabel: 'Ateliê em Ritmo Alto', productionWeight: 0.13, fixedWeight: 0.09 },
  { monthId: 'nov', monthLabel: 'Novembro', phaseLabel: 'Adereços & Revestimento', productionWeight: 0.14, fixedWeight: 0.09 },
  { monthId: 'dez', monthLabel: 'Dezembro', phaseLabel: 'Iluminação & Acabamento', productionWeight: 0.12, fixedWeight: 0.09 },
  { monthId: 'jan', monthLabel: 'Janeiro', phaseLabel: 'Entrega de Alas & Testes', productionWeight: 0.09, fixedWeight: 0.10 },
  { monthId: 'fev', monthLabel: 'Fevereiro', phaseLabel: 'Ajustes Finais & Pista', productionWeight: 0.04, fixedWeight: 0.09 }
];

export function classifyElementCostCategory(el: ParadeScriptElement): CostCategoryId {
  if (
    el.isAllegoryOrTripod ||
    el.type === 'abre_alas' ||
    el.type === 'alegoria' ||
    el.type === 'tripe' ||
    el.type === 'apoteose'
  ) {
    return 'alegorias_tripes';
  }
  if (
    el.type === 'comissao_frente' ||
    el.type === 'casal_mspb' ||
    el.type === 'bateria'
  ) {
    return 'quesitos_tecnicos';
  }
  return 'fantasias_alas';
}

export function getSchoolBarracaoType(school: School): TipoBarracao {
  const existing = (school as any).financas?.tipoBarracao as TipoBarracao | undefined;
  if (existing && CUSTOS_FIXOS_BARRACAO[existing]) {
    return existing;
  }
  if (school.division === 'especial') return 'cidade_do_samba_1';
  if (school.division === 'ouro') return 'cidade_do_samba_2';
  if (school.division === 'prata') return 'galpao_campinho';
  if (school.division === 'bronze') return 'galpao_comunitario';
  return 'galpao_quadra';
}

export function calculateSchoolTechnicalPayroll(school: School): number {
  if (!school.staff) return 0;
  return Object.values(school.staff).reduce((sum, member) => {
    const sal = typeof member?.salary === 'number' && !Number.isNaN(member.salary) ? member.salary : 0;
    return sum + sal;
  }, 0);
}

export function buildBarracaoCostProjection(
  school: School,
  inputs: ProjectionSimulationInputs
): BarracaoCostProjectionReport {
  const division = school.division;
  const divisionRule = REGRAS_ORCAMENTO_POR_DIVISAO[division] || REGRAS_ORCAMENTO_POR_DIVISAO.avaliacao;
  const barracaoType = getSchoolBarracaoType(school);
  const fixedCostsSpec = CUSTOS_FIXOS_BARRACAO[barracaoType];

  const hasCustomScript = Boolean(school.customParadeScript);
  const rawScript: ParadeScript = school.customParadeScript
    ? ParadeScriptService.normalizeParadeScript(school.customParadeScript as ParadeScript, school)
    : ParadeScriptService.getOrGenerateParadeScript(school, division);

  const hasConfirmedScript = hasCustomScript && rawScript.status === 'confirmado';
  const scriptStatusLabel = hasConfirmedScript
    ? 'Roteiro confirmado no barracão'
    : hasCustomScript
    ? 'Roteiro em rascunho'
    : 'Estimativa base (sem roteiro salvo)';

  const orderedElements = ParadeScriptService.getOrderedAvenueElements(rawScript);
  const factor = 1 + inputs.materialAdjustmentPct / 100;

  let productionBaseSubtotal = 0;
  let productionProjectedSubtotal = 0;
  let realizedTotal = 0;
  let inProgressTotal = 0;
  let plannedTotal = 0;
  let definedCostTotal = 0;
  let estimatedCostTotal = 0;
  let undefinedCostCount = 0;

  const ledgerItems: CostLedgerItem[] = orderedElements.map((el) => {
    const prod = el.barracaoProduction;
    const status: BarracaoProductionStatus = prod?.status || 'planejado';

    let costSource: BarracaoFieldSource;
    let baseCost: number;

    if (prod) {
      costSource = prod.costSource || (typeof prod.cost === 'number' ? 'estimativa' : 'a_definir');
      if (costSource === 'a_definir') {
        baseCost = 0;
        undefinedCostCount++;
      } else {
        baseCost = typeof prod.cost === 'number' && prod.cost >= 0 ? prod.cost : 0;
      }
    } else {
      const indicative = ParadeScriptService.getIndicativeProductionEstimate(el, division);
      costSource = 'estimativa';
      baseCost = indicative.cost;
    }

    // Completed items keep their realized base cost; pending/in-progress reflect scenario adjustment
    const projectedCost =
      status === 'concluido' ? Math.round(baseCost) : Math.max(0, Math.round(baseCost * factor));

    productionBaseSubtotal += baseCost;
    productionProjectedSubtotal += projectedCost;

    if (status === 'concluido') realizedTotal += projectedCost;
    else if (status === 'em_construcao') inProgressTotal += projectedCost;
    else plannedTotal += projectedCost;

    if (costSource === 'definido') definedCostTotal += baseCost;
    else if (costSource === 'estimativa') estimatedCostTotal += baseCost;

    return {
      id: el.id,
      orderNumber: el.orderNumber,
      name: el.name,
      sectorNumber: el.sectorNumber,
      sectorTitle: el.sectorTitle || `Setor ${el.sectorNumber}`,
      elementType: el.type,
      categoryLabel: el.categoryLabel,
      costCategory: classifyElementCostCategory(el),
      status,
      costSource,
      baseCost,
      projectedCost,
      deadline: prod?.deadline || 'A definir',
      responsible: prod?.responsible || ParadeScriptService.getDefaultResponsibleForElement(el.type, school),
      componentsCount: el.componentsCount || 0,
      isEditableInScript: hasCustomScript
    };
  });

  const fixedInfrastructureCost = inputs.includeFixedInfrastructure
    ? fixedCostsSpec.aluguer + fixedCostsSpec.manutencaoEnergia
    : 0;

  const technicalStaffCost = inputs.includeTechnicalStaffPayroll
    ? calculateSchoolTechnicalPayroll(school)
    : 0;

  const contingencyAmount = Math.round(productionProjectedSubtotal * (inputs.contingencyPct / 100));
  const grandTotalProjected =
    productionProjectedSubtotal + fixedInfrastructureCost + technicalStaffCost + contingencyAmount;

  const currentCash = Math.round(school.budget || 0);
  const availableFundsWithExtra = currentCash + Math.max(0, Math.round(inputs.extraExpectedRevenue || 0));
  const projectedFinalBalance = availableFundsWithExtra - grandTotalProjected;
  const coveragePct =
    grandTotalProjected > 0 ? Math.min(200, Math.round((availableFundsWithExtra / grandTotalProjected) * 100)) : 100;

  const remainingToDisburse = Math.max(0, grandTotalProjected - realizedTotal);
  const minimumGap = Math.max(0, divisionRule.minimoObrigatorio - grandTotalProjected);

  let fiscalHealthStatus: 'saudavel' | 'atencao' | 'deficit' = 'saudavel';
  if (projectedFinalBalance < 0) {
    fiscalHealthStatus = 'deficit';
  } else if (projectedFinalBalance < grandTotalProjected * 0.12) {
    fiscalHealthStatus = 'atencao';
  }

  // Category breakdown
  const catMeta: Record<CostCategoryId, { label: string; description: string }> = {
    alegorias_tripes: {
      label: 'Alegorias, Abre-Alas e Tripés',
      description: 'Chassis, ferragem, esculturas, iluminação cenográfica e acabamento de carros'
    },
    fantasias_alas: {
      label: 'Fantasias e Alas de Comunidade',
      description: 'Costura, adereços, tecidos, baianas, velha guarda, passistas e alas'
    },
    quesitos_tecnicos: {
      label: 'Comissão de Frente, Casais e Bateria',
      description: 'Figurinos especiais, instrumentos, preparação cênica e pavilhão'
    },
    infraestrutura_barracao: {
      label: 'Infraestrutura Fixa do Barracão',
      description: `${BARRACAO_LABELS[barracaoType]} — aluguel/cota, manutenção industrial e energia`
    },
    folha_tecnica: {
      label: 'Folha Técnica do Carnaval',
      description: 'Remuneração anual da equipe contratada (carnavalesco, mestres, coreógrafo, harmonia)'
    }
  };

  const categoryMap = new Map<CostCategoryId, CategoryBreakdown>();
  (Object.keys(catMeta) as CostCategoryId[]).forEach((id) => {
    categoryMap.set(id, {
      id,
      label: catMeta[id].label,
      description: catMeta[id].description,
      itemCount: 0,
      baseTotal: 0,
      projectedTotal: 0,
      realizedTotal: 0,
      inProgressTotal: 0,
      plannedTotal: 0,
      sharePct: 0
    });
  });

  ledgerItems.forEach((item) => {
    const cat = categoryMap.get(item.costCategory)!;
    cat.itemCount += 1;
    cat.baseTotal += item.baseCost;
    cat.projectedTotal += item.projectedCost;
    if (item.status === 'concluido') cat.realizedTotal += item.projectedCost;
    else if (item.status === 'em_construcao') cat.inProgressTotal += item.projectedCost;
    else cat.plannedTotal += item.projectedCost;
  });

  if (inputs.includeFixedInfrastructure) {
    const infra = categoryMap.get('infraestrutura_barracao')!;
    infra.itemCount = 2;
    infra.baseTotal = fixedInfrastructureCost;
    infra.projectedTotal = fixedInfrastructureCost;
    infra.plannedTotal = fixedInfrastructureCost;
  }

  if (inputs.includeTechnicalStaffPayroll) {
    const payroll = categoryMap.get('folha_tecnica')!;
    payroll.itemCount = Object.keys(school.staff || {}).length;
    payroll.baseTotal = technicalStaffCost;
    payroll.projectedTotal = technicalStaffCost;
    payroll.plannedTotal = technicalStaffCost;
  }

  const denominator = Math.max(1, grandTotalProjected - contingencyAmount);
  const categories = Array.from(categoryMap.values())
    .filter((c) => c.itemCount > 0 || c.projectedTotal > 0)
    .map((c) => ({
      ...c,
      sharePct: Math.round((c.projectedTotal / denominator) * 1000) / 10
    }))
    .sort((a, b) => b.projectedTotal - a.projectedTotal);

  // Sector breakdown
  const sectorMap = new Map<number, SectorCostBreakdown>();
  (rawScript.setores || []).forEach((sec) => {
    sectorMap.set(sec.sectorNumber, {
      sectorNumber: sec.sectorNumber,
      sectorTitle: sec.title,
      itemCount: 0,
      baseTotal: 0,
      projectedTotal: 0,
      concludedCount: 0,
      pendingCount: 0,
      sharePct: 0
    });
  });

  ledgerItems.forEach((item) => {
    if (!sectorMap.has(item.sectorNumber)) {
      sectorMap.set(item.sectorNumber, {
        sectorNumber: item.sectorNumber,
        sectorTitle: item.sectorTitle,
        itemCount: 0,
        baseTotal: 0,
        projectedTotal: 0,
        concludedCount: 0,
        pendingCount: 0,
        sharePct: 0
      });
    }
    const sec = sectorMap.get(item.sectorNumber)!;
    sec.itemCount += 1;
    sec.baseTotal += item.baseCost;
    sec.projectedTotal += item.projectedCost;
    if (item.status === 'concluido') sec.concludedCount += 1;
    else sec.pendingCount += 1;
  });

  const prodDenom = Math.max(1, productionProjectedSubtotal);
  const sectors = Array.from(sectorMap.values())
    .sort((a, b) => a.sectorNumber - b.sectorNumber)
    .map((sec) => ({
      ...sec,
      sharePct: Math.round((sec.projectedTotal / prodDenom) * 1000) / 10
    }));

  // Monthly cashflow projection
  const fixedAndStaffTotal = fixedInfrastructureCost + technicalStaffCost;
  const productionPlusContingency = productionProjectedSubtotal + contingencyAmount;
  let runningOutlay = 0;

  const monthlyCashflow: MonthlyCashflowRow[] = SEASON_DISBURSEMENT_CURVE.map((m) => {
    const productionOutlay = Math.round(productionPlusContingency * m.productionWeight);
    const fixedOutlay = Math.round(fixedAndStaffTotal * m.fixedWeight);
    const totalOutlay = productionOutlay + fixedOutlay;
    runningOutlay += totalOutlay;
    return {
      monthId: m.monthId,
      monthLabel: m.monthLabel,
      phaseLabel: m.phaseLabel,
      productionOutlay,
      fixedOutlay,
      totalOutlay,
      cumulativeOutlay: runningOutlay,
      projectedCashAfterMonth: availableFundsWithExtra - runningOutlay
    };
  });

  return {
    schoolName: school.name,
    division,
    divisionLabel: divisionRule.divisionLabel,
    barracaoType,
    barracaoTypeLabel: BARRACAO_LABELS[barracaoType],
    hasConfirmedScript,
    hasCustomScript,
    scriptStatusLabel,
    enredoTitle: rawScript.enredoTitle || school.currentEnredo?.title || 'Enredo da Temporada',
    currentCash,
    availableFundsWithExtra,
    divisionMinimumBudget: divisionRule.minimoObrigatorio,
    divisionIdealBudget: divisionRule.referenciaIdeal,
    minimumGap,
    productionBaseSubtotal,
    productionProjectedSubtotal,
    fixedInfrastructureCost,
    technicalStaffCost,
    contingencyAmount,
    grandTotalProjected,
    projectedFinalBalance,
    coveragePct,
    fiscalHealthStatus,
    realizedTotal,
    inProgressTotal,
    plannedTotal,
    remainingToDisburse,
    definedCostTotal,
    estimatedCostTotal,
    undefinedCostCount,
    categories,
    sectors,
    ledgerItems,
    monthlyCashflow
  };
}

export function generateBarracaoProjectionCsv(report: BarracaoCostProjectionReport): string {
  const escape = (v: string | number) => {
    const str = String(v ?? '');
    if (str.includes(';') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines: string[] = [
    ['Ordem', 'Setor', 'Elemento', 'Categoria', 'Status', 'Origem do Valor', 'Responsavel', 'Prazo', 'Custo Base (R$)', 'Custo Projetado (R$)'].join(';')
  ];

  report.ledgerItems.forEach((item) => {
    const statusLabel =
      item.status === 'concluido'
        ? 'Concluido'
        : item.status === 'em_construcao'
        ? 'Em construcao'
        : 'Planejado';
    const sourceLabel =
      item.costSource === 'definido'
        ? 'Definido'
        : item.costSource === 'estimativa'
        ? 'Estimativa'
        : 'A definir';

    lines.push(
      [
        item.orderNumber,
        `Setor ${item.sectorNumber} - ${item.sectorTitle}`,
        item.name,
        item.categoryLabel,
        statusLabel,
        sourceLabel,
        item.responsible,
        item.deadline,
        item.baseCost,
        item.projectedCost
      ]
        .map(escape)
        .join(';')
    );
  });

  if (report.fixedInfrastructureCost > 0) {
    lines.push(
      ['-', 'Estrutura', report.barracaoTypeLabel, 'Infraestrutura Fixa', 'Planejado', 'Referencia', 'Direcao de Barracao', 'Temporada', report.fixedInfrastructureCost, report.fixedInfrastructureCost]
        .map(escape)
        .join(';')
    );
  }
  if (report.technicalStaffCost > 0) {
    lines.push(
      ['-', 'Equipe', 'Folha Tecnica do Carnaval', 'Folha Tecnica', 'Planejado', 'Contrato', 'Diretoria', 'Anual', report.technicalStaffCost, report.technicalStaffCost]
        .map(escape)
        .join(';')
    );
  }
  if (report.contingencyAmount > 0) {
    lines.push(
      ['-', 'Reserva', 'Reserva de Contingencia / Imprevistos', 'Contingencia', 'Planejado', 'Simulacao', 'Tesouraria', 'Temporada', 0, report.contingencyAmount]
        .map(escape)
        .join(';')
    );
  }

  lines.push(
    ['TOTAL', '', '', '', '', '', '', '', report.productionBaseSubtotal + report.fixedInfrastructureCost + report.technicalStaffCost, report.grandTotalProjected]
      .map(escape)
      .join(';')
  );

  return '\uFEFF' + lines.join('\n');
}
