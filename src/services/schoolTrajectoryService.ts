/**
 * SERVIÇO DE EVOLUÇÃO HISTÓRICA DE CLASSIFICAÇÕES POR ESCOLA
 *
 * Constrói a série cronológica completa de colocações de qualquer agremiação
 * separada por divisão (Grupo Especial, Série Ouro, Série Prata, Série Bronze,
 * Grupo de Avaliação e Grupo E), identificando acessos (subidas de grupo) e
 * rebaixamentos tanto nos arquivos históricos oficiais quanto nas temporadas
 * jogadas no modo carreira (2027+).
 */

import type { DivisionId, School, YearHistory } from '../types/carnaval';
import {
  INITIAL_SCHOOLS,
  OFFICIAL_HISTORICAL_ESPECIAL_RELEGATIONS_BY_SCHOOL
} from '../data/carnavalData';
import { OFFICIAL_LIESA_HISTORICAL_STANDINGS } from './liesaRankingService';
import { OFFICIAL_OURO_HISTORICAL_STANDINGS } from '../data/ouroHistoricalData';
import { OFFICIAL_PRATA_HISTORICAL_STANDINGS } from '../data/prataHistoricalData';
import { OFFICIAL_BRONZE_HISTORICAL_STANDINGS } from '../data/bronzeHistoricalData';
import { OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS } from '../data/avaliacaoHistoricalData';
import { OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS } from '../data/grupoEHistoricalData';
import { getHistoricalEnredo } from '../data/historicalEnredosData';
import { resolveSchoolId, ParticipationsDivisionId } from './historicalParticipationsService';

export type TrajectoryDivisionId = ParticipationsDivisionId;
export type TrajectoryMovement = 'promoted' | 'relegated' | 'stayed';

export interface DivisionMeta {
  id: TrajectoryDivisionId;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
  shortLabel: string;
  accentColor: string;
  bandFill: string;
  textClass: string;
}

export const DIVISION_META_BY_ID: Record<TrajectoryDivisionId, DivisionMeta> = {
  especial: {
    id: 'especial',
    tier: 1,
    label: 'Grupo Especial',
    shortLabel: 'Especial',
    accentColor: '#f59e0b',
    bandFill: 'rgba(245, 158, 11, 0.08)',
    textClass: 'text-amber-400'
  },
  ouro: {
    id: 'ouro',
    tier: 2,
    label: 'Série Ouro',
    shortLabel: 'Ouro',
    accentColor: '#3b82f6',
    bandFill: 'rgba(59, 130, 246, 0.08)',
    textClass: 'text-blue-400'
  },
  prata: {
    id: 'prata',
    tier: 3,
    label: 'Série Prata',
    shortLabel: 'Prata',
    accentColor: '#94a3b8',
    bandFill: 'rgba(148, 163, 184, 0.07)',
    textClass: 'text-slate-300'
  },
  bronze: {
    id: 'bronze',
    tier: 4,
    label: 'Série Bronze',
    shortLabel: 'Bronze',
    accentColor: '#d97706',
    bandFill: 'rgba(180, 83, 9, 0.08)',
    textClass: 'text-amber-500'
  },
  avaliacao: {
    id: 'avaliacao',
    tier: 5,
    label: 'Grupo de Avaliação',
    shortLabel: 'Avaliação',
    accentColor: '#a855f7',
    bandFill: 'rgba(168, 85, 247, 0.08)',
    textClass: 'text-purple-400'
  },
  grupo_e: {
    id: 'grupo_e',
    tier: 6,
    label: 'Grupo E (6ª Divisão)',
    shortLabel: 'Grupo E',
    accentColor: '#10b981',
    bandFill: 'rgba(16, 185, 129, 0.07)',
    textClass: 'text-emerald-400'
  }
};

export const ORDERED_TRAJECTORY_DIVISIONS: TrajectoryDivisionId[] = [
  'especial',
  'ouro',
  'prata',
  'bronze',
  'avaliacao',
  'grupo_e'
];

export interface SchoolTrajectoryPoint {
  year: number;
  division: TrajectoryDivisionId;
  divisionTier: 1 | 2 | 3 | 4 | 5 | 6;
  divisionLabel: string;
  divisionShortLabel: string;
  rank: number; // 0 = sem classificação / hors-concours
  totalInDivision: number;
  enredo?: string;
  totalScore?: number;
  statusDescription?: string;
  isChampion: boolean;
  isVice: boolean;
  isHorsConcours: boolean;
  movement: TrajectoryMovement;
  movementTargetLabel?: string;
}

export interface SchoolTrajectorySummary {
  points: SchoolTrajectoryPoint[];
  divisionsPresent: TrajectoryDivisionId[];
  promotionsCount: number;
  relegationsCount: number;
  titlesCount: number;
  bestDivision: TrajectoryDivisionId | null;
  bestRankInBestDivision: number | null;
  firstYear: number | null;
  lastYear: number | null;
}

interface RawYearParticipation {
  year: number;
  division: TrajectoryDivisionId;
  rank: number;
  totalInDivision: number;
  enredo?: string;
  totalScore?: number;
  statusDescription?: string;
  explicitPromoted: boolean;
  explicitRelegated: boolean;
  isHorsConcours: boolean;
}

function getTierNumber(div: TrajectoryDivisionId): 1 | 2 | 3 | 4 | 5 | 6 {
  return DIVISION_META_BY_ID[div].tier;
}

function getDivisionByTier(tier: number): TrajectoryDivisionId | undefined {
  return ORDERED_TRAJECTORY_DIVISIONS.find((d) => DIVISION_META_BY_ID[d].tier === tier);
}

function detectPromotionFromText(text?: string): boolean {
  if (!text) return false;
  const normalized = text.toLowerCase();
  if (normalized.includes('não subiu') || normalized.includes('nao subiu')) return false;
  return (
    normalized.includes('subiu') ||
    normalized.includes('promovid') ||
    normalized.includes('acesso ao') ||
    normalized.includes('acesso à') ||
    normalized.includes('acesso para') ||
    normalized.includes('ascendeu')
  );
}

function detectRelegationFromText(text?: string): boolean {
  if (!text) return false;
  const normalized = text.toLowerCase();
  if (normalized.includes('sem rebaixamento') || normalized.includes('não houve rebaixamento')) return false;
  return (
    normalized.includes('rebaixad') ||
    normalized.includes('desceu') ||
    normalized.includes('descenso') ||
    normalized.includes('suspens') ||
    normalized.includes('afastad') ||
    normalized.includes('desclassificad')
  );
}

function nameMatchesList(
  schoolId: string,
  schoolName: string,
  list: string[] | undefined,
  schoolsMap: Map<string, School>
): boolean {
  if (!list || list.length === 0) return false;
  const normName = schoolName.toLowerCase().trim();
  return list.some((entry) => {
    if (!entry) return false;
    const entryClean = entry.toLowerCase().trim();
    if (entryClean === schoolId || entryClean === normName) return true;
    return resolveSchoolId(entry, entry, schoolsMap) === schoolId;
  });
}

/**
 * Constrói a trajetória cronológica completa de classificações da escola,
 * consolidando todos os anos oficiais (1932–2026) e anos simulados no save (2027+).
 */
export function buildSchoolTrajectorySeries(
  school: School,
  allSchools: School[] = INITIAL_SCHOOLS,
  inGameHistory: YearHistory[] = []
): SchoolTrajectorySummary {
  const effectiveSchools = allSchools && allSchools.length > 0 ? allSchools : INITIAL_SCHOOLS;
  const schoolsMap = new Map<string, School>();
  effectiveSchools.forEach((s) => schoolsMap.set(s.id, s));

  const targetId = resolveSchoolId(school.id, school.name, schoolsMap);
  const targetName = school.name || school.shortName || school.id;
  const especialRelegationYears = new Set<number>(
    OFFICIAL_HISTORICAL_ESPECIAL_RELEGATIONS_BY_SCHOOL[targetId] ||
      OFFICIAL_HISTORICAL_ESPECIAL_RELEGATIONS_BY_SCHOOL[school.id] ||
      []
  );

  // Mapa por ano (priorizando a divisão mais alta caso haja registro duplicado no mesmo ano,
  // e mantendo o melhor rank em anos com dois desfiles como 1984 Domingo/Supercampeonato).
  const byYear = new Map<number, RawYearParticipation>();

  const upsertParticipation = (candidate: RawYearParticipation) => {
    const existing = byYear.get(candidate.year);
    if (!existing) {
      byYear.set(candidate.year, candidate);
      return;
    }

    const existingTier = getTierNumber(existing.division);
    const candidateTier = getTierNumber(candidate.division);

    // Se for na mesma divisão (ex: 1984 Domingo + Supercampeonato ou duas noites),
    // preserva o melhor resultado competitivo e une as flags de movimento.
    if (existingTier === candidateTier) {
      const pickCandidateRank =
        candidate.rank > 0 && (existing.rank <= 0 || candidate.rank < existing.rank);
      byYear.set(candidate.year, {
        ...existing,
        rank: pickCandidateRank ? candidate.rank : existing.rank,
        totalInDivision: Math.max(existing.totalInDivision, candidate.totalInDivision),
        enredo: existing.enredo || candidate.enredo,
        totalScore: candidate.totalScore ?? existing.totalScore,
        statusDescription:
          (pickCandidateRank ? candidate.statusDescription : existing.statusDescription) ||
          candidate.statusDescription ||
          existing.statusDescription,
        explicitPromoted: existing.explicitPromoted || candidate.explicitPromoted,
        explicitRelegated: existing.explicitRelegated || candidate.explicitRelegated,
        isHorsConcours: existing.isHorsConcours && candidate.isHorsConcours
      });
      return;
    }

    // Se houver divergência entre divisões no mesmo ano, mantém a divisão de maior hierarquia
    if (candidateTier < existingTier) {
      byYear.set(candidate.year, candidate);
    }
  };

  // 1. Grupo Especial (1932–2026)
  Object.entries(OFFICIAL_LIESA_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;

    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;

      const isRelegated =
        Boolean(st.relegated) ||
        especialRelegationYears.has(yr) ||
        detectRelegationFromText(st.statusDescription);

      upsertParticipation({
        year: yr,
        division: 'especial',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: false,
        explicitRelegated: isRelegated,
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 2. Série Ouro
  Object.entries(OFFICIAL_OURO_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;
    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;
      upsertParticipation({
        year: yr,
        division: 'ouro',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: st.enredo || getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: Boolean(st.promoted) || detectPromotionFromText(st.statusDescription),
        explicitRelegated: Boolean(st.relegated) || detectRelegationFromText(st.statusDescription),
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 3. Série Prata
  Object.entries(OFFICIAL_PRATA_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;
    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;
      upsertParticipation({
        year: yr,
        division: 'prata',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: st.enredo || getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: Boolean(st.promoted) || detectPromotionFromText(st.statusDescription),
        explicitRelegated: Boolean(st.relegated) || detectRelegationFromText(st.statusDescription),
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 4. Série Bronze
  Object.entries(OFFICIAL_BRONZE_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;
    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;
      upsertParticipation({
        year: yr,
        division: 'bronze',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: st.enredo || getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: Boolean(st.promoted) || detectPromotionFromText(st.statusDescription),
        explicitRelegated: Boolean(st.relegated) || detectRelegationFromText(st.statusDescription),
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 5. Grupo de Avaliação
  Object.entries(OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;
    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;
      upsertParticipation({
        year: yr,
        division: 'avaliacao',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: st.enredo || getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: Boolean(st.promoted) || detectPromotionFromText(st.statusDescription),
        explicitRelegated:
          Boolean(st.relegated) ||
          Boolean(st.suspended) ||
          detectRelegationFromText(st.statusDescription),
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 6. Grupo E (6ª divisão histórica)
  Object.entries(OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
    const yr = Number(yrStr);
    if (yr === 2021 || !standings || standings.length === 0) return;
    const maxRank = standings.reduce((acc, r) => (r.rank > acc ? r.rank : acc), standings.length);
    standings.forEach((st) => {
      const resolved = resolveSchoolId(st.schoolId, st.schoolName, schoolsMap);
      if (resolved !== targetId) return;
      upsertParticipation({
        year: yr,
        division: 'grupo_e',
        rank: st.rank,
        totalInDivision: Math.max(maxRank, st.rank || 1),
        enredo: st.enredo || getHistoricalEnredo(yr, targetId, targetName),
        totalScore: st.totalScore,
        statusDescription: st.statusDescription,
        explicitPromoted: Boolean(st.promoted) || detectPromotionFromText(st.statusDescription),
        explicitRelegated:
          Boolean(st.relegated) ||
          Boolean(st.suspended) ||
          detectRelegationFromText(st.statusDescription),
        isHorsConcours: Boolean(st.isHorsConcours)
      });
    });
  });

  // 7. Temporadas simuladas no Modo Carreira (2027+)
  const divisionBindings: {
    div: DivisionId;
    standingsKey:
      | 'especialStandings'
      | 'ouroStandings'
      | 'prataStandings'
      | 'bronzeStandings'
      | 'avaliacaoStandings';
    promotedKey?: 'ouroPromoted' | 'prataPromoted' | 'bronzePromoted' | 'avaliacaoPromoted';
    relegatedKey:
      | 'especialRelegated'
      | 'ouroRelegated'
      | 'prataRelegated'
      | 'bronzeRelegated'
      | 'avaliacaoRelegated';
  }[] = [
    { div: 'especial', standingsKey: 'especialStandings', relegatedKey: 'especialRelegated' },
    {
      div: 'ouro',
      standingsKey: 'ouroStandings',
      promotedKey: 'ouroPromoted',
      relegatedKey: 'ouroRelegated'
    },
    {
      div: 'prata',
      standingsKey: 'prataStandings',
      promotedKey: 'prataPromoted',
      relegatedKey: 'prataRelegated'
    },
    {
      div: 'bronze',
      standingsKey: 'bronzeStandings',
      promotedKey: 'bronzePromoted',
      relegatedKey: 'bronzeRelegated'
    },
    {
      div: 'avaliacao',
      standingsKey: 'avaliacaoStandings',
      promotedKey: 'avaliacaoPromoted',
      relegatedKey: 'avaliacaoRelegated'
    }
  ];

  inGameHistory.forEach((hist) => {
    if (hist.year <= 2026) return;
    divisionBindings.forEach(({ div, standingsKey, promotedKey, relegatedKey }) => {
      const list = hist[standingsKey];
      if (!list || list.length === 0) return;
      const maxRank = list.reduce((acc, r) => (r.rank > acc ? r.rank : acc), list.length);
      const match = list.find(
        (st) => resolveSchoolId(st.schoolId || '', st.schoolName, schoolsMap) === targetId
      );
      if (!match) return;

      const promotedList = promotedKey ? hist[promotedKey] : undefined;
      const relegatedList = hist[relegatedKey];
      const suspendedList = div === 'avaliacao' ? hist.avaliacaoSuspended : undefined;

      const explicitPromoted =
        div !== 'especial' &&
        (nameMatchesList(targetId, targetName, promotedList, schoolsMap) || match.rank === 1);
      const explicitRelegated =
        nameMatchesList(targetId, targetName, relegatedList, schoolsMap) ||
        nameMatchesList(targetId, targetName, suspendedList, schoolsMap);

      const enredoFromHistory =
        match.enredo ||
        hist.schoolEnredos?.[targetId] ||
        hist.schoolEnredos?.[school.id] ||
        hist.schoolEnredos?.[match.schoolName];

      upsertParticipation({
        year: hist.year,
        division: div,
        rank: match.rank,
        totalInDivision: Math.max(maxRank, match.rank || 1),
        enredo: enredoFromHistory,
        totalScore: match.totalScore,
        statusDescription: explicitPromoted
          ? 'Acesso conquistado'
          : explicitRelegated
          ? 'Rebaixamento'
          : match.rank === 1
          ? 'Campeã'
          : undefined,
        explicitPromoted,
        explicitRelegated,
        isHorsConcours: false
      });
    });
  });

  // Ordena cronologicamente (do ano mais antigo ao mais recente)
  const sortedRaw = Array.from(byYear.values()).sort((a, b) => a.year - b.year);

  // Resolve movimentações (acesso / rebaixamento) combinando flags oficiais e transição real de divisão
  const points: SchoolTrajectoryPoint[] = sortedRaw.map((item, idx) => {
    const next = sortedRaw[idx + 1];
    const currentTier = getTierNumber(item.division);
    const meta = DIVISION_META_BY_ID[item.division];

    let movement: TrajectoryMovement = 'stayed';
    let movementTargetLabel: string | undefined;

    const yearGapToNext = next ? next.year - item.year : 999;
    // Considera hiato de 2021 (pandemia) como consecutivo (2020 -> 2022 = gap 2)
    const isConsecutiveNext =
      Boolean(next) && (yearGapToNext <= 2 || (item.year === 2020 && next!.year === 2022));
    const nextTier = next ? getTierNumber(next.division) : currentTier;

    if (item.explicitPromoted && !item.explicitRelegated) {
      movement = 'promoted';
    } else if (item.explicitRelegated && !item.explicitPromoted) {
      movement = 'relegated';
    } else if (isConsecutiveNext && nextTier < currentTier) {
      movement = 'promoted';
    } else if (isConsecutiveNext && nextTier > currentTier) {
      movement = 'relegated';
    } else if (item.explicitPromoted && item.explicitRelegated) {
      // Desempate pela divisão efetiva na temporada seguinte
      if (isConsecutiveNext && nextTier < currentTier) movement = 'promoted';
      else if (isConsecutiveNext && nextTier > currentTier) movement = 'relegated';
    }

    // Se há transição real para uma divisão superior/inferior no ano imediatamente seguinte,
    // também garante consistência caso o dado histórico não tivesse a flag explícita.
    if (movement === 'stayed' && isConsecutiveNext) {
      if (nextTier < currentTier) {
        movement = 'promoted';
      } else if (nextTier > currentTier) {
        movement = 'relegated';
      }
    }

    if (movement === 'promoted') {
      if (isConsecutiveNext && nextTier < currentTier) {
        movementTargetLabel = DIVISION_META_BY_ID[next!.division].label;
      } else {
        const upperDiv = getDivisionByTier(currentTier - 1);
        movementTargetLabel = upperDiv ? DIVISION_META_BY_ID[upperDiv].label : undefined;
      }
    } else if (movement === 'relegated') {
      if (isConsecutiveNext && nextTier > currentTier) {
        movementTargetLabel = DIVISION_META_BY_ID[next!.division].label;
      } else {
        const lowerDiv = getDivisionByTier(currentTier + 1);
        movementTargetLabel = lowerDiv
          ? DIVISION_META_BY_ID[lowerDiv].label
          : 'Afastamento / Suspensão';
      }
    }

    return {
      year: item.year,
      division: item.division,
      divisionTier: currentTier,
      divisionLabel: meta.label,
      divisionShortLabel: meta.shortLabel,
      rank: item.rank,
      totalInDivision: item.totalInDivision,
      enredo: item.enredo,
      totalScore: item.totalScore,
      statusDescription: item.statusDescription,
      isChampion: item.rank === 1 && !item.isHorsConcours,
      isVice: item.rank === 2 && !item.isHorsConcours,
      isHorsConcours: item.isHorsConcours,
      movement,
      movementTargetLabel
    };
  });

  const divisionsSet = new Set<TrajectoryDivisionId>(points.map((p) => p.division));
  const divisionsPresent = ORDERED_TRAJECTORY_DIVISIONS.filter((d) => divisionsSet.has(d));

  const bestDivision = divisionsPresent.length > 0 ? divisionsPresent[0] : null;
  const bestRankInBestDivision = bestDivision
    ? points
        .filter((p) => p.division === bestDivision && p.rank > 0)
        .reduce<number | null>((best, p) => (best === null || p.rank < best ? p.rank : best), null)
    : null;

  return {
    points,
    divisionsPresent,
    promotionsCount: points.filter((p) => p.movement === 'promoted').length,
    relegationsCount: points.filter((p) => p.movement === 'relegated').length,
    titlesCount: points.filter((p) => p.isChampion).length,
    bestDivision,
    bestRankInBestDivision,
    firstYear: points.length > 0 ? points[0].year : null,
    lastYear: points.length > 0 ? points[points.length - 1].year : null
  };
}
