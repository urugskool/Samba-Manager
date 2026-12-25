import React, { useState } from 'react';
import { School, Enredo, SchoolParadeComposition } from '../types/carnaval';
import { SAMPLE_ENREDOS } from '../data/carnavalData';
import { EnredoService } from '../services/enredoService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  Hammer,
  Sparkles,
  Feather,
  Palette,
  CheckCircle,
  AlertTriangle,
  Scale,
  Users,
  Flame,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Plus,
  Minus,
  CheckCircle2,
  RefreshCw,
  DollarSign,
  Building2,
  TrendingUp,
  Award,
  FlaskConical,
  Calculator,
  Handshake,
  Box,
  Wand2
} from 'lucide-react';
import {
  DIVISION_REGULATIONS,
  generateDefaultParadeComposition,
  evaluateSchoolParadeObrigatoriedades
} from '../config/obrigatoriedadesConfig';
import { RegulamentoObrigatoriedadesModal } from './RegulamentoObrigatoriedadesModal';
import { RoteiroDesfileModal } from './RoteiroDesfileModal';
import { EnredoCreatorModal } from './EnredoCreatorModal';
import { LaboratorioEnredoModal } from './LaboratorioEnredoModal';
import { BarracaoScriptProductionPanel } from './BarracaoScriptProductionPanel';
import { BarracaoCostProjectionModal } from './BarracaoCostProjectionModal';
import { ParadeScriptService, ParadeScript } from '../services/paradeScriptService';
import { GestaoFinanceiraEscola, TipoBarracao } from '../types/financasFM';
import {
  HISTORICAL_CULTURAL_BONUS_PERCENT,
  isHistoricalEnredoTheme
} from '../services/thematicSponsorService';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  ENREDO_STAGE_ORDER,
  formatDateBR,
  getEnredoStageLabel,
  getPlayerEnredoReminder,
  getPrepYearForSeason,
  getSchoolEnredoStage,
  isEnredoAnnounced,
  updatePlayerEnredoStage
} from '../services/enredoLifecycleService';

import { LabExecutiveReport } from '../services/laboratorioEnredoService';
import { StaffContractEngine } from '../services/staffContractEngine';
import { BarracaoSponsorService } from '../services/barracaoSponsorService';
import { BarracaoSponsorModal } from './BarracaoSponsorPanel';
import { AlegoriaVisualService } from '../services/alegoriaVisualService';
import { Alegoria3DViewerModal } from './Alegoria3DViewerModal';
import { AiEnredoSuggestionsModal } from './AiEnredoSuggestionsModal';

interface BarracaoViewProps {
  school: School;
  allSchools?: School[];
  currentYear?: number;
  currentSeasonMonth?: SeasonMonthId;
  onUpdateSchool: (updatedSchool: School) => void;
  onAnnouncePlayerEnredo?: () => boolean;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

export const BarracaoView: React.FC<BarracaoViewProps> = ({
  school,
  allSchools = [],
  currentYear = 2027,
  currentSeasonMonth = 'marco',
  onUpdateSchool,
  onAnnouncePlayerEnredo,
  onShowMessage
}) => {
  const [showRegulamentoModal, setShowRegulamentoModal] = useState<boolean>(false);
  const [showRoteiroModal, setShowRoteiroModal] = useState<boolean>(false);
  const [showEnredoCreatorModal, setShowEnredoCreatorModal] = useState<boolean>(false);
  const [showLaboratorioModal, setShowLaboratorioModal] = useState<boolean>(false);
  const [showCostProjectionModal, setShowCostProjectionModal] = useState<boolean>(false);
  const [showSponsorQuotasModal, setShowSponsorQuotasModal] = useState<boolean>(false);
  const [showAlegorias3DModal, setShowAlegorias3DModal] = useState<boolean>(false);
  const [showAiSuggestionsModal, setShowAiSuggestionsModal] = useState<boolean>(false);

  const sponsorQuotaSummary = BarracaoSponsorService.getSeasonSummary(school, currentYear);
  const alegoriaVisualImpact = AlegoriaVisualService.computeAlegoriaVisualScoreImpact(school);

  const enredoStage = getSchoolEnredoStage(school);
  const enredoAnnounced = isEnredoAnnounced(school);
  const enredoReminder = getPlayerEnredoReminder(school, currentSeasonMonth, currentYear);

  const handleSetInternalStage = (stage: 'em_pesquisa' | 'em_desenvolvimento') => {
    const updated = updatePlayerEnredoStage(school, currentYear, currentSeasonMonth, stage);
    onUpdateSchool(updated);
    onShowMessage(
      stage === 'em_pesquisa'
        ? 'Pesquisa de enredo iniciada no barracão! Explore o Laboratório, o Criador de Enredo ou as propostas da comissão.'
        : 'Enredo em desenvolvimento! Agora defina o título e aprove a sinopse antes de anunciar publicamente.',
      'info'
    );
  };

  const handleSaveCustomEnredo = (newEnredo: Enredo, script: ParadeScript) => {
    const baseUpdated: School = {
      ...school,
      currentEnredo: newEnredo,
      customParadeScript: script,
      attributes: {
        ...school.attributes,
        enredo: Math.max(school.attributes.enredo, 96)
      }
    };
    const updated = updatePlayerEnredoStage(
      baseUpdated,
      currentYear,
      currentSeasonMonth,
      'definido_nao_anunciado',
      { enredo: newEnredo, synopsisApproved: true }
    );
    ParadeScriptService.clearCache(school.id);
    ParadeScriptService.registerCustomScript(school.id, script);
    onUpdateSchool(updated);
    onShowMessage(
      script.status === 'confirmado'
        ? `🎭 Enredo "${newEnredo.title}" definido internamente e roteiro confirmado no barracão! Quando desejar torná-lo público, clique em "Anunciar Enredo Oficialmente".`
        : `📝 Enredo "${newEnredo.title}" salvo internamente com roteiro em rascunho. Revise e clique em "Anunciar Enredo Oficialmente" quando estiver pronto.`,
      'success'
    );
  };

  const composition: SchoolParadeComposition =
    school.paradeComposition || generateDefaultParadeComposition(school);

  const evaluation = evaluateSchoolParadeObrigatoriedades(school, composition);
  const divReg = DIVISION_REGULATIONS[school.division];

  const financas: GestaoFinanceiraEscola = (school as any).financas || {
    escolaId: school.id,
    saldoCaixa: school.budget,
    dividaConsolidada: 0,
    limiteCreditoDisponivel: 10_000_000,
    tipoBarracao: (school.division === 'especial'
      ? 'cidade_do_samba_1'
      : school.division === 'ouro'
      ? 'cidade_do_samba_2'
      : 'galpao_campinho') as TipoBarracao,
    custosInstitucionaisAnuais: {
      folhaSedeQuadra: 600_000,
      manutencaoEspacos: 300_000,
      impostosJuridicoContabilidade: 150_000,
      projetosSociaisEventos: 150_000
    },
    departamentosCarnaval: {} as any,
    prestacaoContasUltimoAno: (school as any).prestacaoContasUltimoAno
  };

  const handleUpdateComp = (delta: Partial<SchoolParadeComposition>) => {
    const updatedComp = { ...composition, ...delta };
    onUpdateSchool({
      ...school,
      paradeComposition: updatedComp
    });
  };

  const handleAutoComply = () => {
    let ideal: SchoolParadeComposition;
    switch (school.division) {
      case 'especial':
        ideal = {
          componentes: 2800,
          ritmistas: 230,
          baianas: 65,
          comissaoDeFrente: 13,
          alegorias: 5,
          tripes: 2,
          componentesPorTripe: 2,
          componentesPorAla: 40,
          cumpreFolhaObrigatoriedades: true,
          respeitaIdentidadeVisual: true,
          respeitaVestimentaEMerchandising: true,
          semAnimaisOuGenitalia: true
        };
        break;
      case 'ouro':
        ideal = {
          componentes: 1100,
          ritmistas: 160,
          baianas: 50,
          comissaoDeFrente: 14,
          alegorias: 3,
          tripes: 1,
          componentesPorTripe: 2,
          componentesPorAla: 35,
          cumpreFolhaObrigatoriedades: true,
          respeitaIdentidadeVisual: true,
          respeitaVestimentaEMerchandising: true,
          semAnimaisOuGenitalia: true
        };
        break;
      case 'prata':
        ideal = {
          componentes: 800,
          ritmistas: 130,
          baianas: 45,
          comissaoDeFrente: 11,
          alegorias: 3,
          tripes: 1,
          componentesPorTripe: 2,
          componentesPorAla: 35,
          cumpreFolhaObrigatoriedades: true,
          respeitaIdentidadeVisual: true,
          respeitaVestimentaEMerchandising: true,
          semAnimaisOuGenitalia: true
        };
        break;
      case 'bronze':
        ideal = {
          componentes: 680,
          ritmistas: 110,
          baianas: 35,
          comissaoDeFrente: 10,
          alegorias: 2,
          tripes: 0,
          componentesPorTripe: 0,
          componentesPorAla: 28,
          cumpreFolhaObrigatoriedades: true,
          respeitaIdentidadeVisual: true,
          respeitaVestimentaEMerchandising: true,
          semAnimaisOuGenitalia: true
        };
        break;
      case 'avaliacao':
        ideal = {
          componentes: 450,
          ritmistas: 85,
          baianas: 18,
          comissaoDeFrente: 9,
          alegorias: 2,
          tripes: 0,
          componentesPorTripe: 0,
          componentesPorAla: 22,
          cumpreFolhaObrigatoriedades: true,
          respeitaIdentidadeVisual: true,
          respeitaVestimentaEMerchandising: true,
          semAnimaisOuGenitalia: true
        };
        break;
    }

    onUpdateSchool({
      ...school,
      paradeComposition: ideal
    });
    onShowMessage('Ficha técnica ajustada em total conformidade com o regulamento oficial!', 'success');
  };
  const handleSelectEnredo = (enredo: Enredo) => {
    if (enredo.isSponsored) {
      const sponsorContribution = enredo.sponsorValue || 0;
      const baseUpdated: School = {
        ...school,
        budget: school.budget + sponsorContribution,
        currentEnredo: enredo,
        attributes: {
          ...school.attributes,
          enredo: Math.min(99, school.attributes.enredo + Math.floor(enredo.qualityBoost / 2))
        }
      };
      const updated = updatePlayerEnredoStage(
        baseUpdated,
        currentYear,
        currentSeasonMonth,
        'definido_nao_anunciado',
        { enredo, synopsisApproved: true }
      );

      onUpdateSchool(updated);
      ParadeScriptService.clearCache(school.id);
      onShowMessage(
        `Contrato de patrocínio fechado com ${enredo.sponsorName || 'patrocinador'} (+R$ ${sponsorContribution.toLocaleString('pt-BR')})! Enredo "${enredo.title}" definido internamente — clique em "Anunciar Enredo Oficialmente" quando desejar divulgá-lo.`,
        'success'
      );
      return;
    }

    if (school.budget < enredo.cost) {
      onShowMessage('Orçamento insuficiente para bancar os direitos e pesquisa deste enredo autoral!', 'warning');
      return;
    }

    const baseUpdated: School = {
      ...school,
      budget: school.budget - enredo.cost,
      currentEnredo: enredo,
      attributes: {
        ...school.attributes,
        enredo: Math.min(99, school.attributes.enredo + Math.floor(enredo.qualityBoost / 2))
      }
    };
    const updated = updatePlayerEnredoStage(
      baseUpdated,
      currentYear,
      currentSeasonMonth,
      'definido_nao_anunciado',
      { enredo, synopsisApproved: true }
    );

    onUpdateSchool(updated);
    ParadeScriptService.clearCache(school.id);
    onShowMessage(
      `Enredo autoral "${enredo.title}" definido internamente com sinopse aprovada! Você já pode montar o roteiro de desfile e decidir quando anunciá-lo oficialmente.`,
      'success'
    );
  };

  const handleApplyThematicPreset = (presetEnredo: Enredo) => {
    const baseUpdated: School = {
      ...school,
      currentEnredo: presetEnredo,
      attributes: {
        ...school.attributes,
        enredo: Math.max(school.attributes.enredo, 95)
      }
    };
    const updated = updatePlayerEnredoStage(
      baseUpdated,
      currentYear,
      currentSeasonMonth,
      'definido_nao_anunciado',
      { enredo: presetEnredo, synopsisApproved: true }
    );

    onUpdateSchool(updated);
    ParadeScriptService.clearCache(school.id);
    onShowMessage(
      `🎭 Tema "${presetEnredo.title}" aprovado internamente! Monte o roteiro de desfile e anuncie oficialmente quando desejar.`,
      'success'
    );
  };

  const handleApplyLabEnredo = (labEnredo: Enredo, report?: LabExecutiveReport) => {
    const cost = labEnredo.cost || 0;
    const newBudget = school.budget >= cost ? school.budget - cost : school.budget;

    const baseUpdated: School = {
      ...school,
      budget: newBudget,
      currentEnredo: labEnredo,
      customParadeScript: undefined,
      attributes: {
        ...school.attributes,
        enredo: Math.min(
          99,
          Math.max(
            school.attributes.enredo,
            Math.round(school.attributes.enredo + Math.max(1, (labEnredo.labScoreImpact?.enredo || 1)))
          )
        )
      }
    };
    const updated = updatePlayerEnredoStage(
      baseUpdated,
      currentYear,
      currentSeasonMonth,
      'definido_nao_anunciado',
      { enredo: labEnredo, synopsisApproved: true }
    );

    ParadeScriptService.clearCache(school.id);
    onUpdateSchool(updated);

    const categoryLabel = labEnredo.labClassification?.primaryCategory || labEnredo.themeType;
    const deltaLabel =
      report && report.totalScoreDelta !== 0
        ? ` (${report.totalScoreDelta > 0 ? '+' : ''}${report.totalScoreDelta.toFixed(1)} pts projetados)`
        : '';

    onShowMessage(
      `Enredo "${labEnredo.title}" homologado como ${categoryLabel}${deltaLabel}. Roteiro Oficial, Disputa de Samba e Barracão atualizados.`,
      'success'
    );
  };

  const handleApplyAiEnredoSuggestion = (enredo: Enredo, script: ParadeScript): boolean => {
    if (school.budget < enredo.cost) {
      onShowMessage('Orçamento insuficiente para adotar esta proposta de enredo da IA!', 'warning');
      return false;
    }

    const baseUpdated: School = {
      ...school,
      budget: school.budget - enredo.cost,
      currentEnredo: enredo,
      customParadeScript: script,
      attributes: {
        ...school.attributes,
        enredo: Math.min(99, school.attributes.enredo + Math.floor(enredo.qualityBoost / 2))
      }
    };

    const updated = updatePlayerEnredoStage(
      baseUpdated,
      currentYear,
      currentSeasonMonth,
      'definido_nao_anunciado',
      { enredo, synopsisApproved: true }
    );

    ParadeScriptService.clearCache(school.id);
    onUpdateSchool(updated);
    onShowMessage(
      `Enredo original "${enredo.title}" e roteiro de ${script.setores.length} setores adotados pela Curadoria de IA! Livro Abre-Alas, Alegorias 3D e Disputa de Samba atualizados.`,
      'success'
    );
    return true;
  };

  const handleInvestBarracao = (type: 'alegorias' | 'fantasias', cost: number, boost: number) => {
    if (school.budget < cost) {
      onShowMessage('Orçamento insuficiente na tesouraria!', 'warning');
      return;
    }

    const newProgress = Math.min(100, school.barracaoProgress + 10);
    const updated: School = {
      ...school,
      budget: school.budget - cost,
      barracaoProgress: newProgress,
      attributes: {
        ...school.attributes,
        [type]: Math.min(99, school.attributes[type] + boost)
      }
    };

    onUpdateSchool(updated);
    onShowMessage(
      type === 'alegorias'
        ? `Investimento de R$ ${cost.toLocaleString('pt-BR')} realizado nas Alegorias e Carros! Acabamento impecável!`
        : `Investimento de R$ ${cost.toLocaleString('pt-BR')} no ateliê de costura e adereços de Fantasias!`,
      'success'
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            <Hammer className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Cidade do Samba • Barracão da {cleanSchoolName(school)}</h2>
            <p className="text-xs text-slate-400">
              Desenvolva as alegorias, o ateliê de fantasias e o enredo para conquistar nota 10 dos jurados.
            </p>
            {(() => {
              const carSnap = StaffContractEngine.getMemberContractSnapshot(school.staff.carnavalesco, currentYear);
              const dirMember = StaffContractEngine.getStaffMember(school, 'direcaoCarnaval');
              const dirSnap = StaffContractEngine.getMemberContractSnapshot(dirMember, currentYear);
              const mods = StaffContractEngine.computeStaffContractModifiers(school, currentYear);
              const barracaoAvg = Math.round(((mods.alegorias + mods.fantasias) / 2) * 10) / 10;
              return (
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 tabular-nums">
                  <span>
                    Carnavalesco: <strong className="text-slate-200">{school.staff.carnavalesco.name}</strong> ({carSnap.chemistry}% entrosamento ·{' '}
                    <span className={carSnap.contractStatus === 'renovado' ? 'text-emerald-400' : 'text-amber-300'}>
                      {carSnap.contractStatus === 'renovado' ? `contrato ${currentYear} blindado` : 'renovação pendente'}
                    </span>
                    )
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Direção de Carnaval: <strong className="text-slate-200">{dirMember.name}</strong> ({dirSnap.chemistry}%)
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={barracaoAvg >= 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                    Barracão {barracaoAvg >= 0 ? `+${barracaoAvg.toFixed(1)}` : barracaoAvg.toFixed(1)} pts
                  </span>
                </div>
              );
            })()}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowSponsorQuotasModal(true)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-black text-xs flex items-center gap-2 transition whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums"
            title="Negociar cotas extras de patrocínio com marcas comerciais e órgãos de turismo para o barracão"
          >
            <Handshake className="w-4 h-4 text-emerald-400" />
            <span>
              Cotas de Patrocínio ({sponsorQuotaSummary.closedCount}/{sponsorQuotaSummary.maxQuotas})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowCostProjectionModal(true)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 transition whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-amber-500/20"
            title="Abrir projeção detalhada de custos, gastos, cenários e fluxo mensal do barracão"
          >
            <Calculator className="w-4 h-4 text-slate-950" />
            <span>Projeção de Custos</span>
          </button>

          <div className="flex items-center gap-4 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">
            <div>
              <div className="text-[10px] text-slate-400 uppercase">Progresso Geral</div>
              <div className="text-lg font-black text-amber-400 font-mono tabular-nums">{school.barracaoProgress}% Concluído</div>
            </div>
            <div className="w-24 bg-slate-800 rounded-full h-2">
              <div
                className="bg-amber-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${school.barracaoProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de Saúde Fiscal e Barracão */}
      <div className={`p-4 rounded-lg border ${
        financas.saldoCaixa < 0 
          ? 'bg-red-950/40 border-red-500 text-red-200' 
          : 'bg-emerald-950/30 border-emerald-500 text-emerald-200'
      }`}>
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-lg">Saúde Financeira & Auditoria da Liga</h3>
          <span className="text-xs uppercase px-2 py-1 bg-black/40 rounded font-semibold">
            {financas.tipoBarracao.replace(/_/g, ' ')}
          </span>
        </div>
        
        <p className="text-sm">
          Saldo Atual: <strong>R$ {(financas.saldoCaixa / 1_000_000).toFixed(2)} mi</strong>
        </p>

        {financas.saldoCaixa < 0 && (
          <div className="mt-2 text-xs text-red-300">
            ⚠️ <strong>Atenção:</strong> O caixa está no vermelho. Se o exercício fechar em défice superior a 10% da receita anual, a escola sofrerá retenção de verbas e perda de pontos no próximo Carnaval.
          </div>
        )}

        {financas.prestacaoContasUltimoAno && financas.prestacaoContasUltimoAno.penalizacaoPontosApuracao > 0 && (
          <div className="mt-2 p-2 bg-red-900/60 rounded text-xs font-semibold">
            Punição Ativa: -{financas.prestacaoContasUltimoAno.penalizacaoPontosApuracao} pontos na Apuração deste ano!
          </div>
        )}
      </div>

      {/* Enredo Oficial da Agremiação */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-lg font-bold text-white">Enredo Oficial da Agremiação</h3>
              <p className="text-xs text-slate-400">
                Carnavalesco(a): <strong className="text-white">{school.staff?.carnavalesco?.name || 'Comissão de Carnaval'}</strong> (Nota {school.staff?.carnavalesco?.rating || 85} • {school.staff?.carnavalesco?.reputation || 'Arte & Tradição'})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiSuggestionsModal(true)}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-sky-500/20 transition cursor-pointer"
              title="Gerar 3 sugestões automáticas de enredos originais com IA a partir do tema, sinopse e roteiro da escola"
            >
              <Wand2 className="w-4 h-4 text-slate-950" />
              <span>Sugestões de IA</span>
            </button>

            <button
              onClick={() => setShowLaboratorioModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:via-indigo-500 hover:to-purple-600 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30 transition cursor-pointer border border-purple-400/40"
              title="Laboratório de Enredo: Ajuste parâmetros de temática, complexidade narrativa e tom lírico para conceber sinopses originais!"
            >
              <FlaskConical className="w-4 h-4 text-purple-200" />
              <span>Laboratório de Enredo</span>
            </button>

            <button
              onClick={() => setShowEnredoCreatorModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition cursor-pointer"
              title="Crie sua sinopse autoral ou utilize a pesquisa integrada do jogo; com a sinopse pronta, o roteiro oficial é montado segundo o regulamento vigente!"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Criar Enredo & Roteiro</span>
            </button>

            <button
              onClick={() => {
                if (!school.currentEnredo?.title) {
                  onShowMessage('Defina e aprove a sinopse do enredo antes de gerar ou visualizar o roteiro de desfile.', 'warning');
                  return;
                }
                setShowRoteiroModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-amber-500/20 hover:from-amber-500/30 hover:to-amber-500/20 text-amber-300 font-bold text-xs flex items-center gap-2 border border-amber-500/40 transition shadow-lg cursor-pointer"
              title="Abrir o Livro Abre-Alas e o Roteiro Oficial do Desfile construído exclusivamente para este enredo"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Ver Roteiro Oficial do Desfile</span>
            </button>
          </div>
        </div>

        {/* Ciclo de Desenvolvimento & Anúncio do Enredo (Regra do Samba Manager: 1º de março a 31 de julho) */}
        <div className="p-4 rounded-2xl bg-slate-950/75 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                Ciclo do Enredo • Regra do Samba Manager (01/03 a 31/07/{getPrepYearForSeason(currentYear)})
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Etapa atual: <strong className="text-white">{getEnredoStageLabel(enredoStage)}</strong>
                {enredoAnnounced && school.enredoLifecycle?.announcedAt && (
                  <span className="text-emerald-400 ml-2">
                    • Anunciado oficialmente em {formatDateBR(school.enredoLifecycle.announcedAt)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {enredoStage === 'sem_enredo' && (
                <button
                  type="button"
                  onClick={() => handleSetInternalStage('em_pesquisa')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-[11px] font-bold cursor-pointer transition"
                >
                  Iniciar Pesquisa de Enredo
                </button>
              )}
              {enredoStage === 'em_pesquisa' && (
                <button
                  type="button"
                  onClick={() => handleSetInternalStage('em_desenvolvimento')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-[11px] font-bold cursor-pointer transition"
                >
                  Avançar p/ Desenvolvimento
                </button>
              )}
              {!enredoAnnounced && school.currentEnredo?.title && onAnnouncePlayerEnredo && (
                <button
                  type="button"
                  onClick={() => onAnnouncePlayerEnredo()}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 cursor-pointer transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Anunciar Enredo Oficialmente</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {(
              [
                { id: 'sem_enredo', label: '1. Sem enredo' },
                { id: 'em_pesquisa', label: '2. Em pesquisa' },
                { id: 'em_desenvolvimento', label: '3. Desenvolvimento' },
                { id: 'definido_nao_anunciado', label: '4. Definido (sigilo)' },
                { id: 'anunciado', label: '5. Anunciado' }
              ] as const
            ).map((step) => {
              const currentOrd = ENREDO_STAGE_ORDER[enredoStage];
              const stepOrd = ENREDO_STAGE_ORDER[step.id];
              const isDone = stepOrd < currentOrd || (step.id === 'anunciado' && enredoAnnounced);
              const isActive = step.id === enredoStage && !enredoAnnounced;
              return (
                <div
                  key={step.id}
                  className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold border text-center ${
                    isDone
                      ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                      : isActive
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900/70 border-slate-800 text-slate-500'
                  }`}
                >
                  {step.label}
                </div>
              );
            })}
          </div>

          {enredoReminder && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                enredoReminder.severity === 'urgent'
                  ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  : enredoReminder.severity === 'warning'
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  : 'bg-slate-900/80 border-slate-700 text-slate-300'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">{enredoReminder.title}</div>
                <p className="text-[11px] opacity-90 mt-0.5">{enredoReminder.message}</p>
              </div>
            </div>
          )}
        </div>

        {/* Current Enredo Spotlight banner */}
        {school.currentEnredo && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Vertente: {school.currentEnredo.themeType}
                </span>
                <span
                  className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                    enredoAnnounced
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {enredoAnnounced ? 'Anunciado Publicamente' : 'Projeto Interno • Ainda Não Anunciado'}
                </span>
                {school.currentEnredo.proponent?.includes('Laboratório') && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1">
                    <FlaskConical className="w-3 h-3 text-purple-400" /> {school.currentEnredo.proponent}
                  </span>
                )}
                {school.customParadeScript && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-400" /> Enredo Autoral da Comunidade
                  </span>
                )}
                {school.currentEnredo.isSponsored && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> Patrocinado por {school.currentEnredo.sponsorName}
                  </span>
                )}
                <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Enredo Definido para a Temporada
                </span>
              </div>
              <h4 className="font-black text-white text-lg sm:text-xl">
                "{school.currentEnredo.title}"
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                {school.currentEnredo.synopsis}
              </p>
              {school.currentEnredo.labClassification && (
                <div className="pt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-300 border-t border-slate-800/70">
                  <span>
                    Classificação:{' '}
                    <strong className="text-amber-300">
                      {school.currentEnredo.labClassification.primaryCategory}
                      {school.currentEnredo.labClassification.secondaryCategory
                        ? ` / ${school.currentEnredo.labClassification.secondaryCategory}`
                        : ''}
                    </strong>{' '}
                    ({school.currentEnredo.labClassification.confidence}%)
                  </span>
                  {school.currentEnredo.commercialTradeoff && (
                    <span className="text-slate-400">{school.currentEnredo.commercialTradeoff}</span>
                  )}
                </div>
              )}
              {(isHistoricalEnredoTheme(String(school.currentEnredo.themeType)) ||
                school.activeThematicSponsor?.year === currentYear) && (
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                  {isHistoricalEnredoTheme(String(school.currentEnredo.themeType)) && (
                    <span className="text-emerald-400 font-bold">
                      Bônus Cultural Histórico: +{HISTORICAL_CULTURAL_BONUS_PERCENT}% no orçamento de patrocínio cultural (Tesouraria)
                    </span>
                  )}
                  {school.activeThematicSponsor?.year === currentYear && (
                    <span className="text-slate-300">
                      Patrocínio Temático {currentYear}: <strong className="text-white">{school.activeThematicSponsor.sponsorName}</strong> (R$ {school.activeThematicSponsor.totalAmount.toLocaleString('pt-BR')})
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="shrink-0 flex sm:flex-col items-center sm:items-end gap-2">
              <span className="text-[11px] text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                Quesito Enredo: <strong className="text-amber-400 font-mono">{school.attributes.enredo} pts</strong>
              </span>
              <button
                onClick={() => setShowRoteiroModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 transition cursor-pointer shadow-md"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-950" />
                <span>Roteiro Artístico</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Barracão Investments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alegorias e Adereços */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Alegorias & Carros Alegóricos</h3>
            </div>
            <span className="text-xs font-mono font-bold text-amber-400">
              Quesito: {school.attributes.alegorias} pts
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Construção de chassis, sistemas hidráulicos, esculturas volumosas e iluminação cenográfica.
            Garante nota máxima nos quesitos Alegorias e Conjunto.
          </p>

          <div className="space-y-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Carro Abre-Alas & Impacto Visual</div>
                <div className="text-[10px] text-slate-400">+1 ponto em Alegorias • R$ 80.000</div>
              </div>
              <button
                onClick={() => handleInvestBarracao('alegorias', 80000, 1)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition"
              >
                Aprimorar
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Efeitos Hidráulicos & Iluminação LED</div>
                <div className="text-[10px] text-slate-400">+2 pontos em Alegorias • R$ 150.000</div>
              </div>
              <button
                onClick={() => handleInvestBarracao('alegorias', 150000, 2)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition"
              >
                Aprimorar
              </button>
            </div>

            {/* Maquete 3D das Alegorias baseada no Roteiro do Enredo */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-amber-500/30 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Box className="w-3.5 h-3.5 text-amber-400" />
                    <span>Maquete 3D das Alegorias ({alegoriaVisualImpact.floatsCount} carros)</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                    {alegoriaVisualImpact.plasticGradeLabel} ({alegoriaVisualImpact.finishQuality}/100) · Alegorias{' '}
                    <span className={alegoriaVisualImpact.alegoriasBonus >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                      {alegoriaVisualImpact.alegoriasBonus >= 0 ? '+' : ''}
                      {alegoriaVisualImpact.alegoriasBonus.toFixed(1)}
                    </span>{' '}
                    · Enredo{' '}
                    <span className={alegoriaVisualImpact.enredoBonus >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                      {alegoriaVisualImpact.enredoBonus >= 0 ? '+' : ''}
                      {alegoriaVisualImpact.enredoBonus.toFixed(1)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAlegorias3DModal(true)}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Ver em 3D</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                {alegoriaVisualImpact.summary} As fotos 3D destas alegorias ilustrarão o Caderno Pós-Desfile no Folia News.
              </p>
            </div>
          </div>
        </div>

        {/* Fantasias */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Feather className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Ateliê de Fantasias das Alas</h3>
            </div>
            <span className="text-xs font-mono font-bold text-amber-400">
              Quesito: {school.attributes.fantasias} pts
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Materiais nobres, acabamento das costureiras, peso adequado para a evolução dos componentes
            e uniformidade das alas de comunidade.
          </p>

          <div className="space-y-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Acabamento & Resinas Nobres</div>
                <div className="text-[10px] text-slate-400">+1 ponto em Fantasias • R$ 70.000</div>
              </div>
              <button
                onClick={() => handleInvestBarracao('fantasias', 70000, 1)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition"
              >
                Aprimorar
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-white">Plumagem Ecológica & Leveza das Alas</div>
                <div className="text-[10px] text-slate-400">+2 pontos em Fantasias • R$ 130.000</div>
              </div>
              <button
                onClick={() => handleInvestBarracao('fantasias', 130000, 2)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition"
              >
                Aprimorar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Planejamento de Produção do Roteiro de Desfile no Barracão */}
      <BarracaoScriptProductionPanel
        school={school}
        onUpdateSchool={onUpdateSchool}
        onOpenRoteiroModal={() => setShowRoteiroModal(true)}
        onOpenCostProjection={() => setShowCostProjectionModal(true)}
        onShowMessage={onShowMessage}
      />

      {/* Ficha Técnica & Obrigatoriedades do Desfile Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white">
                  Ficha Técnica & Obrigatoriedades Regulamentares
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  {divReg.divisionLabel}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Fiscalização de concentração e pista da {divReg.governingBody}. Cada item não cumprido acarreta{' '}
                <strong className="text-rose-400">
                  {school.division === 'bronze' ? 'de -0,4 a -2,3 pts' : '-0,5 ponto por item'}
                </strong>{' '}
                na Apuração!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowRegulamentoModal(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition flex items-center gap-1.5 border border-slate-700 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Ver Regulamento Completo</span>
            </button>

            {evaluation.infractions.length > 0 && (
              <button
                onClick={handleAutoComply}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow shadow-amber-500/20 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Adequar ao Regulamento</span>
              </button>
            )}
          </div>
        </div>

        {/* Compliance Status Banner */}
        {evaluation.infractions.length === 0 ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3 text-emerald-300 text-xs">
            <div className="flex items-center gap-2.5 font-bold">
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>
                Ficha técnica 100% em conformidade com o regulamento oficial da {divReg.divisionLabel}! Sem penalidades de obrigatoriedade.
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-mono font-bold text-[11px] whitespace-nowrap">
              Penalidade: 0.0 pts
            </span>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-3 text-rose-300 font-bold">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <span>
                  Atenção, Diretoria! {evaluation.infractions.length} item(ns) irregular(es) detectado(s) pela fiscalização técnica.
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-rose-500/30 text-rose-200 font-mono font-black text-sm whitespace-nowrap border border-rose-500/50">
                Penalidade Total: -{evaluation.technicalPenalty.toFixed(1)} pts
              </span>
            </div>

            <div className="space-y-1.5 pt-1 border-t border-rose-500/20">
              {evaluation.infractions.map((inf) => (
                <div key={inf.id} className="flex items-center justify-between text-[11px] text-rose-200 bg-rose-950/40 px-3 py-1.5 rounded-lg border border-rose-800/40">
                  <span className="flex items-center gap-1.5">
                    <span className="text-rose-400">✕</span>
                    <strong>{inf.ruleName}:</strong> {inf.description}
                  </span>
                  <span className="font-mono font-bold text-rose-300 whitespace-nowrap ml-2">
                    -{inf.pointsDeducted.toFixed(1)} pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technical Parameters Interactive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Componentes */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">👥 Total de Componentes</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {school.division === 'especial'
                  ? 'Faixa: 2.500 a 3.200'
                  : school.division === 'ouro'
                  ? 'Mínimo: 900'
                  : school.division === 'prata'
                  ? 'Mínimo: 700'
                  : school.division === 'bronze'
                  ? 'Mínimo: 600'
                  : 'Mínimo: 400'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {composition.componentes.toLocaleString('pt-BR')}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleUpdateComp({ componentes: Math.max(100, composition.componentes - 50) })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleUpdateComp({ componentes: composition.componentes + 50 })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Ritmistas na Bateria */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">🥁 Ritmistas na Bateria</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {school.division === 'especial'
                  ? 'Mínimo: 200'
                  : school.division === 'prata'
                  ? 'Mínimo: 120'
                  : school.division === 'avaliacao'
                  ? 'Mínimo: 80'
                  : 'Oficial'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {composition.ritmistas}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleUpdateComp({ ritmistas: Math.max(30, composition.ritmistas - 5) })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleUpdateComp({ ritmistas: composition.ritmistas + 5 })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Ala das Baianas */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">👵 Ala das Baianas</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {school.division === 'especial'
                  ? 'Mínimo: 60'
                  : school.division === 'prata'
                  ? 'Mínimo: 40'
                  : school.division === 'bronze'
                  ? 'Mínimo: 30'
                  : school.division === 'avaliacao'
                  ? 'Mínimo: 15'
                  : 'Mínimo: 50'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {composition.baianas}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleUpdateComp({ baianas: Math.max(5, composition.baianas - 2) })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleUpdateComp({ baianas: composition.baianas + 2 })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Comissão de Frente */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">🎭 Comissão de Frente</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {school.division === 'especial'
                  ? '10 a 15 Dançarinos'
                  : school.division === 'ouro'
                  ? 'Máx. 15 Componentes'
                  : school.division === 'prata'
                  ? '10 a 12 Integrantes'
                  : school.division === 'avaliacao'
                  ? 'Máx. 10 Integrantes'
                  : 'Padrão'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {composition.comissaoDeFrente}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleUpdateComp({ comissaoDeFrente: Math.max(5, composition.comissaoDeFrente - 1) })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleUpdateComp({ comissaoDeFrente: composition.comissaoDeFrente + 1 })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Carros Alegóricos */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">🏰 Carros Alegóricos</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {school.division === 'especial'
                  ? '4 a 6 Carros'
                  : school.division === 'ouro'
                  ? '2 a 3 Alegorias'
                  : school.division === 'prata'
                  ? '2 a 4 Alegorias'
                  : school.division === 'avaliacao'
                  ? '1 a 2 Alegorias'
                  : '2 Carros'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black text-white font-mono">
                {composition.alegorias}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleUpdateComp({ alegorias: Math.max(0, composition.alegorias - 1) })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleUpdateComp({ alegorias: composition.alegorias + 1 })}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Tripés (Grupo Especial) ou Alas */}
          {school.division === 'especial' ? (
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">🎪 Tripés Cenográficos</span>
                <span className="text-[10px] text-slate-500 font-mono">Até 3 (máx 2 comp/tripé)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-black text-white font-mono">
                  {composition.tripes ?? 2}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleUpdateComp({ tripes: Math.max(0, (composition.tripes ?? 2) - 1) })}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleUpdateComp({ tripes: (composition.tripes ?? 2) + 1 })}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">👕 Média por Ala</span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {school.division === 'prata'
                    ? 'Mínimo: 30'
                    : school.division === 'bronze'
                    ? 'Mínimo: 25'
                    : 'Regulamentar'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-black text-white font-mono">
                  {composition.componentesPorAla ?? 35}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      handleUpdateComp({
                        componentesPorAla: Math.max(10, (composition.componentesPorAla ?? 35) - 2)
                      })
                    }
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() =>
                      handleUpdateComp({
                        componentesPorAla: (composition.componentesPorAla ?? 35) + 2
                      })
                    }
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-xs transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Vedações & Regulamento Disciplinar Toggles */}
        <div className="pt-2 border-t border-slate-800/80 space-y-3">
          <div className="text-xs font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Vistoria Disciplinar & Conformidade Regulamentar</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:bg-slate-950">
              <input
                type="checkbox"
                checked={composition.semAnimaisOuGenitalia !== false}
                onChange={(e) => handleUpdateComp({ semAnimaisOuGenitalia: e.target.checked })}
                className="w-4 h-4 accent-amber-500 rounded"
              />
              <span className="text-slate-300">
                Sem animais vivos na pista e sem genitália exposta (Vedação estrita LIESA/Superliga)
              </span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:bg-slate-950">
              <input
                type="checkbox"
                checked={composition.respeitaVestimentaEMerchandising !== false}
                onChange={(e) => handleUpdateComp({ respeitaVestimentaEMerchandising: e.target.checked })}
                className="w-4 h-4 accent-amber-500 rounded"
              />
              <span className="text-slate-300">
                Sem propaganda/merchandising em microfones e respeito às regras de vestimenta (sem camisetas)
              </span>
            </label>

            {school.division === 'bronze' && (
              <>
                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:bg-slate-950">
                  <input
                    type="checkbox"
                    checked={composition.cumpreFolhaObrigatoriedades !== false}
                    onChange={(e) => handleUpdateComp({ cumpreFolhaObrigatoriedades: e.target.checked })}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span className="text-slate-300">
                    Folha de obrigatoriedades assinada perante a direção de carnaval da Superliga
                  </span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:bg-slate-950">
                  <input
                    type="checkbox"
                    checked={composition.respeitaIdentidadeVisual !== false}
                    onChange={(e) => handleUpdateComp({ respeitaIdentidadeVisual: e.target.checked })}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span className="text-slate-300">
                    Identidade visual própria respeitada (proibido fantasias de outra agremiação)
                  </span>
                </label>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Regulation Modal */}
      {showRegulamentoModal && (
        <RegulamentoObrigatoriedadesModal
          initialDivision={school.division}
          onClose={() => setShowRegulamentoModal(false)}
        />
      )}

      {/* Official Parade Script Modal */}
      {showRoteiroModal && (
        <RoteiroDesfileModal
          school={school}
          division={school.division}
          onClose={() => setShowRoteiroModal(false)}
        />
      )}

      {/* Enredo Creator Modal */}
      {showEnredoCreatorModal && (
        <EnredoCreatorModal
          school={school}
          division={school.division}
          onSaveEnredo={handleSaveCustomEnredo}
          onClose={() => setShowEnredoCreatorModal(false)}
        />
      )}

      {/* Laboratório Autoral de Enredos */}
      {showLaboratorioModal && (
        <LaboratorioEnredoModal
          school={school}
          allSchools={allSchools}
          onClose={() => setShowLaboratorioModal(false)}
          onApplyEnredo={handleApplyLabEnredo}
        />
      )}

      {/* Curadoria de Sugestões Originais de Enredo com IA */}
      {showAiSuggestionsModal && (
        <AiEnredoSuggestionsModal
          school={school}
          division={school.division}
          onApplyEnredoAndScript={handleApplyAiEnredoSuggestion}
          onClose={() => setShowAiSuggestionsModal(false)}
        />
      )}

      {/* Modal Detalhado de Projeção de Custos e Gastos no Barracão */}
      {showCostProjectionModal && (
        <BarracaoCostProjectionModal
          school={school}
          currentYear={currentYear}
          onClose={() => setShowCostProjectionModal(false)}
          onUpdateSchool={onUpdateSchool}
          onShowMessage={onShowMessage}
        />
      )}

      {/* Modal de Propostas de Patrocínio — Marcas & Órgãos de Turismo */}
      {showSponsorQuotasModal && (
        <BarracaoSponsorModal
          school={school}
          currentYear={currentYear}
          onClose={() => setShowSponsorQuotasModal(false)}
          onUpdateSchool={onUpdateSchool}
          onShowMessage={onShowMessage}
        />
      )}

      {/* Visualizador 3D Interativo das Alegorias do Barracão */}
      <Alegoria3DViewerModal
        isOpen={showAlegorias3DModal}
        onClose={() => setShowAlegorias3DModal(false)}
        blueprints={
          showAlegorias3DModal
            ? AlegoriaVisualService.buildBlueprintsForSchool(school, currentYear)
            : []
        }
      />
    </div>
  );
};
