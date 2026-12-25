import { Enredo, School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  QuadraReactionItem,
  SambaChampionBonuses,
  SambaDisputeStage,
  SambaEnredoDisputeState,
  SambaEntry,
  SambaLyricSection,
  SambaMonthlyActionOption,
  SambaMonthlyLogEntry,
  SambaNarrativeAudit,
  SambaPostSelectionApproach,
  SambaPostSelectionRevision,
  SambaStageDecisionId,
  SambaStageDecisionOption,
  SambaStyleProfile
} from '../types/sambaDispute';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { EnredoArtisticInterpreter } from './enredoArtisticInterpreter';
import { OriginalSambaComposer } from './originalSambaComposer';
import { ParadeScript, ParadeScriptService } from './paradeScriptService';
import { VenueEconomyService } from './venueEconomyService';
import { StaffContractEngine } from './staffContractEngine';

const COMPOSER_FIRST_NAMES = [
  'Zé', 'Jorge', 'Cláudio', 'Toninho', 'Moacyr', 'Beto', 'Dudu', 'Arlindo', 'Marquinhos', 'Paulinho',
  'Valéria', 'Tia Nair', 'Renatinho', 'Serginho', 'Bira', 'Juninho', 'Jefinho', 'Cacá', 'Léo', 'Anderson',
  'Mestre Noca', 'Gilsinho', 'Fábio', 'Rodrigo', 'Thiago', 'Nêgo', 'Xande', 'Mauro', 'Sandro', 'Vitor'
];

const COMPOSER_SURNAMES = [
  'do Cavaco', 'da Viola', 'do Pandê', 'Matos', 'Russo', 'Gera', 'Nogueira', 'Medeiros', 'Ribeiro',
  'Tavares', 'de Madureira', 'da Mangueira', 'do Morro', 'de Nilópolis', 'de Ramos', 'do Salgueiro',
  'da Tijuca', 'da Ilha', 'de Caxias', 'de Niterói', 'Silva', 'Menezes', 'Barbosa', 'Ferreira',
  'Albuquerque', 'Nascimento', 'Coutinho', 'Lopes', 'Sampaio', 'Rezende'
];

const PROFILE_META: Record<
  SambaStyleProfile,
  {
    label: string;
    weights: { melodia: number; letraEnredo: number; pegadaQuadra: number; cantoComunidade: number };
    quoteTemplate: (schoolName: string) => string;
  }
> = {
  raiz: {
    label: 'Raiz & Cadência',
    weights: { melodia: 1.05, letraEnredo: 1.02, pegadaQuadra: 0.96, cantoComunidade: 1.04 },
    quoteTemplate: (s) => `A Velha Guarda se emocionou: "Tem a cara tradicional da ${s}, dá gosto de cantar no terreiro."`
  },
  explosao: {
    label: 'Explosão de Arquibancada',
    weights: { melodia: 0.96, letraEnredo: 0.94, pegadaQuadra: 1.08, cantoComunidade: 1.06 },
    quoteTemplate: () => `As torcidas organizadas incendiaram a quadra no refrão de cabeça — promete levantar o Setor 1.`
  },
  poetico: {
    label: 'Poético & Melódico',
    weights: { melodia: 1.08, letraEnredo: 1.06, pegadaQuadra: 0.94, cantoComunidade: 0.96 },
    quoteTemplate: () => `Críticos elogiaram as variações melódicas e a riqueza poética rara nas disputas atuais.`
  },
  tecnico: {
    label: 'Fiel ao Enredo',
    weights: { melodia: 1.0, letraEnredo: 1.09, pegadaQuadra: 0.95, cantoComunidade: 0.98 },
    quoteTemplate: () => `O carnavalesco sorriu no camarote: costura cada setor da sinopse sem deixar lacunas para o júri.`
  },
  popular: {
    label: 'Canto Popular',
    weights: { melodia: 0.99, letraEnredo: 0.97, pegadaQuadra: 1.04, cantoComunidade: 1.08 },
    quoteTemplate: () => `Em duas passadas a quadra inteira já sabia o refrão de cor. Forte candidato ao 40 em Harmonia.`
  },
  vanguarda: {
    label: 'Pegada Ousada',
    weights: { melodia: 1.03, letraEnredo: 1.01, pegadaQuadra: 1.05, cantoComunidade: 0.93 },
    quoteTemplate: () => `Bossa diferente na subida do refrão dividiu opiniões, mas deixou o mestre de bateria empolgado.`
  }
};

export const STAGE_DECISIONS: SambaStageDecisionOption[] = [
  // Etapa 1: Inscricoes / Corte inicial
  {
    id: 'jurados_tecnicos',
    stage: 'inscricoes',
    title: 'Mesa de Jurados Técnicos',
    subtitle: 'Carnavalesco e direção musical avaliam fidelidade à sinopse e curva melódica.',
    impactSummary: '+Samba-Enredo · Destaca sambas técnicos e poéticos',
    revenueDelta: 15000,
    moraleDelta: 1,
    quadraHeatDelta: 4,
    rehearsalDelta: 2,
    favoredAttribute: 'letraEnredo',
    bonusModifiers: { sambaEnredo: 0.7, harmonia: 0.2, bateria: 0.1, evolucao: 0.1 }
  },
  {
    id: 'voto_comunidade',
    stage: 'inscricoes',
    title: 'Termômetro Aberto da Comunidade',
    subtitle: 'Os segmentos da escola têm voz ativa na escolha das parcerias que seguem.',
    impactSummary: '+4% Moral · +Canto da Comunidade e Harmonia',
    revenueDelta: 20000,
    moraleDelta: 4,
    quadraHeatDelta: 10,
    rehearsalDelta: 3,
    favoredAttribute: 'cantoComunidade',
    bonusModifiers: { sambaEnredo: 0.3, harmonia: 0.7, bateria: 0.2, evolucao: 0.3 }
  },
  {
    id: 'portas_abertas',
    stage: 'inscricoes',
    title: 'Noite de Quadra Lotada & Bilheteria',
    subtitle: 'Promoção especial com feijoada e shows convidados para encher a quadra e o caixa.',
    impactSummary: '+R$ 45 mil no caixa · Quadra lotada desde a 1ª noite',
    revenueDelta: 45000,
    moraleDelta: 3,
    quadraHeatDelta: 8,
    rehearsalDelta: 1,
    favoredAttribute: 'pegadaQuadra',
    bonusModifiers: { sambaEnredo: 0.2, harmonia: 0.3, bateria: 0.3, evolucao: 0.4 }
  },

  // Etapa 2: Semifinal
  {
    id: 'teste_bateria',
    stage: 'semifinal',
    title: 'Teste de Fogo com a Bateria Oficial',
    subtitle: 'Cada parceria canta acompanhada pelos ritmistas titulares em andamento de avenida.',
    impactSummary: '+Bateria e Evolução · +4% Entrosamento',
    revenueDelta: 28000,
    moraleDelta: 3,
    quadraHeatDelta: 9,
    rehearsalDelta: 4,
    favoredAttribute: 'pegadaQuadra',
    bonusModifiers: { sambaEnredo: 0.4, harmonia: 0.3, bateria: 0.8, evolucao: 0.5 }
  },
  {
    id: 'carro_de_som',
    stage: 'semifinal',
    title: 'Ensaio no Microfone com o Intérprete Oficial',
    subtitle: 'O intérprete oficial testa o tom e o fôlego dos sambas para os 70 minutos de pista.',
    impactSummary: '+Samba-Enredo e Harmonia · +3% Entrosamento',
    revenueDelta: 22000,
    moraleDelta: 2,
    quadraHeatDelta: 6,
    rehearsalDelta: 3,
    favoredAttribute: 'melodia',
    bonusModifiers: { sambaEnredo: 0.8, harmonia: 0.6, bateria: 0.2, evolucao: 0.2 }
  },
  {
    id: 'festa_torcidas',
    stage: 'semifinal',
    title: 'Duelo de Torcidas & Bandeirões',
    subtitle: 'Torcidas liberadas com bandeirões e sinalizadores cênicos para medir o impacto popular.',
    impactSummary: '+5% Moral · +R$ 55 mil em bilheteria e bares',
    revenueDelta: 55000,
    moraleDelta: 5,
    quadraHeatDelta: 12,
    rehearsalDelta: 2,
    favoredAttribute: 'cantoComunidade',
    bonusModifiers: { sambaEnredo: 0.3, harmonia: 0.5, bateria: 0.4, evolucao: 0.6 }
  },

  // Etapa 3: Grande Final
  {
    id: 'consagracao_pura',
    stage: 'final',
    title: 'Consagração do Hino Único',
    subtitle: 'A escola aclama integralmente o samba vencedor, preservando a unidade da obra.',
    impactSummary: 'Máxima coerência poética · Compositores unidos',
    revenueDelta: 75000,
    moraleDelta: 5,
    quadraHeatDelta: 10,
    rehearsalDelta: 5,
    favoredAttribute: 'melodia',
    bonusModifiers: { sambaEnredo: 0.9, harmonia: 0.5, bateria: 0.3, evolucao: 0.3 }
  },
  {
    id: 'juncao_sambas',
    stage: 'final',
    title: 'Junção Histórica dos Finalistas',
    subtitle: 'Une o refrão mais forte de um finalista com a melodia principal do outro — cartada ousada.',
    impactSummary: 'Bônus híbrido forte em Harmonia & Evolução · Debate na imprensa',
    revenueDelta: 85000,
    moraleDelta: 2,
    quadraHeatDelta: 12,
    rehearsalDelta: 4,
    favoredAttribute: 'pegadaQuadra',
    bonusModifiers: { sambaEnredo: 0.6, harmonia: 0.8, bateria: 0.5, evolucao: 0.7 }
  }
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function seededRand(seed: number, step: number): number {
  const x = Math.sin(seed + step * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function getParadeScriptForComposition(school: School): ParadeScript | null {
  try {
    return ParadeScriptService.getOrGenerateParadeScript(school);
  } catch {
    return null;
  }
}

function getDivisionRevenueMultiplier(division: School['division']): number {
  switch (division) {
    case 'especial':
      return 1.35;
    case 'ouro':
      return 0.85;
    case 'prata':
      return 0.45;
    case 'bronze':
      return 0.3;
    default:
      return 0.2;
  }
}

export class SambaDisputeService {
  public static getDecisionsForStage(stage: Exclude<SambaDisputeStage, 'consagrado'>): SambaStageDecisionOption[] {
    return STAGE_DECISIONS.filter((d) => d.stage === stage);
  }

  public static getDecisionById(id: SambaStageDecisionId): SambaStageDecisionOption | undefined {
    return STAGE_DECISIONS.find((d) => d.id === id);
  }

  /**
   * Garante compatibilidade com saves anteriores que só tinham o refrão salvo:
   * gera sob demanda a letra completa em 5 partes sem alterar notas nem estado da disputa.
   */
  public static ensureEntryFullLyrics(entry: SambaEntry, school: School): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    melodicDirection: string;
    enredoConnectionNote: string;
  } {
    if (entry.sections && entry.sections.length > 0 && entry.fullLyrics) {
      return {
        sections: entry.sections,
        fullLyrics: entry.fullLyrics,
        melodicDirection: entry.melodicDirection || '',
        enredoConnectionNote: entry.enredoConnectionNote || ''
      };
    }

    const enredo: Enredo = school.currentEnredo || {
      id: 'fallback_enredo',
      title: school.sambaDispute?.enredoTitle || 'Enredo Oficial da Escola',
      themeType: 'Cultural',
      synopsis: `Narrativa oficial da agremiação para ${school.sambaDispute?.enredoTitle || 'o desfile'}.`,
      qualityBoost: 10,
      cost: 120000
    };
    const script = getParadeScriptForComposition(school);
    const composed = OriginalSambaComposer.composeOriginalCandidate(
      school,
      enredo,
      script,
      Math.max(0, entry.number - 1),
      0
    );

    return {
      sections: composed.sections,
      fullLyrics: composed.fullLyrics,
      melodicDirection: composed.melodicDirection,
      enredoConnectionNote: composed.enredoConnectionNote
    };
  }

  /**
   * Calcula ou retorna a auditoria narrativa atualizada do samba campeão contra tema, sinopse e roteiro.
   */
  public static getChampionNarrativeAudit(
    dispute: SambaEnredoDisputeState,
    school: School
  ): SambaNarrativeAudit | null {
    const enredo = school.currentEnredo;
    if (!enredo) return dispute.championNarrativeAudit || null;
    const script = getParadeScriptForComposition(school);
    const ensured = this.ensureChampionFullLyrics(dispute, school);
    if (ensured.sections.length > 0) {
      return OriginalSambaComposer.auditLyricsAgainstEnredo(ensured.sections, enredo, script);
    }
    if (ensured.fullLyrics) {
      return OriginalSambaComposer.auditLyricsAgainstEnredo(ensured.fullLyrics, enredo, script);
    }
    return dispute.championNarrativeAudit || null;
  }

  /**
   * Hidrata as seções completas do hino oficial consagrado (inclusive em saves antigos).
   */
  public static ensureChampionFullLyrics(
    dispute: SambaEnredoDisputeState,
    school: School
  ): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    melodicDirection: string;
  } {
    if (dispute.championSections && dispute.championSections.length > 0 && dispute.championFullLyrics) {
      return {
        sections: dispute.championSections,
        fullLyrics: dispute.championFullLyrics,
        melodicDirection: dispute.championMelodicDirection || ''
      };
    }

    const winner = dispute.entries.find((e) => e.id === dispute.championId) || dispute.entries[0];
    if (!winner) {
      return { sections: [], fullLyrics: dispute.championRefrain || '', melodicDirection: '' };
    }

    const winnerFull = this.ensureEntryFullLyrics(winner, school);
    if (dispute.isJunctionChampion) {
      const partner = dispute.entries.find((e) => e.isJunction && e.id !== winner.id);
      if (partner) {
        const partnerFull = this.ensureEntryFullLyrics(partner, school);
        const merged = EnredoArtisticInterpreter.mergeJunctionSamba(
          { number: winner.number, composers: winner.composers, sections: winnerFull.sections, melodicDirection: winnerFull.melodicDirection },
          { number: partner.number, composers: partner.composers, sections: partnerFull.sections, melodicDirection: partnerFull.melodicDirection }
        );
        return {
          sections: merged.sections,
          fullLyrics: merged.fullLyrics,
          melodicDirection: merged.melodicDirection
        };
      }
    }

    return {
      sections: winnerFull.sections,
      fullLyrics: winnerFull.fullLyrics,
      melodicDirection: winnerFull.melodicDirection
    };
  }

  /**
   * Inicia uma nova disputa de Samba-Enredo na quadra com 6 parcerias compostas
   * de forma 100% original a partir do tema, sinopse e roteiro do desfile (sem pré-definições).
   */
  public static createDispute(
    school: School,
    seasonYear: number,
    currentMonth: SeasonMonthId,
    variantSeed: number = 0
  ): SambaEnredoDisputeState | null {
    if (!school.currentEnredo) return null;
    const enredo = school.currentEnredo;
    const schoolName = cleanSchoolName(school);
    const seed = hashString(`${school.id}_${seasonYear}_${enredo.id}_${enredo.title}_${variantSeed}`);

    const staffMods = StaffContractEngine.computeStaffContractModifiers(school, seasonYear);
    const baseSkill = Math.round(
      (school.attributes.sambaEnredo * 0.45 +
        school.attributes.harmonia * 0.25 +
        (school.staff.interprete?.rating || 82) * 0.3) *
        0.92 +
        (enredo.qualityBoost || 8) * 0.65 +
        (staffMods.sambaEnredo + staffMods.bateria) * 1.4
    );

    const labMusicalTargetProfile: SambaStyleProfile | null =
      enredo.labDirection?.musicalDirection === 'cadencia_terreiro'
        ? 'raiz'
        : enredo.labDirection?.musicalDirection === 'explosao_arquibancada'
        ? 'explosao'
        : enredo.labDirection?.musicalDirection === 'melodia_lirica'
        ? 'poetico'
        : enredo.labDirection?.musicalDirection === 'bossa_ousadia'
        ? 'vanguarda'
        : null;

    const script = getParadeScriptForComposition(school);
    const usedPairs = new Set<string>();

    const entries: SambaEntry[] = Array.from({ length: 6 }, (_, idx) => {
      // Compõe obra 100% original partindo do tema, sinopse e roteiro (zero alusivo misturado)
      const composed = OriginalSambaComposer.composeOriginalCandidate(
        school,
        enredo,
        script,
        idx,
        variantSeed
      );
      const profile = composed.styleProfile;
      const meta = PROFILE_META[profile];

      const r1 = seededRand(seed, idx * 11 + 1);
      const r2 = seededRand(seed, idx * 11 + 2);
      const r3 = seededRand(seed, idx * 11 + 3);
      const r4 = seededRand(seed, idx * 11 + 4);

      const leadIdx = Math.floor(seededRand(seed, idx * 17 + 5) * COMPOSER_FIRST_NAMES.length);
      const surIdx = Math.floor(seededRand(seed, idx * 17 + 6) * COMPOSER_SURNAMES.length);
      const coLeadIdx = (leadIdx + 7 + idx * 3) % COMPOSER_FIRST_NAMES.length;
      const coSurIdx = (surIdx + 5 + idx * 2) % COMPOSER_SURNAMES.length;
      const partnerCount = 2 + Math.floor(seededRand(seed, idx * 17 + 7) * 4);

      let composerLabel = `${COMPOSER_FIRST_NAMES[leadIdx]} ${COMPOSER_SURNAMES[surIdx]}, ${COMPOSER_FIRST_NAMES[coLeadIdx]} ${COMPOSER_SURNAMES[coSurIdx]} e +${partnerCount}`;
      if (usedPairs.has(composerLabel)) {
        composerLabel = `${COMPOSER_FIRST_NAMES[(leadIdx + 3) % COMPOSER_FIRST_NAMES.length]} ${COMPOSER_SURNAMES[(surIdx + 4) % COMPOSER_SURNAMES.length]} & Parceria`;
      }
      usedPairs.add(composerLabel);

      const isLabAligned = labMusicalTargetProfile === profile;
      const labBonus = isLabAligned ? 3.5 : 0;
      const tierVariance = (seededRand(seed, idx * 23 + 9) - 0.42) * 13;
      const narrativeBonus = (composed.narrativeAudit.overallCoverage - 72) * 0.16;

      const melodia = clamp((baseSkill + tierVariance + labBonus + (r1 - 0.5) * 10) * meta.weights.melodia, 68, 98);
      const letraEnredo = clamp(
        (baseSkill + tierVariance + narrativeBonus + labBonus * 0.6 + (r2 - 0.5) * 8) * meta.weights.letraEnredo,
        68,
        99
      );
      const pegadaQuadra = clamp((baseSkill + tierVariance + labBonus + (r3 - 0.5) * 10) * meta.weights.pegadaQuadra, 68, 98);
      const cantoComunidade = clamp((baseSkill + tierVariance + labBonus * 0.8 + (r4 - 0.5) * 10) * meta.weights.cantoComunidade, 68, 98);

      const overall = Math.round(
        melodia * 0.27 + letraEnredo * 0.29 + pegadaQuadra * 0.22 + cantoComunidade * 0.22
      );
      const quadraHeat = clamp(
        (pegadaQuadra * 0.5 + cantoComunidade * 0.5) - 6 + (isLabAligned ? 4 : 0) + (seededRand(seed, idx * 31) - 0.5) * 10,
        58,
        96
      );

      const connectionNote = isLabAligned
        ? `${composed.enredoConnectionNote} Alinhado também à direção musical do Laboratório de Enredos.`
        : composed.enredoConnectionNote;

      return {
        id: `samba_${seasonYear}_${idx + 1}_${variantSeed}`,
        number: idx + 1,
        title: composed.title,
        composers: composerLabel,
        profile,
        profileLabel: composed.styleLabel,
        narrativeAngle: composed.narrativeAngle,
        referenceMap: composed.referenceMap,
        narrativeAudit: composed.narrativeAudit,
        refrain: composed.refrain,
        sections: composed.sections,
        fullLyrics: composed.fullLyrics,
        melodicDirection: composed.melodicDirection,
        enredoConnectionNote: connectionNote,
        melodia,
        letraEnredo,
        pegadaQuadra,
        cantoComunidade,
        overall,
        quadraHeat,
        torcidaQuote: meta.quoteTemplate(schoolName)
      };
    });

    const initialQuadraLevel = school.quadraLevel || 1;
    const initialAttendance = clamp(62 + initialQuadraLevel * 5 + Math.round((school.fanBaseMorale - 70) * 0.35), 55, 92);
    const initialAtmosphere = clamp(66 + Math.round((school.fanBaseMorale - 70) * 0.4), 58, 92);

    const openingReactions: QuadraReactionItem[] = [
      {
        id: `react_open_1_${Date.now()}`,
        stage: 'inscricoes',
        author: 'Ala dos Compositores',
        segment: 'Compositores',
        sentiment: 'euforia',
        text: `Seis obras originais foram entregues a partir da sinopse e do roteiro de "${enredo.title}". Nenhuma parceria usou fórmula pronta — cada samba propõe um olhar próprio sobre o enredo!`,
        timestamp: 'Entrega dos Sambas Originais'
      },
      {
        id: `react_open_2_${Date.now()}`,
        stage: 'inscricoes',
        author: school.staff.carnavalesco?.name || 'Direção de Carnaval',
        segment: 'Comunidade',
        sentiment: 'elogio',
        text: `Analisamos a cobertura de cada parceria sobre a sinopse e os setores do roteiro. Mesmo após a escolha do campeão, poderemos adaptar versos na oficina pós-escolha se algum setor precisar de reforço.`,
        timestamp: 'Análise do Enredo'
      }
    ];

    return {
      seasonYear,
      enredoId: enredo.id,
      enredoTitle: enredo.title,
      stage: 'inscricoes',
      entries,
      decisionsMade: [],
      quadraAtmosphere: initialAtmosphere,
      attendancePercent: initialAttendance,
      totalBoxOfficeRevenue: 0,
      totalManagementSpent: 0,
      reactions: openingReactions,
      monthlyLogs: [],
      postSelectionRevisions: [],
      startedAtMonth: currentMonth,
      lastHeadline: `${schoolName} recebe 6 sambas originais inspirados na sinopse e no roteiro de "${enredo.title}"`
    };
  }

  /**
   * Recomenda os melhores sambas para avançar/vencer numa etapa.
   */
  public static getRecommendedAdvanceIds(
    dispute: SambaEnredoDisputeState,
    countToKeep: number
  ): string[] {
    const active = dispute.entries.filter((e) => !e.eliminatedInStage);
    return [...active]
      .sort((a, b) => (b.overall * 0.65 + b.quadraHeat * 0.35) - (a.overall * 0.65 + a.quadraHeat * 0.35))
      .slice(0, countToKeep)
      .map((e) => e.id);
  }

  /**
   * Avança da fase de Inscrições (6 -> 4) ou Semifinal (4 -> 2).
   */
  public static resolveEliminationRound(
    school: School,
    dispute: SambaEnredoDisputeState,
    advancingIds: string[],
    decisionId: SambaStageDecisionId
  ): {
    updatedDispute: SambaEnredoDisputeState;
    updatedSchool: School;
    revenueEarned: number;
    moraleDelta: number;
    headline: string;
    summaryBody: string;
  } {
    const stage = dispute.stage as 'inscricoes' | 'semifinal';
    const decision = this.getDecisionById(decisionId) || this.getDecisionsForStage(stage)[0];
    const divMult = getDivisionRevenueMultiplier(school.division);
    const quadraBonus = 1 + ((school.quadraLevel || 1) - 1) * 0.14;
    const revenueEarned = Math.round(decision.revenueDelta * divMult * quadraBonus);
    const schoolName = cleanSchoolName(school);

    const advancingSet = new Set(advancingIds);
    const activeEntries = dispute.entries.filter((e) => !e.eliminatedInStage);
    const cutEntries = activeEntries.filter((e) => !advancingSet.has(e.id));
    const topHeatEntry = [...activeEntries].sort((a, b) => b.quadraHeat - a.quadraHeat)[0];
    const cutCrowdFavorite = topHeatEntry && !advancingSet.has(topHeatEntry.id);

    // Atualiza os sambas (os classificados ganham calor de quadra e leve ajuste conforme a decisao)
    const updatedEntries: SambaEntry[] = dispute.entries.map((entry) => {
      if (entry.eliminatedInStage) return entry;
      if (!advancingSet.has(entry.id)) {
        return { ...entry, eliminatedInStage: stage };
      }

      const favoredBoost = entry[decision.favoredAttribute] >= 86 ? 4 : 2;
      const nextHeat = clamp(entry.quadraHeat + favoredBoost + (stage === 'semifinal' ? 3 : 1), 60, 100);
      return {
        ...entry,
        quadraHeat: nextHeat
      };
    });

    const nextStage: SambaDisputeStage = stage === 'inscricoes' ? 'semifinal' : 'final';
    const moraleDelta = decision.moraleDelta + (cutCrowdFavorite ? -2 : 1);
    const nextAtmosphere = clamp(
      dispute.quadraAtmosphere + decision.quadraHeatDelta + (cutCrowdFavorite ? -4 : 2),
      45,
      100
    );
    const nextAttendance = clamp(
      dispute.attendancePercent + (stage === 'inscricoes' ? 8 : 10),
      60,
      100
    );

    const surviving = updatedEntries.filter((e) => !e.eliminatedInStage);
    const leader = [...surviving].sort((a, b) => b.quadraHeat - a.quadraHeat)[0];

    const stageLabel = stage === 'inscricoes' ? 'Semifinal' : 'Grande Final';
    const newReactions: QuadraReactionItem[] = [
      {
        id: `react_${stage}_1_${Date.now()}`,
        stage: nextStage,
        author: stage === 'inscricoes' ? 'Torcida na Arquibancada' : 'Bateria Oficial',
        segment: stage === 'inscricoes' ? 'Comunidade' : 'Bateria',
        sentiment: cutCrowdFavorite ? 'debate' : 'euforia',
        text: cutCrowdFavorite
          ? `O corte do Samba ${topHeatEntry.number} gerou burburinho na quadra, mas os classificados mostraram força para a ${stageLabel}.`
          : `Quadra em transe! Com "${decision.title}", o Samba ${leader?.number || 1} despontou no gogó da comunidade rumo à ${stageLabel}.`,
        timestamp: `Resultado · ${stage === 'inscricoes' ? 'Corte Inicial' : 'Semifinal'}`
      },
      {
        id: `react_${stage}_2_${Date.now()}`,
        stage: nextStage,
        author: 'Coluna Voz da Passarela',
        segment: 'Imprensa',
        sentiment: 'elogio',
        text: `Casa cheia (${nextAttendance}% de lotação) e R$ ${revenueEarned.toLocaleString('pt-BR')} em bilheteria. ${cutEntries.length} parceria(s) se despediram sob aplausos.`,
        timestamp: 'Cobertura Folia News'
      }
    ];

    const headline =
      stage === 'inscricoes'
        ? `Quadra cheia na ${schoolName}: 4 parcerias avançam à semifinal do samba-enredo`
        : `Clima de decisão! ${schoolName} define os 2 finalistas da disputa de samba-enredo`;

    const summaryBody =
      stage === 'inscricoes'
        ? `A ${schoolName} promoveu uma noite quente de eliminatórias com a estratégia "${decision.title}". Das seis obras inscritas para o enredo "${dispute.enredoTitle}", quatro garantiram vaga na semifinal enquanto ${cutEntries.map((c) => `Samba ${c.number}`).join(' e ')} deixaram a disputa.`
        : `Em noite eletrizante na quadra com ${nextAttendance}% de lotação, a ${schoolName} definiu os dois grandes finalistas para o hino de "${dispute.enredoTitle}". As parcerias ${surviving.map((s) => `Samba ${s.number} (${s.composers.split(',')[0]})`).join(' e ')} agora travam o duelo final pelo microfone oficial.`;

    const updatedDispute: SambaEnredoDisputeState = {
      ...dispute,
      stage: nextStage,
      entries: updatedEntries,
      decisionsMade: [
        ...dispute.decisionsMade,
        { stage, decisionId: decision.id, decisionTitle: decision.title }
      ],
      quadraAtmosphere: nextAtmosphere,
      attendancePercent: nextAttendance,
      totalBoxOfficeRevenue: dispute.totalBoxOfficeRevenue + revenueEarned,
      reactions: [...newReactions, ...dispute.reactions],
      lastHeadline: headline
    };

    const updatedSchool: School = {
      ...school,
      budget: school.budget + revenueEarned,
      fanBaseMorale: clamp(school.fanBaseMorale + moraleDelta, 35, 100),
      rehearsalLevel: clamp((school.rehearsalLevel || 50) + decision.rehearsalDelta, 0, 100),
      sambaDispute: updatedDispute
    };

    return {
      updatedDispute,
      updatedSchool,
      revenueEarned,
      moraleDelta,
      headline,
      summaryBody
    };
  }

  /**
   * Consagra o Samba-Enredo Campeão (ou Junção dos 2 finalistas) na Grande Final.
   */
  public static crownChampion(
    school: School,
    dispute: SambaEnredoDisputeState,
    winnerId: string,
    decisionId: SambaStageDecisionId,
    currentMonth: SeasonMonthId
  ): {
    updatedDispute: SambaEnredoDisputeState;
    updatedSchool: School;
    revenueEarned: number;
    moraleDelta: number;
    headline: string;
    summaryBody: string;
    bonuses: SambaChampionBonuses;
  } {
    const decision = this.getDecisionById(decisionId) || this.getDecisionsForStage('final')[0];
    const finalists = dispute.entries.filter((e) => !e.eliminatedInStage);
    const chosen = finalists.find((e) => e.id === winnerId) || finalists[0];
    const runnerUp = finalists.find((e) => e.id !== chosen.id);
    const isJunction = decision.id === 'juncao_sambas' && Boolean(runnerUp);
    const schoolName = cleanSchoolName(school);

    const divMult = getDivisionRevenueMultiplier(school.division);
    const quadraBonus = 1 + ((school.quadraLevel || 1) - 1) * 0.16;
    const revenueEarned = Math.round(decision.revenueDelta * divMult * quadraBonus);

    // Combina decisoes das 3 etapas para calcular o bonus final de pista (SimulationEngine)
    const allDecisions = [
      ...dispute.decisionsMade.map((d) => this.getDecisionById(d.decisionId)).filter(Boolean),
      decision
    ] as SambaStageDecisionOption[];

    const decMods = allDecisions.reduce(
      (acc, d) => ({
        sambaEnredo: acc.sambaEnredo + d.bonusModifiers.sambaEnredo,
        harmonia: acc.harmonia + d.bonusModifiers.harmonia,
        bateria: acc.bateria + d.bonusModifiers.bateria,
        evolucao: acc.evolucao + d.bonusModifiers.evolucao
      }),
      { sambaEnredo: 0, harmonia: 0, bateria: 0, evolucao: 0 }
    );

    const effectiveMelodia = isJunction && runnerUp
      ? Math.round(Math.max(chosen.melodia, runnerUp.melodia) * 0.6 + ((chosen.melodia + runnerUp.melodia) / 2) * 0.4)
      : chosen.melodia;
    const effectiveLetra = isJunction && runnerUp
      ? Math.round((chosen.letraEnredo + runnerUp.letraEnredo) / 2)
      : chosen.letraEnredo;
    const effectivePegada = isJunction && runnerUp
      ? Math.round(Math.max(chosen.pegadaQuadra, runnerUp.pegadaQuadra) * 0.65 + ((chosen.pegadaQuadra + runnerUp.pegadaQuadra) / 2) * 0.35)
      : chosen.pegadaQuadra;
    const effectiveCanto = isJunction && runnerUp
      ? Math.round(Math.max(chosen.cantoComunidade, runnerUp.cantoComunidade) * 0.6 + ((chosen.cantoComunidade + runnerUp.cantoComunidade) / 2) * 0.4)
      : chosen.cantoComunidade;

    // Modificadores efetivos (somados ao effectiveScore no SimulationEngine: escala ~ +0.5 a +4.8 pts)
    const bonuses: SambaChampionBonuses = {
      sambaEnredo: Math.round((Math.max(0.6, ((effectiveMelodia + effectiveLetra) / 2 - 76) * 0.14) + decMods.sambaEnredo * 0.55) * 10) / 10,
      harmonia: Math.round((Math.max(0.3, (effectiveCanto - 78) * 0.09) + decMods.harmonia * 0.5) * 10) / 10,
      bateria: Math.round((Math.max(0.2, (effectivePegada - 80) * 0.07) + decMods.bateria * 0.5) * 10) / 10,
      evolucao: Math.round((Math.max(0.2, ((effectivePegada + effectiveCanto) / 2 - 79) * 0.07) + decMods.evolucao * 0.5) * 10) / 10
    };

    const updatedEntries: SambaEntry[] = dispute.entries.map((entry) => {
      if (entry.eliminatedInStage) return entry;
      if (isJunction && (entry.id === chosen.id || entry.id === runnerUp?.id)) {
        return { ...entry, isJunction: true, quadraHeat: clamp(entry.quadraHeat + 6, 75, 100) };
      }
      if (entry.id === chosen.id) {
        return { ...entry, quadraHeat: clamp(entry.quadraHeat + 8, 80, 100) };
      }
      return { ...entry, eliminatedInStage: 'final' };
    });

    const championTitleLabel = isJunction && runnerUp
      ? `Junção · Samba ${chosen.number} + Samba ${runnerUp.number}`
      : `Samba ${chosen.number} (${chosen.profileLabel})`;

    const championComposers = isJunction && runnerUp
      ? `${chosen.composers.split(',')[0]} & ${runnerUp.composers.split(',')[0]} (Junção Oficial)`
      : chosen.composers;

    const moraleDelta = decision.moraleDelta + (chosen.quadraHeat >= 85 ? 3 : 1);
    const nextAtmosphere = clamp(dispute.quadraAtmosphere + decision.quadraHeatDelta, 75, 100);
    const nextAttendance = 100;

    // Ganho imediato e permanente nos atributos da temporada (+1 a +2 conforme qualidade do hino)
    const sambaAttrGain = bonuses.sambaEnredo >= 2.8 ? 2 : 1;
    const harmoniaAttrGain = bonuses.harmonia >= 1.5 ? 1 : 0;

    const finalReactions: QuadraReactionItem[] = [
      {
        id: `react_final_1_${Date.now()}`,
        stage: 'consagrado',
        author: 'Quadra em Festa (100% Lotada)',
        segment: 'Comunidade',
        sentiment: 'euforia',
        text: isJunction
          ? `A diretoria surpreendeu a madrugada com a junção dos Sambas ${chosen.number} e ${runnerUp?.number}! A comunidade abraçou o refrão em coro arrepiante.`
          : `Festa até o amanhecer! O Samba ${chosen.number} foi aclamado sob chuva de papel picado e gritos de "É Campeã!" na quadra da ${schoolName}.`,
        timestamp: 'Grande Final · Hino Oficial'
      },
      {
        id: `react_final_2_${Date.now()}`,
        stage: 'consagrado',
        author: school.staff.mestreBateria?.name || 'Mestre de Bateria',
        segment: 'Bateria',
        sentiment: 'elogio',
        text: `Esse samba encaixa perfeitamente no andamento da nossa bateria. Já desenhamos duas paradinhas novas para o refrão principal!`,
        timestamp: 'Análise Técnica'
      },
      {
        id: `react_final_3_${Date.now()}`,
        stage: 'consagrado',
        author: 'Velha Guarda',
        segment: 'Velha Guarda',
        sentiment: isJunction ? 'debate' : 'elogio',
        text: isJunction
          ? `Junção sempre dá conversa nas rodas de samba, mas o resultado ganhou pegada de avenida. Agora é ensaiar forte!`
          : `Hino à altura do nosso pavilhão. Vai emocionar a Marquês de Sapucaí do início ao fim.`,
        timestamp: 'Repercussão na Escola'
      }
    ];

    const headline = isJunction && runnerUp
      ? `Reviravolta na madrugada! ${schoolName} promove junção dos Sambas ${chosen.number} e ${runnerUp.number} para o Carnaval ${dispute.seasonYear}`
      : `Hino consagrado! ${schoolName} elege Samba ${chosen.number} em final apoteótica na quadra`;

    const summaryBody = isJunction && runnerUp
      ? `Em uma decisão histórica na madrugada de quadra lotada, a diretoria da ${schoolName} optou pela junção das obras de ${chosen.composers} e ${runnerUp.composers} para defender "${dispute.enredoTitle}" no Carnaval ${dispute.seasonYear}. A aposta uniu melodia e explosão de refrão, movimentando as redes e a imprensa especializada.`
      : `Sob fogos e quadra completamente tomada pela comunidade, a ${schoolName} consagrou o Samba ${chosen.number}, assinado por ${chosen.composers}, como hino oficial de "${dispute.enredoTitle}" para o Carnaval ${dispute.seasonYear}. A obra no estilo ${chosen.profileLabel} arrancou aplausos da bateria e promete forte impacto nos quesitos Samba-Enredo e Harmonia.`;

    // Consolida a letra completa do campeão (ou junção real entre os dois finalistas)
    const chosenFull = this.ensureEntryFullLyrics(chosen, school);
    let championSections: SambaLyricSection[] = chosenFull.sections;
    let championFullLyrics: string = chosenFull.fullLyrics;
    let championRefrain: string = chosen.refrain;
    let championMelodicDirection: string = chosenFull.melodicDirection;

    if (isJunction && runnerUp) {
      const runnerFull = this.ensureEntryFullLyrics(runnerUp, school);
      const merged = EnredoArtisticInterpreter.mergeJunctionSamba(
        {
          number: chosen.number,
          composers: chosen.composers,
          sections: chosenFull.sections,
          melodicDirection: chosenFull.melodicDirection
        },
        {
          number: runnerUp.number,
          composers: runnerUp.composers,
          sections: runnerFull.sections,
          melodicDirection: runnerFull.melodicDirection
        }
      );
      championSections = merged.sections;
      championFullLyrics = merged.fullLyrics;
      championRefrain = merged.refrain || chosen.refrain;
      championMelodicDirection = merged.melodicDirection;
    }

    const scriptForAudit = getParadeScriptForComposition(school);
    const championNarrativeAudit = school.currentEnredo
      ? OriginalSambaComposer.auditLyricsAgainstEnredo(championSections, school.currentEnredo, scriptForAudit)
      : chosen.narrativeAudit;

    // Bônus adicional no quesito Enredo baseado na fidelidade narrativa da letra à sinopse e roteiro
    const coverageRatio = championNarrativeAudit ? championNarrativeAudit.overallCoverage : 74;
    const enredoNarrativeBonus = round1(
      Math.max(-0.2, Math.min(1.1, (coverageRatio - 66) * 0.03 + (effectiveLetra - 82) * 0.02))
    );
    bonuses.enredo = enredoNarrativeBonus;

    // Atualiza referência do sambódromo oficial na reação da Velha Guarda
    const officialVenue = VenueEconomyService.getVenueProfile(school.division).shortName;
    if (finalReactions[2] && !isJunction) {
      finalReactions[2].text = `Hino à altura do nosso pavilhão. Vai emocionar a ${officialVenue} do início ao fim.`;
    }

    const updatedDispute: SambaEnredoDisputeState = {
      ...dispute,
      stage: 'consagrado',
      entries: updatedEntries,
      decisionsMade: [
        ...dispute.decisionsMade,
        { stage: 'final', decisionId: decision.id, decisionTitle: decision.title }
      ],
      quadraAtmosphere: nextAtmosphere,
      attendancePercent: nextAttendance,
      totalBoxOfficeRevenue: dispute.totalBoxOfficeRevenue + revenueEarned,
      reactions: [...finalReactions, ...dispute.reactions],
      championId: chosen.id,
      championTitleLabel,
      championComposers,
      championRefrain,
      championSections,
      championFullLyrics,
      championMelodicDirection,
      championNarrativeAudit,
      isJunctionChampion: isJunction,
      championBonuses: bonuses,
      monthlyLogs: dispute.monthlyLogs || [],
      postSelectionRevisions: dispute.postSelectionRevisions || [],
      completedAtMonth: currentMonth,
      lastHeadline: headline
    };

    // Invalida o cache do Livro Abre-Alas para que o roteiro oficial reflita imediatamente o samba campeão
    ParadeScriptService.clearCache(school.id);

    const historyRecord = {
      id: `samba_hist_${dispute.seasonYear}_${Date.now()}`,
      seasonYear: dispute.seasonYear,
      enredoTitle: dispute.enredoTitle,
      titleLabel: championTitleLabel,
      composers: championComposers,
      lyrics: championFullLyrics || championRefrain,
      origin: (isJunction
        ? 'juncao'
        : chosen.isPlayerAuthored
        ? 'autoral'
        : 'eliminatorias') as 'autoral' | 'eliminatorias' | 'juncao',
      overallRating: chosen.overall,
      bonuses,
      recordedAt: new Date().toISOString()
    };

    const existingHistory = (school.sambaEnredoHistory || []).filter(
      (h) => h.seasonYear !== dispute.seasonYear
    );

    const updatedSchool: School = {
      ...school,
      budget: school.budget + revenueEarned,
      fanBaseMorale: clamp(school.fanBaseMorale + moraleDelta, 35, 100),
      rehearsalLevel: clamp((school.rehearsalLevel || 50) + decision.rehearsalDelta + 4, 0, 100),
      attributes: {
        ...school.attributes,
        sambaEnredo: clamp(school.attributes.sambaEnredo + sambaAttrGain, 60, 99),
        harmonia: clamp(school.attributes.harmonia + harmoniaAttrGain, 60, 99)
      },
      sambaDispute: updatedDispute,
      sambaEnredoHistory: [historyRecord, ...existingHistory]
    };

    return {
      updatedDispute,
      updatedSchool,
      revenueEarned,
      moraleDelta,
      headline,
      summaryBody,
      bonuses
    };
  }

  /**
   * Gravação oficial da faixa na Cidade do Samba / Estúdio após consagração (ação opcional rápida de polimento).
   */
  public static recordOfficialTrack(school: School): {
    updatedSchool: School;
    cost: number;
    headline: string;
  } | null {
    const dispute = school.sambaDispute;
    if (!dispute || dispute.stage !== 'consagrado' || dispute.studioRecorded) return null;

    const cost = Math.round(35000 * getDivisionRevenueMultiplier(school.division));
    if (school.budget < cost) return null;

    const schoolName = cleanSchoolName(school);
    const currentBonuses = dispute.championBonuses || {
      sambaEnredo: 1.5,
      harmonia: 0.8,
      bateria: 0.5,
      evolucao: 0.5
    };

    const nextBonuses: SambaChampionBonuses = {
      sambaEnredo: Math.round((currentBonuses.sambaEnredo + 0.6) * 10) / 10,
      enredo: round1((currentBonuses.enredo || 0) + 0.2),
      harmonia: Math.round((currentBonuses.harmonia + 0.4) * 10) / 10,
      bateria: Math.round((currentBonuses.bateria + 0.3) * 10) / 10,
      evolucao: currentBonuses.evolucao
    };

    const studioReaction: QuadraReactionItem = {
      id: `react_studio_${Date.now()}`,
      stage: 'consagrado',
      author: 'Faixa Oficial no Álbum da Liga',
      segment: 'Imprensa',
      sentiment: 'euforia',
      text: `A gravação oficial com o carro de som e o coral da comunidade viralizou entre os sambistas — arranjos elogiados pela crítica!`,
      timestamp: 'Lançamento da Faixa'
    };

    const updatedDispute: SambaEnredoDisputeState = {
      ...dispute,
      studioRecorded: true,
      totalManagementSpent: (dispute.totalManagementSpent || 0) + cost,
      championBonuses: nextBonuses,
      reactions: [studioReaction, ...dispute.reactions],
      lastHeadline: `${schoolName} lança gravação oficial do samba-enredo e empolga sambistas nas plataformas`
    };

    const updatedSchool: School = {
      ...school,
      budget: school.budget - cost,
      fanBaseMorale: clamp(school.fanBaseMorale + 3, 35, 100),
      rehearsalLevel: clamp((school.rehearsalLevel || 50) + 4, 0, 100),
      sambaDispute: updatedDispute
    };

    return {
      updatedSchool,
      cost,
      headline: updatedDispute.lastHeadline || ''
    };
  }

  /**
   * Retorna as opções de gestão mensal disponíveis para o mês corrente da temporada,
   * respeitando se o samba ainda está em eliminatórias ou já foi consagrado.
   */
  public static getMonthlyActionsForMonth(
    school: School,
    dispute: SambaEnredoDisputeState,
    currentMonth: SeasonMonthId
  ): SambaMonthlyActionOption[] {
    const mult = getDivisionRevenueMultiplier(school.division);
    const scaleMoney = (base: number) => Math.round(base * mult);
    const venueShort = VenueEconomyService.getVenueProfile(school.division).shortName;
    const isCrowned = dispute.stage === 'consagrado';

    if (!isCrowned) {
      if (currentMonth === 'maio' || currentMonth === 'junho' || currentMonth === 'julho') {
        return [
          {
            id: `oficina_sinopse_${currentMonth}`,
            month: currentMonth,
            phase: 'pre_escolha',
            title: 'Oficina de Sinopse com Compositores',
            subtitle: 'Carnavalesco e enredistas detalham setor por setor para elevar a fidelidade das obras concorrentes.',
            focusLabel: 'Fidelidade ao Enredo',
            financialDelta: -scaleMoney(18000),
            moraleDelta: 2,
            rehearsalDelta: 2,
            entryBoost: { letraEnredo: 3, melodia: 1 },
            bonusDelta: { enredo: 0.2, sambaEnredo: 0.2 },
            impactSummary: '+3 Letra nos concorrentes · +2% Moral · prepara nota de Enredo'
          },
          {
            id: `noite_lancamento_${currentMonth}`,
            month: currentMonth,
            phase: 'pre_escolha',
            title: 'Noite de Lançamento da Sinopse na Quadra',
            subtitle: 'Evento aberto à comunidade com bar, mesas e apresentação das primeiras obras originais.',
            focusLabel: 'Caixa & Quadra',
            financialDelta: scaleMoney(32000),
            moraleDelta: 4,
            rehearsalDelta: 1,
            entryBoost: { pegadaQuadra: 2, cantoComunidade: 2 },
            bonusDelta: { harmonia: 0.1 },
            impactSummary: `+R$ ${scaleMoney(32000).toLocaleString('pt-BR')} caixa · +4% Moral · +2 Quadra`
          }
        ];
      }

      if (currentMonth === 'agosto') {
        return [
          {
            id: 'auditoria_enredistas_agosto',
            month: currentMonth,
            phase: 'pre_escolha',
            title: 'Auditoria Técnica de Letra com Enredistas',
            subtitle: 'Revisão criteriosa de cada samba vivo frente ao roteiro do desfile antes da semifinal.',
            focusLabel: 'Nota Técnica',
            financialDelta: -scaleMoney(22000),
            moraleDelta: 1,
            rehearsalDelta: 2,
            entryBoost: { letraEnredo: 4, melodia: 2 },
            bonusDelta: { sambaEnredo: 0.3, enredo: 0.2 },
            impactSummary: '+4 Letra & +2 Melodia nos sambas vivos · rigor técnico elevado'
          },
          {
            id: 'feijoada_eliminatorias_agosto',
            month: currentMonth,
            phase: 'pre_escolha',
            title: 'Feijoada de Eliminatórias com Quadra Lotada',
            subtitle: 'Ação comercial e comunitária reforça o caixa do barracão e ferve a torcida nas eliminatórias.',
            focusLabel: 'Finanças & Moral',
            financialDelta: scaleMoney(46000),
            moraleDelta: 5,
            rehearsalDelta: 2,
            entryBoost: { cantoComunidade: 3, pegadaQuadra: 2 },
            bonusDelta: { harmonia: 0.2 },
            impactSummary: `+R$ ${scaleMoney(46000).toLocaleString('pt-BR')} caixa · +5% Moral · +3 Canto`
          }
        ];
      }

      // Setembro (ou meses posteriores ainda em disputa)
      return [
        {
          id: `ensaio_finalistas_${currentMonth}`,
          month: currentMonth,
          phase: 'pre_escolha',
          title: 'Ensaio Aberto dos Finalistas com a Bateria',
          subtitle: 'Teste decisivo de andamento e pegada para medir qual samba levanta o chão da escola.',
          focusLabel: 'Bateria & Evolução',
          financialDelta: -scaleMoney(20000),
          moraleDelta: 3,
          rehearsalDelta: 4,
          entryBoost: { pegadaQuadra: 4, cantoComunidade: 2 },
          bonusDelta: { bateria: 0.3, evolucao: 0.2 },
          impactSummary: '+4 Pegada nos finalistas · +4% Entrosamento · +3% Moral'
        },
        {
          id: `camarotes_final_${currentMonth}`,
          month: currentMonth,
          phase: 'pre_escolha',
          title: 'Venda Especial de Camarotes da Final',
          subtitle: 'Operação comercial forte na quadra para capitalizar o barracão na semana da consagração.',
          focusLabel: 'Receita de Quadra',
          financialDelta: scaleMoney(58000),
          moraleDelta: 3,
          rehearsalDelta: 1,
          entryBoost: { cantoComunidade: 2 },
          bonusDelta: {},
          impactSummary: `+R$ ${scaleMoney(58000).toLocaleString('pt-BR')} no caixa · +3% Moral`
        }
      ];
    }

    // FASE PÓS-ESCOLHA (acompanhamento mensal após consagração do samba)
    if (currentMonth === 'setembro' || currentMonth === 'outubro') {
      return [
        {
          id: `arranjo_enredo_${currentMonth}`,
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Arranjo Oficial & Leitura Dramática com Intérprete',
          subtitle: 'Carro de som e carnavalesco ajustam nuances de interpretação para destacar cada ponto da sinopse.',
          focusLabel: 'Samba-Enredo & Enredo',
          financialDelta: -scaleMoney(26000),
          moraleDelta: 3,
          rehearsalDelta: 4,
          bonusDelta: { sambaEnredo: 0.4, enredo: 0.3 },
          impactSummary: '+0.4 Samba-Enredo · +0.3 Enredo · +3% Moral · +4% Entrosamento'
        },
        {
          id: `festa_hino_${currentMonth}`,
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Show de Apresentação do Hino na Quadra',
          subtitle: 'Primeira grande noite de canto coletivo do samba campeão com renda de ingressos e bar.',
          focusLabel: 'Caixa & Comunidade',
          financialDelta: scaleMoney(48000),
          moraleDelta: 5,
          rehearsalDelta: 3,
          bonusDelta: { harmonia: 0.2 },
          impactSummary: `+R$ ${scaleMoney(48000).toLocaleString('pt-BR')} caixa · +5% Moral · +0.2 Harmonia`
        }
      ];
    }

    if (currentMonth === 'novembro') {
      return [
        {
          id: 'laboratorio_diccao_novembro',
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Laboratório de Dicção e Canto das Alas',
          subtitle: 'Ensaio segmentado ala por ala garantindo que toda a comunidade cante a letra completa sem embolar.',
          focusLabel: 'Harmonia & Enredo',
          financialDelta: -scaleMoney(22000),
          moraleDelta: 3,
          rehearsalDelta: 5,
          bonusDelta: { harmonia: 0.4, enredo: 0.2, sambaEnredo: 0.2 },
          impactSummary: '+0.4 Harmonia · +0.2 Enredo · +0.2 Samba-Enredo · +5% Entrosamento'
        },
        {
          id: 'ensaio_comercial_novembro',
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Ensaio Comercial & Noite das Coirmãs',
          subtitle: 'Quadra cheia com visita de escolas convidadas gera caixa vital e aquece o moral do bairro.',
          focusLabel: 'Receita & Moral',
          financialDelta: scaleMoney(52000),
          moraleDelta: 5,
          rehearsalDelta: 2,
          bonusDelta: { evolucao: 0.2 },
          impactSummary: `+R$ ${scaleMoney(52000).toLocaleString('pt-BR')} caixa · +5% Moral · +0.2 Evolução`
        }
      ];
    }

    if (currentMonth === 'dezembro') {
      return [
        {
          id: 'bossas_rua_dezembro',
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Afinação de Bossas e Andamento na Rua',
          subtitle: 'Mestre de bateria e direção de harmonia cravam paradinhas e retomadas sem perder o canto.',
          focusLabel: 'Bateria & Evolução',
          financialDelta: -scaleMoney(25000),
          moraleDelta: 4,
          rehearsalDelta: 6,
          bonusDelta: { bateria: 0.4, evolucao: 0.3, harmonia: 0.2 },
          impactSummary: '+0.4 Bateria · +0.3 Evolução · +0.2 Harmonia · +6% Entrosamento'
        },
        {
          id: 'mutirao_canto_dezembro',
          month: currentMonth,
          phase: 'pos_escolha',
          title: 'Mutirão de Canto & Roda Comunitária no Bairro',
          subtitle: 'Mobilização popular com a Velha Guarda e alas de comunidade para incendiar o sentimento de pertencimento.',
          focusLabel: 'Moral & Harmonia',
          financialDelta: scaleMoney(18000),
          moraleDelta: 7,
          rehearsalDelta: 4,
          bonusDelta: { harmonia: 0.3, sambaEnredo: 0.1 },
          impactSummary: `+R$ ${scaleMoney(18000).toLocaleString('pt-BR')} · +7% Moral · +0.3 Harmonia`
        }
      ];
    }

    // Janeiro / Fevereiro (Reta final)
    return [
      {
        id: `simulacao_passarela_${currentMonth}`,
        month: currentMonth,
        phase: 'pos_escolha',
        title: `Simulação Cronometrada de Canto (${venueShort})`,
        subtitle: `Passagem integral em andamento oficial validando dicção, fôlego do carro de som e evolução rumo à ${venueShort}.`,
        focusLabel: 'Notas Oficiais',
        financialDelta: -scaleMoney(30000),
        moraleDelta: 4,
        rehearsalDelta: 7,
        bonusDelta: { sambaEnredo: 0.3, harmonia: 0.3, evolucao: 0.3, enredo: 0.2 },
        impactSummary: '+0.3 Samba/Harmonia/Evolução · +0.2 Enredo · +7% Entrosamento'
      },
      {
        id: `ensaio_gala_${currentMonth}`,
        month: currentMonth,
        phase: 'pos_escolha',
        title: 'Ensaio de Gala & Camisa Oficial do Enredo',
        subtitle: 'Última grande arrecadação na quadra antes do desfile, fechando contas e elevando a confiança da escola.',
        focusLabel: 'Caixa & Moral',
        financialDelta: scaleMoney(62000),
        moraleDelta: 6,
        rehearsalDelta: 3,
        bonusDelta: { harmonia: 0.2, evolucao: 0.2 },
        impactSummary: `+R$ ${scaleMoney(62000).toLocaleString('pt-BR')} caixa · +6% Moral · +0.2 Harmonia/Evolução`
      }
    ];
  }

  /**
   * Executa uma ação da gestão mensal do samba-enredo, registrando impacto real em
   * finanças, moral da quadra, entrosamento e notas oficiais.
   */
  public static executeMonthlyAction(
    school: School,
    dispute: SambaEnredoDisputeState,
    actionId: string,
    currentMonth: SeasonMonthId
  ): {
    updatedSchool: School;
    logEntry: SambaMonthlyLogEntry;
    headline: string;
    summaryBody: string;
  } | { error: string } {
    const existingLogs = dispute.monthlyLogs || [];
    if (existingLogs.some((l) => l.month === currentMonth)) {
      return { error: 'A ação de gestão do samba-enredo deste mês já foi concluída.' };
    }

    const options = this.getMonthlyActionsForMonth(school, dispute, currentMonth);
    const action = options.find((o) => o.id === actionId);
    if (!action) {
      return { error: 'Ação mensal não disponível para o estado atual.' };
    }

    if (action.financialDelta < 0 && school.budget < Math.abs(action.financialDelta)) {
      return {
        error: `Caixa insuficiente para "${action.title}" (necessário R$ ${Math.abs(action.financialDelta).toLocaleString('pt-BR')}).`
      };
    }

    const schoolName = cleanSchoolName(school);

    // Atualiza sambas vivos (pré-escolha) se houver boost
    const updatedEntries = action.entryBoost
      ? dispute.entries.map((e) => {
          if (e.eliminatedInStage) return e;
          const nextMel = clamp(e.melodia + (action.entryBoost?.melodia || 0), 68, 99);
          const nextLet = clamp(e.letraEnredo + (action.entryBoost?.letraEnredo || 0), 68, 99);
          const nextPeg = clamp(e.pegadaQuadra + (action.entryBoost?.pegadaQuadra || 0), 68, 99);
          const nextCan = clamp(e.cantoComunidade + (action.entryBoost?.cantoComunidade || 0), 68, 99);
          const nextOverall = Math.round(nextMel * 0.27 + nextLet * 0.29 + nextPeg * 0.22 + nextCan * 0.22);
          return {
            ...e,
            melodia: nextMel,
            letraEnredo: nextLet,
            pegadaQuadra: nextPeg,
            cantoComunidade: nextCan,
            overall: nextOverall,
            quadraHeat: clamp(e.quadraHeat + (action.entryBoost?.cantoComunidade || 0), 58, 100)
          };
        })
      : dispute.entries;

    // Atualiza championBonuses se já estiver consagrado
    let nextBonuses = dispute.championBonuses;
    if (dispute.stage === 'consagrado' && dispute.championBonuses) {
      nextBonuses = {
        sambaEnredo: round1(dispute.championBonuses.sambaEnredo + (action.bonusDelta.sambaEnredo || 0)),
        enredo: round1((dispute.championBonuses.enredo || 0) + (action.bonusDelta.enredo || 0)),
        harmonia: round1(dispute.championBonuses.harmonia + (action.bonusDelta.harmonia || 0)),
        bateria: round1(dispute.championBonuses.bateria + (action.bonusDelta.bateria || 0)),
        evolucao: round1(dispute.championBonuses.evolucao + (action.bonusDelta.evolucao || 0))
      };
    }

    const logEntry: SambaMonthlyLogEntry = {
      id: `samba_month_${currentMonth}_${Date.now()}`,
      month: currentMonth,
      actionId: action.id,
      title: action.title,
      summary: action.impactSummary,
      financialDelta: action.financialDelta,
      moraleDelta: action.moraleDelta,
      rehearsalDelta: action.rehearsalDelta,
      bonusDelta: action.bonusDelta,
      completedAt: new Date().toISOString()
    };

    const reaction: QuadraReactionItem = {
      id: `react_month_${Date.now()}`,
      stage: dispute.stage,
      author: 'Gestão Mensal do Samba',
      segment: action.financialDelta > 0 ? 'Comunidade' : 'Compositores',
      sentiment: 'elogio',
      text: `${action.title} concluída em ${currentMonth.toUpperCase()}: ${action.impactSummary}.`,
      timestamp: `Acompanhamento · ${currentMonth.toUpperCase()}`
    };

    const headline = `${schoolName} executa "${action.title}" no acompanhamento mensal do samba-enredo`;
    const summaryBody = `Mantendo acompanhamento mês a mês na temporada ${dispute.seasonYear}, a ${schoolName} realizou "${action.title}" para fortalecer "${dispute.enredoTitle}" (${action.impactSummary}).`;

    const updatedDispute: SambaEnredoDisputeState = {
      ...dispute,
      entries: updatedEntries,
      championBonuses: nextBonuses,
      totalBoxOfficeRevenue:
        dispute.totalBoxOfficeRevenue + (action.financialDelta > 0 ? action.financialDelta : 0),
      totalManagementSpent:
        (dispute.totalManagementSpent || 0) + (action.financialDelta < 0 ? Math.abs(action.financialDelta) : 0),
      quadraAtmosphere: clamp(dispute.quadraAtmosphere + Math.max(1, Math.round(action.moraleDelta * 0.8)), 45, 100),
      monthlyLogs: [logEntry, ...existingLogs],
      reactions: [reaction, ...dispute.reactions],
      lastHeadline: headline
    };

    const updatedSchool: School = {
      ...school,
      budget: school.budget + action.financialDelta,
      fanBaseMorale: clamp(school.fanBaseMorale + action.moraleDelta, 35, 100),
      rehearsalLevel: clamp((school.rehearsalLevel || 50) + action.rehearsalDelta, 0, 100),
      sambaDispute: updatedDispute
    };

    return {
      updatedSchool,
      logEntry,
      headline,
      summaryBody
    };
  }

  /**
   * Adaptação Pós-Escolha: permite modificar livremente as estrofes do samba já consagrado
   * para adequar melhor a narrativa ao enredo, sinopse e roteiro, recalculando auditoria,
   * finanças, moral da quadra, entrosamento, notas oficiais e Livro Abre-Alas.
   */
  public static adaptChampionSamba(params: {
    school: School;
    dispute: SambaEnredoDisputeState;
    editedSections: SambaLyricSection[];
    approach: SambaPostSelectionApproach;
    reason: string;
    currentMonth: SeasonMonthId;
  }): {
    updatedSchool: School;
    revision: SambaPostSelectionRevision;
    newAudit: SambaNarrativeAudit;
    headline: string;
    summaryBody: string;
  } | { error: string } {
    const { school, dispute, editedSections, approach, reason, currentMonth } = params;
    if (dispute.stage !== 'consagrado') {
      return { error: 'A adaptação pós-escolha só fica disponível após a consagração do samba-enredo.' };
    }
    if (!school.currentEnredo) {
      return { error: 'A escola precisa ter um enredo ativo para auditar e adaptar o samba.' };
    }

    const cleanedSections: SambaLyricSection[] = editedSections
      .filter((s) => s.kind !== 'abertura')
      .map((s) => ({
        ...s,
        lines: s.lines.map((l) => l.trim()).filter(Boolean)
      }))
      .filter((s) => s.lines.length > 0);

    const totalLines = cleanedSections.reduce((acc, s) => acc + s.lines.length, 0);
    if (totalLines < 8) {
      return { error: 'O samba adaptado precisa manter pelo menos 8 versos estruturados narrando o enredo.' };
    }

    const mult = getDivisionRevenueMultiplier(school.division);
    const approachConfig: Record<
      SambaPostSelectionApproach,
      { label: string; baseCost: number; moraleBase: number; rehearsalBase: number }
    > = {
      cirurgico_carnavalesco: {
        label: 'Ajuste Cirúrgico com Carnavalesco',
        baseCost: 14000,
        moraleBase: 1,
        rehearsalBase: 0
      },
      reescrita_compositores: {
        label: 'Reescrita Poética em Estúdio com Compositores',
        baseCost: 28000,
        moraleBase: 0,
        rehearsalBase: -2
      },
      lapidacao_comunidade: {
        label: 'Oficina de Lapidação com a Comunidade',
        baseCost: 18000,
        moraleBase: 4,
        rehearsalBase: 2
      }
    };

    const cfg = approachConfig[approach];
    const financialCost = Math.round(cfg.baseCost * mult);
    if (school.budget < financialCost) {
      return {
        error: `Caixa insuficiente para "${cfg.label}" (custo de R$ ${financialCost.toLocaleString('pt-BR')}).`
      };
    }

    const script = getParadeScriptForComposition(school);
    const prevEnsured = this.ensureChampionFullLyrics(dispute, school);
    const prevAudit =
      dispute.championNarrativeAudit ||
      OriginalSambaComposer.auditLyricsAgainstEnredo(
        prevEnsured.sections.length > 0 ? prevEnsured.sections : prevEnsured.fullLyrics,
        school.currentEnredo,
        script
      );

    const newAudit = OriginalSambaComposer.auditLyricsAgainstEnredo(
      cleanedSections,
      school.currentEnredo,
      script
    );

    // Detecta quais seções mudaram
    const changedSections: string[] = [];
    for (const sec of cleanedSections) {
      const prevSec = prevEnsured.sections.find((p) => p.kind === sec.kind);
      const prevJoined = (prevSec?.lines || []).join('\n').trim();
      const nextJoined = sec.lines.join('\n').trim();
      if (prevJoined !== nextJoined) {
        changedSections.push(sec.label);
      }
    }

    if (changedSections.length === 0) {
      return { error: 'Faça pelo menos uma alteração na letra antes de confirmar a adaptação pós-escolha.' };
    }

    const coverageDelta = newAudit.overallCoverage - prevAudit.overallCoverage;
    const refrainChanged = changedSections.some((lbl) => lbl.toLowerCase().includes('refrão principal'));

    // Calcula impacto real nas notas oficiais (limitando excessos por múltiplas revisões)
    const priorRevisionCount = (dispute.postSelectionRevisions || []).length;
    const diminishingFactor = priorRevisionCount === 0 ? 1 : priorRevisionCount === 1 ? 0.65 : 0.35;

    let enredoDelta = round1(
      (coverageDelta > 0
        ? Math.min(0.6, coverageDelta * 0.025 + 0.1)
        : coverageDelta < -5
        ? -0.2
        : 0.1) * diminishingFactor
    );
    let sambaDelta = round1(
      (approach === 'reescrita_compositores'
        ? coverageDelta >= 0
          ? 0.45
          : 0.1
        : approach === 'cirurgico_carnavalesco'
        ? coverageDelta >= 0
          ? 0.3
          : 0.05
        : coverageDelta >= 0
        ? 0.25
        : 0.05) * diminishingFactor
    );
    let harmoniaDelta = round1(
      approach === 'lapidacao_comunidade'
        ? 0.35 * diminishingFactor
        : refrainChanged && (currentMonth === 'janeiro' || currentMonth === 'fevereiro')
        ? -0.2
        : 0.1 * diminishingFactor
    );
    let evolucaoDelta = round1(
      approach === 'lapidacao_comunidade' ? 0.2 * diminishingFactor : 0
    );
    let bateriaDelta = round1(
      approach === 'reescrita_compositores' ? 0.15 * diminishingFactor : 0
    );

    // Garante que uma adaptação que de fato aumenta cobertura traga recompensa visível
    if (coverageDelta >= 4 && enredoDelta < 0.2) enredoDelta = 0.2;
    if (coverageDelta >= 6 && sambaDelta < 0.2) sambaDelta = 0.2;

    const currentBonuses = dispute.championBonuses || {
      sambaEnredo: 1.4,
      enredo: 0.2,
      harmonia: 0.7,
      bateria: 0.5,
      evolucao: 0.4
    };

    const nextBonuses: SambaChampionBonuses = {
      sambaEnredo: round1(Math.min(5.2, Math.max(-0.5, currentBonuses.sambaEnredo + sambaDelta))),
      enredo: round1(Math.min(1.8, Math.max(-0.5, (currentBonuses.enredo || 0) + enredoDelta))),
      harmonia: round1(Math.min(3.5, Math.max(-0.5, currentBonuses.harmonia + harmoniaDelta))),
      bateria: round1(Math.min(3.0, Math.max(-0.5, currentBonuses.bateria + bateriaDelta))),
      evolucao: round1(Math.min(3.0, Math.max(-0.5, currentBonuses.evolucao + evolucaoDelta)))
    };

    // Impacto em moral da quadra e entrosamento (mudar refrão muito perto do desfile cobra adaptação)
    const lateChangePenalty = refrainChanged && (currentMonth === 'janeiro' || currentMonth === 'fevereiro') ? -3 : 0;
    const moraleDelta = cfg.moraleBase + (coverageDelta >= 5 ? 2 : 0) + lateChangePenalty;
    const rehearsalDelta = cfg.rehearsalBase + (changedSections.length >= 3 ? -2 : 0) + lateChangePenalty;

    const stampedSections: SambaLyricSection[] = cleanedSections.map((sec) =>
      changedSections.includes(sec.label)
        ? { ...sec, sourceLabel: sec.sourceLabel ? `${sec.sourceLabel} · Adaptado` : 'Adaptação Pós-Escolha' }
        : sec
    );

    const nextFullLyrics = OriginalSambaComposer.formatSectionsToFullLyrics(stampedSections);
    const mainRefrainSec = stampedSections.find((s) => s.kind === 'refrao_principal') || stampedSections[stampedSections.length - 1];
    const nextRefrain = mainRefrainSec ? `"${mainRefrainSec.lines.join(' / ')}"` : dispute.championRefrain || '';

    const revision: SambaPostSelectionRevision = {
      id: `samba_rev_${Date.now()}`,
      month: currentMonth,
      approach,
      approachLabel: cfg.label,
      reason: reason.trim() || 'Adaptação de versos para narrar integralmente o enredo, a sinopse e o roteiro.',
      coverageBefore: prevAudit.overallCoverage,
      coverageAfter: newAudit.overallCoverage,
      financialCost,
      moraleDelta,
      rehearsalDelta,
      bonusDelta: {
        sambaEnredo: sambaDelta,
        enredo: enredoDelta,
        harmonia: harmoniaDelta,
        bateria: bateriaDelta,
        evolucao: evolucaoDelta
      },
      changedSections,
      createdAt: new Date().toISOString()
    };

    const schoolName = cleanSchoolName(school);
    const headline = `${schoolName} realiza adaptação pós-escolha no samba-enredo para reforçar narrativa de "${dispute.enredoTitle}"`;
    const summaryBody = `Por meio de "${cfg.label}", a ${schoolName} ajustou ${changedSections.join(', ')} no samba oficial de "${dispute.enredoTitle}" (${currentMonth.toUpperCase()}). A aderência ao tema, sinopse e roteiro passou de ${prevAudit.overallCoverage}% para ${newAudit.overallCoverage}%, com atualização imediata do Livro Abre-Alas.`;

    const revisionReaction: QuadraReactionItem = {
      id: `react_rev_${Date.now()}`,
      stage: 'consagrado',
      author: school.staff.carnavalesco?.name || 'Direção de Carnaval',
      segment: 'Compositores',
      sentiment: coverageDelta >= 0 ? 'elogio' : 'debate',
      text: `${cfg.label}: ajustamos ${changedSections.join(', ')}. Cobertura narrativa de ${prevAudit.overallCoverage}% → ${newAudit.overallCoverage}%.`,
      timestamp: `Adaptação · ${currentMonth.toUpperCase()}`
    };

    const updatedDispute: SambaEnredoDisputeState = {
      ...dispute,
      championSections: stampedSections,
      championFullLyrics: nextFullLyrics,
      championRefrain: nextRefrain,
      championNarrativeAudit: newAudit,
      championBonuses: nextBonuses,
      totalManagementSpent: (dispute.totalManagementSpent || 0) + financialCost,
      postSelectionRevisions: [revision, ...(dispute.postSelectionRevisions || [])],
      reactions: [revisionReaction, ...dispute.reactions],
      lastHeadline: headline
    };

    // Sincroniza histórico da escola e invalida cache do Livro Abre-Alas
    const updatedHistory = (school.sambaEnredoHistory || []).map((rec) =>
      rec.seasonYear === dispute.seasonYear
        ? { ...rec, lyrics: nextFullLyrics, bonuses: nextBonuses }
        : rec
    );

    ParadeScriptService.clearCache(school.id);

    const updatedSchool: School = {
      ...school,
      budget: school.budget - financialCost,
      fanBaseMorale: clamp(school.fanBaseMorale + moraleDelta, 35, 100),
      rehearsalLevel: clamp((school.rehearsalLevel || 50) + rehearsalDelta, 0, 100),
      sambaDispute: updatedDispute,
      sambaEnredoHistory: updatedHistory
    };

    return {
      updatedSchool,
      revision,
      newAudit,
      headline,
      summaryBody
    };
  }
}
