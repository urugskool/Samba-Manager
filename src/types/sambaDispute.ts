import { SeasonMonthId } from './seasonCycle';

export type SambaStyleProfile =
  | 'raiz'
  | 'explosao'
  | 'poetico'
  | 'tecnico'
  | 'popular'
  | 'vanguarda';

export type SambaDisputeStage =
  | 'inscricoes' // 6 concorrentes -> escolhe 4 semifinalistas (corta 2)
  | 'semifinal'  // 4 semifinalistas -> escolhe 2 finalistas (corta 2)
  | 'final'      // 2 finalistas -> consagra campeao (ou juncao)
  | 'consagrado';

export type SambaStageDecisionId =
  | 'jurados_tecnicos'
  | 'voto_comunidade'
  | 'portas_abertas'
  | 'teste_bateria'
  | 'carro_de_som'
  | 'festa_torcidas'
  | 'consagracao_pura'
  | 'juncao_sambas';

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
  bonusModifiers: {
    sambaEnredo: number;
    harmonia: number;
    bateria: number;
    evolucao: number;
  };
}

export interface SambaLyricSection {
  label: string;
  kind: 'abertura' | 'primeira_parte' | 'refrao_meio' | 'segunda_parte' | 'refrao_principal';
  lines: string[];
  isBis?: boolean;
  /** Em caso de junção, identifica qual parceria originou a estrofe */
  sourceLabel?: string;
}

export interface SambaEntry {
  id: string;
  number: number; // 1 a 6
  composers: string;
  profile: SambaStyleProfile;
  profileLabel: string;
  refrain: string;
  /** Letra completa estruturada em estrofes e refrãos (abertura, 1ª parte, refrão do meio, 2ª parte, refrão principal) */
  sections?: SambaLyricSection[];
  /** Letra completa em texto plano formatado */
  fullLyrics?: string;
  /** Leitura melódica / andamento e tom da obra */
  melodicDirection?: string;
  /** Como a parceria traduziu artisticamente o enredo */
  enredoConnectionNote?: string;
  melodia: number;         // 65 - 99
  letraEnredo: number;     // 65 - 99
  pegadaQuadra: number;    // 65 - 99
  cantoComunidade: number; // 65 - 99
  overall: number;         // media ponderada
  quadraHeat: number;      // 50 - 100 (termometro da quadra)
  torcidaQuote: string;
  eliminatedInStage?: 'inscricoes' | 'semifinal' | 'final';
  isJunction?: boolean;
  isPlayerAuthored?: boolean;
}

export type AuthoredMelodyChoiceId = 'cadencia_classica' | 'melodia_ousada' | 'refrao_explosivo';
export type AuthoredTempoChoiceId = 'andamento_equilibrado' | 'bossa_arrojada' | 'pegada_acelerada';
export type AuthoredEnredoChoiceId = 'enredo_cirurgico' | 'poesia_livre' | 'compacto_direto';

export interface AuthoredSambaDecisionSelections {
  melody: AuthoredMelodyChoiceId;
  tempo: AuthoredTempoChoiceId;
  enredoApproach: AuthoredEnredoChoiceId;
}

export interface AuthoredRiskRollResult {
  axisLabel: string;
  choiceLabel: string;
  riskPercent: number;
  outcome: 'seguro' | 'acerto' | 'falha';
  summary: string;
  deltas: {
    sambaEnredo: number;
    harmonia: number;
    bateria: number;
    evolucao: number;
  };
}

export interface AuthoredSambaXRayReport {
  mode: 'encomenda_direta' | 'inscrito_eliminatorias';
  titleLabel: string;
  composers: string;
  lyricAlignmentPercent: number; // 0 - 100
  lyricCompletenessPercent: number; // 0 - 100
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

export interface QuadraReactionItem {
  id: string;
  stage: SambaDisputeStage;
  author: string;
  segment: 'Comunidade' | 'Bateria' | 'Velha Guarda' | 'Compositores' | 'Imprensa';
  sentiment: 'euforia' | 'elogio' | 'debate' | 'cobranca';
  text: string;
  timestamp: string;
}

export interface SambaChampionBonuses {
  sambaEnredo: number; // bonus efetivo direto no SimulationEngine (ex: +1.0 a +4.5)
  harmonia: number;    // ex: +0.4 a +2.2
  bateria: number;     // ex: +0.2 a +1.6
  evolucao: number;    // ex: +0.2 a +1.6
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
  quadraAtmosphere: number; // 0 - 100 (clima da quadra)
  attendancePercent: number; // 45 - 100 (lotacao da quadra)
  totalBoxOfficeRevenue: number;
  reactions: QuadraReactionItem[];
  championId?: string;
  championTitleLabel?: string;
  championComposers?: string;
  championRefrain?: string;
  championSections?: SambaLyricSection[];
  championFullLyrics?: string;
  championMelodicDirection?: string;
  isJunctionChampion?: boolean;
  isPlayerAuthoredChampion?: boolean;
  authoredXRayReport?: AuthoredSambaXRayReport;
  championBonuses?: SambaChampionBonuses;
  studioRecorded?: boolean;
  startedAtMonth?: SeasonMonthId;
  completedAtMonth?: SeasonMonthId;
  lastHeadline?: string;
}
