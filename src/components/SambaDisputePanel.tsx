import React, { useEffect, useMemo, useState } from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  SambaEntry,
  SambaStageDecisionId
} from '../types/sambaDispute';
import { SambaDisputeService } from '../services/sambaDisputeService';
import { NewsService } from '../services/newsService';
import { NewsArticle } from '../types/news';
import { soundService } from '../services/soundService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  Music,
  Flame,
  Users,
  Coins,
  Award,
  Check,
  Sparkles,
  Newspaper,
  BookOpen,
  ArrowRight,
  Mic2,
  Heart,
  Disc3,
  CheckCircle2,
  MessageSquareQuote,
  ChevronDown,
  ChevronUp,
  ScrollText,
  PenTool,
  BarChart3,
  Calendar,
  RefreshCw,
  Sliders,
  AlertTriangle,
  Wand2
} from 'lucide-react';
import { CustomSambaComposerModal } from './CustomSambaComposerModal';
import { AiSambaSuggestionsModal } from './AiSambaSuggestionsModal';
import { AlusivoComposerModal } from './AlusivoComposerModal';
import { PostSelectionSambaAdapterModal } from './PostSelectionSambaAdapterModal';
import { SambaRivalComparisonTable } from './SambaRivalComparisonTable';
import { CustomSambaDraft, CustomSambaService } from '../services/customSambaService';
import {
  AuthoredSambaXRayReport,
  SambaNarrativeAudit,
  SambaPostSelectionRevision
} from '../types/sambaDispute';
import { SchoolAlusivoRecord } from '../types/carnaval';

interface SambaDisputePanelProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  currentSeasonMonth: SeasonMonthId;
  onUpdateSchool: (updatedSchool: School) => void;
  onPublishSambaNews?: (article: NewsArticle, shortNews?: { title: string; body: string }) => void;
  onOpenNewsPortal?: () => void;
  onNavigateToBarracao?: () => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

const STAGE_STEPS = [
  { id: 'inscricoes', label: '1. Inscrições', countLabel: '6 sambas' },
  { id: 'semifinal', label: '2. Semifinal', countLabel: '4 sambas' },
  { id: 'final', label: '3. Grande Final', countLabel: '2 finalistas' },
  { id: 'consagrado', label: '4. Hino Oficial', countLabel: 'Campeão' }
] as const;

export const SambaDisputePanel: React.FC<SambaDisputePanelProps> = ({
  school,
  allSchools = [],
  currentYear,
  currentSeasonMonth,
  onUpdateSchool,
  onPublishSambaNews,
  onOpenNewsPortal,
  onNavigateToBarracao,
  onShowMessage
}) => {
  const dispute =
    school.sambaDispute && school.sambaDispute.seasonYear === currentYear
      ? school.sambaDispute
      : undefined;

  const schoolName = cleanSchoolName(school);
  const enredoChanged = Boolean(
    dispute && school.currentEnredo && dispute.enredoId !== school.currentEnredo.id && dispute.stage !== 'consagrado'
  );

  const stageDecisions = useMemo(() => {
    if (!dispute || dispute.stage === 'consagrado') return [];
    return SambaDisputeService.getDecisionsForStage(dispute.stage);
  }, [dispute]);

  const [selectedDecisionId, setSelectedDecisionId] = useState<SambaStageDecisionId>('jurados_tecnicos');
  const [selectedEntryIds, setSelectedEntryIds] = useState<string[]>([]);
  const [showComposerModal, setShowComposerModal] = useState<boolean>(false);
  const [showAiSambaModal, setShowAiSambaModal] = useState<boolean>(false);
  const [manualStudioInitialDraft, setManualStudioInitialDraft] = useState<CustomSambaDraft | undefined>(undefined);
  const [showAlusivoModal, setShowAlusivoModal] = useState<boolean>(false);
  const [showAdapterModal, setShowAdapterModal] = useState<boolean>(false);
  const [cropSeedCounter, setCropSeedCounter] = useState<number>(1);

  const currentAlusivo =
    school.currentAlusivo && school.currentAlusivo.seasonYear === currentYear
      ? school.currentAlusivo
      : undefined;

  const crownedRivalRows = useMemo(() => {
    if (!dispute || dispute.stage !== 'consagrado') return [];
    return CustomSambaService.computeDetailedRivalComparison(
      school,
      allSchools,
      dispute.championBonuses,
      currentAlusivo?.paradeBonuses
    );
  }, [dispute, school, allSchools, currentAlusivo]);

  const championAudit = useMemo(() => {
    if (!dispute || dispute.stage !== 'consagrado') return null;
    return SambaDisputeService.getChampionNarrativeAudit(dispute, school);
  }, [dispute, school]);

  const monthlyActions = useMemo(() => {
    if (!dispute) return [];
    return SambaDisputeService.getMonthlyActionsForMonth(school, dispute, currentSeasonMonth);
  }, [school, dispute, currentSeasonMonth]);

  const currentMonthLog = useMemo(() => {
    if (!dispute?.monthlyLogs) return undefined;
    return dispute.monthlyLogs.find((l) => l.month === currentSeasonMonth);
  }, [dispute?.monthlyLogs, currentSeasonMonth]);

  const handleAuthoredSambaComplete = (
    updatedSchool: School,
    report: AuthoredSambaXRayReport,
    newsPayload: { headline: string; newsBody: string; refrain: string }
  ) => {
    soundService.playLevelUp();
    onUpdateSchool(updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'autoral',
        headline: newsPayload.headline,
        body: newsPayload.newsBody,
        moraleImpact: 0,
        enredoTitle: school.currentEnredo?.title || report.titleLabel,
        refrain: newsPayload.refrain
      });
      onPublishSambaNews(article, {
        title: newsPayload.headline,
        body: newsPayload.newsBody
      });
    }

    if (report.mode === 'encomenda_direta') {
      onShowMessage(
        `Samba-enredo autoral "${report.titleLabel}" oficializado, registrado no histórico e publicado no Folia News!`,
        'success'
      );
    } else {
      onShowMessage(
        `Samba-enredo autoral "${report.titleLabel}" inscrito nas eliminatórias e noticiado no Folia News!`,
        'success'
      );
    }
  };

  const handleAlusivoComplete = (
    updatedSchool: School,
    record: SchoolAlusivoRecord,
    newsPayload: { headline: string; newsBody: string }
  ) => {
    soundService.playLevelUp();
    onUpdateSchool(updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'alusivo',
        headline: newsPayload.headline,
        body: newsPayload.newsBody,
        moraleImpact: 0,
        enredoTitle: school.currentEnredo?.title || 'Esquenta de Concentração',
        refrain: record.lyrics.split(/\r?\n/).slice(0, 2).join(' / ')
      });
      onPublishSambaNews(article, {
        title: newsPayload.headline,
        body: newsPayload.newsBody
      });
    }

    onShowMessage(
      `Alusivo "${record.title}" oficializado separadamente do samba-enredo e salvo no histórico da escola!`,
      'success'
    );
  };

  const activeEntries = useMemo(
    () => (dispute ? dispute.entries.filter((e) => !e.eliminatedInStage) : []),
    [dispute]
  );

  const eliminatedEntries = useMemo(
    () => (dispute ? dispute.entries.filter((e) => Boolean(e.eliminatedInStage)) : []),
    [dispute]
  );

  const targetSelectCount =
    dispute?.stage === 'inscricoes' ? 4 : dispute?.stage === 'semifinal' ? 2 : 1;

  // Sincroniza decisao padrao e selecao limpa ao mudar de etapa
  useEffect(() => {
    if (!dispute || dispute.stage === 'consagrado') return;
    const opts = SambaDisputeService.getDecisionsForStage(dispute.stage);
    if (opts.length > 0) {
      setSelectedDecisionId(opts[0].id);
    }
    setSelectedEntryIds([]);
  }, [dispute?.stage, dispute?.enredoId]);

  const handleStartDispute = () => {
    if (!school.currentEnredo) {
      onShowMessage('Defina primeiro o enredo no Barracão antes de abrir as eliminatórias na quadra.', 'warning');
      return;
    }

    const created = SambaDisputeService.createDispute(school, currentYear, currentSeasonMonth);
    if (!created) return;

    soundService.playSurdoBeat(true);
    const updatedSchool: School = {
      ...school,
      sambaDispute: created
    };
    onUpdateSchool(updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'abertura',
        headline: created.lastHeadline || `${schoolName} abre eliminatórias de samba-enredo`,
        body: `A ala dos compositores da ${schoolName} inscreveu seis obras concorrentes para o enredo "${school.currentEnredo.title}". As noites de eliminatórias prometem quadra lotada e forte participação da comunidade.`,
        moraleImpact: 4,
        enredoTitle: school.currentEnredo.title
      });
      onPublishSambaNews(article, {
        title: article.manchete,
        body: `Seis parcerias disputam o hino de "${school.currentEnredo.title}" na quadra da ${schoolName}.`
      });
    }

    onShowMessage('Eliminatórias de Samba-Enredo abertas na quadra com 6 parcerias!', 'success');
  };

  const toggleEntrySelection = (entryId: string) => {
    if (!dispute || dispute.stage === 'consagrado') return;
    if (dispute.stage === 'final') {
      setSelectedEntryIds([entryId]);
      return;
    }
    setSelectedEntryIds((prev) => {
      if (prev.includes(entryId)) {
        return prev.filter((id) => id !== entryId);
      }
      if (prev.length >= targetSelectCount) {
        return [...prev.slice(1), entryId];
      }
      return [...prev, entryId];
    });
  };

  const handleApplyRecommendation = () => {
    if (!dispute || dispute.stage === 'consagrado') return;
    const recommended = SambaDisputeService.getRecommendedAdvanceIds(dispute, targetSelectCount);
    setSelectedEntryIds(recommended);
  };

  const handleConfirmStage = () => {
    if (!dispute || dispute.stage === 'consagrado') return;

    const isJunction = dispute.stage === 'final' && selectedDecisionId === 'juncao_sambas';
    const finalSelection =
      isJunction && selectedEntryIds.length === 0 && activeEntries.length > 0
        ? [activeEntries[0].id]
        : selectedEntryIds;

    if (!isJunction && finalSelection.length !== targetSelectCount) {
      onShowMessage(
        dispute.stage === 'final'
          ? 'Escolha o samba vencedor da Grande Final (ou selecione a opção de Junção).'
          : `Selecione exatamente ${targetSelectCount} sambas para avançar à próxima fase.`,
        'warning'
      );
      return;
    }

    if (dispute.stage === 'inscricoes' || dispute.stage === 'semifinal') {
      const stageBefore = dispute.stage;
      const res = SambaDisputeService.resolveEliminationRound(
        school,
        dispute,
        finalSelection,
        selectedDecisionId
      );
      soundService.playSurdoBeat(true);
      onUpdateSchool(res.updatedSchool);

      if (onPublishSambaNews) {
        const article = NewsService.createSambaDisputeArticle({
          school: res.updatedSchool,
          seasonYear: currentYear,
          monthId: currentSeasonMonth,
          stageKey: stageBefore === 'inscricoes' ? 'semifinal' : 'final',
          headline: res.headline,
          body: res.summaryBody,
          moraleImpact: res.moraleDelta,
          enredoTitle: dispute.enredoTitle
        });
        onPublishSambaNews(article, {
          title: res.headline,
          body: res.summaryBody
        });
      }

      onShowMessage(
        stageBefore === 'inscricoes'
          ? `4 parcerias avançaram para a Semifinal! Bilheteria: +R$ ${res.revenueEarned.toLocaleString('pt-BR')}.`
          : `Finalistas definidos com quadra lotada! Bilheteria: +R$ ${res.revenueEarned.toLocaleString('pt-BR')}.`,
        'success'
      );
      return;
    }

    // Grande Final
    const winnerId = finalSelection[0] || activeEntries[0]?.id;
    const res = SambaDisputeService.crownChampion(
      school,
      dispute,
      winnerId,
      selectedDecisionId,
      currentSeasonMonth
    );

    soundService.playLevelUp();
    onUpdateSchool(res.updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: res.updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'campeao',
        headline: res.headline,
        body: res.summaryBody,
        moraleImpact: res.moraleDelta,
        enredoTitle: dispute.enredoTitle,
        refrain: res.updatedDispute.championRefrain,
        isJunction: res.updatedDispute.isJunctionChampion
      });
      onPublishSambaNews(article, {
        title: res.headline,
        body: res.summaryBody
      });
    }

    onShowMessage(
      `Hino oficial consagrado! +R$ ${res.revenueEarned.toLocaleString('pt-BR')} na bilheteria e bônus garantidos para o desfile!`,
      'success'
    );
  };

  const handleRecordStudioTrack = () => {
    const res = SambaDisputeService.recordOfficialTrack(school);
    if (!res) {
      onShowMessage('Orçamento insuficiente na tesouraria para a gravação oficial em estúdio.', 'warning');
      return;
    }
    soundService.playLevelUp();
    onUpdateSchool(res.updatedSchool);

    if (onPublishSambaNews && res.updatedSchool.sambaDispute) {
      const article = NewsService.createSambaDisputeArticle({
        school: res.updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'gravacao',
        headline: res.headline,
        body: `A ${schoolName} gravou a faixa oficial do samba-enredo para o álbum da Liga com participação do carro de som, bateria titular e coral da comunidade. O lançamento elevou a expectativa para os ensaios técnicos.`,
        moraleImpact: 5,
        enredoTitle: res.updatedSchool.sambaDispute.enredoTitle,
        refrain: res.updatedSchool.sambaDispute.championRefrain
      });
      onPublishSambaNews(article, {
        title: res.headline,
        body: `Faixa oficial gravada! Bônus adicionais aplicados em Samba-Enredo, Harmonia e Bateria.`
      });
    }

    onShowMessage(
      `Faixa oficial gravada (R$ ${res.cost.toLocaleString('pt-BR')})! Bônus extras aplicados para o desfile.`,
      'success'
    );
  };

  const handleRegenerateOriginalCrop = () => {
    if (!dispute || dispute.stage !== 'inscricoes' || !school.currentEnredo) return;
    const nextSeed = cropSeedCounter;
    setCropSeedCounter((c) => c + 1);
    const created = SambaDisputeService.createDispute(school, currentYear, currentSeasonMonth, nextSeed);
    if (!created) return;

    // Preserva logs mensais já realizados nesta temporada
    const merged: typeof created = {
      ...created,
      monthlyLogs: dispute.monthlyLogs || [],
      totalBoxOfficeRevenue: dispute.totalBoxOfficeRevenue,
      totalManagementSpent: dispute.totalManagementSpent || 0
    };

    soundService.playSurdoBeat(true);
    setSelectedEntryIds([]);
    onUpdateSchool({
      ...school,
      sambaDispute: merged
    });
    onShowMessage(
      'Nova safra de 6 sambas originais composta a partir do tema, sinopse e roteiro atualizados!',
      'success'
    );
  };

  const handleExecuteMonthlyAction = (actionId: string) => {
    if (!dispute) return;
    const res = SambaDisputeService.executeMonthlyAction(school, dispute, actionId, currentSeasonMonth);
    if ('error' in res) {
      onShowMessage(res.error, 'warning');
      return;
    }

    soundService.playSurdoBeat(true);
    onUpdateSchool(res.updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: res.updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: dispute.stage === 'consagrado' ? 'gravacao' : 'abertura',
        headline: res.headline,
        body: res.summaryBody,
        moraleImpact: res.logEntry.moraleDelta,
        enredoTitle: dispute.enredoTitle,
        refrain: res.updatedSchool.sambaDispute?.championRefrain
      });
      onPublishSambaNews(article, {
        title: res.headline,
        body: res.summaryBody
      });
    }

    onShowMessage(
      `Acompanhamento de ${currentSeasonMonth.toUpperCase()} concluído: ${res.logEntry.title}!`,
      'success'
    );
  };

  const handlePostSelectionAdaptationComplete = (result: {
    updatedSchool: School;
    revision: SambaPostSelectionRevision;
    newAudit: SambaNarrativeAudit;
    headline: string;
    summaryBody: string;
  }) => {
    soundService.playLevelUp();
    onUpdateSchool(result.updatedSchool);

    if (onPublishSambaNews) {
      const article = NewsService.createSambaDisputeArticle({
        school: result.updatedSchool,
        seasonYear: currentYear,
        monthId: currentSeasonMonth,
        stageKey: 'gravacao',
        headline: result.headline,
        body: result.summaryBody,
        moraleImpact: result.revision.moraleDelta,
        enredoTitle: result.updatedSchool.sambaDispute?.enredoTitle || school.currentEnredo?.title || '',
        refrain: result.updatedSchool.sambaDispute?.championRefrain
      });
      onPublishSambaNews(article, {
        title: result.headline,
        body: result.summaryBody
      });
    }

    onShowMessage(
      `Samba adaptado pós-escolha! Cobertura narrativa: ${result.revision.coverageBefore}% → ${result.revision.coverageAfter}%. Livro Abre-Alas e notas oficiais atualizados.`,
      'success'
    );
  };

  // 1. Sem enredo definido
  if (!school.currentEnredo) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 max-w-lg mx-auto">
          <h3 className="text-lg font-bold text-white">Sinopse do Enredo Necessária</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            A ala dos compositores precisa receber o enredo e a sinopse oficial antes de inscrever as obras na disputa de samba-enredo da quadra.
          </p>
        </div>
        {onNavigateToBarracao && (
          <button
            type="button"
            onClick={onNavigateToBarracao}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer"
          >
            <span>Definir Enredo no Barracão</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  // 2. Enredo definido, mas disputa ainda não aberta (ou enredo trocado antes da consagração)
  if (!dispute || enredoChanged) {
    const isAgosto = currentSeasonMonth === 'agosto';
    return (
      <>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                {isAgosto
                  ? 'Agosto · Período Oficial do Hino da Temporada'
                  : 'Ala dos Compositores · Escolha ou Criação do Hino Oficial'}
              </div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                Samba-Enredo · Carnaval {currentYear}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Escolha como definir o hino de <strong className="text-amber-300">"{school.currentEnredo.title}"</strong>: abra as eliminatórias tradicionais na quadra com 6 parcerias ou entre no Estúdio Autoral para compor seu próprio samba-enredo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowAiSambaModal(true)}
                className="px-4 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Wand2 className="w-4 h-4" />
                <span>Sugestões de IA (Samba)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setManualStudioInitialDraft(undefined);
                  setShowComposerModal(true);
                }}
                className="px-4 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <PenTool className="w-4 h-4" />
                <span>Criar Samba Manual</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAlusivoModal(true)}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Mic2 className="w-4 h-4" />
                <span>{currentAlusivo ? 'Editar Alusivo' : 'Compor Alusivo'}</span>
              </button>

              <button
                type="button"
                onClick={handleStartDispute}
                className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Music className="w-4 h-4" />
                <span>{enredoChanged ? 'Reiniciar Eliminatórias' : 'Abrir Eliminatórias'}</span>
              </button>
            </div>
          </div>

          {currentAlusivo && (
            <div className="p-4 rounded-xl bg-slate-950/75 border border-sky-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="text-[11px] font-mono text-sky-400 font-bold">
                  Alusivo de Concentração {currentYear} · Separado do Samba-Enredo
                </div>
                <div className="text-sm font-black text-white truncate">{currentAlusivo.title}</div>
                <div className="text-xs text-slate-400">{currentAlusivo.outcomeSummary}</div>
              </div>
              <button
                type="button"
                onClick={() => setShowAlusivoModal(true)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold shrink-0 cursor-pointer"
              >
                Ver / Editar Alusivo
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <PenTool className="w-4 h-4 text-emerald-400" />
                Samba-Enredo Livre (Sem Alusivo)
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Escreva livremente apenas a narrativa do enredo, faça 3 decisões com risco real e oficialize ou dispute na quadra.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Mic2 className="w-4 h-4 text-sky-400" />
                Alusivo de Concentração Separado
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Componha à parte o esquenta da concentração exaltando a escola, com impacto próprio e registro no histórico.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Tabela vs Rivais &amp; Folia News
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Compare quesito a quesito contra a média e a líder da divisão, com repercussão nas manchetes e no acervo histórico.
              </p>
            </div>
          </div>
        </div>

        {showComposerModal && (
          <CustomSambaComposerModal
            school={school}
            allSchools={allSchools}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            initialDraft={manualStudioInitialDraft}
            onOpenAiSuggestions={() => {
              setShowComposerModal(false);
              setShowAiSambaModal(true);
            }}
            onComplete={handleAuthoredSambaComplete}
            onClose={() => {
              setShowComposerModal(false);
              setManualStudioInitialDraft(undefined);
            }}
          />
        )}

        {showAiSambaModal && (
          <AiSambaSuggestionsModal
            school={school}
            allSchools={allSchools}
            division={school.division}
            currentYear={currentYear}
            currentSeasonMonth={currentSeasonMonth}
            onComplete={handleAuthoredSambaComplete}
            onSendToManualStudio={(draft) => {
              setManualStudioInitialDraft(draft);
              setShowComposerModal(true);
            }}
            onClose={() => setShowAiSambaModal(false)}
          />
        )}

        {showAlusivoModal && (
          <AlusivoComposerModal
            school={school}
            allSchools={allSchools}
            currentYear={currentYear}
            onComplete={handleAlusivoComplete}
            onClose={() => setShowAlusivoModal(false)}
          />
        )}
      </>
    );
  }

  const currentStageIndex = STAGE_STEPS.findIndex((s) => s.id === dispute.stage);
  const isJunctionSelected = dispute.stage === 'final' && selectedDecisionId === 'juncao_sambas';

  return (
    <div className="space-y-6">
      {/* Top Bar: Stage Stepper + Clima da Quadra Live Metrics */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              Disputa de Samba-Enredo · {school.quadraName || `Quadra da ${schoolName}`}
            </div>
            <h3 className="text-xl font-extrabold text-white truncate">
              "{dispute.enredoTitle}"
            </h3>
          </div>

          {/* Unboxed Tabular Metrics + Quick Composer & Alusivo Actions */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs tabular-nums shrink-0">
            {dispute.stage === 'inscricoes' && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAiSambaModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Sugestões de IA</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setManualStudioInitialDraft(undefined);
                    setShowComposerModal(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>
                    {dispute.entries.some((e) => e.isPlayerAuthored)
                      ? 'Editar Samba Manual'
                      : 'Compor Samba Manual'}
                  </span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setShowAlusivoModal(true)}
              className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Mic2 className="w-3.5 h-3.5" />
              <span>{currentAlusivo ? 'Editar Alusivo' : 'Compor Alusivo'}</span>
            </button>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              <span className="text-slate-400">Clima:</span>
              <strong className="text-white">{dispute.quadraAtmosphere}%</strong>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-sky-400" />
              <span className="text-slate-400">Lotação:</span>
              <strong className="text-white">{dispute.attendancePercent}%</strong>
            </div>
            <div className="flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-400">Bilheteria:</span>
              <strong className="text-emerald-400">
                R$ {dispute.totalBoxOfficeRevenue.toLocaleString('pt-BR')}
              </strong>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-400" />
              <span className="text-slate-400">Moral:</span>
              <strong className="text-white">{school.fanBaseMorale}%</strong>
            </div>
          </div>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STAGE_STEPS.map((step, idx) => {
            const isDone = idx < currentStageIndex || dispute.stage === 'consagrado';
            const isCurrent = idx === currentStageIndex && dispute.stage !== 'consagrado';
            return (
              <div
                key={step.id}
                className={`px-3 py-2.5 rounded-xl border text-xs transition ${
                  isCurrent
                    ? 'bg-amber-500/15 border-amber-400/70 text-white'
                    : isDone
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>{step.label}</span>
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                </div>
                <div className="text-[11px] opacity-80 mt-0.5">{step.countLabel}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* LEFT 2 COLS: Active Round OR Crowned Champion */}
        <div className="lg:col-span-2 space-y-5">
          {dispute.stage === 'consagrado' ? (
            /* HINO OFICIAL CONSAGRADO */
            <div className="bg-slate-900/95 border border-amber-500/40 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hino Oficial Consagrado · Carnaval {currentYear}</span>
                  </div>
                  <h4 className="text-2xl font-extrabold text-white">
                    {dispute.championTitleLabel}
                  </h4>
                  <p className="text-xs text-slate-300">
                    Compositores: <strong className="text-white">{dispute.championComposers}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowAdapterModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-300 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Adaptar Letra Pós-Escolha</span>
                  </button>

                  {!dispute.studioRecorded ? (
                    <button
                      type="button"
                      onClick={handleRecordStudioTrack}
                      className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Disc3 className="w-4 h-4" />
                      <span>Gravar Faixa Oficial</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4" />
                      Faixa Oficial Gravada
                    </span>
                  )}
                </div>
              </div>

              {/* Auditoria de Fidelidade ao Enredo, Sinopse e Roteiro */}
              {championAudit && (
                <div className="p-4 rounded-xl bg-slate-950/85 border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>Auditoria Narrativa · Tema, Sinopse &amp; Roteiro</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                      <span className="text-slate-400">
                        Tema <strong className="text-white">{championAudit.themeScore}%</strong>
                      </span>
                      <span className="text-slate-400">
                        Sinopse <strong className="text-amber-300">{championAudit.synopsisScore}%</strong>
                      </span>
                      <span className="text-slate-400">
                        Roteiro <strong className="text-emerald-400">{championAudit.scriptScore}%</strong>
                      </span>
                      <span
                        className={`font-extrabold ${
                          championAudit.overallCoverage >= 82
                            ? 'text-emerald-400'
                            : championAudit.overallCoverage >= 68
                            ? 'text-amber-300'
                            : 'text-rose-400'
                        }`}
                      >
                        Geral {championAudit.overallCoverage}%
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{championAudit.verdictNote}</p>

                  {championAudit.missingSectors.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
                      <div className="flex items-center gap-1.5 text-amber-300">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Setor(es) ainda sem menção direta:{' '}
                          <strong>
                            {championAudit.missingSectors.map((s) => `S${s.sectorNumber} (${s.title})`).join(', ')}
                          </strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAdapterModal(true)}
                        className="text-xs font-bold text-amber-400 hover:text-amber-300 underline cursor-pointer whitespace-nowrap"
                      >
                        Adaptar agora
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Letra Completa do Hino Oficial Consagrado */}
              {(() => {
                const champFull = SambaDisputeService.ensureChampionFullLyrics(dispute, school);
                return (
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Mic2 className="w-3.5 h-3.5" />
                        <span>Letra Completa do Hino Oficial na Passarela</span>
                      </div>
                      {dispute.isJunctionChampion && (
                        <span className="text-[11px] font-semibold text-amber-300">
                          Junção Oficial de Finalistas
                        </span>
                      )}
                    </div>

                    {champFull.sections.length > 0 ? (
                      <div className="space-y-3.5">
                        {champFull.sections.map((sec, sIdx) => {
                          const isRefrain = sec.kind === 'refrao_principal' || sec.kind === 'refrao_meio';
                          return (
                            <div
                              key={`${sec.kind}-${sIdx}`}
                              className={`space-y-1 ${
                                isRefrain
                                  ? 'pl-3 border-l-2 border-amber-400/80 bg-amber-500/5 py-2 pr-3 rounded-r-lg'
                                  : 'pl-3 border-l border-slate-800'
                              }`}
                            >
                              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between gap-2">
                                <span className={isRefrain ? 'text-amber-300' : 'text-slate-400'}>
                                  {sec.label}
                                </span>
                                {sec.isBis && (
                                  <span className="text-[10px] font-bold text-amber-400">BIS</span>
                                )}
                              </div>
                              <div
                                className={`text-xs sm:text-sm leading-relaxed space-y-0.5 ${
                                  isRefrain ? 'font-bold text-amber-100' : 'text-slate-200'
                                }`}
                              >
                                {sec.lines.map((line, lIdx) => (
                                  <p key={lIdx}>{line}</p>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      dispute.championRefrain && (
                        <p className="text-sm sm:text-base font-semibold text-amber-100 italic leading-relaxed">
                          {dispute.championRefrain}
                        </p>
                      )
                    )}

                    {champFull.melodicDirection && (
                      <div className="pt-2.5 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                        <strong className="text-slate-200">Condução Melódica:</strong> {champFull.melodicDirection}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Active Parade Bonuses */}
              {dispute.championBonuses && (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Impacto Ativo nas Notas do Desfile Oficial
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono tabular-nums">
                    {(
                      [
                        { label: 'Samba-Enredo', val: dispute.championBonuses.sambaEnredo, posColor: 'text-amber-400' },
                        { label: 'Enredo', val: dispute.championBonuses.enredo ?? 0, posColor: 'text-teal-400' },
                        { label: 'Harmonia', val: dispute.championBonuses.harmonia, posColor: 'text-emerald-400' },
                        { label: 'Bateria', val: dispute.championBonuses.bateria, posColor: 'text-sky-400' },
                        { label: 'Evolução', val: dispute.championBonuses.evolucao, posColor: 'text-purple-400' }
                      ] as const
                    ).map((item) => (
                      <div key={item.label} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                        <div className="text-[11px] font-sans text-slate-400">{item.label}</div>
                        <div
                          className={`text-lg font-extrabold ${
                            item.val < 0 ? 'text-rose-400' : item.posColor
                          }`}
                        >
                          {item.val >= 0 ? `+${item.val.toFixed(1)}` : item.val.toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Post-Selection Revisions History */}
              {dispute.postSelectionRevisions && dispute.postSelectionRevisions.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-white pb-2 border-b border-slate-800">
                    <span className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-amber-400" />
                      Histórico de Adaptações Pós-Escolha ({dispute.postSelectionRevisions.length})
                    </span>
                    <span className="text-[11px] font-normal text-slate-400">
                      Sincronizado com Livro Abre-Alas
                    </span>
                  </div>
                  <div className="divide-y divide-slate-800/80 text-xs">
                    {dispute.postSelectionRevisions.map((rev) => (
                      <div key={rev.id} className="py-2.5 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-white">
                            {rev.month.toUpperCase()} · {rev.approachLabel}
                          </span>
                          <span className="font-mono tabular-nums text-[11px] text-emerald-400 font-bold">
                            Cobertura {rev.coverageBefore}% → {rev.coverageAfter}% · R$ {rev.financialCost.toLocaleString('pt-BR')}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{rev.reason}</p>
                        <div className="text-[10px] text-slate-500">
                          Trechos adaptados: {rev.changedSections.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Detailed Quesito-by-Quesito Comparison Table vs Division Rivals */}
              {crownedRivalRows.length > 0 && (
                <SambaRivalComparisonTable
                  rows={crownedRivalRows}
                  title="Tabela Comparativa Quesito a Quesito vs Rivais da Divisão"
                  subtitle="Comparação consolidada (Atributo Base + Samba-Enredo + Alusivo de Concentração)"
                  compact
                />
              )}

              {/* Separate Alusivo de Concentração Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                    <Mic2 className="w-4 h-4 text-sky-400" />
                    <span>Alusivo de Concentração (Separado do Samba-Enredo)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAlusivoModal(true)}
                    className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-[11px] font-bold transition cursor-pointer"
                  >
                    {currentAlusivo ? 'Editar Alusivo' : 'Compor Alusivo'}
                  </button>
                </div>

                {currentAlusivo ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <strong className="text-white">{currentAlusivo.title}</strong>
                      <span className="font-mono text-[11px] text-slate-400">
                        {currentAlusivo.composers} · {currentAlusivo.outcomeSummary}
                      </span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed pl-3 border-l border-sky-500/40">
                      {currentAlusivo.lyrics}
                    </pre>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Nenhum alusivo de concentração composto para {currentYear}. O alusivo é cantado no esquenta antes de soltar o cronômetro do samba-enredo e pode gerar bônus extras em Harmonia, Bateria e Evolução.
                  </p>
                )}
              </div>

              {/* Authored Samba Numeric Risk Breakdown */}
              {dispute.authoredXRayReport && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <BarChart3 className="w-4 h-4 text-emerald-400" />
                      <span>Decisões de Risco do Samba Autoral</span>
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-400">
                      Nota Obra <strong className="text-white">{dispute.authoredXRayReport.ratings.overall}</strong> · Aderência{' '}
                      <strong className="text-emerald-400">{dispute.authoredXRayReport.lyricAlignmentPercent}%</strong>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-800/70 text-xs">
                    {dispute.authoredXRayReport.rollResults.map((roll, idx) => (
                      <div key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div className="text-slate-300">
                          <span className="text-slate-500 font-mono">{roll.axisLabel}</span> ·{' '}
                          <strong className="text-white">{roll.choiceLabel}</strong>
                        </div>
                        <span
                          className={`font-mono text-[11px] font-bold shrink-0 ${
                            roll.outcome === 'acerto'
                              ? 'text-emerald-400'
                              : roll.outcome === 'falha'
                              ? 'text-rose-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {roll.outcome === 'acerto'
                            ? 'Aposta Encaixou'
                            : roll.outcome === 'falha'
                            ? 'Risco Cobrou Preço'
                            : 'Execução Segura'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Decisions Summary */}
              {dispute.decisionsMade.length > 0 && (
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Trajetória das Eliminatórias
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                    {dispute.decisionsMade.map((d, i) => (
                      <span key={`${d.stage}-${i}`}>
                        <strong className="text-amber-300">{i + 1}ª Noite:</strong> {d.decisionTitle}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ETAPA ATIVA (INSCRICOES / SEMIFINAL / FINAL) */
            <>
              {/* Quick Decision Selector */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3.5">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                    Passo 1 · Decisão da Noite na Quadra
                  </div>
                  <h4 className="text-base font-bold text-white mt-0.5">
                    {dispute.stage === 'inscricoes'
                      ? 'Como conduzir a noite do corte inicial?'
                      : dispute.stage === 'semifinal'
                      ? 'Qual será o foco da Semifinal na quadra?'
                      : 'Qual formato de consagração adotar na Grande Final?'}
                  </h4>
                </div>

                <div className={`grid grid-cols-1 ${stageDecisions.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3`}>
                  {stageDecisions.map((opt) => {
                    const isSelected = selectedDecisionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedDecisionId(opt.id)}
                        className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-400 text-white'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white leading-snug">{opt.title}</span>
                            {isSelected && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed">{opt.subtitle}</p>
                        </div>
                        <div className="text-[11px] font-semibold text-amber-300 pt-1 border-t border-slate-800/80">
                          {opt.impactSummary}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Samba Selection Grid */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                      Passo 2 ·{' '}
                      {dispute.stage === 'inscricoes'
                        ? `Escolha os 4 Semifinalistas (${selectedEntryIds.length}/4)`
                        : dispute.stage === 'semifinal'
                        ? `Escolha os 2 Finalistas (${selectedEntryIds.length}/2)`
                        : isJunctionSelected
                        ? 'Junção Selecionada: Os 2 Finalistas Serão Unidos'
                        : 'Escolha o Samba-Enredo Campeão'}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {dispute.stage === 'inscricoes' && (
                      <button
                        type="button"
                        onClick={handleRegenerateOriginalCrop}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                        title="Compor 6 novas obras originais a partir do tema, sinopse e roteiro atuais"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Nova Safra Original</span>
                      </button>
                    )}

                    {!isJunctionSelected && (
                      <button
                        type="button"
                        onClick={handleApplyRecommendation}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
                      >
                        Usar Indicação da Diretoria
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleConfirmStage}
                      disabled={!isJunctionSelected && selectedEntryIds.length !== targetSelectCount}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                        isJunctionSelected || selectedEntryIds.length === targetSelectCount
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <span>
                        {dispute.stage === 'inscricoes'
                          ? 'Confirmar Semifinalistas'
                          : dispute.stage === 'semifinal'
                          ? 'Definir Finalistas'
                          : isJunctionSelected
                          ? 'Consagrar Junção Oficial'
                          : 'Consagrar Hino Oficial'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeEntries.map((entry) => {
                    const isPicked = isJunctionSelected || selectedEntryIds.includes(entry.id);
                    return (
                      <SambaCandidateCard
                        key={entry.id}
                        school={school}
                        entry={entry}
                        isSelected={isPicked}
                        stage={dispute.stage as 'inscricoes' | 'semifinal' | 'final'}
                        isJunctionMode={isJunctionSelected}
                        onToggle={() => toggleEntrySelection(entry.id)}
                      />
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Eliminated Partnerships Summary */}
          {eliminatedEntries.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Parcerias Eliminadas nas Noites Anteriores ({eliminatedEntries.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {eliminatedEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950/60 border border-slate-800/70 text-slate-400"
                  >
                    <span className="truncate">
                      <strong className="text-slate-300">Samba {entry.number}</strong> · {entry.composers.split(',')[0]}
                    </span>
                    <span className="text-[11px] text-slate-500 shrink-0 ml-2">
                      {entry.eliminatedInStage === 'inscricoes'
                        ? 'Corte Inicial'
                        : entry.eliminatedInStage === 'semifinal'
                        ? 'Semifinal'
                        : 'Finalista'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT 1 COL: Gestão Mês a Mês, Mural da Quadra & Folia News */}
        <div className="space-y-4">
          {/* Acompanhamento Mês a Mês do Samba-Enredo */}
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Gestão Mês a Mês · {currentSeasonMonth.toUpperCase()}</span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-slate-400">
                {(dispute.monthlyLogs || []).length} ações
              </span>
            </div>

            {currentMonthLog ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Meta de {currentSeasonMonth.toUpperCase()} concluída</span>
                </div>
                <div className="text-xs font-semibold text-white">{currentMonthLog.title}</div>
                <p className="text-[11px] text-slate-300">{currentMonthLog.summary}</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Escolha 1 ação estratégica para este mês com impacto real em finanças, moral da quadra e notas oficiais:
                </p>
                {monthlyActions.map((act) => {
                  const isCost = act.financialDelta < 0;
                  const canAfford = !isCost || school.budget >= Math.abs(act.financialDelta);
                  return (
                    <div
                      key={act.id}
                      className="p-3 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-white leading-snug">{act.title}</div>
                        <span
                          className={`text-[11px] font-mono font-bold tabular-nums shrink-0 ${
                            isCost ? 'text-amber-300' : 'text-emerald-400'
                          }`}
                        >
                          {isCost
                            ? `-R$ ${Math.abs(act.financialDelta).toLocaleString('pt-BR')}`
                            : `+R$ ${act.financialDelta.toLocaleString('pt-BR')}`}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">{act.subtitle}</p>
                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-800/80">
                        <span className="text-[10px] font-semibold text-amber-300 leading-snug">
                          {act.impactSummary}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleExecuteMonthlyAction(act.id)}
                          disabled={!canAfford}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition shrink-0 ${
                            canAfford
                              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          Executar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {dispute.monthlyLogs && dispute.monthlyLogs.length > 0 && (
              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Histórico Mensal da Temporada
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {dispute.monthlyLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between gap-2 text-[11px] text-slate-300"
                    >
                      <span className="truncate">
                        <strong className="text-amber-300 uppercase">{log.month.slice(0, 3)}</strong> · {log.title}
                      </span>
                      <span
                        className={`font-mono tabular-nums shrink-0 ${
                          log.financialDelta >= 0 ? 'text-emerald-400' : 'text-slate-400'
                        }`}
                      >
                        {log.financialDelta >= 0
                          ? `+R$ ${(log.financialDelta / 1000).toFixed(0)}k`
                          : `-R$ ${(Math.abs(log.financialDelta) / 1000).toFixed(0)}k`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Latest Folia News Box */}
          {dispute.lastHeadline && (
            <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>Manchete · Folia News</span>
                </div>
                {onOpenNewsPortal && (
                  <button
                    type="button"
                    onClick={onOpenNewsPortal}
                    className="text-[11px] font-semibold text-amber-300 hover:text-amber-200 hover:underline cursor-pointer"
                  >
                    Abrir Jornal
                  </button>
                )}
              </div>
              <p className="text-sm font-bold text-white leading-snug">
                {dispute.lastHeadline}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                A cobertura completa das eliminatórias na quadra já foi publicada no portal Folia News com repercussão da diretoria e torcida.
              </p>
            </div>
          )}

          {/* Reações da Comunidade & Segmentos */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <MessageSquareQuote className="w-4 h-4 text-amber-400" />
                <span>Voz da Quadra &amp; Comunidade</span>
              </div>
              <span className="text-[11px] text-slate-500 tabular-nums">
                {dispute.reactions.length} relatos
              </span>
            </div>

            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {dispute.reactions.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-slate-950/75 border border-slate-800/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-amber-300 truncate">{item.author}</span>
                    <span className="text-slate-500 shrink-0">{item.segment}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
                  <div className="text-[10px] text-slate-500">{item.timestamp}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {showComposerModal && (
        <CustomSambaComposerModal
          school={school}
          allSchools={allSchools}
          currentYear={currentYear}
          currentSeasonMonth={currentSeasonMonth}
          existingDispute={dispute}
          initialDraft={manualStudioInitialDraft}
          onOpenAiSuggestions={() => {
            setShowComposerModal(false);
            setShowAiSambaModal(true);
          }}
          onComplete={handleAuthoredSambaComplete}
          onClose={() => {
            setShowComposerModal(false);
            setManualStudioInitialDraft(undefined);
          }}
        />
      )}

      {showAiSambaModal && (
        <AiSambaSuggestionsModal
          school={school}
          allSchools={allSchools}
          division={school.division}
          currentYear={currentYear}
          currentSeasonMonth={currentSeasonMonth}
          existingDispute={dispute}
          onComplete={handleAuthoredSambaComplete}
          onSendToManualStudio={(draft) => {
            setManualStudioInitialDraft(draft);
            setShowComposerModal(true);
          }}
          onClose={() => setShowAiSambaModal(false)}
        />
      )}

      {showAlusivoModal && (
        <AlusivoComposerModal
          school={school}
          allSchools={allSchools}
          currentYear={currentYear}
          onComplete={handleAlusivoComplete}
          onClose={() => setShowAlusivoModal(false)}
        />
      )}

      {showAdapterModal && dispute && dispute.stage === 'consagrado' && (
        <PostSelectionSambaAdapterModal
          school={school}
          dispute={dispute}
          currentMonth={currentSeasonMonth}
          onConfirmAdaptation={handlePostSelectionAdaptationComplete}
          onClose={() => setShowAdapterModal(false)}
        />
      )}
    </div>
  );
};

interface SambaCandidateCardProps {
  school: School;
  entry: SambaEntry;
  isSelected: boolean;
  stage: 'inscricoes' | 'semifinal' | 'final';
  isJunctionMode: boolean;
  onToggle: () => void;
}

const SambaCandidateCard: React.FC<SambaCandidateCardProps> = ({
  school,
  entry,
  isSelected,
  stage,
  isJunctionMode,
  onToggle
}) => {
  const [showFullLyrics, setShowFullLyrics] = useState(false);

  const hydratedLyrics = useMemo(
    () => SambaDisputeService.ensureEntryFullLyrics(entry, school),
    [entry, school]
  );

  return (
    <div
      onClick={isJunctionMode ? undefined : onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (!isJunctionMode && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`rounded-2xl border p-4 transition flex flex-col justify-between gap-3.5 ${
        isJunctionMode ? 'cursor-default' : 'cursor-pointer'
      } ${
        isSelected
          ? 'bg-amber-500/10 border-amber-400/80'
          : 'bg-slate-900/85 border-slate-800 hover:border-slate-700'
      }`}
    >
      <div className="space-y-3">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-extrabold text-amber-400 tabular-nums">
                SAMBA {String(entry.number).padStart(2, '0')}
              </span>
              <span className="text-slate-600">·</span>
              <span className="font-semibold text-slate-300">{entry.profileLabel}</span>
            </div>
            <div className="text-xs font-bold text-white mt-0.5 truncate" title={entry.title || entry.composers}>
              {entry.title ? `${entry.title}` : entry.composers}
            </div>
            {entry.title && (
              <div className="text-[11px] text-slate-400 truncate" title={entry.composers}>
                {entry.composers}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right tabular-nums leading-tight">
              <div className="text-sm font-extrabold text-white">{entry.overall}</div>
              <div className="text-[10px] text-amber-300 flex items-center justify-end gap-0.5">
                <Flame className="w-3 h-3" />
                {entry.quadraHeat}%
              </div>
            </div>

            <div
              className={`w-6 h-6 rounded-lg border flex items-center justify-center transition ${
                isSelected
                  ? 'bg-amber-400 border-amber-400 text-slate-950'
                  : 'bg-slate-950 border-slate-700 text-transparent'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Original Narrative Angle & Source References */}
        {(entry.narrativeAngle || entry.narrativeAudit) && (
          <div className="text-[11px] bg-slate-950/60 border border-slate-800/80 rounded-xl px-3 py-2 space-y-1">
            {entry.narrativeAngle && (
              <div className="text-slate-300 leading-snug">
                <strong className="text-amber-300">Recorte Original:</strong> {entry.narrativeAngle}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400 font-mono tabular-nums">
              {entry.referenceMap && entry.referenceMap.scriptSectorsUsed.length > 0 && (
                <span className="font-sans truncate max-w-[72%]" title={entry.referenceMap.scriptSectorsUsed.join(' · ')}>
                  Roteiro: {entry.referenceMap.scriptSectorsUsed.join(' · ')}
                </span>
              )}
              {entry.narrativeAudit && (
                <span
                  className={`font-bold shrink-0 ${
                    entry.narrativeAudit.overallCoverage >= 80
                      ? 'text-emerald-400'
                      : entry.narrativeAudit.overallCoverage >= 65
                      ? 'text-amber-300'
                      : 'text-rose-400'
                  }`}
                >
                  Fidelidade {entry.narrativeAudit.overallCoverage}%
                </span>
              )}
            </div>
          </div>
        )}

        {/* Refrão Principal Preview + Leitura do Enredo */}
        <div className="bg-slate-950/75 border border-slate-800/80 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Refrão de Cabeça
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowFullLyrics((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 transition cursor-pointer"
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>{showFullLyrics ? 'Ocultar Letra' : 'Ler Samba Completo'}</span>
              {showFullLyrics ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <p className="text-xs text-amber-100/95 italic leading-relaxed">
            {entry.refrain}
          </p>

          {hydratedLyrics.enredoConnectionNote && !showFullLyrics && (
            <p className="text-[11px] text-slate-400 leading-snug pt-1 border-t border-slate-800/70">
              {hydratedLyrics.enredoConnectionNote}
            </p>
          )}

          {/* Letra Completa Expansível (5 Seções) */}
          {showFullLyrics && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="pt-2.5 mt-2 border-t border-slate-800 space-y-3 max-h-80 overflow-y-auto pr-1 cursor-text"
            >
              {hydratedLyrics.sections.map((sec, sIdx) => {
                const isRefrain = sec.kind === 'refrao_principal' || sec.kind === 'refrao_meio';
                return (
                  <div
                    key={`${entry.id}-${sec.kind}-${sIdx}`}
                    className={`space-y-0.5 ${
                      isRefrain
                        ? 'pl-2.5 border-l-2 border-amber-400/80 bg-amber-500/5 py-1.5 pr-2 rounded-r-md'
                        : 'pl-2.5 border-l border-slate-800'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider flex items-center justify-between gap-2">
                      <span className={isRefrain ? 'text-amber-300' : 'text-slate-500'}>
                        {sec.label}
                      </span>
                      {sec.isBis && <span className="text-amber-400">BIS</span>}
                    </div>
                    <div
                      className={`text-[11px] leading-relaxed ${
                        isRefrain ? 'font-semibold text-amber-100' : 'text-slate-200'
                      }`}
                    >
                      {sec.lines.map((line, lIdx) => (
                        <p key={lIdx}>{line}</p>
                      ))}
                    </div>
                  </div>
                );
              })}

              {hydratedLyrics.melodicDirection && (
                <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-slate-300">Melodia &amp; Andamento:</strong>{' '}
                  {hydratedLyrics.melodicDirection}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4 Clean Metric Bars */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] tabular-nums">
          <MetricMiniBar label="Melodia" value={entry.melodia} colorClass="bg-amber-400" />
          <MetricMiniBar label="Letra & Enredo" value={entry.letraEnredo} colorClass="bg-sky-400" />
          <MetricMiniBar label="Pegada Quadra" value={entry.pegadaQuadra} colorClass="bg-rose-400" />
          <MetricMiniBar label="Canto Comunidade" value={entry.cantoComunidade} colorClass="bg-emerald-400" />
        </div>
      </div>

      {/* Footer: Community Quote + Action Status */}
      <div className="pt-2.5 border-t border-slate-800/80 space-y-1.5">
        <p className="text-[11px] text-slate-400 leading-snug">{entry.torcidaQuote}</p>
        <div className="text-[11px] font-semibold">
          {isJunctionMode ? (
            <span className="text-amber-300">Integrado na Junção Oficial</span>
          ) : isSelected ? (
            <span className="text-amber-300">
              {stage === 'final' ? 'Selecionado como Campeão' : 'Selecionado para Avançar'}
            </span>
          ) : (
            <span className="text-slate-500">
              {stage === 'final' ? 'Clique para escolher como Campeão' : 'Clique para selecionar'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const MetricMiniBar: React.FC<{ label: string; value: number; colorClass: string }> = ({
  label,
  value,
  colorClass
}) => (
  <div className="space-y-1">
    <div className="flex items-center justify-between text-slate-400">
      <span>{label}</span>
      <span className="font-bold text-slate-200">{value}</span>
    </div>
    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
      <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${value}%` }} />
    </div>
  </div>
);
