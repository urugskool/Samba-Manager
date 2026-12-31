import React, { useEffect, useMemo, useState } from 'react';
import { School, StaffMember } from '../types/carnaval';
import {
  CarnavalProfessional,
  HiringShowdownBrief,
  MarketPostEventXRay,
  NegotiationStanceId,
  ProfessionalRole,
  RivalPoachingAlert
} from '../types/professionals';
import { TransferMarketService } from '../services/transferMarketService';
import { StaffContractEngine } from '../services/staffContractEngine';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Camera,
  Flag,
  History,
  Lock,
  Newspaper,
  RefreshCw,
  Scissors,
  Search,
  ShieldAlert,
  Split,
  Unlock,
  UserMinus
} from 'lucide-react';
import { soundService } from '../services/soundService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { getUnifiedTransferHistory } from '../data/historicalTransfersData';
import { CameraSymbolModal } from './CameraSymbolModal';
import { SchoolPavilhaoBadge } from './SchoolPavilhaoBadge';
import { getActiveSchoolPavilhaoImage } from '../services/pavilhaoStorageService';
import { StaffNegotiationModal } from './StaffNegotiationModal';
import { NegotiationXRayModal } from './NegotiationXRayModal';
import { FreeCarnavalescosMarketPanel } from './FreeCarnavalescosMarketPanel';

export type EquipeTabId = 'comissao' | 'carnavalescos_livres' | 'mercado' | 'historico';

interface EquipeViewProps {
  school: School;
  allSchools?: School[];
  onUpdateSchool: (updatedSchool: School) => void;
  onUpdateAllSchools?: (updatedSchools: School[]) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  onOpenNewsPortal?: () => void;
  onOpenTransferHistory?: () => void;
  onOpenPavilhaoAtelie?: () => void;
  currentYear?: number;
  currentSeasonMonth?: SeasonMonthId;
  initialTab?: EquipeTabId;
}

const ROLE_CONFIG: {
  key: ProfessionalRole;
  label: string;
  quesitos: string;
  allowDupla: boolean;
}[] = [
  { key: 'carnavalesco', label: 'Carnavalesco', quesitos: 'Enredo, Fantasias, Alegorias', allowDupla: true },
  { key: 'mestreBateria', label: 'Mestre de Bateria', quesitos: 'Bateria e Disputa de Samba', allowDupla: true },
  { key: 'interprete', label: 'Intérprete Oficial', quesitos: 'Samba-Enredo e Harmonia', allowDupla: true },
  { key: 'mestreSalaPortaBandeira', label: '1º Casal MS/PB', quesitos: 'Mestre-Sala e Porta-Bandeira', allowDupla: false },
  { key: 'coreografo', label: 'Coreógrafo Comissão', quesitos: 'Comissão de Frente', allowDupla: false },
  { key: 'harmonia', label: 'Direção de Harmonia', quesitos: 'Harmonia e Evolução', allowDupla: true },
  { key: 'direcaoCarnaval', label: 'Direção de Carnaval', quesitos: 'Barracão, Pista e Logística', allowDupla: true }
];

const formatBRL = (value: number): string =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });

const formatSigned = (val: number): string =>
  Math.abs(val) < 0.001 ? '0.0' : `${val > 0 ? '+' : ''}${val.toFixed(1)}`;

export const EquipeView: React.FC<EquipeViewProps> = ({
  school,
  allSchools = [],
  onUpdateSchool,
  onUpdateAllSchools,
  onShowMessage,
  onOpenNewsPortal,
  onOpenTransferHistory,
  onOpenPavilhaoAtelie,
  currentYear = 2026,
  currentSeasonMonth = 'maio',
  initialTab = 'comissao'
}) => {
  const [activeTab, setActiveTab] = useState<EquipeTabId>(initialTab);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSimulatingMarket, setIsSimulatingMarket] = useState<boolean>(false);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false);
  const [marketVersion, setMarketVersion] = useState<number>(0);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Estados de Negociação Real e Relatório Pós-Evento (Raio-X)
  const [activeHiringTarget, setActiveHiringTarget] = useState<{
    professional: CarnavalProfessional;
    mode: 'solo' | 'dupla';
  } | null>(null);
  const [activeRenewalAlert, setActiveRenewalAlert] = useState<RivalPoachingAlert | null>(null);
  const [resolvedAlertIds, setResolvedAlertIds] = useState<string[]>([]);
  const [activeXRay, setActiveXRay] = useState<MarketPostEventXRay | null>(null);
  const [showSquadXRay, setShowSquadXRay] = useState<boolean>(false);

  const windowStatus = useMemo(
    () => TransferMarketService.getWindowStatus(currentSeasonMonth),
    [currentSeasonMonth]
  );

  const professionals = useMemo(
    () => TransferMarketService.getAllProfessionals(allSchools),
    [allSchools, marketVersion]
  );

  const freeCarnavalescos = useMemo(
    () =>
      professionals.filter(
        (p) =>
          p.role === 'carnavalesco' &&
          p.status === 'free_agent' &&
          p.currentSchoolId !== school.id
      ),
    [professionals, school.id]
  );

  const transferHistory = useMemo(
    () => TransferMarketService.getTransferHistory(),
    [professionals, marketVersion]
  );

  const unifiedTransfers = useMemo(
    () => getUnifiedTransferHistory(transferHistory),
    [transferHistory]
  );

  // Assédios reais de escolas rivais ativos nesta janela
  const poachingAlerts = useMemo(() => {
    const generated = StaffContractEngine.generateActivePoachingAlerts(
      school,
      currentYear,
      currentSeasonMonth,
      allSchools
    );
    return generated.filter((a) => !resolvedAlertIds.includes(a.id));
  }, [school, currentYear, currentSeasonMonth, allSchools, resolvedAlertIds]);

  // Raio-X consolidado da comissão atual vs rivais da divisão
  const squadImpact = useMemo(
    () => StaffContractEngine.buildStaffSeasonImpact(school, currentYear, allSchools, poachingAlerts),
    [school, currentYear, allSchools, poachingAlerts]
  );

  const activeHiringBrief: HiringShowdownBrief | null = useMemo(() => {
    if (!activeHiringTarget) return null;
    return StaffContractEngine.buildHiringShowdown(
      school,
      activeHiringTarget.professional,
      activeHiringTarget.mode,
      currentYear,
      allSchools
    );
  }, [activeHiringTarget, school, currentYear, allSchools]);

  const filteredProfessionals = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return professionals
      .filter((prof) => {
        const matchRole = selectedRoleFilter === 'all' || prof.role === selectedRoleFilter;
        const matchStatus =
          selectedStatusFilter === 'all' || prof.status === selectedStatusFilter;
        const matchQuery =
          !q ||
          prof.name.toLowerCase().includes(q) ||
          prof.reputation.toLowerCase().includes(q) ||
          prof.originCity.toLowerCase().includes(q) ||
          (prof.currentSchoolName && prof.currentSchoolName.toLowerCase().includes(q));
        return matchRole && matchStatus && matchQuery;
      })
      .sort((a, b) => b.rating - a.rating);
  }, [professionals, selectedRoleFilter, selectedStatusFilter, searchQuery]);

  const openHiringShowdown = (prof: CarnavalProfessional, mode: 'solo' | 'dupla' = 'solo') => {
    const isFreeCarnavalescoEmergencyAllowed =
      prof.role === 'carnavalesco' &&
      prof.status === 'free_agent' &&
      currentSeasonMonth !== 'fevereiro';

    if (!windowStatus.isOpen && !isFreeCarnavalescoEmergencyAllowed) {
      soundService.playBuzzer();
      onShowMessage(
        currentSeasonMonth === 'fevereiro'
          ? 'Desfiles de Fevereiro em andamento! Novas contratações reabrem na pré-temporada (Março a Junho).'
          : 'Janela fechada! Transferências entre escolas acontecem de Março a Junho (carnavalescos livres seguem disponíveis na aba Carnavalescos Livres).',
        'warning'
      );
      return;
    }
    if (prof.currentSchoolId === school.id) {
      onShowMessage(`${prof.name} já integra a comissão da ${cleanSchoolName(school)}.`, 'info');
      return;
    }
    setActiveHiringTarget({ professional: prof, mode });
  };

  const handleConfirmHiring = (stance: NegotiationStanceId) => {
    if (!activeHiringBrief) return;

    const result = StaffContractEngine.resolveHiringShowdown(
      school,
      activeHiringBrief,
      stance,
      currentYear,
      currentSeasonMonth,
      allSchools
    );

    setActiveHiringTarget(null);
    setMarketVersion((v) => v + 1);

    if (result.success) {
      soundService.playGavel();
      onUpdateSchool(result.updatedSchool);
      if (onUpdateAllSchools && result.updatedAllSchools.length > 0) {
        onUpdateAllSchools(result.updatedAllSchools);
      }
      onShowMessage(result.xray.headline, 'success');
    } else {
      soundService.playBuzzer();
      if (onUpdateAllSchools && result.updatedAllSchools.length > 0) {
        onUpdateAllSchools(result.updatedAllSchools);
      }
      onShowMessage(result.xray.headline, 'warning');
    }

    setActiveXRay(result.xray);
  };

  const openRenewalForRole = (roleKey: ProfessionalRole) => {
    const existingPoach = poachingAlerts.find((a) => a.roleKey === roleKey);
    if (existingPoach) {
      setActiveRenewalAlert(existingPoach);
      return;
    }
    const proactive = StaffContractEngine.buildProactiveRenewalAlert(school, roleKey, currentYear);
    setActiveRenewalAlert(proactive);
  };

  const handleConfirmRenewal = (stance: NegotiationStanceId) => {
    if (!activeRenewalAlert) return;

    const result = StaffContractEngine.resolveRenewalOrPoaching(
      school,
      activeRenewalAlert,
      stance,
      currentYear,
      currentSeasonMonth,
      allSchools
    );

    const resolvedId = activeRenewalAlert.id;
    setActiveRenewalAlert(null);
    setResolvedAlertIds((prev) => (prev.includes(resolvedId) ? prev : [...prev, resolvedId]));
    setMarketVersion((v) => v + 1);

    onUpdateSchool(result.updatedSchool);
    if (onUpdateAllSchools && result.updatedAllSchools.length > 0) {
      onUpdateAllSchools(result.updatedAllSchools);
    }

    if (result.retained) {
      soundService.playLevelUp();
      onShowMessage(result.xray.headline, 'success');
    } else {
      soundService.playBuzzer();
      onShowMessage(result.xray.headline, 'alert');
    }

    setActiveXRay(result.xray);
  };

  const handleSplitDupla = (roleKey: ProfessionalRole) => {
    const member = school.staff[roleKey];
    if (!member || !member.isDupla) return;
    soundService.playGavel();

    const firstName = member.name.split('&')[0].trim();
    const updatedMember: StaffMember = {
      ...member,
      name: firstName,
      isDupla: false,
      partnerName: undefined,
      rating: Math.max(70, member.rating - 1)
    };
    const updatedSchool: School = {
      ...school,
      staff: { ...school.staff, [roleKey]: updatedMember }
    };
    onUpdateSchool(updatedSchool);
    if (onUpdateAllSchools && allSchools.length > 0) {
      onUpdateAllSchools(allSchools.map((s) => (s.id === school.id ? updatedSchool : s)));
    }
    onShowMessage(`Dupla desfeita: ${firstName} segue em carreira solo no cargo.`, 'info');
  };

  const handleReleaseMember = (roleKey: ProfessionalRole) => {
    if (!windowStatus.isOpen) {
      soundService.playBuzzer();
      onShowMessage('Rescisões contratuais só podem ser feitas com a janela aberta (Março a Junho).', 'warning');
      return;
    }
    soundService.playGavel();
    const result = TransferMarketService.releaseMember(school, roleKey, currentYear, currentSeasonMonth);
    onUpdateSchool(result.updatedSchool);
    if (onUpdateAllSchools && allSchools.length > 0) {
      onUpdateAllSchools(allSchools.map((s) => (s.id === school.id ? result.updatedSchool : s)));
    }
    setMarketVersion((v) => v + 1);
    onShowMessage(
      `Vínculo rescindido com ${result.releasedProfessionalName}. Profissional liberado no mercado.`,
      'info'
    );
  };

  const handleSimulateLeagueTransfers = () => {
    if (!windowStatus.isOpen) {
      soundService.playBuzzer();
      onShowMessage('Janela fechada! As rivais só movimentam o elenco de Março a Junho.', 'warning');
      return;
    }
    setIsSimulatingMarket(true);
    soundService.playLevelUp();

    setTimeout(() => {
      const result = TransferMarketService.simulateAITransfers(
        allSchools.length > 0 ? allSchools : [school],
        school.id,
        currentYear,
        currentSeasonMonth
      );
      if (onUpdateAllSchools && result.updatedSchools.length > 0) {
        onUpdateAllSchools(result.updatedSchools);
      }
      setMarketVersion((v) => v + 1);
      setIsSimulatingMarket(false);
      onShowMessage(
        `${result.generatedTransfers.length} movimentações confirmadas entre escolas rivais com cobertura no Folia News.`,
        'success'
      );
    }, 450);
  };

  const handleSaveSymbolPhoto = (photoDataUrl: string) => {
    const updatedSchool: School = {
      ...school,
      customSymbolPhoto: photoDataUrl,
      customSymbolDate: new Date().toLocaleDateString('pt-BR')
    };
    onUpdateSchool(updatedSchool);
    if (onUpdateAllSchools && allSchools.length > 0) {
      onUpdateAllSchools(allSchools.map((s) => (s.id === school.id ? updatedSchool : s)));
    }
    soundService.playLevelUp();
    onShowMessage(`Símbolo oficial da ${cleanSchoolName(school)} atualizado.`, 'success');
  };

  const handleRemoveSymbolPhoto = () => {
    const updatedSchool: School = {
      ...school,
      customSymbolPhoto: undefined,
      customSymbolDate: undefined
    };
    onUpdateSchool(updatedSchool);
    if (onUpdateAllSchools && allSchools.length > 0) {
      onUpdateAllSchools(allSchools.map((s) => (s.id === school.id ? updatedSchool : s)));
    }
    onShowMessage('Símbolo oficial restaurado ao padrão original.', 'info');
  };

  const activePavilhaoImg = getActiveSchoolPavilhaoImage(school);

  return (
    <div className="space-y-6 pb-12">
      {/* Cabeçalho Executivo da Equipe & Janela */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className={windowStatus.isOpen ? 'text-emerald-400 font-semibold inline-flex items-center gap-1' : 'text-rose-400 font-semibold inline-flex items-center gap-1'}>
              {windowStatus.isOpen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              {windowStatus.isOpen ? 'Janela Aberta' : 'Janela Fechada'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{windowStatus.currentMonth}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Carnaval {currentYear}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Elenco, Contratos e Mercado — {cleanSchoolName(school)}
          </h2>
          <p className="text-xs text-slate-400">
            Dispute profissionais com escolas rivais, blinde contratos-chave e acompanhe o impacto real no Enredo, Samba, Barracão e Notas Finais.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowSquadXRay(true)}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Raio-X do Elenco</span>
          </button>

          <button
            type="button"
            disabled={!windowStatus.isOpen || isSimulatingMarket}
            onClick={handleSimulateLeagueTransfers}
            className={`px-4 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              windowStatus.isOpen
                ? 'border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200'
                : 'border-slate-800 bg-slate-950/40 text-slate-600 cursor-not-allowed'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingMarket ? 'animate-spin' : ''}`} />
            <span>{isSimulatingMarket ? 'Simulando...' : 'Rodar Mercado da Liga'}</span>
          </button>

          {onOpenNewsPortal && (
            <button
              type="button"
              onClick={onOpenNewsPortal}
              className="px-3.5 py-2 rounded-lg border border-slate-800 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>Folia News</span>
            </button>
          )}
        </div>
      </div>

      {/* 4 KPIs Executivos da Comissão (Single-Elevation) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Força da Comissão</div>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-2xl font-bold text-white">{squadImpact.averageRating.toFixed(1)}</span>
            <span className="text-xs text-amber-400 font-semibold">
              #{squadImpact.staffRankInDivision}/{squadImpact.totalDivisionSchools} na divisão
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            Média das rivais: {squadImpact.divisionAverageRating.toFixed(1)}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Contratos e Entrosamento</div>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-2xl font-bold text-white">{squadImpact.averageChemistry}%</span>
            <span className="text-xs text-slate-400">
              {squadImpact.renewedCount}/7 blindados
            </span>
          </div>
          <div className="text-xs mt-1 tabular-nums">
            {squadImpact.poachedThreatCount > 0 ? (
              <span className="text-rose-400 font-semibold">
                {squadImpact.poachedThreatCount} assédio(s) rival ativo(s)
              </span>
            ) : (
              <span className="text-slate-500">{squadImpact.pendingCount} renovação(ões) pendente(s)</span>
            )}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Impacto nas Notas (270 pts)</div>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span
              className={`text-2xl font-bold ${
                squadImpact.totalProjectedScoreDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {formatSigned(squadImpact.totalProjectedScoreDelta)} pts
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            Enr {formatSigned(squadImpact.enredoModifier)} · Bar {formatSigned(squadImpact.barracaoModifier)} · Sam{' '}
            {formatSigned(squadImpact.sambaModifier)}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Caixa vs Folha Anual</div>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-2xl font-bold text-white">{formatBRL(school.budget)}</span>
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            Folha da comissão: {formatBRL(squadImpact.totalAnnualPayroll)}/ano
          </div>
        </div>
      </div>

      {/* Alertas Críticos de Assédio Rival (Decisão Rápida com Risco Real) */}
      {poachingAlerts.length > 0 && (
        <div className="bg-slate-900 border border-rose-500/40 rounded-xl overflow-hidden">
          <div className="px-5 py-3 bg-rose-950/30 border-b border-rose-500/25 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-200">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Assédio de Escolas Rivais — Decisão Crítica Necessária ({poachingAlerts.length})</span>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Profissionais sem contrato blindado sofrem penalidade de clima até você responder
            </span>
          </div>

          <div className="divide-y divide-slate-800">
            {poachingAlerts.map((alert) => (
              <div
                key={alert.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white">
                    {alert.memberName}{' '}
                    <span className="text-xs font-normal text-slate-400">
                      · {alert.roleLabel} · Nível {alert.memberRating}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">{alert.urgencyNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveRenewalAlert(alert)}
                  className="px-4 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Responder Assédio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Barra de Abas */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('comissao')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'comissao'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Comissão e Contratos (7)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('carnavalescos_livres')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'carnavalescos_livres'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Carnavalescos Livres ({freeCarnavalescos.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mercado')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'mercado'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Mercado e Disputas ({professionals.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('historico')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'historico'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Histórico de Transferências
          </button>
        </div>

        {activeTab === 'historico' && onOpenTransferHistory && (
          <button
            type="button"
            onClick={onOpenTransferHistory}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 whitespace-nowrap"
          >
            <History className="w-3.5 h-3.5" />
            <span>Abrir Arquivo Completo (1976–{currentYear})</span>
          </button>
        )}
      </div>

      {/* ABA 1: COMISSÃO & CONTRATOS */}
      {activeTab === 'comissao' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                    <th className="text-left py-3 px-4 font-semibold">Cargo e Titular</th>
                    <th className="text-right py-3 px-3 font-semibold">Nível</th>
                    <th className="text-right py-3 px-3 font-semibold">Entros.</th>
                    <th className="text-left py-3 px-3 font-semibold">Status Contratual</th>
                    <th className="text-right py-3 px-3 font-semibold">Salário / Ano</th>
                    <th className="text-right py-3 px-3 font-semibold">Impacto</th>
                    <th className="text-right py-3 px-4 font-semibold">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 tabular-nums">
                  {ROLE_CONFIG.map((cfg) => {
                    const member = StaffContractEngine.getStaffMember(school, cfg.key);
                    const rowStats = squadImpact.roleBreakdown.find((r) => r.roleKey === cfg.key);
                    const poach = poachingAlerts.find((a) => a.roleKey === cfg.key);
                    const snap = StaffContractEngine.getMemberContractSnapshot(
                      member,
                      currentYear,
                      Boolean(poach)
                    );

                    return (
                      <tr key={cfg.key} className="hover:bg-slate-950/40">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-white text-sm">{member.name}</div>
                          <div className="text-slate-400 mt-0.5">
                            {cfg.label} · {cfg.quesitos}
                            {member.isDupla ? ' · Atuação em Dupla' : ''}
                          </div>
                          {cfg.key === 'carnavalesco' && (() => {
                            const cAttrs = StaffContractEngine.getCarnavalescoAttributes(member);
                            return (
                              <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
                                Acabamento <strong className="text-amber-300">{cAttrs.acabamento}</strong>
                                <span className="mx-1.5 text-slate-600">·</span>
                                Harmonia <strong className="text-emerald-300">{cAttrs.harmonia}</strong>
                                <span className="mx-1.5 text-slate-600">·</span>
                                <span className="text-slate-300">{cAttrs.signatureTrait.name}</span>
                              </div>
                            );
                          })()}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="font-bold text-white text-sm">{member.rating}</div>
                          {rowStats && (
                            <div className="text-[11px] text-slate-500">
                              div {rowStats.divisionAvgRoleRating.toFixed(1)}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-right font-semibold text-slate-200">
                          {snap.chemistry}%
                        </td>
                        <td className="py-3.5 px-3">
                          <div
                            className={`font-semibold ${
                              snap.contractStatus === 'renovado'
                                ? 'text-emerald-400'
                                : snap.contractStatus === 'assediado_rival'
                                ? 'text-rose-400'
                                : 'text-amber-300'
                            }`}
                          >
                            {snap.contractStatus === 'renovado'
                              ? `Blindado ${currentYear}`
                              : snap.contractStatus === 'assediado_rival'
                              ? `Assédio: ${poach?.rivalSchoolName}`
                              : 'Renovação Pendente'}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate max-w-[190px]">
                            {snap.performanceBonusClause}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-right font-semibold text-slate-200">
                          {formatBRL(member.salary)}
                        </td>
                        <td className="py-3.5 px-3 text-right font-semibold">
                          <span
                            className={
                              (rowStats?.quesitoDelta || 0) > 0
                                ? 'text-emerald-400'
                                : (rowStats?.quesitoDelta || 0) < 0
                                ? 'text-rose-400'
                                : 'text-slate-400'
                            }
                          >
                            {formatSigned(rowStats?.quesitoDelta || 0)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {snap.contractStatus !== 'renovado' && (
                              <button
                                type="button"
                                onClick={() => openRenewalForRole(cfg.key)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                                  poach
                                    ? 'bg-rose-500 hover:bg-rose-400 text-slate-950'
                                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                }`}
                              >
                                {poach ? 'Defender' : 'Renovar'}
                              </button>
                            )}
                            {cfg.key === 'carnavalesco' && (
                              <button
                                type="button"
                                onClick={() => setActiveTab('carnavalescos_livres')}
                                className="px-2.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                Livres ({freeCarnavalescos.length})
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedRoleFilter(cfg.key);
                                setActiveTab('mercado');
                              }}
                              className="px-2.5 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap"
                            >
                              Mercado
                            </button>
                            {member.isDupla && (
                              <button
                                type="button"
                                title="Desfazer dupla para voo solo"
                                onClick={() => handleSplitDupla(cfg.key)}
                                className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                              >
                                <Split className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {windowStatus.isOpen && (
                              <button
                                type="button"
                                title="Rescindir contrato"
                                onClick={() => handleReleaseMember(cfg.key)}
                                className="p-1.5 rounded-lg border border-slate-800 hover:border-rose-500/40 hover:text-rose-400 text-slate-500 transition-colors"
                              >
                                <UserMinus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Identidade do Pavilhão e Símbolo Oficial (Preservado e Enxuto) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <SchoolPavilhaoBadge school={school} size="md" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  Pavilhão e Símbolo Oficial — {cleanSchoolName(school)}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {activePavilhaoImg
                    ? 'Pavilhão personalizado ativo no jogo para o 1º Casal de Mestre-Sala e Porta-Bandeira.'
                    : `Símbolo estatutário: ${school.symbol}. Personalize o pavilhão no Ateliê ou capture foto do símbolo.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onOpenPavilhaoAtelie && (
                <button
                  type="button"
                  onClick={onOpenPavilhaoAtelie}
                  className="px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <Scissors className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ateliê do Pavilhão</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsCameraModalOpen(true)}
                className="px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-amber-400" />
                <span>Foto do Símbolo</span>
              </button>
              {school.customSymbolPhoto && (
                <button
                  type="button"
                  onClick={handleRemoveSymbolPhoto}
                  className="px-3 py-2 rounded-lg border border-slate-800 hover:text-rose-300 text-slate-400 text-xs font-medium whitespace-nowrap transition-colors"
                >
                  Restaurar Padrão
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ABA 2: CARNAVALESCOS LIVRES (ACABAMENTO & HARMONIA) */}
      {activeTab === 'carnavalescos_livres' && (
        <FreeCarnavalescosMarketPanel
          school={school}
          freeCarnavalescos={freeCarnavalescos}
          isWindowOpen={windowStatus.isOpen}
          currentSeasonMonth={currentSeasonMonth}
          onStartNegotiation={(prof, mode) => openHiringShowdown(prof, mode)}
        />
      )}

      {/* ABA 3: MERCADO & DISPUTAS */}
      {activeTab === 'mercado' && (
        <div className="space-y-4">
          {/* Filtros */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar profissional, escola ou cidade..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400 focus:outline-none text-xs text-white placeholder:text-slate-500"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedRoleFilter}
                onChange={(e) => setSelectedRoleFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400 focus:outline-none text-xs text-slate-200"
              >
                <option value="all">Todos os cargos</option>
                {ROLE_CONFIG.map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400 focus:outline-none text-xs text-slate-200"
              >
                <option value="all">Qualquer situação</option>
                <option value="free_agent">Agentes Livres</option>
                <option value="em_escola">Em Escola (Com Contrato)</option>
                <option value="destaque_acesso">Destaques do Acesso</option>
                <option value="outra_cidade">Outros Carnavais</option>
              </select>
            </div>
          </div>

          {!windowStatus.isOpen && (
            <div className="p-3.5 rounded-lg bg-slate-900 border border-amber-500/35 text-xs text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {windowStatus.deadlineName}. Você pode consultar o mercado agora e abrir disputas assim que a janela reabrir.
              </span>
            </div>
          )}

          {/* Lista Executiva do Mercado */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                    <th className="text-left py-3 px-4 font-semibold">Profissional e Histórico</th>
                    <th className="text-left py-3 px-3 font-semibold">Cargo</th>
                    <th className="text-right py-3 px-3 font-semibold">Nível</th>
                    <th className="text-left py-3 px-3 font-semibold">Vínculo / Regra</th>
                    <th className="text-right py-3 px-3 font-semibold">Pedido Anual</th>
                    <th className="text-right py-3 px-4 font-semibold">Negociação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 tabular-nums">
                  {filteredProfessionals.slice(0, 60).map((prof) => {
                    const isMine = prof.currentSchoolId === school.id;
                    const excl = TransferMarketService.checkExclusivityRule(prof, school, allSchools);
                    const currentHolderRating = school.staff[prof.role]?.rating || 75;
                    const ratingDiff = prof.rating - currentHolderRating;

                    return (
                      <tr key={prof.id} className="hover:bg-slate-950/40">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-white text-sm">{prof.name}</div>
                          <div className="text-slate-400 mt-0.5 truncate max-w-[280px]">
                            {prof.originCity} · {prof.reputation}
                          </div>
                          {prof.role === 'carnavalesco' && (() => {
                            const cAttrs = StaffContractEngine.getCarnavalescoAttributes(prof);
                            return (
                              <div className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                                Acab. <strong className="text-amber-300">{cAttrs.acabamento}</strong> · Harm.{' '}
                                <strong className="text-emerald-300">{cAttrs.harmonia}</strong> ·{' '}
                                <span className="text-slate-300">{cAttrs.signatureTrait.name}</span>
                              </div>
                            );
                          })()}
                        </td>
                        <td className="py-3 px-3 text-slate-300">{prof.roleName}</td>
                        <td className="py-3 px-3 text-right">
                          <div className="font-bold text-white text-sm">{prof.rating}</div>
                          {!isMine && (
                            <div
                              className={`text-[11px] font-semibold ${
                                ratingDiff > 0
                                  ? 'text-emerald-400'
                                  : ratingDiff < 0
                                  ? 'text-rose-400'
                                  : 'text-slate-500'
                              }`}
                            >
                              {ratingDiff > 0 ? `+${ratingDiff}` : ratingDiff} vs atual
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-slate-200 font-medium">
                            {isMine
                              ? 'Na sua escola'
                              : prof.status === 'free_agent'
                              ? 'Agente Livre'
                              : prof.currentSchoolName || prof.originCity}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {isMine
                              ? 'Contrato vigente'
                              : excl.requiresBuyout
                              ? `Exige multa (${formatBRL(prof.buyoutClause || Math.round(prof.salary * 1.2))})`
                              : excl.isDualGroupAllowed
                              ? 'Dupla atuação permitida'
                              : prof.marketDemand === 'alta'
                              ? 'Alta concorrência rival'
                              : 'Negociação direta'}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="font-semibold text-white">{formatBRL(prof.salary)}</div>
                          <div className="text-[11px] text-slate-500">
                            Luvas ~{formatBRL(prof.signingBonus || Math.round(prof.salary * 0.35))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {isMine ? (
                            <span className="text-xs text-slate-500 font-medium">Titular</span>
                          ) : (
                            (() => {
                              const canNegotiateRow =
                                windowStatus.isOpen ||
                                (prof.role === 'carnavalesco' &&
                                  prof.status === 'free_agent' &&
                                  currentSeasonMonth !== 'fevereiro');
                              return (
                                <button
                                  type="button"
                                  disabled={!canNegotiateRow}
                                  onClick={() => openHiringShowdown(prof)}
                                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                                    canNegotiateRow
                                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                  }`}
                                >
                                  Disputar
                                </button>
                              );
                            })()
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredProfessionals.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">
                        Nenhum profissional encontrado com os filtros atuais.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ABA 3: HISTÓRICO */}
      {activeTab === 'historico' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                  <th className="text-left py-3 px-4 font-semibold">Ano</th>
                  <th className="text-left py-3 px-3 font-semibold">Profissional</th>
                  <th className="text-left py-3 px-3 font-semibold">Cargo</th>
                  <th className="text-left py-3 px-4 font-semibold">Movimentação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 tabular-nums">
                {unifiedTransfers.slice(0, 40).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-950/40">
                    <td className="py-2.5 px-4 font-semibold text-amber-400">{item.year}</td>
                    <td className="py-2.5 px-3 font-semibold text-white">{item.professionalName}</td>
                    <td className="py-2.5 px-3 text-slate-300">{item.roleName}</td>
                    <td className="py-2.5 px-4 text-slate-300">
                      <span className="text-slate-400">{item.previousSchoolName || 'Mercado Livre'}</span>
                      <span className="mx-2 text-slate-600">→</span>
                      <span className="text-white font-semibold">{item.newSchoolName}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal de Disputa / Renovação com Decisão Rápida e Risco Real */}
      {(activeHiringBrief || activeRenewalAlert) && (
        <StaffNegotiationModal
          schoolBudget={school.budget}
          hiringBrief={activeHiringBrief}
          poachingAlert={activeRenewalAlert}
          allowDuplaToggle={Boolean(
            activeHiringTarget &&
              ROLE_CONFIG.find((r) => r.key === activeHiringTarget.professional.role)?.allowDupla
          )}
          onChangeHiringMode={(mode) => {
            if (!activeHiringTarget) return;
            setActiveHiringTarget({ ...activeHiringTarget, mode });
          }}
          onConfirmHiring={handleConfirmHiring}
          onConfirmRenewal={handleConfirmRenewal}
          onClose={() => {
            setActiveHiringTarget(null);
            setActiveRenewalAlert(null);
          }}
        />
      )}

      {/* Modal de Relatório Pós-Evento / Raio-X Completo */}
      {(activeXRay || showSquadXRay) && (
        <NegotiationXRayModal
          xray={activeXRay}
          squadSummary={showSquadXRay ? squadImpact : null}
          schoolName={cleanSchoolName(school)}
          currentYear={currentYear}
          onClose={() => {
            setActiveXRay(null);
            setShowSquadXRay(false);
          }}
          onSelectAlternative={(profId) => {
            const target = professionals.find((p) => p.id === profId);
            setActiveXRay(null);
            if (target) {
              setActiveTab('mercado');
              openHiringShowdown(target);
            }
          }}
        />
      )}

      {/* Modal da Câmera de Símbolo Oficial */}
      <CameraSymbolModal
        school={school}
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onSaveSymbolPhoto={handleSaveSymbolPhoto}
        onRemoveSymbolPhoto={handleRemoveSymbolPhoto}
      />
    </div>
  );
};
