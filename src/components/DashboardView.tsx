import React from 'react';
import { School, NewsItem } from '../types/carnaval';
import { getSchoolConsolidatedStats } from '../data/carnavalData';
import {
  cleanSchoolName,
  getSchoolCorporateName,
  getSchoolDenomination
} from '../utils/schoolNameUtils';
import {
  Trophy,
  Calendar,
  Sparkles,
  Award,
  Users,
  Compass,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Crown,
  Dices,
  Lock,
  Clock,
  CheckCircle2,
  Zap,
  ChevronRight,
  Flame,
  Hammer,
  Music,
  Wallet,
  BookOpen,
  ClipboardCheck,
  Navigation,
  Radio,
  ExternalLink,
  Flag,
  Scissors
} from 'lucide-react';
import { SeasonMonthId } from '../types/seasonCycle';
import { SEASON_PERIODS, SeasonCycleService } from '../services/seasonCycleService';
import { SchoolPavilhaoBadge } from './SchoolPavilhaoBadge';
import { getActiveSchoolPavilhaoImage } from '../services/pavilhaoStorageService';
import {
  formatDateBR,
  getEnredoStageLabel,
  getPlayerEnredoReminder,
  getSchoolEnredoStage,
  isEnredoAnnounced
} from '../services/enredoLifecycleService';
import { VenueEconomyService } from '../services/venueEconomyService';
import { HistoricoDecisoesPanel } from './HistoricoDecisoesPanel';
import { ObjetivosTemporadaPanel } from './ObjetivosTemporadaPanel';
import { RelatorioTemporadaPanel } from './RelatorioTemporadaPanel';
import { SaudeFinanceiraPanel } from './SaudeFinanceiraPanel';
import { DesenvolvimentoQuesitosPanel } from './DesenvolvimentoQuesitosPanel';
import { PatrociniosService, NOME_MES_PATROCINIO } from '../services/patrociniosService';

interface DashboardViewProps {
  school: School;
  currentYear: number;
  onNavigateTab: (tab: string) => void;
  news: NewsItem[];
  onStartSimulation: () => void;
  hasParadeResults: boolean;
  allParadesCompleted?: boolean;
  completedParadesCount?: number;
  totalParadesCount?: number;
  onSimulateAllParades?: () => void;
  allApuracoesCompleted?: boolean;
  isSorteioCompleted?: boolean;
  currentMonth?: SeasonMonthId;
  onOpenSeasonCycleModal?: () => void;
  onAdvanceMonth?: (targetMonth?: SeasonMonthId) => void;
  onOpenNewsPortal?: () => void;
  onOpenPavilhaoAtelie?: () => void;
  onAnnouncePlayerEnredo?: () => boolean;
  /** Todas as escolas (grupo de concorrentes dos objetivos da temporada). */
  allSchools?: School[];
  mostrarGuiaPrimeiraTemporada?: boolean;
  onDismissGuiaPrimeiraTemporada?: () => void;
  /** Atualiza a escola do jogador (plano de desenvolvimento G10). */
  onUpdateSchool?: (updatedSchool: School) => void;
  onShowMessage?: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  school,
  currentYear,
  onNavigateTab,
  news,
  onStartSimulation,
  hasParadeResults,
  allParadesCompleted = false,
  completedParadesCount = 0,
  totalParadesCount = 53,
  onSimulateAllParades,
  allApuracoesCompleted = false,
  isSorteioCompleted = true,
  currentMonth = 'marco',
  onOpenSeasonCycleModal,
  onAdvanceMonth,
  onOpenNewsPortal,
  onOpenPavilhaoAtelie,
  onAnnouncePlayerEnredo,
  allSchools,
  mostrarGuiaPrimeiraTemporada = false,
  onDismissGuiaPrimeiraTemporada,
  onUpdateSchool,
  onShowMessage
}) => {
  const stats = getSchoolConsolidatedStats(school);
  const venueProfile = VenueEconomyService.getVenueProfile(school.division);
  const currentPeriod = SeasonCycleService.getPeriod(currentMonth);
  const currentMonthIdx = SEASON_PERIODS.findIndex((p) => p.id === currentMonth);
  const nextMonthId = SeasonCycleService.getNextMonth(currentMonth);
  const nextPeriod = nextMonthId ? SeasonCycleService.getPeriod(nextMonthId) : null;

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Hero Banner with School Colors & Heritage */}
      <div
        className="relative overflow-hidden rounded-2xl p-6 sm:p-8 border shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${school.colors.primary}dd 0%, #090d16 80%)`,
          borderColor: school.colors.border || '#334155'
        }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            {/* Clean Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-200/90">
              <span className="font-bold uppercase tracking-wider text-amber-300">
                {school.division === 'especial'
                  ? 'Grupo Especial'
                  : school.division === 'ouro'
                  ? 'Série Ouro'
                  : school.division === 'prata'
                  ? 'Série Prata'
                  : school.division === 'bronze'
                  ? 'Série Bronze'
                  : 'Grupo de Avaliação'}
              </span>
              <span className="text-white/35">·</span>
              <span className="font-semibold text-amber-200">
                {venueProfile.shortName} ({venueProfile.governingLeague})
              </span>
              <span className="text-white/35">·</span>
              <span className="tabular-nums">
                Fundada em {school.foundationYear} · {school.neighborhood}
                {school.cityState ? ` (${school.cityState})` : ''}
              </span>
              <span className="text-white/35 hidden sm:inline">·</span>
              <span className="text-slate-300 hidden sm:inline">
                {getSchoolDenomination(school)} · {getSchoolCorporateName(school)}
              </span>
              <span className="text-white/35">·</span>
              <button
                type="button"
                onClick={() => onNavigateTab('financas')}
                className="font-semibold text-emerald-300 hover:text-emerald-200 underline-offset-4 hover:underline cursor-pointer transition tabular-nums"
                title="Clique para gerenciar e reformar a quadra na Tesouraria"
              >
                {school.quadraName || 'Quadra Social'} (Nível {school.quadraLevel || 1})
              </button>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              {getActiveSchoolPavilhaoImage(school) && (
                <SchoolPavilhaoBadge
                  school={school}
                  size="lg"
                  showEmbroideredTag
                  onClick={onOpenPavilhaoAtelie}
                  title="Clique para editar ou trocar o pavilhão bordado da escola"
                />
              )}
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {cleanSchoolName(school)}
                </h1>

                <p className="text-sm font-medium text-amber-200/90 flex items-center gap-2 flex-wrap">
                  <span className="italic">"{school.nickname}"</span>
                  <span className="text-white/30">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    {school.customSymbolPhoto && (
                      <img
                        src={school.customSymbolPhoto}
                        alt={school.symbol}
                        className="w-5 h-5 rounded-full object-cover border border-amber-400/70"
                        title="Foto oficial registrada via câmera"
                      />
                    )}
                    <span>Símbolo: {school.symbol}</span>
                  </span>
                </p>

                {onOpenPavilhaoAtelie && (
                  <button
                    type="button"
                    onClick={onOpenPavilhaoAtelie}
                    className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/40 hover:bg-black/60 text-amber-300 border border-white/15 text-[11px] font-semibold transition cursor-pointer"
                  >
                    <Scissors className="w-3.5 h-3.5 text-amber-400" />
                    <span>
                      {getActiveSchoolPavilhaoImage(school)
                        ? 'Editar Pavilhão Bordado'
                        : 'Enviar & Bordar Pavilhão'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Clean Trophy Summary Row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-200 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  <strong className="text-white">{stats.totalEspecialTitles}</strong> Especial ({stats.totalEspecialVices} vices)
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>
                  <strong className="text-white">{stats.totalOuroTitles}</strong> Ouro ({stats.totalOuroVices} vices)
                </span>
              </span>
              {stats.totalPrataTitles > 0 && (
                <span>
                  <strong className="text-white">{stats.totalPrataTitles}</strong> Prata
                </span>
              )}
              {stats.totalBronzeTitles > 0 && (
                <span>
                  <strong className="text-white">{stats.totalBronzeTitles}</strong> Bronze
                </span>
              )}
              <span className="text-amber-300 font-semibold">
                Total: {stats.grandTotalTitles} título{stats.grandTotalTitles === 1 ? '' : 's'} · {stats.grandTotalConquests} conquistas
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab('glorias')}
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold underline-offset-4 hover:underline transition cursor-pointer"
              >
                <span>Sala de Glórias</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Action Buttons (strictly respecting the season calendar cycle) */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto items-stretch sm:items-center">
            {/* If NOT February: Showcase the CURRENT MONTH'S activity and keep Desfiles/Apuração locked */}
            {currentMonth !== 'fevereiro' ? (
              <>
                {/* Current Month Official Activity Button */}
                <button
                  onClick={() => {
                    if (currentPeriod.focusTab && currentPeriod.focusTab !== 'dashboard') {
                      onNavigateTab(currentPeriod.focusTab);
                    } else if (onOpenSeasonCycleModal) {
                      onOpenSeasonCycleModal();
                    }
                  }}
                  className="px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-black text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 hover:from-amber-300 hover:to-amber-500 shadow-amber-500/25 ring-2 ring-amber-400/40"
                >
                  <Calendar className="w-4 h-4 shrink-0 text-slate-950" />
                  <span className="truncate">
                    {currentPeriod.name}: {currentPeriod.activityTitle}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-950" />
                </button>

                {/* Sorteio da Ordem (Only unlocked in July or later) */}
                {currentMonthIdx >= 4 ? (
                  <button
                    onClick={() => onNavigateTab('sorteio')}
                    className={`px-4 sm:px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                      !isSorteioCompleted
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        : 'bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-slate-700'
                    }`}
                  >
                    <Dices className="w-4 h-4 shrink-0" />
                    <span>{!isSorteioCompleted ? 'Definir Ordem de Desfile (Pendente)' : 'Ordem de Desfile'}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (onOpenSeasonCycleModal) onOpenSeasonCycleModal();
                    }}
                    title="O Sorteio Oficial das Ordens de Desfile acontece em Julho!"
                    className="px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 border border-slate-800 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm font-bold"
                  >
                    <Lock className="w-4 h-4 text-amber-500/80 shrink-0" />
                    <span>Sorteio da Ordem (Julho)</span>
                  </button>
                )}

                {/* Desfiles: Locked before February */}
                <button
                  onClick={() => {
                    if (onOpenSeasonCycleModal) onOpenSeasonCycleModal();
                  }}
                  title="Os desfiles oficiais acontecem apenas em Fevereiro!"
                  className="px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-400 border border-slate-800 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm font-bold opacity-85 hover:opacity-100 transition"
                >
                  <Lock className="w-4 h-4 text-amber-500/80 shrink-0" />
                  <span>Desfiles (Fevereiro)</span>
                </button>

                {/* Apuração: Locked before February */}
                <button
                  onClick={() => {
                    if (onOpenSeasonCycleModal) onOpenSeasonCycleModal();
                  }}
                  title="A apuração das notas ocorre apenas em Fevereiro após os desfiles!"
                  className="px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-400 border border-slate-800 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm font-bold opacity-85 hover:opacity-100 transition"
                >
                  <Lock className="w-4 h-4 text-amber-500/80 shrink-0" />
                  <span>Apuração (Fevereiro)</span>
                </button>
              </>
            ) : (
              /* If in February: All Parade, Apuração and Campeãs actions are live! */
              <>
                <button
                  onClick={() => onNavigateTab('sorteio')}
                  className={`px-4 sm:px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                    !isSorteioCompleted
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-slate-700'
                  }`}
                >
                  <Dices className="w-4 h-4 shrink-0" />
                  <span>{!isSorteioCompleted ? 'Definir Ordem de Desfile (Pendente)' : 'Ordem de Desfile'}</span>
                </button>

                <button
                  onClick={() => {
                    if (!isSorteioCompleted) {
                      onNavigateTab('sorteio');
                    } else {
                      onNavigateTab('desfile');
                    }
                  }}
                  className={`px-4 sm:px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                    !isSorteioCompleted
                      ? 'bg-slate-950/80 hover:bg-slate-900 text-slate-500 border border-slate-800'
                      : !allParadesCompleted
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {!isSorteioCompleted ? (
                    <>
                      <Lock className="w-4 h-4 text-amber-500/80 shrink-0" />
                      <span className="truncate">Desfiles (Aguardando Sorteio)</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span className="truncate">
                        {!allParadesCompleted
                          ? `Assistir & Simular Desfiles (${completedParadesCount}/${totalParadesCount})`
                          : 'Ver Desfiles (Concluídos)'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    // A apuração nunca deve disparar a simulação de notas.
                    // As notas já precisam existir porque foram geradas no encerramento de cada desfile.
                    onNavigateTab('apuracao');
                  }}
                  className={`px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-black text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                    allParadesCompleted
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-emerald-500/25 ring-2 ring-emerald-400/50'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  <Trophy className={`w-4 h-4 shrink-0 ${allParadesCompleted ? 'text-slate-950' : 'text-amber-400/60'}`} />
                  <span className="truncate">
                    {allParadesCompleted
                      ? 'Apuração das Notas (Liberada)'
                      : 'Apuração (Aguarda Desfiles)'}
                  </span>
                </button>

                {allApuracoesCompleted && (
                  <button
                    onClick={() => onNavigateTab('campeas')}
                    className="px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-black text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 shadow-amber-500/25 ring-2 ring-amber-400/40"
                  >
                    <Crown className="w-4 h-4 shrink-0 text-slate-950" />
                    <span className="truncate">Desfile das Campeãs (G6)</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Sambódromo Oficial da Divisão & Impacto em Finanças / Quadra */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
            Sambódromo Oficial · {venueProfile.governingLeague} · {venueProfile.divisionsSummary}
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            {venueProfile.fullName}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
            {venueProfile.atmosphereSummary} <span className="text-slate-400">{venueProfile.promotionMilestoneNote}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0 text-xs">
          <div className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Patrocínio</div>
            <div className="font-mono font-bold text-emerald-400 tabular-nums mt-0.5">
              {venueProfile.sponsorshipMultiplier.toFixed(2)}x
            </div>
          </div>
          <div className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Retorno Base</div>
            <div className="font-mono font-bold text-white tabular-nums mt-0.5">
              R$ {(venueProfile.baseParadeVisibilityPayout / 1000).toFixed(0)}k
            </div>
          </div>
          <div className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Moral Quadra</div>
            <div className="font-mono font-bold text-amber-300 tabular-nums mt-0.5">
              +{venueProfile.baseMoraleGainOnGoodParade}%
            </div>
          </div>
        </div>
      </div>

      {/* Ciclo Completo da Temporada (Passagem do Tempo de Março a Fevereiro) */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                Ciclo da Temporada · Carnaval {currentYear}
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Cronograma mensal oficial da avaliação pós-carnaval até o Desfile das Campeãs.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-medium text-slate-300 tabular-nums">
              Mês atual: <strong className="text-amber-300">{currentPeriod.name}</strong> ({currentMonthIdx + 1}/12)
            </span>

            {onOpenSeasonCycleModal && (
              <button
                onClick={onOpenSeasonCycleModal}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Calendário Completo</span>
              </button>
            )}
          </div>
        </div>

        {/* Current Active Period Card */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-950/90 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
              <span className="text-amber-400">Em andamento · {currentPeriod.name}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{currentPeriod.phaseCategory}</span>
            </div>

            <h4 className="text-lg font-bold text-white">
              {currentPeriod.activityTitle}
            </h4>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {currentPeriod.description}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigateTab(currentPeriod.focusTab)}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Acessar {currentPeriod.name === 'fevereiro' ? 'Desfiles' : 'Atividade'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {onAdvanceMonth && nextPeriod && (
              currentMonth === 'setembro' && !SeasonCycleService.hasOfficialSambaEnredo(school, currentYear) ? (
                <button
                  onClick={() => onNavigateTab(school.currentEnredo ? 'ensaios' : 'barracao')}
                  className="px-3.5 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  title="Defina o Samba-Enredo oficial antes de avançar Setembro"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{school.currentEnredo ? 'Definir Samba-Enredo (Obrigatório)' : 'Definir Enredo & Samba'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => onAdvanceMonth()}
                  className="px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5 fill-slate-950" />
                  <span>Avançar para {nextPeriod.name}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )
            )}
          </div>
        </div>

        {currentMonth === 'setembro' && !SeasonCycleService.hasOfficialSambaEnredo(school, currentYear) && (
          <div className="px-3.5 py-2.5 rounded-xl bg-rose-950/35 border border-rose-500/35 text-xs text-rose-200 flex items-center justify-between gap-3 flex-wrap">
            <span>
              <strong className="text-rose-100">Trava Obrigatória de Setembro:</strong> escolha o samba campeão nas eliminatórias ou componha um Samba Autoral antes de avançar para Outubro.
            </span>
          </div>
        )}

        {/* 12 Months Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 pt-1">
          {SEASON_PERIODS.map((period, idx) => {
            const isCompleted = idx < currentMonthIdx;
            const isCurrent = idx === currentMonthIdx;

            return (
              <div
                key={period.id}
                onClick={() => {
                  if (onOpenSeasonCycleModal) onOpenSeasonCycleModal();
                }}
                className={`p-3 rounded-xl border transition text-left cursor-pointer flex flex-col justify-between min-h-[84px] ${
                  isCurrent
                    ? 'bg-amber-500/15 border-amber-400/70'
                    : isCompleted
                    ? 'bg-slate-950/70 border-emerald-500/25 hover:border-emerald-500/50'
                    : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    className={`font-bold uppercase tracking-wide ${
                      isCurrent
                        ? 'text-amber-300'
                        : isCompleted
                        ? 'text-emerald-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {period.name}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : isCurrent ? (
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  ) : (
                    <Lock className="w-3 h-3 text-slate-600 shrink-0" />
                  )}
                </div>

                <div className="text-[11px] font-semibold text-white line-clamp-2 my-1 leading-snug">
                  {period.activityTitle}
                </div>

                <div className="text-[10px] font-medium">
                  {isCompleted ? (
                    <span className="text-emerald-400">Concluído</span>
                  ) : isCurrent ? (
                    <span className="text-amber-300">Mês atual</span>
                  ) : (
                    <span className="text-slate-500">Previsto</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preparation Metrics & Readiness Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Barracão Progress */}
        <div
          onClick={() => onNavigateTab('barracao')}
          className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 transition cursor-pointer group shadow"
        >
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Alegorias & Fantasias</span>
            <span className="font-mono text-amber-400 font-bold">{school.barracaoProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 mb-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-yellow-400 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${school.barracaoProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Status no Barracão</span>
            <span className="text-amber-400 font-bold group-hover:underline flex items-center gap-1">
              Gerenciar <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Rehearsal / Quadra Progress */}
        <div
          onClick={() => onNavigateTab('ensaios')}
          className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 transition cursor-pointer group shadow"
        >
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Harmonia & Ensaios</span>
            <span className="font-mono text-emerald-400 font-bold">{school.rehearsalLevel}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 mb-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${school.rehearsalLevel}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Ensaio Técnico na Sapucaí</span>
            <span className="text-emerald-400 font-bold group-hover:underline flex items-center gap-1">
              {school.technicalParadeDone ? 'Realizado' : 'Pendente'} <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Budget Status */}
        <div
          onClick={() => onNavigateTab('financas')}
          className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 transition cursor-pointer group shadow"
        >
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Tesouraria</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-black text-white font-mono mb-2">
            R$ {school.budget.toLocaleString('pt-BR')}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Patrocínios & Bilheteria</span>
            <span className="text-emerald-400 font-bold group-hover:underline flex items-center gap-1">
              Ver Caixa <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Fan Base & Community */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Moral da Comunidade</span>
            <Users className="w-4 h-4 text-rose-400" />
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 mb-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-500 to-pink-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${school.fanBaseMorale}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Empolgação dos Componentes</span>
            <span className="text-rose-400 font-bold">{school.fanBaseMorale}%</span>
          </div>
        </div>
      </div>

      {/* Enredo Banner & Staff Quick Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enredo Info */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Compass className="w-4 h-4" />
              <span>Enredo do Carnaval {currentYear}</span>
              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                  isEnredoAnnounced(school)
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                }`}
              >
                {getEnredoStageLabel(getSchoolEnredoStage(school))}
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('barracao')}
              className="text-xs text-amber-400 hover:underline font-semibold cursor-pointer"
            >
              {school.currentEnredo ? 'Gerenciar no Barracão' : 'Definir no Barracão'}
            </button>
          </div>

          {school.currentEnredo ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {school.currentEnredo.themeType}
                </span>
                <h3 className="text-lg font-bold text-white">
                  "{school.currentEnredo.title}"
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {school.currentEnredo.synopsis}
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <div className="flex flex-wrap items-center gap-4">
                  <span>
                    Bônus Estético: <strong className="text-emerald-400">+{school.currentEnredo.qualityBoost} pts</strong>
                  </span>
                  <span>
                    Investimento de Produção: <strong className="text-white">R$ {school.currentEnredo.cost.toLocaleString('pt-BR')}</strong>
                  </span>
                  {isEnredoAnnounced(school) && school.enredoLifecycle?.announcedAt && (
                    <span className="text-emerald-400 font-semibold">
                      Anunciado em {formatDateBR(school.enredoLifecycle.announcedAt)}
                    </span>
                  )}
                </div>

                {!isEnredoAnnounced(school) && onAnnouncePlayerEnredo && (
                  <button
                    type="button"
                    onClick={() => onAnnouncePlayerEnredo()}
                    className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer transition"
                  >
                    Anunciar Enredo Oficialmente
                  </button>
                )}
              </div>

              {/* Samba-Enredo Status Strip */}
              {(() => {
                const dispute =
                  school.sambaDispute && school.sambaDispute.seasonYear === currentYear
                    ? school.sambaDispute
                    : undefined;
                const isCrowned = dispute?.stage === 'consagrado';
                return (
                  <div className="mt-2 p-3.5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <Music className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="font-bold text-white">
                          {isCrowned
                            ? `Hino Oficial: ${dispute.championTitleLabel}`
                            : dispute
                            ? `Disputa de Samba-Enredo em andamento (${dispute.stage === 'inscricoes' ? 'Corte Inicial' : dispute.stage === 'semifinal' ? 'Semifinal' : 'Grande Final'})`
                            : 'Disputa de Samba-Enredo na Quadra'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {isCrowned && dispute?.championComposers
                          ? `${dispute.championComposers} · Bônus ativo nas notas de pista`
                          : dispute
                          ? `Clima da quadra: ${dispute.quadraAtmosphere}% · Lotação: ${dispute.attendancePercent}%`
                          : 'Reúna as 6 parcerias na quadra para eleger o samba oficial deste Carnaval.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('ensaios')}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
                    >
                      <span>{isCrowned ? 'Ver Hino na Quadra' : dispute ? 'Continuar Eliminatórias' : 'Abrir Disputa'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 text-center space-y-2">
              <p className="text-xs text-amber-300 font-semibold">
                {getPlayerEnredoReminder(school, currentMonth || 'marco', currentYear)?.title ||
                  `Nenhum enredo definido ainda para o Carnaval ${currentYear}!`}
              </p>
              <p className="text-[11px] text-slate-300 max-w-xl mx-auto">
                {getPlayerEnredoReminder(school, currentMonth || 'marco', currentYear)?.message ||
                  'Pesquise, crie ou escolha seu enredo no Barracão e decida quando anunciá-lo oficialmente.'}
              </p>
              <button
                onClick={() => onNavigateTab('barracao')}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer"
              >
                Abrir Barracão (Pesquisar e Definir Enredo)
              </button>
            </div>
          )}

          {/* Key Staff Cards */}
          <div className="pt-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Comissão de Carnaval & Mestres Titulares
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Carnavalesco</div>
                <div className="text-xs font-bold text-white truncate">{school.staff.carnavalesco.name}</div>
                <div className="text-[10px] text-amber-400 font-semibold">Nota {school.staff.carnavalesco.rating}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Mestre de Bateria</div>
                <div className="text-xs font-bold text-white truncate">{school.staff.mestreBateria.name}</div>
                <div className="text-[10px] text-amber-400 font-semibold">Nota {school.staff.mestreBateria.rating}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Intérprete Oficial</div>
                <div className="text-xs font-bold text-white truncate">{school.staff.interprete.name}</div>
                <div className="text-[10px] text-amber-400 font-semibold">Nota {school.staff.interprete.rating}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Jornal do Samba (Brasfoot News Feed) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-amber-400 font-bold text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Jornal da Sapucaí</span>
            </div>
            {onOpenNewsPortal && (
              <button
                onClick={onOpenNewsPortal}
                className="text-[11px] font-bold text-amber-400 hover:text-amber-300 underline flex items-center gap-1 cursor-pointer"
                title="Acessar Portal Oficial Voz da Passarela / Folia News"
              >
                <span>Folia News</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pt-3 pr-1 max-h-72">
            {news.map((item, itemIdx) => (
              <div
                key={`${item.id}-${itemIdx}`}
                className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1 hover:border-slate-700 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300">{item.title}</span>
                  <span className="text-[10px] text-slate-500">{item.date}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Saúde financeira e runway (G6) */}
      <SaudeFinanceiraPanel
        school={school}
        allSchools={allSchools && allSchools.length > 0 ? allSchools : [school]}
        currentYear={currentYear}
        currentMonth={currentMonth}
      />

      {/* Contrapartida de patrocínio pendente (G8): aviso curto, detalhe em Finanças */}
      {(() => {
        const contrato = PatrociniosService.contratoAtivo(school, currentYear);
        if (!contrato) return null;
        return (
          <button
            type="button"
            onClick={() => onNavigateTab('financas')}
            className="w-full text-left bg-amber-500/10 border border-amber-500/40 rounded-xl px-5 py-3 text-xs text-amber-200 cursor-pointer"
          >
            Patrocínio {contrato.patrocinador}: a contrapartida “{contrato.contrapartida.titulo}”
            vence em {NOME_MES_PATROCINIO[contrato.mesVencimento]} e custa R${' '}
            {contrato.contrapartida.custo.toLocaleString('pt-BR')} para entregar. Toque para
            resolver em Finanças — passar do vencimento é falha automática.
          </button>
        );
      })()}

      {/* Desenvolvimento por quesito estilo F1 (G10) */}
      <DesenvolvimentoQuesitosPanel
        school={school}
        currentYear={currentYear}
        currentMonth={currentMonth}
        onUpdateSchool={onUpdateSchool}
        onShowMessage={onShowMessage}
      />

      {/* Objetivos da temporada + guia da primeira temporada (G4) */}
      <ObjetivosTemporadaPanel
        school={school}
        allSchools={allSchools && allSchools.length > 0 ? allSchools : [school]}
        currentYear={currentYear}
        mostrarGuia={mostrarGuiaPrimeiraTemporada}
        onDismissGuia={onDismissGuiaPrimeiraTemporada}
        onNavigateTab={onNavigateTab}
      />

      {/* Relatório de fim de temporada: quesitos ano a ano (G5; some até o 1º fechamento) */}
      <RelatorioTemporadaPanel school={school} currentYear={currentYear} />

      {/* Memória de decisões + consequências de cadeia a caminho (G3) */}
      <HistoricoDecisoesPanel school={school} currentYear={currentYear} />
    </div>
  );
};
