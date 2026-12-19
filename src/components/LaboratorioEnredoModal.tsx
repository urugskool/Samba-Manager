import React, { useMemo, useState } from 'react';
import {
  Enredo,
  EnredoLabDirection,
  QuesitoId,
  School
} from '../types/carnaval';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Feather,
  FlaskConical,
  Hammer,
  Music,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingDown,
  TrendingUp,
  X
} from 'lucide-react';
import {
  buildApprovedLabEnredo,
  buildLabExecutiveReport,
  DEFAULT_LAB_DIRECTION,
  evaluateAuthorialSynopsis,
  getLabDirectionOptions,
  LAB_MUSICAL_OPTIONS,
  LAB_NARRATIVE_OPTIONS,
  LAB_PLASTIC_OPTIONS,
  LAB_STRUCTURAL_OPTIONS,
  LabAuthorDraft,
  LabExecutiveReport,
  LabStyleOption
} from '../services/laboratorioEnredoService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

interface LaboratorioEnredoModalProps {
  school: School;
  allSchools?: School[];
  onClose: () => void;
  onApplyEnredo: (enredo: Enredo, report?: LabExecutiveReport) => void;
}

type LabStep = 'autoria' | 'estilo' | 'relatorio';

const QUESITO_SHORT_LABELS: Record<QuesitoId, string> = {
  enredo: 'Enredo',
  alegorias: 'Alegorias',
  fantasias: 'Fantasias',
  sambaEnredo: 'Samba',
  harmonia: 'Harmonia',
  bateria: 'Bateria',
  evolucao: 'Evolução',
  comissaoDeFrente: 'Comissão',
  mestreSalaPortaBandeira: '1º Casal'
};

const formatSigned = (val: number, decimals = 1): string => {
  if (Math.abs(val) < 0.001) return '0.0';
  return `${val > 0 ? '+' : ''}${val.toFixed(decimals)}`;
};

const formatCurrencyBRL = (value: number): string =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

const DIVISION_LABELS: Record<School['division'], string> = {
  especial: 'Grupo Especial',
  ouro: 'Série Ouro',
  prata: 'Série Prata',
  bronze: 'Série Bronze',
  avaliacao: 'Grupo de Avaliação'
};

export const LaboratorioEnredoModal: React.FC<LaboratorioEnredoModalProps> = ({
  school,
  allSchools = [],
  onClose,
  onApplyEnredo
}) => {
  const existingLab = school.currentEnredo?.labDirection;

  const [step, setStep] = useState<LabStep>('autoria');
  const [draft, setDraft] = useState<LabAuthorDraft>({
    themeIdea: existingLab?.customThemeIdea || '',
    title: existingLab ? school.currentEnredo?.title || '' : '',
    synopsis: existingLab ? school.currentEnredo?.synopsis || '' : ''
  });
  const [direction, setDirection] = useState<EnredoLabDirection>(
    existingLab
      ? {
          plasticLanguage: existingLab.plasticLanguage,
          narrativeAxis: existingLab.narrativeAxis,
          structuralAmbition: existingLab.structuralAmbition,
          musicalDirection: existingLab.musicalDirection,
          customThemeIdea: existingLab.customThemeIdea
        }
      : { ...DEFAULT_LAB_DIRECTION }
  );
  const [report, setReport] = useState<LabExecutiveReport | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const liveMetrics = useMemo(() => evaluateAuthorialSynopsis(draft), [draft]);

  const isDraftReady =
    draft.themeIdea.trim().length >= 5 &&
    draft.title.trim().length >= 4 &&
    liveMetrics.wordCount >= 18;

  // Resumo numérico ao vivo apenas das escolhas de estilo (sem classificar o tema antecipadamente)
  const styleNetPreview = useMemo(() => {
    const { plastic, narrative, structural, musical } = getLabDirectionOptions(direction);
    const merged: Partial<Record<QuesitoId, number>> = {};
    const keys: QuesitoId[] = [
      'enredo',
      'alegorias',
      'fantasias',
      'sambaEnredo',
      'harmonia',
      'bateria',
      'evolucao',
      'comissaoDeFrente',
      'mestreSalaPortaBandeira'
    ];
    for (const k of keys) {
      const sum =
        (plastic.scoreModifiers[k] || 0) +
        (narrative.scoreModifiers[k] || 0) +
        (structural.scoreModifiers[k] || 0) +
        (musical.scoreModifiers[k] || 0);
      if (Math.abs(sum) >= 0.05) {
        merged[k] = Math.round(sum * 10) / 10;
      }
    }
    const costPct = Math.round(
      (plastic.costMultiplierDelta +
        narrative.costMultiplierDelta +
        structural.costMultiplierDelta +
        musical.costMultiplierDelta) *
        100
    );
    return { merged, costPct };
  }, [direction]);

  const handleGoToStyle = () => {
    if (draft.themeIdea.trim().length < 5) {
      setValidationError('Defina o tema ou ideia central do seu enredo antes de avançar.');
      return;
    }
    if (draft.title.trim().length < 4) {
      setValidationError('Escreva o título do enredo antes de definir o estilo de desfile.');
      return;
    }
    if (liveMetrics.wordCount < 18) {
      setValidationError('Escreva uma sinopse com pelo menos 18 palavras para que o jogo consiga classificar e projetar o desfile com precisão.');
      return;
    }
    setValidationError(null);
    setStep('estilo');
  };

  const handleClassifyAndBuildReport = () => {
    if (!isDraftReady) {
      setValidationError('Complete o tema, o título e a sinopse (mínimo de 18 palavras) antes de gerar a classificação final.');
      setStep('autoria');
      return;
    }
    setValidationError(null);
    const builtReport = buildLabExecutiveReport(school, draft, direction, allSchools);
    setReport(builtReport);
    setStep('relatorio');
  };

  const handleApproveAndApply = () => {
    const activeReport = report || buildLabExecutiveReport(school, draft, direction, allSchools);
    const enredo = buildApprovedLabEnredo(school, draft, direction, activeReport);
    onApplyEnredo(enredo, activeReport);
    onClose();
  };

  const handleResetBlank = () => {
    setDraft({ themeIdea: '', title: '', synopsis: '' });
    setDirection({ ...DEFAULT_LAB_DIRECTION });
    setReport(null);
    setValidationError(null);
    setStep('autoria');
  };

  const renderStyleCard = <T extends string>(
    option: LabStyleOption<T>,
    selected: boolean,
    onSelect: () => void
  ) => {
    const modEntries = Object.entries(option.scoreModifiers) as [QuesitoId, number][];
    const costPct = Math.round(option.costMultiplierDelta * 100);

    return (
      <button
        key={option.id}
        type="button"
        onClick={onSelect}
        className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2.5 ${
          selected
            ? 'bg-amber-500/12 border-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,0.3)]'
            : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <span className={`text-sm font-bold leading-snug ${selected ? 'text-amber-300' : 'text-white'}`}>
              {option.label}
            </span>
            {costPct !== 0 && (
              <span
                className={`text-[11px] font-bold tabular-nums shrink-0 ${
                  costPct > 0 ? 'text-rose-300' : 'text-emerald-300'
                }`}
              >
                {costPct > 0 ? `+${costPct}%` : `${costPct}%`} custo
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{option.tagline}</p>
        </div>

        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold tabular-nums">
          {modEntries.map(([qId, delta]) => (
            <span
              key={qId}
              className={delta > 0 ? 'text-emerald-400' : 'text-rose-400'}
            >
              {QUESITO_SHORT_LABELS[qId]} {formatSigned(delta)}
            </span>
          ))}
        </div>
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4">
      <div className="w-full max-w-5xl max-h-[93vh] bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5 text-amber-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-white tracking-tight truncate">
                Laboratório Autoral de Enredos — {cleanSchoolName(school)}
              </h2>
              <p className="text-xs text-slate-400 truncate">
                Criação livre sob seu controle · Classificação automática apenas após concluir tema, título e sinopse
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(draft.themeIdea || draft.title || draft.synopsis) && (
              <button
                type="button"
                onClick={handleResetBlank}
                title="Limpar e começar em branco"
                className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Limpar</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Fechar Laboratório"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="px-5 py-2.5 bg-slate-900/95 border-b border-slate-800 flex items-center gap-2 sm:gap-4 text-xs">
          <button
            type="button"
            onClick={() => setStep('autoria')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold transition-colors ${
              step === 'autoria'
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center text-[11px] tabular-nums">
              1
            </span>
            <span>Tema & Sinopse</span>
          </button>

          <ChevronSeparator />

          <button
            type="button"
            onClick={() => {
              if (isDraftReady) setStep('estilo');
              else handleGoToStyle();
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold transition-colors ${
              step === 'estilo'
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                : isDraftReady
                ? 'text-slate-300 hover:text-white'
                : 'text-slate-600 cursor-not-allowed'
            }`}
          >
            <span className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center text-[11px] tabular-nums">
              2
            </span>
            <span>Estilo & Impacto</span>
          </button>

          <ChevronSeparator />

          <button
            type="button"
            onClick={() => {
              if (isDraftReady) handleClassifyAndBuildReport();
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold transition-colors ${
              step === 'relatorio'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                : isDraftReady
                ? 'text-slate-300 hover:text-white'
                : 'text-slate-600 cursor-not-allowed'
            }`}
          >
            <span className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center text-[11px] tabular-nums">
              3
            </span>
            <span>Classificação & Rivais</span>
          </button>
        </div>

        {/* Validation Alert */}
        {validationError && (
          <div className="mx-5 mt-4 px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-200 text-xs font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Main Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* STEP 1: CRIAÇÃO 100% LIVRE (SEM PRÉ-PROGRAMAÇÃO) */}
          {step === 'autoria' && (
            <div className="space-y-5 max-w-4xl mx-auto">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Feather className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-white">Tela limpa, controle total:</strong> escreva livremente o tema, o título e a sinopse sem categorias pré-fixadas. O jogo só classifica o enredo (Histórico, Religioso, Crítica Social, etc.) na etapa final.
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Status da Classificação
                  </span>
                  <span className="text-xs font-bold text-amber-300">
                    Aguardando conclusão da obra
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Tema / Ideia Central *
                  </label>
                  <input
                    type="text"
                    value={draft.themeIdea}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, themeIdea: e.target.value }));
                      if (report) setReport(null);
                    }}
                    placeholder="Ex: A fé popular nas grandes procissões do Brasil..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Título Oficial do Enredo *
                  </label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, title: e.target.value }));
                      if (report) setReport(null);
                    }}
                    placeholder="Escreva o título que vai para a avenida..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm font-semibold text-white placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Sinopse do Enredo *
                  </label>
                  <div className="flex items-center gap-4 text-[11px] tabular-nums text-slate-400">
                    <span>
                      <strong className={liveMetrics.wordCount >= 18 ? 'text-emerald-400' : 'text-amber-300'}>
                        {liveMetrics.wordCount}
                      </strong>{' '}
                      palavras
                    </span>
                    <span>
                      <strong className="text-slate-200">{liveMetrics.paragraphCount}</strong> parágrafo(s)
                    </span>
                    <span>
                      Solidez:{' '}
                      <strong className="text-white">{liveMetrics.overallCraftScore}/100</strong>
                    </span>
                  </div>
                </div>

                <textarea
                  rows={10}
                  value={draft.synopsis}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, synopsis: e.target.value }));
                    if (report) setReport(null);
                  }}
                  placeholder="Desenvolva livremente o fio condutor do desfile: abertura, personagens ou símbolos centrais, desenvolvimento dos setores e grande clímax na Apoteose..."
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm text-slate-100 leading-relaxed placeholder:text-slate-600 resize-y"
                />

                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="px-3 py-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-400">Coerência Tema ↔ Sinopse</span>
                    <span className="font-bold text-white tabular-nums">{liveMetrics.coherenceScore}%</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-400">Profundidade Narrativa</span>
                    <span className="font-bold text-white tabular-nums">{liveMetrics.depthScore}%</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-400">Avaliação Técnica</span>
                    <span className="font-bold text-amber-300">{liveMetrics.verdictLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: DECISÕES RÁPIDAS DE ESTILO E IMPACTO REAL */}
          {step === 'estilo' && (
            <div className="space-y-6">
              <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Obra em Direção Criativa
                  </span>
                  <h3 className="text-sm font-black text-white mt-0.5">"{draft.title.trim()}"</h3>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums">
                  {Object.entries(styleNetPreview.merged).map(([qId, val]) => (
                    <span
                      key={qId}
                      className={`font-bold ${(val || 0) > 0 ? 'text-emerald-400' : 'text-rose-400'}`}
                    >
                      {QUESITO_SHORT_LABELS[qId as QuesitoId]} {formatSigned(val || 0)}
                    </span>
                  ))}
                  <span
                    className={`font-bold pl-2 border-l border-slate-700 ${
                      styleNetPreview.costPct > 0
                        ? 'text-rose-300'
                        : styleNetPreview.costPct < 0
                        ? 'text-emerald-300'
                        : 'text-slate-300'
                    }`}
                  >
                    Barracão {styleNetPreview.costPct > 0 ? `+${styleNetPreview.costPct}%` : `${styleNetPreview.costPct}%`}
                  </span>
                </div>
              </div>

              {/* 1. Linguagem Plástica */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">
                    1. Linguagem Plástica do Barracão
                  </h4>
                  <span className="text-xs text-slate-400">· define estética das alegorias, fantasias e roteiro</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {LAB_PLASTIC_OPTIONS.map((opt) =>
                    renderStyleCard(opt, direction.plasticLanguage === opt.id, () => {
                      setDirection((prev) => ({ ...prev, plasticLanguage: opt.id }));
                      setReport(null);
                    })
                  )}
                </div>
              </section>

              {/* 2. Eixo Narrativo */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">
                    2. Eixo de Condução Narrativa
                  </h4>
                  <span className="text-xs text-slate-400">· como a escola defende a história diante do júri</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {LAB_NARRATIVE_OPTIONS.map((opt) =>
                    renderStyleCard(opt, direction.narrativeAxis === opt.id, () => {
                      setDirection((prev) => ({ ...prev, narrativeAxis: opt.id }));
                      setReport(null);
                    })
                  )}
                </div>
              </section>

              {/* 3. Ambição Estrutural */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">
                    3. Ambição Estrutural & Orçamento
                  </h4>
                  <span className="text-xs text-slate-400">· equilíbrio entre grandiosidade visual, tempo de pista e caixa</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {LAB_STRUCTURAL_OPTIONS.map((opt) =>
                    renderStyleCard(opt, direction.structuralAmbition === opt.id, () => {
                      setDirection((prev) => ({ ...prev, structuralAmbition: opt.id }));
                      setReport(null);
                    })
                  )}
                </div>
              </section>

              {/* 4. Direção Musical */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">
                    4. Direção Musical para a Disputa de Samba
                  </h4>
                  <span className="text-xs text-slate-400">· orienta compositores, bateria e canto da quadra</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {LAB_MUSICAL_OPTIONS.map((opt) =>
                    renderStyleCard(opt, direction.musicalDirection === opt.id, () => {
                      setDirection((prev) => ({ ...prev, musicalDirection: opt.id }));
                      setReport(null);
                    })
                  )}
                </div>
              </section>
            </div>
          )}

          {/* STEP 3: CLASSIFICAÇÃO FINAL & RELATÓRIO ENXUTO (NOTAS & RIVAIS) */}
          {step === 'relatorio' && report && (
            <div className="space-y-5">
              {/* Veredito da Classificação Automática Pós-Criação */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-7 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Classificação Final da Obra
                    </span>
                    <span className="text-[11px] font-bold tabular-nums text-emerald-400">
                      {report.classification.confidence}% de precisão
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight">
                      {report.classification.primaryCategory}
                    </h3>
                    {report.classification.secondaryCategory && (
                      <span className="text-sm font-bold text-slate-300">
                        · vertente secundária: {report.classification.secondaryCategory}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {report.classification.classificationSummary}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-2 lg:border-l lg:border-slate-800 lg:pl-4 text-xs">
                  <div className="flex items-start gap-2">
                    {report.originalityStatus.isUniqueInDivision ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <span className={report.originalityStatus.isUniqueInDivision ? 'text-emerald-300' : 'text-amber-200'}>
                      {report.originalityStatus.summary}
                    </span>
                  </div>

                  {report.sponsorshipAlert && (
                    <div className="flex items-start gap-2 text-emerald-300">
                      <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{report.sponsorshipAlert}</span>
                    </div>
                  )}

                  <div className="text-[11px] text-slate-400 pt-1">
                    Sinais detectados no texto:{' '}
                    <span className="text-slate-200 font-medium">
                      {report.classification.detectedSignals.join(' · ')}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 KPIs Executivos */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Projeção Total (270 pts)
                  </span>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-black text-white">
                      {report.projectedTotalScore.toFixed(1)}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        report.totalScoreDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(report.totalScoreDelta)} pts
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Base atual: {report.currentTotalScore.toFixed(1)}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Posição na Divisão
                  </span>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-black text-amber-400">
                      #{report.playerMetrics.rankInDivision}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      de {report.playerMetrics.totalDivisionSchools} escolas
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Índice {report.playerMetrics.overallIndex.toFixed(1)} vs média {report.divisionAverage.overallIndex.toFixed(1)}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Custo no Barracão
                  </span>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-black text-white">
                      {formatCurrencyBRL(report.estimatedCost)}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      report.budgetCoveragePct >= 100 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    Fator {report.costMultiplier.toFixed(2)}x · Caixa cobre {Math.min(report.budgetCoveragePct, 999)}%
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Sinopse & Equipe
                  </span>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-black text-white">
                      {report.synopsisMetrics.overallCraftScore}
                      <span className="text-xs font-bold text-slate-400">/100</span>
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      +{report.qualityBoost} boost
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Sintonia Carnavalesco: {report.carnavalescoSynergy}%
                  </span>
                </div>
              </div>

              {/* Duas Tabelas Enxutas Lado a Lado: Notas por Quesito + Comparativo com Rivais */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Tabela 1: Impacto Real por Quesito */}
                <div className="lg:col-span-6 rounded-xl bg-slate-950/75 border border-slate-800 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-amber-400" />
                      <h4 className="text-xs font-black uppercase tracking-wider text-white">
                        Impacto Projetado por Quesito
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-400">Escala oficial 9,0–10,0</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-800/80 text-slate-400 text-[11px] uppercase">
                          <th className="text-left py-2 px-3 font-bold">Quesito</th>
                          <th className="text-right py-2 px-2 font-bold">Base</th>
                          <th className="text-right py-2 px-2 font-bold">Delta Lab</th>
                          <th className="text-right py-2 px-3 font-bold">Nota Proj.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 tabular-nums">
                        {report.quesitoProjections.map((row) => (
                          <tr key={row.quesitoId} className="hover:bg-slate-900/50">
                            <td className="py-2 px-3 font-semibold text-slate-200">{row.label}</td>
                            <td className="py-2 px-2 text-right text-slate-400">
                              {row.currentNote.toFixed(1)}
                            </td>
                            <td
                              className={`py-2 px-2 text-right font-bold ${
                                row.labDelta > 0
                                  ? 'text-emerald-400'
                                  : row.labDelta < 0
                                  ? 'text-rose-400'
                                  : 'text-slate-500'
                              }`}
                            >
                              {row.labDelta === 0 ? '—' : formatSigned(row.labDelta)}
                            </td>
                            <td className="py-2 px-3 text-right font-black text-white">
                              {row.projectedNote.toFixed(1)}
                              {row.noteDelta !== 0 && (
                                <span
                                  className={`ml-1 text-[10px] font-bold ${
                                    row.noteDelta > 0 ? 'text-emerald-400' : 'text-rose-400'
                                  }`}
                                >
                                  ({formatSigned(row.noteDelta)})
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Tabela 2: Comparativo Direto com Rivais da Divisão */}
                <div className="lg:col-span-6 rounded-xl bg-slate-950/75 border border-slate-800 overflow-hidden flex flex-col">
                  <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <h4 className="text-xs font-black uppercase tracking-wider text-white">
                        Comparativo — {DIVISION_LABELS[school.division]}
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-400">Sua escola vs rivais</span>
                  </div>

                  <div className="overflow-x-auto flex-1">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-800/80 text-slate-400 text-[11px] uppercase">
                          <th className="text-left py-2 px-3 font-bold">Escola</th>
                          <th className="text-right py-2 px-2 font-bold">Enr.</th>
                          <th className="text-right py-2 px-2 font-bold">Plást.</th>
                          <th className="text-right py-2 px-2 font-bold">Chão</th>
                          <th className="text-right py-2 px-3 font-bold">Dif.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 tabular-nums">
                        {report.rivalComparison.map((row) => (
                          <tr
                            key={row.schoolId}
                            className={row.isPlayer ? 'bg-amber-500/10' : 'hover:bg-slate-900/50'}
                          >
                            <td className="py-2 px-3">
                              <div className="font-bold text-white flex items-center gap-1.5">
                                <span className="truncate max-w-[140px]">{row.schoolName}</span>
                                {row.isPlayer && (
                                  <span className="text-[10px] font-black uppercase text-amber-400">
                                    Você
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-slate-400 truncate max-w-[180px]">
                                {row.announcedThemeType ? (
                                  <span className={row.sameThemeClash ? 'text-amber-300 font-semibold' : ''}>
                                    {row.announcedThemeType}
                                    {row.sameThemeClash ? ' · choque' : ''}
                                  </span>
                                ) : (
                                  'Enredo em sigilo'
                                )}
                              </div>
                            </td>
                            <td className="py-2 px-2 text-right text-slate-200 font-semibold">
                              {row.enredoIndex.toFixed(1)}
                            </td>
                            <td className="py-2 px-2 text-right text-slate-200 font-semibold">
                              {row.plasticaIndex.toFixed(1)}
                            </td>
                            <td className="py-2 px-2 text-right text-slate-200 font-semibold">
                              {row.chaoIndex.toFixed(1)}
                            </td>
                            <td className="py-2 px-3 text-right font-black">
                              {row.isPlayer ? (
                                <span className="text-amber-300">{row.overallIndex.toFixed(1)}</span>
                              ) : (
                                <span
                                  className={`inline-flex items-center gap-0.5 ${
                                    row.deltaVsPlayer >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                  }`}
                                >
                                  {row.deltaVsPlayer >= 0 ? (
                                    <TrendingUp className="w-3 h-3" />
                                  ) : (
                                    <TrendingDown className="w-3 h-3" />
                                  )}
                                  {formatSigned(row.deltaVsPlayer)}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}

                        {/* Linha da Média da Divisão */}
                        <tr className="bg-slate-900/80 border-t border-slate-700/80">
                          <td className="py-2 px-3 font-bold text-slate-300">Média da Divisão</td>
                          <td className="py-2 px-2 text-right text-slate-300 font-semibold">
                            {report.divisionAverage.enredoIndex.toFixed(1)}
                          </td>
                          <td className="py-2 px-2 text-right text-slate-300 font-semibold">
                            {report.divisionAverage.plasticaIndex.toFixed(1)}
                          </td>
                          <td className="py-2 px-2 text-right text-slate-300 font-semibold">
                            {report.divisionAverage.chaoIndex.toFixed(1)}
                          </td>
                          <td
                            className={`py-2 px-3 text-right font-black ${
                              report.playerMetrics.overallIndex >= report.divisionAverage.overallIndex
                                ? 'text-emerald-400'
                                : 'text-rose-400'
                            }`}
                          >
                            {formatSigned(
                              report.playerMetrics.overallIndex - report.divisionAverage.overallIndex
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Conexões com a Temporada */}
                  <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/90 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="flex items-start gap-1.5 text-slate-300">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Roteiro Oficial:</strong> regenerado no estilo escolhido
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-300">
                      <Music className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Samba-Enredo:</strong> quadra alinhada à direção musical
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-300">
                      <Hammer className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Barracão & Notas:</strong> impacto ativo na apuração
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-slate-950/95 border-t border-slate-800 flex items-center justify-between gap-3">
          <div>
            {step === 'autoria' ? (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition-colors"
              >
                Cancelar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(step === 'relatorio' ? 'estilo' : 'autoria')}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {step === 'relatorio' ? 'Ajustar Estilo' : 'Voltar ao Texto'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {step === 'autoria' && (
              <button
                type="button"
                onClick={handleGoToStyle}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <span>Definir Estilo de Desfile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step === 'estilo' && (
              <button
                type="button"
                onClick={handleClassifyAndBuildReport}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Classificar Obra e Gerar Relatório</span>
              </button>
            )}

            {step === 'relatorio' && (
              <button
                type="button"
                onClick={handleApproveAndApply}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-colors shadow-lg shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Homologar Enredo no Barracão</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChevronSeparator: React.FC = () => (
  <span className="text-slate-600 select-none font-bold">/</span>
);
