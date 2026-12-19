import React, { useState, useMemo } from 'react';
import {
  Check,
  X,
  Plus,
  Trash2,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Edit3,
  Save,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  BookOpen,
  Sparkles,
  Wrench,
  FileText,
  ShieldAlert
} from 'lucide-react';
import { School } from '../types/carnaval';
import {
  ParadeScript,
  ParadeScriptElement,
  ParadeSector,
  ParadeElementType,
  IdeaOrigin,
  NarrativeStage,
  ParadeScriptService
} from '../services/paradeScriptService';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';

interface ParadeScriptReviewEditorProps {
  school: School;
  initialScript: ParadeScript;
  existingConfirmedScript?: ParadeScript | null;
  researchDossier?: any;
  onSaveDraft: (draft: ParadeScript) => void;
  onConfirmScript: (confirmed: ParadeScript) => void;
  onCancel?: () => void;
  confirmButtonLabel?: string;
  draftButtonLabel?: string;
}

const ELEMENT_TYPE_OPTIONS: { value: ParadeElementType; label: string; defaultCategory: string; defaultCount: number }[] = [
  { value: 'comissao_frente', label: 'Comissão de Frente', defaultCategory: 'Comissão de Frente', defaultCount: 14 },
  { value: 'casal_mspb', label: 'Casal de Mestre-Sala e Porta-Bandeira', defaultCategory: 'Casal de MS & PB', defaultCount: 2 },
  { value: 'abre_alas', label: 'Carro Abre-Alas', defaultCategory: 'Carro Abre-Alas', defaultCount: 30 },
  { value: 'ala', label: 'Ala Temática', defaultCategory: 'Ala', defaultCount: 40 },
  { value: 'baianas', label: 'Ala das Baianas', defaultCategory: 'Ala das Baianas', defaultCount: 40 },
  { value: 'bateria', label: 'Bateria', defaultCategory: 'Ala da Bateria', defaultCount: 150 },
  { value: 'passistas', label: 'Ala de Passistas', defaultCategory: 'Ala de Passistas', defaultCount: 30 },
  { value: 'velha_guarda', label: 'Velha Guarda', defaultCategory: 'Velha Guarda', defaultCount: 30 },
  { value: 'tripe', label: 'Tripé Cenográfico', defaultCategory: 'Tripé', defaultCount: 4 },
  { value: 'alegoria', label: 'Carro Alegórico', defaultCategory: 'Carro Alegórico', defaultCount: 30 },
  { value: 'musa_destaque_chao', label: 'Destaque / Musa de Chão', defaultCategory: 'Destaque de Chão', defaultCount: 1 },
  { value: 'apoteose', label: 'Encerramento / Apoteose', defaultCategory: 'Encerramento / Apoteose', defaultCount: 35 }
];

export function getOriginBadgeStyle(origin?: IdeaOrigin): { label: string; className: string } {
  switch (origin) {
    case 'pesquisa':
      return {
        label: 'Pesquisa',
        className: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
      };
    case 'sinopse':
      return {
        label: 'Sinopse',
        className: 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
      };
    case 'sugestao_criativa':
    default:
      return {
        label: 'Sugestão criativa',
        className: 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
      };
  }
}

export const ParadeScriptReviewEditor: React.FC<ParadeScriptReviewEditorProps> = ({
  school,
  initialScript,
  existingConfirmedScript,
  researchDossier,
  onSaveDraft,
  onConfirmScript,
  onCancel,
  confirmButtonLabel = 'Confirmar Roteiro e Enviar ao Barracão',
  draftButtonLabel = 'Salvar Rascunho'
}) => {
  const [script, setScript] = useState<ParadeScript>(() =>
    ParadeScriptService.normalizeParadeScript(initialScript, school)
  );
  const [activeSubTab, setActiveSubTab] = useState<'elementos' | 'setores' | 'interpretacao' | 'regulamento'>('elementos');
  const [sectorFilter, setSectorFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'aceito' | 'pendente' | 'rejeitado'>('all');
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [editingSectorNum, setEditingSectorNum] = useState<number | null>(null);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [pendingManualRegenId, setPendingManualRegenId] = useState<string | null>(null);
  const [showAddElementForm, setShowAddElementForm] = useState(false);
  const [showReplaceConfirmedPrompt, setShowReplaceConfirmedPrompt] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<{ type: 'info' | 'warning' | 'success'; text: string } | null>(null);

  // Novo elemento manual
  const [newElType, setNewElType] = useState<ParadeElementType>('ala');
  const [newElSector, setNewElSector] = useState<number>(1);
  const [newElName, setNewElName] = useState('');
  const [newElCount, setNewElCount] = useState(40);
  const [newElDesc, setNewElDesc] = useState('');
  const [newElCostume, setNewElCostume] = useState('');
  const [newElOrigin, setNewElOrigin] = useState<IdeaOrigin>('sinopse');
  const [newElSourceRef, setNewElSourceRef] = useState('Criado manualmente pelo jogador durante a revisão do roteiro.');

  const reg = DIVISION_REGULATIONS[script.division || school.division];
  const checklistPreview = useMemo(() => ParadeScriptService.buildPreParadeChecklist(script, school), [script, school]);

  const acceptedCount = useMemo(
    () => script.elements.filter((e) => e.reviewStatus === 'aceito').length,
    [script.elements]
  );
  const pendingCount = useMemo(
    () => script.elements.filter((e) => !e.reviewStatus || e.reviewStatus === 'pendente').length,
    [script.elements]
  );
  const rejectedCount = useMemo(
    () => script.elements.filter((e) => e.reviewStatus === 'rejeitado').length,
    [script.elements]
  );

  const updateScript = (updater: (prev: ParadeScript) => ParadeScript) => {
    setScript((prev) => {
      const next = updater(prev);
      return ParadeScriptService.recalculateObrigatoriedades({
        ...next,
        updatedAt: new Date().toISOString()
      });
    });
  };

  // --- AÇÕES DE ELEMENTOS ---
  const handleSetReviewStatus = (id: string, status: 'aceito' | 'rejeitado' | 'pendente') => {
    updateScript((prev) => ({
      ...prev,
      elements: prev.elements.map((el) => (el.id === id ? { ...el, reviewStatus: status } : el))
    }));
  };

  const handleAcceptAllPending = () => {
    updateScript((prev) => ({
      ...prev,
      elements: prev.elements.map((el) =>
        el.reviewStatus === 'rejeitado' ? el : { ...el, reviewStatus: 'aceito' }
      )
    }));
    setFeedbackBanner({ type: 'success', text: 'Todos os elementos pendentes foram aceitos para o cortejo.' });
  };

  const handleMoveElement = (id: string, direction: -1 | 1) => {
    updateScript((prev) => {
      const list = prev.elements.slice().sort((a, b) => a.orderNumber - b.orderNumber);
      const idx = list.findIndex((e) => e.id === id);
      const targetIdx = idx + direction;
      if (idx === -1 || targetIdx < 0 || targetIdx >= list.length) return prev;
      const copy = [...list];
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);
      return {
        ...prev,
        elements: copy.map((el, i) => ({ ...el, orderNumber: i + 1 }))
      };
    });
  };

  const handleDeleteElement = (id: string) => {
    updateScript((prev) => {
      const filtered = prev.elements
        .filter((e) => e.id !== id)
        .map((e, i) => ({ ...e, orderNumber: i + 1 }));
      return { ...prev, elements: filtered };
    });
    if (editingElementId === id) setEditingElementId(null);
  };

  const handlePatchElement = (id: string, patch: Partial<ParadeScriptElement>) => {
    updateScript((prev) => ({
      ...prev,
      elements: prev.elements.map((el) => {
        if (el.id !== id) return el;
        const nextSectorNum = patch.sectorNumber ?? el.sectorNumber;
        const sectorObj = prev.setores.find((s) => s.sectorNumber === nextSectorNum);
        const nextType = patch.type ?? el.type;
        const isFloat =
          nextType === 'abre_alas' ||
          nextType === 'alegoria' ||
          nextType === 'tripe' ||
          nextType === 'apoteose';
        return {
          ...el,
          ...patch,
          sectorNumber: nextSectorNum,
          sectorTitle: sectorObj?.title || el.sectorTitle,
          isAllegoryOrTripod: isFloat,
          dimensions: isFloat ? patch.dimensions ?? el.dimensions ?? 'A definir' : undefined,
          defesaEnredo: patch.description ?? el.defesaEnredo,
          isManual: true,
          reviewStatus: el.reviewStatus === 'rejeitado' ? 'rejeitado' : 'aceito'
        };
      })
    }));
  };

  const handleRegenerateSingleElement = async (element: ParadeScriptElement, confirmedManualOverwrite = false) => {
    if (element.isManual && !confirmedManualOverwrite) {
      setPendingManualRegenId(element.id);
      return;
    }
    setPendingManualRegenId(null);
    setRegeneratingId(element.id);
    setFeedbackBanner(null);

    try {
      const result = await ParadeScriptService.regenerateSingleElement(
        script,
        element.id,
        school,
        researchDossier || school.currentEnredo?.researchDossier,
        { allowOverwriteManual: confirmedManualOverwrite }
      );
      setScript(result.script);
      setFeedbackBanner({
        type: result.aiAvailable ? 'success' : 'warning',
        text: result.notice
      });
    } catch (err: any) {
      setFeedbackBanner({
        type: 'warning',
        text: err?.message || 'Não foi possível regenerar o elemento.'
      });
    } finally {
      setRegeneratingId(null);
    }
  };

  const handleAddManualElement = () => {
    const trimmedName = newElName.trim();
    if (!trimmedName) {
      setFeedbackBanner({ type: 'warning', text: 'Informe um nome para o novo elemento antes de adicioná-lo.' });
      return;
    }

    const opt = ELEMENT_TYPE_OPTIONS.find((o) => o.value === newElType) || ELEMENT_TYPE_OPTIONS[3];
    const isFloat =
      newElType === 'abre_alas' ||
      newElType === 'alegoria' ||
      newElType === 'tripe' ||
      newElType === 'apoteose';
    const sectorObj = script.setores.find((s) => s.sectorNumber === newElSector) || script.setores[0];

    const newElement: ParadeScriptElement = {
      id: `manual_${school.id}_${Date.now()}`,
      orderNumber: script.elements.length + 1,
      type: newElType,
      name: trimmedName,
      categoryLabel: opt.defaultCategory,
      sectorNumber: sectorObj?.sectorNumber || 1,
      sectorTitle: sectorObj?.title || 'Setor 1',
      description: newElDesc.trim() || `Elemento manual vinculado ao ${sectorObj?.title || 'Setor 1'}.`,
      defesaEnredo: newElDesc.trim() || `Elemento manual vinculado ao ${sectorObj?.title || 'Setor 1'}.`,
      costumeDetails: newElCostume.trim() || 'Descrição visual/fantasia a detalhar.',
      visualConcept: isFloat ? newElCostume.trim() || 'Conceito visual a detalhar.' : undefined,
      dimensions: isFloat ? 'A definir' : undefined,
      componentsCount: Math.max(1, Number(newElCount) || opt.defaultCount),
      isAllegoryOrTripod: isFloat,
      sourceOrigin: newElOrigin,
      sourceReference: newElSourceRef.trim() || 'Adicionado manualmente pelo jogador.',
      reviewStatus: 'aceito',
      isManual: true
    };

    updateScript((prev) => ({
      ...prev,
      elements: [...prev.elements, newElement]
    }));

    setNewElName('');
    setNewElDesc('');
    setNewElCostume('');
    setShowAddElementForm(false);
    setFeedbackBanner({ type: 'success', text: `Elemento "${trimmedName}" adicionado manualmente ao roteiro.` });
  };

  // --- AÇÕES DE SETORES ---
  const handlePatchSector = (sectorNumber: number, patch: Partial<ParadeSector>) => {
    updateScript((prev) => {
      const nextSectors = prev.setores.map((s) =>
        s.sectorNumber === sectorNumber ? { ...s, ...patch, resumoConceitual: patch.themeSynopsis ?? s.resumoConceitual } : s
      );
      const updatedSector = nextSectors.find((s) => s.sectorNumber === sectorNumber);
      const nextElements = updatedSector
        ? prev.elements.map((el) =>
            el.sectorNumber === sectorNumber ? { ...el, sectorTitle: updatedSector.title } : el
          )
        : prev.elements;
      return { ...prev, setores: nextSectors, elements: nextElements };
    });
  };

  const handleMoveSector = (sectorNumber: number, direction: -1 | 1) => {
    updateScript((prev) => {
      const idx = prev.setores.findIndex((s) => s.sectorNumber === sectorNumber);
      const targetIdx = idx + direction;
      if (idx === -1 || targetIdx < 0 || targetIdx >= prev.setores.length) return prev;
      const reordered = [...prev.setores];
      const [moved] = reordered.splice(idx, 1);
      reordered.splice(targetIdx, 0, moved);

      // Mapeia número antigo -> número novo
      const oldToNew = new Map<number, number>();
      const normalizedSectors = reordered.map((sec, i) => {
        oldToNew.set(sec.sectorNumber, i + 1);
        return { ...sec, sectorNumber: i + 1 };
      });
      const titleMap = new Map(normalizedSectors.map((s) => [s.sectorNumber, s.title]));

      const updatedElements = prev.elements.map((el) => {
        const mappedNum = oldToNew.get(el.sectorNumber) || 1;
        return {
          ...el,
          sectorNumber: mappedNum,
          sectorTitle: titleMap.get(mappedNum) || el.sectorTitle
        };
      });

      return { ...prev, setores: normalizedSectors, elements: updatedElements };
    });
  };

  const handleAddSector = () => {
    updateScript((prev) => {
      const nextNum = prev.setores.length + 1;
      const newSector: ParadeSector = {
        sectorNumber: nextNum,
        title: `Setor ${nextNum} — Novo Setor Narrativo`,
        themeSynopsis: 'Descreva qual parte da história do enredo este setor representa na Avenida.',
        narrativeStage: 'desenvolvimento',
        sourceOrigin: 'sugestao_criativa',
        sourceExcerpt: 'Setor adicionado manualmente pelo jogador.'
      };
      return { ...prev, setores: [...prev.setores, newSector] };
    });
  };

  const handleDeleteSector = (sectorNumber: number) => {
    if (script.setores.length <= 1) {
      setFeedbackBanner({ type: 'warning', text: 'O roteiro precisa manter ao menos 1 setor narrativo.' });
      return;
    }
    updateScript((prev) => {
      const remaining = prev.setores.filter((s) => s.sectorNumber !== sectorNumber);
      const oldToNew = new Map<number, number>();
      const reindexed = remaining.map((sec, i) => {
        oldToNew.set(sec.sectorNumber, i + 1);
        return { ...sec, sectorNumber: i + 1 };
      });
      const fallbackSector = reindexed[0];
      const updatedElements = prev.elements.map((el) => {
        if (el.sectorNumber === sectorNumber) {
          return {
            ...el,
            sectorNumber: fallbackSector.sectorNumber,
            sectorTitle: fallbackSector.title
          };
        }
        const mapped = oldToNew.get(el.sectorNumber) || fallbackSector.sectorNumber;
        const secObj = reindexed.find((s) => s.sectorNumber === mapped) || fallbackSector;
        return { ...el, sectorNumber: secObj.sectorNumber, sectorTitle: secObj.title };
      });
      return { ...prev, setores: reindexed, elements: updatedElements };
    });
  };

  const handleSaveAsDraftClick = () => {
    const draft: ParadeScript = {
      ...script,
      status: 'rascunho',
      updatedAt: new Date().toISOString()
    };
    onSaveDraft(draft);
  };

  const handleConfirmClick = (forceReplace = false) => {
    const activeElements = script.elements.filter((e) => e.reviewStatus !== 'rejeitado');
    if (activeElements.length === 0) {
      setFeedbackBanner({
        type: 'warning',
        text: 'Aceite ou adicione ao menos um elemento antes de confirmar o roteiro para o barracão.'
      });
      return;
    }

    const hasExistingManual = Boolean(
      existingConfirmedScript &&
        existingConfirmedScript.status === 'confirmado' &&
        existingConfirmedScript.elements.some((e) => e.isManual) &&
        existingConfirmedScript.enredoTitle !== script.enredoTitle
    );

    if (hasExistingManual && !forceReplace) {
      setShowReplaceConfirmedPrompt(true);
      return;
    }

    setShowReplaceConfirmedPrompt(false);
    const confirmed = ParadeScriptService.confirmScriptForBarracao(
      script,
      school,
      existingConfirmedScript
    );
    onConfirmScript(confirmed);
  };

  const filteredElements = useMemo(() => {
    return script.elements
      .slice()
      .sort((a, b) => a.orderNumber - b.orderNumber)
      .filter((el) => {
        if (sectorFilter !== 'all' && el.sectorNumber !== sectorFilter) return false;
        if (statusFilter === 'aceito' && el.reviewStatus !== 'aceito') return false;
        if (statusFilter === 'pendente' && el.reviewStatus && el.reviewStatus !== 'pendente') return false;
        if (statusFilter === 'rejeitado' && el.reviewStatus !== 'rejeitado') return false;
        return true;
      });
  }, [script.elements, sectorFilter, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Cabeçalho resumo do roteiro */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-indigo-950/50 border border-amber-500/40 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                script.status === 'confirmado'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}
            >
              {script.status === 'confirmado' ? 'Roteiro Confirmado' : 'Rascunho em Revisão'}
            </span>
            <span className="text-[11px] text-slate-300 font-mono">
              {script.divisionLabel} ({reg.governingBody})
            </span>
            <span className="text-[11px] text-slate-400">
              • {script.generationMode === 'ia' ? 'Gerado com apoio de IA' : script.generationMode === 'manual' ? 'Modo Manual' : 'Estruturação Local (Sem IA)'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">
              {acceptedCount} aceito(s)
            </span>
            {pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
                {pendingCount} pendente(s)
              </span>
            )}
            {rejectedCount > 0 && (
              <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 font-bold">
                {rejectedCount} rejeitado(s)
              </span>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-lg sm:text-xl font-black text-white">{script.enredoTitle}</h4>
          <p className="text-xs text-slate-300 mt-0.5">
            Revise setores, fantasias, alegorias e a ordem do cortejo antes de enviar ao barracão. Você pode editar qualquer item, adicionar elementos manuais ou regenerar apenas um elemento por vez.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-300 border-t border-slate-800/80">
          <span><strong>Setores:</strong> {script.setores.length}</span>
          <span>•</span>
          <span><strong>Comissão:</strong> {script.obrigatoriedades.comissaoDeFrenteCount}</span>
          <span>•</span>
          <span><strong>Alegorias:</strong> {script.obrigatoriedades.totalAlegorias}</span>
          <span>•</span>
          <span><strong>Tripés:</strong> {script.obrigatoriedades.totalTripes}</span>
          <span>•</span>
          <span><strong>Baianas:</strong> {script.obrigatoriedades.baianasCount}</span>
          <span>•</span>
          <span><strong>Bateria:</strong> {script.obrigatoriedades.ritmistasCount}</span>
          <span>•</span>
          <span><strong>Alas:</strong> {script.obrigatoriedades.totalAlas}</span>
        </div>
      </div>

      {/* Aviso honesto sobre disponibilidade da IA */}
      {(script.aiAvailable === false || script.aiNotice) && (
        <div className="p-3.5 rounded-xl bg-amber-950/35 border border-amber-500/40 flex items-start gap-2.5 text-xs text-amber-100">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-amber-300">Aviso de Modo Local / Manual (Sem IA)</div>
            <p className="text-amber-100/90 leading-relaxed">
              {script.aiNotice ||
                'IA indisponível neste momento. Não houve geração por IA nem pesquisa externa — você pode criar, editar, reordenar e confirmar todo o roteiro manualmente.'}
            </p>
          </div>
        </div>
      )}

      {feedbackBanner && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${
            feedbackBanner.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : feedbackBanner.type === 'warning'
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-sky-950/40 border-sky-500/40 text-sky-200'
          }`}
        >
          <span>{feedbackBanner.text}</span>
          <button
            type="button"
            onClick={() => setFeedbackBanner(null)}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navegação interna da revisão */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setActiveSubTab('elementos')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'elementos'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Elementos & Ordem ({script.elements.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('setores')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'setores'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Setores Narrativos ({script.setores.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('interpretacao')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'interpretacao'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Interpretação (Pesquisa & Sinopse)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('regulamento')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'regulamento'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>
            Conferência ({checklistPreview.regulationAlerts.length + checklistPreview.consistencyAlerts.length} alertas)
          </span>
        </button>
      </div>

      {/* ===================================================================== */}
      {/* ABA 1: ELEMENTOS DO ROTEIRO (EDITAR, ACEITAR, REJEITAR, REGENERAR)    */}
      {/* ===================================================================== */}
      {activeSubTab === 'elementos' && (
        <div className="space-y-4">
          {/* Barra de filtros e ações */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="all">Todos os Setores</option>
                {script.setores.map((s) => (
                  <option key={s.sectorNumber} value={s.sectorNumber}>
                    Setor {s.sectorNumber}: {s.title.slice(0, 38)}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="all">Todos os Status</option>
                <option value="aceito">Somente Aceitos</option>
                <option value="pendente">Somente Pendentes</option>
                <option value="rejeitado">Somente Rejeitados</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {pendingCount > 0 && (
                <button
                  type="button"
                  onClick={handleAcceptAllPending}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Aceitar Pendentes ({pendingCount})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowAddElementForm((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar Elemento Manual</span>
              </button>
            </div>
          </div>

          {/* Formulário para adicionar novo elemento manual */}
          {showAddElementForm && (
            <div className="p-4 rounded-2xl bg-slate-950 border-2 border-amber-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-black uppercase text-amber-300">Novo Elemento Manual no Roteiro</h5>
                <button
                  type="button"
                  onClick={() => setShowAddElementForm(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tipo</label>
                  <select
                    value={newElType}
                    onChange={(e) => {
                      const t = e.target.value as ParadeElementType;
                      setNewElType(t);
                      const found = ELEMENT_TYPE_OPTIONS.find((o) => o.value === t);
                      if (found) setNewElCount(found.defaultCount);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200"
                  >
                    {ELEMENT_TYPE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Setor</label>
                  <select
                    value={newElSector}
                    onChange={(e) => setNewElSector(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200"
                  >
                    {script.setores.map((s) => (
                      <option key={s.sectorNumber} value={s.sectorNumber}>
                        Setor {s.sectorNumber} — {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Componentes Sugeridos</label>
                  <input
                    type="number"
                    min={1}
                    value={newElCount}
                    onChange={(e) => setNewElCount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nome do Elemento *</label>
                  <input
                    type="text"
                    value={newElName}
                    onChange={(e) => setNewElName(e.target.value)}
                    placeholder="Ex: Ala 09 — Guardiões das Águas"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Origem da Ideia</label>
                  <select
                    value={newElOrigin}
                    onChange={(e) => setNewElOrigin(e.target.value as IdeaOrigin)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200"
                  >
                    <option value="pesquisa">Pesquisa aprovada</option>
                    <option value="sinopse">Sinopse aprovada</option>
                    <option value="sugestao_criativa">Sugestão criativa</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Função Narrativa / O que representa</label>
                  <textarea
                    rows={2}
                    value={newElDesc}
                    onChange={(e) => setNewElDesc(e.target.value)}
                    placeholder="Explique que trecho da história este elemento conta na Avenida..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fantasia / Conceito Visual</label>
                  <textarea
                    rows={2}
                    value={newElCostume}
                    onChange={(e) => setNewElCostume(e.target.value)}
                    placeholder="Cores, materiais sugeridos, símbolos, figurino ou estrutura alegórica..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Referência da Origem (trecho da pesquisa/sinopse)</label>
                <input
                  type="text"
                  value={newElSourceRef}
                  onChange={(e) => setNewElSourceRef(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddElementForm(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddManualElement}
                  className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer"
                >
                  Inserir Elemento no Roteiro
                </button>
              </div>
            </div>
          )}

          {/* Lista de elementos na sequência do desfile */}
          <div className="space-y-3">
            {filteredElements.map((el) => {
              const originBadge = getOriginBadgeStyle(el.sourceOrigin);
              const isEditing = editingElementId === el.id;
              const isRejected = el.reviewStatus === 'rejeitado';
              const isAccepted = el.reviewStatus === 'aceito';
              const isRegenerating = regeneratingId === el.id;
              const isFloat =
                el.isAllegoryOrTripod ||
                el.type === 'abre_alas' ||
                el.type === 'alegoria' ||
                el.type === 'tripe' ||
                el.type === 'apoteose';

              return (
                <div
                  key={el.id}
                  className={`p-4 rounded-2xl border transition space-y-2.5 ${
                    isRejected
                      ? 'bg-slate-950/40 border-rose-900/50 opacity-65'
                      : isAccepted
                      ? 'bg-slate-950/90 border-emerald-500/30'
                      : 'bg-slate-950/90 border-slate-800'
                  }`}
                >
                  {/* Cabeçalho do elemento */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-mono font-black">
                          #{el.orderNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold uppercase">
                          {el.categoryLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                          Setor {el.sectorNumber}
                        </span>
                        <span className={`px-2 py-0.5 rounded font-bold ${originBadge.className}`}>
                          {originBadge.label}
                        </span>
                        {el.isManual && (
                          <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-bold">
                            Manual / Editado
                          </span>
                        )}
                        {isFloat && (
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                            Dimensões: {el.dimensions || 'A definir'}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 font-mono">
                          {el.componentsCount} comp.
                        </span>
                      </div>

                      <h5 className={`text-sm font-black ${isRejected ? 'line-through text-slate-400' : 'text-white'}`}>
                        {el.name}
                      </h5>
                    </div>

                    {/* Botões de ação do elemento */}
                    <div className="flex flex-wrap items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveElement(el.id, -1)}
                        title="Mover para cima na ordem do desfile"
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveElement(el.id, 1)}
                        title="Mover para baixo na ordem do desfile"
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSetReviewStatus(el.id, 'aceito')}
                        title="Aceitar elemento"
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer border ${
                          isAccepted
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                            : 'bg-slate-900 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        <span>Aceitar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSetReviewStatus(el.id, isRejected ? 'pendente' : 'rejeitado')}
                        title={isRejected ? 'Restaurar elemento rejeitado' : 'Rejeitar elemento'}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer border ${
                          isRejected
                            ? 'bg-rose-500 text-white border-rose-400'
                            : 'bg-slate-900 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                        }`}
                      >
                        <X className="w-3 h-3" />
                        <span>{isRejected ? 'Rejeitado' : 'Rejeitar'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingElementId(isEditing ? null : el.id)}
                        title="Editar detalhes deste elemento"
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-300 border border-sky-500/30 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{isEditing ? 'Fechar' : 'Editar'}</span>
                      </button>

                      <button
                        type="button"
                        disabled={isRegenerating}
                        onClick={() => handleRegenerateSingleElement(el, false)}
                        title="Gerar novamente somente este elemento sem alterar os demais"
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <RefreshCw className={`w-3 h-3 ${isRegenerating ? 'animate-spin' : ''}`} />
                        <span>Regenerar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteElement(el.id)}
                        title="Excluir elemento do roteiro"
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-800 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Confirmação explícita para regenerar elemento manual */}
                  {pendingManualRegenId === el.id && (
                    <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-500/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-amber-200 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>
                          Este elemento foi criado ou editado manualmente. Deseja substituir <strong>somente este item</strong>?
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingManualRegenId(null)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 font-bold cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRegenerateSingleElement(el, true)}
                          className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black cursor-pointer"
                        >
                          Confirmar Regeneração
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Visualização resumida quando não está em modo edição */}
                  {!isEditing ? (
                    <div className="space-y-1.5 text-xs text-slate-300">
                      <p className="leading-relaxed">{el.description || el.defesaEnredo || 'Sem descrição narrativa.'}</p>
                      {isFloat && (el.detalhesPlasticos?.esculturas || el.detalhesPlasticos?.chassiOuModulos || el.detalhesPlasticos?.aderecos || el.detalhesPlasticos?.iluminacaoEEfeitos) ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-[11px] text-slate-300">
                          {el.detalhesPlasticos?.esculturas && (
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-amber-300 block">Esculturas:</strong>
                              {el.detalhesPlasticos.esculturas}
                            </div>
                          )}
                          {el.detalhesPlasticos?.chassiOuModulos && (
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-amber-300 block">Arquitetura &amp; Chassi:</strong>
                              {el.detalhesPlasticos.chassiOuModulos}
                            </div>
                          )}
                          {el.detalhesPlasticos?.aderecos && (
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-amber-300 block">Adereços &amp; Acabamentos:</strong>
                              {el.detalhesPlasticos.aderecos}
                            </div>
                          )}
                          {el.detalhesPlasticos?.iluminacaoEEfeitos && (
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-amber-300 block">Iluminação &amp; Efeitos:</strong>
                              {el.detalhesPlasticos.iluminacaoEEfeitos}
                            </div>
                          )}
                          {el.detalhesPlasticos?.destaquesComposicoes && (
                            <div className="md:col-span-2 p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-amber-300">Destaques &amp; Composições:</strong>{' '}
                              {el.detalhesPlasticos.destaquesComposicoes}
                            </div>
                          )}
                        </div>
                      ) : (
                        el.costumeDetails && (
                          <p className="text-[11px] text-slate-400">
                            <strong className="text-slate-300">{isFloat ? 'Conceito visual / cenografia:' : 'Composição da fantasia:'}</strong>{' '}
                            {el.visualConcept && isFloat ? el.visualConcept : el.costumeDetails}
                          </p>
                        )
                      )}
                      {el.type === 'comissao_frente' && (el.choreographyIdea || (el.characters && el.characters.length > 0)) && (
                        <div className="text-[11px] text-slate-400 space-y-0.5">
                          {el.characters && el.characters.length > 0 && (
                            <div><strong className="text-slate-300">Personagens:</strong> {el.characters.join(', ')}</div>
                          )}
                          {el.choreographyIdea && (
                            <div><strong className="text-slate-300">Proposta coreográfica:</strong> {el.choreographyIdea}</div>
                          )}
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 pt-1">
                        {el.suggestedMaterials && el.suggestedMaterials.length > 0 && (
                          <span><strong className="text-slate-300">Materiais:</strong> {el.suggestedMaterials.join(', ')}</span>
                        )}
                        {el.symbols && el.symbols.length > 0 && (
                          <span><strong className="text-slate-300">Símbolos:</strong> {el.symbols.join(', ')}</span>
                        )}
                        {el.sourceReference && (
                          <span className="italic text-slate-400">
                            <strong className="not-italic text-slate-300">Referência:</strong> {el.sourceReference}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Editor inline completo do elemento */
                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-sky-500/30 space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nome</label>
                          <input
                            type="text"
                            value={el.name}
                            onChange={(e) => handlePatchElement(el.id, { name: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Componentes</label>
                          <input
                            type="number"
                            min={1}
                            value={el.componentsCount}
                            onChange={(e) => handlePatchElement(el.id, { componentsCount: Math.max(1, Number(e.target.value) || 1) })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Setor</label>
                          <select
                            value={el.sectorNumber}
                            onChange={(e) => handlePatchElement(el.id, { sectorNumber: Number(e.target.value) })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          >
                            {script.setores.map((s) => (
                              <option key={s.sectorNumber} value={s.sectorNumber}>
                                Setor {s.sectorNumber}: {s.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Origem da Ideia</label>
                          <select
                            value={el.sourceOrigin || 'sugestao_criativa'}
                            onChange={(e) => handlePatchElement(el.id, { sourceOrigin: e.target.value as IdeaOrigin })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          >
                            <option value="pesquisa">Pesquisa</option>
                            <option value="sinopse">Sinopse</option>
                            <option value="sugestao_criativa">Sugestão criativa</option>
                          </select>
                        </div>

                        {isFloat && (
                          <div>
                            <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Dimensões</label>
                            <input
                              type="text"
                              value={el.dimensions || 'A definir'}
                              onChange={(e) => handlePatchElement(el.id, { dimensions: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">
                          Função Narrativa / Descrição do que representa
                        </label>
                        <textarea
                          rows={2}
                          value={el.description || ''}
                          onChange={(e) => handlePatchElement(el.id, { description: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">
                          {isFloat ? 'Conceito Visual / Cenografia' : 'Fantasia (cores, formas, detalhes)'}
                        </label>
                        <textarea
                          rows={2}
                          value={isFloat ? el.visualConcept || el.costumeDetails || '' : el.costumeDetails || ''}
                          onChange={(e) =>
                            handlePatchElement(
                              el.id,
                              isFloat
                                ? { visualConcept: e.target.value, costumeDetails: e.target.value }
                                : { costumeDetails: e.target.value }
                            )
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">
                            Materiais Sugeridos (separados por vírgula)
                          </label>
                          <input
                            type="text"
                            value={(el.suggestedMaterials || []).join(', ')}
                            onChange={(e) =>
                              handlePatchElement(el.id, {
                                suggestedMaterials: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean)
                              })
                            }
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">
                            Referência da Pesquisa / Sinopse
                          </label>
                          <input
                            type="text"
                            value={el.sourceReference || ''}
                            onChange={(e) => handlePatchElement(el.id, { sourceReference: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          />
                        </div>
                      </div>

                      {el.type === 'comissao_frente' && (
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">
                            Proposta Coreográfica / Ligação com a Abertura
                          </label>
                          <textarea
                            rows={2}
                            value={el.choreographyIdea || ''}
                            onChange={(e) => handlePatchElement(el.id, { choreographyIdea: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          />
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingElementId(null)}
                          className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 font-black cursor-pointer"
                        >
                          Concluir Edição
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ABA 2: SETORES NARRATIVOS (EDITAR, REORDENAR, ADICIONAR, EXCLUIR)     */}
      {/* ===================================================================== */}
      {activeSubTab === 'setores' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Organize os setores na sequência narrativa (abertura, desenvolvimento e encerramento).
            </p>
            <button
              type="button"
              onClick={handleAddSector}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Adicionar Setor</span>
            </button>
          </div>

          <div className="space-y-3">
            {script.setores.map((sec) => {
              const originBadge = getOriginBadgeStyle(sec.sourceOrigin);
              const isEditingSec = editingSectorNum === sec.sectorNumber;
              const secElementsCount = script.elements.filter(
                (e) => e.sectorNumber === sec.sectorNumber && e.reviewStatus !== 'rejeitado'
              ).length;

              return (
                <div key={sec.sectorNumber} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center">
                        {sec.sectorNumber}
                      </span>
                      <h5 className="text-sm font-black text-white">{sec.title}</h5>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] uppercase font-bold">
                        {sec.narrativeStage || 'desenvolvimento'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${originBadge.className}`}>
                        {originBadge.label}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{secElementsCount} elem.</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveSector(sec.sectorNumber, -1)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveSector(sec.sectorNumber, 1)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingSectorNum(isEditingSec ? null : sec.sectorNumber)}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-300 border border-sky-500/30 text-[11px] font-bold cursor-pointer"
                      >
                        {isEditingSec ? 'Fechar' : 'Editar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSector(sec.sectorNumber)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-800 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {!isEditingSec ? (
                    <div className="text-xs text-slate-300 space-y-1">
                      <p>{sec.themeSynopsis}</p>
                      {sec.sourceExcerpt && (
                        <p className="text-[11px] text-slate-400 italic">
                          <strong className="not-italic text-slate-300">Trecho inspirador:</strong> {sec.sourceExcerpt}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-900 border border-sky-500/30 space-y-2.5 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nome do Setor</label>
                          <input
                            type="text"
                            value={sec.title}
                            onChange={(e) => handlePatchSector(sec.sectorNumber, { title: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Etapa Narrativa</label>
                          <select
                            value={sec.narrativeStage || 'desenvolvimento'}
                            onChange={(e) =>
                              handlePatchSector(sec.sectorNumber, { narrativeStage: e.target.value as NarrativeStage })
                            }
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          >
                            <option value="abertura">Abertura</option>
                            <option value="desenvolvimento">Desenvolvimento</option>
                            <option value="encerramento">Encerramento</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Resumo da Parte da História</label>
                        <textarea
                          rows={2}
                          value={sec.themeSynopsis}
                          onChange={(e) => handlePatchSector(sec.sectorNumber, { themeSynopsis: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Origem</label>
                          <select
                            value={sec.sourceOrigin || 'sinopse'}
                            onChange={(e) =>
                              handlePatchSector(sec.sectorNumber, { sourceOrigin: e.target.value as IdeaOrigin })
                            }
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          >
                            <option value="pesquisa">Pesquisa</option>
                            <option value="sinopse">Sinopse</option>
                            <option value="sugestao_criativa">Sugestão criativa</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Referência à Sinopse ou Pesquisa</label>
                          <input
                            type="text"
                            value={sec.sourceExcerpt || ''}
                            onChange={(e) => handlePatchSector(sec.sectorNumber, { sourceExcerpt: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ABA 3: INTERPRETAÇÃO DA PESQUISA E DA SINOPSE                         */}
      {/* ===================================================================== */}
      {activeSubTab === 'interpretacao' && script.narrativeInterpretation && (
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-[10px] font-black uppercase text-amber-400">Tema Central & Mensagem</div>
            <div className="text-sm font-black text-white">{script.narrativeInterpretation.centralTheme}</div>
            <p className="text-slate-300 leading-relaxed">{script.narrativeInterpretation.centralMessage}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-[10px] font-black uppercase text-sky-400">1. Abertura</div>
              <p className="text-slate-300 leading-relaxed">{script.narrativeInterpretation.openingArc}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-[10px] font-black uppercase text-amber-400">2. Desenvolvimento</div>
              <p className="text-slate-300 leading-relaxed">{script.narrativeInterpretation.developmentArc}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-[10px] font-black uppercase text-emerald-400">3. Encerramento</div>
              <p className="text-slate-300 leading-relaxed">{script.narrativeInterpretation.closingArc}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-emerald-400">
                Referências Identificadas na Pesquisa / Sinopse
              </span>
              <span className="text-[10px] text-slate-400">
                {script.narrativeInterpretation.hasResearchSource
                  ? 'Baseado no dossiê de pesquisa anexado'
                  : 'Baseado apenas na sinopse (ideias extras marcadas como Sugestão criativa)'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div>
                <strong className="text-slate-200 block mb-1">Personagens / Figuras:</strong>
                <span className="text-slate-400">
                  {script.narrativeInterpretation.researchedReferences.characters.length > 0
                    ? script.narrativeInterpretation.researchedReferences.characters.join(' • ')
                    : 'Nenhum listado explicitamente na pesquisa.'}
                </span>
              </div>
              <div>
                <strong className="text-slate-200 block mb-1">Símbolos / Iconografia:</strong>
                <span className="text-slate-400">
                  {script.narrativeInterpretation.researchedReferences.symbols.length > 0
                    ? script.narrativeInterpretation.researchedReferences.symbols.join(' • ')
                    : 'Nenhum listado explicitamente na pesquisa.'}
                </span>
              </div>
              <div>
                <strong className="text-slate-200 block mb-1">Lugares Mencionados:</strong>
                <span className="text-slate-400">
                  {script.narrativeInterpretation.researchedReferences.places.length > 0
                    ? script.narrativeInterpretation.researchedReferences.places.join(' • ')
                    : 'Nenhum lugar específico mencionado.'}
                </span>
              </div>
              <div>
                <strong className="text-slate-200 block mb-1">Acontecimentos / Marcos:</strong>
                <span className="text-slate-400">
                  {script.narrativeInterpretation.researchedReferences.events.length > 0
                    ? script.narrativeInterpretation.researchedReferences.events.join(' • ')
                    : 'Nenhum marco temporal específico mencionado.'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Sinopse Aprovada
            </div>
            <p className="text-slate-300 whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto">
              {script.synopsis}
            </p>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ABA 4: CONFERÊNCIA DE REGULAMENTO E CONSISTÊNCIA                      */}
      {/* ===================================================================== */}
      {activeSubTab === 'regulamento' && (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            {checklistPreview.noteOnSpatialLimits}
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-white">Alertas de Regulamento ({reg.divisionLabel})</h5>
            {checklistPreview.regulationAlerts.length === 0 ? (
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Os quantitativos do roteiro estão alinhados aos parâmetros da divisão.</span>
              </div>
            ) : (
              checklistPreview.regulationAlerts.map((a) => (
                <div
                  key={a.id}
                  className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 text-amber-200 space-y-0.5"
                >
                  <div className="font-bold">{a.title}</div>
                  <div className="text-[11px] text-amber-100/80">{a.detail}</div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-white">Alertas de Ordem e Consistência</h5>
            {checklistPreview.consistencyAlerts.length === 0 ? (
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Sequência e descrições sem inconsistências detectadas.</span>
              </div>
            ) : (
              checklistPreview.consistencyAlerts.map((a) => (
                <div
                  key={a.id}
                  className="p-3 rounded-xl bg-slate-950 border border-amber-500/30 text-slate-200 space-y-0.5"
                >
                  <div className="font-bold text-amber-300">{a.title}</div>
                  <div className="text-[11px] text-slate-400">{a.detail}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Confirmação caso substitua um roteiro anterior com elementos manuais */}
      {showReplaceConfirmedPrompt && (
        <div className="p-4 rounded-xl bg-amber-950/50 border-2 border-amber-500/60 space-y-2 text-xs">
          <div className="font-black text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>Confirmar substituição de roteiro manual existente?</span>
          </div>
          <p className="text-amber-100/90">
            Já existe um roteiro confirmado com elementos manuais para "{existingConfirmedScript?.enredoTitle}". Deseja confirmar este novo roteiro para o barracão?
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowReplaceConfirmedPrompt(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-bold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => handleConfirmClick(true)}
              className="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black cursor-pointer"
            >
              Confirmar e Enviar ao Barracão
            </button>
          </div>
        </div>
      )}

      {/* Rodapé de ações: Salvar Rascunho vs Confirmar e Enviar ao Barracão */}
      <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 cursor-pointer"
            >
              Voltar
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveAsDraftClick}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{draftButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleConfirmClick(false)}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-emerald-500 to-emerald-600 hover:brightness-110 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center gap-2 cursor-pointer"
          >
            <Wrench className="w-4 h-4" />
            <span>{confirmButtonLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
