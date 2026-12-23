import React, { useState, useRef, useEffect, useMemo } from 'react';
import { School } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  Trophy,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Sparkles,
  RotateCcw,
  Coins,
  Heart,
  AlertTriangle,
  Menu,
  X,
  LayoutDashboard,
  Table,
  Hammer,
  Users,
  Wallet,
  Music,
  Award,
  Crown,
  Dices,
  Calendar,
  Lock,
  Newspaper,
  ArrowLeftRight,
  HardDrive,
  GraduationCap,
  Flag,
  History,
  Palette,
  SlidersHorizontal,
  ChevronDown,
  Home
} from 'lucide-react';
import { SeasonCycleService } from '../services/seasonCycleService';
import { SeasonMonthId } from '../types/seasonCycle';
import { soundService } from '../services/soundService';
import { SchoolPavilhaoBadge } from './SchoolPavilhaoBadge';
import { getActiveSchoolPavilhaoImage } from '../services/pavilhaoStorageService';

interface NavbarProps {
  currentYear: number;
  userSchool: School | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  sfxEnabled: boolean;
  setSfxEnabled: (enabled: boolean) => void;
  onResetGame: () => void;
  onRestartNewSave?: () => void;
  isSpectatorMode: boolean;
  hasSeasonResults: boolean;
  allParadesCompleted?: boolean;
  completedParadesCount?: number;
  totalSchoolsCount?: number;
  onOpenStartScreen?: () => void;
  isCampeasAvailable?: boolean;
  isSorteioCompleted?: boolean;
  currentMonth?: string;
  onOpenSeasonCycleModal?: () => void;
  onBlockedTabClick?: (reason: string) => void;
  onOpenLiesaRanking?: () => void;
  onOpenNewsPortal?: () => void;
  onOpenTransferHistory?: () => void;
  onOpenSaveModal?: () => void;
  onOpenPavilhaoAtelie?: () => void;
}

type PrimarySectionId = 'painel' | 'gestao' | 'escolas' | 'avenida' | 'memoria' | 'imprensa';

interface SubTabItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  meta?: string | null;
  locked?: boolean;
  lockReason?: string;
}

interface PrimarySection {
  id: PrimarySectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  defaultTab: string;
  subTabs: SubTabItem[];
  hideIfSpectator?: boolean;
}

const DIVISION_LABELS: Record<string, string> = {
  especial: 'Especial',
  ouro: 'Ouro',
  prata: 'Prata',
  bronze: 'Bronze',
  avaliacao: 'Avaliação'
};

export const Navbar: React.FC<NavbarProps> = ({
  currentYear,
  userSchool,
  activeTab,
  setActiveTab,
  voiceEnabled,
  setVoiceEnabled,
  sfxEnabled,
  setSfxEnabled,
  onResetGame,
  onRestartNewSave,
  isSpectatorMode,
  allParadesCompleted = false,
  completedParadesCount = 0,
  totalSchoolsCount = 80,
  onOpenStartScreen,
  isCampeasAvailable = false,
  isSorteioCompleted = true,
  currentMonth = 'marco',
  onOpenSeasonCycleModal,
  onBlockedTabClick,
  onOpenSaveModal,
  onOpenPavilhaoAtelie
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [systemMenuOpen, setSystemMenuOpen] = useState<boolean>(false);
  const systemMenuRef = useRef<HTMLDivElement>(null);

  const currentMonthId = (currentMonth as SeasonMonthId) || 'marco';
  const currentPeriod = SeasonCycleService.getPeriod(currentMonthId);
  const isPlayerMode = Boolean(userSchool && !isSpectatorMode);

  // Close system popover on outside click or Escape
  useEffect(() => {
    if (!systemMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (systemMenuRef.current && !systemMenuRef.current.contains(e.target as Node)) {
        setSystemMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSystemMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [systemMenuOpen]);

  const sections: PrimarySection[] = useMemo(() => {
    const sorteioCheck = SeasonCycleService.isTabUnlockedForMonth('sorteio', currentMonthId);
    const desfileCheck = SeasonCycleService.isTabUnlockedForMonth('desfile', currentMonthId);
    const apuracaoCheck = SeasonCycleService.isTabUnlockedForMonth('apuracao', currentMonthId);
    const campeasCheck = SeasonCycleService.isTabUnlockedForMonth('campeas', currentMonthId);

    const list: PrimarySection[] = [
      {
        id: 'painel',
        label: 'Painel',
        icon: LayoutDashboard,
        defaultTab: 'dashboard',
        subTabs: [{ id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard }]
      },
      {
        id: 'gestao',
        label: 'Gestão',
        icon: Hammer,
        defaultTab: 'barracao',
        hideIfSpectator: true,
        subTabs: [
          {
            id: 'barracao',
            label: 'Barracão & Enredo',
            icon: Hammer,
            meta: userSchool ? `${userSchool.barracaoProgress}%` : null
          },
          {
            id: 'ensaios',
            label: 'Quadra & Ensaios',
            icon: Music,
            meta: userSchool ? `${userSchool.rehearsalLevel}%` : null
          },
          { id: 'equipe', label: 'Equipe & Mercado', icon: Users },
          { id: 'historico_transferencias', label: 'Transferências', icon: ArrowLeftRight },
          { id: 'financas', label: 'Finanças', icon: Wallet }
        ]
      },
      {
        id: 'escolas',
        label: 'Escolas',
        icon: Table,
        defaultTab: 'tabela',
        subTabs: [
          { id: 'tabela', label: 'Divisões & Tabela', icon: Table },
          { id: 'mirins', label: 'Escolas Mirins', icon: GraduationCap },
          { id: 'pavilhoes', label: 'Ateliê de Pavilhões', icon: Flag },
          ...(!isPlayerMode
            ? [{ id: 'historico_transferencias', label: 'Transferências', icon: ArrowLeftRight }]
            : [])
        ]
      },
      {
        id: 'avenida',
        label: 'Avenida',
        icon: Sparkles,
        defaultTab: !sorteioCheck.unlocked
          ? 'sorteio'
          : !desfileCheck.unlocked
          ? 'sorteio'
          : allParadesCompleted
          ? 'apuracao'
          : 'desfile',
        subTabs: [
          {
            id: 'sorteio',
            label: 'Sorteio da Ordem',
            icon: Dices,
            locked: !sorteioCheck.unlocked,
            lockReason: sorteioCheck.reason,
            meta: !sorteioCheck.unlocked ? 'Julho' : isSorteioCompleted ? 'Definido' : 'Pendente'
          },
          {
            id: 'desfile',
            label: 'Desfiles',
            icon: Sparkles,
            locked: !desfileCheck.unlocked,
            lockReason: desfileCheck.reason,
            meta: !desfileCheck.unlocked
              ? 'Fevereiro'
              : allParadesCompleted
              ? 'Concluído'
              : completedParadesCount > 0
              ? `${completedParadesCount}/${totalSchoolsCount}`
              : 'Ao Vivo'
          },
          {
            id: 'apuracao',
            label: 'Apuração',
            icon: Award,
            locked: !apuracaoCheck.unlocked,
            lockReason: apuracaoCheck.reason,
            meta: !apuracaoCheck.unlocked ? 'Fevereiro' : allParadesCompleted ? 'Liberada' : null
          },
          {
            id: 'campeas',
            label: 'Campeãs',
            icon: Crown,
            locked: !campeasCheck.unlocked,
            lockReason: campeasCheck.reason,
            meta: !campeasCheck.unlocked ? 'Fevereiro' : isCampeasAvailable ? 'G6' : null
          }
        ]
      },
      {
        id: 'memoria',
        label: 'Memória',
        icon: Trophy,
        defaultTab: 'glorias',
        subTabs: [
          { id: 'glorias', label: 'Sala de Glórias', icon: Trophy },
          { id: 'carnavais_passados', label: 'Carnavais Passados', icon: History },
          { id: 'ranking_liesa', label: 'Ranking LIESA', icon: Crown },
          { id: 'galeria_campeas', label: 'Galeria de Campeãs', icon: Award },
          { id: 'ranking_carnavalescos', label: 'Carnavalescos', icon: Palette },
          { id: 'ranking_interpretes', label: 'Intérpretes', icon: Mic }
        ]
      },
      {
        id: 'imprensa',
        label: 'Imprensa',
        icon: Newspaper,
        defaultTab: 'imprensa',
        subTabs: [{ id: 'imprensa', label: 'Folia News', icon: Newspaper }]
      }
    ];

    return list.filter((s) => isPlayerMode || !s.hideIfSpectator);
  }, [
    currentMonthId,
    isPlayerMode,
    userSchool,
    isSorteioCompleted,
    allParadesCompleted,
    completedParadesCount,
    totalSchoolsCount,
    isCampeasAvailable
  ]);

  const activeSection = useMemo(() => {
    const found = sections.find((sec) => sec.subTabs.some((t) => t.id === activeTab));
    return found || sections[0];
  }, [sections, activeTab]);

  const handleSubTabClick = (tab: SubTabItem) => {
    if (tab.locked) {
      soundService.playBuzzer();
      if (onBlockedTabClick) {
        onBlockedTabClick(tab.lockReason || 'Esta atividade só está disponível no mês correspondente do calendário.');
      }
      return;
    }
    setActiveTab(tab.id);
    setMobileMenuOpen(false);
  };

  const handleSectionClick = (section: PrimarySection) => {
    // If clicking the currently active section, keep current sub-tab unless locked
    if (section.id === activeSection.id && section.subTabs.some((t) => t.id === activeTab && !t.locked)) {
      setMobileMenuOpen(false);
      return;
    }
    // Prefer defaultTab if unlocked; otherwise pick first unlocked subTab, or trigger lock feedback
    const defaultSub = section.subTabs.find((t) => t.id === section.defaultTab);
    if (defaultSub && !defaultSub.locked) {
      setActiveTab(defaultSub.id);
      setMobileMenuOpen(false);
      return;
    }
    const firstUnlocked = section.subTabs.find((t) => !t.locked);
    if (firstUnlocked) {
      setActiveTab(firstUnlocked.id);
      setMobileMenuOpen(false);
      return;
    }
    if (defaultSub) {
      handleSubTabClick(defaultSub);
    }
  };

  const showSubBar = activeSection && activeSection.subTabs.length > 1;
  const divisionLabel = userSchool ? DIVISION_LABELS[userSchool.division] || userSchool.division : '';

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/90">
        {/* Primary Top Bar (3 Clean Zones) */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* LEFT ZONE: Brand + Compact School Context */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
              title="Voltar ao Painel Principal"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-extrabold text-sm tracking-tight text-white group-hover:text-amber-200 transition whitespace-nowrap">
                    SAMBA MANAGER
                  </span>
                  <span className="text-xs font-bold text-amber-400 tabular-nums">{currentYear}</span>
                </div>
              </div>
            </button>

            <span className="hidden md:block h-5 w-px bg-slate-800 shrink-0" aria-hidden="true" />

            {/* Compact Inline School Strip (No pill stack) */}
            {isPlayerMode && userSchool ? (
              <div className="hidden md:flex items-center gap-2.5 min-w-0">
                {getActiveSchoolPavilhaoImage(userSchool) ? (
                  <SchoolPavilhaoBadge
                    school={userSchool}
                    size="xs"
                    onClick={() => {
                      if (onOpenPavilhaoAtelie) onOpenPavilhaoAtelie();
                      else setActiveTab('pavilhoes');
                    }}
                    title="Abrir Ateliê de Pavilhões"
                  />
                ) : (
                  <span
                    className="w-6 h-6 rounded-md flex items-center justify-center font-bold text-[11px] shrink-0"
                    style={{
                      backgroundColor: userSchool.colors.primary,
                      color: userSchool.colors.text,
                      border: `1px solid ${userSchool.colors.border || '#475569'}`
                    }}
                  >
                    {cleanSchoolName(userSchool).charAt(0)}
                  </span>
                )}
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="font-bold text-slate-100 truncate max-w-[130px] xl:max-w-[160px]">
                      {cleanSchoolName(userSchool)}
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-[11px] font-medium text-amber-300/90 whitespace-nowrap">
                      {divisionLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 tabular-nums">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <Coins className="w-3 h-3" />
                      R$ {(userSchool.budget / 1000).toFixed(0)}k
                    </span>
                    <span className="text-slate-700">·</span>
                    <span className="inline-flex items-center gap-1 text-rose-400 font-medium">
                      <Heart className="w-3 h-3 fill-rose-400/30" />
                      {userSchool.fanBaseMorale}%
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Modo Observador</span>
              </div>
            )}
          </div>

          {/* CENTER ZONE: 6 Primary Sections (Desktop xl+) */}
          <nav
            aria-label="Navegação principal"
            className="hidden xl:flex items-center gap-1 h-full"
          >
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection.id === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionClick(section)}
                  className={`relative h-full px-3 flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{section.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT ZONE: 1 Primary CTA (Passar Tempo) + 1 System Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenSeasonCycleModal && (
              <button
                type="button"
                onClick={onOpenSeasonCycleModal}
                title={`Calendário da Temporada · ${currentPeriod.name}: ${currentPeriod.activityTitle}`}
                className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span className="uppercase tracking-wide tabular-nums">{currentPeriod.name}</span>
                <span className="hidden sm:inline text-slate-900/60">·</span>
                <span className="hidden sm:inline">Avançar</span>
              </button>
            )}

            {/* System & Preferences Popover (Desktop & Tablet) */}
            <div className="relative hidden sm:block" ref={systemMenuRef}>
              <button
                type="button"
                onClick={() => setSystemMenuOpen((prev) => !prev)}
                aria-expanded={systemMenuOpen}
                aria-haspopup="menu"
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  systemMenuOpen
                    ? 'bg-slate-800 text-white border-slate-700'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span>Sistema</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${systemMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {systemMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-1.5 z-50 animate-fadeIn space-y-0.5"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Áudio & Narração
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                    className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center justify-between transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      {voiceEnabled ? <Mic className="w-3.5 h-3.5 text-amber-400" /> : <MicOff className="w-3.5 h-3.5 text-slate-500" />}
                      Locutor da Apuração
                    </span>
                    <span className={`text-[11px] font-semibold ${voiceEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {voiceEnabled ? 'Ligado' : 'Mudo'}
                    </span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setSfxEnabled(!sfxEnabled)}
                    className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center justify-between transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      {sfxEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
                      Efeitos Sonoros
                    </span>
                    <span className={`text-[11px] font-semibold ${sfxEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {sfxEnabled ? 'Ligado' : 'Mudo'}
                    </span>
                  </button>

                  <div className="my-1 border-t border-slate-800" />
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Jogo & Saves
                  </div>

                  {onOpenSaveModal && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setSystemMenuOpen(false);
                        onOpenSaveModal();
                      }}
                      className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center gap-2 transition cursor-pointer"
                    >
                      <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Gerenciador de Saves</span>
                    </button>
                  )}

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSystemMenuOpen(false);
                      if (onOpenStartScreen) onOpenStartScreen();
                      else onResetGame();
                    }}
                    className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5 text-amber-400" />
                    <span>Tela Inicial / Trocar Escola</span>
                  </button>

                  {onRestartNewSave && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setSystemMenuOpen(false);
                        setShowResetConfirm(true);
                      }}
                      className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-rose-300 hover:bg-rose-950/60 hover:text-rose-200 flex items-center gap-2 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                      <span>Reiniciar / Novo Save</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Abrir menu do sistema"
              className="sm:hidden p-2 rounded-lg bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-800 transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-amber-400" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Laptop Primary Navigation Row (sm to xl, hidden on xl+ where it sits in top bar) */}
        <nav
          aria-label="Navegação principal"
          className="hidden sm:block xl:hidden border-t border-slate-800/80 bg-slate-950/90"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar h-10">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection.id === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionClick(section)}
                  className={`relative h-full px-3 flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{section.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Contextual Sub-Navigation Bar (Only when active section has multiple sub-views) */}
        {showSubBar && (
          <div className="border-t border-slate-800/80 bg-slate-900/75">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5">
              {activeSection.subTabs.map((sub) => {
                const Icon = sub.icon;
                const isActive = activeTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSubTabClick(sub)}
                    title={sub.locked ? sub.lockReason : sub.label}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-slate-800 text-white border border-slate-700'
                        : sub.locked
                        ? 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 border border-transparent'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    {sub.locked ? (
                      <Lock className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                    ) : (
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                    )}
                    <span>{sub.label}</span>
                    {sub.meta && (
                      <span
                        className={`text-[11px] tabular-nums ml-0.5 ${
                          isActive
                            ? 'text-amber-300'
                            : sub.locked
                            ? 'text-slate-500'
                            : 'text-slate-500'
                        }`}
                      >
                        · {sub.meta}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile Slide-down Menu (All sections + System controls) */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-800 bg-slate-950 px-3 py-3 space-y-3 animate-fadeIn shadow-2xl max-h-[75vh] overflow-y-auto">
            {isPlayerMode && userSchool ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-white truncate">{cleanSchoolName(userSchool)}</div>
                  <div className="text-[11px] text-slate-400">{divisionLabel}</div>
                </div>
                <div className="flex items-center gap-3 text-[11px] tabular-nums shrink-0">
                  <span className="text-emerald-400 font-semibold">R$ {(userSchool.budget / 1000).toFixed(0)}k</span>
                  <span className="text-rose-400 font-semibold">{userSchool.fanBaseMorale}%</span>
                </div>
              </div>
            ) : (
              <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Modo Observador · Todas as Divisões</span>
              </div>
            )}

            <div className="space-y-2.5">
              {sections.map((section) => (
                <div key={section.id} className="space-y-1">
                  <div className="px-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {section.label}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {section.subTabs.map((sub) => {
                      const Icon = sub.icon;
                      const isActive = activeTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSubTabClick(sub)}
                          className={`px-2.5 py-2 rounded-lg text-left text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                            isActive
                              ? 'bg-amber-400 text-slate-950'
                              : sub.locked
                              ? 'bg-slate-900/60 text-slate-500 border border-slate-800/80'
                              : 'bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          {sub.locked ? (
                            <Lock className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                          ) : (
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-1.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                  className="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {voiceEnabled ? <Mic className="w-3.5 h-3.5 text-amber-400" /> : <MicOff className="w-3.5 h-3.5 text-slate-500" />}
                  <span>{voiceEnabled ? 'Voz: On' : 'Voz: Off'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSfxEnabled(!sfxEnabled)}
                  className="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {sfxEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
                  <span>{sfxEnabled ? 'Som: On' : 'Som: Off'}</span>
                </button>
              </div>

              {onOpenSaveModal && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSaveModal();
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <HardDrive className="w-3.5 h-3.5" />
                  <span>Gerenciador de Saves</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenStartScreen) onOpenStartScreen();
                    else onResetGame();
                  }}
                  className="py-2 px-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5 text-amber-400" />
                  <span>Tela Inicial</span>
                </button>

                {onRestartNewSave && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowResetConfirm(true);
                    }}
                    className="py-2 px-3 rounded-lg bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                    <span>Novo Save</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Confirmation Dialog: Restart Fresh Save */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-rose-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Reiniciar Jogo e Criar Novo Save?</h3>
                <p className="text-xs text-slate-400">Esta ação não poderá ser desfeita.</p>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                Todo o progresso das temporadas será apagado e você retornará ao início com um novo save limpo.
              </p>
              <p className="text-amber-300">
                O jogo voltará para o <strong>Carnaval 2027</strong> com todas as <strong>{totalSchoolsCount} agremiações</strong> configuradas em suas 5 divisões originais (Especial, Ouro, Prata, Bronze e Avaliação).
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  if (onRestartNewSave) onRestartNewSave();
                }}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sim, Iniciar Novo Save</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Compact Bottom Navigation (5 Destinations, <= 56px) */}
      <nav
        aria-label="Navegação rápida móvel"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 pb-safe"
      >
        <div className="flex items-center justify-around h-14 px-1">
          {sections
            .filter((s) => (isPlayerMode ? s.id !== 'escolas' : true))
            .slice(0, 5)
            .map((section) => {
              const Icon = section.icon;
              const isActive = activeSection.id === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionClick(section)}
                  className={`flex-1 py-1.5 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition cursor-pointer ${
                    isActive ? 'text-amber-400' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="truncate">{section.label}</span>
                </button>
              );
            })}
        </div>
      </nav>
    </>
  );
};
