/**
 * SambaFoot - O Brasfoot das Escolas de Samba
 * Simulador e Gerenciador de Carnaval Carioca
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  School,
  DivisionId,
  SchoolParadeScores,
  DivisionResult,
  YearHistory,
  NewsItem,
  DivisionStatesMap,
  CampeasParadeResult,
  QuesitoId,
  Enredo
} from './types/carnaval';
import { INITIAL_SCHOOLS, INITIAL_HISTORY, RESULTS_2026, HISTORICAL_CARNAVAL_RECORDS, getSchoolConsolidatedStats } from './data/carnavalData';
import { OFFICIAL_AVALIACAO_RECORDS_BY_SCHOOL } from './data/avaliacaoChampionsData';
import { OFFICIAL_GRUPO_E_RECORDS_BY_SCHOOL } from './data/grupoEChampionsData';
import { simulateParadeDuration } from './config/paradeConfig';
import { SimulationEngine } from './services/simulationEngine';
import { soundService } from './services/soundService';
import { cleanSchoolName } from './utils/schoolNameUtils';
import { sortSchools, sortInactiveSchoolsAlphabetically } from './utils/schoolSortingUtils';
import { PostParadeVenueImpact, VenueEconomyService } from './services/venueEconomyService';

import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { BarracaoView } from './components/BarracaoView';
import { EnsaiosView } from './components/EnsaiosView';
import { EquipeView, EquipeTabId } from './components/EquipeView';
import { FinancasView } from './components/FinancasView';
import { DesfileSimulator } from './components/DesfileSimulator';
import { ApuracaoView } from './components/ApuracaoView';
import { TabelaView } from './components/TabelaView';
import { GloriasView } from './components/GloriasView';
import { NewGameModal } from './components/NewGameModal';
import { StartScreenView } from './components/StartScreenView';
import { DesfileCampeasView } from './components/DesfileCampeasView';
import { SorteioOrdemView } from './components/SorteioOrdemView';
import { SpectatorSeasonOverview } from './components/SpectatorSeasonOverview';
import { criarNovoJogo } from './utils/novoJogo';
import {
  advanceEnredoLifecycleUpToDate,
  announcePlayerEnredo,
  applyOfficial2027EnredoIfAvailable,
  enrollSchoolInActiveSeason,
  EnredoAnnouncementEvent,
  getEnredoStageLabel,
  getMonthEndDateIso,
  getMonthIndex,
  getPrepYearForSeason,
  getSchoolEnredoStage,
  handleMidSeasonSchoolSwitch,
  isEnredoAnnounced,
  isLegacyPlaceholderTitle,
  needsJuly31PlayerWarning,
  normalizeSchoolEnredoLifecycle,
  SEASON_MONTH_ORDER
} from './services/enredoLifecycleService';
import { CarnavalSorteio, ParadeDay, PARADE_DAYS_ORDER, CarnavalQuesitosDrawState } from './types/sorteio';
import { SorteioEngine } from './services/sorteioEngine';
import { SeasonMonthId } from './types/seasonCycle';
import { SEASON_PERIODS, SeasonCycleService } from './services/seasonCycleService';
import { TemporadaCycleModal } from './components/TemporadaCycleModal';
import { LiesaRankingModal } from './components/LiesaRankingModal';
import { NoticiasPortalModal } from './components/NoticiasPortalModal';
import { HistoricoTransferenciasModal } from './components/HistoricoTransferenciasModal';
import { CarnavaisPassadosModal } from './components/CarnavaisPassadosModal';
import { GaleriaDosCampeoesModal } from './components/GaleriaDosCampeoesModal';
import { CarnavalescosRankingModal } from './components/CarnavalescosRankingModal';
import { InterpretesRankingModal } from './components/InterpretesRankingModal';
import { NewsService } from './services/newsService';
import { NewsArticle } from './types/news';
import { TransferMarketService } from './services/transferMarketService';
import { getCanonical2026Enredo, getCanonical2027Enredo } from './data/canonicalEnredosRegistry';
import { SaveGameModal } from './components/SaveGameModal';
import { SituacaoModal } from './components/SituacaoModal';
import { SituacoesService } from './services/situacoesService';
import { SaudeFinanceiraService } from './services/saudeFinanceiraService';
import { PatrociniosService } from './services/patrociniosService';
import { DesenvolvimentoQuesitosService } from './services/desenvolvimentoQuesitosService';
import { ObjetivosService } from './services/objetivosService';
import { RelatorioTemporadaService } from './services/relatorioTemporadaService';
import { SITUACAO_CATEGORIA_LABEL } from './types/situacoes';
import { saveManager } from './services/saveManager';
import { ParadeScriptService } from './services/paradeScriptService';
import { AlegoriaVisualService } from './services/alegoriaVisualService';
import { ThematicSponsorService } from './services/thematicSponsorService';
import { DemonstrativoFinanceiroService } from './services/demonstrativoFinanceiroService';
import { EscolasMirinsView, MirimSubTab } from './components/EscolasMirinsView';
import { MirimService } from './services/mirimService';
import { CreateMirimSchoolParams, MirimParadeSlotId, MirimSchool } from './types/mirim';
import { PavilhaoAtelieModal } from './components/PavilhaoAtelieModal';
import {
  pavilhaoStorageService,
  applyPavilhoesToSchools,
  StoredPavilhaoRecord
} from './services/pavilhaoStorageService';

import { Sparkles, Trophy, CheckCircle, AlertTriangle, Info, Dices, Lock, Calendar, ChevronRight } from 'lucide-react';

const STORAGE_KEY = 'sambamanager_save_v10';

// The 16 active schools in Grupo de Avaliação
const ACTIVE_AVALIACAO_IDS = new Set([
  'academicos_do_peixe',
  'concentra_imperial',
  'flor_da_mina',
  'gato_de_bonsucesso',
  'guardioes_da_capadocia',
  'imperio_da_penha',
  'imperio_da_resistencia',
  'imperio_ricardense',
  'independente_de_jacarepagua',
  'mocidade_de_inhauma',
  'mocidade_cidade_de_deus',
  'raca_rubro_negra',
  'renascer_de_nova_iguacu',
  'unidos_da_barra_da_tijuca',
  'unidos_da_vila_kennedy',
  'unidos_de_manguinhos'
]);

// Initial inactive / afastadas schools (including historical extinct schools)
const INITIAL_INACTIVE_SCHOOL_IDS = new Set([
  'imperio_bras_de_pina',
  'tpm_madureira',
  'amarelinho',
  'uniao_vaz_lobo',
  'imperio_petropolis',
  'sao_cristovao',
  'manguariba',
  'unidos_anil',
  'canarios_laranjeiras',
  'mocidade_louca_sao_cristovao',
  'cada_ano_sai_melhor',
  'tres_mosqueteiros',
  'depois_eu_digo',
  'azul_e_branco_salgueiro',
  'aprendizes_de_lucas',
  'recreio_de_ramos',
  'prazer_da_serrinha',
  'unidos_da_capela',
  'coracoes_unidos_jacarepagua',
  'flor_do_lins',
  'paz_e_amor',
  'tupy_bras_de_pina',
  'uniao_do_centenario',
  'unidos_do_indaia',
  'academicos_bento_ribeiro',
  'aprendizes_boca_do_mato',
  'independentes_cordovil',
  'independentes_do_rio',
  'unidos_bento_ribeiro',
  'unidos_do_salgueiro',
  'filhos_do_deserto',
  'indios_do_acau',
  'uniao_do_catete',
  'vai_se_quiser',
  'unidos_da_congonha',
  'aventureiros_da_matriz',
  'paraiso_das_baianas',
  'unidos_do_grajau',
  'floresta_do_andarai',
  'unidos_da_tamarineira',
  'unidos_do_pecado',
  'combinado_do_amor',
  'irmaos_unidos_do_catete',
  'coracoes_unidos_da_favela',
  'unidos_de_santo_amaro',
  'unidos_do_outeiro',
  'estrela_de_ouro',
  'unidos_de_cordovil',
  'unidos_do_itambi',
  'capricho_do_centenario',
  'unidos_dos_arcos',
  'paraiso_do_grotao',
  'mocidade_de_um_paraiso',
  'vitoria_de_bento_ribeiro',
  'unidos_dos_telegrafos',
  'trovadores_do_maracana',
  'uniao_dos_casados',
  'unidos_de_campo_grande',
  'recreio_de_inhauma',
  'unidos_do_morro_azul',
  'uniao_da_piedade',
  'unidos_da_piedade',
  'aprendizes_da_penha_circular',
  'independentes_de_mesquita',
  'universitaria_de_rocha_miranda',
  'alem_do_horizonte',
  'unidos_da_favela',
  'alunos_da_penha_circular',
  'imperio_de_bonsucesso',
  'independentes_de_turiacu',
  'unidos_do_coqueiro',
  'em_cima_da_hora_catumbi',
  'embaixadores_sao_joao_meriti',
  'nao_e_o_que_dizem',
  'unidos_do_jacare',
  'guarani_de_realengo',
  'fiquei_firme',
  'uniao_de_sampaio',
  'unidos_de_terra_nova',
  'unidos_de_riachuelo',
  'paraiso_da_floresta',
  'prazer_da_mocidade',
  'unidos_de_turiacu',
  'voz_do_orion',
  'uniao_do_realengo',
  'de_nos_ninguem_esquece',
  'coracoes_da_liberdade',
  'uniao_dos_topazios',
  'unidos_da_barao_de_petropolis',
  'unidos_da_lagoa',
  'sem_voce_vivo_bem',
  'imperio_do_samba',
  'orgulho_de_cordovil',
  'imperio_da_colina',
  'paraiso_da_mocidade',
  'unidos_do_engenho_velho',
  'unidos_de_bras_de_pina',
  'unidos_de_cavalcante',
  'mocidade_de_cachambi',
  'inimigos_da_tristeza',
  'unidos_do_castelo',
  'grbc_birita_mas_nao_cai',
  'ccbc_vai_barrar_nunca',
  'grbc_uniao_da_ponte',
  'gres_renascer_de_vaz_lobo',
  'grbc_imperio_do_gramacho',
  'gres_unidos_dos_bandeirantes',
  'grbc_bloco_do_barriga',
  'grbc_novo_horizonte',
  'grbc_cometas_do_bispo',
  'grbc_unidos_do_alto_da_boa_vista',
  'gres_independente_de_nova_america',
  'bccr_raizes_da_tijuca',
  'grbcc_resistentes_da_lapa',
  'grbc_amigos_de_tingua',
  'grbc_mocidade_unida_da_mineira',
  'grbc_bloco_do_china',
  'grbc_diamante',
  'grbc_quilombo_da_baixada',
  'grbc_uniao_da_zona_sul',
  'grbc_raizes_do_favo_de_acari',
  'bc_republiqueta_da_folia',
  'grbc_unidos_da_grota',
  'grbc_gigante_dos_mares',
  'lira_do_amor',
  'unidos_do_catete',
  'escalao_de_tupa',
  'cenaculo_do_samba',
  'aprendizes_de_copacabana',
  'academicos_da_gavea',
  'deixa_malhar',
  'papagaio_linguarudo',
  'unidos_do_tuiuti',
  'paraiso_de_anchieta',
  'uniao_de_colegio',
  'flor_da_infancia_bras_de_pina',
  'uniao_barao_da_gamboa',
  'unidos_da_mangueira',
  'ultima_hora',
  'uniao_parada_de_lucas',
  'uniao_da_mocidade',
  'unidos_de_rocha_miranda',
  'rainha_das_pretas',
  'uniao_de_madureira',
  'uniao_entre_nos',
  'paraiso_de_campo_grande',
  'na_hora_e_que_se_ve',
  'mocidade_unidos_do_riachuelo',
  'depois_te_explico',
  'uniao_do_uruguai',
  'de_mim_ninguem_se_lembra',
  'para_o_ano_sai_melhor',
  'fale_quem_quizer',
  'uniao_do_sape',
  'unidos_da_saude',
  'filhos_de_ninguem',
  'uniao_do_amor',
  'capricho_do_engenho_novo',
  'e_assim_que_nos_queremos',
  'e_o_que_se_ve',
  'amizade_do_realengo',
  'estrela_da_tijuca',
  'nos_nao_somos_la_essas_coisas',
  'podia_ser_pior',
  'principes_da_floresta',
  'sport_club_guarany',
  'escola_tuiuti',
  'segunda_linha_do_estacio',
  'unidos_da_vila_sao_luis',
  'unidos_do_barao',
  'imperio_de_jacarepagua',
  'recreio_de_rocha_miranda',
  'independentes_da_serra',
  'unidos_do_leme',
  'verde_e_amarelo',
  'recreio_da_mocidade',
  'imperio_do_grotao',
  'unidos_da_mocidade',
  'uniao_do_cruzeiro',
  'unidos_de_santo_antonio',
  'unidos_do_arapa',
  'baianinhas_brasileiras',
  'manda_quem_pode',
  'paraiso_das_morenas',
  'uniao_de_bras_de_pina',
  'azul_e_branco_de_bonsucesso',
  'uniao_primeira',
  'boemios_do_andarai',
  'imperio_do_andarai',
  'unidos_de_tomas_coelho',
  'unidos_do_iraja',
  'imperio_de_campo_grande',
  'coracao_das_morenas',
  'inferno_verde',
  'unidos_da_zona_sul',
  'unidos_do_eden',
  'sai_quem_pode',
  'academicos_do_engenho_de_dentro',
  'academicos_de_bonsucesso',
  'uniao_do_jacarezinho',
  'paz_musica_e_alegria',
  'paraiso_de_santa_teresa',
  'boa_uniao_de_coelho_da_rocha'
]);

function sanitizeSchoolsData(
  loadedSchools: School[],
  activeUserSchoolId?: string | null,
  savedYear: number = 2027
): School[] {
  const loadedIds = new Set(loadedSchools.map((s) => s.id));
  const missingFromInitial = INITIAL_SCHOOLS.filter((s) => !loadedIds.has(s.id));
  const fullSchoolList = [...loadedSchools, ...missingFromInitial];

  const processedSchools = fullSchoolList.map((s) => {
    // In-game achievements are strictly from 2027 onwards (up to 2026 are historical)
    const existingAchievements = (s.honors?.inGameAchievements || []).filter((a) => a.year >= 2027);

    const historicalBaseline = HISTORICAL_CARNAVAL_RECORDS[s.id] || {
      championshipsEspecial: 0,
      runnerUpsEspecial: 0,
      championshipsOuro: 0,
      runnerUpsOuro: 0,
      championshipsPrata: 0,
      runnerUpsPrata: 0,
      championshipsBronze: 0,
      runnerUpsBronze: 0,
      championshipsAvaliacao: 0,
      runnerUpsAvaliacao: 0
    };

    const initialSchool = INITIAL_SCHOOLS.find((init) => init.id === s.id);

    // Determine inactive state cleanly:
    // Respect explicit inactive flag if defined in saved school; otherwise use initial baseline.
    let isInactive = false;
    if (s.isInactive !== undefined || (s as any).inactive !== undefined) {
      isInactive = Boolean(s.isInactive || (s as any).inactive);
    } else if (INITIAL_INACTIVE_SCHOOL_IDS.has(s.id)) {
      isInactive = true;
    } else {
      isInactive = Boolean(initialSchool?.isInactive || initialSchool?.inactive);
    }

    const avaRecord = OFFICIAL_AVALIACAO_RECORDS_BY_SCHOOL[s.id];
    const grupoERecord = OFFICIAL_GRUPO_E_RECORDS_BY_SCHOOL[s.id];

    const initialStaff = initialSchool?.staff;
    const isPlayerSchool = activeUserSchoolId ? s.id === activeUserSchoolId : false;
    const finalStaff = initialStaff
      ? isPlayerSchool
        ? { ...initialStaff, ...s.staff }
        : { ...initialStaff }
      : s.staff;

    // Quando uma escola inicialmente inativa ou um Bloco FBCERJ já foi reativada/convertida no save (!isInactive),
    // preservamos sua nova denominação (G.R.E.S.), razão social, federação (SUPERLIGA) e limpamos suspensionReason/inactiveReason.
    const wasInitiallyInactive = Boolean(initialSchool?.isInactive || initialSchool?.inactive || INITIAL_INACTIVE_SCHOOL_IDS.has(s.id));
    const isReactivatedFromInitial = Boolean(initialSchool && wasInitiallyInactive && !isInactive);

    const updatedSchool: School = {
      ...s,
      staff: finalStaff,
      ...(initialSchool
        ? {
            name: initialSchool.name,
            shortName: initialSchool.shortName,
            calledName: initialSchool.calledName,
            abbreviation: initialSchool.abbreviation,
            denomination: isReactivatedFromInitial ? (s.denomination || 'G.R.E.S.') : initialSchool.denomination,
            corporateName: isReactivatedFromInitial ? (s.corporateName || initialSchool.corporateName) : initialSchool.corporateName,
            nickname: initialSchool.nickname,
            motto: initialSchool.motto,
            colors: initialSchool.colors,
            colorsDescription: initialSchool.colorsDescription,
            foundationYear: initialSchool.foundationYear,
            foundationDate: initialSchool.foundationDate,
            symbol: initialSchool.symbol,
            mascot: initialSchool.mascot,
            neighborhood: initialSchool.neighborhood,
            city: initialSchool.city,
            isBlocoCarnavalesco: isReactivatedFromInitial ? false : initialSchool.isBlocoCarnavalesco,
            blocoOriginalDenomination: initialSchool.blocoOriginalDenomination,
            federation: isReactivatedFromInitial ? (s.federation || 'SUPERLIGA') : initialSchool.federation,
            paradeVenue: initialSchool.paradeVenue,
            suspensionReason: isInactive ? (s.suspensionReason || initialSchool.suspensionReason) : undefined,
            inactiveReason: isInactive ? (s.inactiveReason || initialSchool.inactiveReason) : undefined
          }
        : {
            suspensionReason: isInactive ? s.suspensionReason : undefined,
            inactiveReason: isInactive ? s.inactiveReason : undefined
          }),
      isInactive,
      inactive: isInactive,
      relegationsEspecial: historicalBaseline.relegationsEspecial || 0,
      especialRelegationYears: historicalBaseline.especialRelegationYears || [],
      rebaixamentosEspecial: historicalBaseline.rebaixamentosEspecial || 0,
      rebaixamentosEspecialAnos: historicalBaseline.rebaixamentosEspecialAnos || [],
      honors: {
        ...s.honors,
        historicalEspecialTitles: historicalBaseline.championshipsEspecial,
        historicalEspecialYears: historicalBaseline.especialYears || [],
        historicalEspecialRunnerUps: historicalBaseline.runnerUpsEspecial,
        historicalEspecialRunnerUpYears: historicalBaseline.especialRunnerUpYears || [],
        historicalEspecialRelegations: historicalBaseline.relegationsEspecial || 0,
        historicalEspecialRelegationYears: historicalBaseline.especialRelegationYears || [],
        historicalOuroTitles: historicalBaseline.championshipsOuro,
        historicalOuroYears: historicalBaseline.ouroYears || [],
        historicalOuroRunnerUps: historicalBaseline.runnerUpsOuro,
        historicalOuroRunnerUpYears: historicalBaseline.ouroRunnerUpYears || [],
        historicalPrataTitles: historicalBaseline.championshipsPrata || 0,
        historicalPrataYears: historicalBaseline.prataYears || [],
        historicalPrataRunnerUps: historicalBaseline.runnerUpsPrata || 0,
        historicalPrataRunnerUpYears: historicalBaseline.prataRunnerUpYears || [],
        historicalBronzeTitles: historicalBaseline.championshipsBronze || 0,
        historicalBronzeYears: historicalBaseline.bronzeYears || [],
        historicalBronzeRunnerUps: historicalBaseline.runnerUpsBronze || 0,
        historicalAvaliacaoTitles: avaRecord ? avaRecord.titles : (s.honors?.historicalAvaliacaoTitles || 0),
        historicalAvaliacaoYears: avaRecord ? avaRecord.titleYears : (s.honors?.historicalAvaliacaoYears || []),
        historicalAvaliacaoRunnerUps: avaRecord ? avaRecord.runnerUps : (s.honors?.historicalAvaliacaoRunnerUps || 0),
        historicalAvaliacaoRunnerUpYears: avaRecord ? avaRecord.runnerUpYears : (s.honors?.historicalAvaliacaoRunnerUpYears || []),
        historicalGrupoETitles: grupoERecord ? grupoERecord.titles : (s.honors?.historicalGrupoETitles || 0),
        historicalGrupoEYears: grupoERecord ? grupoERecord.titleYears : (s.honors?.historicalGrupoEYears || []),
        historicalGrupoERunnerUps: grupoERecord ? grupoERecord.runnerUps : (s.honors?.historicalGrupoERunnerUps || 0),
        historicalGrupoERunnerUpYears: grupoERecord ? grupoERecord.runnerUpYears : (s.honors?.historicalGrupoERunnerUpYears || []),
        inGameAchievements: existingAchievements
      }
    };

    const cons = getSchoolConsolidatedStats(updatedSchool);
    return {
      ...updatedSchool,
      championshipsEspecial: cons.totalEspecialTitles,
      runnerUpsEspecial: cons.totalEspecialVices,
      championshipsOuro: cons.totalOuroTitles,
      runnerUpsOuro: cons.totalOuroVices,
      championshipsPrata: cons.totalPrataTitles,
      runnerUpsPrata: cons.totalPrataVices,
      championshipsBronze: cons.totalBronzeTitles,
      runnerUpsBronze: cons.totalBronzeVices,
      championshipsAvaliacao: cons.totalAvaliacaoTitles,
      runnerUpsAvaliacao: cons.totalAvaliacaoVices,
      championshipsGrupoE: cons.totalGrupoETitles,
      runnerUpsGrupoE: cons.totalGrupoEVices
    };
  });

  // Normaliza o ciclo de enredos preservando saves legados e novos saves sem pré-gerar enredos antecipadamente
  return processedSchools.map((school) => {
    if (school.isInactive || (school as any).inactive) {
      return {
        ...school,
        currentEnredo: undefined,
        enredoLifecycle: undefined,
        enredo: undefined,
        tituloEnredo: undefined,
        temaEnredo: undefined,
        sinopseEnredo: undefined,
        complexidadeEnredo: undefined
      };
    }

    const targetYear = savedYear || (school as any).currentYear || 2027;
    const normalizedCustomScript = school.customParadeScript
      ? ParadeScriptService.normalizeParadeScript(school.customParadeScript)
      : undefined;

    const baseSchool: School = {
      ...school,
      customParadeScript: normalizedCustomScript,
      suspensionReason: undefined,
      inactiveReason: undefined
    };

    const isPlayerSchool = Boolean(activeUserSchoolId && school.id === activeUserSchoolId);
    const hasPlayerCustomEnredo = Boolean(
      normalizedCustomScript ||
      school.enredoLifecycle ||
      school.currentEnredo?.researchDossier ||
      (school.currentEnredo?.id && !school.currentEnredo.id.startsWith(`enr_${school.id}_`))
    );
    const canonical2027 = getCanonical2027Enredo(school.id, school.name);
    const canonical = getCanonical2026Enredo(school.id, school.name);

    // Enredos oficiais de 2027 (Grupo Especial): garante carregamento no início do jogo e em saves de 2027
    // sem sobrescrever projetos customizados criados manualmente pelo jogador em sua própria escola.
    if (canonical2027 && targetYear === 2027) {
      const alreadyOfficial2027 =
        school.currentEnredo?.id === `enr_official_2027_${school.id}` &&
        school.currentEnredo?.title === canonical2027.title;

      const playerCustomizedOwnEnredo = Boolean(
        isPlayerSchool &&
        school.currentEnredo?.title &&
        !isLegacyPlaceholderTitle(school.currentEnredo.title) &&
        !school.currentEnredo.id?.startsWith(`enr_${school.id}_2026`) &&
        !school.currentEnredo.id?.startsWith('enr_official_2027_')
      );

      if (alreadyOfficial2027) {
        const expectedSynopsis = canonical2027.synopsis || school.currentEnredo?.synopsis || '';
        const expectedThemeType = (canonical2027.themeType || school.currentEnredo?.themeType || 'Cultural') as any;
        if (
          school.currentEnredo?.synopsis !== expectedSynopsis ||
          school.currentEnredo?.themeType !== expectedThemeType
        ) {
          return normalizeSchoolEnredoLifecycle(
            {
              ...baseSchool,
              currentEnredo: {
                ...school.currentEnredo!,
                synopsis: expectedSynopsis,
                themeType: expectedThemeType
              }
            },
            2027
          );
        }
      } else if (!playerCustomizedOwnEnredo) {
        const appliedOfficial = applyOfficial2027EnredoIfAvailable(baseSchool, 2027);
        if (appliedOfficial) {
          return appliedOfficial;
        }
      }
    }

    // Preserva enredo canônico histórico de 2026 somente quando o save está no ano de 2026 sem projeto próprio
    if (canonical && targetYear === 2026 && !hasPlayerCustomEnredo) {
      return normalizeSchoolEnredoLifecycle(
        {
          ...baseSchool,
          currentEnredo: {
            id: `enr_${school.id}_2026`,
            title: canonical.title,
            synopsis: canonical.synopsis || school.currentEnredo?.synopsis || '',
            themeType: canonical.themeType || school.currentEnredo?.themeType || 'Cultural',
            qualityBoost: school.currentEnredo?.qualityBoost || 11,
            cost: school.currentEnredo?.cost || 130000,
            proponent: school.currentEnredo?.proponent || 'Carnavalesco',
            researchDossier: school.currentEnredo?.researchDossier
          }
        },
        targetYear,
        { preserveValidWithoutLifecycleAsAnnounced: true }
      );
    }

    return normalizeSchoolEnredoLifecycle(baseSchool, targetYear, {
      preserveValidWithoutLifecycleAsAnnounced: true
    });
  });
}

function sanitizeHistoryData(loadedHistory: YearHistory[]): YearHistory[] {
  let list = loadedHistory;
  const has2026 = list.some((h) => h.year === 2026);
  if (!has2026 && INITIAL_HISTORY.length > 0) {
    list = [...INITIAL_HISTORY, ...list];
  }
  return list.map((h) => {
    if (h.year === 2026 && (!h.schoolEnredos || Object.keys(h.schoolEnredos).length === 0)) {
      return {
        ...h,
        schoolEnredos: INITIAL_HISTORY[0]?.schoolEnredos || {}
      };
    }
    return h;
  });
}

export default function App() {
  const [schools, setSchools] = useState<School[]>(() => {
    if (typeof window !== 'undefined') {
      const saved =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem('sambamanager_save_v8') ||
        localStorage.getItem('sambamanager_save_v7');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.schools && parsed.schools.length > 0) {
            return sanitizeSchoolsData(parsed.schools, parsed.userSchoolId, parsed.currentYear || 2027);
          }
        } catch {}
      }
    }
    const novoJogo = criarNovoJogo('');
    return sanitizeSchoolsData(novoJogo.escolas as School[], null, 2027);
  });

  const [currentYear, setCurrentYear] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.currentYear) return parsed.currentYear;
        } catch {}
      }
    }
    return 2027;
  });

  const [userSchoolId, setUserSchoolId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.userSchoolId ?? null;
        } catch {}
      }
    }
    return null;
  });

  const [isSpectatorMode, setIsSpectatorMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return !!parsed.isSpectatorMode;
        } catch {}
      }
    }
    return false;
  });

  const [managerName, setManagerName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.managerName || 'Diretor Presidente';
        } catch {}
      }
    }
    return 'Diretor Presidente';
  });

  // Start Screen Control: Always launch on start screen with school selection or spectator mode!
  const [isGameStarted, setIsGameStarted] = useState<boolean>(false);
  const [startScreenInitialMode, setStartScreenInitialMode] = useState<'manage' | 'create' | 'spectator'>('manage');

  const [history, setHistory] = useState<YearHistory[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('sambamanager_save_v4') || localStorage.getItem('sambamanager_save_v3');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.history && parsed.history.length > 0) {
            return sanitizeHistoryData(parsed.history);
          }
        } catch {}
      }
    }
    return INITIAL_HISTORY;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [gloriasSelectedSchoolId, setGloriasSelectedSchoolId] = useState<string | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [isNewGameModalOpen, setIsNewGameModalOpen] = useState<boolean>(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState<boolean>(false);

  // Parade Scores & Apuração persistent states
  const DEFAULT_DIVISION_STATES: DivisionStatesMap = {
    especial: { hasStarted: false, quesitoIdx: 0, judgeIdx: 0, schoolIdx: 0, isCompleted: false },
    ouro: { hasStarted: false, quesitoIdx: 0, judgeIdx: 0, schoolIdx: 0, isCompleted: false },
    prata: { hasStarted: false, quesitoIdx: 0, judgeIdx: 0, schoolIdx: 0, isCompleted: false },
    bronze: { hasStarted: false, quesitoIdx: 0, judgeIdx: 0, schoolIdx: 0, isCompleted: false },
    avaliacao: { hasStarted: false, quesitoIdx: 0, judgeIdx: 0, schoolIdx: 0, isCompleted: false }
  };

  const [especialScores, setEspecialScores] = useState<SchoolParadeScores[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.especialScores) && parsed.especialScores.length > 0) {
            const completedIds = Array.isArray(parsed.completedParadeSchoolIds)
              ? new Set<string>(parsed.completedParadeSchoolIds)
              : new Set<string>();
            // Migração: saves antigos podiam conter notas pré-simuladas.
            // Só restauramos notas de escolas cujo desfile já foi concluído.
            return parsed.especialScores.filter((score: SchoolParadeScores) => completedIds.has(score.schoolId));
          }
        } catch {}
      }
    }
    return [];
  });

  const [ouroScores, setOuroScores] = useState<SchoolParadeScores[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.ouroScores) && parsed.ouroScores.length > 0) {
            const completedIds = Array.isArray(parsed.completedParadeSchoolIds)
              ? new Set<string>(parsed.completedParadeSchoolIds)
              : new Set<string>();
            // Migração: saves antigos podiam conter notas pré-simuladas.
            // Só restauramos notas de escolas cujo desfile já foi concluído.
            return parsed.ouroScores.filter((score: SchoolParadeScores) => completedIds.has(score.schoolId));
          }
        } catch {}
      }
    }
    return [];
  });

  const [prataScores, setPrataScores] = useState<SchoolParadeScores[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.prataScores) && parsed.prataScores.length > 0) {
            const completedIds = Array.isArray(parsed.completedParadeSchoolIds)
              ? new Set<string>(parsed.completedParadeSchoolIds)
              : new Set<string>();
            // Migração: saves antigos podiam conter notas pré-simuladas.
            // Só restauramos notas de escolas cujo desfile já foi concluído.
            return parsed.prataScores.filter((score: SchoolParadeScores) => completedIds.has(score.schoolId));
          }
        } catch {}
      }
    }
    return [];
  });

  const [bronzeScores, setBronzeScores] = useState<SchoolParadeScores[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.bronzeScores) && parsed.bronzeScores.length > 0) {
            const completedIds = Array.isArray(parsed.completedParadeSchoolIds)
              ? new Set<string>(parsed.completedParadeSchoolIds)
              : new Set<string>();
            // Migração: saves antigos podiam conter notas pré-simuladas.
            // Só restauramos notas de escolas cujo desfile já foi concluído.
            return parsed.bronzeScores.filter((score: SchoolParadeScores) => completedIds.has(score.schoolId));
          }
        } catch {}
      }
    }
    return [];
  });

  const [avaliacaoScores, setAvaliacaoScores] = useState<SchoolParadeScores[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.avaliacaoScores) && parsed.avaliacaoScores.length > 0) {
            const completedIds = Array.isArray(parsed.completedParadeSchoolIds)
              ? new Set<string>(parsed.completedParadeSchoolIds)
              : new Set<string>();
            // Migração: saves antigos podiam conter notas pré-simuladas.
            // Só restauramos notas de escolas cujo desfile já foi concluído.
            return parsed.avaliacaoScores.filter((score: SchoolParadeScores) => completedIds.has(score.schoolId));
          }
        } catch {}
      }
    }
    return [];
  });

  const [hasParadeResults, setHasParadeResults] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (typeof parsed.hasParadeResults === 'boolean') {
            return parsed.hasParadeResults;
          }
        } catch {}
      }
    }
    return false;
  });

  const [completedParadeSchoolIds, setCompletedParadeSchoolIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.completedParadeSchoolIds)) {
            return parsed.completedParadeSchoolIds;
          }
        } catch {}
      }
    }
    return [];
  });

  const [divisionStates, setDivisionStates] = useState<DivisionStatesMap>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.divisionStates && typeof parsed.divisionStates === 'object') {
            return parsed.divisionStates;
          }
        } catch {}
      }
    }
    return DEFAULT_DIVISION_STATES;
  });

  const [campeasParadeResults, setCampeasParadeResults] = useState<Record<string, CampeasParadeResult>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.campeasParadeResults && typeof parsed.campeasParadeResults === 'object') {
            return parsed.campeasParadeResults;
          }
        } catch {}
      }
    }
    return {};
  });

  const [sorteio, setSorteio] = useState<CarnavalSorteio>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const yr = parsed.currentYear || 2027;
          if (parsed.sorteio && parsed.sorteio.year === yr) {
            return parsed.sorteio;
          }
        } catch {}
      }
    }
    return SorteioEngine.createInitialSorteio(currentYear);
  });

  // Escolas de Samba Mirins (categoria de base • gestão LIESA • não julgadas)
  const [mirimSchools, setMirimSchools] = useState<MirimSchool[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const yr = parsed.currentYear || 2027;
          return MirimService.sanitizeMirimSchools(parsed.mirimSchools, schools, yr);
        } catch {}
      }
    }
    return MirimService.sanitizeMirimSchools(undefined, schools, currentYear);
  });

  // Rastreador de temporadas no Grupo Especial sem escola mirim (regra obrigatória de até 2 anos)
  const [especialWithoutMirimTracker, setEspecialWithoutMirimTracker] = useState<Record<string, number>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.especialWithoutMirimTracker && typeof parsed.especialWithoutMirimTracker === 'object') {
            return parsed.especialWithoutMirimTracker;
          }
        } catch {}
      }
    }
    return {};
  });

  // Sub-aba inicial ao abrir Escolas Mirins (ex: ir direto para a programação de desfiles na Sapucaí)
  const [mirinsInitialSubTab, setMirinsInitialSubTab] = useState<MirimSubTab>('catalogo');
  const [equipeInitialTab, setEquipeInitialTab] = useState<EquipeTabId>('comissao');

  const completedMirimParadesCount = useMemo(
    () => mirimSchools.filter((m) => m.paradeSchedule?.completed).length,
    [mirimSchools]
  );
  const isAllMirimParadesCompleted = useMemo(
    () => mirimSchools.length > 0 && completedMirimParadesCount >= mirimSchools.length,
    [mirimSchools.length, completedMirimParadesCount]
  );

  // Ensure sorteio matches currentYear
  useEffect(() => {
    if (!sorteio || sorteio.year !== currentYear) {
      setSorteio(SorteioEngine.createInitialSorteio(currentYear));
    }
  }, [currentYear, sorteio]);

  // Verifica se o sorteio de todas as divisões foi concluído
  const isSorteioDone = Boolean(
    sorteio?.isCompleted ||
    (sorteio?.divisions &&
      sorteio.divisions.especial?.isCompleted &&
      sorteio.divisions.ouro?.isCompleted &&
      sorteio.divisions.prata?.isCompleted &&
      sorteio.divisions.bronze?.isCompleted &&
      sorteio.divisions.avaliacao?.isCompleted)
  );

  // Sorteio da Ordem de Leitura dos Quesitos e Critérios de Desempate (LIESA -> LIGA-RJ -> Superliga)
  const [quesitosDraw, setQuesitosDraw] = useState<CarnavalQuesitosDrawState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const yr = parsed.currentYear || 2027;
          if (parsed.quesitosDraw && parsed.quesitosDraw.year === yr) {
            return parsed.quesitosDraw;
          }
        } catch {}
      }
    }
    return SorteioEngine.createInitialQuesitosDraw(currentYear);
  });

  // Ensure quesitosDraw matches currentYear
  useEffect(() => {
    if (!quesitosDraw || quesitosDraw.year !== currentYear) {
      setQuesitosDraw(SorteioEngine.createInitialQuesitosDraw(currentYear));
    }
  }, [currentYear, quesitosDraw]);

  // Ciclo da Temporada (Passagem de Tempo de Março a Fevereiro)
  const [currentSeasonMonth, setCurrentSeasonMonth] = useState<SeasonMonthId>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.currentSeasonMonth) return parsed.currentSeasonMonth;
        } catch {}
      }
    }
    return 'marco';
  });

  const [isSeasonCycleModalOpen, setIsSeasonCycleModalOpen] = useState<boolean>(false);
  const [pendingJuly31Advance, setPendingJuly31Advance] = useState<{
    targetMonth: SeasonMonthId;
    targetTab?: string;
    isMultiStep: boolean;
  } | null>(null);

  // Sistema de Imprensa Carioca e Notícias (Folia News / Voz da Passarela)
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(() => {
    return NewsService.loadNews(currentYear, schools);
  });

  // Ateliê de Pavilhões Bordados (Upload + Versão Artesanal por Escola)
  const [isPavilhaoModalOpen, setIsPavilhaoModalOpen] = useState<boolean>(false);
  const [pavilhaoModalSchoolId, setPavilhaoModalSchoolId] = useState<string | null>(null);

  // Notifications Toast
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: 'info' | 'success' | 'warning' | 'alert';
  } | null>(null);

  // News ticker
  const [news, setNews] = useState<NewsItem[]>([
    {
      id: 'news_1',
      year: 2027,
      title: 'Abertura Oficial do Samba Manager • Carnaval 2027!',
      body: 'Os barracões do Especial, os terreiros da Série Ouro, a vibrante Série Prata, a disputadíssima Série Bronze e o Grupo de Avaliação dão a largada para o Carnaval 2027!',
      type: 'info',
      date: 'Hoje'
    },
    {
      id: 'news_2',
      year: 2027,
      title: 'Pirâmide do Carnaval com 5 Divisões e Grupo de Avaliação',
      body: 'Consulte os títulos históricos e a dinâmica de acessos, rebaixamentos e o processo de afastamento no Grupo de Avaliação. Todas as novas honras serão eternizadas!',
      type: 'info',
      date: 'Ontem'
    }
  ]);

  // Sync audio service flags
  useEffect(() => {
    soundService.setVoiceEnabled(voiceEnabled);
  }, [voiceEnabled]);

  useEffect(() => {
    soundService.setSoundEffectsEnabled(sfxEnabled);
  }, [sfxEnabled]);

  const isSchoolActive = useCallback((s: School) => !s.isInactive && !s.inactive, []);
  const isSchoolInactive = useCallback((s: School) => Boolean(s.isInactive || s.inactive), []);

  // Show Toast
  const showToast = useCallback((text: string, type: 'info' | 'success' | 'warning' | 'alert' = 'info') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  }, []);

  // IMPORTANTE: não pré-simular notas aqui.
  // As notas são criadas pelo handleRecordParadeTime(), no momento em que cada desfile termina.
  // Esta função permanece somente por compatibilidade com a prop antiga da DashboardView.
  const generateScores = useCallback(() => {
    showToast('As notas serão geradas individualmente quando os desfiles forem concluídos.', 'info');
  }, [showToast]);

  // Hidratar pavilhões bordados persistidos no IndexedDB ao inicializar
  useEffect(() => {
    let active = true;
    pavilhaoStorageService.getAllPavilhoesMap().then((map) => {
      if (!active || Object.keys(map).length === 0) return;
      setSchools((prev) => applyPavilhoesToSchools(prev, map));
    });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenPavilhaoAtelie = useCallback(
    (schoolId?: string | null) => {
      setPavilhaoModalSchoolId(schoolId || userSchoolId || null);
      if (isGameStarted) {
        setActiveTab('pavilhoes');
      } else {
        setIsPavilhaoModalOpen(true);
      }
    },
    [userSchoolId, isGameStarted]
  );

  const handleOpenSchoolInGlorias = useCallback((schoolId: string) => {
    setGloriasSelectedSchoolId(schoolId);
    setActiveTab('glorias');
  }, []);

  const handleSaveSchoolPavilhao = useCallback(
    async (record: StoredPavilhaoRecord) => {
      await pavilhaoStorageService.savePavilhao(record);
      setSchools((prev) =>
        prev.map((s) =>
          s.id === record.schoolId
            ? {
                ...s,
                customPavilhaoOriginal: record.originalDataUrl,
                customPavilhaoEmbroidered: record.embroideredDataUrl,
                customPavilhaoStyle: record.style,
                customPavilhaoActiveView: record.activeView,
                customPavilhaoUpdatedAt: record.updatedAt
              }
            : s
        )
      );
      const target = schools.find((s) => s.id === record.schoolId);
      showToast(
        `Pavilhão bordado de ${target ? cleanSchoolName(target) : 'escola'} salvo com sucesso!`,
        'success'
      );
    },
    [schools, showToast]
  );

  const handleRemoveSchoolPavilhao = useCallback(
    async (schoolId: string) => {
      await pavilhaoStorageService.removePavilhao(schoolId);
      setSchools((prev) =>
        prev.map((s) =>
          s.id === schoolId
            ? {
                ...s,
                customPavilhaoOriginal: undefined,
                customPavilhaoEmbroidered: undefined,
                customPavilhaoStyle: undefined,
                customPavilhaoActiveView: undefined,
                customPavilhaoUpdatedAt: undefined
              }
            : s
        )
      );
      const target = schools.find((s) => s.id === schoolId);
      showToast(
        `Pavilhão personalizado de ${target ? cleanSchoolName(target) : 'escola'} removido.`,
        'info'
      );
    },
    [schools, showToast]
  );

  // Save game state to localStorage
  // Serialização do estado global do jogo para persistência
  const currentGameState = useMemo(() => ({
    schools,
    currentYear,
    userSchoolId,
    isSpectatorMode,
    managerName,
    history,
    completedParadeSchoolIds,
    especialScores,
    ouroScores,
    prataScores,
    bronzeScores,
    avaliacaoScores,
    hasParadeResults,
    divisionStates,
    campeasParadeResults,
    sorteio,
    quesitosDraw,
    currentSeasonMonth,
    mirimSchools,
    especialWithoutMirimTracker
  }), [
    schools,
    currentYear,
    userSchoolId,
    isSpectatorMode,
    managerName,
    history,
    completedParadeSchoolIds,
    especialScores,
    ouroScores,
    prataScores,
    bronzeScores,
    avaliacaoScores,
    hasParadeResults,
    divisionStates,
    campeasParadeResults,
    sorteio,
    quesitosDraw,
    currentSeasonMonth,
    mirimSchools,
    especialWithoutMirimTracker
  ]);

  // Metadados enriquecidos para identificação nos slots de save do Dexie.js
  const currentSaveMetadata = useMemo(() => {
    const userSchool = schools.find((s) => s.id === userSchoolId);
    const periodName = SeasonCycleService.getPeriod(currentSeasonMonth)?.name || 'Temporada';
    const schoolName = userSchool?.name || (isSpectatorMode ? 'Modo Observador' : 'Sem Agremiação');
    const divisionName = userSchool
      ? userSchool.division.toUpperCase()
      : isSpectatorMode
      ? 'OBSERVADOR'
      : 'LIVRE';

    return {
      title: `${schoolName} • ${currentYear}`,
      schoolName,
      year: currentYear,
      division: divisionName,
      month: periodName,
      summary: `${schoolName} (${divisionName}) • Temporada ${currentYear} [${periodName}]`
    };
  }, [schools, userSchoolId, isSpectatorMode, currentYear, currentSeasonMonth]);

  // Persistência síncrona de fallback no localStorage (pavilhões pesados ficam no IndexedDB dedicado)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const lightweightState = {
          ...currentGameState,
          schools: currentGameState.schools.map((s) => ({
            ...s,
            customPavilhaoOriginal: undefined,
            customPavilhaoEmbroidered: undefined
          }))
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweightState));
      } catch (err) {
        console.warn('[LocalStorage warning]', err);
      }
    }
  }, [currentGameState]);

  // Persistência assíncrona automática no slot 'autosave' do Dexie.js (IndexedDB)
  useEffect(() => {
    const timer = setTimeout(() => {
      saveManager.saveToSlot('autosave', currentGameState, {
        ...currentSaveMetadata,
        title: `Auto-save: ${currentSaveMetadata.title}`,
        summary: `Salvamento automático: ${currentSaveMetadata.summary}`
      }).catch((err) => {
        console.warn('[Auto-save IndexedDB warning]', err);
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [currentGameState, currentSaveMetadata]);

  // Manipulador de carregamento seguro de save (IndexedDB ou Importação JSON)
  const handleLoadGameFromSave = useCallback((loadedState: any) => {
    if (!loadedState || typeof loadedState !== 'object') {
      showToast('Erro: dados de save inválidos ou corrompidos.', 'alert');
      return;
    }

    try {
      const loadedYear = typeof loadedState.currentYear === 'number' ? loadedState.currentYear : currentYear;
      const sanitizedLoadedSchools =
        Array.isArray(loadedState.schools) && loadedState.schools.length > 0
          ? sanitizeSchoolsData(loadedState.schools, loadedState.userSchoolId, loadedYear)
          : schools;

      if (Array.isArray(loadedState.schools) && loadedState.schools.length > 0) {
        setSchools(sanitizedLoadedSchools);
        pavilhaoStorageService.getAllPavilhoesMap().then((map) => {
          if (Object.keys(map).length > 0) {
            setSchools((prev) => applyPavilhoesToSchools(prev, map));
          }
        });
      }
      if (typeof loadedState.currentYear === 'number') {
        setCurrentYear(loadedState.currentYear);
      }
      setUserSchoolId(loadedState.userSchoolId ?? null);
      setIsSpectatorMode(Boolean(loadedState.isSpectatorMode));
      if (loadedState.managerName) {
        setManagerName(loadedState.managerName);
      }
      if (Array.isArray(loadedState.history)) {
        setHistory(sanitizeHistoryData(loadedState.history));
      }
      if (Array.isArray(loadedState.completedParadeSchoolIds)) {
        setCompletedParadeSchoolIds(loadedState.completedParadeSchoolIds);
      }
      if (Array.isArray(loadedState.especialScores)) setEspecialScores(loadedState.especialScores);
      if (Array.isArray(loadedState.ouroScores)) setOuroScores(loadedState.ouroScores);
      if (Array.isArray(loadedState.prataScores)) setPrataScores(loadedState.prataScores);
      if (Array.isArray(loadedState.bronzeScores)) setBronzeScores(loadedState.bronzeScores);
      if (Array.isArray(loadedState.avaliacaoScores)) setAvaliacaoScores(loadedState.avaliacaoScores);
      if (typeof loadedState.hasParadeResults === 'boolean') setHasParadeResults(loadedState.hasParadeResults);
      if (loadedState.divisionStates) setDivisionStates(loadedState.divisionStates);
      if (loadedState.campeasParadeResults) setCampeasParadeResults(loadedState.campeasParadeResults);
      if (loadedState.sorteio) setSorteio(loadedState.sorteio);
      if (loadedState.quesitosDraw) setQuesitosDraw(loadedState.quesitosDraw);
      if (loadedState.currentSeasonMonth) setCurrentSeasonMonth(loadedState.currentSeasonMonth);

      setMirimSchools(MirimService.sanitizeMirimSchools(loadedState.mirimSchools, sanitizedLoadedSchools, loadedYear));
      setEspecialWithoutMirimTracker(
        loadedState.especialWithoutMirimTracker && typeof loadedState.especialWithoutMirimTracker === 'object'
          ? loadedState.especialWithoutMirimTracker
          : {}
      );

      setIsGameStarted(true);
      showToast('Save carregado com sucesso via IndexedDB!', 'success');
      soundService.playLevelUp();
    } catch (err: any) {
      console.error('Falha ao restaurar save:', err);
      showToast(`Falha ao restaurar save: ${err.message || 'Erro de leitura'}`, 'alert');
    }
  }, [showToast]);

  const handleFinishParade = useCallback(() => {
    showToast('Desfile oficial concluído! As notas dos 36 jurados foram seladas!', 'success');
  }, [showToast]);

  const handleRecordParadeTime = useCallback(
    (
      schoolId: string,
      duration: number,
      penalty: number,
      status: 'regular' | 'estouro' | 'abaixo',
      diffMinutes: number
    ) => {
      const updateScores = (prev: SchoolParadeScores[], div: DivisionId) => {
        const schoolObj = schools.find((s) => s.id === schoolId);
        const belongsToDiv = schoolObj?.division === div;
        const exists = prev.some((s) => s.schoolId === schoolId);

        if (!exists && belongsToDiv && schoolObj) {
          const [sim] = SimulationEngine.simulateDivisionParades([schoolObj], sorteio);
          const techPenalty = sim.technicalPenalty ?? 0;
          const totalPenalty = Math.round((penalty + techPenalty) * 10) / 10;
          const finalScore = Math.max(0, Math.round((sim.totalScore - totalPenalty) * 10) / 10);
          return [
            ...prev,
            {
              ...sim,
              paradeTimeMinutes: duration,
              penalties: totalPenalty,
              timePenalty: penalty,
              timeStatus: status,
              timeDifferenceMinutes: diffMinutes,
              finalScore
            }
          ];
        }

        return prev.map((s) => {
          if (s.schoolId === schoolId) {
            const techPenalty = s.technicalPenalty ?? 0;
            const totalPenalty = Math.round((penalty + techPenalty) * 10) / 10;
            const finalScore = Math.max(0, Math.round((s.totalScore - totalPenalty) * 10) / 10);
            return {
              ...s,
              paradeTimeMinutes: duration,
              penalties: totalPenalty,
              timePenalty: penalty,
              timeStatus: status,
              timeDifferenceMinutes: diffMinutes,
              finalScore
            };
          }
          return s;
        });
      };

      setEspecialScores((prev) => updateScores(prev, 'especial'));
      setOuroScores((prev) => updateScores(prev, 'ouro'));
      setPrataScores((prev) => updateScores(prev, 'prata'));
      setBronzeScores((prev) => updateScores(prev, 'bronze'));
      setAvaliacaoScores((prev) => updateScores(prev, 'avaliacao'));
      setHasParadeResults(true);
    },
    [schools, sorteio]
  );

  const publishPostParadeAlegoriaCoverage = useCallback(
    (
      targetSchools: School[],
      timingMap?: Map<string, { duration: number; status: 'regular' | 'estouro' | 'abaixo' }>
    ) => {
      if (!targetSchools.length) return;

      // Prioriza a escola do jogador e limita a até 3 relatórios 3D por ação em lote para manter a simulação instantânea
      const sortedTargets = [...targetSchools].sort((a, b) => {
        if (a.id === userSchoolId) return -1;
        if (b.id === userSchoolId) return 1;
        if (a.division === 'especial' && b.division !== 'especial') return -1;
        if (b.division === 'especial' && a.division !== 'especial') return 1;
        return 0;
      });
      const selected = sortedTargets.slice(0, 3);

      const generatedArticles: NewsArticle[] = [];
      const archiveBySchoolId = new Map<string, ReturnType<typeof AlegoriaVisualService.createHistoryArchiveFromReport>>();

      selected.forEach((sch) => {
        try {
          const timing = timingMap?.get(sch.id);
          const report = AlegoriaVisualService.generatePostParadeEditorialReport(sch, currentYear, {
            paradeTimeMinutes: timing?.duration,
            timeStatus: timing?.status,
            maxSnapshots: 3
          });
          generatedArticles.push(NewsService.createPostParadeEditorialArticle(report));
          archiveBySchoolId.set(sch.id, AlegoriaVisualService.createHistoryArchiveFromReport(report));
        } catch (err) {
          console.warn('Falha ao gerar relatório 3D pós-desfile:', err);
        }
      });

      if (generatedArticles.length > 0) {
        setNewsArticles((prev) => {
          const merged = NewsService.mergeUniqueArticles(prev, generatedArticles);
          NewsService.saveNews(currentYear, merged);
          return merged;
        });
      }

      if (archiveBySchoolId.size > 0) {
        setSchools((prev) =>
          prev.map((sch) => {
            const archive = archiveBySchoolId.get(sch.id);
            if (!archive) return sch;
            const existing = (sch.paradeAlegoriaHistory || []).filter((item) => item.year !== currentYear);
            const nextHistory = [archive, ...existing].slice(0, 8);
            return {
              ...sch,
              paradeAlegoriaHistory: nextHistory
            };
          })
        );
      }
    },
    [currentYear, userSchoolId]
  );

  const appliedVenueImpactKeysRef = useRef<Set<string>>(new Set());

  const handleApplyVenueParadeImpact = useCallback(
    (schoolId: string, impact: PostParadeVenueImpact) => {
      const impactKey = `${currentYear}:${schoolId}`;
      if (appliedVenueImpactKeysRef.current.has(impactKey)) {
        return;
      }
      appliedVenueImpactKeysRef.current.add(impactKey);

      setSchools((prev) =>
        prev.map((s) => {
          if (s.id !== schoolId) return s;
          return {
            ...s,
            budget: Math.round(s.budget + impact.financialBonus),
            fanBaseMorale: Math.max(0, Math.min(100, Math.round(s.fanBaseMorale + impact.moraleDelta)))
          };
        })
      );
    },
    [currentYear]
  );

  const handleApplyBatchVenueParadeImpact = useCallback(
    (
      paradedSchools: School[],
      timingMap: Map<string, { duration: number; status: 'regular' | 'estouro' | 'abaixo' }>
    ) => {
      const impactBySchoolId = new Map<string, PostParadeVenueImpact>();
      paradedSchools.forEach((sch) => {
        const impactKey = `${currentYear}:${sch.id}`;
        if (appliedVenueImpactKeysRef.current.has(impactKey)) return;
        appliedVenueImpactKeysRef.current.add(impactKey);
        const timing = timingMap.get(sch.id);
        impactBySchoolId.set(
          sch.id,
          VenueEconomyService.computePostParadeVenueImpact(sch, {
            timeStatus: timing?.status || 'regular'
          })
        );
      });
      if (impactBySchoolId.size === 0) return;

      setSchools((prev) =>
        prev.map((s) => {
          const impact = impactBySchoolId.get(s.id);
          if (!impact) return s;
          return {
            ...s,
            budget: Math.round(s.budget + impact.financialBonus),
            fanBaseMorale: Math.max(0, Math.min(100, Math.round(s.fanBaseMorale + impact.moraleDelta)))
          };
        })
      );
    },
    [currentYear]
  );

  const handleCompleteParade = useCallback(
    (
      schoolId: string,
      simulatedData?: {
        duration: number;
        penalty: number;
        status: 'regular' | 'estouro' | 'abaixo';
        diffMinutes: number;
      }
    ) => {
      if (currentSeasonMonth !== 'fevereiro') {
        soundService.playBuzzer();
        showToast('Os desfiles oficiais só podem ser realizados em Fevereiro (mês do Carnaval).', 'warning');
        return;
      }
      if (!isAllMirimParadesCompleted) {
        soundService.playBuzzer();
        showToast('Antes de assistir ou simular os desfiles das escolas adultas, conclua primeiro os Desfiles das Escolas Mirins!', 'warning');
        return;
      }
      setCompletedParadeSchoolIds((prev) => (prev.includes(schoolId) ? prev : [...prev, schoolId]));
      if (simulatedData) {
        handleRecordParadeTime(
          schoolId,
          simulatedData.duration,
          simulatedData.penalty,
          simulatedData.status,
          simulatedData.diffMinutes
        );
      }
      const school = schools.find((s) => s.id === schoolId);
      if (school) {
        const defaultImpact = VenueEconomyService.computePostParadeVenueImpact(school, {
          timeStatus: simulatedData?.status || 'regular'
        });
        handleApplyVenueParadeImpact(school.id, defaultImpact);

        const timingMap = simulatedData
          ? new Map([[school.id, { duration: simulatedData.duration, status: simulatedData.status }]])
          : undefined;
        publishPostParadeAlegoriaCoverage([school], timingMap);
      }
      const venueShort = school ? VenueEconomyService.getVenueShortName(school.division) : 'passarela';
      showToast(
        `Desfile da ${school ? cleanSchoolName(school) : 'agremiação'} concluído em ${venueShort}! Finanças, moral da quadra e Caderno 3D atualizados.`,
        'success'
      );
    },
    [schools, showToast, handleRecordParadeTime, currentSeasonMonth, isAllMirimParadesCompleted, publishPostParadeAlegoriaCoverage, handleApplyVenueParadeImpact]
  );

  const handleCompleteParadesForDivision = useCallback(
    (division: DivisionId) => {
      if (currentSeasonMonth !== 'fevereiro') {
        soundService.playBuzzer();
        showToast('Os desfiles oficiais só podem ser realizados em Fevereiro (mês do Carnaval).', 'warning');
        return;
      }
      if (!isAllMirimParadesCompleted) {
        soundService.playBuzzer();
        showToast('Conclua primeiro os Desfiles das Escolas Mirins antes de simular os grupos adultos!', 'warning');
        return;
      }
      const divSchools = schools.filter((s) => s.division === division && isSchoolActive(s));
      const divSchoolIds = divSchools.map((s) => s.id);
      const divSlots = sorteio?.divisions?.[division]?.slots || [];
      const slotOrderMap = new Map(divSlots.map((slot, idx) => [slot.schoolId, idx]));

      const pendingSchools = divSchools
        .filter((s) => !completedParadeSchoolIds.includes(s.id))
        .sort((a, b) => (slotOrderMap.get(a.id) ?? 999) - (slotOrderMap.get(b.id) ?? 999));

      const timingMap = new Map<string, { duration: number; status: 'regular' | 'estouro' | 'abaixo' }>();
      pendingSchools.forEach((sch) => {
        const timeResult = simulateParadeDuration(sch);
        timingMap.set(sch.id, { duration: timeResult.duration, status: timeResult.timeStatus });
        handleRecordParadeTime(
          sch.id,
          timeResult.duration,
          timeResult.penalty,
          timeResult.timeStatus,
          timeResult.diffMinutes
        );
      });

      setCompletedParadeSchoolIds((prev) => {
        const set = new Set([...prev, ...divSchoolIds]);
        return Array.from(set);
      });
      if (pendingSchools.length > 0) {
        handleApplyBatchVenueParadeImpact(pendingSchools, timingMap);
        publishPostParadeAlegoriaCoverage(pendingSchools, timingMap);
      }
      const divName =
        division === 'especial'
          ? 'Grupo Especial'
          : division === 'ouro'
          ? 'Série Ouro'
          : division === 'prata'
          ? 'Série Prata'
          : division === 'bronze'
          ? 'Série Bronze'
          : 'Grupo de Avaliação';
      showToast(`Todos os desfiles da ${divName} foram realizados na ordem oficial e cobertos em 3D no Folia News!`, 'success');
    },
    [schools, completedParadeSchoolIds, showToast, isSchoolActive, handleRecordParadeTime, sorteio, currentSeasonMonth, isAllMirimParadesCompleted, publishPostParadeAlegoriaCoverage, handleApplyBatchVenueParadeImpact]
  );

  const handleCompleteDayParades = useCallback(
    (day: ParadeDay) => {
      if (currentSeasonMonth !== 'fevereiro') {
        soundService.playBuzzer();
        showToast('Os desfiles oficiais só podem ser realizados em Fevereiro (mês do Carnaval).', 'warning');
        return;
      }
      if (!isAllMirimParadesCompleted) {
        soundService.playBuzzer();
        showToast('Conclua primeiro os Desfiles das Escolas Mirins antes de simular os desfiles das escolas adultas!', 'warning');
        return;
      }
      const daySlots = sorteio.divisions
        ? Object.values(sorteio.divisions).flatMap((d) => d.slots).filter((s) => s.day === day)
        : [];
      const daySchoolIds = daySlots.map((s) => s.schoolId);
      const daySchools = daySchoolIds
        .map((id) => schools.find((s) => s.id === id))
        .filter((s): s is School => !!s && !completedParadeSchoolIds.includes(s.id));

      const timingMap = new Map<string, { duration: number; status: 'regular' | 'estouro' | 'abaixo' }>();
      daySchools.forEach((sch) => {
        const timeResult = simulateParadeDuration(sch);
        timingMap.set(sch.id, { duration: timeResult.duration, status: timeResult.timeStatus });
        handleRecordParadeTime(
          sch.id,
          timeResult.duration,
          timeResult.penalty,
          timeResult.timeStatus,
          timeResult.diffMinutes
        );
      });

      setCompletedParadeSchoolIds((prev) => {
        const updated = new Set([...prev, ...daySchools.map((s) => s.id)]);
        return Array.from(updated);
      });
      if (daySchools.length > 0) {
        handleApplyBatchVenueParadeImpact(daySchools, timingMap);
        publishPostParadeAlegoriaCoverage(daySchools, timingMap);
      }

      const dayInfo = PARADE_DAYS_ORDER.find((d) => d.id === day);
      showToast(`Desfiles de ${dayInfo?.label || day} concluídos na ordem oficial e registrados em 3D no Folia News!`, 'success');
    },
    [sorteio, schools, completedParadeSchoolIds, showToast, handleRecordParadeTime, currentSeasonMonth, isAllMirimParadesCompleted, publishPostParadeAlegoriaCoverage, handleApplyBatchVenueParadeImpact]
  );

  const activeSchools = useMemo(() => sortSchools(schools.filter(isSchoolActive), history), [schools, isSchoolActive, history]);
  const especialSchools = useMemo(() => sortSchools(schools.filter((s) => s.division === 'especial' && isSchoolActive(s)), history), [schools, isSchoolActive, history]);
  const ouroSchools = useMemo(() => sortSchools(schools.filter((s) => s.division === 'ouro' && isSchoolActive(s)), history), [schools, isSchoolActive, history]);
  const prataSchools = useMemo(() => sortSchools(schools.filter((s) => s.division === 'prata' && isSchoolActive(s)), history), [schools, isSchoolActive, history]);
  const bronzeSchools = useMemo(() => sortSchools(schools.filter((s) => s.division === 'bronze' && isSchoolActive(s)), history), [schools, isSchoolActive, history]);
  const avaliacaoSchools = useMemo(() => sortSchools(schools.filter((s) => s.division === 'avaliacao' && isSchoolActive(s)), history), [schools, isSchoolActive, history]);
  const inactiveSchools = useMemo(() => sortInactiveSchoolsAlphabetically(schools.filter(isSchoolInactive)), [schools, isSchoolInactive]);

  // Canonical official standings for Grupo Especial (single source of truth)
  const officialEspecialStandings = useMemo(() => {
    return SimulationEngine.getOfficialEspecialStandings(
      especialSchools,
      especialScores,
      sorteio,
      currentYear,
      history,
      quesitosDraw
    );
  }, [
    especialSchools,
    especialScores,
    sorteio,
    currentYear,
    history,
    quesitosDraw
  ]);

  // Helper compartilhado: reativa uma escola inativa/extinta (ou Bloco FBCERJ) diretamente no Grupo de Avaliação (último grupo)
  function buildReactivatedAvaliacaoSchool(
    s: School,
    seasonYear: number,
    seasonMonth: SeasonMonthId
  ): School {
    const wasBloco = Boolean(
      s.isBlocoCarnavalesco ||
        s.federation === 'FBCERJ' ||
        (s.denomination && s.denomination !== 'G.R.E.S.')
    );

    let newDenomination = s.denomination || 'G.R.E.S.';
    let newCorporateName = s.corporateName || s.name;

    if (wasBloco) {
      newDenomination = 'G.R.E.S.';
      newCorporateName = newCorporateName
        .replace(/Grêmio Recreativo Bloco Carnavalesco e Cultural/gi, 'Grêmio Recreativo Escola de Samba')
        .replace(/Grêmio Recreativo Bloco Carnavalesco/gi, 'Grêmio Recreativo Escola de Samba')
        .replace(/Centro Cultural Bloco Carnavalesco/gi, 'Grêmio Recreativo Escola de Samba')
        .replace(/Bloco Carnavalesco Cultural e Recreativo/gi, 'Grêmio Recreativo Escola de Samba')
        .replace(/^GRBCC\s+/gi, 'GRES ')
        .replace(/^GRBC\s+/gi, 'GRES ')
        .replace(/^CCBC\s+/gi, 'GRES ')
        .replace(/^BCCR\s+/gi, 'GRES ');

      if (
        !newCorporateName.startsWith('GRES') &&
        !newCorporateName.startsWith('Grêmio Recreativo Escola de Samba')
      ) {
        newCorporateName = `Grêmio Recreativo Escola de Samba ${s.name}`;
      }
    }

    const reactivatedCore: School = {
      ...s,
      denomination: newDenomination,
      corporateName: newCorporateName,
      isBlocoCarnavalesco: false,
      federation: 'SUPERLIGA',
      isInactive: false,
      inactive: false,
      division: 'avaliacao',
      inactiveYearsCount: 0,
      suspensionReason: undefined,
      inactiveReason: undefined,
      budget: 0,
      fanBaseMorale: Math.max(72, s.fanBaseMorale || 76),
      rehearsalLevel: Math.max(66, s.rehearsalLevel || 70),
      barracaoProgress: Math.max(62, s.barracaoProgress || 66)
    };

    const reactivatedWithCommittee: School = {
      ...reactivatedCore,
      comiteEconomico: DemonstrativoFinanceiroService.getOrInitEstadoComite(
        reactivatedCore,
        seasonYear
      )
    };

    return enrollSchoolInActiveSeason(reactivatedWithCommittee, seasonYear, seasonMonth);
  }

  const handleReactivateSchool = useCallback((schoolId: string) => {
    const targetSchool = schools.find((s) => s.id === schoolId);
    if (!targetSchool) return;

    const wasBloco = Boolean(
      targetSchool.isBlocoCarnavalesco ||
      targetSchool.federation === 'FBCERJ' ||
      (targetSchool.denomination && targetSchool.denomination !== 'G.R.E.S.')
    );
    const schoolConvertedName = targetSchool.name;

    setSchools((prev) => {
      const updated = prev.map((s) => {
        if (s.id !== schoolId) return s;
        return buildReactivatedAvaliacaoSchool(s, currentYear, currentSeasonMonth);
      });
      return DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(updated, currentYear);
    });

    // Se o sorteio do Grupo de Avaliação já foi concluído para esta temporada,
    // adiciona automaticamente um slot oficial para a escola reativada poder desfilar e ser apurada.
    setSorteio((prev) => {
      const avaDiv = prev?.divisions?.avaliacao;
      if (!avaDiv || !avaDiv.isCompleted) return prev;
      if (avaDiv.slots.some((sl) => sl.schoolId === schoolId)) return prev;

      const nextOrder = avaDiv.slots.length + 1;
      const newSlot = {
        id: `avaliacao_quarta_cinzas_${nextOrder}_${schoolId}`,
        division: 'avaliacao' as DivisionId,
        day: 'quarta_cinzas' as const,
        dayLabel: 'Quarta-Feira de Cinzas',
        order: nextOrder,
        schoolId,
        schoolName: cleanSchoolName(targetSchool),
        reason: 'Agremiação reativada para a temporada oficial',
        drawOrder: nextOrder
      };

      return {
        ...prev,
        divisions: {
          ...prev.divisions,
          avaliacao: {
            ...avaDiv,
            slots: [...avaDiv.slots, newSlot]
          }
        }
      };
    });

    if (wasBloco) {
      showToast(`${schoolConvertedName} agora é oficialmente uma Escola de Samba (G.R.E.S.) no Grupo de Avaliação e entrou no cronograma de definição de enredos da temporada!`, 'success');
    } else {
      showToast('Agremiação reativada com sucesso! Agora disputa o Grupo de Avaliação pela Superliga e entrou no cronograma de enredos da temporada.', 'success');
    }
  }, [schools, currentYear, currentSeasonMonth, showToast]);

  const totalSchoolsCount = activeSchools.length;
  const isAllParadesCompleted = totalSchoolsCount > 0 && completedParadeSchoolIds.length >= totalSchoolsCount;
  const isAllApuracoesCompleted = Boolean(
    divisionStates.especial.isCompleted &&
    divisionStates.ouro.isCompleted &&
    divisionStates.prata.isCompleted &&
    divisionStates.bronze.isCompleted &&
    divisionStates.avaliacao.isCompleted
  );

  const handleCompleteAllParades = useCallback(() => {
    if (currentSeasonMonth !== 'fevereiro') {
      soundService.playBuzzer();
      showToast('Os desfiles só podem ser realizados quando chegar o mês oficial do Carnaval (Fevereiro).', 'warning');
      return;
    }
    if (!isAllMirimParadesCompleted) {
      soundService.playBuzzer();
      showToast('Antes de simular os desfiles das escolas adultas, realize primeiro os Desfiles das Escolas Mirins!', 'warning');
      setMirinsInitialSubTab('desfile');
      setActiveTab('mirins');
      return;
    }
    const chronologicalList = sorteio?.isCompleted
      ? SorteioEngine.getChronologicalParadeOrder(sorteio, schools)
      : [];
    const pendingItems = chronologicalList.filter((item) => !completedParadeSchoolIds.includes(item.school.id));

    const timingMap = new Map<string, { duration: number; status: 'regular' | 'estouro' | 'abaixo' }>();
    pendingItems.forEach((item) => {
      const sch = item.school;
      const timeResult = simulateParadeDuration(sch);
      timingMap.set(sch.id, { duration: timeResult.duration, status: timeResult.timeStatus });
      handleRecordParadeTime(
        sch.id,
        timeResult.duration,
        timeResult.penalty,
        timeResult.timeStatus,
        timeResult.diffMinutes
      );
    });

    const allIds = activeSchools.map((s: School) => s.id);
    setCompletedParadeSchoolIds(allIds);
    if (pendingItems.length > 0) {
      const pendingList = pendingItems.map((i) => i.school);
      handleApplyBatchVenueParadeImpact(pendingList, timingMap);
      publishPostParadeAlegoriaCoverage(pendingList, timingMap);
    }
    showToast('Todos os desfiles do Carnaval foram realizados na ordem cronológica oficial! Caderno 3D publicado no Folia News e apuração liberada!', 'success');
  }, [sorteio, schools, activeSchools, completedParadeSchoolIds, showToast, handleRecordParadeTime, currentSeasonMonth, isAllMirimParadesCompleted, publishPostParadeAlegoriaCoverage, handleApplyBatchVenueParadeImpact]);

  // Find user school & division lists
  const userSchool = schools.find((s) => s.id === userSchoolId) || null;

  // Situação dinâmica aguardando decisão do presidente (persistida no save)
  const pendingSituacaoState = userSchool
    ? SituacoesService.normalizeState(userSchool.situacoes).pendente
    : null;
  const pendingSituacao = pendingSituacaoState
    ? SituacoesService.getSituacaoById(pendingSituacaoState.situacaoId)
    : null;

  // Trava contra clique duplo: a mesma pendente resolve uma única vez.
  const situacaoResolvidaRef = useRef<string | null>(null);
  const handleResolveSituacao = useCallback(
    (escolhaId: string) => {
      if (!userSchool || !pendingSituacao || !pendingSituacaoState) return;
      const chavePendente = `${pendingSituacaoState.situacaoId}_${pendingSituacaoState.ano}_${pendingSituacaoState.mes}`;
      if (situacaoResolvidaRef.current === chavePendente) return;
      situacaoResolvidaRef.current = chavePendente;
      const ctx = {
        ano: pendingSituacaoState.ano || currentYear,
        mes: pendingSituacaoState.mes || currentSeasonMonth
      };
      const { school: updatedSchool, registro } = SituacoesService.aplicarEscolha(
        userSchool,
        pendingSituacao,
        escolhaId,
        ctx
      );
      setSchools((prev) => prev.map((s) => (s.id === updatedSchool.id ? updatedSchool : s)));

      const monthName = SeasonCycleService.getPeriod(ctx.mes).name;
      const moralDelta = registro.efeitosAplicados.fanBaseMorale ?? 0;
      const categoriaNoticia =
        registro.categoria === 'barracao'
          ? 'BARRACAO'
          : registro.categoria === 'liga'
            ? 'ORDEM_DESFILE'
            : registro.categoria === 'midia'
              ? 'ENREDO'
              : 'MERCADO';

      const article: NewsArticle = {
        id: `news_situacao_${registro.situacaoId}_${ctx.ano}_${ctx.mes}_${Date.now()}`,
        portal: 'Resenha dos Sambistas',
        dataTemporada: `${monthName} de ${ctx.ano}`,
        manchete: `${updatedSchool.name}: ${registro.titulo.toLowerCase()}`,
        subtitulo: `Decisão da presidência (${SITUACAO_CATEGORIA_LABEL[registro.categoria]}): ${registro.escolhaLabel}`,
        corpo: registro.textoConsequencia,
        categoria: categoriaNoticia as NewsArticle['categoria'],
        escolaEnvolvida: updatedSchool.name,
        escolaId: updatedSchool.id,
        impactoMoral: Math.max(-10, Math.min(10, moralDelta)),
        comentarios: [],
        year: ctx.ano,
        monthId: ctx.mes,
        timestamp: new Date().toISOString()
      };
      setNewsArticles((prev) => {
        const merged = NewsService.mergeUniqueArticles(prev, [article]);
        NewsService.saveNews(ctx.ano, merged);
        return merged;
      });
      setNews((prev) => [
        {
          id: article.id,
          year: ctx.ano,
          title: article.manchete,
          body: registro.textoConsequencia,
          type: registro.sucesso === false ? 'warning' : 'info',
          date: monthName
        },
        ...prev
      ]);

      const avisoCadeia = registro.continuacaoAgendada
        ? ` Essa decisão volta em ${SeasonCycleService.getPeriod(registro.continuacaoAgendada.mes).name} de ${registro.continuacaoAgendada.ano}: ${registro.continuacaoAgendada.titulo}.`
        : '';
      if (registro.sucesso === false) {
        soundService.playBuzzer();
        showToast(`A aposta não deu certo: ${registro.titulo}. Veja a consequência no portal de notícias.${avisoCadeia}`, 'warning');
      } else {
        soundService.playLevelUp();
        showToast(`Decisão registrada: ${registro.escolhaLabel}.${avisoCadeia}`, 'success');
      }
    },
    [userSchool, pendingSituacao, pendingSituacaoState, currentYear, currentSeasonMonth, showToast]
  );

  // Update a single school
  const handleUpdateSchool = (updatedSchool: School) => {
    setSchools((prev) => prev.map((s) => (s.id === updatedSchool.id ? updatedSchool : s)));
  };

  // Objetivos da temporada (G4): gera/persiste na escola do jogador ao
  // entrar, trocar de escola ou virar o ano; save antigo sem o campo gera aqui.
  const objetivosAnoAtual = userSchool
    ? ObjetivosService.normalizeState(userSchool.objetivosTemporada)?.ano
    : undefined;
  useEffect(() => {
    if (!isGameStarted || !userSchoolId || objetivosAnoAtual === currentYear) return;
    setSchools((prev) =>
      prev.map((s) =>
        s.id === userSchoolId ? ObjetivosService.ensureObjetivos(s, prev, currentYear) : s
      )
    );
  }, [isGameStarted, userSchoolId, currentYear, objetivosAnoAtual]);

  const handleDismissGuiaPrimeiraTemporada = useCallback(() => {
    if (!userSchoolId) return;
    setSchools((prev) =>
      prev.map((s) => {
        if (s.id !== userSchoolId) return s;
        const comObjetivos = ObjetivosService.ensureObjetivos(s, prev, currentYear);
        return {
          ...comObjetivos,
          objetivosTemporada: {
            ...comObjetivos.objetivosTemporada!,
            guiaPrimeiraTemporadaDispensado: true
          }
        };
      })
    );
  }, [userSchoolId, currentYear]);

  const mostrarGuiaPrimeiraTemporada = userSchool
    ? ObjetivosService.deveMostrarGuia({
        state: ObjetivosService.normalizeState(userSchool.objetivosTemporada),
        anoAtual: currentYear,
        jaFechouTemporadaJogavel:
          history.some((h) => h.year >= 2027 && h.year < currentYear) ||
          (userSchool.honors?.inGameAchievements || []).some((a) => a.year < currentYear),
        decisoesTomadas: SituacoesService.normalizeState(userSchool.situacoes).historico.length
      })
    : false;


  // Start from Title Screen (preserva estágio e trabalho das escolas em trocas no meio da temporada)
  const handleStartGame = (schoolId: string | null, name: string, customSchool?: School) => {
    if (customSchool) {
      const customBase: School = {
        ...customSchool,
        isInactive: false,
        inactive: false,
        suspensionReason: undefined,
        inactiveReason: undefined,
        isBlocoCarnavalesco: false,
        federation: customSchool.federation || 'SUPERLIGA',
        pastEnredoTitles: customSchool.pastEnredoTitles || [],
        enredoHistory: customSchool.enredoHistory || [],
        budget: 0,
        comiteEconomico: DemonstrativoFinanceiroService.getOrInitEstadoComite(customSchool, currentYear)
      };

      const enrolledCustom = enrollSchoolInActiveSeason(customBase, currentYear, currentSeasonMonth, {
        keepExistingEnredoAsDraft: Boolean(customSchool.currentEnredo?.title)
      });

      // Persiste o pavilhão personalizado/bordado da escola recém-criada no IndexedDB dedicado
      if (enrolledCustom.customPavilhaoEmbroidered || enrolledCustom.customPavilhaoOriginal) {
        const pavilhaoRecord: StoredPavilhaoRecord = {
          schoolId: enrolledCustom.id,
          originalDataUrl:
            enrolledCustom.customPavilhaoOriginal || enrolledCustom.customPavilhaoEmbroidered!,
          embroideredDataUrl:
            enrolledCustom.customPavilhaoEmbroidered || enrolledCustom.customPavilhaoOriginal!,
          style: enrolledCustom.customPavilhaoStyle || 'bordado_cetim',
          activeView: enrolledCustom.customPavilhaoActiveView || 'embroidered',
          updatedAt: enrolledCustom.customPavilhaoUpdatedAt || new Date().toLocaleDateString('pt-BR')
        };
        pavilhaoStorageService.savePavilhao(pavilhaoRecord).catch((err) => {
          console.warn('[PavilhaoStorage] Falha ao persistir pavilhão da escola criada:', err);
        });
      }

      setSchools((prev) => {
        const switchedPrev = handleMidSeasonSchoolSwitch(prev, userSchoolId, enrolledCustom.id, currentYear, currentSeasonMonth);
        const combined = [enrolledCustom, ...switchedPrev.filter((s) => s.id !== enrolledCustom.id)];
        const withEqualitarianIfNeeded = combined.some((s) => !s.isInactive && !s.inactive && !s.comiteEconomico?.receitasIniciaisCreditadasAno)
          ? DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(combined, currentYear)
          : combined;
        return withEqualitarianIfNeeded;
      });
      setUserSchoolId(enrolledCustom.id);
      setIsSpectatorMode(false);
      setManagerName(name);
      setIsGameStarted(true);
      setActiveTab('dashboard');

      // Reinicia o sorteio da temporada para que o globo do Grupo de Avaliação inclua a nova agremiação
      const freshSorteio = SorteioEngine.createInitialSorteio(currentYear);
      setSorteio(freshSorteio);

      showToast(
        `🎉 Agremiação ${customSchool.name} fundada com sucesso! Seja bem-vindo ao comando no Grupo de Avaliação na Intendente Magalhães!`,
        'success'
      );
      return;
    }

    const chosen = schoolId ? schools.find((s) => s.id === schoolId) : null;
    const isReactivatingInactive = Boolean(chosen && (chosen.isInactive || chosen.inactive));

    setSchools((prev) => {
      const baseList = isReactivatingInactive && schoolId
        ? prev.map((s) =>
            s.id === schoolId
              ? buildReactivatedAvaliacaoSchool(s, currentYear, currentSeasonMonth)
              : s
          )
        : prev;

      const switched = handleMidSeasonSchoolSwitch(
        baseList,
        userSchoolId,
        schoolId,
        currentYear,
        currentSeasonMonth
      );
      const withEqualitarianIfNeeded = switched.some(
        (s) => !s.isInactive && !s.inactive && !s.comiteEconomico?.receitasIniciaisCreditadasAno
      )
        ? DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(switched, currentYear)
        : switched;
      return withEqualitarianIfNeeded;
    });

    if (isReactivatingInactive && schoolId && chosen) {
      setSorteio((prev) => {
        const avaDiv = prev?.divisions?.avaliacao;
        if (!avaDiv || !avaDiv.isCompleted) return prev;
        if (avaDiv.slots.some((sl) => sl.schoolId === schoolId)) return prev;

        const nextOrder = avaDiv.slots.length + 1;
        return {
          ...prev,
          divisions: {
            ...prev.divisions,
            avaliacao: {
              ...avaDiv,
              slots: [
                ...avaDiv.slots,
                {
                  id: `avaliacao_quarta_cinzas_${nextOrder}_${schoolId}`,
                  division: 'avaliacao' as DivisionId,
                  day: 'quarta_cinzas' as const,
                  dayLabel: 'Quarta-Feira de Cinzas',
                  order: nextOrder,
                  schoolId,
                  schoolName: cleanSchoolName(chosen),
                  reason: 'Agremiação histórica reativada para iniciar no Grupo de Avaliação',
                  drawOrder: nextOrder
                }
              ]
            }
          }
        };
      });
    }

    setUserSchoolId(schoolId);
    setIsSpectatorMode(!schoolId);
    setManagerName(name);
    setIsGameStarted(true);
    setActiveTab('dashboard');

    if (isReactivatingInactive && chosen) {
      showToast(
        `🏛️ ${cleanSchoolName(chosen)} foi reativada oficialmente! Sua jornada de reconstrução começa no Grupo de Avaliação (Intendente Magalhães) no Carnaval ${currentYear}!`,
        'success'
      );
      return;
    }

    showToast(
      chosen
        ? `Bem-vindo ao comando da ${chosen.name}! Temporada do Carnaval ${currentYear} em andamento!`
        : `Modo Observador ativado! Supervisão geral do Carnaval ${currentYear} (LIESA, LIGA RJ e Superliga)!`,
      'success'
    );
  };

  // Start New Career / Fresh Reset
  const handleStartNewGame = (schoolId: string | null, name: string) => {
    handleRestartNewSave(schoolId, name);
  };

  // Full Reset Game: Return to year 2027 and clear all saved progress
  const handleRestartNewSave = (schoolId: string | null = null, name: string = 'Diretor Presidente') => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('sambamanager_save_v9');
      localStorage.removeItem('sambamanager_save_v8');
      localStorage.removeItem('sambamanager_save_v7');
      localStorage.removeItem('sambamanager_save_v4');
      localStorage.removeItem('sambamanager_save_v3');
    }
    const novoJogo = criarNovoJogo(schoolId || '');
    let sanitizedFreshSchools = sanitizeSchoolsData(novoJogo.escolas as School[], schoolId, 2027);

    const selectedFreshSchool = schoolId
      ? sanitizedFreshSchools.find((s) => s.id === schoolId)
      : null;
    const isReactivatingInactive = Boolean(
      selectedFreshSchool && (selectedFreshSchool.isInactive || selectedFreshSchool.inactive)
    );

    if (isReactivatingInactive && schoolId) {
      const withReactivated = sanitizedFreshSchools.map((s) =>
        s.id === schoolId ? buildReactivatedAvaliacaoSchool(s, 2027, 'marco') : s
      );
      sanitizedFreshSchools = DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(
        withReactivated,
        2027
      );
    }

    setSchools(sanitizedFreshSchools);
    pavilhaoStorageService.getAllPavilhoesMap().then((map) => {
      if (Object.keys(map).length > 0) {
        setSchools((prev) => applyPavilhoesToSchools(prev, map));
      }
    });
    setCurrentYear(2027);
    setUserSchoolId(schoolId);
    setIsSpectatorMode(!schoolId);
    setManagerName(name);
    setHistory(INITIAL_HISTORY);
    setHasParadeResults(false);
    setCompletedParadeSchoolIds([]);
    setEspecialScores([]);
    setOuroScores([]);
    setPrataScores([]);
    setBronzeScores([]);
    setAvaliacaoScores([]);
    setDivisionStates(DEFAULT_DIVISION_STATES);
    setCampeasParadeResults({});
    const freshSorteio = SorteioEngine.createInitialSorteio(2027);
    setSorteio(freshSorteio);
    const freshQuesitosDraw = SorteioEngine.createInitialQuesitosDraw(2027);
    setQuesitosDraw(freshQuesitosDraw);
    setCurrentSeasonMonth('marco');
    setMirimSchools(MirimService.sanitizeMirimSchools(undefined, sanitizedFreshSchools, 2027));
    setEspecialWithoutMirimTracker({});
    setIsNewGameModalOpen(false);
    setIsGameStarted(schoolId !== null);
    setActiveTab('dashboard');

    if (isReactivatingInactive && selectedFreshSchool) {
      showToast(
        `🏛️ Novo save iniciado! ${cleanSchoolName(selectedFreshSchool)} foi reativada e entra no Grupo de Avaliação (Intendente Magalhães) no Carnaval 2027!`,
        'success'
      );
      return;
    }

    showToast('Novo save criado! O Carnaval 2027 foi reiniciado no estado original de todas as 5 divisões.', 'success');
  };

  // Reset Game / Return to Start Screen
  const handleResetGamePrompt = (mode: 'manage' | 'create' | 'spectator' = 'manage') => {
    setStartScreenInitialMode(mode);
    setIsGameStarted(false);
  };

  // Fine for overtime in Campeãs
  const handleApplyFineToUserSchool = useCallback((amount: number) => {
    if (userSchoolId && amount > 0) {
      setSchools((prev) =>
        prev.map((s) => (s.id === userSchoolId ? { ...s, budget: Math.max(0, s.budget - amount) } : s))
      );
      showToast(`Multa estatutária de R$ ${amount.toLocaleString('pt-BR')} debitada da tesouraria por estouro de tempo no Sábado das Campeãs!`, 'alert');
    }
  }, [userSchoolId, showToast]);

  // Advance Season to Next Year
  const handleAdvanceYear = (
    espResult: DivisionResult,
    ouroResult: DivisionResult,
    prataResult: DivisionResult,
    bronzeResult: DivisionResult,
    avaResult?: DivisionResult
  ) => {
    try {
      const quesitoOrders: Partial<Record<DivisionId, QuesitoId[]>> = {
        especial: SorteioEngine.getQuesitosOrderForDivision('especial', quesitosDraw),
        ouro: SorteioEngine.getQuesitosOrderForDivision('ouro', quesitosDraw),
        prata: SorteioEngine.getQuesitosOrderForDivision('prata', quesitosDraw),
        bronze: SorteioEngine.getQuesitosOrderForDivision('bronze', quesitosDraw),
        avaliacao: SorteioEngine.getQuesitosOrderForDivision('avaliacao', quesitosDraw)
      };

      const nextSeasonData = SimulationEngine.advanceToNextYear(
        schools,
        espResult,
        ouroResult,
        prataResult,
        bronzeResult,
        currentYear,
        history,
        avaResult,
        quesitoOrders,
        userSchoolId
      );

      // SimulationEngine.advanceToNextYear já preservou os enredos encerrados no histórico e
      // reiniciou todas as escolas ativas em "sem_enredo" com cronograma escalonado de março a julho.
      const mirimTransition = MirimService.processSeasonTransition(
        mirimSchools,
        nextSeasonData.nextSchools,
        nextSeasonData.nextYear,
        especialWithoutMirimTracker
      );

      // Balanço dos objetivos da temporada (G4): avalia as metas da escola
      // do jogador com os valores de fechamento e a colocação final da
      // apuração, aplica a consequência leve de moral e já gera os
      // objetivos da nova temporada. Sem notas de todas as concorrentes,
      // o objetivo de posição fica sem avaliação (nada é simulado).
      let nextAdultSchools = mirimTransition.nextAdultSchools;
      let balancoObjetivos: ReturnType<typeof ObjetivosService.fecharEAbrirTemporada>['balanco'] = null;
      let comparacaoRelatorio: ReturnType<
        typeof RelatorioTemporadaService.registrarFechamento
      >['comparacao'] = null;
      const escolaFechamento = userSchoolId
        ? schools.find((s) => s.id === userSchoolId)
        : undefined;
      const escolaNovaTemporada = userSchoolId
        ? nextAdultSchools.find((s) => s.id === userSchoolId)
        : undefined;
      if (escolaFechamento && escolaNovaTemporada) {
        const resultadoDivisao =
          escolaFechamento.division === 'especial'
            ? espResult
            : escolaFechamento.division === 'ouro'
              ? ouroResult
              : escolaFechamento.division === 'prata'
                ? prataResult
                : escolaFechamento.division === 'bronze'
                  ? bronzeResult
                  : avaResult;
        const notas = resultadoDivisao?.schoolResults || [];
        let colocacaoFinal = ObjetivosService.colocacaoPorNotas(
          escolaFechamento,
          schools,
          notas
        );
        if (colocacaoFinal !== null) {
          const concorrentes = ObjetivosService.grupoConcorrentes(escolaFechamento, schools);
          const { rankedList } = SimulationEngine.calculateStandings(
            concorrentes,
            notas,
            8,
            3,
            undefined,
            true,
            quesitoOrders[escolaFechamento.division]
          );
          colocacaoFinal =
            rankedList.find((item) => item.school.id === escolaFechamento.id)?.rank ??
            colocacaoFinal;
        }
        const fechamento = ObjetivosService.fecharEAbrirTemporada(
          escolaFechamento,
          escolaNovaTemporada,
          nextAdultSchools,
          nextSeasonData.nextYear,
          colocacaoFinal
        );
        balancoObjetivos = fechamento.balanco;

        // Relatório de fim de temporada (G5): retrato do fechamento
        // (quesitos, moral, caixa, balanço do G4) guardado na escola da
        // nova temporada para comparação ano a ano no dashboard. Consome
        // o balanço já avaliado — sem duplicar balanço nem moral.
        // Colocação só entra se houve apuração registrada completa; sem
        // isso, fica null (nada simulado).
        const relatorio = RelatorioTemporadaService.registrarFechamento({
          escolaFechamento,
          escolaNovaTemporada: fechamento.school,
          anoFechamento: currentYear,
          colocacaoFinal,
          totalConcorrentes:
            colocacaoFinal !== null
              ? ObjetivosService.grupoConcorrentes(escolaFechamento, schools).length
              : null,
          balanco: balancoObjetivos
        });
        comparacaoRelatorio = relatorio.comparacao;
        // Contrapartida de patrocínio (G8) ainda ativa no fechamento:
        // fevereiro passou sem entrega, a falha cai na nova temporada.
        let escolaPosRelatorio = relatorio.school;
        if (PatrociniosService.contratoAtivo(escolaFechamento, currentYear)) {
          const falha = PatrociniosService.falhar(escolaPosRelatorio, currentYear, 'fevereiro');
          if (falha) escolaPosRelatorio = falha.updatedSchool;
        }
        nextAdultSchools = nextAdultSchools.map((s) =>
          s.id === escolaPosRelatorio.id ? escolaPosRelatorio : s
        );
      }

      setSchools(nextAdultSchools);
      setMirimSchools(mirimTransition.nextMirims);
      setEspecialWithoutMirimTracker(mirimTransition.nextEspecialWithoutMirimTracker);
      setCurrentYear(nextSeasonData.nextYear);
      const artigosNovaTemporada = NewsService.loadNews(
        nextSeasonData.nextYear,
        nextAdultSchools
      );
      if (balancoObjetivos && escolaFechamento) {
        const artigoBalanco: NewsArticle = {
          id: `news_objetivos_balanco_${escolaFechamento.id}_${balancoObjetivos.ano}`,
          portal: 'Resenha dos Sambistas',
          dataTemporada: `Balanço da temporada ${balancoObjetivos.ano}`,
          manchete: `${escolaFechamento.name}: ${balancoObjetivos.cumpridos} de ${balancoObjetivos.total} objetivos cumpridos`,
          subtitulo: 'Diretoria e comunidade fazem as contas da temporada',
          corpo: `${balancoObjetivos.texto} ${balancoObjetivos.resultados
            .map((r) => `${r.titulo}: ${r.detalhe}`)
            .join(' ')}${comparacaoRelatorio ? ` Relatório ano a ano: ${comparacaoRelatorio.veredito}` : ''}`,
          categoria: 'APURACAO',
          escolaEnvolvida: escolaFechamento.name,
          escolaId: escolaFechamento.id,
          impactoMoral: Math.max(-10, Math.min(10, balancoObjetivos.moralDelta * 2)),
          comentarios: [],
          year: nextSeasonData.nextYear,
          monthId: 'marco',
          timestamp: new Date().toISOString()
        };
        const merged = NewsService.mergeUniqueArticles(artigosNovaTemporada, [artigoBalanco]);
        NewsService.saveNews(nextSeasonData.nextYear, merged);
        setNewsArticles(merged);
      } else {
        setNewsArticles(artigosNovaTemporada);
      }
      setHistory(nextSeasonData.newHistory);
      setHasParadeResults(false);
      setCompletedParadeSchoolIds([]);
      setEspecialScores([]);
      setOuroScores([]);
      setPrataScores([]);
      setBronzeScores([]);
      setAvaliacaoScores([]);
      setDivisionStates(DEFAULT_DIVISION_STATES);
      setCampeasParadeResults({});
      const freshSorteio = SorteioEngine.createInitialSorteio(nextSeasonData.nextYear);
      setSorteio(freshSorteio);
      const freshQuesitosDraw = SorteioEngine.createInitialQuesitosDraw(nextSeasonData.nextYear);
      setQuesitosDraw(freshQuesitosDraw);
      setCurrentSeasonMonth('marco');

      // Add News
      const ingressantesCount = (nextSeasonData.summary.reactivatedSchoolNames?.length || 0) + (nextSeasonData.summary.newSchoolNames?.length || 0);
      const ingressantesInfo = ingressantesCount > 0
        ? ` No Grupo de Avaliação, ${ingressantesCount} agremiações foram reativadas/fundadas para a disputa deste ano.`
        : '';

      const mirimNewsItems: NewsItem[] = mirimTransition.events.map((ev, idx) => ({
        id: `news_mirim_${nextSeasonData.nextYear}_${idx}`,
        year: nextSeasonData.nextYear,
        title: ev.title,
        body: ev.description,
        type: 'info',
        date: 'Agora'
      }));

      const ouroPromotedList =
        nextSeasonData.summary.ouroPromotedNames && nextSeasonData.summary.ouroPromotedNames.length > 0
          ? nextSeasonData.summary.ouroPromotedNames
          : [nextSeasonData.summary.ouroChampionName];
      const ouroPromotionNews =
        ouroPromotedList.length >= 2
          ? `${ouroPromotedList.join(' e ')} subiram da Série Ouro para a elite (ampliação do Grupo Especial para ${nextSeasonData.summary.especialCountNextSeason} escolas).`
          : `${ouroPromotedList[0]} subiu para a elite (${nextSeasonData.summary.especialCountNextSeason} escolas no Grupo Especial).`;

      const newsHeadline: NewsItem = {
        id: `news_${nextSeasonData.nextYear}`,
        year: nextSeasonData.nextYear,
        title: `Temporada do Carnaval ${nextSeasonData.nextYear} Iniciada!`,
        body: `${nextSeasonData.summary.especialChampionName} defende o título do Especial! ${ouroPromotionNews} Na Série Prata, ${nextSeasonData.summary.prataChampionName} sagrou-se campeã! Na Série Bronze, ${nextSeasonData.summary.bronzeChampionName} subiu de divisão. No Grupo de Avaliação, ${nextSeasonData.summary.avaliacaoChampionName || 'a campeã'} garantiu o acesso!${ingressantesInfo} Demonstrativo contábil e repasses da LIGA (${nextSeasonData.nextYear - 1}) homologados em Finanças!`,
        type: 'success',
        date: 'Agora'
      };
      const balancoNewsItems: NewsItem[] =
        balancoObjetivos && escolaFechamento
          ? [
              {
                id: `news_objetivos_balanco_${escolaFechamento.id}_${balancoObjetivos.ano}`,
                year: nextSeasonData.nextYear,
                title: `Balanço de objetivos: ${balancoObjetivos.cumpridos} de ${balancoObjetivos.total} cumpridos`,
                body: balancoObjetivos.texto,
                type: balancoObjetivos.cumpridos >= Math.ceil(balancoObjetivos.total / 2) ? 'success' : 'warning',
                date: 'Agora'
              }
            ]
          : [];
      setNews((prev) => [newsHeadline, ...balancoNewsItems, ...mirimNewsItems, ...prev]);

      setActiveTab('dashboard');
      showToast(
        balancoObjetivos
          ? `Carnaval ${nextSeasonData.nextYear} iniciado! Balanço de ${balancoObjetivos.ano}: ${balancoObjetivos.cumpridos} de ${balancoObjetivos.total} objetivos cumpridos — novas metas e o relatório ano a ano estão no painel.`
          : comparacaoRelatorio
            ? `Carnaval ${nextSeasonData.nextYear} iniciado! Relatório de fim de temporada ${comparacaoRelatorio.atual.ano} registrado no painel do dashboard.`
            : `Carnaval ${nextSeasonData.nextYear} iniciado! Repasses e demonstrativo oficial da LIGA disponíveis em Finanças!`,
        'success'
      );
    } catch (err) {
      console.error('Falha ao avançar temporada:', err);
      showToast('Ocorreu um erro ao avançar para a próxima temporada. Tente novamente.', 'alert');
    }
  };

  const handleFinalizeSeasonFromCampeas = useCallback(() => {
    const espResult = SimulationEngine.finalizeSeasonDivision(
      'especial',
      currentYear,
      especialSchools,
      especialScores,
      ouroSchools.length,
      prataSchools.length,
      bronzeSchools.length,
      SorteioEngine.getQuesitosOrderForDivision('especial', quesitosDraw),
      especialSchools.length
    );
    const ouroResult = SimulationEngine.finalizeSeasonDivision(
      'ouro',
      currentYear,
      ouroSchools,
      ouroScores,
      ouroSchools.length,
      prataSchools.length,
      bronzeSchools.length,
      SorteioEngine.getQuesitosOrderForDivision('ouro', quesitosDraw),
      especialSchools.length
    );
    const prataResult = SimulationEngine.finalizeSeasonDivision(
      'prata',
      currentYear,
      prataSchools,
      prataScores,
      ouroSchools.length,
      prataSchools.length,
      bronzeSchools.length,
      SorteioEngine.getQuesitosOrderForDivision('prata', quesitosDraw),
      especialSchools.length
    );
    const bronzeResult = SimulationEngine.finalizeSeasonDivision(
      'bronze',
      currentYear,
      bronzeSchools,
      bronzeScores,
      ouroSchools.length,
      prataSchools.length,
      bronzeSchools.length,
      SorteioEngine.getQuesitosOrderForDivision('bronze', quesitosDraw),
      especialSchools.length
    );
    const avaResult = SimulationEngine.finalizeSeasonDivision(
      'avaliacao',
      currentYear,
      avaliacaoSchools,
      avaliacaoScores,
      ouroSchools.length,
      prataSchools.length,
      bronzeSchools.length,
      SorteioEngine.getQuesitosOrderForDivision('avaliacao', quesitosDraw),
      especialSchools.length
    );

    handleAdvanceYear(espResult, ouroResult, prataResult, bronzeResult, avaResult);
  }, [
    currentYear,
    especialSchools,
    especialScores,
    ouroSchools,
    ouroScores,
    prataSchools,
    prataScores,
    bronzeSchools,
    bronzeScores,
    avaliacaoSchools,
    avaliacaoScores,
    quesitosDraw,
    handleAdvanceYear
  ]);

  // Publica notícias deduplicadas (portal de notícias + feed rápido) para anúncios oficiais de enredo
  const publishAnnouncementNews = useCallback(
    (announcements: EnredoAnnouncementEvent[]) => {
      if (announcements.length === 0) return;

      // Mantém ordem cronológica mais recente no topo para o feed
      const orderedArticles = [...announcements]
        .reverse()
        .map((ev) => NewsService.createEnredoAnnouncementArticle(ev));

      setNewsArticles((prev) => {
        const merged = NewsService.mergeUniqueArticles(prev, orderedArticles);
        NewsService.saveNews(currentYear, merged);
        return merged;
      });

      const quickItems: NewsItem[] = [...announcements].reverse().map((ev) => ({
        id: `news_item_enredo_${ev.seasonYear}_${ev.schoolId}`,
        year: ev.seasonYear,
        title: `Enredo Anunciado: ${ev.schoolShortName} — "${ev.enredo.title}"`,
        body: ev.enredo.synopsis
          ? `Divulgado em ${ev.dateBR}. ${ev.enredo.synopsis.slice(0, 220)}${ev.enredo.synopsis.length > 220 ? '...' : ''}`
          : `Divulgado oficialmente em ${ev.dateBR} para o Carnaval ${ev.seasonYear}.`,
        type: ev.isPlayerSchool ? 'success' : 'info',
        date: ev.dateBR
      }));

      setNews((prev) => {
        const existingIds = new Set(prev.map((n) => n.id));
        const fresh = quickItems.filter((item) => !existingIds.has(item.id));
        return [...fresh, ...prev];
      });
    },
    [currentYear]
  );

  // Publica manchetes das Eliminatórias de Samba-Enredo no Folia News e no Jornal da Sapucaí
  const handlePublishSambaNews = useCallback(
    (article: NewsArticle, shortNews?: { title: string; body: string }) => {
      setNewsArticles((prev) => {
        const merged = NewsService.mergeUniqueArticles(prev, [article]);
        NewsService.saveNews(currentYear, merged);
        return merged;
      });

      const periodName = SeasonCycleService.getPeriod(currentSeasonMonth).name;
      const quickItem: NewsItem = {
        id: `news_item_${article.id}`,
        year: currentYear,
        title: shortNews?.title || article.manchete,
        body: shortNews?.body || article.subtitulo,
        type: 'success',
        date: periodName
      };

      setNews((prev) => [quickItem, ...prev.filter((n) => n.id !== quickItem.id)]);
    },
    [currentYear, currentSeasonMonth]
  );

  // Anúncio oficial explícito do enredo da escola do jogador
  const handleAnnouncePlayerEnredo = useCallback((): boolean => {
    if (!userSchool) return false;
    const result = announcePlayerEnredo(userSchool, currentYear, currentSeasonMonth);
    if (!result) {
      showToast('Defina e aprove um enredo no Barracão antes de realizar o anúncio oficial.', 'warning');
      return false;
    }

    setSchools((prev) => prev.map((s) => (s.id === result.updatedSchool.id ? result.updatedSchool : s)));
    publishAnnouncementNews([result.announcementEvent]);
    soundService.playLevelUp();
    showToast(
      `Enredo "${result.announcementEvent.enredo.title}" anunciado oficialmente em ${result.announcementEvent.dateBR}! Notícia publicada no portal.`,
      'success'
    );
    return true;
  }, [userSchool, currentYear, currentSeasonMonth, publishAnnouncementNews, showToast]);

  // Motor unificado de avanço cronológico (1 etapa ou múltiplas etapas de uma vez)
  const executeAdvanceToMonth = useCallback(
    (
      destinationMonth: SeasonMonthId,
      options?: { targetTab?: string; isMultiStep?: boolean; bypassJuly31Warning?: boolean; schoolsOverride?: School[] }
    ) => {
      const sourceSchools = options?.schoolsOverride || schools;
      const activePlayerSchool = userSchoolId
        ? sourceSchools.find((s) => s.id === userSchoolId) || null
        : null;

      const currentIdx = getMonthIndex(currentSeasonMonth);
      const targetIdx = getMonthIndex(destinationMonth);
      if (targetIdx <= currentIdx) {
        showToast('A temporada já alcançou este período.', 'info');
        return;
      }

      // Aviso obrigatório antes de cruzar 31/07 (regra do Samba Manager) quando o jogador ainda não anunciou
      if (
        !options?.bypassJuly31Warning &&
        needsJuly31PlayerWarning(activePlayerSchool, currentSeasonMonth, destinationMonth)
      ) {
        setPendingJuly31Advance({
          targetMonth: destinationMonth,
          targetTab: options?.targetTab,
          isMultiStep: Boolean(options?.isMultiStep)
        });
        return;
      }

      // Participação obrigatória no Sorteio das Ordens de Desfile (Julho) ao avançar para Agosto+
      const isSorteioDone = Boolean(
        sorteio?.isCompleted ||
        (sorteio?.divisions &&
          sorteio.divisions.especial?.isCompleted &&
          sorteio.divisions.ouro?.isCompleted &&
          sorteio.divisions.prata?.isCompleted &&
          sorteio.divisions.bronze?.isCompleted &&
          sorteio.divisions.avaliacao?.isCompleted)
      );

      if (currentIdx <= getMonthIndex('julho') && targetIdx > getMonthIndex('julho') && !isSorteioDone) {
        const allowAutoSorteio =
          Boolean(options?.isMultiStep) ||
          destinationMonth === 'agosto' ||
          options?.targetTab === 'ensaios' ||
          options?.targetTab === 'dashboard';
        if (allowAutoSorteio) {
          const fullSorteio = SorteioEngine.generateCompleteSorteio(sourceSchools, history, currentYear, undefined, sorteio);
          setSorteio(fullSorteio);
        } else {
          soundService.playBuzzer();
          showToast(
            'O Sorteio Oficial das Ordens de Desfile é obrigatório pelo regulamento e deve ser realizado em Julho antes de avançar para Agosto!',
            'warning'
          );
          setActiveTab('sorteio');
          return;
        }
      }

      // Trava obrigatória do Samba-Enredo: não permite avançar Setembro (para Outubro ou além) sem hino oficial definido
      if (
        activePlayerSchool &&
        SeasonCycleService.needsMandatorySambaBeforePassingSeptember(
          activePlayerSchool,
          currentYear,
          destinationMonth
        )
      ) {
        soundService.playBuzzer();
        setIsSeasonCycleModalOpen(false);
        if (!activePlayerSchool.currentEnredo) {
          showToast(
            'Não é possível avançar Setembro sem Samba-Enredo definido! Defina primeiro o Enredo no Barracão e depois escolha ou componha o Samba-Enredo.',
            'warning'
          );
          setActiveTab('barracao');
        } else {
          showToast(
            'A escolha do Samba-Enredo é obrigatória! Defina o hino oficial (nas eliminatórias ou no Estúdio Autoral) antes de avançar Setembro.',
            'warning'
          );
          setActiveTab('ensaios');
        }
        return;
      }

      let runningSchools = sourceSchools;
      const allAnnouncements: EnredoAnnouncementEvent[] = [];
      let lastPlayerSummary: { title: string; description: string; monthName: string } | null = null;

      // Processa cada mês percorrido em ordem estritamente cronológica
      for (let mIdx = currentIdx; mIdx < targetIdx; mIdx++) {
        const mId = SEASON_MONTH_ORDER[mIdx];
        const endDateIso = getMonthEndDateIso(currentYear, mId);

        // 1. Avança gradualmente os enredos das escolas administradas pelo jogo até o fim deste mês
        const lifecycleRes = advanceEnredoLifecycleUpToDate(
          runningSchools,
          currentYear,
          endDateIso,
          userSchoolId
        );
        runningSchools = lifecycleRes.updatedSchools;
        if (lifecycleRes.announcements.length > 0) {
          allAnnouncements.push(...lifecycleRes.announcements);
        }

        // 2. Patrocínios temáticos apenas para escolas da IA que já anunciaram seu enredo
        const hasNewlyAnnounced = lifecycleRes.announcements.length > 0;
        if (hasNewlyAnnounced) {
          const announcedOnlySet = new Set(
            runningSchools.filter((s) => s.id !== userSchoolId && isEnredoAnnounced(s)).map((s) => s.id)
          );
          const withSponsors = ThematicSponsorService.applyThematicSponsorsToAISchools(
            runningSchools.filter((s) => announcedOnlySet.has(s.id)),
            currentYear,
            userSchoolId
          );
          const sponsorMap = new Map(withSponsors.map((s) => [s.id, s]));
          runningSchools = runningSchools.map((s) => sponsorMap.get(s.id) || s);
        }

        // 3. Evolução mensal de barracão, ensaios e finanças
        if (activePlayerSchool) {
          const currentPlayer = runningSchools.find((s) => s.id === activePlayerSchool.id);
          if (currentPlayer) {
            const sim = SeasonCycleService.simulateMonthProgress(currentPlayer, mId);
            runningSchools = runningSchools.map((s) => (s.id === currentPlayer.id ? sim.updatedSchool : s));
            lastPlayerSummary = {
              title: sim.summaryTitle,
              description: sim.summaryDescription,
              monthName: SeasonCycleService.getPeriod(mId).name
            };
          }
        } else {
          runningSchools = runningSchools.map((s) => {
            if (s.isInactive || (s as any).inactive) return s;
            const sim = SeasonCycleService.simulateMonthProgress(s, mId);
            const organicVariation = Math.floor(Math.random() * 5 - 2);
            return {
              ...sim.updatedSchool,
              barracaoProgress: Math.min(100, Math.max(10, (sim.updatedSchool.barracaoProgress || 50) + organicVariation)),
              rehearsalLevel: Math.min(100, Math.max(10, (sim.updatedSchool.rehearsalLevel || 50) + organicVariation))
            };
          });
        }
      }

      // Se chegou em Fevereiro em modo observador ou simulação multi-etapa até Fevereiro, finaliza prontidão de pista das IAs
      if (destinationMonth === 'fevereiro' && options?.isMultiStep) {
        runningSchools = runningSchools.map((s) => {
          if (s.isInactive || (s as any).inactive) return s;
          if (userSchoolId && s.id === userSchoolId) return s;
          return {
            ...s,
            barracaoProgress: Math.min(100, Math.max(88, s.barracaoProgress || 90)),
            rehearsalLevel: Math.min(100, Math.max(86, s.rehearsalLevel || 88)),
            technicalParadeDone: true
          };
        });
      }

      // Situações dinâmicas: ao entrar no novo mês, pode surgir uma decisão
      // para o presidente (uma por avanço, inclusive multi-mês; fevereiro é
      // mês de desfile e o modo observador não recebe). Continuação de
      // cadeia vencida tem prioridade sobre o sorteio (G3). A situação fica
      // pendente na escola do jogador e persiste no save até ser resolvida.
      let finalSchools = runningSchools;
      if (activePlayerSchool && destinationMonth !== 'fevereiro') {
        const playerNow = runningSchools.find((s) => s.id === activePlayerSchool.id);
        if (playerNow) {
          const ctxSituacao = { ano: currentYear, mes: destinationMonth };
          const situacaoSorteada = SituacoesService.situacaoParaMes(playerNow, ctxSituacao);
          if (situacaoSorteada) {
            const playerComPendente = SituacoesService.registrarPendente(
              playerNow,
              situacaoSorteada,
              ctxSituacao
            );
            finalSchools = runningSchools.map((s) =>
              s.id === playerComPendente.id ? playerComPendente : s
            );
          }
        }
      }

      // Patrocínios com contrapartida (G8): parcela do meio cai no mês
      // dela e contrapartida vencida sem entrega falha automaticamente.
      let eventosPatrocinio: string[] = [];
      if (activePlayerSchool) {
        const playerPatrocinio = finalSchools.find((s) => s.id === activePlayerSchool.id);
        if (playerPatrocinio) {
          const resultadoPatrocinio = PatrociniosService.processarAvancoMes(
            playerPatrocinio,
            currentYear,
            destinationMonth
          );
          if (resultadoPatrocinio.eventos.length > 0) {
            eventosPatrocinio = resultadoPatrocinio.eventos;
            finalSchools = finalSchools.map((s) =>
              s.id === resultadoPatrocinio.updatedSchool.id
                ? resultadoPatrocinio.updatedSchool
                : s
            );
            const patrocinioNews: NewsItem[] = eventosPatrocinio.map((texto, i) => ({
              id: `news_patrocinio_contrapartida_${destinationMonth}_${Date.now()}_${i}`,
              year: currentYear,
              title: texto.includes('venceu sem entrega')
                ? 'Contrapartida de patrocínio não entregue'
                : 'Parcela de patrocínio creditada',
              body: texto,
              type: texto.includes('venceu sem entrega') ? 'alert' : 'info',
              date: SeasonCycleService.getPeriod(destinationMonth).name
            }));
            setNews((prev) => [...patrocinioNews, ...prev]);
          }
        }
      }

      // Desenvolvimento por quesito (G10): cada mês que terminou no
      // caminho cobra o plano e progride os quesitos em foco uma única
      // vez (trava de idempotência no estado); fevereiro não processa.
      let eventosDesenvolvimento: string[] = [];
      if (activePlayerSchool) {
        const playerDesenv = finalSchools.find((s) => s.id === activePlayerSchool.id);
        if (playerDesenv) {
          const resultadoDesenv = DesenvolvimentoQuesitosService.processarAvanco(
            playerDesenv,
            currentYear,
            currentSeasonMonth,
            destinationMonth
          );
          if (resultadoDesenv.mesesProcessados.length > 0) {
            finalSchools = finalSchools.map((s) =>
              s.id === resultadoDesenv.updatedSchool.id
                ? resultadoDesenv.updatedSchool
                : s
            );
          }
          if (resultadoDesenv.eventos.length > 0) {
            eventosDesenvolvimento = resultadoDesenv.eventos;
            const desenvNews: NewsItem[] = eventosDesenvolvimento.map((texto, i) => ({
              id: `news_desenvolvimento_${destinationMonth}_${Date.now()}_${i}`,
              year: currentYear,
              title: texto.startsWith('Negligência')
                ? 'Quesito enferrujado por falta de foco'
                : texto.startsWith('Desenvolvimento pausado') ||
                    texto.startsWith('Desenvolvimento em ritmo parcial')
                  ? 'Plano de desenvolvimento apertado pelo caixa'
                  : 'Quesito em evolução no desenvolvimento',
              body: texto,
              type: texto.startsWith('Desenvolvimento de') ? 'info' : 'warning',
              date: SeasonCycleService.getPeriod(destinationMonth).name
            }));
            setNews((prev) => [...desenvNews, ...prev]);
          }
        }
      }

      // Saúde financeira (G6): registra a faixa do novo mês na escola do
      // jogador e alerta uma única vez se ela piorou em relação à última
      // conhecida (notícia no portal + toast; sem repetir no mesmo nível).
      let alertaSaudeFinanceira: string | null = null;
      if (activePlayerSchool) {
        const playerFinal = finalSchools.find((s) => s.id === activePlayerSchool.id);
        if (playerFinal) {
          const resultadoSaude = SaudeFinanceiraService.calcular(playerFinal, {
            ano: currentYear,
            mes: destinationMonth,
            allSchools: finalSchools
          });
          const registro = SaudeFinanceiraService.registrarFaixa(playerFinal, resultadoSaude, {
            ano: currentYear,
            mes: destinationMonth
          });
          finalSchools = finalSchools.map((s) =>
            s.id === registro.updatedSchool.id ? registro.updatedSchool : s
          );
          if (registro.alerta) {
            alertaSaudeFinanceira = registro.alerta.texto;
            const saudeNews: NewsItem = {
              id: `news_saude_financeira_${destinationMonth}_${Date.now()}`,
              year: currentYear,
              title: `Tesouraria em alerta: saúde financeira ${resultadoSaude.faixaLabel.toLowerCase()}`,
              body: registro.alerta.texto,
              type: resultadoSaude.faixa === 'critica' ? 'alert' : 'warning',
              date: SeasonCycleService.getPeriod(destinationMonth).name
            };
            setNews((prev) => [saudeNews, ...prev]);
          }
        }
      }

      setSchools(finalSchools);
      setCurrentSeasonMonth(destinationMonth);
      soundService.playLevelUp();

      // Publica os anúncios oficiais de enredo em ordem cronológica (uma única vez cada)
      publishAnnouncementNews(allAnnouncements);

      const destPeriod = SeasonCycleService.getPeriod(destinationMonth);
      const updatedPlayerSchool = userSchoolId
        ? finalSchools.find((s) => s.id === userSchoolId) || null
        : null;

      // Gera notícias editoriais da imprensa carioca para o novo mês (respeitando apenas enredos já anunciados)
      const newPressArticles = NewsService.generateMonthAdvanceNews(
        destinationMonth,
        currentYear,
        finalSchools,
        updatedPlayerSchool
      );
      if (newPressArticles.length > 0) {
        setNewsArticles((prev) => {
          const merged = NewsService.mergeUniqueArticles(prev, newPressArticles);
          NewsService.saveNews(currentYear, merged);
          return merged;
        });
      }

      const announcementNote =
        allAnnouncements.length > 0
          ? ` ${allAnnouncements.length} ${allAnnouncements.length === 1 ? 'escola anunciou' : 'escolas anunciaram'} enredo neste período.`
          : '';

      if (activePlayerSchool && lastPlayerSummary) {
        const monthNews: NewsItem = {
          id: `news_month_${destinationMonth}_${Date.now()}`,
          year: currentYear,
          title: `${lastPlayerSummary.monthName}: ${lastPlayerSummary.title}`,
          body: `${lastPlayerSummary.description}${announcementNote}`,
          type: 'info',
          date: lastPlayerSummary.monthName
        };
        setNews((prev) => [monthNews, ...prev]);
        const needsSambaReminderInSeptember =
          destinationMonth === 'setembro' &&
          !SeasonCycleService.hasOfficialSambaEnredo(updatedPlayerSchool, currentYear);
        showToast(
          alertaSaudeFinanceira
            ? alertaSaudeFinanceira
            : eventosPatrocinio.length > 0
            ? eventosPatrocinio[eventosPatrocinio.length - 1]
            : eventosDesenvolvimento.length > 0
            ? eventosDesenvolvimento[eventosDesenvolvimento.length - 1]
            : needsSambaReminderInSeptember
            ? `Você entrou em Setembro sem Samba-Enredo oficial! Defina o hino nas eliminatórias ou no Estúdio Autoral antes de avançar para Outubro.`
            : options?.isMultiStep
            ? `Temporada avançada até ${destPeriod.name}!${announcementNote}`
            : `${lastPlayerSummary.monthName}: ${lastPlayerSummary.title}.${announcementNote}`,
          alertaSaudeFinanceira || needsSambaReminderInSeptember ? 'warning' : 'success'
        );
      } else {
        const spectatorNews: NewsItem = {
          id: `news_spectator_${destinationMonth}_${Date.now()}`,
          year: currentYear,
          title: `${destPeriod.name}: ${destPeriod.activityTitle}`,
          body: `Acompanhamento oficial das agremiações: ${destPeriod.description}${announcementNote}`,
          type: destinationMonth === 'fevereiro' ? 'success' : 'info',
          date: destPeriod.name
        };
        setNews((prev) => [spectatorNews, ...prev]);
        showToast(
          destinationMonth === 'fevereiro' && options?.isMultiStep
            ? `Temporada simulada até Fevereiro!${announcementNote}`
            : `Ciclo avançado para ${destPeriod.name}: ${destPeriod.activityTitle}.${announcementNote}`,
          destinationMonth === 'fevereiro' ? 'success' : 'info'
        );
      }

      if (!activePlayerSchool) {
        if (destinationMonth === 'fevereiro' && options?.isMultiStep) {
          setActiveTab('desfile');
        } else if (
          options?.targetTab === 'sorteio' ||
          options?.targetTab === 'desfile' ||
          options?.targetTab === 'apuracao' ||
          options?.targetTab === 'campeas' ||
          options?.targetTab === 'glorias' ||
          options?.targetTab === 'tabela'
        ) {
          setActiveTab(options.targetTab);
        } else {
          setActiveTab('dashboard');
        }
      } else {
        if (options?.targetTab) {
          setActiveTab(options.targetTab);
        } else if (activeTab === 'sorteio' && destPeriod.focusTab) {
          setActiveTab(destPeriod.focusTab);
        }
      }
    },
    [
      schools,
      userSchoolId,
      currentSeasonMonth,
      sorteio,
      history,
      currentYear,
      publishAnnouncementNews,
      showToast,
      activeTab
    ]
  );

  // Avançar 1 mês no Ciclo da Temporada
  const handleAdvanceSeasonMonth = useCallback(
    (targetMonth?: SeasonMonthId, targetTab?: string) => {
      const expectedNext = SeasonCycleService.getNextMonth(currentSeasonMonth);
      if (!expectedNext) {
        showToast('Você já está em Fevereiro! Realize os Desfiles, Apuração e Desfile das Campeãs.', 'info');
        return;
      }

      if (targetMonth && targetMonth !== expectedNext) {
        showToast('O calendário do Carnaval não permite pular etapas pelo botão mensal. Use a simulação de múltiplas etapas no Calendário se desejar avançar vários meses.', 'warning');
        return;
      }

      executeAdvanceToMonth(expectedNext, { targetTab, isMultiStep: false });
    },
    [currentSeasonMonth, executeAdvanceToMonth, showToast]
  );

  // Simular várias etapas de uma vez até um mês alvo (processando cada etapa em ordem cronológica)
  const handleSimulateToMonth = useCallback(
    (targetMonth: SeasonMonthId) => {
      executeAdvanceToMonth(targetMonth, { isMultiStep: true });
    },
    [executeAdvanceToMonth]
  );

  // Simulação rápida até Fevereiro (Desfiles) — respeita aviso de 31/07 quando o jogador controla uma escola
  const handleSimulateAllMonthsToCarnaval = useCallback(() => {
    executeAdvanceToMonth('fevereiro', { isMultiStep: true, targetTab: userSchoolId ? undefined : 'desfile' });
  }, [executeAdvanceToMonth, userSchoolId]);

  // Manipuladores do sistema de Escolas Mirins
  const handleCreateMirimSchool = useCallback(
    (params: CreateMirimSchoolParams) => {
      const created = MirimService.createCustomMirimSchool(params, currentYear, schools);
      setMirimSchools((prev) => {
        const withNew = [...prev, created];
        return MirimService.assignSapucaiSchedule(withNew, currentYear, schools);
      });
      if (created.motherSchoolId) {
        setEspecialWithoutMirimTracker((prev) => ({ ...prev, [created.motherSchoolId!]: 0 }));
      }
      soundService.playLevelUp();
      showToast(
        created.isSocialProject
          ? `Escola Mirim "${created.calledName}" oficializada como Projeto Social (Verba LIESA)!`
          : `Escola Mirim "${created.calledName}" vinculada à ${created.motherSchoolName}!`,
        'success'
      );
    },
    [currentYear, schools, showToast]
  );

  const handleCreateMirimFromStart = useCallback(
    (params: CreateMirimSchoolParams, mgrName: string) => {
      handleCreateMirimSchool(params);
      setManagerName(mgrName);
      if (params.motherSchoolId) {
        setUserSchoolId(params.motherSchoolId);
        setIsSpectatorMode(false);
      } else if (!userSchoolId) {
        setIsSpectatorMode(true);
      }
      setIsGameStarted(true);
      setActiveTab('mirins');
    },
    [handleCreateMirimSchool, userSchoolId]
  );

  const handlePromoteMirimTalent = useCallback(
    (mirimId: string, talentId: string, targetAdultSchoolId: string) => {
      const result = MirimService.promoteTalentToAdultSchool(
        mirimSchools,
        mirimId,
        talentId,
        targetAdultSchoolId,
        schools,
        currentYear
      );
      if (result.promotedTalent) {
        setMirimSchools(result.nextMirims);
        setSchools(result.nextAdultSchools);
        soundService.playLevelUp();
        showToast(
          `${result.promotedTalent.name} promovido para ${result.targetSchoolName} (+${result.boostAmount} no quesito técnico e +2% moral)!`,
          'success'
        );
      }
    },
    [mirimSchools, schools, currentYear, showToast]
  );

  const handleInvestMirimAcademy = useCallback(
    (mirimId: string, motherSchoolId: string) => {
      const result = MirimService.investInMirimAcademy(mirimSchools, mirimId, motherSchoolId, schools);
      if (!result.success) {
        showToast(result.errorMessage || 'Não foi possível investir na base mirim.', 'warning');
        return;
      }
      setMirimSchools(result.nextMirims);
      setSchools(result.nextAdultSchools);
      soundService.playLevelUp();
      showToast(
        `Investimento de R$ ${result.cost.toLocaleString('pt-BR')} aplicado na categoria de base mirim!`,
        'success'
      );
    },
    [mirimSchools, schools, showToast]
  );

  const handleCompleteSingleMirimParade = useCallback(
    (mirimId: string) => {
      if (currentSeasonMonth !== 'fevereiro') {
        soundService.playBuzzer();
        showToast('O desfile mirim só pode ser assistido ou simulado em Fevereiro (mês oficial do Carnaval).', 'warning');
        return;
      }
      const { nextMirims, completedSchool } = MirimService.simulateSingleMirimParade(mirimSchools, mirimId);
      if (completedSchool) {
        setMirimSchools(nextMirims);
        soundService.playSurdoBeat(false);
        const allDoneNow = nextMirims.every((m) => m.paradeSchedule.completed);
        showToast(
          allDoneNow
            ? `${completedSchool.calledName} encerrou os desfiles mirins! A passarela das escolas adultas está liberada!`
            : `${completedSchool.calledName} brilhou na Marquês de Sapucaí (sem julgamento)!`,
          'success'
        );
      }
    },
    [mirimSchools, currentSeasonMonth, showToast]
  );

  const handleSimulateMirimParadeDay = useCallback(
    (slotId: MirimParadeSlotId) => {
      if (currentSeasonMonth !== 'fevereiro') {
        soundService.playBuzzer();
        showToast('O desfile mirim só pode ser assistido ou simulado em Fevereiro (mês oficial do Carnaval).', 'warning');
        return;
      }
      const { nextMirims, paradedCount } = MirimService.simulateMirimParadeDay(mirimSchools, slotId);
      if (paradedCount > 0) {
        setMirimSchools(nextMirims);
        soundService.playSurdoBeat(false);
        const allDoneNow = nextMirims.every((m) => m.paradeSchedule.completed);
        showToast(
          allDoneNow
            ? `Todas as escolas mirins concluíram seus desfiles! A passarela das escolas adultas está liberada!`
            : `${paradedCount} escola(s) mirim(ns) brilharam na Marquês de Sapucaí (desfile festivo sem julgamento)!`,
          'success'
        );
      }
    },
    [mirimSchools, currentSeasonMonth, showToast]
  );

  const handleSimulateAllMirimParades = useCallback(() => {
    if (currentSeasonMonth !== 'fevereiro') {
      soundService.playBuzzer();
      showToast('O desfile mirim só pode ser assistido ou simulado em Fevereiro (mês oficial do Carnaval).', 'warning');
      return;
    }
    const { nextMirims, paradedCount } = MirimService.simulateAllMirimParades(mirimSchools);
    if (paradedCount > 0) {
      setMirimSchools(nextMirims);
      soundService.playLevelUp();
      showToast(
        `Todas as ${paradedCount} apresentações mirins na Marquês de Sapucaí foram concluídas! Os desfiles das escolas adultas estão liberados!`,
        'success'
      );
    }
  }, [mirimSchools, currentSeasonMonth, showToast]);

  // START SCREEN: Displayed first to choose which school to command or spectator mode
  if (!isGameStarted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
        <StartScreenView
          currentYear={currentYear}
          especialSchools={especialSchools}
          ouroSchools={ouroSchools}
          prataSchools={prataSchools}
          bronzeSchools={bronzeSchools}
          avaliacaoSchools={avaliacaoSchools}
          inactiveSchools={inactiveSchools}
          allSchools={schools}
          mirimSchools={mirimSchools}
          onStartGame={handleStartGame}
          onCreateMirimFromStart={handleCreateMirimFromStart}
          onResetSave={() => handleRestartNewSave(null, managerName)}
          onOpenPavilhaoAtelie={handleOpenPavilhaoAtelie}
          initialSchoolId={userSchoolId}
          initialSpectator={isSpectatorMode}
          initialMode={startScreenInitialMode}
        />
        <PavilhaoAtelieModal
          isOpen={isPavilhaoModalOpen}
          onClose={() => setIsPavilhaoModalOpen(false)}
          schools={schools}
          initialSchoolId={pavilhaoModalSchoolId}
          onSaveSchoolPavilhao={handleSaveSchoolPavilhao}
          onRemoveSchoolPavilhao={handleRemoveSchoolPavilhao}
        />
        {/* Floating Notification Toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 animate-bounce">
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs font-bold ${
                toastMessage.type === 'success'
                  ? 'bg-emerald-950/90 text-emerald-200 border-emerald-500/50'
                  : toastMessage.type === 'warning'
                  ? 'bg-amber-950/90 text-amber-200 border-amber-500/50'
                  : toastMessage.type === 'alert'
                  ? 'bg-rose-950/90 text-rose-200 border-rose-500/50'
                  : 'bg-slate-900/90 text-white border-slate-700'
              }`}
            >
              {toastMessage.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
              {toastMessage.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
              {toastMessage.type === 'info' && <Info className="w-4 h-4 text-blue-400" />}
              <span>{toastMessage.text}</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        currentYear={currentYear}
        userSchool={userSchool}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
        sfxEnabled={sfxEnabled}
        setSfxEnabled={setSfxEnabled}
        onResetGame={handleResetGamePrompt}
        onRestartNewSave={() => handleRestartNewSave(null, managerName)}
        onOpenStartScreen={() => setIsGameStarted(false)}
        isSpectatorMode={isSpectatorMode}
        hasSeasonResults={hasParadeResults}
        allParadesCompleted={isAllParadesCompleted}
        completedParadesCount={completedParadeSchoolIds.length}
        totalSchoolsCount={totalSchoolsCount}
        isCampeasAvailable={isAllApuracoesCompleted}
        isSorteioCompleted={isSorteioDone}
        currentMonth={currentSeasonMonth}
        onOpenSeasonCycleModal={() => setIsSeasonCycleModalOpen(true)}
        onBlockedTabClick={(reason) => showToast(reason, 'warning')}
        onOpenLiesaRanking={() => setActiveTab('ranking_liesa')}
        onOpenNewsPortal={() => setActiveTab('imprensa')}
        onOpenTransferHistory={() => setActiveTab('historico_transferencias')}
        onOpenSaveModal={() => setIsSaveModalOpen(true)}
        onOpenPavilhaoAtelie={() => handleOpenPavilhaoAtelie(userSchoolId)}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 sm:pb-8">
        {activeTab === 'dashboard' && userSchool && (
          <DashboardView
            school={userSchool}
            currentYear={currentYear}
            onNavigateTab={setActiveTab}
            news={news}
            onStartSimulation={generateScores}
            hasParadeResults={hasParadeResults}
            allParadesCompleted={isAllParadesCompleted}
            completedParadesCount={completedParadeSchoolIds.length}
            totalParadesCount={totalSchoolsCount}
            onSimulateAllParades={handleCompleteAllParades}
            allApuracoesCompleted={isAllApuracoesCompleted}
            isSorteioCompleted={isSorteioDone}
            currentMonth={currentSeasonMonth}
            onOpenSeasonCycleModal={() => setIsSeasonCycleModalOpen(true)}
            onAdvanceMonth={handleAdvanceSeasonMonth}
            onOpenNewsPortal={() => setActiveTab('imprensa')}
            onOpenPavilhaoAtelie={() => handleOpenPavilhaoAtelie(userSchool.id)}
            onAnnouncePlayerEnredo={handleAnnouncePlayerEnredo}
            allSchools={schools}
            mostrarGuiaPrimeiraTemporada={mostrarGuiaPrimeiraTemporada}
            onDismissGuiaPrimeiraTemporada={handleDismissGuiaPrimeiraTemporada}
            onUpdateSchool={handleUpdateSchool}
            onShowMessage={showToast}
          />
        )}

        {/* MODO OBSERVADOR: Dashboard e categorias de panorama das agremiações */}
        {(!userSchool || isSpectatorMode) && (
          (activeTab === 'dashboard' || activeTab === 'barracao' || activeTab === 'ensaios' || activeTab === 'equipe' || activeTab === 'financas') && (
            <SpectatorSeasonOverview
              schools={schools}
              currentYear={currentYear}
              currentMonth={currentSeasonMonth}
              history={history}
              onNavigateTab={(tab) => {
                if (tab === 'sorteio' || tab === 'desfile' || tab === 'apuracao' || tab === 'campeas' || tab === 'glorias' || tab === 'tabela') {
                  setActiveTab(tab);
                } else {
                  setActiveTab(tab);
                }
              }}
              onAdvanceMonth={handleAdvanceSeasonMonth}
              sorteio={sorteio}
              news={news}
              defaultCategory={
                activeTab === 'barracao' || activeTab === 'ensaios' || activeTab === 'equipe' || activeTab === 'financas'
                  ? activeTab
                  : 'dashboard'
              }
              isAllParadesCompleted={isAllParadesCompleted}
              isAllApuracoesCompleted={isAllApuracoesCompleted}
              completedParadeCount={completedParadeSchoolIds.length}
              totalParadeCount={totalSchoolsCount}
              onOpenSeasonCycleModal={() => setIsSeasonCycleModalOpen(true)}
              onSimulateAllMonthsToCarnaval={handleSimulateAllMonthsToCarnaval}
            />
          )
        )}

        {activeTab === 'mirins' && (
          <EscolasMirinsView
            mirimSchools={mirimSchools}
            adultSchools={schools}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            initialSubTab={mirinsInitialSubTab}
            playerSchoolId={userSchoolId || ''}
            isSpectatorMode={isSpectatorMode}
            especialWithoutMirimTracker={especialWithoutMirimTracker}
            onPromoteTalent={handlePromoteMirimTalent}
            onInvestAcademy={handleInvestMirimAcademy}
            onCompleteSingleMirimParade={handleCompleteSingleMirimParade}
            onSimulateParadeDay={handleSimulateMirimParadeDay}
            onSimulateAllParades={handleSimulateAllMirimParades}
            onCreateMirimSchool={handleCreateMirimSchool}
            onOpenSeasonCycleModal={() => setIsSeasonCycleModalOpen(true)}
            onNavigateToAdultDesfile={() => setActiveTab('desfile')}
          />
        )}

        {activeTab === 'glorias' && (
          <GloriasView
            schools={schools}
            userSchool={userSchool}
            currentYear={currentYear}
            history={history}
            initialSchoolId={gloriasSelectedSchoolId}
          />
        )}

        {activeTab === 'carnavais_passados' && (
          <CarnavaisPassadosModal
            embedded
            isOpen
            onClose={() => setActiveTab('glorias')}
            schools={schools}
            inGameHistory={history}
            currentYear={currentYear}
            userSchool={userSchool}
            onSelectSchool={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'ranking_liesa' && (
          <LiesaRankingModal
            embedded
            isOpen
            onClose={() => setActiveTab('glorias')}
            schools={schools}
            inGameHistory={history}
            currentYear={currentYear}
            userSchool={userSchool}
            onSelectSchool={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'galeria_campeas' && (
          <GaleriaDosCampeoesModal
            embedded
            isOpen
            onClose={() => setActiveTab('glorias')}
            schools={schools}
            history={history}
            currentYear={currentYear}
            initialDivision="especial"
            onSelectSchool={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'ranking_carnavalescos' && (
          <CarnavalescosRankingModal
            embedded
            isOpen
            onClose={() => setActiveTab('glorias')}
            schools={schools}
            inGameHistory={history}
            currentYear={currentYear}
            onSelectSchool={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'ranking_interpretes' && (
          <InterpretesRankingModal
            embedded
            isOpen
            onClose={() => setActiveTab('glorias')}
            schools={schools}
            inGameHistory={history}
            currentYear={currentYear}
            onSelectSchool={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'imprensa' && (
          <NoticiasPortalModal
            embedded
            isOpen
            onClose={() => setActiveTab('dashboard')}
            articles={newsArticles}
            currentYear={currentYear}
            onOpenSchoolProfile={handleOpenSchoolInGlorias}
          />
        )}

        {activeTab === 'historico_transferencias' && (
          <HistoricoTransferenciasModal
            embedded
            isOpen
            onClose={() => setActiveTab(userSchool ? 'equipe' : 'tabela')}
            allSchools={schools}
            inGameTransfers={TransferMarketService.getTransferHistory()}
            currentYear={currentYear}
          />
        )}

        {activeTab === 'pavilhoes' && (
          <PavilhaoAtelieModal
            embedded
            isOpen
            onClose={() => setActiveTab('tabela')}
            schools={schools}
            initialSchoolId={pavilhaoModalSchoolId || userSchoolId}
            onSaveSchoolPavilhao={handleSaveSchoolPavilhao}
            onRemoveSchoolPavilhao={handleRemoveSchoolPavilhao}
          />
        )}

        {activeTab === 'barracao' && userSchool && (
          <BarracaoView
            school={userSchool}
            allSchools={schools}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            onUpdateSchool={handleUpdateSchool}
            onAnnouncePlayerEnredo={handleAnnouncePlayerEnredo}
            onShowMessage={showToast}
            onOpenFreeCarnavalescos={() => {
              setEquipeInitialTab('carnavalescos_livres');
              setActiveTab('equipe');
            }}
          />
        )}

        {activeTab === 'ensaios' && userSchool && (
          <EnsaiosView
            school={userSchool}
            allSchools={schools}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            onUpdateSchool={handleUpdateSchool}
            onShowMessage={showToast}
            onPublishSambaNews={handlePublishSambaNews}
            onOpenNewsPortal={() => setActiveTab('imprensa')}
            onNavigateToBarracao={() => setActiveTab('barracao')}
          />
        )}

        {activeTab === 'equipe' && userSchool && (
          <EquipeView
            school={userSchool}
            allSchools={schools}
            onUpdateSchool={handleUpdateSchool}
            onUpdateAllSchools={setSchools}
            onShowMessage={showToast}
            onOpenNewsPortal={() => setActiveTab('imprensa')}
            onOpenTransferHistory={() => setActiveTab('historico_transferencias')}
            onOpenPavilhaoAtelie={() => handleOpenPavilhaoAtelie(userSchool.id)}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            initialTab={equipeInitialTab}
          />
        )}

        {activeTab === 'financas' && userSchool && (
          <FinancasView
            school={userSchool}
            allSchools={schools}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            history={history}
            sorteio={sorteio}
            onUpdateSchool={handleUpdateSchool}
            onShowMessage={showToast}
            onNavigateToBarracao={() => setActiveTab('barracao')}
          />
        )}

        {/* Trava Geral de Ciclo do Calendário da Temporada: impede assistir desfiles em agosto/setembro ou acessar sorteio antes de julho */}
        {(() => {
          const tabCheck = SeasonCycleService.isTabUnlockedForMonth(activeTab, currentSeasonMonth);
          if (!tabCheck.unlocked) {
            const currentPeriod = SeasonCycleService.getPeriod(currentSeasonMonth);
            const nextMonthId = SeasonCycleService.getNextMonth(currentSeasonMonth);
            const nextPeriod = nextMonthId ? SeasonCycleService.getPeriod(nextMonthId) : null;

            return (
              <div className="bg-slate-900 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 text-center max-w-2xl mx-auto my-8 space-y-6 shadow-2xl animate-fadeIn">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400 shadow-xl shadow-amber-500/10">
                  <Lock className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-flex items-center gap-1.5">
                    CALENDÁRIO OFICIAL DO CARNAVAL • CICLO TEMPORAL
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    Atividade Indisponível em {currentPeriod.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
                    {tabCheck.reason}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-left space-y-2">
                  <div className="flex items-center justify-between text-amber-300 font-bold">
                    <span>Período Atual: {currentPeriod.name}</span>
                    <span>Mês {currentPeriod.monthIndex + 1} de 12</span>
                  </div>
                  <p className="text-slate-400">
                    <strong>Atividade Oficial da Temporada:</strong> {currentPeriod.activityTitle}
                  </p>
                  <p className="text-slate-400">
                    {currentPeriod.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {nextPeriod && (
                    <button
                      onClick={() => handleAdvanceSeasonMonth(nextMonthId || undefined, userSchool ? undefined : 'dashboard')}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer transition transform hover:scale-[1.02]"
                    >
                      <span>Concluir {currentPeriod.name} & Avançar para {nextPeriod.name}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (!userSchool) {
                        setActiveTab('dashboard');
                      } else if (currentPeriod.focusTab && currentPeriod.focusTab !== activeTab) {
                        setActiveTab(currentPeriod.focusTab);
                      } else {
                        setActiveTab('dashboard');
                      }
                    }}
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <span>{userSchool ? `Ir para Atividade de ${currentPeriod.name}` : 'Ir para o Painel do Observador'}</span>
                  </button>

                  <button
                    onClick={() => setIsSeasonCycleModalOpen(true)}
                    className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Ver Linha do Tempo</span>
                  </button>
                </div>
              </div>
            );
          }
          return null;
        })()}

        {activeTab === 'sorteio' && SeasonCycleService.isTabUnlockedForMonth('sorteio', currentSeasonMonth).unlocked && (
          <SorteioOrdemView
            currentYear={currentYear}
            userSchool={userSchool}
            schools={activeSchools}
            history={history}
            sorteio={sorteio}
            completedParadesCount={completedParadeSchoolIds.length}
            onUpdateSorteio={(updated) => setSorteio(updated)}
            onNavigateToDesfile={() => setActiveTab('desfile')}
            onNavigateTab={setActiveTab}
            currentSeasonMonth={currentSeasonMonth}
            onAdvanceMonth={handleAdvanceSeasonMonth}
          />
        )}

        {activeTab === 'desfile' && SeasonCycleService.isTabUnlockedForMonth('desfile', currentSeasonMonth).unlocked && (
          <DesfileSimulator
            currentYear={currentYear}
            userSchool={userSchool}
            schools={activeSchools}
            especialSchools={especialSchools}
            ouroSchools={ouroSchools}
            prataSchools={prataSchools}
            bronzeSchools={bronzeSchools}
            avaliacaoSchools={avaliacaoSchools}
            especialScores={especialScores}
            ouroScores={ouroScores}
            prataScores={prataScores}
            bronzeScores={bronzeScores}
            avaliacaoScores={avaliacaoScores}
            completedSchoolIds={completedParadeSchoolIds}
            sorteio={sorteio}
            mirimSchools={mirimSchools}
            isAllMirimParadesCompleted={isAllMirimParadesCompleted}
            completedMirimParadesCount={completedMirimParadesCount}
            onNavigateToMirimDesfile={() => {
              setMirinsInitialSubTab('desfile');
              setActiveTab('mirins');
            }}
            onSimulateAllMirimParades={handleSimulateAllMirimParades}
            onNavigateToSorteio={() => setActiveTab('sorteio')}
            onCompleteDayParades={handleCompleteDayParades}
            onCompleteParade={handleCompleteParade}
            onRecordParadeTime={handleRecordParadeTime}
            onCompleteParadesForDivision={handleCompleteParadesForDivision}
            onCompleteAllParades={handleCompleteAllParades}
            onApplyVenueParadeImpact={handleApplyVenueParadeImpact}
            onNavigateToApuracao={() => setActiveTab('apuracao')}
          />
        )}

        {activeTab === 'apuracao' && SeasonCycleService.isTabUnlockedForMonth('apuracao', currentSeasonMonth).unlocked && (
          <ApuracaoView
            currentYear={currentYear}
            especialSchools={especialSchools}
            ouroSchools={ouroSchools}
            prataSchools={prataSchools}
            bronzeSchools={bronzeSchools}
            avaliacaoSchools={avaliacaoSchools}
            especialScores={especialScores}
            ouroScores={ouroScores}
            prataScores={prataScores}
            bronzeScores={bronzeScores}
            avaliacaoScores={avaliacaoScores}
            userSchool={userSchool}
            onAdvanceYear={handleAdvanceYear}
            allParadesCompleted={isAllParadesCompleted}
            completedParadeCount={completedParadeSchoolIds.length}
            totalParadeCount={totalSchoolsCount}
            onNavigateToDesfile={() => setActiveTab('desfile')}
            onSimulateAllParades={handleCompleteAllParades}
            onNavigateToCampeas={() => setActiveTab('campeas')}
            divisionStates={divisionStates}
            onUpdateDivisionStates={setDivisionStates}
            quesitosDrawState={quesitosDraw}
            onUpdateQuesitosDraw={setQuesitosDraw}
            sorteio={sorteio}
            history={history}
          />
        )}

        {activeTab === 'campeas' && SeasonCycleService.isTabUnlockedForMonth('campeas', currentSeasonMonth).unlocked && (
          <DesfileCampeasView
            currentYear={currentYear}
            especialSchools={especialSchools}
            especialScores={especialScores}
            userSchool={userSchool}
            onAdvanceYear={handleFinalizeSeasonFromCampeas}
            onApplyFineToUserSchool={handleApplyFineToUserSchool}
            onShowMessage={showToast}
            paradeResults={campeasParadeResults}
            onUpdateParadeResults={setCampeasParadeResults}
            allApuracoesCompleted={isAllApuracoesCompleted}
            onNavigateToApuracao={() => setActiveTab('apuracao')}
            quesitosDraw={quesitosDraw}
            sorteio={sorteio}
            history={history}
            officialEspecialStandings={officialEspecialStandings}
          />
        )}

        {activeTab === 'tabela' && (
          <TabelaView
            currentYear={currentYear}
            especialSchools={especialSchools}
            ouroSchools={ouroSchools}
            prataSchools={prataSchools}
            bronzeSchools={bronzeSchools}
            avaliacaoSchools={avaliacaoSchools}
            inactiveSchools={inactiveSchools}
            userSchool={userSchool}
            history={history}
            onReactivateSchool={handleReactivateSchool}
            onOpenLiesaRanking={() => setActiveTab('ranking_liesa')}
            onOpenPavilhaoAtelie={handleOpenPavilhaoAtelie}
          />
        )}
      </main>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-50 animate-bounce max-w-[90vw] sm:max-w-md">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs font-bold ${
              toastMessage.type === 'success'
                ? 'bg-emerald-950/90 text-emerald-200 border-emerald-500/50'
                : toastMessage.type === 'warning'
                ? 'bg-amber-950/90 text-amber-200 border-amber-500/50'
                : toastMessage.type === 'alert'
                ? 'bg-rose-950/90 text-rose-200 border-rose-500/50'
                : 'bg-slate-900/90 text-white border-slate-700'
            }`}
          >
            {toastMessage.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
            {toastMessage.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
            {toastMessage.type === 'info' && <Info className="w-4 h-4 text-blue-400" />}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* New Game / Setup Modal */}
      <NewGameModal
        isOpen={isNewGameModalOpen}
        especialSchools={especialSchools}
        ouroSchools={ouroSchools}
        prataSchools={prataSchools}
        bronzeSchools={bronzeSchools}
        avaliacaoSchools={avaliacaoSchools}
        inactiveSchools={inactiveSchools}
        onStartGame={handleStartNewGame}
        onOpenCreateMode={() => {
          setIsNewGameModalOpen(false);
          handleResetGamePrompt('create');
        }}
        onClose={() => setIsNewGameModalOpen(false)}
      />

      {/* Season Cycle / Passagem de Tempo Modal */}
      <TemporadaCycleModal
        isOpen={isSeasonCycleModalOpen}
        onClose={() => setIsSeasonCycleModalOpen(false)}
        currentYear={currentYear}
        currentMonth={currentSeasonMonth}
        userSchool={userSchool}
        schools={schools}
        onAdvanceMonth={handleAdvanceSeasonMonth}
        onSimulateToMonth={handleSimulateToMonth}
        onNavigateTab={setActiveTab}
        isSorteioCompleted={isSorteioDone}
        onSimulateAllMonthsToCarnaval={handleSimulateAllMonthsToCarnaval}
      />

      {/* Aviso de 31 de Julho (Regra do Samba Manager) quando o jogador ainda não anunciou seu enredo */}
      {pendingJuly31Advance && userSchool && (
        <div className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border-2 border-amber-500/60 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Regra do Calendário do Samba Manager • Prazo 31/07/{getPrepYearForSeason(currentYear)}
                </span>
                <h3 className="text-lg font-black text-white leading-tight">
                  Seu enredo ainda não foi anunciado oficialmente
                </h3>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                A <strong className="text-white">{userSchool.shortName || userSchool.name}</strong> está atualmente na etapa{' '}
                <strong className="text-amber-300">{getEnredoStageLabel(getSchoolEnredoStage(userSchool))}</strong>.
              </p>
              <p className="text-slate-400">
                No calendário do Samba Manager, todas as escolas devem anunciar seus enredos entre 1º de março e 31 de julho. O jogo{' '}
                <strong className="text-slate-200">nunca escolhe, substitui ou anuncia o seu enredo automaticamente</strong>.
              </p>
              {userSchool.currentEnredo?.title && (
                <div className="mt-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-200">
                  Projeto interno pronto: <strong>"{userSchool.currentEnredo.title}"</strong>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setPendingJuly31Advance(null);
                  setIsSeasonCycleModalOpen(false);
                  setActiveTab('barracao');
                }}
                className="w-full px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer transition shadow-lg shadow-amber-500/20"
              >
                Ir ao Barracão (Pesquisar, Concluir ou Anunciar Enredo)
              </button>

              {userSchool.currentEnredo?.title && (
                <button
                  onClick={() => {
                    const req = pendingJuly31Advance;
                    const res = announcePlayerEnredo(userSchool, currentYear, currentSeasonMonth);
                    setPendingJuly31Advance(null);
                    if (res) {
                      const nextSchools = schools.map((s) =>
                        s.id === res.updatedSchool.id ? res.updatedSchool : s
                      );
                      setSchools(nextSchools);
                      publishAnnouncementNews([res.announcementEvent]);
                      executeAdvanceToMonth(req.targetMonth, {
                        targetTab: req.targetTab,
                        isMultiStep: req.isMultiStep,
                        bypassJuly31Warning: true,
                        schoolsOverride: nextSchools
                      });
                    }
                  }}
                  className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer transition"
                >
                  Anunciar "{userSchool.currentEnredo.title}" Agora e Continuar
                </button>
              )}

              <button
                onClick={() => {
                  const req = pendingJuly31Advance;
                  setPendingJuly31Advance(null);
                  executeAdvanceToMonth(req.targetMonth, {
                    targetTab: req.targetTab,
                    isMultiStep: req.isMultiStep,
                    bypassJuly31Warning: true
                  });
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold text-xs cursor-pointer transition"
              >
                Avançar Mesmo Assim (Sem Anunciar Agora)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Situação dinâmica aguardando decisão do presidente */}
      {isGameStarted && userSchool && pendingSituacao && pendingSituacaoState && (
        <SituacaoModal
          situacao={pendingSituacao}
          school={userSchool}
          contexto={{
            ano: pendingSituacaoState.ano || currentYear,
            mes: pendingSituacaoState.mes || currentSeasonMonth
          }}
          onChoose={handleResolveSituacao}
        />
      )}

      {/* Gerenciador de Saves Dexie.js (IndexedDB + Slots + JSON Import/Export) */}
      <SaveGameModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        currentGameState={currentGameState}
        currentMetadata={currentSaveMetadata}
        onLoadGame={handleLoadGameFromSave}
      />
    </div>
  );
}
