import {
  Enredo,
  EnredoLifecycleStage,
  EnredoScheduleDates,
  School,
  SchoolEnredoLifecycle
} from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { EnredoService } from './enredoService';
import { getCanonical2027Enredo } from '../data/canonicalEnredosRegistry';

export const ENREDO_STAGE_ORDER: Record<EnredoLifecycleStage, number> = {
  sem_enredo: 0,
  em_pesquisa: 1,
  em_desenvolvimento: 2,
  definido_nao_anunciado: 3,
  anunciado: 4
};

export const ENREDO_STAGE_LABELS: Record<EnredoLifecycleStage, string> = {
  sem_enredo: 'Sem enredo',
  em_pesquisa: 'Em pesquisa',
  em_desenvolvimento: 'Em desenvolvimento',
  definido_nao_anunciado: 'Definido, ainda não anunciado',
  anunciado: 'Anunciado'
};

export const ENREDO_STAGE_SHORT_LABELS: Record<EnredoLifecycleStage, string> = {
  sem_enredo: 'Sem enredo',
  em_pesquisa: 'Em pesquisa',
  em_desenvolvimento: 'Em desenvolvimento',
  definido_nao_anunciado: 'Aguardando anúncio',
  anunciado: 'Anunciado'
};

export const SEASON_MONTH_ORDER: SeasonMonthId[] = [
  'marco',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
  'janeiro',
  'fevereiro'
];

const CALENDAR_MONTH_NUMBER: Record<SeasonMonthId, number> = {
  marco: 3,
  abril: 4,
  maio: 5,
  junho: 6,
  julho: 7,
  agosto: 8,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12,
  janeiro: 1,
  fevereiro: 2
};

const DAYS_IN_MONTH: Record<SeasonMonthId, number> = {
  marco: 31,
  abril: 30,
  maio: 31,
  junho: 30,
  julho: 31,
  agosto: 31,
  setembro: 30,
  outubro: 31,
  novembro: 30,
  dezembro: 31,
  janeiro: 31,
  fevereiro: 28
};

/** Total de dias entre 01/03 e 31/07 (inclusive): 31+30+31+30+31 = 153 dias (índices 0..152). */
export const ENREDO_WINDOW_MAX_DAY_INDEX = 152;

export interface EnredoStageTransitionEvent {
  schoolId: string;
  schoolName: string;
  fromStage: EnredoLifecycleStage;
  toStage: EnredoLifecycleStage;
  dateIso: string;
  dateBR: string;
  monthId: SeasonMonthId;
}

export interface EnredoAnnouncementEvent {
  schoolId: string;
  schoolName: string;
  schoolShortName: string;
  division: School['division'];
  enredo: Enredo;
  dateIso: string;
  dateBR: string;
  monthId: SeasonMonthId;
  seasonYear: number;
  isPlayerSchool: boolean;
}

export interface AdvanceEnredoLifecycleResult {
  updatedSchools: School[];
  transitions: EnredoStageTransitionEvent[];
  announcements: EnredoAnnouncementEvent[];
}

export interface PlayerEnredoReminder {
  severity: 'info' | 'warning' | 'urgent';
  title: string;
  message: string;
  deadlineLabel: string;
  canAnnounceNow: boolean;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Ano civil de preparação (março a dezembro) para o Carnaval `seasonYear`. */
export function getPrepYearForSeason(seasonYear: number): number {
  return Math.max(1932, seasonYear - 1);
}

/** Ano civil real para um determinado mês da temporada do Carnaval `seasonYear`. */
export function getCalendarYearForSeasonMonth(seasonYear: number, monthId: SeasonMonthId): number {
  return monthId === 'janeiro' || monthId === 'fevereiro' ? seasonYear : getPrepYearForSeason(seasonYear);
}

export function getMonthIndex(monthId: SeasonMonthId): number {
  const idx = SEASON_MONTH_ORDER.indexOf(monthId);
  return idx >= 0 ? idx : 0;
}

export function getMonthStartDateIso(seasonYear: number, monthId: SeasonMonthId): string {
  const year = getCalendarYearForSeasonMonth(seasonYear, monthId);
  const month = CALENDAR_MONTH_NUMBER[monthId] || 3;
  return `${year}-${pad2(month)}-01`;
}

export function getMonthEndDateIso(seasonYear: number, monthId: SeasonMonthId): string {
  const year = getCalendarYearForSeasonMonth(seasonYear, monthId);
  const month = CALENDAR_MONTH_NUMBER[monthId] || 3;
  const maxDay = DAYS_IN_MONTH[monthId] || 30;
  return `${year}-${pad2(month)}-${pad2(maxDay)}`;
}

export function getJuly31DateIso(seasonYear: number): string {
  return `${getPrepYearForSeason(seasonYear)}-07-31`;
}

export function addDaysToIso(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return `${utc.getUTCFullYear()}-${pad2(utc.getUTCMonth() + 1)}-${pad2(utc.getUTCDate())}`;
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const [fy, fm, fd] = fromIso.split('-').map(Number);
  const [ty, tm, td] = toIso.split('-').map(Number);
  const fromUtc = Date.UTC(fy, (fm || 1) - 1, fd || 1);
  const toUtc = Date.UTC(ty, (tm || 1) - 1, td || 1);
  return Math.round((toUtc - fromUtc) / 86400000);
}

export function dayIndexToIso(seasonYear: number, dayIndex: number): string {
  const march1 = `${getPrepYearForSeason(seasonYear)}-03-01`;
  return addDaysToIso(march1, Math.max(0, Math.round(dayIndex)));
}

export function isoToDayIndex(seasonYear: number, isoDate: string): number {
  const march1 = `${getPrepYearForSeason(seasonYear)}-03-01`;
  return diffDaysIso(march1, isoDate);
}

export function formatDateBR(isoDate?: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export function getMonthIdFromIso(isoDate: string): SeasonMonthId {
  const monthNum = Number(isoDate.split('-')[1] || 3);
  const match = (Object.entries(CALENDAR_MONTH_NUMBER) as [SeasonMonthId, number][]).find(
    ([, num]) => num === monthNum
  );
  return match ? match[0] : 'marco';
}

/** Hash determinístico FNV-1a 32-bit para distribuir datas de forma estável por escola e temporada. */
function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicRange(seed: string, min: number, max: number): number {
  if (max <= min) return min;
  const h = hashString(seed);
  return min + (h % (max - min + 1));
}

export function isSchoolActive(school: Pick<School, 'isInactive' | 'inactive'>): boolean {
  return !(school.isInactive || school.inactive);
}

export function isLegacyPlaceholderTitle(title?: string): boolean {
  if (!title || !title.trim()) return true;
  return (
    title.includes('SAMPLE') ||
    title.includes('O Império do Sol Nascente') ||
    title.includes('Os Mistérios de Tutancâmon')
  );
}

/**
 * Cria o cronograma escalonado das 4 transições (`em_pesquisa` -> `em_desenvolvimento` -> `definido_nao_anunciado` -> `anunciado`).
 * Regra do Samba Manager: janela padrão de 1º de março (dia 0) a 31 de julho (dia 152).
 * Se a escola entrar ou for reativada no meio da temporada (`fromDateIso`), adapta o cronograma a partir daquela data.
 */
export function createStaggeredScheduleForSchool(
  schoolId: string,
  seasonYear: number,
  fromDateIso?: string
): EnredoScheduleDates {
  const march1 = `${getPrepYearForSeason(seasonYear)}-03-01`;
  const startDay = fromDateIso ? Math.max(0, diffDaysIso(march1, fromDateIso)) : 0;
  const seedBase = `${schoolId}::${seasonYear}`;

  // Caso padrão ou entrada antes de 24/07: distribui até 31/07 (dia 152)
  if (startDay <= ENREDO_WINDOW_MAX_DAY_INDEX - 6) {
    // Distribui anúncios organicamente ao longo de março, abril, maio, junho e julho
    const earliestAnnouncement = Math.max(startDay + 14, 21); // a partir de ~22/03 quando começa em 01/03
    const clampedEarliest = Math.min(earliestAnnouncement, ENREDO_WINDOW_MAX_DAY_INDEX);
    const announcementDay = deterministicRange(
      `${seedBase}:announce`,
      clampedEarliest,
      ENREDO_WINDOW_MAX_DAY_INDEX
    );

    const span = announcementDay - startDay;
    // Garante estritamente: startDay < researchDay < developmentDay < definitionDay < announcementDay <= 152
    if (span <= 6) {
      const r = Math.min(startDay + 1, ENREDO_WINDOW_MAX_DAY_INDEX - 3);
      const dev = Math.min(r + 1, ENREDO_WINDOW_MAX_DAY_INDEX - 2);
      const def = Math.min(dev + 1, ENREDO_WINDOW_MAX_DAY_INDEX - 1);
      const ann = Math.min(Math.max(def + 1, announcementDay), ENREDO_WINDOW_MAX_DAY_INDEX);
      return {
        researchDate: dayIndexToIso(seasonYear, r),
        developmentDate: dayIndexToIso(seasonYear, dev),
        definitionDate: dayIndexToIso(seasonYear, def),
        announcementDate: dayIndexToIso(seasonYear, ann)
      };
    }

    const gapDefToAnn = Math.min(
      Math.max(3, Math.floor(span * 0.16)),
      deterministicRange(`${seedBase}:gapDef`, 3, Math.max(4, Math.min(16, Math.floor(span * 0.25))))
    );
    const definitionDay = Math.max(startDay + 3, announcementDay - gapDefToAnn);

    const remainingBeforeDef = definitionDay - startDay;
    const gapDevToDef = deterministicRange(
      `${seedBase}:gapDev`,
      Math.max(2, Math.floor(remainingBeforeDef * 0.28)),
      Math.max(3, Math.min(28, Math.floor(remainingBeforeDef * 0.55)))
    );
    const developmentDay = Math.max(startDay + 2, Math.min(definitionDay - 1, definitionDay - gapDevToDef));

    const remainingBeforeDev = developmentDay - startDay;
    const researchOffset = deterministicRange(
      `${seedBase}:research`,
      1,
      Math.max(1, Math.min(remainingBeforeDev - 1, Math.max(2, Math.floor(remainingBeforeDev * 0.6))))
    );
    const researchDay = Math.max(startDay + 1, Math.min(developmentDay - 1, startDay + researchOffset));

    return {
      researchDate: dayIndexToIso(seasonYear, researchDay),
      developmentDate: dayIndexToIso(seasonYear, developmentDay),
      definitionDate: dayIndexToIso(seasonYear, definitionDay),
      announcementDate: dayIndexToIso(seasonYear, announcementDay)
    };
  }

  // Caso escola criada/reativada após 24/07: agenda compacto antes do Carnaval (máx. 15/02)
  const carnavalCap = `${seasonYear}-02-15`;
  const baseIso = fromDateIso && fromDateIso > march1 ? fromDateIso : `${getPrepYearForSeason(seasonYear)}-07-25`;
  const capDays = Math.max(4, diffDaysIso(baseIso, carnavalCap));
  const step1 = Math.max(1, Math.min(2, Math.floor(capDays * 0.2)));
  const step2 = Math.max(step1 + 1, Math.min(5, Math.floor(capDays * 0.45)));
  const step3 = Math.max(step2 + 1, Math.min(9, Math.floor(capDays * 0.72)));
  const step4 = Math.max(step3 + 1, Math.min(14, capDays));

  return {
    researchDate: addDaysToIso(baseIso, step1),
    developmentDate: addDaysToIso(baseIso, step2),
    definitionDate: addDaysToIso(baseIso, step3),
    announcementDate: addDaysToIso(baseIso, step4)
  };
}

export function clearCurrentEnredoFields<T extends School>(school: T): T {
  const cleaned: any = {
    ...school,
    currentEnredo: undefined,
    customParadeScript: undefined
  };
  delete cleaned.enredo;
  delete cleaned.tituloEnredo;
  delete cleaned.temaEnredo;
  delete cleaned.sinopseEnredo;
  delete cleaned.complexidadeEnredo;
  delete cleaned.sambaDispute;
  return cleaned as T;
}

export function syncLegacyEnredoMirrors<T extends School>(school: T): T {
  const copy: any = { ...school };
  if (school.currentEnredo?.title) {
    copy.enredo = school.currentEnredo.title;
    copy.tituloEnredo = school.currentEnredo.title;
    copy.temaEnredo = school.currentEnredo.themeType;
    copy.sinopseEnredo = school.currentEnredo.synopsis;
  } else {
    delete copy.enredo;
    delete copy.tituloEnredo;
    delete copy.temaEnredo;
    delete copy.sinopseEnredo;
    delete copy.complexidadeEnredo;
  }
  return copy as T;
}

/**
 * Constrói o estado inicial oficial de enredo para a temporada 2027 quando a escola
 * possui enredo oficial cadastrado em `CANONICAL_2027_ENREDOS` (ex.: Grupo Especial 2027).
 */
export function applyOfficial2027EnredoIfAvailable(
  school: School,
  seasonYear: number
): School | null {
  if (seasonYear !== 2027 || !isSchoolActive(school)) return null;
  const official = getCanonical2027Enredo(school.id, school.name);
  if (!official) return null;

  const officialDateIso = `${getPrepYearForSeason(seasonYear)}-03-01`;
  const officialEnredo: Enredo = {
    id: `enr_official_2027_${school.id}`,
    title: official.title,
    synopsis: official.synopsis || '',
    themeType: (official.themeType || 'Cultural') as Enredo['themeType'],
    qualityBoost: 12,
    cost: 140000,
    proponent: school.staff?.carnavalesco?.name
      ? `${school.staff.carnavalesco.name} (Enredo Oficial 2027)`
      : 'Enredo Oficial 2027'
  };

  const cleaned = clearCurrentEnredoFields(school);
  return syncLegacyEnredoMirrors({
    ...cleaned,
    currentEnredo: officialEnredo,
    enredoLifecycle: {
      seasonYear,
      stage: 'anunciado',
      schedule: {
        researchDate: officialDateIso,
        developmentDate: officialDateIso,
        definitionDate: officialDateIso,
        announcementDate: officialDateIso
      },
      synopsisApproved: true,
      researchStartedAt: officialDateIso,
      developmentStartedAt: officialDateIso,
      definedAt: officialDateIso,
      announcedAt: officialDateIso,
      announcementNewsPublished: true
    }
  });
}

/**
 * Inicializa uma escola para o início limpo de uma nova temporada.
 * - Para 2027: carrega automaticamente o enredo oficial de 2027 (quando cadastrado, ex.: Grupo Especial)
 *   já anunciado oficialmente, permitindo ao jogador trabalhar direto em cima dele ou editá-lo no Barracão.
 * - Para demais escolas sem enredo oficial de 2027 e para temporadas 2028+: inicia sem enredo definido,
 *   preservando integralmente o histórico de enredos anteriores (`pastEnredoTitles` e `enredoHistory`).
 */
export function initializeFreshSeasonLifecycle(
  school: School,
  seasonYear: number,
  fromDateIso?: string
): School {
  const cleaned = clearCurrentEnredoFields(school);
  if (!isSchoolActive(cleaned)) {
    return {
      ...cleaned,
      enredoLifecycle: undefined
    };
  }

  const withOfficial2027 = applyOfficial2027EnredoIfAvailable(cleaned, seasonYear);
  if (withOfficial2027) {
    return withOfficial2027;
  }

  return {
    ...cleaned,
    enredoLifecycle: {
      seasonYear,
      stage: 'sem_enredo',
      schedule: createStaggeredScheduleForSchool(cleaned.id, seasonYear, fromDateIso),
      synopsisApproved: false,
      announcementNewsPublished: false
    }
  };
}

/**
 * Inicializa todas as escolas para uma nova temporada (novo jogo ou virada de ano):
 * em 2027 carrega os enredos oficiais cadastrados (Grupo Especial) e mantém as demais
 * agremiações (e temporadas 2028+) no cronograma dinâmico de definição de enredos.
 */
export function initializeFreshSeasonForAllSchools(
  schools: School[],
  seasonYear: number,
  fromDateIso?: string
): School[] {
  return schools.map((school) => initializeFreshSeasonLifecycle(school, seasonYear, fromDateIso));
}

/**
 * Normaliza o estado de ciclo de enredo ao carregar saves (incluindo saves legados sem `enredoLifecycle`).
 * - Se já houver `enredoLifecycle` da temporada atual: preserva estágio, datas e projeto sem sobrescrever.
 * - Se for save legado com `currentEnredo` válido e sem `enredoLifecycle`: preserva o enredo como `anunciado`
 *   (`migratedFromLegacySave: true`) para não apagar nem regerar projetos existentes.
 * - Se não houver `currentEnredo` válido: mantém sem enredo (`sem_enredo`) com cronograma escalonado.
 */
export function normalizeSchoolEnredoLifecycle(
  school: School,
  seasonYear: number,
  options?: { fromDateIso?: string; preserveValidWithoutLifecycleAsAnnounced?: boolean }
): School {
  if (!isSchoolActive(school)) {
    return {
      ...clearCurrentEnredoFields(school),
      enredoLifecycle: undefined
    };
  }

  const preserveLegacy = options?.preserveValidWithoutLifecycleAsAnnounced !== false;
  const rawTitle = school.currentEnredo?.title || (school as any).enredo || (school as any).tituloEnredo;
  const hasValidTitle = !isLegacyPlaceholderTitle(rawTitle);

  // Caso 1: já possui lifecycle para esta temporada -> preserva exatamente o estado
  if (school.enredoLifecycle && school.enredoLifecycle.seasonYear === seasonYear) {
    const lifecycle = school.enredoLifecycle;
    const schedule =
      lifecycle.schedule?.announcementDate
        ? lifecycle.schedule
        : createStaggeredScheduleForSchool(school.id, seasonYear, options?.fromDateIso);

    // Se o estágio diz definido/anunciado mas o objeto currentEnredo sumiu (corrupção rara), rebaixa com segurança
    if (
      (lifecycle.stage === 'definido_nao_anunciado' || lifecycle.stage === 'anunciado') &&
      !hasValidTitle
    ) {
      return {
        ...clearCurrentEnredoFields(school),
        enredoLifecycle: {
          ...lifecycle,
          stage: 'em_desenvolvimento',
          schedule,
          synopsisApproved: false
        }
      };
    }

    // Se há título válido mas currentEnredo faltava (espelho legado), reconstrói objeto preservando dados
    let normalizedSchool = school;
    if (hasValidTitle && !school.currentEnredo) {
      normalizedSchool = {
        ...school,
        currentEnredo: {
          id: `enr_restored_${school.id}_${seasonYear}`,
          title: rawTitle,
          themeType: ((school as any).temaEnredo || 'Cultural') as any,
          synopsis: (school as any).sinopseEnredo || '',
          qualityBoost: 10,
          cost: 120000
        }
      };
    }

    // Se está antes de definido, garante que não haja lixo legado em currentEnredo
    if (ENREDO_STAGE_ORDER[lifecycle.stage] < ENREDO_STAGE_ORDER.definido_nao_anunciado) {
      normalizedSchool = clearCurrentEnredoFields(normalizedSchool);
    }

    return syncLegacyEnredoMirrors({
      ...normalizedSchool,
      enredoLifecycle: {
        ...lifecycle,
        schedule
      }
    });
  }

  // Caso 2: save legado (sem enredoLifecycle ou de temporada anterior ainda carregada) com enredo válido existente
  if (preserveLegacy && hasValidTitle) {
    const syncedEnredo: Enredo = school.currentEnredo
      ? {
          ...school.currentEnredo,
          title: rawTitle,
          themeType: school.currentEnredo.themeType || (school as any).temaEnredo || 'Cultural',
          synopsis: school.currentEnredo.synopsis || (school as any).sinopseEnredo || ''
        }
      : {
          id: `enr_legacy_${school.id}_${seasonYear}`,
          title: rawTitle,
          themeType: ((school as any).temaEnredo || 'Cultural') as any,
          synopsis: (school as any).sinopseEnredo || '',
          qualityBoost: 10,
          cost: 120000
        };

    const schedule = createStaggeredScheduleForSchool(school.id, seasonYear);
    return syncLegacyEnredoMirrors({
      ...school,
      currentEnredo: syncedEnredo,
      enredoLifecycle: {
        seasonYear,
        stage: 'anunciado',
        schedule,
        synopsisApproved: true,
        definedAt: schedule.definitionDate,
        announcedAt: schedule.announcementDate,
        announcementNewsPublished: true,
        migratedFromLegacySave: true
      }
    });
  }

  // Caso 3: sem enredo válido -> inicia/continua em sem_enredo sem gerar enredo antecipadamente
  return initializeFreshSeasonLifecycle(school, seasonYear, options?.fromDateIso);
}

export function getSchoolEnredoStage(school?: School | null): EnredoLifecycleStage {
  if (!school || !isSchoolActive(school)) return 'sem_enredo';
  if (school.enredoLifecycle?.stage) return school.enredoLifecycle.stage;
  if (school.currentEnredo?.title && !isLegacyPlaceholderTitle(school.currentEnredo.title)) {
    return 'anunciado';
  }
  return 'sem_enredo';
}

export function getEnredoStageLabel(stage: EnredoLifecycleStage, short = false): string {
  return short ? ENREDO_STAGE_SHORT_LABELS[stage] : ENREDO_STAGE_LABELS[stage];
}

export function isEnredoAnnounced(school?: School | null): boolean {
  if (!school || !isSchoolActive(school)) return false;
  const stage = getSchoolEnredoStage(school);
  return stage === 'anunciado' && Boolean(school.currentEnredo?.title);
}

/**
 * Define se o título/sinopse do enredo pode ser exibido em telas para o usuário atual.
 * - A escola controlada pelo jogador sempre exibe o próprio projeto (inclusive interno, antes do anúncio).
 * - Outras escolas só exibem título/sinopse após o estágio `anunciado`.
 */
export function isEnredoPubliclyVisible(
  school?: School | null,
  viewerUserSchoolId?: string | null
): boolean {
  if (!school || !isSchoolActive(school)) return false;
  if (!school.currentEnredo?.title || isLegacyPlaceholderTitle(school.currentEnredo.title)) {
    return false;
  }
  if (viewerUserSchoolId && school.id === viewerUserSchoolId) {
    return true;
  }
  return isEnredoAnnounced(school);
}

/**
 * A disponibilização pública do roteiro de desfile também respeita o estado de anúncio.
 * O jogador pode criar e revisar o roteiro assim que a sinopse for aprovada, mesmo antes de anunciar,
 * mas outras escolas não podem exibir o roteiro publicamente antes de anunciarem o enredo.
 */
export function isParadeScriptPubliclyVisible(
  school?: School | null,
  viewerUserSchoolId?: string | null
): boolean {
  if (!school || !isSchoolActive(school)) return false;
  if (viewerUserSchoolId && school.id === viewerUserSchoolId) {
    return true;
  }
  return isEnredoAnnounced(school);
}

export function isSynopsisApprovedForScript(school?: School | null): boolean {
  if (!school || !school.currentEnredo?.title) return false;
  const stage = getSchoolEnredoStage(school);
  if (stage === 'definido_nao_anunciado' || stage === 'anunciado') {
    return school.enredoLifecycle?.synopsisApproved !== false;
  }
  return Boolean(school.enredoLifecycle?.synopsisApproved);
}

/**
 * Avança o ciclo de enredos de TODAS as escolas administradas pelo jogo até `targetDateIso` (inclusive),
 * processando cada transição e cada anúncio em ordem cronológica estrita e uma única vez.
 *
 * - NUNCA escolhe, substitui ou anuncia o enredo da escola controlada pelo jogador (`userSchoolId`).
 * - A geração do enredo ocorre SOMENTE na etapa `definido_nao_anunciado` (e apenas se a escola ainda não tiver enredo).
 * - O anúncio ocorre SOMENTE na etapa `anunciado`, emitindo evento único para publicação de notícia.
 */
export function advanceEnredoLifecycleUpToDate(
  schools: School[],
  seasonYear: number,
  targetDateIso: string,
  userSchoolId?: string | null
): AdvanceEnredoLifecycleResult {
  // Coleta títulos já usados nesta temporada para garantir unicidade
  const usedTitles = new Set<string>();
  schools.forEach((s) => {
    if (s.currentEnredo?.title && !isLegacyPlaceholderTitle(s.currentEnredo.title)) {
      usedTitles.add(s.currentEnredo.title);
    }
  });

  // Garante cópias normalizadas
  const workingMap = new Map<string, School>();
  schools.forEach((s) => {
    const normalized =
      isSchoolActive(s) && (!s.enredoLifecycle || s.enredoLifecycle.seasonYear !== seasonYear)
        ? normalizeSchoolEnredoLifecycle(s, seasonYear)
        : s;
    workingMap.set(normalized.id, normalized);
  });

  interface ScheduledStep {
    schoolId: string;
    targetStage: EnredoLifecycleStage;
    dateIso: string;
  }

  const dueSteps: ScheduledStep[] = [];
  const stepPairs: { stage: EnredoLifecycleStage; key: keyof EnredoScheduleDates }[] = [
    { stage: 'em_pesquisa', key: 'researchDate' },
    { stage: 'em_desenvolvimento', key: 'developmentDate' },
    { stage: 'definido_nao_anunciado', key: 'definitionDate' },
    { stage: 'anunciado', key: 'announcementDate' }
  ];

  workingMap.forEach((school) => {
    if (!isSchoolActive(school)) return;
    if (userSchoolId && school.id === userSchoolId) return; // Nunca mexe automaticamente na escola do jogador!
    const lifecycle = school.enredoLifecycle;
    if (!lifecycle) return;

    const currentOrder = ENREDO_STAGE_ORDER[lifecycle.stage];
    for (const step of stepPairs) {
      const targetOrder = ENREDO_STAGE_ORDER[step.stage];
      if (targetOrder <= currentOrder) continue;
      const stepDate = lifecycle.schedule[step.key];
      if (stepDate && stepDate <= targetDateIso) {
        dueSteps.push({
          schoolId: school.id,
          targetStage: step.stage,
          dateIso: stepDate
        });
      }
    }
  });

  // Ordenação estritamente cronológica (data -> ordem da etapa -> id da escola)
  dueSteps.sort((a, b) => {
    if (a.dateIso !== b.dateIso) return a.dateIso.localeCompare(b.dateIso);
    const stageDiff = ENREDO_STAGE_ORDER[a.targetStage] - ENREDO_STAGE_ORDER[b.targetStage];
    if (stageDiff !== 0) return stageDiff;
    return a.schoolId.localeCompare(b.schoolId);
  });

  const transitions: EnredoStageTransitionEvent[] = [];
  const announcements: EnredoAnnouncementEvent[] = [];

  for (const step of dueSteps) {
    const school = workingMap.get(step.schoolId);
    if (!school || !school.enredoLifecycle) continue;

    const currentStage = school.enredoLifecycle.stage;
    if (ENREDO_STAGE_ORDER[currentStage] >= ENREDO_STAGE_ORDER[step.targetStage]) {
      continue; // Idempotente: garante que cada etapa aconteça uma única vez
    }

    let updatedSchool: School = school;
    const nextLifecycle: SchoolEnredoLifecycle = {
      ...school.enredoLifecycle,
      stage: step.targetStage
    };

    if (step.targetStage === 'em_pesquisa') {
      nextLifecycle.researchStartedAt = step.dateIso;
    } else if (step.targetStage === 'em_desenvolvimento') {
      nextLifecycle.developmentStartedAt = step.dateIso;
    } else if (step.targetStage === 'definido_nao_anunciado') {
      // Gera o enredo SOMENTE nesta etapa, caso a escola ainda não possua um projeto interno
      let definedEnredo = school.currentEnredo;
      if (!definedEnredo || isLegacyPlaceholderTitle(definedEnredo.title)) {
        definedEnredo = EnredoService.generateUniqueEnredoForSchool(school, seasonYear, usedTitles);
        usedTitles.add(definedEnredo.title);
      } else {
        usedTitles.add(definedEnredo.title);
      }
      nextLifecycle.definedAt = step.dateIso;
      nextLifecycle.synopsisApproved = true;
      updatedSchool = syncLegacyEnredoMirrors({
        ...school,
        currentEnredo: definedEnredo,
        enredoLifecycle: nextLifecycle
      });
    } else if (step.targetStage === 'anunciado') {
      // Segurança: se por algum motivo ainda não houver enredo ao anunciar, gera agora
      let enredoToAnnounce = school.currentEnredo;
      if (!enredoToAnnounce || isLegacyPlaceholderTitle(enredoToAnnounce.title)) {
        enredoToAnnounce = EnredoService.generateUniqueEnredoForSchool(school, seasonYear, usedTitles);
        usedTitles.add(enredoToAnnounce.title);
        nextLifecycle.definedAt = nextLifecycle.definedAt || step.dateIso;
      }
      nextLifecycle.synopsisApproved = true;
      nextLifecycle.announcedAt = step.dateIso;

      const shouldEmitAnnouncement = !school.enredoLifecycle.announcementNewsPublished;
      nextLifecycle.announcementNewsPublished = true;

      updatedSchool = syncLegacyEnredoMirrors({
        ...school,
        currentEnredo: enredoToAnnounce,
        enredoLifecycle: nextLifecycle
      });

      if (shouldEmitAnnouncement) {
        announcements.push({
          schoolId: updatedSchool.id,
          schoolName: updatedSchool.name,
          schoolShortName: updatedSchool.shortName,
          division: updatedSchool.division,
          enredo: enredoToAnnounce,
          dateIso: step.dateIso,
          dateBR: formatDateBR(step.dateIso),
          monthId: getMonthIdFromIso(step.dateIso),
          seasonYear,
          isPlayerSchool: false
        });
      }
    }

    if (step.targetStage === 'em_pesquisa' || step.targetStage === 'em_desenvolvimento') {
      updatedSchool = {
        ...school,
        enredoLifecycle: nextLifecycle
      };
    }

    workingMap.set(step.schoolId, updatedSchool);
    transitions.push({
      schoolId: updatedSchool.id,
      schoolName: updatedSchool.shortName || updatedSchool.name,
      fromStage: currentStage,
      toStage: step.targetStage,
      dateIso: step.dateIso,
      dateBR: formatDateBR(step.dateIso),
      monthId: getMonthIdFromIso(step.dateIso)
    });
  }

  const updatedSchools = schools.map((s) => workingMap.get(s.id) || s);
  return { updatedSchools, transitions, announcements };
}

/**
 * Atualiza manualmente o estágio do enredo da escola do jogador (sem anunciar automaticamente).
 */
export function updatePlayerEnredoStage(
  school: School,
  seasonYear: number,
  currentMonthId: SeasonMonthId,
  newStage: Exclude<EnredoLifecycleStage, 'anunciado'>,
  options?: { enredo?: Enredo; synopsisApproved?: boolean }
): School {
  const todayIso = getMonthStartDateIso(seasonYear, currentMonthId);
  const existing = school.enredoLifecycle?.seasonYear === seasonYear
    ? school.enredoLifecycle
    : {
        seasonYear,
        stage: 'sem_enredo' as EnredoLifecycleStage,
        schedule: createStaggeredScheduleForSchool(school.id, seasonYear, todayIso),
        synopsisApproved: false,
        announcementNewsPublished: false
      };

  const nextLifecycle: SchoolEnredoLifecycle = {
    ...existing,
    stage: newStage
  };

  if (newStage === 'em_pesquisa' && !nextLifecycle.researchStartedAt) {
    nextLifecycle.researchStartedAt = todayIso;
  }
  if (newStage === 'em_desenvolvimento' && !nextLifecycle.developmentStartedAt) {
    nextLifecycle.developmentStartedAt = todayIso;
  }
  if (newStage === 'definido_nao_anunciado') {
    nextLifecycle.definedAt = nextLifecycle.definedAt || todayIso;
    nextLifecycle.synopsisApproved = options?.synopsisApproved ?? true;
    // Se o jogador trocou de enredo após ter anunciado, volta a ficar pendente de novo anúncio
    if (options?.enredo && school.currentEnredo?.title !== options.enredo.title) {
      nextLifecycle.announcedAt = undefined;
      nextLifecycle.announcementNewsPublished = false;
    }
  }

  const nextSchool: School = {
    ...school,
    currentEnredo: options?.enredo !== undefined ? options.enredo : school.currentEnredo,
    enredoLifecycle: nextLifecycle
  };

  return syncLegacyEnredoMirrors(nextSchool);
}

/**
 * Anuncia oficialmente o enredo da escola controlada pelo jogador (somente mediante ação explícita).
 */
export function announcePlayerEnredo(
  school: School,
  seasonYear: number,
  currentMonthId: SeasonMonthId
): { updatedSchool: School; announcementEvent: EnredoAnnouncementEvent } | null {
  if (!school.currentEnredo?.title || isLegacyPlaceholderTitle(school.currentEnredo.title)) {
    return null;
  }

  const monthStart = getMonthStartDateIso(seasonYear, currentMonthId);
  const monthEnd = getMonthEndDateIso(seasonYear, currentMonthId);
  // Escolhe um dia coerente dentro do mês atual (dia 15 ou fim do mês)
  const announceDateIso = monthStart.slice(0, 8) + '15' <= monthEnd
    ? monthStart.slice(0, 8) + '15'
    : monthEnd;

  const existing = school.enredoLifecycle?.seasonYear === seasonYear
    ? school.enredoLifecycle
    : {
        seasonYear,
        stage: 'definido_nao_anunciado' as EnredoLifecycleStage,
        schedule: createStaggeredScheduleForSchool(school.id, seasonYear, monthStart),
        synopsisApproved: true,
        announcementNewsPublished: false
      };

  const nextLifecycle: SchoolEnredoLifecycle = {
    ...existing,
    stage: 'anunciado',
    synopsisApproved: true,
    definedAt: existing.definedAt || announceDateIso,
    announcedAt: announceDateIso,
    announcementNewsPublished: true
  };

  const updatedSchool = syncLegacyEnredoMirrors({
    ...school,
    enredoLifecycle: nextLifecycle
  });

  const announcementEvent: EnredoAnnouncementEvent = {
    schoolId: updatedSchool.id,
    schoolName: updatedSchool.name,
    schoolShortName: updatedSchool.shortName,
    division: updatedSchool.division,
    enredo: updatedSchool.currentEnredo!,
    dateIso: announceDateIso,
    dateBR: formatDateBR(announceDateIso),
    monthId: currentMonthId,
    seasonYear,
    isPlayerSchool: true
  };

  return { updatedSchool, announcementEvent };
}

/**
 * Preserva o estágio e o trabalho já realizado por ambas as escolas ao trocar de agremiação no meio da temporada.
 * Se a antiga escola do jogador ainda não tiver anunciado, adapta apenas as datas futuras do cronograma para que
 * a gestão da IA conclua as etapas restantes organicamente sem descartar pesquisa, sinopse ou roteiro já feitos.
 */
export function handleMidSeasonSchoolSwitch(
  schools: School[],
  previousUserSchoolId: string | null | undefined,
  newUserSchoolId: string | null | undefined,
  seasonYear: number,
  currentMonthId: SeasonMonthId
): School[] {
  const fromDateIso = getMonthStartDateIso(seasonYear, currentMonthId);
  return schools.map((school) => {
    if (!isSchoolActive(school)) return school;

    // Preserva integralmente a nova escola do jogador (estágio, enredo, roteiro, etc.)
    if (newUserSchoolId && school.id === newUserSchoolId) {
      return normalizeSchoolEnredoLifecycle(school, seasonYear, {
        fromDateIso,
        preserveValidWithoutLifecycleAsAnnounced: false
      });
    }

    // Antiga escola do jogador passa à gestão do jogo preservando TODO o trabalho já realizado
    if (previousUserSchoolId && school.id === previousUserSchoolId && previousUserSchoolId !== newUserSchoolId) {
      const normalized = normalizeSchoolEnredoLifecycle(school, seasonYear, {
        fromDateIso,
        preserveValidWithoutLifecycleAsAnnounced: false
      });
      const lifecycle = normalized.enredoLifecycle;
      if (!lifecycle || lifecycle.stage === 'anunciado') {
        return normalized;
      }

      // Garante que etapas ainda não concluídas tenham datas >= fromDateIso (para não ficarem travadas ou todas no passado imediato)
      const adaptedSchedule = createStaggeredScheduleForSchool(normalized.id, seasonYear, fromDateIso);
      const mergedSchedule: EnredoScheduleDates = {
        researchDate:
          ENREDO_STAGE_ORDER[lifecycle.stage] >= ENREDO_STAGE_ORDER.em_pesquisa
            ? lifecycle.schedule.researchDate
            : adaptedSchedule.researchDate,
        developmentDate:
          ENREDO_STAGE_ORDER[lifecycle.stage] >= ENREDO_STAGE_ORDER.em_desenvolvimento
            ? lifecycle.schedule.developmentDate
            : adaptedSchedule.developmentDate,
        definitionDate:
          ENREDO_STAGE_ORDER[lifecycle.stage] >= ENREDO_STAGE_ORDER.definido_nao_anunciado
            ? lifecycle.schedule.definitionDate
            : adaptedSchedule.definitionDate,
        announcementDate: adaptedSchedule.announcementDate
      };

      return {
        ...normalized,
        enredoLifecycle: {
          ...lifecycle,
          schedule: mergedSchedule
        }
      };
    }

    return school;
  });
}

/**
 * Inscreve uma escola recém-criada ou reativada no meio da temporada no cronograma ativo.
 * Se ela já vier com um enredo criado manualmente pelo jogador (`hasCustomEnredo`), começa em
 * `definido_nao_anunciado` com sinopse aprovada (pronta para o jogador decidir quando anunciar).
 */
export function enrollSchoolInActiveSeason(
  school: School,
  seasonYear: number,
  currentMonthId: SeasonMonthId,
  options?: { keepExistingEnredoAsDraft?: boolean }
): School {
  const fromDateIso = getMonthStartDateIso(seasonYear, currentMonthId);
  const schedule = createStaggeredScheduleForSchool(school.id, seasonYear, fromDateIso);
  const hasCustom = Boolean(
    options?.keepExistingEnredoAsDraft &&
      school.currentEnredo?.title &&
      !isLegacyPlaceholderTitle(school.currentEnredo.title)
  );

  if (hasCustom) {
    return syncLegacyEnredoMirrors({
      ...school,
      enredoLifecycle: {
        seasonYear,
        stage: 'definido_nao_anunciado',
        schedule,
        synopsisApproved: true,
        researchStartedAt: fromDateIso,
        developmentStartedAt: fromDateIso,
        definedAt: fromDateIso,
        announcementNewsPublished: false
      }
    });
  }

  return initializeFreshSeasonLifecycle(school, seasonYear, fromDateIso);
}

/**
 * Verifica se avançar de `currentMonthId` para `targetMonthId` ultrapassa a data-limite de 31/07
 * (regra do Samba Manager) com a escola do jogador ainda sem enredo anunciado.
 */
export function needsJuly31PlayerWarning(
  userSchool: School | null | undefined,
  currentMonthId: SeasonMonthId,
  targetMonthId: SeasonMonthId
): boolean {
  if (!userSchool || !isSchoolActive(userSchool)) return false;
  if (isEnredoAnnounced(userSchool)) return false;

  const currentIdx = getMonthIndex(currentMonthId);
  const targetIdx = getMonthIndex(targetMonthId);
  const julyIdx = getMonthIndex('julho'); // 4

  // Cruza 31/07 quando estamos em março..julho (idx <= 4) e o destino é agosto..fevereiro (idx > 4)
  return currentIdx <= julyIdx && targetIdx > julyIdx;
}

/**
 * Retorna lembrete contextual para a escola do jogador durante o período de março a julho
 * (ou alerta de pendência caso tenha avançado além de 31/07 sem anunciar).
 */
export function getPlayerEnredoReminder(
  userSchool: School | null | undefined,
  currentMonthId: SeasonMonthId,
  seasonYear: number
): PlayerEnredoReminder | null {
  if (!userSchool || !isSchoolActive(userSchool)) return null;
  if (isEnredoAnnounced(userSchool)) return null;

  const stage = getSchoolEnredoStage(userSchool);
  const prepYear = getPrepYearForSeason(seasonYear);
  const deadlineLabel = `31/07/${prepYear}`;
  const monthIdx = getMonthIndex(currentMonthId);
  const canAnnounceNow = stage === 'definido_nao_anunciado' && Boolean(userSchool.currentEnredo?.title);

  if (monthIdx > getMonthIndex('julho')) {
    return {
      severity: 'urgent',
      title: 'Enredo ainda não anunciado oficialmente',
      message: canAnnounceNow
        ? `O prazo de referência do Samba Manager (${deadlineLabel}) já passou. Seu enredo "${userSchool.currentEnredo?.title}" está definido, mas ainda não foi anunciado à imprensa e ao público.`
        : `O prazo de referência do Samba Manager (${deadlineLabel}) já passou e sua escola ainda está em "${getEnredoStageLabel(stage)}". Defina e anuncie seu enredo no Barracão.`,
      deadlineLabel,
      canAnnounceNow
    };
  }

  if (currentMonthId === 'julho') {
    return {
      severity: 'urgent',
      title: `Último mês para anunciar o enredo (${deadlineLabel})`,
      message: canAnnounceNow
        ? `Pela regra do calendário do Samba Manager, todas as escolas anunciam seus enredos até ${deadlineLabel}. Seu projeto já está pronto — publique o anúncio oficial quando desejar.`
        : `Pela regra do calendário do Samba Manager, o anúncio de enredos vai até ${deadlineLabel}. Conclua a pesquisa/sinopse no Barracão e anuncie antes da virada para agosto.`,
      deadlineLabel,
      canAnnounceNow
    };
  }

  if (currentMonthId === 'maio' || currentMonthId === 'junho') {
    return {
      severity: 'warning',
      title: `Janela de anúncios em andamento (até ${deadlineLabel})`,
      message: canAnnounceNow
        ? `Seu enredo já está definido internamente. Você pode montar o roteiro de desfile e escolher o melhor momento até ${deadlineLabel} para anunciar.`
        : `Outras agremiações já estão avançando na pesquisa e anunciando seus temas. No Samba Manager, a janela de anúncios vai de 1º de março a ${deadlineLabel}.`,
      deadlineLabel,
      canAnnounceNow
    };
  }

  return {
    severity: 'info',
    title: `Planejamento do enredo para o Carnaval ${seasonYear}`,
    message: canAnnounceNow
      ? `Seu enredo está definido internamente e oculto das telas públicas até você clicar em "Anunciar Enredo Oficialmente".`
      : `Sua escola iniciou a temporada sem enredo definido. Pesquise, escolha ou crie o tema no Barracão e anuncie quando estiver pronto (prazo de referência do Samba Manager: ${deadlineLabel}).`,
    deadlineLabel,
    canAnnounceNow
  };
}

/**
 * Calcula estatísticas públicas de estágio das escolas ativas para exibição no Calendário/Resumo da Temporada.
 */
export function getEnredoLifecycleSummary(schools: School[]) {
  const active = schools.filter(isSchoolActive);
  const counts: Record<EnredoLifecycleStage, number> = {
    sem_enredo: 0,
    em_pesquisa: 0,
    em_desenvolvimento: 0,
    definido_nao_anunciado: 0,
    anunciado: 0
  };
  active.forEach((s) => {
    counts[getSchoolEnredoStage(s)] += 1;
  });
  return {
    totalActive: active.length,
    ...counts
  };
}
