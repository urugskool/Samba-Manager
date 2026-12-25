import { SeasonMonthId } from './seasonCycle';

export type SambaDisputeStage =
  | 'inscricoes'
  | 'semifinal'
  | 'final'
  | 'consagrado';

export type SambaStyleProfile =
  | 'raiz'
  | 'explosao'
  | 'poetico'
  | 'tecnico'
  | 'popular'
  | 'vanguarda';

export type SambaStageDecisionId =
  | 'jurados_tecnicos'
  | 'voto_comunidade'
  | 'portas_abertas'
  | 'teste_bateria'
  | 'carro_de_som'
  | 'festa_torcidas'
  | 'consagracao_pura'
  | 'juncao_sambas';

export type AuthoredMelodyChoiceId =
  | 'cadencia_classica'
  | 'melodia_ousada'
  | 'refrao_explosivo';

export type AuthoredTempoChoiceId =
  | 'andamento_equilibrado'
  | 'bossa_arrojada'
  | 'pegada_acelerada';

export type AuthoredEnredoChoiceId =
  | 'enredo_cirurgico'
  | 'poesia_livre'
  | 'compacto_direto';

export interface AuthoredSambaDecisionSelections {
  melody: AuthoredMelodyChoiceId;
  tempo: AuthoredTempoChoiceId;
  enredoApproach: AuthoredEnredoChoiceId;
}

export interface SambaChampionBonuses {
  sambaEnredo: number;
  enredo?: number;
  harmonia: number;
  bateria: number;
  evolucao: number;
}

export interface AuthoredRiskRollResult {
  axisLabel: string;
  choiceLabel: string;
  riskPercent: number;
  outcome: 'seguro' | 'acerto' | 'falha';
  summary: string;
  deltas: SambaChampionBonuses;
}

export interface AuthoredSambaXRayReport {
  mode: 'encomenda_direta' | 'eliminatorias' | 'inscrito_eliminatorias';
  titleLabel: string;
  composers: string;
  lyricAlignmentPercent: number;
  lyricCompletenessPercent: number;
  ratings: {
    melodia: number;
    letraEnredo: number;
    pegadaQuadra: number;
    cantoComunidade: number;
    overall: number;
  };
  rivalDivisionAvg: {
    sambaEnredo: number;
    harmonia: number;
    bateria: number;
    evolucao: number;
    overall: number;
  };
  quadraBenchmarkOverall: number;
  finalBonuses: SambaChampionBonuses;
  rollResults: AuthoredRiskRollResult[];
  decisions: AuthoredSambaDecisionSelections;
  createdAt: string;
}

export interface SambaLyricSection {
  label: string;
  kind: 'abertura' | 'primeira_parte' | 'refrao_meio' | 'segunda_parte' | 'refrao_principal';
  lines: string[];
  isBis?: boolean;
  sourceLabel?: string; // Ex: "Samba 01", "Samba 04" (junção) ou "Adaptação Pós-Escolha"
}

export interface SambaNarrativeReferenceMap {
  themeAnchor: string;
  synopsisHighlights: string[];
  scriptSectorsUsed: string[];
  alegoriasReferenced: string[];
}

export interface SambaSectorCoverageItem {
  sectorNumber: number;
  title: string;
  matchedTerms: string[];
}

export interface SambaMissingSectorItem {
  sectorNumber: number;
  title: string;
  summary: string;
}

export interface SambaNarrativeAudit {
  overallCoverage: number; // 0-100
  themeScore: number; // 0-100
  synopsisScore: number; // 0-100
  scriptScore: number; // 0-100
  coveredSectors: SambaSectorCoverageItem[];
  missingSectors: SambaMissingSectorItem[];
  coveredSynopsisTerms: string[];
  missingSynopsisTerms: string[];
  verdictNote: string;
}

export interface SambaStageDecisionOption {
  id: SambaStageDecisionId;
  stage: Exclude<SambaDisputeStage, 'consagrado'>;
  title: string;
  subtitle: string;
  impactSummary: string;
  revenueDelta: number;
  moraleDelta: number;
  quadraHeatDelta: number;
  rehearsalDelta: number;
  favoredAttribute: 'melodia' | 'letraEnredo' | 'pegadaQuadra' | 'cantoComunidade';
  bonusModifiers: SambaChampionBonuses;
}

export interface SambaEntry {
  id: string;
  number: number; // 1..6 (ou 7 se autoral inscrito)
  title?: string; // Título original da obra derivado do enredo
  composers: string;
  profile: SambaStyleProfile;
  profileLabel: string;
  /** Recorte narrativo original derivado do enredo, sinopse e roteiro (sem pré-definições) */
  narrativeAngle?: string;
  /** Mapa explícito de referências do tema, sinopse e setores/alegorias do roteiro */
  referenceMap?: SambaNarrativeReferenceMap;
  /** Auditoria de fidelidade narrativa ao tema, sinopse e roteiro */
  narrativeAudit?: SambaNarrativeAudit;
  refrain: string;
  sections?: SambaLyricSection[];
  fullLyrics?: string;
  melodicDirection?: string;
  enredoConnectionNote?: string;
  melodia: number;         // 0-100
  letraEnredo: number;     // 0-100
  pegadaQuadra: number;    // 0-100
  cantoComunidade: number; // 0-100
  overall: number;         // 0-100
  quadraHeat: number;      // 0-100
  torcidaQuote: string;
  eliminatedInStage?: 'inscricoes' | 'semifinal' | 'final';
  isJunction?: boolean;
  isPlayerAuthored?: boolean;
}

export interface QuadraReactionItem {
  id: string;
  stage: SambaDisputeStage;
  author: string;
  segment: 'Comunidade' | 'Bateria' | 'Velha Guarda' | 'Compositores' | 'Imprensa';
  sentiment: 'euforia' | 'elogio' | 'debate' | 'alerta';
  text: string;
  timestamp: string;
}

export interface SambaMonthlyActionOption {
  id: string;
  month: SeasonMonthId;
  phase: 'pre_escolha' | 'pos_escolha';
  title: string;
  subtitle: string;
  focusLabel: string;
  financialDelta: number; // positivo = receita de quadra; negativo = investimento
  moraleDelta: number;
  rehearsalDelta: number;
  entryBoost?: {
    melodia?: number;
    letraEnredo?: number;
    pegadaQuadra?: number;
    cantoComunidade?: number;
  };
  bonusDelta: Partial<SambaChampionBonuses>;
  impactSummary: string;
}

export interface SambaMonthlyLogEntry {
  id: string;
  month: SeasonMonthId;
  actionId: string;
  title: string;
  summary: string;
  financialDelta: number;
  moraleDelta: number;
  rehearsalDelta: number;
  bonusDelta: Partial<SambaChampionBonuses>;
  completedAt: string;
}

export type SambaPostSelectionApproach =
  | 'cirurgico_carnavalesco'
  | 'reescrita_compositores'
  | 'lapidacao_comunidade';

export interface SambaPostSelectionRevision {
  id: string;
  month: SeasonMonthId;
  approach: SambaPostSelectionApproach;
  approachLabel: string;
  reason: string;
  coverageBefore: number;
  coverageAfter: number;
  financialCost: number;
  moraleDelta: number;
  rehearsalDelta: number;
  bonusDelta: Partial<SambaChampionBonuses>;
  changedSections: string[];
  createdAt: string;
}

export interface SambaEnredoDisputeState {
  seasonYear: number;
  enredoId: string;
  enredoTitle: string;
  stage: SambaDisputeStage;
  entries: SambaEntry[];
  decisionsMade: {
    stage: Exclude<SambaDisputeStage, 'consagrado'>;
    decisionId: SambaStageDecisionId;
    decisionTitle: string;
  }[];
  quadraAtmosphere: number; // 0-100
  attendancePercent: number; // 0-100
  totalBoxOfficeRevenue: number;
  totalManagementSpent?: number;
  reactions: QuadraReactionItem[];
  championId?: string;
  championTitleLabel?: string;
  championComposers?: string;
  championRefrain?: string;
  championSections?: SambaLyricSection[];
  championFullLyrics?: string;
  championMelodicDirection?: string;
  championNarrativeAudit?: SambaNarrativeAudit;
  isJunctionChampion?: boolean;
  isPlayerAuthoredChampion?: boolean;
  authoredXRayReport?: AuthoredSambaXRayReport;
  studioRecorded?: boolean;
  championBonuses?: SambaChampionBonuses;
  /** Acompanhamento mensal de gestão do samba-enredo (finanças, moral da quadra e notas oficiais) */
  monthlyLogs?: SambaMonthlyLogEntry[];
  /** Histórico de adaptações realizadas no samba já escolhido */
  postSelectionRevisions?: SambaPostSelectionRevision[];
  startedAtMonth: SeasonMonthId;
  completedAtMonth?: SeasonMonthId;
  lastHeadline?: string;
}
