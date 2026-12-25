import React, { useMemo, useState } from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  SambaEnredoDisputeState,
  SambaLyricSection,
  SambaNarrativeAudit,
  SambaPostSelectionApproach,
  SambaPostSelectionRevision
} from '../types/sambaDispute';
import { OriginalSambaComposer } from '../services/originalSambaComposer';
import { ParadeScriptService } from '../services/paradeScriptService';
import { SambaDisputeService } from '../services/sambaDisputeService';
import {
  X,
  PenTool,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  BookOpen,
  Coins,
  Heart,
  Award,
  ArrowRight
} from 'lucide-react';

interface PostSelectionSambaAdapterModalProps {
  school: School;
  dispute: SambaEnredoDisputeState;
  currentMonth: SeasonMonthId;
  onConfirmAdaptation: (result: {
    updatedSchool: School;
    revision: SambaPostSelectionRevision;
    newAudit: SambaNarrativeAudit;
    headline: string;
    summaryBody: string;
  }) => void;
  onClose: () => void;
}

const APPROACH_OPTIONS: {
  id: SambaPostSelectionApproach;
  title: string;
  subtitle: string;
  baseCost: number;
  tradeoffNote: string;
}[] = [
  {
    id: 'cirurgico_carnavalesco',
    title: 'Ajuste Cirúrgico com Carnavalesco',
    subtitle: 'Corrige trechos pontuais para cobrir setores e termos da sinopse sem mexer no andamento.',
    baseCost: 14000,
    tradeoffNote: 'Menor custo · foco direto em Enredo & Samba-Enredo · preserva o canto da quadra'
  },
  {
    id: 'reescrita_compositores',
    title: 'Reescrita Poética em Estúdio',
    subtitle: 'Reúne os compositores e direção musical para reescrever estrofes e gravar nova guia.',
    baseCost: 28000,
    tradeoffNote: 'Maior ganho potencial em Samba-Enredo & Enredo · pede novos ensaios na quadra'
  },
  {
    id: 'lapidacao_comunidade',
    title: 'Oficina de Lapidação na Quadra',
    subtitle: 'Testa os novos versos diretamente no gogó da comunidade para unir fidelidade e canto forte.',
    baseCost: 18000,
    tradeoffNote: '+4% Moral da Quadra · +Harmonia & Evolução · reforça cobertura do enredo'
  }
];

const getDivisionCostMultiplier = (division: School['division']): number => {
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
};

export const PostSelectionSambaAdapterModal: React.FC<PostSelectionSambaAdapterModalProps> = ({
  school,
  dispute,
  currentMonth,
  onConfirmAdaptation,
  onClose
}) => {
  const enredo = school.currentEnredo;
  const paradeScript = useMemo(() => {
    try {
      return ParadeScriptService.getOrGenerateParadeScript(school);
    } catch {
      return null;
    }
  }, [school]);

  const initialSections = useMemo<SambaLyricSection[]>(() => {
    const ensured = SambaDisputeService.ensureChampionFullLyrics(dispute, school);
    const pure = ensured.sections.filter((s) => s.kind !== 'abertura');
    if (pure.length > 0) {
      return pure.map((s) => ({ ...s, lines: [...s.lines] }));
    }
    return [
      { label: 'Primeira Parte', kind: 'primeira_parte', lines: (ensured.fullLyrics || '').split('\n').filter(Boolean) },
      { label: 'Refrão do Meio (Bis)', kind: 'refrao_meio', isBis: true, lines: [] },
      { label: 'Segunda Parte', kind: 'segunda_parte', lines: [] },
      { label: 'Refrão Principal — Cabeça (Bis)', kind: 'refrao_principal', isBis: true, lines: [] }
    ];
  }, [dispute, school]);

  const [sectionTexts, setSectionTexts] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const sec of initialSections) {
      map[sec.kind] = sec.lines.join('\n');
    }
    return map;
  });

  const [approach, setApproach] = useState<SambaPostSelectionApproach>('cirurgico_carnavalesco');
  const [reason, setReason] = useState<string>(
    'Adequar versos para narrar integralmente os setores do roteiro e a sinopse oficial.'
  );
  const [helperNotice, setHelperNotice] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const editedSections = useMemo<SambaLyricSection[]>(() => {
    return initialSections.map((sec) => ({
      ...sec,
      lines: (sectionTexts[sec.kind] || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    }));
  }, [initialSections, sectionTexts]);

  const beforeAudit = useMemo(() => {
    if (!enredo) return null;
    return OriginalSambaComposer.auditLyricsAgainstEnredo(initialSections, enredo, paradeScript);
  }, [enredo, initialSections, paradeScript]);

  const liveAudit = useMemo(() => {
    if (!enredo) return null;
    return OriginalSambaComposer.auditLyricsAgainstEnredo(editedSections, enredo, paradeScript);
  }, [enredo, editedSections, paradeScript]);

  const changedSectionLabels = useMemo(() => {
    const changed: string[] = [];
    for (const sec of initialSections) {
      const orig = sec.lines.join('\n').trim();
      const curr = (sectionTexts[sec.kind] || '').trim();
      if (orig !== curr) changed.push(sec.label);
    }
    return changed;
  }, [initialSections, sectionTexts]);

  const mult = getDivisionCostMultiplier(school.division);
  const selectedApproachMeta = APPROACH_OPTIONS.find((a) => a.id === approach) || APPROACH_OPTIONS[0];
  const estimatedCost = Math.round(selectedApproachMeta.baseCost * mult);
  const hasEnoughBudget = school.budget >= estimatedCost;
  const coverageDelta =
    liveAudit && beforeAudit ? liveAudit.overallCoverage - beforeAudit.overallCoverage : 0;

  const handleSuggestSection = (
    targetKind: Exclude<SambaLyricSection['kind'], 'abertura'>,
    focusSectorNumber?: number,
    focusSynopsisTerm?: string
  ) => {
    if (!enredo) return;
    const suggestion = OriginalSambaComposer.generateTargetedSectionAdaptation({
      school,
      enredo,
      script: paradeScript,
      currentSections: editedSections,
      targetKind,
      focusSectorNumber,
      focusSynopsisTerm
    });
    setSectionTexts((prev) => ({
      ...prev,
      [targetKind]: suggestion.adaptedLines.join('\n')
    }));
    setHelperNotice(suggestion.explanation);
    setErrorMsg('');
  };

  const handleResetAll = () => {
    const map: Record<string, string> = {};
    for (const sec of initialSections) {
      map[sec.kind] = sec.lines.join('\n');
    }
    setSectionTexts(map);
    setHelperNotice('Letra restaurada para a versão atual consagrada.');
    setErrorMsg('');
  };

  const handleSubmit = () => {
    setErrorMsg('');
    const result = SambaDisputeService.adaptChampionSamba({
      school,
      dispute,
      editedSections,
      approach,
      reason,
      currentMonth
    });
    if ('error' in result) {
      setErrorMsg(result.error);
      return;
    }
    onConfirmAdaptation(result);
    onClose();
  };

  if (!enredo || !beforeAudit || !liveAudit) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Adaptação Pós-Escolha do Samba-Enredo"
    >
      <div className="w-full max-w-6xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <PenTool className="w-3.5 h-3.5" />
              <span>Oficina de Adaptação Pós-Escolha · {currentMonth.toUpperCase()}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white truncate">
              Adaptar Samba Oficial: {dispute.championTitleLabel}
            </h3>
            <p className="text-xs text-slate-400">
              Ajuste estrofes e refrões livremente para narrar com precisão o tema, a sinopse e os setores do roteiro. A mudança atualiza notas oficiais, histórico e Livro Abre-Alas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
            aria-label="Fechar oficina de adaptação"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Two-Column Workspace */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT 5 COLS: Enredo, Sinopse, Setores & Live Narrative Audit */}
          <div className="lg:col-span-5 space-y-4">
            {/* Live Audit Scoreboard */}
            <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white">Auditoria Narrativa em Tempo Real</span>
                <div className="font-mono tabular-nums text-xs">
                  <span className="text-slate-400">{beforeAudit.overallCoverage}%</span>
                  <span className="text-slate-600 mx-1.5">→</span>
                  <span
                    className={`font-extrabold ${
                      liveAudit.overallCoverage >= 82
                        ? 'text-emerald-400'
                        : liveAudit.overallCoverage >= 68
                        ? 'text-amber-300'
                        : 'text-rose-400'
                    }`}
                  >
                    {liveAudit.overallCoverage}%
                  </span>
                  {coverageDelta !== 0 && (
                    <span
                      className={`ml-1.5 font-bold ${
                        coverageDelta > 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      ({coverageDelta > 0 ? `+${coverageDelta}` : coverageDelta} pts)
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono tabular-nums text-center">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-sans text-slate-400">Tema</div>
                  <div className="text-sm font-extrabold text-white">{liveAudit.themeScore}%</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-sans text-slate-400">Sinopse</div>
                  <div className="text-sm font-extrabold text-amber-300">{liveAudit.synopsisScore}%</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-sans text-slate-400">Roteiro</div>
                  <div className="text-sm font-extrabold text-emerald-400">{liveAudit.scriptScore}%</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">{liveAudit.verdictNote}</p>
            </div>

            {/* Official Theme & Synopsis Reference */}
            <div className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Ponto de Partida: Enredo &amp; Sinopse</span>
              </div>
              <div className="text-sm font-bold text-white leading-snug">{enredo.title}</div>
              <p className="text-xs text-slate-300 leading-relaxed max-h-36 overflow-y-auto pr-1">
                {enredo.synopsis}
              </p>

              {liveAudit.missingSynopsisTerms.length > 0 && (
                <div className="pt-2 border-t border-slate-800 space-y-1.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    Termos da Sinopse ainda ausentes na letra (clique para adaptar na 1ª ou 2ª parte):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {liveAudit.missingSynopsisTerms.slice(0, 6).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleSuggestSection('primeira_parte', undefined, term)}
                        className="px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-amber-200 transition cursor-pointer"
                        title={`Inserir adaptação contemplando "${term}" na 1ª Parte`}
                      >
                        + {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Script Sectors Checklist */}
            <div className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
                <span>Setores do Roteiro do Desfile</span>
                <span className="font-mono tabular-nums text-slate-400">
                  {liveAudit.coveredSectors.length}/
                  {liveAudit.coveredSectors.length + liveAudit.missingSectors.length} cobertos
                </span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {liveAudit.coveredSectors.map((sec) => (
                  <div
                    key={`cov-${sec.sectorNumber}`}
                    className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/25 flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">
                          Setor {sec.sectorNumber}: {sec.title}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Narrado via: {sec.matchedTerms.join(', ')}
                      </div>
                    </div>
                  </div>
                ))}

                {liveAudit.missingSectors.map((sec) => {
                  const targetPart = sec.sectorNumber <= 2 ? 'primeira_parte' : 'segunda_parte';
                  return (
                    <div
                      key={`miss-${sec.sectorNumber}`}
                      className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/30 space-y-1.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-amber-300 flex items-center gap-1.5 min-w-0">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">
                            Setor {sec.sectorNumber}: {sec.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSuggestSection(targetPart, sec.sectorNumber)}
                          className="px-2 py-1 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[10px] transition cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Adaptar na {targetPart === 'primeira_parte' ? '1ª Parte' : '2ª Parte'}
                        </button>
                      </div>
                      {sec.summary && (
                        <p className="text-[11px] text-slate-400 leading-snug">{sec.summary}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Section-by-Section Lyric Editor + Adaptation Approach */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-white">
                Letra do Samba-Enredo (Alusivo permanece separado)
              </div>
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restaurar Versão Atual</span>
              </button>
            </div>

            {helperNotice && (
              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{helperNotice}</span>
              </div>
            )}

            <div className="space-y-3">
              {initialSections.map((sec) => {
                if (sec.kind === 'abertura') return null;
                const isRefrain = sec.kind === 'refrao_principal' || sec.kind === 'refrao_meio';
                const isChanged =
                  sec.lines.join('\n').trim() !== (sectionTexts[sec.kind] || '').trim();

                return (
                  <div
                    key={sec.kind}
                    className={`p-3.5 rounded-xl border space-y-2 ${
                      isRefrain
                        ? 'bg-slate-950/95 border-amber-500/30'
                        : 'bg-slate-950/80 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isRefrain ? 'text-amber-300' : 'text-slate-300'
                          }`}
                        >
                          {sec.label}
                        </span>
                        {isChanged && (
                          <span className="text-[10px] font-semibold text-emerald-400">
                            · Editado
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSuggestSection(sec.kind as Exclude<SambaLyricSection['kind'], 'abertura'>)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-amber-300 transition cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Sugerir Versos pelo Enredo</span>
                      </button>
                    </div>

                    <textarea
                      value={sectionTexts[sec.kind] || ''}
                      onChange={(e) => {
                        setSectionTexts((prev) => ({
                          ...prev,
                          [sec.kind]: e.target.value
                        }));
                        setErrorMsg('');
                      }}
                      rows={isRefrain ? 4 : 6}
                      className="w-full rounded-lg bg-slate-900/90 border border-slate-800 focus:border-amber-400/70 focus:outline-none px-3 py-2 text-xs sm:text-sm text-slate-100 leading-relaxed resize-y"
                      placeholder={`Escreva os versos de ${sec.label} narrando o enredo...`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Adaptation Approach Selection */}
            <div className="space-y-2.5 pt-2 border-t border-slate-800">
              <div className="text-xs font-bold text-white">
                Método de Adaptação (Impacto em Finanças, Moral e Notas)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {APPROACH_OPTIONS.map((opt) => {
                  const optCost = Math.round(opt.baseCost * mult);
                  const active = approach === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setApproach(opt.id)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                        active
                          ? 'bg-amber-500/15 border-amber-400 text-white'
                          : 'bg-slate-950/75 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-white leading-snug">{opt.title}</div>
                        <p className="text-[11px] text-slate-400 leading-snug">{opt.subtitle}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-800/80 space-y-1">
                        <div className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                          Custo: R$ {optCost.toLocaleString('pt-BR')}
                        </div>
                        <div className="text-[10px] text-slate-400 leading-snug">
                          {opt.tradeoffNote}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Reason Input */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-400 block">
                Registro para a Direção de Carnaval &amp; Folia News
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={140}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400/70 focus:outline-none px-3 py-2 text-xs text-slate-100"
                placeholder="Ex: Reforçar a menção ao Setor 3 e ao clímax da sinopse na 2ª parte"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs text-rose-300 font-semibold">
                {errorMsg}
              </div>
            )}
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 py-4 border-t border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs tabular-nums">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              Custo:{' '}
              <strong className={hasEnoughBudget ? 'text-white' : 'text-rose-400'}>
                R$ {estimatedCost.toLocaleString('pt-BR')}
              </strong>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              Fidelidade:{' '}
              <strong className="text-emerald-400">
                {beforeAudit.overallCoverage}% → {liveAudit.overallCoverage}%
              </strong>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              Seções editadas: <strong className="text-white">{changedSectionLabels.length}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2.5 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!hasEnoughBudget || changedSectionLabels.length === 0}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                hasEnoughBudget && changedSectionLabels.length > 0
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>Confirmar Adaptação Pós-Escolha</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
