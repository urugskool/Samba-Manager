import { CarnavalescoSpecialAttributes } from './carnaval';

export type ProfessionalRole =
  | 'carnavalesco'
  | 'mestreBateria'
  | 'interprete'
  | 'mestreSalaPortaBandeira'
  | 'coreografo'
  | 'harmonia'
  | 'direcaoCarnaval';

export type ProfessionalStatus =
  | 'em_escola'
  | 'free_agent'
  | 'outra_cidade'
  | 'destaque_acesso';

export interface CarnavalProfessional {
  id: string;
  name: string;
  role: ProfessionalRole;
  roleName: string;
  rating: number; // 50 a 99
  salary: number; // R$ por ano
  signingBonus: number; // Luvas de assinatura (R$)
  buyoutClause?: number; // Multa rescisória de quebra de contrato para tirar de outra escola
  reputation: string;
  status: ProfessionalStatus;
  currentSchoolId?: string;
  currentSchoolName?: string;
  currentSchoolDivision?: string; // Divisão atual (ex: 'especial', 'ouro') para verificar exclusividade por grupo
  secondarySchoolId?: string; // Agremiação secundária em divisão diferente permitida pelas regras
  secondarySchoolName?: string;
  secondarySchoolDivision?: string;
  originCity: string;
  isDupla: boolean;
  partnerName?: string;
  partnerId?: string;
  willingToSolo: boolean;
  willingToFormDupla: boolean;
  contractYearsLeft?: number; // Anos de contrato restantes na agremiação (0 = expirado / agente livre)
  loyaltyLevel?: number; // 1 a 100 de fidelidade à agremiação atual
  bio: string;
  specialties: string[];
  historyHighlights: string;
  experienceYears: number;
  marketDemand: 'alta' | 'media' | 'baixa';
  // Atributos especiais de Carnavalescos (Acabamento e Harmonia)
  carnavalescoAttributes?: CarnavalescoSpecialAttributes;
}

export interface TransferEvent {
  id: string;
  professionalId: string;
  professionalName: string;
  role: ProfessionalRole;
  roleName: string;
  previousSchoolId?: string;
  previousSchoolName?: string;
  newSchoolId: string;
  newSchoolName: string;
  mode: 'solo' | 'dupla' | 'separacao_dupla';
  partnerName?: string;
  valueSalary: number;
  valueBonus: number;
  buyoutPaid?: number; // Valor da multa rescisória paga à escola anterior
  year: number;
  monthId: string;
  headlineGenerated?: string;
  dateStr?: string;
}

export interface TransferWindowStatus {
  isOpen: boolean;
  currentMonth: string;
  deadlineName: string;
  daysRemainingInWindow?: number;
}

export type NegotiationStanceId = 'conservador' | 'mercado' | 'agressivo';

export interface NegotiationOfferOption {
  id: NegotiationStanceId;
  label: string;
  tagline: string;
  proposedSalary: number;
  proposedSigningBonus: number;
  buyoutClause: number;
  totalUpfrontCash: number;
  performanceClause: string;
  successProbability: number; // 15 - 98%
  riskLabel: 'Baixo' | 'Moderado' | 'Alto';
  chemistryOnSign: number;
  riskSummary: string;
}

export interface RivalBidderInfo {
  schoolId: string;
  schoolName: string;
  division: string;
  estimatedOfferSalary: number;
  aggressionLabel: string;
}

export interface HiringShowdownBrief {
  professional: CarnavalProfessional;
  mode: 'solo' | 'dupla';
  competingRivals: RivalBidderInfo[];
  exclusivity: {
    violatesSameGroup: boolean;
    sameGroupSchoolName?: string;
    isDualGroupAllowed: boolean;
    requiresBuyout: boolean;
    message: string;
  };
  currentRoleHolderName: string;
  currentRoleHolderRating: number;
  options: NegotiationOfferOption[];
}

export interface RivalPoachingAlert {
  id: string;
  roleKey: ProfessionalRole;
  roleLabel: string;
  memberName: string;
  memberRating: number;
  currentSalary: number;
  rivalSchoolId: string;
  rivalSchoolName: string;
  rivalDivision: string;
  rivalOfferSalary: number;
  buyoutCompensation: number;
  urgencyNote: string;
  options: {
    id: NegotiationStanceId;
    label: string;
    tagline: string;
    newSalary: number;
    upfrontBonus: number;
    performanceClause: string;
    retentionProbability: number;
    riskLabel: 'Baixo' | 'Moderado' | 'Alto';
    chemistryDelta: number;
    riskSummary: string;
  }[];
}

export interface StaffSeasonImpactSummary {
  averageRating: number;
  averageChemistry: number;
  renewedCount: number;
  pendingCount: number;
  poachedThreatCount: number;
  totalAnnualPayroll: number;
  enredoModifier: number;
  barracaoModifier: number;
  sambaModifier: number;
  avenidaModifier: number;
  totalProjectedScoreDelta: number; // em pontos na escala 0-270
  quesitoModifiers: {
    bateria: number;
    comissaoDeFrente: number;
    evolucao: number;
    harmonia: number;
    enredo: number;
    fantasias: number;
    alegorias: number;
    sambaEnredo: number;
    mestreSalaPortaBandeira: number;
  };
  divisionAverageRating: number;
  staffRankInDivision: number;
  totalDivisionSchools: number;
  roleBreakdown: {
    roleKey: ProfessionalRole;
    roleLabel: string;
    name: string;
    rating: number;
    divisionAvgRoleRating: number;
    chemistry: number;
    contractStatus: 'ativo' | 'renovacao_pendente' | 'assediado_rival' | 'renovado';
    salary: number;
    seasonImpactLabel: string;
    quesitoDelta: number;
  }[];
}

export interface MarketPostEventXRay {
  id: string;
  eventType: 'contratacao_vencida' | 'contratacao_perdida' | 'renovacao_fechada' | 'perda_para_rival' | 'rescisao';
  headline: string;
  summary: string;
  roleKey: ProfessionalRole;
  roleLabel: string;
  professionalName: string;
  stanceUsed?: NegotiationStanceId;
  probabilityAtDecision?: number;
  rivalInvolved?: string;
  financials: {
    upfrontCashDelta: number; // negativo = saiu do caixa, positivo = entrou multa
    annualSalaryBefore: number;
    annualSalaryAfter: number;
    annualPayrollDelta: number;
    buyoutPaidOrReceived: number;
    performanceClause: string;
  };
  beforeAfter: {
    previousHolderName: string;
    newHolderName: string;
    ratingBefore: number;
    ratingAfter: number;
    chemistryBefore: number;
    chemistryAfter: number;
    projectedTotalBefore: number;
    projectedTotalAfter: number;
    projectedTotalDelta: number;
  };
  seasonConnections: {
    enredo: string;
    samba: string;
    barracao: string;
    notasFinais: string;
  };
  quesitoImpacts: {
    label: string;
    delta: number;
  }[];
  alternativeTargets?: {
    id: string;
    name: string;
    rating: number;
    salary: number;
    status: ProfessionalStatus;
  }[];
  createdAt: string;
}

