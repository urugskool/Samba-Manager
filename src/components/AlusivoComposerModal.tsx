import React, { useMemo, useState } from 'react';
import {
  X,
  Mic2,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { School, SchoolAlusivoRecord } from '../types/carnaval';
import {
  ALUSIVO_STANCES,
  CustomAlusivoDraft,
  CustomSambaService
} from '../services/customSambaService';
import { SambaRivalComparisonTable } from './SambaRivalComparisonTable';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface AlusivoComposerModalProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  onComplete: (
    updatedSchool: School,
    record: SchoolAlusivoRecord,
    newsPayload: { headline: string; newsBody: string }
  ) => void;
  onClose: () => void;
}

export const AlusivoComposerModal: React.FC<AlusivoComposerModalProps> = ({
  school,
  allSchools = [],
  currentYear,
  onComplete,
  onClose
}) => {
  const existingSeasonAlusivo =
    school.currentAlusivo && school.currentAlusivo.seasonYear === currentYear
      ? school.currentAlusivo
      : undefined;

  const [draft, setDraft] = useState<CustomAlusivoDraft>(() =>
    existingSeasonAlusivo
      ? {
          title: existingSeasonAlusivo.title,
          composers: existingSeasonAlusivo.composers,
          lyrics: existingSeasonAlusivo.lyrics,
          stance: existingSeasonAlusivo.stance
        }
      : CustomSambaService.generateAlusivoSeedDraft(school)
  );

  const [savedRecord, setSavedRecord] = useState<SchoolAlusivoRecord | null>(null);

  const schoolName = cleanSchoolName(school);
  const selectedStance =
    ALUSIVO_STANCES.find((s) => s.id === draft.stance) || ALUSIVO_STANCES[0];

  const linesCount = draft.lyrics
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean).length;

  const projectedAlusivoBonuses = useMemo(() => {
    if (savedRecord) return savedRecord.paradeBonuses;
    if (selectedStance.riskPercent === 0) return selectedStance.safeDeltas;
    const pFail = selectedStance.riskPercent / 100;
    const pWin = 1 - pFail;
    return {
      harmonia:
        Math.round(
          (selectedStance.upsideDeltas.harmonia * pWin +
            selectedStance.downsideDeltas.harmonia * pFail) *
            10
        ) / 10,
      bateria:
        Math.round(
          (selectedStance.upsideDeltas.bateria * pWin +
            selectedStance.downsideDeltas.bateria * pFail) *
            10
        ) / 10,
      evolucao:
        Math.round(
          (selectedStance.upsideDeltas.evolucao * pWin +
            selectedStance.downsideDeltas.evolucao * pFail) *
            10
        ) / 10
    };
  }, [selectedStance, savedRecord]);

  const rivalRows = useMemo(() => {
    const activeSambaBonuses =
      school.sambaDispute?.seasonYear === currentYear &&
      school.sambaDispute?.stage === 'consagrado'
        ? school.sambaDispute.championBonuses
        : undefined;
    return CustomSambaService.computeDetailedRivalComparison(
      school,
      allSchools,
      activeSambaBonuses,
      projectedAlusivoBonuses
    );
  }, [school, allSchools, currentYear, projectedAlusivoBonuses]);

  const handleConfirm = () => {
    if (linesCount < 2) return;
    const res = CustomSambaService.commitAlusivo(school, draft, currentYear);
    setSavedRecord(res.record);
    onComplete(res.updatedSchool, res.record, {
      headline: res.headline,
      newsBody: res.newsBody
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Compor Alusivo de Concentração"
    >
      <div className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-sky-400">
              Alusivo / Esquenta de Concentração · Separado do Samba-Enredo · {currentYear}
            </div>
            <h3 className="text-lg font-black text-white truncate">
              {savedRecord
                ? `Alusivo Oficializado · ${savedRecord.title}`
                : `Compor Alusivo da ${schoolName}`}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Fechar estúdio de alusivo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {savedRecord ? (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Alusivo salvo no histórico da escola e publicado no Folia News</span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold ${
                      savedRecord.outcome === 'acerto'
                        ? 'text-emerald-400'
                        : savedRecord.outcome === 'falha'
                        ? 'text-rose-400'
                        : 'text-slate-300'
                    }`}
                  >
                    {savedRecord.outcome === 'acerto'
                      ? 'Esquenta Incendiou a Pista'
                      : savedRecord.outcome === 'falha'
                      ? 'Risco Cobrou Preço na Saída'
                      : 'Esquenta Seguro Homologado'}
                  </span>
                </div>
                <div className="text-base font-black text-white">{savedRecord.title}</div>
                <div className="text-xs text-slate-400">{savedRecord.outcomeSummary}</div>
              </div>

              <SambaRivalComparisonTable
                rows={rivalRows}
                title="Impacto Atualizado Quesito a Quesito vs Rivais"
                subtitle="O alusivo atua exclusivamente em Harmonia, Bateria e Evolução na saída da concentração"
              />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs transition cursor-pointer"
                >
                  Concluir e Voltar
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 6 cols: Freeform Alusivo Editor */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Mic2 className="w-3.5 h-3.5 text-sky-400" />
                    <span>Letra Livre do Alusivo (Cantado na Concentração)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDraft(CustomSambaService.generateAlusivoSeedDraft(school))}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Sugestão</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, lyrics: '' }))}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Limpar</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="space-y-1 block">
                    <span className="text-[11px] font-bold text-slate-400">Título do Alusivo</span>
                    <input
                      type="text"
                      value={draft.title}
                      onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-400/70"
                    />
                  </label>
                  <label className="space-y-1 block">
                    <span className="text-[11px] font-bold text-slate-400">Autores / Segmento</span>
                    <input
                      type="text"
                      value={draft.composers}
                      onChange={(e) => setDraft((p) => ({ ...p, composers: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-400/70"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-300">
                      Versos do Esquenta (Exaltação à escola, pavilhão e comunidade)
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {linesCount} {linesCount === 1 ? 'verso' : 'versos'}
                    </span>
                  </div>
                  <textarea
                    rows={8}
                    value={draft.lyrics}
                    onChange={(e) => setDraft((p) => ({ ...p, lyrics: e.target.value }))}
                    placeholder="Escreva livremente o alusivo que o intérprete canta na concentração antes de soltar o samba-enredo..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-sky-400/70 resize-y"
                  />
                </label>

                {/* Quick Risk Decision for Alusivo */}
                <div className="space-y-2">
                  <div className="text-xs font-black text-white">
                    Postura do Esquenta na Concentração (Risco Real)
                  </div>
                  {ALUSIVO_STANCES.map((opt) => {
                    const isSelected = draft.stance === opt.id;
                    const isRisky = opt.riskPercent > 0;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, stance: opt.id }))}
                        className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                          isSelected
                            ? 'bg-slate-800/90 border-sky-400/70'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-black text-white">{opt.label}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{opt.subtitle}</div>
                          </div>
                          <span
                            className={`text-[11px] font-mono tabular-nums font-bold shrink-0 ${
                              isRisky ? 'text-amber-300' : 'text-emerald-400'
                            }`}
                          >
                            {isRisky ? `Risco ${opt.riskPercent}%` : 'Seguro 0%'}
                          </span>
                        </div>
                        <div className="mt-2 pt-1.5 border-t border-slate-800/80 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] font-mono tabular-nums">
                          <span className="text-emerald-400">{opt.upsideText}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className={isRisky ? 'text-rose-400' : 'text-slate-400'}>
                            {opt.downsideText}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 6 cols: Comparative Table vs Rivals + Commit */}
              <div className="lg:col-span-6 space-y-4">
                <SambaRivalComparisonTable
                  rows={rivalRows}
                  title="Comparativo Quesito a Quesito vs Rivais"
                  subtitle="Projeção esperada somando seu Samba-Enredo + Alusivo de Concentração"
                  compact
                />

                {linesCount < 2 && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Escreva pelo menos 2 versos para oficializar o alusivo.</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={linesCount < 2}
                    onClick={handleConfirm}
                    className={`px-5 py-2.5 rounded-xl font-black text-xs transition ${
                      linesCount < 2
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-sky-400 hover:bg-sky-300 text-slate-950 cursor-pointer'
                    }`}
                  >
                    Oficializar Alusivo de Concentração
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
