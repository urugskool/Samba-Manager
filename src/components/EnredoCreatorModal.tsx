import React, { useState } from 'react';
import { School, DivisionId, Enredo, EnredoThemeType } from '../types/carnaval';
import {
  EnredoResearchService,
  EnredoApproachOption
} from '../services/enredoResearchService';
import { ParadeScript, ParadeScriptService } from '../services/paradeScriptService';
import { ParadeScriptReviewEditor } from './ParadeScriptReviewEditor';
import { AiRoteiroSuggestionsModal } from './AiRoteiroSuggestionsModal';
import { soundService } from '../services/soundService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';
import {
  X,
  BookOpen,
  ChevronLeft,
  ArrowRight,
  Edit3,
  Feather,
  CheckCircle2,
  Scale,
  FileCheck2,
  Sparkles
} from 'lucide-react';

interface EnredoCreatorModalProps {
  school: School;
  division?: DivisionId;
  onSaveEnredo: (newEnredo: Enredo, script: ParadeScript) => void;
  onClose: () => void;
  initialTheme?: string;
  initialNotes?: string;
}

const MANUAL_GENRE_OPTIONS: Array<{ id: EnredoThemeType; label: string }> = [
  { id: 'Histórico', label: 'Histórico' },
  { id: 'Afro-Brasileiro', label: 'Afro-Brasileiro' },
  { id: 'Cultural', label: 'Cultural' },
  { id: 'Indígena', label: 'Indígena' },
  { id: 'Social/Crítico', label: 'Social / Crítico' },
  { id: 'Folclore', label: 'Folclore' },
  { id: 'Homenagem', label: 'Homenagem' },
  { id: 'Fantasia/Lúdico', label: 'Fantasia / Lúdico' },
  { id: 'Ambiental/Ecológico', label: 'Ambiental / Ecológico' }
];

export const EnredoCreatorModal: React.FC<EnredoCreatorModalProps> = ({
  school,
  division,
  onSaveEnredo,
  onClose,
  initialTheme = '',
  initialNotes = ''
}) => {
  const effectiveDiv = division || school.division;
  const reg = DIVISION_REGULATIONS[effectiveDiv];
  const schoolClean = cleanSchoolName(school);

  // Fluxo estritamente manual: input -> synopsis_ready -> script
  const [step, setStep] = useState<'input' | 'synopsis_ready' | 'script'>('input');

  const [authorTitle, setAuthorTitle] = useState(initialTheme || '');
  const [authorGenre, setAuthorGenre] = useState<EnredoThemeType>('Histórico');
  const [authorSynopsis, setAuthorSynopsis] = useState(initialNotes || '');

  const [selectedApproach, setSelectedApproach] = useState<EnredoApproachOption | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [customSynopsis, setCustomSynopsis] = useState('');
  const [isEditingSynopsis, setIsEditingSynopsis] = useState(false);

  const [generatedScript, setGeneratedScript] = useState<ParadeScript | null>(null);
  const [showAiRoteiroModal, setShowAiRoteiroModal] = useState(false);

  const handleProceedToSynopsisReadyFromAuthor = () => {
    if (!authorTitle.trim() || !authorSynopsis.trim()) return;
    soundService.playClick();

    const approach = EnredoResearchService.createApproachFromCustomSynopsis(
      school,
      authorTitle,
      authorSynopsis,
      authorGenre,
      effectiveDiv
    );

    setSelectedApproach(approach);
    setCustomTitle(approach.suggestedTitle);
    setCustomSynopsis(approach.synopsis);
    setStep('synopsis_ready');
  };

  const buildFinalEnredoObject = (): Enredo | null => {
    if (!selectedApproach) return null;
    const title = customTitle.trim() || selectedApproach.suggestedTitle;
    const synopsis = customSynopsis.trim() || selectedApproach.synopsis;
    const finalApproach: EnredoApproachOption = {
      ...selectedApproach,
      suggestedTitle: title,
      synopsis
    };
    return EnredoResearchService.createEnredoFromApproach(school, finalApproach);
  };

  const handleBuildManualParadeScript = () => {
    const enredoObj = buildFinalEnredoObject();
    if (!enredoObj) return;
    soundService.playClick();
    const manualScript = ParadeScriptService.createManualScriptTemplate(
      school,
      enredoObj,
      undefined,
      effectiveDiv
    );
    setGeneratedScript(manualScript);
    setStep('script');
  };

  const handleOpenAiRoteiroModal = () => {
    const enredoObj = buildFinalEnredoObject();
    if (!enredoObj) return;
    soundService.playClick();
    setShowAiRoteiroModal(true);
  };

  const handleSaveScriptResult = (finalScript: ParadeScript) => {
    const enredoObj = buildFinalEnredoObject();
    if (!enredoObj) return;
    if (finalScript.status === 'confirmado') {
      soundService.playVictory();
    } else {
      soundService.playSuccess();
    }
    onSaveEnredo(enredoObj, finalScript);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Criação Manual de Enredo e Roteiro"
    >
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Cabeçalho */}
        <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
              <Feather className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-black text-white tracking-tight truncate">
                Criação Manual de Enredo &amp; Roteiro
              </h3>
              <p className="text-xs text-slate-400 truncate">
                {schoolClean} · {reg.divisionLabel} · Redação autoral do título, sinopse e cortejo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
              <span className={step === 'input' ? 'text-amber-400 font-bold' : 'text-slate-500'}>
                1. Redação Manual
              </span>
              <span aria-hidden="true">/</span>
              <span
                className={step === 'synopsis_ready' ? 'text-amber-400 font-bold' : 'text-slate-500'}
              >
                2. Sinopse &amp; Regulamento
              </span>
              <span aria-hidden="true">/</span>
              <span className={step === 'script' ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                3. Roteiro Oficial
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
              aria-label="Fechar criação manual de enredo"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* PASSO 1: REDAÇÃO MANUAL */}
          {step === 'input' && (
            <div className="max-w-3xl mx-auto space-y-5 animate-fadeIn">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                Escreva livremente o título oficial, a vertente temática e a sinopse completa do seu
                enredo. Em seguida, você poderá montar manualmente cada setor do roteiro ou derivar a
                estrutura diretamente do texto que escreveu, dentro do regulamento vigente da{' '}
                <strong className="text-white">{reg.governingBody}</strong>.
              </div>

              {/* Título Oficial */}
              <div className="space-y-1.5">
                <label
                  htmlFor="manual-enredo-title"
                  className="text-xs font-bold text-slate-200 flex items-center justify-between"
                >
                  <span>Título Oficial do Enredo *</span>
                  <span className="text-[11px] text-amber-400 font-normal">obrigatório</span>
                </label>
                <input
                  id="manual-enredo-title"
                  type="text"
                  value={authorTitle}
                  onChange={(e) => setAuthorTitle(e.target.value)}
                  placeholder="Ex.: O Canto das Águas e a Memória do Subúrbio"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
                  autoFocus
                />
              </div>

              {/* Vertente Temática */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-200">
                  Vertente Temática do Enredo
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {MANUAL_GENRE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAuthorGenre(opt.id)}
                      className={`px-3 py-2.5 rounded-xl text-left font-bold text-xs border transition cursor-pointer ${
                        authorGenre === opt.id
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 font-mono">
                  {authorGenre === 'Histórico'
                    ? 'Bônus Cultural Histórico ativo: +40% no orçamento de patrocínio cultural na Tesouraria.'
                    : 'Vertente Histórico concede +40% de bônus no orçamento de patrocínio cultural.'}
                </p>
              </div>

              {/* Sinopse Completa */}
              <div className="space-y-1.5">
                <label
                  htmlFor="manual-enredo-synopsis"
                  className="block text-xs font-bold text-slate-200"
                >
                  Sinopse Oficial do Enredo *
                </label>
                <textarea
                  id="manual-enredo-synopsis"
                  value={authorSynopsis}
                  onChange={(e) => setAuthorSynopsis(e.target.value)}
                  placeholder="Redija a sinopse completa da escola. Você pode separar por parágrafos ou indicar Setor 1, Setor 2, Setor 3 e Setor 4 para orientar a narrativa do desfile e dos sambas concorrentes..."
                  rows={9}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition leading-relaxed"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
                  <span>
                    {authorSynopsis.trim().split(/\s+/).filter(Boolean).length} palavras escritas
                  </span>
                  <span>Esta sinopse servirá de base para o roteiro, alegorias e sambas</span>
                </div>
              </div>

              {/* Avançar */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleProceedToSynopsisReadyFromAuthor}
                  disabled={!authorTitle.trim() || !authorSynopsis.trim()}
                  className="px-6 py-3 rounded-xl font-black text-xs sm:text-sm bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 flex items-center gap-2 transition cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Revisar Sinopse &amp; Prosseguir</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* PASSO 2: SINOPSE PRONTA & REGULAMENTOS VIGENTES */}
          {step === 'synopsis_ready' && selectedApproach && (
            <div className="max-w-4xl mx-auto space-y-5 animate-fadeIn">
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Sinopse Manual Pronta · {selectedApproach.themeType}
                  </span>
                  <span>{reg.governingBody} · {reg.divisionLabel}</span>
                </div>
                <h4 className="text-xl font-black text-white">
                  "{customTitle || selectedApproach.suggestedTitle}"
                </h4>
              </div>

              {/* Texto da Sinopse */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    Texto Integral da Sinopse
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditingSynopsis(!isEditingSynopsis)}
                    className="text-xs text-slate-300 hover:text-white font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {isEditingSynopsis ? 'Concluir Edição' : 'Editar Texto'}
                  </button>
                </div>

                {isEditingSynopsis ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-bold focus:outline-none focus:border-amber-400"
                    />
                    <textarea
                      value={customSynopsis}
                      onChange={(e) => setCustomSynopsis(e.target.value)}
                      rows={7}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 leading-relaxed"
                    />
                  </div>
                ) : (
                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line bg-slate-950 p-4 rounded-xl border border-slate-800 max-h-60 overflow-y-auto">
                    {customSynopsis || selectedApproach.synopsis}
                  </div>
                )}
              </div>

              {/* Regulamentos Vigentes */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Scale className="w-4 h-4 text-amber-400" />
                  <div>
                    <h5 className="text-sm font-bold text-white">
                      Regulamento Vigente para o Roteiro
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      {reg.governingBody} · {reg.divisionLabel} ({reg.venue})
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs tabular-nums">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Alegorias</span>
                    <strong className="text-sm font-mono text-amber-400">
                      {reg.rules.alegorias?.min || 1}–{reg.rules.alegorias?.max || 6}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Com. Frente</span>
                    <strong className="text-sm font-mono text-sky-400">
                      {reg.rules.comissaoDeFrente?.min || 10}–{reg.rules.comissaoDeFrente?.max || 15}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Baianas</span>
                    <strong className="text-sm font-mono text-emerald-400">
                      Mín. {reg.rules.baianas?.min || 15}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Bateria</span>
                    <strong className="text-sm font-mono text-amber-300">
                      Mín. {reg.rules.ritmistas?.min || 80}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Tripés</span>
                    <strong className="text-sm font-mono text-slate-200">
                      Até {reg.rules.tripes?.max || 0}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Componentes</span>
                    <strong className="text-sm font-mono text-slate-200">
                      {reg.rules.componentes?.min || 400}+
                    </strong>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setStep('input')}
                  className="px-4 py-2.5 rounded-xl text-xs text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-900 transition cursor-pointer flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" /> Voltar
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleOpenAiRoteiroModal}
                    className="px-5 py-3 rounded-xl font-black text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-2 cursor-pointer transition"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Sugestões de Roteiro com IA</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuildManualParadeScript}
                    className="px-4 py-3 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 flex items-center gap-2 cursor-pointer transition"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Montar Roteiro Manualmente</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PASSO 3: REVISÃO & CONFIRMAÇÃO DO ROTEIRO */}
          {step === 'script' && generatedScript && selectedApproach && (
            <div className="animate-fadeIn">
              <ParadeScriptReviewEditor
                school={school}
                initialScript={generatedScript}
                existingConfirmedScript={school.customParadeScript as ParadeScript | undefined}
                onSaveDraft={(draft) => handleSaveScriptResult(draft)}
                onConfirmScript={(confirmed) => handleSaveScriptResult(confirmed)}
                onCancel={() => setStep('synopsis_ready')}
                draftButtonLabel="Salvar Enredo e Roteiro como Rascunho"
                confirmButtonLabel="Confirmar Enredo & Roteiro no Barracão"
              />
            </div>
          )}
        </div>
      </div>

      {/* Curadoria de Sugestões de Roteiro com IA baseada na Sinopse Manual */}
      {showAiRoteiroModal && selectedApproach && (() => {
        const draftEnredo = buildFinalEnredoObject();
        if (!draftEnredo) return null;
        const previewSchool: School = {
          ...school,
          currentEnredo: draftEnredo
        };
        return (
          <AiRoteiroSuggestionsModal
            school={previewSchool}
            division={effectiveDiv}
            onApplyScript={(script) => {
              handleSaveScriptResult(script);
            }}
            onSendToManualEditor={(draftScript) => {
              setGeneratedScript(draftScript);
              setStep('script');
            }}
            onClose={() => setShowAiRoteiroModal(false)}
          />
        );
      })()}
    </div>
  );
};
