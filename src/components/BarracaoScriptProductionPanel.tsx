import React, { useState, useMemo } from 'react';
import {
  Wrench,
  Sparkles,
  Edit3,
  BookOpen,
  CheckCircle2,
  Clock,
  ClipboardList,
  Layers,
  X,
  Info,
  UserCheck,
  Calendar,
  DollarSign,
  Calculator
} from 'lucide-react';
import { School } from '../types/carnaval';
import {
  ParadeScript,
  ParadeScriptService,
  BarracaoProductionStatus,
  BarracaoFieldSource
} from '../services/paradeScriptService';
import { ParadeScriptReviewEditor, getOriginBadgeStyle } from './ParadeScriptReviewEditor';
import { AiRoteiroSuggestionsModal } from './AiRoteiroSuggestionsModal';
import { isEnredoAnnounced } from '../services/enredoLifecycleService';

interface BarracaoScriptProductionPanelProps {
  school: School;
  onUpdateSchool: (updatedSchool: School) => void;
  onOpenRoteiroModal: () => void;
  onOpenCostProjection?: () => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

export const BarracaoScriptProductionPanel: React.FC<BarracaoScriptProductionPanelProps> = ({
  school,
  onUpdateSchool,
  onOpenRoteiroModal,
  onOpenCostProjection,
  onShowMessage
}) => {
  const [editorScript, setEditorScript] = useState<ParadeScript | null>(null);
  const [showAiRoteiroModal, setShowAiRoteiroModal] = useState(false);
  const [sectorFilter, setSectorFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | BarracaoProductionStatus>('all');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const savedScript: ParadeScript | null = useMemo(() => {
    if (!school.customParadeScript) return null;
    return ParadeScriptService.normalizeParadeScript(school.customParadeScript as ParadeScript, school);
  }, [school]);

  const orderedElements = useMemo(() => {
    if (!savedScript) return [];
    return ParadeScriptService.getOrderedAvenueElements(savedScript);
  }, [savedScript]);

  const staffSuggestions = useMemo(() => {
    const list: string[] = [];
    if (school.staff?.carnavalesco?.name) list.push(`Carnavalesco(a): ${school.staff.carnavalesco.name}`);
    if (school.staff?.coreografo?.name) list.push(`Coreógrafo(a): ${school.staff.coreografo.name}`);
    if (school.staff?.mestreBateria?.name) list.push(`Mestre: ${school.staff.mestreBateria.name}`);
    if (school.staff?.harmonia?.name) list.push(`Harmonia: ${school.staff.harmonia.name}`);
    if (school.staff?.mestreSalaPortaBandeira?.name) {
      list.push(`1º Casal: ${school.staff.mestreSalaPortaBandeira.name}`);
    }
    list.push('Direção de Barracão', 'Ateliê de Fantasias', 'Equipe de Escultura', 'A definir');
    return list;
  }, [school.staff]);

  const stats = useMemo(() => {
    let planejado = 0;
    let emConstrucao = 0;
    let concluido = 0;
    let definedCostTotal = 0;
    let estimatedCostTotal = 0;

    orderedElements.forEach((el) => {
      const prod = el.barracaoProduction;
      const st = prod?.status || 'planejado';
      if (st === 'concluido') concluido++;
      else if (st === 'em_construcao') emConstrucao++;
      else planejado++;

      if (prod?.cost && prod.cost > 0) {
        if (prod.costSource === 'definido') definedCostTotal += prod.cost;
        else if (prod.costSource === 'estimativa') estimatedCostTotal += prod.cost;
      }
    });

    return {
      total: orderedElements.length,
      planejado,
      emConstrucao,
      concluido,
      definedCostTotal,
      estimatedCostTotal
    };
  }, [orderedElements]);

  const filteredElements = useMemo(() => {
    return orderedElements.filter((el) => {
      if (sectorFilter !== 'all' && el.sectorNumber !== sectorFilter) return false;
      const st = el.barracaoProduction?.status || 'planejado';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      return true;
    });
  }, [orderedElements, sectorFilter, statusFilter]);

  const persistScript = (nextScript: ParadeScript, toastMsg?: string) => {
    ParadeScriptService.clearCache(school.id);
    ParadeScriptService.registerCustomScript(school.id, nextScript);
    onUpdateSchool({
      ...school,
      customParadeScript: nextScript
    });
    if (toastMsg) {
      onShowMessage(toastMsg, 'success');
    }
  };

  const handleOpenAiRoteiro = () => {
    if (!school.currentEnredo) {
      onShowMessage('Defina ou aprove primeiro um enredo e sinopse para gerar o roteiro com IA.', 'warning');
      return;
    }
    setShowAiRoteiroModal(true);
  };

  const handleStartManualScript = () => {
    if (!school.currentEnredo) {
      onShowMessage('Defina ou aprove primeiro um enredo e sinopse para iniciar o roteiro manual.', 'warning');
      return;
    }
    const manual = ParadeScriptService.createManualScriptTemplate(
      school,
      school.currentEnredo,
      school.currentEnredo.researchDossier,
      school.division
    );
    setEditorScript(manual);
  };

  const handleUpdateProduction = (
    elementId: string,
    patch: {
      status?: BarracaoProductionStatus;
      cost?: number;
      costSource?: BarracaoFieldSource;
      deadline?: string;
      deadlineSource?: BarracaoFieldSource;
      responsible?: string;
      notes?: string;
    }
  ) => {
    if (!savedScript) return;
    const updated = ParadeScriptService.updateBarracaoElementProduction(savedScript, elementId, patch);
    persistScript(updated);
  };

  const getStatusBadge = (status: BarracaoProductionStatus) => {
    if (status === 'concluido') {
      return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
    }
    if (status === 'em_construcao') {
      return 'bg-sky-500/20 text-sky-300 border border-sky-500/40';
    }
    return 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
  };

  return (
    <div className="bg-slate-900/90 border-2 border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
      {/* Cabeçalho */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black uppercase">
              Roteiro de Desfile no Barracão
            </span>
            {savedScript && (
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  savedScript.status === 'confirmado'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {savedScript.status === 'confirmado' ? 'Confirmado no Barracão' : 'Rascunho Salvo'}
              </span>
            )}
            {school.currentEnredo?.title && (
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  isEnredoAnnounced(school)
                    ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-amber-300 border border-amber-500/30'
                }`}
              >
                {isEnredoAnnounced(school)
                  ? 'Roteiro Público (Enredo Anunciado)'
                  : 'Uso Interno • Público após Anúncio'}
              </span>
            )}
          </div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-400" />
            <span>Planejamento de Produção por Setor e Elemento</span>
          </h3>
          <p className="text-xs text-slate-400">
            Transforme a pesquisa e a sinopse aprovadas em roteiro revisado e acompanhe a produção de cada ala, fantasia, tripé e alegoria sem sobrescrever custos já salvos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedScript ? (
            <>
              <button
                type="button"
                onClick={handleOpenAiRoteiro}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sugestões de Roteiro com IA</span>
              </button>
              <button
                type="button"
                onClick={() => setEditorScript(savedScript)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{savedScript.status === 'rascunho' ? 'Revisar Rascunho' : 'Editar Manualmente'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenRoteiroModal}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Ver Livro Abre-Alas</span>
              </button>
              {onOpenCostProjection && (
                <button
                  type="button"
                  onClick={onOpenCostProjection}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Projeção Financeira</span>
                </button>
              )}
            </>
          ) : school.currentEnredo ? (
            <>
              <button
                type="button"
                onClick={handleOpenAiRoteiro}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Sugestões de Roteiro com IA</span>
              </button>
              <button
                type="button"
                onClick={handleStartManualScript}
                className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Criar Manualmente</span>
              </button>
            </>
          ) : null}
        </div>
      </div>

      {/* Estado 1: Nenhum roteiro criado ainda */}
      {!savedScript && (
        <div className="p-5 rounded-xl bg-slate-950/70 border border-dashed border-slate-700 space-y-2 text-xs text-slate-300">
          <div className="font-bold text-white flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-amber-400" />
            <span>
              {school.currentEnredo
                ? `Sinopse aprovada pronta: "${school.currentEnredo.title}"`
                : 'Aguardando aprovação de um enredo e sinopse'}
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            {school.currentEnredo
              ? 'Clique em "Sugestões de Roteiro com IA" para receber 3 concepções completas do Livro Abre-Alas alinhadas ao regulamento da sua divisão, ou escolha "Criar Manualmente".'
              : 'Escolha ou crie um enredo acima para gerar o roteiro narrativo do desfile e planejar cada elemento no barracão.'}
          </p>
        </div>
      )}

      {/* Estado 2: Rascunho salvo aguardando confirmação */}
      {savedScript && savedScript.status === 'rascunho' && (
        <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="font-black text-amber-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Roteiro salvo como rascunho — ainda não enviado para produção no barracão</span>
            </div>
            <p className="text-amber-100/80">
              "{savedScript.enredoTitle}" possui {savedScript.setores.length} setores e {orderedElements.length} elementos ativos em revisão. Confirme o roteiro para abrir os cartões de produção no barracão.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditorScript(savedScript)}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black whitespace-nowrap cursor-pointer"
          >
            Revisar & Confirmar
          </button>
        </div>
      )}

      {/* Estado 3: Roteiro Confirmado — Quadro de Produção no Barracão */}
      {savedScript && savedScript.status === 'confirmado' && (
        <div className="space-y-4">
          {/* Resumo KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Itens no Roteiro</span>
              <strong className="text-lg font-black text-white font-mono">{stats.total}</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30">
              <span className="text-[10px] text-amber-400 uppercase font-bold block">Planejados</span>
              <strong className="text-lg font-black text-amber-300 font-mono">{stats.planejado}</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-sky-500/30">
              <span className="text-[10px] text-sky-400 uppercase font-bold block">Em Construção</span>
              <strong className="text-lg font-black text-sky-300 font-mono">{stats.emConstrucao}</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/30">
              <span className="text-[10px] text-emerald-400 uppercase font-bold block">Concluídos</span>
              <strong className="text-lg font-black text-emerald-300 font-mono">{stats.concluido}</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Custo (Def. / Est.)</span>
              <div className="text-[11px] font-mono text-emerald-300 font-bold">
                Def: R$ {stats.definedCostTotal.toLocaleString('pt-BR')}
              </div>
              <div className="text-[10px] font-mono text-amber-300">
                Est: R$ {stats.estimatedCostTotal.toLocaleString('pt-BR')}
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
            <span>
              Nenhum item é marcado como concluído automaticamente. Valores marcados como <strong className="text-amber-300">Estimativa</strong> são apenas referência indicativa editável pelo jogador e não descontam do caixa nem alteram a apuração automaticamente.
            </span>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="all">Todos os Setores ({savedScript.setores.length})</option>
                {savedScript.setores.map((s) => (
                  <option key={s.sectorNumber} value={s.sectorNumber}>
                    Setor {s.sectorNumber}: {s.title.slice(0, 36)}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="all">Todas as Situações</option>
                <option value="planejado">Planejado</option>
                <option value="em_construcao">Em construção</option>
                <option value="concluido">Concluído</option>
              </select>
            </div>

            <span className="text-[11px] text-slate-400 font-mono">
              Exibindo {filteredElements.length} de {orderedElements.length} itens na ordem do desfile
            </span>
          </div>

          {/* Lista de Itens de Produção vinculados ao Setor & Elemento */}
          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {filteredElements.map((el) => {
              const prod = el.barracaoProduction || {
                status: 'planejado' as BarracaoProductionStatus,
                costSource: 'a_definir' as BarracaoFieldSource,
                deadlineSource: 'a_definir' as BarracaoFieldSource,
                responsible: ParadeScriptService.getDefaultResponsibleForElement(el.type, school)
              };
              const originBadge = getOriginBadgeStyle(el.sourceOrigin);
              const isExpanded = expandedItemId === el.id;
              const isFloat =
                el.isAllegoryOrTripod ||
                el.type === 'abre_alas' ||
                el.type === 'alegoria' ||
                el.type === 'tripe' ||
                el.type === 'apoteose';

              return (
                <div
                  key={el.id}
                  className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 hover:border-slate-700 transition space-y-2.5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-mono font-black">
                          #{el.orderNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-bold flex items-center gap-1">
                          <Layers className="w-2.5 h-2.5" /> Setor {el.sectorNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 font-bold">
                          {el.categoryLabel}
                        </span>
                        <span className={`px-2 py-0.5 rounded font-bold ${originBadge.className}`}>
                          {originBadge.label}
                        </span>
                        {isFloat && (
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                            Dimensões: {el.dimensions || 'A definir'}
                          </span>
                        )}
                      </div>

                      <div className="text-xs sm:text-sm font-black text-white">{el.name}</div>
                      <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                        <span className="flex items-center gap-1">
                          <UserCheck className="w-3 h-3 text-slate-500" />
                          <span>{prod.responsible || 'Responsável a definir'}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3 text-slate-500" />
                          <span>
                            {prod.costSource === 'a_definir' || !prod.cost
                              ? 'Custo: A definir'
                              : `R$ ${prod.cost.toLocaleString('pt-BR')} (${prod.costSource === 'estimativa' ? 'Estimativa' : 'Definido'})`}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          <span>
                            {prod.deadlineSource === 'a_definir' || !prod.deadline
                              ? 'Prazo: A definir'
                              : `${prod.deadline} (${prod.deadlineSource === 'estimativa' ? 'Estimativa' : 'Definido'})`}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Controle rápido de situação + botão de detalhes */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <select
                        aria-label={`Situação de ${el.name}`}
                        value={prod.status}
                        onChange={(e) =>
                          handleUpdateProduction(el.id, { status: e.target.value as BarracaoProductionStatus })
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black cursor-pointer ${getStatusBadge(prod.status)}`}
                      >
                        <option value="planejado" className="bg-slate-900 text-amber-300">
                          Planejado
                        </option>
                        <option value="em_construcao" className="bg-slate-900 text-sky-300">
                          Em construção
                        </option>
                        <option value="concluido" className="bg-slate-900 text-emerald-300">
                          Concluído
                        </option>
                      </select>

                      <button
                        type="button"
                        onClick={() => setExpandedItemId(isExpanded ? null : el.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-[11px] font-bold cursor-pointer"
                      >
                        {isExpanded ? 'Fechar' : 'Planejar'}
                      </button>
                    </div>
                  </div>

                  {/* Painel expandido para editar Custo, Prazo, Responsável e Notas */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-slate-400 font-bold uppercase">
                          Custo (R$) & Tipo
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="number"
                            min={0}
                            step={500}
                            value={prod.cost ?? ''}
                            placeholder="A definir"
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw === '') {
                                handleUpdateProduction(el.id, { cost: undefined, costSource: 'a_definir' });
                              } else {
                                handleUpdateProduction(el.id, {
                                  cost: Math.max(0, Number(raw) || 0),
                                  costSource: 'definido'
                                });
                              }
                            }}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono"
                          />
                          <select
                            value={prod.costSource}
                            onChange={(e) => {
                              const src = e.target.value as BarracaoFieldSource;
                              handleUpdateProduction(el.id, {
                                costSource: src,
                                cost: src === 'a_definir' ? undefined : prod.cost
                              });
                            }}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-slate-200"
                          >
                            <option value="definido">Definido</option>
                            <option value="estimativa">Estimativa</option>
                            <option value="a_definir">A definir</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-slate-400 font-bold uppercase">
                          Prazo & Tipo
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={prod.deadline || ''}
                            placeholder="Ex: 15/Jan"
                            onChange={(e) =>
                              handleUpdateProduction(el.id, {
                                deadline: e.target.value,
                                deadlineSource: e.target.value.trim() ? 'definido' : 'a_definir'
                              })
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                          />
                          <select
                            value={prod.deadlineSource}
                            onChange={(e) =>
                              handleUpdateProduction(el.id, {
                                deadlineSource: e.target.value as BarracaoFieldSource,
                                deadline: e.target.value === 'a_definir' ? '' : prod.deadline
                              })
                            }
                            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-slate-200"
                          >
                            <option value="definido">Definido</option>
                            <option value="estimativa">Estimativa</option>
                            <option value="a_definir">A definir</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-slate-400 font-bold uppercase">
                          Responsável (Equipe / Ateliê)
                        </label>
                        <input
                          type="text"
                          list={`staff-list-${school.id}`}
                          value={prod.responsible || ''}
                          placeholder="Responsável no barracão"
                          onChange={(e) => handleUpdateProduction(el.id, { responsible: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                        />
                        <datalist id={`staff-list-${school.id}`}>
                          {staffSuggestions.map((s) => (
                            <option key={s} value={s} />
                          ))}
                        </datalist>
                      </div>

                      <div className="sm:col-span-3 space-y-1">
                        <label className="block text-[10px] text-slate-400 font-bold uppercase">
                          Observações de Produção / Vínculo com o Roteiro
                        </label>
                        <input
                          type="text"
                          value={prod.notes || ''}
                          placeholder="Ex: Compra de ferragens pendente, protótipo aprovado pelo carnavalesco..."
                          onChange={(e) => handleUpdateProduction(el.id, { notes: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal de Revisão e Edição do Roteiro */}
      {editorScript && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Revisão do Roteiro de Desfile
                </span>
                <h3 className="text-base sm:text-lg font-black text-white mt-1">
                  {editorScript.enredoTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditorScript(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <ParadeScriptReviewEditor
                school={school}
                initialScript={editorScript}
                existingConfirmedScript={savedScript}
                researchDossier={school.currentEnredo?.researchDossier}
                onSaveDraft={(draft) => {
                  persistScript(draft, 'Roteiro salvo como rascunho. Você pode continuar editando quando quiser.');
                  setEditorScript(null);
                }}
                onConfirmScript={(confirmed) => {
                  persistScript(
                    confirmed,
                    'Roteiro confirmado e enviado ao barracão! Todos os elementos aceitos estão prontos para planejamento e produção.'
                  );
                  setEditorScript(null);
                }}
                onCancel={() => setEditorScript(null)}
              />
            </div>
          </div>
        </div>
      )}
      {/* Curadoria de Sugestões de Roteiro com IA */}
      {showAiRoteiroModal && (
        <AiRoteiroSuggestionsModal
          school={school}
          division={school.division}
          onApplyScript={(nextScript, conceptTitle) => {
            persistScript(
              nextScript,
              `Roteiro "${conceptTitle}" adotado no Livro Abre-Alas e pronto para produção no Barracão!`
            );
          }}
          onSendToManualEditor={(draftScript) => {
            setEditorScript(draftScript);
          }}
          onClose={() => setShowAiRoteiroModal(false)}
        />
      )}
    </div>
  );
};
