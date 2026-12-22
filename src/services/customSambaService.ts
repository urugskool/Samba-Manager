import { School } from '../types/carnaval';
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
import { ParadeScriptService } from './paradeScriptService';
import { SambaDisputeService } from './sambaDisputeService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface CustomSambaDraft {
  titleLabel: string;
  composers: string;
  abertura: string;
  primeiraParte: string;
  refraoMeio: string;
  segundaParte: string;
  refraoPrincipal: string;
  decisions: AuthoredSambaDecisionSelections;
}

export interface AuthoredDecisionOption<T extends string> {
  id: T;
  axis: 'melody' | 'tempo' | 'enredoApproach';
  label: string;
  subtitle: string;
  riskPercent: number; // 0 = safe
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

export interface CustomSambaEvaluation {
  lyricAlignmentPercent: number;
  lyricCompletenessPercent: number;
  filledSectionsCount: number;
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
    melodicNote: 'Narrativa linear fiel aos setores do livro abre-alas',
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
   * Creates an empty editable draft so the player can compose from scratch.
   */
  public static createEmptyDraft(school: School): CustomSambaDraft {
    const schoolName = cleanSchoolName(school);
    return {
      titleLabel: `Samba Autoral da ${schoolName}`,
      composers: `Diretoria & Compositores da ${schoolName}`,
      abertura: '',
      primeiraParte: '',
      refraoMeio: '',
      segundaParte: '',
      refraoPrincipal: '',
      decisions: {
        melody: 'cadencia_classica',
        tempo: 'andamento_equilibrado',
        enredoApproach: 'enredo_cirurgico'
      }
    };
  }

  /**
   * Generates a complete poetic starting draft anchored in the school's Enredo & script,
   * ready for the player to freely edit or rewrite line by line.
   */
  public static generateEnredoSeedDraft(
    school: School,
    currentDecisions?: AuthoredSambaDecisionSelections
  ): CustomSambaDraft {
    const schoolName = cleanSchoolName(school);
    const enredo = school.currentEnredo;
    if (!enredo) return this.createEmptyDraft(school);

    let sectors: { sectorNumber: number; title: string }[] = [];
    try {
      const script = ParadeScriptService.getOrGenerateParadeScript(school);
      if (script?.setores?.length) {
        sectors = script.setores.map((s) => ({ sectorNumber: s.sectorNumber, title: s.title }));
      }
    } catch {
      // silent fallback
    }

    const melodyOpt = findOption(
      MELODY_DECISIONS,
      currentDecisions?.melody || 'cadencia_classica'
    );

    const composition = EnredoArtisticInterpreter.composeFullSambaEnredo(
      school,
      enredo,
      melodyOpt.profileHint,
      7,
      sectors
    );

    const getSectionText = (kind: SambaLyricSection['kind']) =>
      composition.sections.find((s) => s.kind === kind)?.lines.join('\n') || '';

    return {
      titleLabel: `Obra Autoral · ${enredo.title.slice(0, 36)}`,
      composers: `Composição Autoral · ${schoolName}`,
      abertura: getSectionText('abertura'),
      primeiraParte: getSectionText('primeira_parte'),
      refraoMeio: getSectionText('refrao_meio'),
      segundaParte: getSectionText('segunda_parte'),
      refraoPrincipal: getSectionText('refrao_principal'),
      decisions: currentDecisions || {
        melody: 'cadencia_classica',
        tempo: 'andamento_equilibrado',
        enredoApproach: 'enredo_cirurgico'
      }
    };
  }

  /**
   * Converts the draft text fields into structured SambaLyricSections + formatted fullLyrics.
   */
  public static buildSectionsFromDraft(draft: CustomSambaDraft): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    refrain: string;
  } {
    const rawDefs: {
      kind: SambaLyricSection['kind'];
      label: string;
      text: string;
      isBis?: boolean;
    }[] = [
      { kind: 'abertura', label: 'Abertura / Alusivo', text: draft.abertura },
      { kind: 'primeira_parte', label: '1ª Parte', text: draft.primeiraParte },
      { kind: 'refrao_meio', label: 'Refrão do Meio', text: draft.refraoMeio, isBis: true },
      { kind: 'segunda_parte', label: '2ª Parte', text: draft.segundaParte },
      { kind: 'refrao_principal', label: 'Refrão Principal (Cabeça)', text: draft.refraoPrincipal, isBis: true }
    ];

    const sections: SambaLyricSection[] = rawDefs
      .map((d) => ({
        kind: d.kind,
        label: d.label,
        lines: splitCleanLines(d.text),
        isBis: d.isBis
      }))
      .filter((s) => s.lines.length > 0);

    const fullLyrics = sections
      .map((s) => `[${s.label.toUpperCase()}${s.isBis ? ' (BIS)' : ''}]\n${s.lines.join('\n')}`)
      .join('\n\n');

    const mainRefrainLines = splitCleanLines(draft.refraoPrincipal);
    const fallbackRefrain =
      mainRefrainLines.length > 0
        ? mainRefrainLines.slice(0, 2).join(' / ')
        : sections[0]?.lines.slice(0, 2).join(' / ') || 'Meu pavilhão vai brilhar na avenida!';

    return {
      sections,
      fullLyrics,
      refrain: `"${fallbackRefrain}"`
    };
  }

  /**
   * Computes musical benchmarks from division rivals so the X-Ray has real comparative context.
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
    const rivals = allSchools.filter(
      (s) => s.division === school.division && s.id !== school.id && !s.isInactive && !s.inactive
    );

    if (rivals.length === 0) {
      const base =
        school.division === 'especial'
          ? 88
          : school.division === 'ouro'
          ? 82
          : school.division === 'prata'
          ? 77
          : 73;
      return {
        sambaEnredo: base,
        harmonia: base,
        bateria: base + 1,
        evolucao: base - 1,
        overall: base
      };
    }

    const avg = (getter: (s: School) => number) =>
      Math.round((rivals.reduce((acc, s) => acc + getter(s), 0) / rivals.length) * 10) / 10;

    const sambaEnredo = avg((s) => s.attributes.sambaEnredo);
    const harmonia = avg((s) => s.attributes.harmonia);
    const bateria = avg((s) => s.attributes.bateria);
    const evolucao = avg((s) => s.attributes.evolucao);
    const overall = Math.round(((sambaEnredo + harmonia + bateria + evolucao) / 4) * 10) / 10;

    return { sambaEnredo, harmonia, bateria, evolucao, overall };
  }

  /**
   * Real-time technical evaluation of the player's draft:
   * analyzes lyric completeness, enredo keyword alignment, staff musical base, and 3 key decisions.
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

    const sectionTexts = [
      draft.abertura,
      draft.primeiraParte,
      draft.refraoMeio,
      draft.segundaParte,
      draft.refraoPrincipal
    ];

    const lineCounts = sectionTexts.map((t) => splitCleanLines(t).length);
    const filledSectionsCount = lineCounts.filter((c) => c > 0).length;
    const totalLinesCount = lineCounts.reduce((acc, c) => acc + c, 0);

    // Completeness: rewards having all 5 structural blocks + healthy verse length (14-24 lines ideal)
    const sectionScore = (filledSectionsCount / 5) * 65;
    const densityScore = Math.min(35, (totalLinesCount / 16) * 35);
    const lyricCompletenessPercent = clamp(sectionScore + densityScore, 0, 100);

    // Alignment with Enredo title, synopsis, and theme
    const allLyricText = sectionTexts.join(' ');
    const lyricWords = new Set(normalizeWords(allLyricText));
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
        ? Math.min(82, 48 + totalLinesCount * 2)
        : Math.min(
            100,
            Math.round(
              44 +
                (matchedKeywords / Math.max(4, Math.min(12, enredoKeywords.length))) * 48 +
                (filledSectionsCount >= 4 ? 8 : 0)
            )
          );

    const lyricAlignmentPercent = clamp(baseAlignment, 0, 100);

    // Base musical capability anchored on school's actual musical staff & attributes
    const interpreterRating = school.staff.interprete?.rating ?? 82;
    const mestreRating = school.staff.mestreBateria?.rating ?? 82;
    const harmoniaRating = school.staff.harmonia?.rating ?? 82;
    const carnavalescoRating = school.staff.carnavalesco?.rating ?? 82;

    const qualityFactor = (lyricCompletenessPercent * 0.55 + lyricAlignmentPercent * 0.45) / 100;
    const lyricBonus = Math.round((qualityFactor - 0.65) * 20); // -13 to +7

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

    // Base score impact from the written work quality alone (before creative decision rolls)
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

    // Probability that at least one risky creative decision misfires
    const allSafeProb = opts.reduce((acc, o) => acc * (1 - o.riskPercent / 100), 1);
    const combinedRiskPercent = Math.round((1 - allSafeProb) * 100);

    const rivalDivisionAvg = this.computeDivisionMusicalBenchmark(school, allSchools);
    const quadraBenchmarkOverall =
      existingDispute && existingDispute.entries.length > 0
        ? Math.round(
            (existingDispute.entries.reduce((acc, e) => acc + e.overall, 0) /
              existingDispute.entries.length) *
              10
          ) / 10
        : Math.round((rivalDivisionAvg.overall + 1.5) * 10) / 10;

    const profile =
      melodyOpt.riskPercent > 0
        ? melodyOpt.profileHint
        : enredoOpt.riskPercent > 0
        ? enredoOpt.profileHint
        : tempoOpt.profileHint;

    const melodicDirection = `${melodyOpt.melodicNote} · ${tempoOpt.melodicNote} · ${enredoOpt.melodicNote}.`;

    let readinessIssue: string | undefined;
    if (splitCleanLines(draft.refraoPrincipal).length === 0) {
      readinessIssue = 'Escreva pelo menos o Refrão Principal para homologar seu samba.';
    } else if (filledSectionsCount < 3 || totalLinesCount < 6) {
      readinessIssue = 'Preencha pelo menos 3 blocos (6 versos no total) para validar a obra.';
    }

    return {
      lyricAlignmentPercent,
      lyricCompletenessPercent,
      filledSectionsCount,
      totalLinesCount,
      ratings: { melodia, letraEnredo, pegadaQuadra, cantoComunidade, overall },
      rivalDivisionAvg,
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

  /**
   * Resolves the 3 creative decisions (real dice rolls on risky options) and computes final parade-only bonuses.
   */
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
   * PATH A — Encomenda Oficial Direta:
   * Immediately crowns the player's authored Samba-Enredo as the official hymn for the season.
   * Impacts ONLY official parade judge scores (Samba-Enredo, Harmonia, Bateria, Evolução) — zero budget/barracão changes!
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
  } {
    const enredo = school.currentEnredo!;
    const existingDispute =
      school.sambaDispute && school.sambaDispute.seasonYear === currentYear
        ? school.sambaDispute
        : undefined;

    const evaluation = this.evaluateDraft(school, draft, allSchools, existingDispute);
    const { finalBonuses, rollResults } = this.resolveDecisionRolls(evaluation, draft.decisions);
    const { sections, fullLyrics, refrain } = this.buildSectionsFromDraft(draft);

    const entryId = `samba_autoral_${currentYear}_${Date.now()}`;
    const authoredEntry: SambaEntry = {
      id: entryId,
      number: 1,
      composers: draft.composers.trim() || `Composição Autoral · ${cleanSchoolName(school)}`,
      profile: evaluation.profile,
      profileLabel: evaluation.profileLabel,
      refrain,
      sections,
      fullLyrics,
      melodicDirection: evaluation.melodicDirection,
      enredoConnectionNote: `Obra autoral encomendada diretamente para "${enredo.title}" (${evaluation.lyricAlignmentPercent}% aderência ao enredo).`,
      melodia: evaluation.ratings.melodia,
      letraEnredo: evaluation.ratings.letraEnredo,
      pegadaQuadra: evaluation.ratings.pegadaQuadra,
      cantoComunidade: evaluation.ratings.cantoComunidade,
      overall: evaluation.ratings.overall,
      quadraHeat: clamp(evaluation.ratings.cantoComunidade, 65, 98),
      torcidaQuote: 'Obra autoral oficializada pela presidência para defender o pavilhão na avenida.',
      isPlayerAuthored: true
    };

    const report: AuthoredSambaXRayReport = {
      mode: 'encomenda_direta',
      titleLabel: draft.titleLabel.trim() || `Samba Autoral · ${cleanSchoolName(school)}`,
      composers: authoredEntry.composers,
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

    const updatedDispute: SambaEnredoDisputeState = {
      seasonYear: currentYear,
      enredoId: enredo.id,
      enredoTitle: enredo.title,
      stage: 'consagrado',
      entries: [authoredEntry],
      decisionsMade: existingDispute?.decisionsMade || [],
      quadraAtmosphere: existingDispute?.quadraAtmosphere ?? 84,
      attendancePercent: existingDispute?.attendancePercent ?? 90,
      totalBoxOfficeRevenue: existingDispute?.totalBoxOfficeRevenue ?? 0,
      reactions: existingDispute?.reactions || [],
      championId: authoredEntry.id,
      championTitleLabel: report.titleLabel,
      championComposers: authoredEntry.composers,
      championRefrain: refrain,
      championSections: sections,
      championFullLyrics: fullLyrics,
      championMelodicDirection: evaluation.melodicDirection,
      isJunctionChampion: false,
      isPlayerAuthoredChampion: true,
      authoredXRayReport: report,
      championBonuses: finalBonuses,
      startedAtMonth: existingDispute?.startedAtMonth || currentMonth,
      completedAtMonth: currentMonth,
      lastHeadline: `${cleanSchoolName(school)} oficializa samba-enredo autoral para "${enredo.title}"`
    };

    ParadeScriptService.clearCache(school.id);

    // Focus strictly on official parade judge scores (no budget, morale, or barracão side effects)
    const updatedSchool: School = {
      ...school,
      sambaDispute: updatedDispute
    };

    return { updatedSchool, report };
  }

  /**
   * PATH B — Inscrever nas Eliminatórias da Quadra:
   * Enters the player's authored Samba as Samba #7 alongside the 6 quadra partnerships in 'inscricoes'.
   * Impacts ONLY official judge score ratings / dispute competition — zero budget/barracão changes!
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

    const evaluation = this.evaluateDraft(school, draft, allSchools, baseDispute);
    const { finalBonuses, rollResults } = this.resolveDecisionRolls(evaluation, draft.decisions);
    const { sections, fullLyrics, refrain } = this.buildSectionsFromDraft(draft);

    // Replace any previous player-authored entry in 'inscricoes' so editing is clean
    const otherEntries = baseDispute.entries.filter((e) => !e.isPlayerAuthored);
    const nextNumber = otherEntries.length + 1;

    // Apply subtle roll adjustment to the entry's technical ratings so risky calls show up in the dispute comparison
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

    const authoredEntry: SambaEntry = {
      id: `samba_autoral_inscrito_${currentYear}_${Date.now()}`,
      number: nextNumber,
      composers: `${draft.composers.trim() || `Parceria Autoral`} (Autoral)`,
      profile: evaluation.profile,
      profileLabel: `${evaluation.profileLabel} · Autoral`,
      refrain,
      sections,
      fullLyrics,
      melodicDirection: evaluation.melodicDirection,
      enredoConnectionNote: `Samba autoral inscrito na disputa (${evaluation.lyricAlignmentPercent}% aderência ao enredo).`,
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
      titleLabel: draft.titleLabel.trim() || `Samba ${nextNumber} (Autoral)`,
      composers: authoredEntry.composers,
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

    const updatedDispute: SambaEnredoDisputeState = {
      ...baseDispute,
      entries: [authoredEntry, ...otherEntries],
      authoredXRayReport: report
    };

    const updatedSchool: School = {
      ...school,
      sambaDispute: updatedDispute
    };

    return { updatedSchool, report };
  }
}
