import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Box,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Drum,
  Edit3,
  ExternalLink,
  Feather,
  Flag,
  Layers,
  MapPin,
  Music,
  Palette,
  Scroll,
  Search,
  Sparkles,
  Users,
  Wrench,
  X
} from 'lucide-react';
import { DivisionId, School } from '../types/carnaval';
import {
  BarracaoProductionStatus,
  ParadeElementType,
  ParadeScript,
  ParadeScriptElement,
  ParadeScriptService
} from '../services/paradeScriptService';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';
import { VenueEconomyService } from '../services/venueEconomyService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { AiRoteiroSuggestionsModal } from './AiRoteiroSuggestionsModal';
import { ParadeScriptReviewEditor } from './ParadeScriptReviewEditor';

export type LivroAbreAlasCategoryFilter =
  | 'all'
  | 'alegorias'
  | 'tripes'
  | 'alas_fantasias'
  | 'segmentos';

interface LivroAbreAlasInteractiveViewerProps {
  school: School;
  division?: DivisionId;
  context: 'barracao' | 'ensaios';
  initialElementId?: string | null;
  onUpdateSchool: (updatedSchool: School) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  onOpenFullModal?: () => void;
  onOpenAlegorias3D?: () => void;
  onNavigateToBarracao?: () => void;
  onJumpToRehearsals?: () => void;
}

const isAllegoryType = (type: ParadeElementType) =>
  type === 'abre_alas' || type === 'alegoria' || type === 'apoteose';

const isTripodType = (type: ParadeElementType) => type === 'tripe';

const isAlaOrCostumeType = (type: ParadeElementType) =>
  type === 'ala' ||
  type === 'baianas' ||
  type === 'passistas' ||
  type === 'velha_guarda' ||
  type === 'musa_destaque_chao';

const isSegmentType = (type: ParadeElementType) =>
  type === 'comissao_frente' || type === 'casal_mspb' || type === 'bateria';

export const LivroAbreAlasInteractiveViewer: React.FC<LivroAbreAlasInteractiveViewerProps> = ({
  school,
  division,
  context,
  initialElementId,
  onUpdateSchool,
  onShowMessage,
  onOpenFullModal,
  onOpenAlegorias3D,
  onNavigateToBarracao,
  onJumpToRehearsals
}) => {
  const effectiveDiv = division || school.division;
  const reg = DIVISION_REGULATIONS[effectiveDiv];
  const venue = VenueEconomyService.getVenueProfile(effectiveDiv);
  const governingBody = reg?.governingBody || 'LIESA';

  const [selectedSector, setSelectedSector] = useState<number | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<LivroAbreAlasCategoryFilter>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    initialElementId || null
  );
  const [showAiModal, setShowAiModal] = useState<boolean>(false);
  const [manualEditorScript, setManualEditorScript] = useState<ParadeScript | null>(null);

  const script = useMemo(
    () => ParadeScriptService.getOrGenerateParadeScript(school, effectiveDiv),
    [school, effectiveDiv]
  );

  const savedCustomScript = useMemo(() => {
    if (!school.customParadeScript) return null;
    return ParadeScriptService.normalizeParadeScript(
      school.customParadeScript as ParadeScript,
      school
    );
  }, [school]);

  const orderedElements = useMemo(
    () => ParadeScriptService.getOrderedAvenueElements(script),
    [script]
  );

  const counts = useMemo(() => {
    let alegorias = 0;
    let tripes = 0;
    let alasFantasias = 0;
    let segmentos = 0;
    let concluidos = 0;
    let emConstrucao = 0;

    orderedElements.forEach((el) => {
      if (isAllegoryType(el.type)) alegorias++;
      else if (isTripodType(el.type)) tripes++;
      else if (isAlaOrCostumeType(el.type)) alasFantasias++;
      else if (isSegmentType(el.type)) segmentos++;

      const st = el.barracaoProduction?.status;
      if (st === 'concluido') concluidos++;
      else if (st === 'em_construcao') emConstrucao++;
    });

    return {
      total: orderedElements.length,
      alegorias,
      tripes,
      alasFantasias,
      segmentos,
      concluidos,
      emConstrucao
    };
  }, [orderedElements]);

  const consolidatedPalette = useMemo(() => {
    const hexes = new Set<string>();
    orderedElements.forEach((el) => {
      (el.detalhesPlasticos?.paletaCores || []).forEach((hex) => {
        if (/^#[0-9a-fA-F]{3,8}$/.test(hex) && hexes.size < 6) {
          hexes.add(hex);
        }
      });
    });
    if (hexes.size === 0) {
      if (school.colors?.primary) hexes.add(school.colors.primary);
      if (school.colors?.secondary) hexes.add(school.colors.secondary);
    }
    return Array.from(hexes);
  }, [orderedElements, school.colors]);

  const filteredElements = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return orderedElements.filter((el) => {
      if (selectedSector !== 'all' && el.sectorNumber !== selectedSector) return false;
      if (categoryFilter === 'alegorias' && !isAllegoryType(el.type)) return false;
      if (categoryFilter === 'tripes' && !isTripodType(el.type)) return false;
      if (categoryFilter === 'alas_fantasias' && !isAlaOrCostumeType(el.type)) return false;
      if (categoryFilter === 'segmentos' && !isSegmentType(el.type)) return false;

      if (q) {
        return (
          el.name.toLowerCase().includes(q) ||
          el.categoryLabel.toLowerCase().includes(q) ||
          (el.defesaEnredo?.toLowerCase().includes(q) ?? false) ||
          (el.description?.toLowerCase().includes(q) ?? false) ||
          (el.costumeDetails?.toLowerCase().includes(q) ?? false) ||
          (el.detalhesPlasticos?.esculturas?.toLowerCase().includes(q) ?? false) ||
          (el.detalhesPlasticos?.estruturaFantasia?.toLowerCase().includes(q) ?? false) ||
          (el.detalhesPlasticos?.significadoSimbolico?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [orderedElements, selectedSector, categoryFilter, searchTerm]);

  useEffect(() => {
    if (initialElementId && orderedElements.some((el) => el.id === initialElementId)) {
      setSelectedElementId(initialElementId);
    }
  }, [initialElementId, orderedElements]);

  useEffect(() => {
    if (filteredElements.length === 0) {
      setSelectedElementId(null);
      return;
    }
    if (!selectedElementId || !filteredElements.some((el) => el.id === selectedElementId)) {
      setSelectedElementId(filteredElements[0].id);
    }
  }, [filteredElements, selectedElementId]);

  const selectedIndex = useMemo(() => {
    if (!selectedElementId) return -1;
    return filteredElements.findIndex((el) => el.id === selectedElementId);
  }, [filteredElements, selectedElementId]);

  const selectedElement: ParadeScriptElement | null =
    selectedIndex >= 0 ? filteredElements[selectedIndex] : null;

  const selectedSectorObj = useMemo(() => {
    if (!selectedElement) return null;
    return (
      script.setores.find((s) => s.sectorNumber === selectedElement.sectorNumber) || null
    );
  }, [script.setores, selectedElement]);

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

  const handleQuickProductionUpdate = (
    elementId: string,
    patch: {
      status?: BarracaoProductionStatus;
      responsible?: string;
      notes?: string;
    }
  ) => {
    const baseScript: ParadeScript = savedCustomScript || {
      ...script,
      status: 'confirmado',
      confirmedAt: new Date().toISOString()
    };
    const updated = ParadeScriptService.updateBarracaoElementProduction(
      baseScript,
      elementId,
      patch
    );
    persistScript(updated);
  };

  const getCategoryTextTone = (type: ParadeElementType) => {
    if (isAllegoryType(type)) return 'text-amber-400';
    if (isTripodType(type)) return 'text-yellow-300';
    if (type === 'comissao_frente') return 'text-purple-300';
    if (type === 'casal_mspb') return 'text-sky-300';
    if (type === 'bateria') return 'text-rose-400';
    if (type === 'baianas') return 'text-pink-300';
    if (type === 'velha_guarda') return 'text-emerald-300';
    return 'text-slate-400';
  };

  const getProductionTone = (status?: BarracaoProductionStatus) => {
    if (status === 'concluido') return { label: 'Concluído', cls: 'text-emerald-400' };
    if (status === 'em_construcao') return { label: 'Em construção', cls: 'text-sky-400' };
    return { label: 'Planejado', cls: 'text-amber-400' };
  };

  const getStageLabel = (stage?: string, idx?: number, total?: number) => {
    if (stage === 'abertura' || idx === 0) return 'Abertura';
    if (stage === 'encerramento' || (total && idx === total - 1)) return 'Apoteose';
    return 'Desenvolvimento';
  };

  const crownedSambaLyrics =
    school.sambaDispute?.championFullLyrics ||
    script.fichaSambaEnredo?.letra ||
    '';

  const crownedSambaRefrain =
    school.sambaDispute?.championRefrain ||
    (school.sambaDispute?.championSections || []).find((s) => s.kind === 'refrao_principal')
      ?.lines?.join(' / ') ||
    '';

  const handleStepPage = (delta: -1 | 1) => {
    if (filteredElements.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + filteredElements.length) % filteredElements.length;
    setSelectedElementId(filteredElements[nextIdx].id);
  };

  return (
    <section
      aria-label="Livro Abre-Alas Interativo"
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"
    >
      {/* Editorial Header */}
      <div
        className="px-5 py-5 sm:px-6 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{
          background: `linear-gradient(125deg, ${school.colors.primary}20 0%, #0f172a 58%, #020617 100%)`
        }}
      >
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
            <span className="font-bold text-amber-400">Livro Abre-Alas Interativo</span>
            <span aria-hidden="true">·</span>
            <span>{governingBody}</span>
            <span aria-hidden="true">·</span>
            <span>{script.divisionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-500" />
              {venue.shortName}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
            {cleanSchoolName(school)} — "{script.enredoTitle}"
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 tabular-nums">
            <span>
              {counts.total} fichas no cortejo · {counts.alegorias} alegorias
              {counts.tripes > 0 ? ` · ${counts.tripes} tripés` : ''} · {counts.alasFantasias} alas
              e fantasias
            </span>
            {context === 'barracao' && (
              <>
                <span aria-hidden="true" className="text-slate-700">
                  |
                </span>
                <span>
                  Barracão:{' '}
                  <strong className="text-emerald-400">{counts.concluidos}</strong> concluídos ·{' '}
                  <strong className="text-sky-400">{counts.emConstrucao}</strong> em obra
                </span>
              </>
            )}
            {consolidatedPalette.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-slate-500" />
                {consolidatedPalette.map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    className="w-3 h-3 rounded-full border border-white/20 inline-block"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (!school.currentEnredo) {
                onShowMessage(
                  'Defina primeiro um enredo no Barracão para gerar sugestões de roteiro com IA.',
                  'warning'
                );
                return;
              }
              setShowAiModal(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sugestões com IA</span>
          </button>

          <button
            type="button"
            onClick={() => setManualEditorScript(script)}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editar Roteiro</span>
          </button>

          {onOpenFullModal && (
            <button
              type="button"
              onClick={onOpenFullModal}
              className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-slate-800 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Edição Completa</span>
            </button>
          )}
        </div>
      </div>

      {/* Sector Journey & Category Filter Bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-slate-800 bg-slate-950/70 space-y-3.5">
        {/* 4-Sector Avenue Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => setSelectedSector('all')}
            className={`text-left px-3 py-2.5 rounded-xl border transition cursor-pointer ${
              selectedSector === 'all'
                ? 'bg-slate-900 border-amber-400 text-white'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div className="text-[11px] font-bold text-amber-400">Cortejo Integral</div>
            <div className="text-xs font-bold text-white truncate mt-0.5">Todos os Setores</div>
            <div className="text-[11px] text-slate-500 tabular-nums mt-0.5">
              {orderedElements.length} fichas
            </div>
          </button>

          {script.setores.map((sec, idx) => {
            const active = selectedSector === sec.sectorNumber;
            const secCount = orderedElements.filter(
              (el) => el.sectorNumber === sec.sectorNumber
            ).length;
            const cleanTitle = sec.title
              .replace(/^\d+º\s*Setor\s*[-–—:]\s*/i, '')
              .replace(/["“”]/g, '');

            return (
              <button
                key={sec.sectorNumber}
                type="button"
                onClick={() => setSelectedSector(active ? 'all' : sec.sectorNumber)}
                className={`text-left px-3 py-2.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] tabular-nums">
                  <span className="font-bold text-amber-400">Setor 0{sec.sectorNumber}</span>
                  <span className="text-slate-500">
                    {getStageLabel(sec.narrativeStage, idx, script.setores.length)}
                  </span>
                </div>
                <div className="text-xs font-bold text-white truncate mt-0.5">{cleanTitle}</div>
                <div className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                  {secCount} fichas
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto scrollbar-none">
            {(
              [
                { id: 'all', label: `Tudo (${counts.total})` },
                { id: 'alegorias', label: `Alegorias (${counts.alegorias})` },
                { id: 'tripes', label: `Tripés (${counts.tripes})` },
                { id: 'alas_fantasias', label: `Alas & Fantasias (${counts.alasFantasias})` },
                { id: 'segmentos', label: `Segmentos (${counts.segmentos})` }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap tabular-nums ${
                  categoryFilter === tab.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative md:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar ficha, fantasia ou alegoria..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Master-Detail Book Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Page: Parade Sequence Index */}
        <div className="lg:col-span-5 bg-slate-950/60 flex flex-col">
          <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Scroll className="w-3.5 h-3.5 text-amber-400" />
              Ordem Oficial na Avenida
            </span>
            <span>{filteredElements.length} exibidas</span>
          </div>

          <div className="max-h-[560px] overflow-y-auto divide-y divide-slate-800/70">
            {filteredElements.length === 0 ? (
              <div className="p-8 text-center space-y-2 text-xs text-slate-400">
                <p className="font-semibold text-slate-300">
                  {categoryFilter === 'tripes' && counts.tripes === 0
                    ? `Nenhum tripé configurado para ${script.divisionLabel}.`
                    : 'Nenhuma ficha encontrada com este filtro.'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {categoryFilter === 'tripes' && counts.tripes === 0
                    ? `O regulamento da ${governingBody} permite até ${reg?.rules?.tripes?.max ?? 0} tripé(s) nesta divisão. Ajuste a composição no Barracão se desejar incluí-los.`
                    : 'Limpe a busca ou selecione outro setor para ver todas as fichas.'}
                </p>
              </div>
            ) : (
              filteredElements.map((el) => {
                const isSelected = el.id === selectedElementId;
                const prod = getProductionTone(el.barracaoProduction?.status);

                return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => setSelectedElementId(el.id)}
                    className={`w-full text-left px-5 py-3.5 transition cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : 'hover:bg-slate-900/50 text-slate-300'
                    }`}
                  >
                    <div className="min-w-0 space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] tabular-nums">
                        <span
                          className={`font-mono font-bold ${
                            isSelected ? 'text-amber-400' : 'text-slate-500'
                          }`}
                        >
                          #{String(el.orderNumber).padStart(2, '0')}
                        </span>
                        <span className={`font-semibold ${getCategoryTextTone(el.type)}`}>
                          {el.categoryLabel}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-500">Setor 0{el.sectorNumber}</span>
                      </div>

                      <div
                        className={`text-xs sm:text-sm font-bold leading-snug ${
                          isSelected ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {el.name}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500 tabular-nums">
                        {el.componentsCount > 0 && <span>{el.componentsCount} componentes</span>}
                        {el.isAllegoryOrTripod && el.dimensions && (
                          <>
                            {el.componentsCount > 0 && <span aria-hidden="true">·</span>}
                            <span className="font-mono">{el.dimensions}</span>
                          </>
                        )}
                        {context === 'barracao' && el.barracaoProduction && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${prod.cls}`}>{prod.label}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-amber-400 translate-x-0.5' : 'text-slate-600'
                      }`}
                    />
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Page: Selected Ficha Detail Spread */}
        <div className="lg:col-span-7 bg-slate-900/40 flex flex-col justify-between min-h-[560px]">
          {!selectedElement ? (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
              <BookOpen className="w-8 h-8 text-slate-600" />
              <div className="text-sm font-bold text-slate-300">
                Selecione uma ficha do cortejo ao lado
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Explore o detalhamento completo de esculturas, chassis, fantasias, adereços,
                comissão de frente e bossas da bateria do Livro Abre-Alas.
              </p>
            </div>
          ) : (
            <>
              <div className="p-5 sm:p-6 space-y-5 flex-1">
                {/* Ficha Top Bar & Page Flipper */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs tabular-nums">
                      <span className="font-mono font-bold text-amber-400">
                        Posição #{String(selectedElement.orderNumber).padStart(2, '0')}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className={`font-bold ${getCategoryTextTone(selectedElement.type)}`}>
                        {selectedElement.categoryLabel}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-400">
                        Setor 0{selectedElement.sectorNumber}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-black text-white leading-snug">
                      {selectedElement.name}
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 tabular-nums">
                      {selectedElement.componentsCount > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-500" />
                          {selectedElement.componentsCount} desfilantes
                        </span>
                      )}
                      {selectedElement.isAllegoryOrTripod && selectedElement.dimensions && (
                        <span className="font-mono text-slate-300">
                          Dimensões: {selectedElement.dimensions}
                        </span>
                      )}
                      {selectedElement.highlightPeople && (
                        <span>Destaque: {selectedElement.highlightPeople}</span>
                      )}
                    </div>
                  </div>

                  {/* Page Flipper */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11px] font-mono text-slate-500 mr-1 tabular-nums">
                      Ficha {String(selectedIndex + 1).padStart(2, '0')}/
                      {String(filteredElements.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStepPage(-1)}
                      disabled={filteredElements.length <= 1}
                      className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition cursor-pointer"
                      aria-label="Ficha anterior"
                      title="Ficha anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepPage(1)}
                      disabled={filteredElements.length <= 1}
                      className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition cursor-pointer"
                      aria-label="Próxima ficha"
                      title="Próxima ficha"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Sector Context Note */}
                {selectedSectorObj && (
                  <div className="text-xs text-slate-400 leading-relaxed flex items-start gap-2">
                    <Compass className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-200">
                        {selectedSectorObj.title}:{' '}
                      </span>
                      <span>
                        {selectedSectorObj.themeSynopsis || selectedSectorObj.resumoConceitual}
                      </span>
                    </div>
                  </div>
                )}

                {/* Defesa no Enredo & Simbolismo */}
                <div className="space-y-2">
                  <h5 className="text-xs font-bold text-amber-400">
                    Defesa Artística no Enredo
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-serif">
                    {selectedElement.defesaEnredo || selectedElement.description}
                  </p>
                  {selectedElement.detalhesPlasticos?.significadoSimbolico &&
                    selectedElement.detalhesPlasticos.significadoSimbolico !==
                      selectedElement.defesaEnredo && (
                      <p className="text-xs text-slate-400 leading-relaxed">
                        <strong className="text-slate-300">Significado simbólico:</strong>{' '}
                        {selectedElement.detalhesPlasticos.significadoSimbolico}
                      </p>
                    )}
                </div>

                {/* Specialized Blueprint by Element Type */}
                {/* 1. ALEGORIA / ABRE-ALAS / APOTEOSE / TRIPÉ */}
                {(selectedElement.isAllegoryOrTripod ||
                  isAllegoryType(selectedElement.type) ||
                  isTripodType(selectedElement.type)) && (
                  <div className="space-y-3 pt-3 border-t border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          {isTripodType(selectedElement.type)
                            ? 'Ficha Cenográfica do Tripé'
                            : 'Ficha Plástica & Arquitetura da Alegoria'}
                        </span>
                      </h5>

                      {context === 'barracao' &&
                        onOpenAlegorias3D &&
                        isAllegoryType(selectedElement.type) && (
                          <button
                            type="button"
                            onClick={onOpenAlegorias3D}
                            className="text-xs font-bold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Box className="w-3.5 h-3.5" />
                            <span>Ver Maquete 3D</span>
                          </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {selectedElement.detalhesPlasticos?.esculturas && (
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Esculturas & Formas
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedElement.detalhesPlasticos.esculturas}
                          </p>
                        </div>
                      )}

                      {selectedElement.detalhesPlasticos?.chassiOuModulos && (
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Arquitetura Cênica & Chassi
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedElement.detalhesPlasticos.chassiOuModulos}
                          </p>
                        </div>
                      )}

                      {selectedElement.detalhesPlasticos?.aderecos && (
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Adereços & Acabamentos
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedElement.detalhesPlasticos.aderecos}
                          </p>
                        </div>
                      )}

                      {selectedElement.detalhesPlasticos?.iluminacaoEEfeitos && (
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                          <div className="text-[11px] font-bold text-slate-400">
                            Iluminação & Efeitos Cênicos
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedElement.detalhesPlasticos.iluminacaoEEfeitos}
                          </p>
                        </div>
                      )}

                      {!selectedElement.detalhesPlasticos?.esculturas &&
                        selectedElement.costumeDetails && (
                          <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                            <div className="text-[11px] font-bold text-slate-400">
                              Concepção Plástica & Cenografia
                            </div>
                            <p className="text-slate-200 leading-relaxed">
                              {selectedElement.costumeDetails}
                            </p>
                          </div>
                        )}
                    </div>

                    {selectedElement.detalhesPlasticos?.destaquesComposicoes && (
                      <div className="text-xs text-slate-300 leading-relaxed">
                        <strong className="text-amber-400">Destaques & Composições:</strong>{' '}
                        {selectedElement.detalhesPlasticos.destaquesComposicoes}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. ALAS, BAIANAS, PASSISTAS, VELHA GUARDA & FANTASIAS */}
                {!selectedElement.isAllegoryOrTripod &&
                  !isAllegoryType(selectedElement.type) &&
                  !isTripodType(selectedElement.type) && (
                    <div className="space-y-3 pt-3 border-t border-slate-800">
                      <h5 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Feather className="w-3.5 h-3.5" />
                        <span>Ficha de Fantasia, Figurino & Adereços</span>
                      </h5>

                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                        {(selectedElement.detalhesPlasticos?.estruturaFantasia ||
                          selectedElement.costumeDetails) && (
                          <p className="text-slate-200 leading-relaxed">
                            {selectedElement.detalhesPlasticos?.estruturaFantasia ||
                              selectedElement.costumeDetails}
                          </p>
                        )}

                        {selectedElement.detalhesPlasticos?.aderecos && (
                          <p className="text-slate-300 pt-2 border-t border-slate-800/80">
                            <strong className="text-slate-200">Adereços de mão e cabeça:</strong>{' '}
                            {selectedElement.detalhesPlasticos.aderecos}
                          </p>
                        )}

                        {selectedElement.detalhesPlasticos?.destaquesComposicoes && (
                          <p className="text-slate-300 pt-2 border-t border-slate-800/80">
                            <strong className="text-slate-200">Guardiões & Composições:</strong>{' '}
                            {selectedElement.detalhesPlasticos.destaquesComposicoes}
                          </p>
                        )}

                        {selectedElement.detalhesPlasticos?.iluminacaoEEfeitos && (
                          <p className="text-slate-300 pt-2 border-t border-slate-800/80">
                            <strong className="text-slate-200">Efeitos Cênicos:</strong>{' '}
                            {selectedElement.detalhesPlasticos.iluminacaoEEfeitos}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                {/* 3. COMISSÃO DE FRENTE: 3 ATOS COREOGRÁFICOS */}
                {selectedElement.type === 'comissao_frente' && script.fichaComissaoFrente && (
                  <div className="space-y-2.5 pt-3 border-t border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-purple-300 flex items-center gap-1.5">
                        <Crown className="w-3.5 h-3.5" />
                        Atos Coreográficos — {script.fichaComissaoFrente.coreografo}
                      </span>
                      <span className="text-slate-400">
                        {script.fichaComissaoFrente.elementoCenografico}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {script.fichaComissaoFrente.atos.map((ato, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                        >
                          <div className="text-[11px] font-bold text-amber-300">{ato.ato}</div>
                          <p className="text-[11px] text-slate-300 leading-snug">{ato.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. BATERIA: BOSSAS, SINAIS & INSTRUMENTOS */}
                {selectedElement.type === 'bateria' && script.fichaBateria && (
                  <div className="space-y-3 pt-3 border-t border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-rose-400 flex items-center gap-1.5">
                        <Drum className="w-3.5 h-3.5" />
                        Bossas & Paradinhas — Mestre {script.fichaBateria.mestreGeral}
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {script.fichaBateria.totalRitmistas} ritmistas
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {script.fichaBateria.bossas.map((b) => (
                        <div
                          key={b.numero}
                          className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs"
                        >
                          <div className="font-bold text-white">
                            Bossa 0{b.numero}: {b.nome}
                          </div>
                          <div className="text-amber-200 font-serif italic">"{b.trechoSamba}"</div>
                          <div className="text-[11px] text-slate-400">
                            <strong className="text-slate-300">Sinal do Mestre:</strong> {b.sinal}
                          </div>
                          <p className="text-[11px] text-slate-300 leading-snug">{b.defesa}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. CASAIS DE MESTRE-SALA & PORTA-BANDEIRA */}
                {selectedElement.type === 'casal_mspb' &&
                  script.casaisMSPB &&
                  script.casaisMSPB.length > 0 && (
                    <div className="space-y-2 pt-3 border-t border-slate-800">
                      <h5 className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                        <Flag className="w-3.5 h-3.5" />
                        Defesa do Pavilhão ({script.casaisMSPB[0].portaBandeira} &{' '}
                        {script.casaisMSPB[0].mestreSala})
                      </h5>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {script.casaisMSPB[0].defesaDança}
                      </p>
                    </div>
                  )}

                {/* Palette & Materials Footer Line */}
                {((selectedElement.detalhesPlasticos?.paletaCores &&
                  selectedElement.detalhesPlasticos.paletaCores.length > 0) ||
                  (selectedElement.suggestedMaterials &&
                    selectedElement.suggestedMaterials.length > 0)) && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-slate-800 text-xs text-slate-400">
                    {selectedElement.detalhesPlasticos?.paletaCores &&
                      selectedElement.detalhesPlasticos.paletaCores.length > 0 && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-500">Paleta da Ficha:</span>
                          {selectedElement.detalhesPlasticos.paletaCores
                            .slice(0, 5)
                            .map((hex, i) => (
                              <span
                                key={`${hex}-${i}`}
                                className="w-4 h-4 rounded-full border border-white/20 inline-block"
                                style={{ backgroundColor: hex }}
                                title={hex}
                              />
                            ))}
                        </div>
                      )}
                    {selectedElement.suggestedMaterials &&
                      selectedElement.suggestedMaterials.length > 0 && (
                        <span>
                          <strong className="text-slate-300">Materiais:</strong>{' '}
                          {selectedElement.suggestedMaterials.join(', ')}
                        </span>
                      )}
                  </div>
                )}
              </div>

              {/* Contextual Bottom Bar: Barracão Production Controls OR Ensaios Rehearsal Reference */}
              {context === 'barracao' ? (
                <div className="px-5 py-4 sm:px-6 border-t border-slate-800 bg-slate-950/90 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-amber-400" />
                      Acompanhamento desta Ficha no Barracão
                    </span>
                    <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-900 border border-slate-800">
                      {(
                        [
                          { id: 'planejado', label: 'Planejado' },
                          { id: 'em_construcao', label: 'Em construção' },
                          { id: 'concluido', label: 'Concluído' }
                        ] as const
                      ).map((opt) => {
                        const currentStatus =
                          selectedElement.barracaoProduction?.status || 'planejado';
                        const isActive = currentStatus === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              handleQuickProductionUpdate(selectedElement.id, { status: opt.id })
                            }
                            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                              isActive
                                ? opt.id === 'concluido'
                                  ? 'bg-emerald-500 text-slate-950'
                                  : opt.id === 'em_construcao'
                                  ? 'bg-sky-500 text-slate-950'
                                  : 'bg-amber-500 text-slate-950'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <input
                      type="text"
                      value={
                        selectedElement.barracaoProduction?.responsible ??
                        ParadeScriptService.getDefaultResponsibleForElement(
                          selectedElement.type,
                          school
                        )
                      }
                      onChange={(e) =>
                        handleQuickProductionUpdate(selectedElement.id, {
                          responsible: e.target.value
                        })
                      }
                      placeholder="Responsável no ateliê ou barracão"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                    <input
                      type="text"
                      value={selectedElement.barracaoProduction?.notes || ''}
                      onChange={(e) =>
                        handleQuickProductionUpdate(selectedElement.id, { notes: e.target.value })
                      }
                      placeholder="Nota rápida de produção (ex.: protótipo aprovado)"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              ) : (
                <div className="px-5 py-4 sm:px-6 border-t border-slate-800 bg-slate-950/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5" />
                      <span>Referência de Ensaio na Quadra &amp; Passarela</span>
                    </div>
                    {crownedSambaRefrain ? (
                      <p className="text-xs text-amber-200/90 font-serif italic truncate">
                        Refrão: "{crownedSambaRefrain}"
                      </p>
                    ) : crownedSambaLyrics ? (
                      <p className="text-xs text-slate-400 truncate">
                        Samba oficial carregado para sincronizar evolução e bossas deste setor.
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400">
                        Consagre o samba-enredo na aba Disputa para vincular versos às bossas deste
                        setor.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {onJumpToRehearsals && (
                      <button
                        type="button"
                        onClick={onJumpToRehearsals}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition cursor-pointer whitespace-nowrap"
                      >
                        Ensaiar na Quadra / Pista
                      </button>
                    )}
                    {onNavigateToBarracao && (
                      <button
                        type="button"
                        onClick={onNavigateToBarracao}
                        className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                      >
                        <span>Barracão</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal de Sugestões de Roteiro com IA */}
      {showAiModal && (
        <AiRoteiroSuggestionsModal
          school={school}
          division={effectiveDiv}
          onApplyScript={(nextScript, conceptTitle) => {
            persistScript(
              nextScript,
              `Roteiro "${conceptTitle}" adotado e atualizado no Livro Abre-Alas!`
            );
          }}
          onSendToManualEditor={(draftScript) => {
            setManualEditorScript(draftScript);
          }}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {/* Modal de Edição Manual */}
      {manualEditorScript && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold text-amber-400">
                  Editor Manual do Livro Abre-Alas
                </div>
                <h3 className="text-base font-black text-white mt-0.5">
                  {manualEditorScript.enredoTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setManualEditorScript(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <ParadeScriptReviewEditor
                school={school}
                initialScript={manualEditorScript}
                existingConfirmedScript={savedCustomScript}
                researchDossier={school.currentEnredo?.researchDossier}
                onSaveDraft={(draft) => {
                  persistScript(draft, 'Roteiro salvo como rascunho no Livro Abre-Alas.');
                  setManualEditorScript(null);
                }}
                onConfirmScript={(confirmed) => {
                  persistScript(
                    confirmed,
                    'Roteiro confirmado e sincronizado no Livro Abre-Alas e Barracão!'
                  );
                  setManualEditorScript(null);
                }}
                onCancel={() => setManualEditorScript(null)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
