import {
  AlusivoStanceId,
  School,
  SchoolAlusivoRecord,
  SchoolSambaEnredoHistoryRecord
} from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AuthoredEnredoChoiceId,
  AuthoredMelodyChoiceId,
  AuthoredRiskRollResult,
  AuthoredSambaDecisionSelections,
  AuthoredSambaXRayReport,
  AuthoredTempoChoiceId,
  SambaChampionBonuses,
  SambaEnredoDisputeState,
  SambaEntry,
  SambaLyricSection,
  SambaStyleProfile
} from '../types/sambaDispute';
import { EnredoArtisticInterpreter } from './enredoArtisticInterpreter';
import { OriginalSambaComposer } from './originalSambaComposer';
import { ParadeScript, ParadeScriptService } from './paradeScriptService';
import { SambaDisputeService } from './sambaDisputeService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface CustomSambaDraft {
  titleLabel: string;
  composers: string;
  /** Composição livre apenas do Samba-Enredo narrando o enredo (sem alusivo) */
  freeLyrics: string;
  decisions: AuthoredSambaDecisionSelections;
}

export interface CustomAlusivoDraft {
  title: string;
  composers: string;
  lyrics: string;
  stance: AlusivoStanceId;
}

export interface AlusivoStanceOption {
  id: AlusivoStanceId;
  label: string;
  subtitle: string;
  riskPercent: number;
  safeDeltas: { harmonia: number; bateria: number; evolucao: number };
  upsideDeltas: { harmonia: number; bateria: number; evolucao: number };
  downsideDeltas: { harmonia: number; bateria: number; evolucao: number };
  upsideText: string;
  downsideText: string;
}

export interface AuthoredDecisionOption<T extends string> {
  id: T;
  axis: 'melody' | 'tempo' | 'enredoApproach';
  label: string;
  subtitle: string;
  riskPercent: number;
  safeDeltas: SambaChampionBonuses;
  upsideDeltas: SambaChampionBonuses;
  downsideDeltas: SambaChampionBonuses;
  ratingMods: {
    melodia: number;
    letraEnredo: number;
    pegadaQuadra: number;
    cantoComunidade: number;
  };
  profileHint: SambaStyleProfile;
  melodicNote: string;
  upsideText: string;
  downsideText: string;
}

export interface RivalQuesitoComparisonRow {
  quesitoId: 'sambaEnredo' | 'enredo' | 'harmonia' | 'bateria' | 'evolucao' | 'total';
  label: string;
  schoolBase: number;
  sambaDelta: number;
  alusivoDelta: number;
  schoolEffective: number;
  rivalAvg: number;
  diffVsAvg: number;
  leaderName: string;
  leaderScore: number;
  diffVsLeader: number;
  projectedRank: number;
  totalSchools: number;
}

export interface CustomSambaEvaluation {
  lyricAlignmentPercent: number;
  lyricCompletenessPercent: number;
  stanzaCount: number;
  totalLinesCount: number;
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
  rivalComparisonRows: RivalQuesitoComparisonRow[];
  quadraBenchmarkOverall: number;
  projectedRange: {
    min: SambaChampionBonuses;
    expected: SambaChampionBonuses;
    max: SambaChampionBonuses;
  };
  combinedRiskPercent: number;
  profile: SambaStyleProfile;
  profileLabel: string;
  melodicDirection: string;
  readinessIssue?: string;
}

export const MELODY_DECISIONS: AuthoredDecisionOption<AuthoredMelodyChoiceId>[] = [
  {
    id: 'cadencia_classica',
    axis: 'melody',
    label: 'Cadência Clássica (Segura)',
    subtitle: 'Desenho melódico tradicional em tom maior, fácil de sustentar nos 70 minutos de pista.',
    riskPercent: 0,
    safeDeltas: { sambaEnredo: 0.7, harmonia: 0.6, bateria: 0.2, evolucao: 0.2 },
    upsideDeltas: { sambaEnredo: 0.7, harmonia: 0.6, bateria: 0.2, evolucao: 0.2 },
    downsideDeltas: { sambaEnredo: 0.7, harmonia: 0.6, bateria: 0.2, evolucao: 0.2 },
    ratingMods: { melodia: 3, letraEnredo: 1, pegadaQuadra: 0, cantoComunidade: 3 },
    profileHint: 'raiz',
    melodicNote: 'Tom maior em cadência clássica de terreiro',
    upsideText: '+0.7 Samba-Enredo · +0.6 Harmonia garantidos',
    downsideText: 'Sem risco de queda de canto'
  },
  {
    id: 'melodia_ousada',
    axis: 'melody',
    label: 'Modulação Ousada em Tom Menor',
    subtitle: 'Variações melódicas raras para buscar 40 cravados no júri de Samba-Enredo.',
    riskPercent: 30,
    safeDeltas: { sambaEnredo: 0.5, harmonia: 0.1, bateria: 0.1, evolucao: 0.1 },
    upsideDeltas: { sambaEnredo: 1.5, harmonia: 0.5, bateria: 0.2, evolucao: 0.2 },
    downsideDeltas: { sambaEnredo: 0.2, harmonia: -0.7, bateria: 0.0, evolucao: -0.2 },
    ratingMods: { melodia: 7, letraEnredo: 2, pegadaQuadra: -1, cantoComunidade: -3 },
    profileHint: 'poetico',
    melodicNote: 'Modulação em tom menor com subidas dramáticas para o júri técnico',
    upsideText: '+1.5 Samba-Enredo · +0.5 Harmonia se a escola sustentar',
    downsideText: '30% risco: -0.7 Harmonia e -0.2 Evolução se o canto esfriar'
  },
  {
    id: 'refrao_explosivo',
    axis: 'melody',
    label: 'Refrão Explosivo de Arquibancada',
    subtitle: 'Curva melódica direta pensada para levantar o Setor 1 e incendiar a pista.',
    riskPercent: 22,
    safeDeltas: { sambaEnredo: 0.2, harmonia: 0.7, bateria: 0.3, evolucao: 0.5 },
    upsideDeltas: { sambaEnredo: 0.6, harmonia: 1.2, bateria: 0.5, evolucao: 0.9 },
    downsideDeltas: { sambaEnredo: -0.6, harmonia: 0.5, bateria: 0.2, evolucao: 0.3 },
    ratingMods: { melodia: -1, letraEnredo: -2, pegadaQuadra: 7, cantoComunidade: 5 },
    profileHint: 'explosao',
    melodicNote: 'Ataque imediato com refrão explosivo de arquibancada',
    upsideText: '+1.2 Harmonia · +0.9 Evolução se empolgar a avenida',
    downsideText: '22% risco: -0.6 Samba-Enredo por simplificação melódica'
  }
];

export const TEMPO_DECISIONS: AuthoredDecisionOption<AuthoredTempoChoiceId>[] = [
  {
    id: 'andamento_equilibrado',
    axis: 'tempo',
    label: 'Andamento Equilibrado (142 BPM)',
    subtitle: 'Pulso firme que protege o canto das alas e o deslocamento das alegorias.',
    riskPercent: 0,
    safeDeltas: { sambaEnredo: 0.2, harmonia: 0.4, bateria: 0.6, evolucao: 0.5 },
    upsideDeltas: { sambaEnredo: 0.2, harmonia: 0.4, bateria: 0.6, evolucao: 0.5 },
    downsideDeltas: { sambaEnredo: 0.2, harmonia: 0.4, bateria: 0.6, evolucao: 0.5 },
    ratingMods: { melodia: 1, letraEnredo: 0, pegadaQuadra: 2, cantoComunidade: 2 },
    profileHint: 'raiz',
    melodicNote: '142 BPM constantes com convenções seguras',
    upsideText: '+0.6 Bateria · +0.5 Evolução · +0.4 Harmonia garantidos',
    downsideText: 'Zero risco de atravessar na pista'
  },
  {
    id: 'bossa_arrojada',
    axis: 'tempo',
    label: 'Bossa Longa & Paradinha no Refrão',
    subtitle: 'Sustentação a capella diante das cabines de jurados para gabaritar Bateria.',
    riskPercent: 28,
    safeDeltas: { sambaEnredo: 0.2, harmonia: 0.2, bateria: 0.6, evolucao: 0.1 },
    upsideDeltas: { sambaEnredo: 0.4, harmonia: 0.6, bateria: 1.4, evolucao: 0.4 },
    downsideDeltas: { sambaEnredo: -0.1, harmonia: -0.5, bateria: -0.4, evolucao: -0.7 },
    ratingMods: { melodia: 1, letraEnredo: 0, pegadaQuadra: 6, cantoComunidade: -1 },
    profileHint: 'vanguarda',
    melodicNote: 'Paradinha longa com retorno explosivo de surdos e caixas',
    upsideText: '+1.4 Bateria · +0.6 Harmonia se a retomada cravar',
    downsideText: '28% risco: -0.7 Evolução · -0.5 Harmonia · -0.4 Bateria se atravessar'
  },
  {
    id: 'pegada_acelerada',
    axis: 'tempo',
    label: 'Pegada Acelerada de Pista (146 BPM)',
    subtitle: 'Ritmo pra frente para ganhar fluidez de evolução e empurrar a escola sem buracos.',
    riskPercent: 24,
    safeDeltas: { sambaEnredo: 0.0, harmonia: 0.2, bateria: 0.5, evolucao: 0.6 },
    upsideDeltas: { sambaEnredo: 0.2, harmonia: 0.5, bateria: 0.9, evolucao: 1.2 },
    downsideDeltas: { sambaEnredo: -0.6, harmonia: -0.4, bateria: 0.2, evolucao: 0.3 },
    ratingMods: { melodia: -1, letraEnredo: -2, pegadaQuadra: 5, cantoComunidade: 1 },
    profileHint: 'popular',
    melodicNote: '146 BPM vibrantes para empurrar o chão da escola',
    upsideText: '+1.2 Evolução · +0.9 Bateria com escola voando na pista',
    downsideText: '24% risco: -0.6 Samba-Enredo · -0.4 Harmonia por dicção corrida'
  }
];

export const ENREDO_APPROACH_DECISIONS: AuthoredDecisionOption<AuthoredEnredoChoiceId>[] = [
  {
    id: 'enredo_cirurgico',
    axis: 'enredoApproach',
    label: 'Cobertura Cirúrgica da Sinopse',
    subtitle: 'Costura cada setor do enredo sem deixar brecha para desconto técnico.',
    riskPercent: 0,
    safeDeltas: { sambaEnredo: 0.8, harmonia: 0.2, bateria: 0.1, evolucao: 0.1 },
    upsideDeltas: { sambaEnredo: 0.8, harmonia: 0.2, bateria: 0.1, evolucao: 0.1 },
    downsideDeltas: { sambaEnredo: 0.8, harmonia: 0.2, bateria: 0.1, evolucao: 0.1 },
    ratingMods: { melodia: 0, letraEnredo: 6, pegadaQuadra: -1, cantoComunidade: 0 },
    profileHint: 'tecnico',
    melodicNote: 'Narrativa fiel aos setores do livro abre-alas',
    upsideText: '+0.8 Samba-Enredo garantido na avaliação de letra',
    downsideText: 'Sem risco de cobrança por lacuna na sinopse'
  },
  {
    id: 'poesia_livre',
    axis: 'enredoApproach',
    label: 'Licença Poética & Metáforas Autorais',
    subtitle: 'Foge do descritivismo para buscar elogio máximo pela riqueza literária.',
    riskPercent: 26,
    safeDeltas: { sambaEnredo: 0.4, harmonia: 0.2, bateria: 0.1, evolucao: 0.1 },
    upsideDeltas: { sambaEnredo: 1.4, harmonia: 0.4, bateria: 0.1, evolucao: 0.2 },
    downsideDeltas: { sambaEnredo: -0.8, harmonia: 0.0, bateria: 0.0, evolucao: 0.0 },
    ratingMods: { melodia: 3, letraEnredo: 4, pegadaQuadra: -1, cantoComunidade: -1 },
    profileHint: 'poetico',
    melodicNote: 'Construção poética autoral com forte carga metafórica',
    upsideText: '+1.4 Samba-Enredo se encantar a bancada literária',
    downsideText: '26% risco: -0.8 Samba-Enredo se jurados cobrarem fidelidade literal'
  },
  {
    id: 'compacto_direto',
    axis: 'enredoApproach',
    label: 'Letra Curta & Canto Imediato',
    subtitle: 'Estrofes enxutas fáceis de decorar por toda a comunidade em poucos ensaios.',
    riskPercent: 20,
    safeDeltas: { sambaEnredo: 0.1, harmonia: 0.6, bateria: 0.2, evolucao: 0.4 },
    upsideDeltas: { sambaEnredo: 0.4, harmonia: 1.1, bateria: 0.4, evolucao: 0.8 },
    downsideDeltas: { sambaEnredo: -0.6, harmonia: 0.4, bateria: 0.2, evolucao: 0.3 },
    ratingMods: { melodia: 0, letraEnredo: -3, pegadaQuadra: 4, cantoComunidade: 6 },
    profileHint: 'popular',
    melodicNote: 'Estrutura enxuta de rápida assimilação coral',
    upsideText: '+1.1 Harmonia · +0.8 Evolução com canto uníssono',
    downsideText: '20% risco: -0.6 Samba-Enredo por excesso de síntese'
  }
];

export const ALUSIVO_STANCES: AlusivoStanceOption[] = [
  {
    id: 'esquenta_classico',
    label: 'Esquenta Clássico da Velha Guarda (Seguro)',
    subtitle: 'Exaltação tradicional ao pavilhão e aos baluartes na concentração antes do cronômetro.',
    riskPercent: 0,
    safeDeltas: { harmonia: 0.3, bateria: 0.2, evolucao: 0.2 },
    upsideDeltas: { harmonia: 0.3, bateria: 0.2, evolucao: 0.2 },
    downsideDeltas: { harmonia: 0.3, bateria: 0.2, evolucao: 0.2 },
    upsideText: '+0.3 Harmonia · +0.2 Bateria · +0.2 Evolução garantidos',
    downsideText: 'Zero risco na saída da concentração'
  },
  {
    id: 'paradinha_concentracao',
    label: 'Alusivo Apoteótico com Paradinha de Bateria',
    subtitle: 'Bateria para o esquenta no grito de guerra para incendiar a pista antes da largada.',
    riskPercent: 25,
    safeDeltas: { harmonia: 0.2, bateria: 0.3, evolucao: 0.1 },
    upsideDeltas: { harmonia: 0.6, bateria: 0.8, evolucao: 0.5 },
    downsideDeltas: { harmonia: -0.4, bateria: 0.0, evolucao: -0.5 },
    upsideText: '+0.8 Bateria · +0.6 Harmonia · +0.5 Evolução na explosão inicial',
    downsideText: '25% risco: -0.5 Evolução · -0.4 Harmonia se atrasar a saída'
  },
  {
    id: 'saudacao_arquibancada',
    label: 'Saudação Livre de Arquibancada (Setor 1)',
    subtitle: 'Canto provocador e arrebatador puxado pelo intérprete para ganhar o público logo na entrada.',
    riskPercent: 22,
    safeDeltas: { harmonia: 0.3, bateria: 0.1, evolucao: 0.2 },
    upsideDeltas: { harmonia: 0.8, bateria: 0.2, evolucao: 0.6 },
    downsideDeltas: { harmonia: -0.4, bateria: 0.0, evolucao: -0.2 },
    upsideText: '+0.8 Harmonia · +0.6 Evolução · +0.2 Bateria com arquibancada em transe',
    downsideText: '22% risco: -0.4 Harmonia · -0.2 Evolução por dispersão vocal'
  }
];

const STOPWORDS = new Set([
  'para', 'como', 'pelo', 'pela', 'com', 'sem', 'dos', 'das', 'nos', 'nas', 'uma', 'uns', 'umas',
  'que', 'por', 'mais', 'seu', 'sua', 'seus', 'suas', 'entre', 'sobre', 'onde', 'todo', 'toda',
  'este', 'esta', 'isso', 'aqui', 'ali', 'quando', 'muito', 'pode', 'fazer', 'ser', 'sao', 'são',
  'aos', 'num', 'numa', 'sob', 'até', 'ate', 'foi', 'era', 'tem', 'têm', 'vai', 'vem'
]);

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
}

function splitCleanLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function getProfileLabel(profile: SambaStyleProfile): string {
  switch (profile) {
    case 'raiz':
      return 'Raiz & Cadência';
    case 'explosao':
      return 'Explosão de Arquibancada';
    case 'poetico':
      return 'Poético & Melódico';
    case 'tecnico':
      return 'Fiel ao Enredo';
    case 'popular':
      return 'Canto Popular';
    case 'vanguarda':
      return 'Pegada Ousada';
  }
}

function findOption<T extends string>(
  list: AuthoredDecisionOption<T>[],
  id: T
): AuthoredDecisionOption<T> {
  return list.find((item) => item.id === id) || list[0];
}

export class CustomSambaService {
  /**
   * Creates an empty freeform Samba-Enredo draft (no rigid blocks, no alusivo).
   */
  public static createEmptyDraft(school: School): CustomSambaDraft {
    const schoolName = cleanSchoolName(school);
    return {
      titleLabel: `Samba-Enredo Autoral da ${schoolName}`,
      composers: `Composição Autoral · ${schoolName}`,
      freeLyrics: '',
      decisions: {
        melody: 'cadencia_classica',
        tempo: 'andamento_equilibrado',
        enredoApproach: 'enredo_cirurgico'
      }
    };
  }

  /**
   * Generates a pure Samba-Enredo starting draft (strictly narrating the Enredo, ZERO alusivo)
   * formatted as freeform text so the player can edit or rewrite completely freely.
   */
  public static generateEnredoSeedDraft(
    school: School,
    currentDecisions?: AuthoredSambaDecisionSelections
  ): CustomSambaDraft {
    const schoolName = cleanSchoolName(school);
    const enredo = school.currentEnredo;
    if (!enredo) return this.createEmptyDraft(school);

    let script: ParadeScript | null = null;
    try {
      script = ParadeScriptService.getOrGenerateParadeScript(school);
    } catch {
      script = null;
    }

    const composition = OriginalSambaComposer.composeOriginalCandidate(
      school,
      enredo,
      script,
      0,
      Math.floor(Date.now() / 1000) % 97
    );

    // Pure Samba-Enredo stanzas (abertura/alusivo is never included)
    const pureSections = composition.sections.filter((s) => s.kind !== 'abertura');
    const freeLyrics = pureSections
      .map((sec) => sec.lines.join('\n'))
      .join('\n\n');

    return {
      titleLabel: `Samba Autoral · ${enredo.title.slice(0, 36)}`,
      composers: `Composição Autoral · ${schoolName}`,
      freeLyrics,
      decisions: currentDecisions || {
        melody: 'cadencia_classica',
        tempo: 'andamento_equilibrado',
        enredoApproach: 'enredo_cirurgico'
      }
    };
  }

  /**
   * Generates an independent Alusivo / Esquenta de Concentração draft celebrating the school itself.
   */
  public static generateAlusivoSeedDraft(school: School): CustomAlusivoDraft {
    const schoolName = cleanSchoolName(school);
    const neighborhood = school.neighborhood || 'minha comunidade';
    const symbol = school.symbol || 'pavilhão';

    return {
      title: `Alusivo da ${schoolName}`,
      composers: `Velha Guarda & Comunidade · ${schoolName}`,
      lyrics: [
        `Pede passagem, chegou a hora da emoção!`,
        `De ${neighborhood} vem o grito do meu coração`,
        `Com as nossas cores iluminando a passarela`,
        `Bate forte o tambor, segura a bateria!`,
        `Salve o nosso ${symbol}, salve a nossa tradição`,
        `${schoolName.toUpperCase()} É RAIZ, É AMOR, É PAIXÃO!`
      ].join('\n'),
      stance: 'esquenta_classico'
    };
  }

  /**
   * Parses freeform Samba-Enredo lyrics into structured display sections without forcing an alusivo.
   */
  public static parseFreeLyricsToSections(freeLyrics: string): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    refrain: string;
    stanzaCount: number;
    totalLinesCount: number;
  } {
    const rawBlocks = freeLyrics
      .split(/\n\s*\n/)
      .map((block) => splitCleanLines(block))
      .filter((lines) => lines.length > 0);

    const totalLinesCount = rawBlocks.reduce((acc, b) => acc + b.length, 0);

    if (rawBlocks.length === 0) {
      return {
        sections: [],
        fullLyrics: '',
        refrain: '',
        stanzaCount: 0,
        totalLinesCount: 0
      };
    }

    const sections: SambaLyricSection[] = rawBlocks.map((lines, idx) => {
      const isLast = idx === rawBlocks.length - 1;
      const looksLikeRefrain =
        lines.some((l) => /\(bis\)/i.test(l)) ||
        (lines.length <= 5 &&
          lines.filter((l) => l === l.toUpperCase() && /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(l)).length >=
            Math.ceil(lines.length * 0.6));

      let kind: SambaLyricSection['kind'] = 'primeira_parte';
      let label = `Estrofe ${idx + 1}`;
      let isBis = false;

      if (rawBlocks.length === 1) {
        kind = 'primeira_parte';
        label = 'Samba-Enredo (Letra Livre)';
      } else if (isLast && (looksLikeRefrain || rawBlocks.length >= 2)) {
        kind = 'refrao_principal';
        label = 'Refrão Principal';
        isBis = true;
      } else if (looksLikeRefrain && !isLast) {
        kind = 'refrao_meio';
        label = 'Refrão do Meio';
        isBis = true;
      } else if (idx === 0) {
        kind = 'primeira_parte';
        label = '1ª Parte';
      } else {
        kind = 'segunda_parte';
        label = rawBlocks.length <= 4 ? '2ª Parte' : `Estrofe ${idx + 1}`;
      }

      return { kind, label, lines, isBis };
    });

    const fullLyrics = rawBlocks.map((b) => b.join('\n')).join('\n\n');

    const refrainSection =
      sections.find((s) => s.kind === 'refrao_principal') || sections[sections.length - 1];
    const refrainSnippet = refrainSection.lines.slice(0, 2).join(' / ');

    return {
      sections,
      fullLyrics,
      refrain: `"${refrainSnippet}"`,
      stanzaCount: rawBlocks.length,
      totalLinesCount
    };
  }

  /**
   * Computes a detailed quesito-by-quesito comparison table against all active division rivals
   * (Samba-Enredo, Harmonia, Bateria, Evolução, and Total Musical).
   */
  public static computeDetailedRivalComparison(
    school: School,
    allSchools: School[] = [],
    sambaBonuses?: SambaChampionBonuses,
    alusivoBonuses?: { harmonia: number; bateria: number; evolucao: number }
  ): RivalQuesitoComparisonRow[] {
    const activeDivisionSchools = allSchools.filter(
      (s) => s.division === school.division && !s.isInactive && !s.inactive
    );
    const rivals = activeDivisionSchools.filter((s) => s.id !== school.id);

    const sb = sambaBonuses || { sambaEnredo: 0, harmonia: 0, bateria: 0, evolucao: 0 };
    const ab = alusivoBonuses || school.currentAlusivo?.paradeBonuses || {
      harmonia: 0,
      bateria: 0,
      evolucao: 0
    };

    const defs: {
      id: 'sambaEnredo' | 'enredo' | 'harmonia' | 'bateria' | 'evolucao';
      label: string;
      sambaDelta: number;
      alusivoDelta: number;
    }[] = [
      { id: 'sambaEnredo', label: 'Samba-Enredo', sambaDelta: sb.sambaEnredo, alusivoDelta: 0 },
      { id: 'enredo', label: 'Enredo (Narrativa)', sambaDelta: sb.enredo || 0, alusivoDelta: 0 },
      { id: 'harmonia', label: 'Harmonia', sambaDelta: sb.harmonia, alusivoDelta: ab.harmonia },
      { id: 'bateria', label: 'Bateria', sambaDelta: sb.bateria, alusivoDelta: ab.bateria },
      { id: 'evolucao', label: 'Evolução', sambaDelta: sb.evolucao, alusivoDelta: ab.evolucao }
    ];

    const fallbackBase =
      school.division === 'especial'
        ? 88
        : school.division === 'ouro'
        ? 82
        : school.division === 'prata'
        ? 77
        : 73;

    const rows: RivalQuesitoComparisonRow[] = defs.map((def) => {
      const schoolBase = school.attributes[def.id];
      const schoolEffective = round1(schoolBase + def.sambaDelta + def.alusivoDelta);

      const rivalScores = rivals.map((r) => ({
        name: cleanSchoolName(r),
        score: r.attributes[def.id]
      }));

      const rivalAvg =
        rivalScores.length > 0
          ? round1(rivalScores.reduce((acc, r) => acc + r.score, 0) / rivalScores.length)
          : fallbackBase;

      const sortedRivals = [...rivalScores].sort((a, b) => b.score - a.score);
      const leader = sortedRivals[0] || { name: 'Líder da Divisão', score: fallbackBase + 4 };

      const allEffective = [
        schoolEffective,
        ...rivalScores.map((r) => r.score)
      ].sort((a, b) => b - a);
      const projectedRank = allEffective.findIndex((val) => val <= schoolEffective) + 1;

      return {
        quesitoId: def.id,
        label: def.label,
        schoolBase,
        sambaDelta: round1(def.sambaDelta),
        alusivoDelta: round1(def.alusivoDelta),
        schoolEffective,
        rivalAvg,
        diffVsAvg: round1(schoolEffective - rivalAvg),
        leaderName: leader.name,
        leaderScore: round1(leader.score),
        diffVsLeader: round1(schoolEffective - leader.score),
        projectedRank,
        totalSchools: Math.max(1, rivals.length + 1)
      };
    });

    // Total consolidado (média nos 5 quesitos impactados: Samba-Enredo, Enredo, Harmonia, Bateria, Evolução)
    const count = rows.length || 5;
    const schoolBaseTotal = round1(rows.reduce((a, r) => a + r.schoolBase, 0) / count);
    const sambaDeltaTotal = round1(rows.reduce((a, r) => a + r.sambaDelta, 0) / count);
    const alusivoDeltaTotal = round1(rows.reduce((a, r) => a + r.alusivoDelta, 0) / count);
    const schoolEffTotal = round1(rows.reduce((a, r) => a + r.schoolEffective, 0) / count);
    const rivalAvgTotal = round1(rows.reduce((a, r) => a + r.rivalAvg, 0) / count);

    const rivalTotals = rivals
      .map((r) => ({
        name: cleanSchoolName(r),
        score: round1(
          (r.attributes.sambaEnredo +
            r.attributes.enredo +
            r.attributes.harmonia +
            r.attributes.bateria +
            r.attributes.evolucao) /
            5
        )
      }))
      .sort((a, b) => b.score - a.score);

    const topRivalTotal = rivalTotals[0] || {
      name: 'Líder da Divisão',
      score: round1(fallbackBase + 3.5)
    };
    const allTotals = [schoolEffTotal, ...rivalTotals.map((r) => r.score)].sort((a, b) => b - a);
    const totalRank = allTotals.findIndex((val) => val <= schoolEffTotal) + 1;

    rows.push({
      quesitoId: 'total',
      label: 'Média Musical & Enredo (5 Quesitos)',
      schoolBase: schoolBaseTotal,
      sambaDelta: sambaDeltaTotal,
      alusivoDelta: alusivoDeltaTotal,
      schoolEffective: schoolEffTotal,
      rivalAvg: rivalAvgTotal,
      diffVsAvg: round1(schoolEffTotal - rivalAvgTotal),
      leaderName: topRivalTotal.name,
      leaderScore: topRivalTotal.score,
      diffVsLeader: round1(schoolEffTotal - topRivalTotal.score),
      projectedRank: totalRank,
      totalSchools: Math.max(1, rivals.length + 1)
    });

    return rows;
  }

  /**
   * Computes musical benchmarks from division rivals.
   */
  public static computeDivisionMusicalBenchmark(
    school: School,
    allSchools: School[] = []
  ): {
    sambaEnredo: number;
    harmonia: number;
    bateria: number;
    evolucao: number;
    overall: number;
  } {
    const rows = this.computeDetailedRivalComparison(school, allSchools);
    const getAvg = (id: RivalQuesitoComparisonRow['quesitoId']) =>
      rows.find((r) => r.quesitoId === id)?.rivalAvg ?? 82;

    return {
      sambaEnredo: getAvg('sambaEnredo'),
      harmonia: getAvg('harmonia'),
      bateria: getAvg('bateria'),
      evolucao: getAvg('evolucao'),
      overall: getAvg('total')
    };
  }

  /**
   * Real-time technical evaluation of the player's freeform Samba-Enredo draft.
   */
  public static evaluateDraft(
    school: School,
    draft: CustomSambaDraft,
    allSchools: School[] = [],
    existingDispute?: SambaEnredoDisputeState
  ): CustomSambaEvaluation {
    const melodyOpt = findOption(MELODY_DECISIONS, draft.decisions.melody);
    const tempoOpt = findOption(TEMPO_DECISIONS, draft.decisions.tempo);
    const enredoOpt = findOption(ENREDO_APPROACH_DECISIONS, draft.decisions.enredoApproach);

    const parsed = this.parseFreeLyricsToSections(draft.freeLyrics);
    const { stanzaCount, totalLinesCount } = parsed;

    // Completeness for freeform Samba-Enredo: rewards healthy length (12-22 lines) and stanza flow
    const lineScore = Math.min(72, (totalLinesCount / 14) * 72);
    const stanzaScore = Math.min(28, (stanzaCount / 3) * 28);
    const lyricCompletenessPercent = clamp(lineScore + stanzaScore, 0, 100);

    // Alignment with Enredo title, synopsis, and theme
    const lyricWords = new Set(normalizeWords(draft.freeLyrics));
    const enredoCorpus = [
      school.currentEnredo?.title || '',
      school.currentEnredo?.synopsis || '',
      school.currentEnredo?.themeType || '',
      school.currentEnredo?.labClassification?.primaryCategory || '',
      ...(school.currentEnredo?.labClassification?.detectedSignals || [])
    ].join(' ');
    const enredoKeywords = Array.from(new Set(normalizeWords(enredoCorpus)));

    let matchedKeywords = 0;
    for (const kw of enredoKeywords) {
      if (lyricWords.has(kw)) matchedKeywords++;
    }

    const baseAlignment =
      totalLinesCount === 0
        ? 0
        : enredoKeywords.length === 0
        ? Math.min(84, 50 + totalLinesCount * 2)
        : Math.min(
            100,
            Math.round(
              44 +
                (matchedKeywords / Math.max(4, Math.min(12, enredoKeywords.length))) * 48 +
                (totalLinesCount >= 10 ? 8 : 0)
            )
          );

    const lyricAlignmentPercent = clamp(baseAlignment, 0, 100);

    const interpreterRating = school.staff.interprete?.rating ?? 82;
    const mestreRating = school.staff.mestreBateria?.rating ?? 82;
    const harmoniaRating = school.staff.harmonia?.rating ?? 82;
    const carnavalescoRating = school.staff.carnavalesco?.rating ?? 82;

    const qualityFactor = (lyricCompletenessPercent * 0.55 + lyricAlignmentPercent * 0.45) / 100;
    const lyricBonus = Math.round((qualityFactor - 0.65) * 20);

    const melodia = clamp(
      school.attributes.sambaEnredo * 0.55 +
        interpreterRating * 0.45 +
        lyricBonus * 0.7 +
        melodyOpt.ratingMods.melodia +
        tempoOpt.ratingMods.melodia +
        enredoOpt.ratingMods.melodia,
      62,
      99
    );

    const letraEnredo = clamp(
      school.attributes.enredo * 0.45 +
        carnavalescoRating * 0.35 +
        lyricAlignmentPercent * 0.22 +
        melodyOpt.ratingMods.letraEnredo +
        tempoOpt.ratingMods.letraEnredo +
        enredoOpt.ratingMods.letraEnredo,
      60,
      99
    );

    const pegadaQuadra = clamp(
      school.attributes.bateria * 0.5 +
        mestreRating * 0.45 +
        lyricBonus * 0.4 +
        melodyOpt.ratingMods.pegadaQuadra +
        tempoOpt.ratingMods.pegadaQuadra +
        enredoOpt.ratingMods.pegadaQuadra,
      62,
      99
    );

    const cantoComunidade = clamp(
      school.attributes.harmonia * 0.55 +
        harmoniaRating * 0.4 +
        lyricBonus * 0.5 +
        melodyOpt.ratingMods.cantoComunidade +
        tempoOpt.ratingMods.cantoComunidade +
        enredoOpt.ratingMods.cantoComunidade,
      62,
      99
    );

    const overall = clamp(
      melodia * 0.3 + letraEnredo * 0.28 + pegadaQuadra * 0.21 + cantoComunidade * 0.21,
      62,
      99
    );

    const baseWorkBonus: SambaChampionBonuses = {
      sambaEnredo: round1(Math.max(0.2, (melodia + letraEnredo - 146) * 0.045)),
      harmonia: round1(Math.max(0.1, (cantoComunidade - 73) * 0.04)),
      bateria: round1(Math.max(0.1, (pegadaQuadra - 74) * 0.035)),
      evolucao: round1(Math.max(0.1, (cantoComunidade + pegadaQuadra - 150) * 0.025))
    };

    const opts = [melodyOpt, tempoOpt, enredoOpt];

    const sumBonuses = (
      picker: (opt: AuthoredDecisionOption<any>) => SambaChampionBonuses
    ): SambaChampionBonuses => {
      const res: SambaChampionBonuses = { ...baseWorkBonus };
      for (const opt of opts) {
        const d = picker(opt);
        res.sambaEnredo = round1(res.sambaEnredo + d.sambaEnredo);
        res.harmonia = round1(res.harmonia + d.harmonia);
        res.bateria = round1(res.bateria + d.bateria);
        res.evolucao = round1(res.evolucao + d.evolucao);
      }
      return res;
    };

    const minBonuses = sumBonuses((o) => o.downsideDeltas);
    const maxBonuses = sumBonuses((o) => o.upsideDeltas);
    const expectedBonuses = sumBonuses((o) => {
      if (o.riskPercent <= 0) return o.safeDeltas;
      const pFail = o.riskPercent / 100;
      const pWin = 1 - pFail;
      return {
        sambaEnredo: o.upsideDeltas.sambaEnredo * pWin + o.downsideDeltas.sambaEnredo * pFail,
        harmonia: o.upsideDeltas.harmonia * pWin + o.downsideDeltas.harmonia * pFail,
        bateria: o.upsideDeltas.bateria * pWin + o.downsideDeltas.bateria * pFail,
        evolucao: o.upsideDeltas.evolucao * pWin + o.downsideDeltas.evolucao * pFail
      };
    });

    const allSafeProb = opts.reduce((acc, o) => acc * (1 - o.riskPercent / 100), 1);
    const combinedRiskPercent = Math.round((1 - allSafeProb) * 100);

    const rivalComparisonRows = this.computeDetailedRivalComparison(
      school,
      allSchools,
      expectedBonuses
    );
    const rivalDivisionAvg = this.computeDivisionMusicalBenchmark(school, allSchools);

    const quadraBenchmarkOverall =
      existingDispute && existingDispute.entries.length > 0
        ? round1(
            existingDispute.entries.reduce((acc, e) => acc + e.overall, 0) /
              existingDispute.entries.length
          )
        : round1(rivalDivisionAvg.overall + 1.5);

    const profile =
      melodyOpt.riskPercent > 0
        ? melodyOpt.profileHint
        : enredoOpt.riskPercent > 0
        ? enredoOpt.profileHint
        : tempoOpt.profileHint;

    const melodicDirection = `${melodyOpt.melodicNote} · ${tempoOpt.melodicNote} · ${enredoOpt.melodicNote}.`;

    let readinessIssue: string | undefined;
    if (totalLinesCount < 4) {
      readinessIssue = 'Escreva pelo menos 4 versos narrando o enredo para validar seu Samba-Enredo.';
    }

    return {
      lyricAlignmentPercent,
      lyricCompletenessPercent,
      stanzaCount,
      totalLinesCount,
      ratings: { melodia, letraEnredo, pegadaQuadra, cantoComunidade, overall },
      rivalDivisionAvg,
      rivalComparisonRows,
      quadraBenchmarkOverall,
      projectedRange: {
        min: minBonuses,
        expected: expectedBonuses,
        max: maxBonuses
      },
      combinedRiskPercent,
      profile,
      profileLabel: getProfileLabel(profile),
      melodicDirection,
      readinessIssue
    };
  }

  private static resolveDecisionRolls(
    evaluation: CustomSambaEvaluation,
    decisions: AuthoredSambaDecisionSelections
  ): { finalBonuses: SambaChampionBonuses; rollResults: AuthoredRiskRollResult[] } {
    const melodyOpt = findOption(MELODY_DECISIONS, decisions.melody);
    const tempoOpt = findOption(TEMPO_DECISIONS, decisions.tempo);
    const enredoOpt = findOption(ENREDO_APPROACH_DECISIONS, decisions.enredoApproach);

    const axisTitles: Record<'melody' | 'tempo' | 'enredoApproach', string> = {
      melody: 'Linha Melódica',
      tempo: 'Andamento & Bateria',
      enredoApproach: 'Abordagem da Letra'
    };

    const baseWorkBonus: SambaChampionBonuses = {
      sambaEnredo: round1(
        Math.max(0.2, (evaluation.ratings.melodia + evaluation.ratings.letraEnredo - 146) * 0.045)
      ),
      harmonia: round1(Math.max(0.1, (evaluation.ratings.cantoComunidade - 73) * 0.04)),
      bateria: round1(Math.max(0.1, (evaluation.ratings.pegadaQuadra - 74) * 0.035)),
      evolucao: round1(
        Math.max(0.1, (evaluation.ratings.cantoComunidade + evaluation.ratings.pegadaQuadra - 150) * 0.025)
      )
    };

    const finalBonuses: SambaChampionBonuses = { ...baseWorkBonus };
    const rollResults: AuthoredRiskRollResult[] = [];

    for (const opt of [melodyOpt, tempoOpt, enredoOpt]) {
      let outcome: 'seguro' | 'acerto' | 'falha' = 'seguro';
      let applied = opt.safeDeltas;
      let summary = opt.upsideText;

      if (opt.riskPercent > 0) {
        const roll = Math.random() * 100;
        if (roll < opt.riskPercent) {
          outcome = 'falha';
          applied = opt.downsideDeltas;
          summary = `Risco cobrou preço na pista (${opt.downsideText})`;
        } else {
          outcome = 'acerto';
          applied = opt.upsideDeltas;
          summary = `Aposta encaixou na avenida (${opt.upsideText})`;
        }
      }

      finalBonuses.sambaEnredo = round1(finalBonuses.sambaEnredo + applied.sambaEnredo);
      finalBonuses.harmonia = round1(finalBonuses.harmonia + applied.harmonia);
      finalBonuses.bateria = round1(finalBonuses.bateria + applied.bateria);
      finalBonuses.evolucao = round1(finalBonuses.evolucao + applied.evolucao);

      rollResults.push({
        axisLabel: axisTitles[opt.axis],
        choiceLabel: opt.label,
        riskPercent: opt.riskPercent,
        outcome,
        summary,
        deltas: applied
      });
    }

    return { finalBonuses, rollResults };
  }

  /**
   * PATH A — Encomenda Oficial Direta (Samba-Enredo puro, sem alusivo).
   * Atualiza o histórico da escola e gera dados para manchete no Folia News.
   */
  public static commitDirectAuthoredSamba(
    school: School,
    draft: CustomSambaDraft,
    currentYear: number,
    currentMonth: SeasonMonthId,
    allSchools: School[] = []
  ): {
    updatedSchool: School;
    report: AuthoredSambaXRayReport;
    headline: string;
    newsBody: string;
    refrain: string;
  } {
    const enredo = school.currentEnredo!;
    const schoolName = cleanSchoolName(school);
    const existingDispute =
      school.sambaDispute && school.sambaDispute.seasonYear === currentYear
        ? school.sambaDispute
        : undefined;

    const evaluation = this.evaluateDraft(school, draft, allSchools, existingDispute);
    const { finalBonuses, rollResults } = this.resolveDecisionRolls(evaluation, draft.decisions);
    const { sections, fullLyrics, refrain } = this.parseFreeLyricsToSections(draft.freeLyrics);

    const entryId = `samba_autoral_${currentYear}_${Date.now()}`;
    const titleLabel = draft.titleLabel.trim() || `Samba Autoral · ${schoolName}`;
    const composers = draft.composers.trim() || `Composição Autoral · ${schoolName}`;

    const authoredEntry: SambaEntry = {
      id: entryId,
      number: 1,
      composers,
      profile: evaluation.profile,
      profileLabel: evaluation.profileLabel,
      refrain,
      sections,
      fullLyrics,
      melodicDirection: evaluation.melodicDirection,
      enredoConnectionNote: `Samba-enredo autoral dedicado integralmente a "${enredo.title}" (${evaluation.lyricAlignmentPercent}% aderência ao enredo).`,
      melodia: evaluation.ratings.melodia,
      letraEnredo: evaluation.ratings.letraEnredo,
      pegadaQuadra: evaluation.ratings.pegadaQuadra,
      cantoComunidade: evaluation.ratings.cantoComunidade,
      overall: evaluation.ratings.overall,
      quadraHeat: clamp(evaluation.ratings.cantoComunidade, 65, 98),
      torcidaQuote: 'Samba-enredo autoral oficializado para defender o pavilhão na avenida.',
      isPlayerAuthored: true
    };

    const report: AuthoredSambaXRayReport = {
      mode: 'encomenda_direta',
      titleLabel,
      composers,
      lyricAlignmentPercent: evaluation.lyricAlignmentPercent,
      lyricCompletenessPercent: evaluation.lyricCompletenessPercent,
      ratings: evaluation.ratings,
      rivalDivisionAvg: evaluation.rivalDivisionAvg,
      quadraBenchmarkOverall: evaluation.quadraBenchmarkOverall,
      finalBonuses,
      rollResults,
      decisions: draft.decisions,
      createdAt: new Date().toISOString()
    };

    const failsCount = rollResults.filter((r) => r.outcome === 'falha').length;
    const winsCount = rollResults.filter((r) => r.outcome === 'acerto').length;

    const headline =
      winsCount > 0 && failsCount === 0
        ? `Aposta certeira! ${schoolName} surpreende e oficializa samba-enredo autoral aclamado pela crítica`
        : failsCount > 0
        ? `Samba autoral da ${schoolName} divide opiniões após escolhas arriscadas para "${enredo.title}"`
        : `${schoolName} apresenta samba-enredo autoral fiel a "${enredo.title}" para o Carnaval ${currentYear}`;

    const newsBody =
      `A ${schoolName} oficializou "${titleLabel}", de ${composers}, como hino oficial de "${enredo.title}" no Carnaval ${currentYear}. ` +
      `A obra alcançou nota técnica ${evaluation.ratings.overall} (${evaluation.lyricAlignmentPercent}% de aderência ao enredo) frente à média de ${evaluation.rivalDivisionAvg.overall.toFixed(1)} das rivais da divisão. ` +
      (failsCount > 0
        ? `Parte das escolhas ousadas de arranjo gerou debate entre especialistas e exigirá atenção redobrada na pista.`
        : winsCount > 0
        ? `As apostas ousadas de melodia e bateria encaixaram nos testes e colocam a agremiação entre os destaques musicais da temporada.`
        : `A direção musical optou por condução segura, garantindo regularidade nos quesitos musicais diante dos jurados.`);

    let scriptForAudit: ParadeScript | null = null;
    try {
      scriptForAudit = ParadeScriptService.getOrGenerateParadeScript(school);
    } catch {
      scriptForAudit = null;
    }
    const championNarrativeAudit = OriginalSambaComposer.auditLyricsAgainstEnredo(
      sections.length > 0 ? sections : fullLyrics,
      enredo,
      scriptForAudit
    );
    finalBonuses.enredo = round1(
      Math.max(-0.2, Math.min(1.1, (championNarrativeAudit.overallCoverage - 66) * 0.03))
    );

    const updatedDispute: SambaEnredoDisputeState = {
      seasonYear: currentYear,
      enredoId: enredo.id,
      enredoTitle: enredo.title,
      stage: 'consagrado',
      entries: [{ ...authoredEntry, narrativeAudit: championNarrativeAudit }],
      decisionsMade: existingDispute?.decisionsMade || [],
      quadraAtmosphere: existingDispute?.quadraAtmosphere ?? 84,
      attendancePercent: existingDispute?.attendancePercent ?? 90,
      totalBoxOfficeRevenue: existingDispute?.totalBoxOfficeRevenue ?? 0,
      totalManagementSpent: existingDispute?.totalManagementSpent ?? 0,
      reactions: existingDispute?.reactions || [],
      championId: authoredEntry.id,
      championTitleLabel: titleLabel,
      championComposers: composers,
      championRefrain: refrain,
      championSections: sections,
      championFullLyrics: fullLyrics,
      championMelodicDirection: evaluation.melodicDirection,
      championNarrativeAudit,
      isJunctionChampion: false,
      isPlayerAuthoredChampion: true,
      authoredXRayReport: report,
      championBonuses: finalBonuses,
      monthlyLogs: existingDispute?.monthlyLogs || [],
      postSelectionRevisions: existingDispute?.postSelectionRevisions || [],
      startedAtMonth: existingDispute?.startedAtMonth || currentMonth,
      completedAtMonth: currentMonth,
      lastHeadline: headline
    };

    const historyRecord: SchoolSambaEnredoHistoryRecord = {
      id: `samba_hist_${currentYear}_${Date.now()}`,
      seasonYear: currentYear,
      enredoTitle: enredo.title,
      titleLabel,
      composers,
      lyrics: fullLyrics,
      origin: 'autoral',
      overallRating: evaluation.ratings.overall,
      bonuses: finalBonuses,
      recordedAt: new Date().toISOString()
    };

    const prevHistory = (school.sambaEnredoHistory || []).filter(
      (h) => h.seasonYear !== currentYear
    );

    ParadeScriptService.clearCache(school.id);

    const updatedSchool: School = {
      ...school,
      sambaDispute: updatedDispute,
      sambaEnredoHistory: [historyRecord, ...prevHistory]
    };

    return { updatedSchool, report, headline, newsBody, refrain };
  }

  /**
   * PATH B — Inscrever nas Eliminatórias da Quadra.
   */
  public static enrollAuthoredSambaInDispute(
    school: School,
    draft: CustomSambaDraft,
    currentYear: number,
    currentMonth: SeasonMonthId,
    allSchools: School[] = []
  ): {
    updatedSchool: School;
    report: AuthoredSambaXRayReport;
    headline: string;
    newsBody: string;
    refrain: string;
  } {
    let baseDispute =
      school.sambaDispute &&
      school.sambaDispute.seasonYear === currentYear &&
      school.sambaDispute.enredoId === school.currentEnredo?.id &&
      school.sambaDispute.stage === 'inscricoes'
        ? school.sambaDispute
        : SambaDisputeService.createDispute(school, currentYear, currentMonth);

    if (!baseDispute) {
      return this.commitDirectAuthoredSamba(school, draft, currentYear, currentMonth, allSchools);
    }

    const schoolName = cleanSchoolName(school);
    const evaluation = this.evaluateDraft(school, draft, allSchools, baseDispute);
    const { finalBonuses, rollResults } = this.resolveDecisionRolls(evaluation, draft.decisions);
    const { sections, fullLyrics, refrain } = this.parseFreeLyricsToSections(draft.freeLyrics);

    const otherEntries = baseDispute.entries.filter((e) => !e.isPlayerAuthored);
    const nextNumber = otherEntries.length + 1;

    const rollShift = rollResults.reduce(
      (acc, r) => acc + (r.outcome === 'acerto' ? 2 : r.outcome === 'falha' ? -3 : 0),
      0
    );

    const adjustedRatings = {
      melodia: clamp(evaluation.ratings.melodia + rollShift, 62, 99),
      letraEnredo: clamp(evaluation.ratings.letraEnredo + rollShift, 60, 99),
      pegadaQuadra: clamp(evaluation.ratings.pegadaQuadra + Math.round(rollShift * 0.7), 62, 99),
      cantoComunidade: clamp(evaluation.ratings.cantoComunidade + Math.round(rollShift * 0.7), 62, 99),
      overall: 0
    };
    adjustedRatings.overall = clamp(
      adjustedRatings.melodia * 0.3 +
        adjustedRatings.letraEnredo * 0.28 +
        adjustedRatings.pegadaQuadra * 0.21 +
        adjustedRatings.cantoComunidade * 0.21,
      62,
      99
    );

    const titleLabel = draft.titleLabel.trim() || `Samba ${nextNumber} (Autoral)`;
    const composers = `${draft.composers.trim() || 'Parceria Autoral'} (Autoral)`;

    const authoredEntry: SambaEntry = {
      id: `samba_autoral_inscrito_${currentYear}_${Date.now()}`,
      number: nextNumber,
      composers,
      profile: evaluation.profile,
      profileLabel: `${evaluation.profileLabel} · Autoral`,
      refrain,
      sections,
      fullLyrics,
      melodicDirection: evaluation.melodicDirection,
      enredoConnectionNote: `Samba-enredo autoral inscrito na disputa (${evaluation.lyricAlignmentPercent}% aderência ao enredo).`,
      melodia: adjustedRatings.melodia,
      letraEnredo: adjustedRatings.letraEnredo,
      pegadaQuadra: adjustedRatings.pegadaQuadra,
      cantoComunidade: adjustedRatings.cantoComunidade,
      overall: adjustedRatings.overall,
      quadraHeat: clamp(adjustedRatings.cantoComunidade, 64, 98),
      torcidaQuote: `Obra autoral inscrita como Samba ${nextNumber} para medir forças voto a voto na quadra.`,
      isPlayerAuthored: true
    };

    const report: AuthoredSambaXRayReport = {
      mode: 'inscrito_eliminatorias',
      titleLabel,
      composers,
      lyricAlignmentPercent: evaluation.lyricAlignmentPercent,
      lyricCompletenessPercent: evaluation.lyricCompletenessPercent,
      ratings: adjustedRatings,
      rivalDivisionAvg: evaluation.rivalDivisionAvg,
      quadraBenchmarkOverall: evaluation.quadraBenchmarkOverall,
      finalBonuses,
      rollResults,
      decisions: draft.decisions,
      createdAt: new Date().toISOString()
    };

    const headline = `${schoolName} inscreve obra autoral como Samba ${nextNumber} nas eliminatórias de ${currentYear}`;
    const newsBody = `As eliminatórias da ${schoolName} ganharam um tempero especial: o samba autoral "${titleLabel}" entrou oficialmente na disputa como Samba ${nextNumber} (nota técnica ${adjustedRatings.overall}) para enfrentar as demais parcerias da quadra.`;

    const updatedDispute: SambaEnredoDisputeState = {
      ...baseDispute,
      entries: [authoredEntry, ...otherEntries],
      authoredXRayReport: report,
      lastHeadline: headline
    };

    const updatedSchool: School = {
      ...school,
      sambaDispute: updatedDispute
    };

    return { updatedSchool, report, headline, newsBody, refrain };
  }

  /**
   * SEPARATE SYSTEM — Compor e oficializar o Alusivo / Esquenta de Concentração.
   * Totalmente separado do Samba-Enredo; salva no histórico da escola e gera manchete no Folia News.
   */
  public static commitAlusivo(
    school: School,
    draft: CustomAlusivoDraft,
    currentYear: number
  ): {
    updatedSchool: School;
    record: SchoolAlusivoRecord;
    headline: string;
    newsBody: string;
  } {
    const schoolName = cleanSchoolName(school);
    const stanceOpt =
      ALUSIVO_STANCES.find((s) => s.id === draft.stance) || ALUSIVO_STANCES[0];

    let outcome: 'seguro' | 'acerto' | 'falha' = 'seguro';
    let applied = stanceOpt.safeDeltas;
    let outcomeSummary = stanceOpt.upsideText;

    if (stanceOpt.riskPercent > 0) {
      const roll = Math.random() * 100;
      if (roll < stanceOpt.riskPercent) {
        outcome = 'falha';
        applied = stanceOpt.downsideDeltas;
        outcomeSummary = `Risco cobrou preço na concentração (${stanceOpt.downsideText})`;
      } else {
        outcome = 'acerto';
        applied = stanceOpt.upsideDeltas;
        outcomeSummary = `Esquenta incendiou a concentração (${stanceOpt.upsideText})`;
      }
    }

    const record: SchoolAlusivoRecord = {
      id: `alusivo_${currentYear}_${Date.now()}`,
      seasonYear: currentYear,
      title: draft.title.trim() || `Alusivo da ${schoolName} (${currentYear})`,
      composers: draft.composers.trim() || `Velha Guarda & Comunidade · ${schoolName}`,
      lyrics: draft.lyrics.trim(),
      stance: stanceOpt.id,
      stanceLabel: stanceOpt.label,
      riskPercent: stanceOpt.riskPercent,
      outcome,
      outcomeSummary,
      paradeBonuses: {
        harmonia: round1(applied.harmonia),
        bateria: round1(applied.bateria),
        evolucao: round1(applied.evolucao)
      },
      createdAt: new Date().toISOString()
    };

    const prevAlusivos = (school.alusivoHistory || []).filter(
      (a) => a.seasonYear !== currentYear
    );

    const updatedSchool: School = {
      ...school,
      currentAlusivo: record,
      alusivoHistory: [record, ...prevAlusivos]
    };

    const headline =
      outcome === 'acerto'
        ? `Arrepiou na concentração! Novo alusivo da ${schoolName} promete incendiar o Setor 1 em ${currentYear}`
        : outcome === 'falha'
        ? `Aposta de esquenta da ${schoolName} gera alerta na direção de harmonia antes do desfile`
        : `${schoolName} apresenta novo alusivo de concentração separado do samba-enredo para ${currentYear}`;

    const newsBody =
      `A ${schoolName} definiu "${record.title}" como alusivo oficial de esquenta na concentração, separado do samba-enredo cronometrado. ` +
      `A postura adotada foi "${stanceOpt.label}". ${outcomeSummary}.`;

    return { updatedSchool, record, headline, newsBody };
  }
}
