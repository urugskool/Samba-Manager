import React, { useMemo, useState } from 'react';
import { School, DivisionId } from '../types/carnaval';
import {
  ParadeScript,
  ParadeScriptService,
  ParadeElementType
} from '../services/paradeScriptService';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';
import { VenueEconomyService } from './../services/venueEconomyService';
import { ParadeScriptReviewEditor } from './ParadeScriptReviewEditor';
import { AiRoteiroSuggestionsModal } from './AiRoteiroSuggestionsModal';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  getEnredoStageLabel,
  getSchoolEnredoStage,
  isEnredoAnnounced
} from '../services/enredoLifecycleService';
import {
  X,
  Scroll,
  BookOpen,
  Sparkles,
  Users,
  CheckCircle2,
  Crown,
  Music,
  Compass,
  Printer,
  Drum,
  FileText,
  Palette,
  Flag,
  Search,
  Wrench,
  Award,
  Edit3,
  MapPin
} from 'lucide-react';

interface RoteiroDesfileModalProps {
  school: School;
  division?: DivisionId;
  isOwnerSchool?: boolean;
  onUpdateSchool?: (updatedSchool: School) => void;
  onShowMessage?: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  onClose: () => void;
}

export const RoteiroDesfileModal: React.FC<RoteiroDesfileModalProps> = ({
  school,
  division,
  isOwnerSchool = true,
  onUpdateSchool,
  onShowMessage,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<
    'cortejo' | 'sinopse_setores' | 'bateria' | 'samba' | 'comissao_casais'
  >('cortejo');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'alegorias' | 'alas' | 'principais'>(
    'all'
  );
  const [selectedSector, setSelectedSector] = useState<number | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showAiRoteiroModal, setShowAiRoteiroModal] = useState<boolean>(false);
  const [manualEditorScript, setManualEditorScript] = useState<ParadeScript | null>(null);

  const canViewScript = isOwnerSchool || isEnredoAnnounced(school);
  const div = division || school.division;
  const reg = DIVISION_REGULATIONS[div];
  const venue = VenueEconomyService.getVenueProfile(div);
  const governingBody = reg?.governingBody || 'LIESA';

  const script = useMemo(
    () => ParadeScriptService.getOrGenerateParadeScript(school, div),
    [school, div]
  );

  const activeElements = useMemo(
    () => ParadeScriptService.getOrderedAvenueElements(script),
    [script]
  );

  // Extrai paleta cromática consolidada do roteiro para a faixa editorial do Livro Abre-Alas
  const consolidatedPalette = useMemo(() => {
    const hexSet = new Set<string>();
    activeElements.forEach((el) => {
      (el.detalhesPlasticos?.paletaCores || []).forEach((hex) => {
        if (/^#[0-9a-fA-F]{3,8}$/.test(hex) && hexSet.size < 6) {
          hexSet.add(hex);
        }
      });
    });
    if (hexSet.size === 0) {
      if (school.colors?.primary) hexSet.add(school.colors.primary);
      if (school.colors?.secondary) hexSet.add(school.colors.secondary);
    }
    return Array.from(hexSet);
  }, [activeElements, school.colors]);

  const savedCustomScript = useMemo(() => {
    if (!school.customParadeScript) return null;
    return ParadeScriptService.normalizeParadeScript(
      school.customParadeScript as ParadeScript,
      school
    );
  }, [school]);

  const persistUpdatedScript = (nextScript: ParadeScript, toastMsg?: string) => {
    if (!onUpdateSchool) return;
    ParadeScriptService.clearCache(school.id);
    ParadeScriptService.registerCustomScript(school.id, nextScript);
    onUpdateSchool({
      ...school,
      customParadeScript: nextScript
    });
    if (toastMsg && onShowMessage) {
      onShowMessage(toastMsg, 'success');
    }
  };

  if (!canViewScript) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 text-center">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
            Roteiro Indisponível Publicamente
          </div>
          <h3 className="text-lg font-black text-white">{cleanSchoolName(school)}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Esta agremiação encontra-se na etapa{' '}
            <strong>{getEnredoStageLabel(getSchoolEnredoStage(school))}</strong> e ainda não
            anunciou seu enredo. O roteiro de desfile só é divulgado ao público após o anúncio
            oficial.
          </p>
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    );
  }

  const filteredElements = activeElements.filter((el) => {
    if (selectedSector !== 'all' && el.sectorNumber !== selectedSector) return false;
    if (selectedFilter === 'alegorias') return el.isAllegoryOrTripod;
    if (selectedFilter === 'alas') {
      return (
        el.type === 'ala' ||
        el.type === 'baianas' ||
        el.type === 'passistas' ||
        el.type === 'velha_guarda'
      );
    }
    if (selectedFilter === 'principais') {
      return (
        el.type === 'comissao_frente' ||
        el.type === 'casal_mspb' ||
        el.type === 'abre_alas' ||
        el.type === 'bateria' ||
        el.type === 'baianas' ||
        el.type === 'apoteose'
      );
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        el.name.toLowerCase().includes(q) ||
        (el.description?.toLowerCase().includes(q) ?? false) ||
        el.categoryLabel.toLowerCase().includes(q) ||
        (el.costumeDetails?.toLowerCase().includes(q) ?? false) ||
        (el.defesaEnredo?.toLowerCase().includes(q) ?? false)
      );
    }
    return true;
  });

  const getElementAccentColor = (type: ParadeElementType) => {
    switch (type) {
      case 'comissao_frente':
        return 'text-purple-300';
      case 'casal_mspb':
        return 'text-sky-300';
      case 'abre_alas':
      case 'alegoria':
      case 'apoteose':
      case 'tripe':
        return 'text-amber-300';
      case 'baianas':
        return 'text-pink-300';
      case 'bateria':
        return 'text-red-300';
      case 'velha_guarda':
        return 'text-emerald-300';
      default:
        return 'text-slate-300';
    }
  };

  const getProductionLabel = (status?: string) => {
    if (status === 'concluido') return { text: 'Concluído', cls: 'text-emerald-400' };
    if (status === 'em_construcao') return { text: 'Em construção', cls: 'text-sky-400' };
    return { text: 'Planejado', cls: 'text-amber-400' };
  };

  const getStageLabel = (stage?: string, idx?: number, total?: number) => {
    if (stage === 'abertura' || idx === 0) return 'Abertura';
    if (stage === 'encerramento' || (total && idx === total - 1)) return 'Apoteose';
    return 'Desenvolvimento';
  };

  const canEdit = Boolean(isOwnerSchool && onUpdateSchool);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 animate-fadeIn">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-6xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Editorial Header */}
        <div
          className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10 shrink-0"
          style={{
            background: `linear-gradient(120deg, ${school.colors.primary}22 0%, #0f172a 55%, #020617 100%)`
          }}
        >
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl font-black shadow-lg border shrink-0"
              style={{
                backgroundColor: school.colors.primary,
                color: school.colors.text,
                borderColor: school.colors.border || 'rgba(255,255,255,0.25)'
              }}
            >
              {school.shortName.charAt(0)}
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <span className="inline-flex items-center gap-1">
                  <Scroll className="w-3.5 h-3.5" />
                  Livro Abre-Alas Oficial
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-300">{governingBody}</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400 normal-case font-medium">
                  {script.divisionLabel}
                </span>
              </div>

              <h2 className="text-lg sm:text-2xl font-black text-white truncate">
                {cleanSchoolName(school)}
              </h2>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="text-amber-200/95 font-serif italic">"{script.enredoTitle}"</span>
                <span className="text-slate-600 hidden sm:inline">·</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  {venue.shortName}
                </span>
              </div>
            </div>
          </div>

          {/* Owner Actions + Utility Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {canEdit && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAiRoteiroModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sugestões com IA</span>
                </button>
                <button
                  type="button"
                  onClick={() => setManualEditorScript(script)}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar Manualmente</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition cursor-pointer"
              title="Imprimir Livro Abre-Alas"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition cursor-pointer"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs & Palette Strip */}
        <div className="flex items-center justify-between gap-4 px-5 pt-2.5 border-b border-slate-800 bg-slate-900/70 overflow-x-auto scrollbar-none shrink-0">
          <div className="flex items-center gap-1">
            {[
              { id: 'cortejo', label: 'Cortejo na Avenida', icon: Scroll },
              { id: 'sinopse_setores', label: 'Sinopse, Defesa & Setores', icon: BookOpen },
              { id: 'bateria', label: 'Bateria & Bossas', icon: Drum },
              { id: 'samba', label: 'Samba-Enredo', icon: Music },
              { id: 'comissao_casais', label: 'Comissão, Casais & Equipe', icon: Crown }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2.5 text-xs font-bold transition cursor-pointer flex items-center gap-1.5 border-b-2 whitespace-nowrap ${
                    isActive
                      ? 'text-amber-400 border-amber-400'
                      : 'text-slate-400 hover:text-white border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {consolidatedPalette.length > 0 && (
            <div className="hidden md:flex items-center gap-2 pb-2 text-[11px] text-slate-400 shrink-0">
              <Palette className="w-3.5 h-3.5 text-slate-500" />
              <span>Paleta:</span>
              <div className="flex items-center gap-1">
                {consolidatedPalette.map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Editorial Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 text-xs">
          {/* TAB 1: CORTEJO NA AVENIDA */}
          {activeTab === 'cortejo' && (
            <div className="space-y-5">
              {/* Concepção IA Banner (when generated by AI) */}
              {script.generationMode === 'ia' && script.aiNotice && (
                <div className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{script.aiNotice}</span>
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {script.setores.length} setores · {activeElements.length} elementos no cortejo
                  </span>
                </div>
              )}

              {/* Caminho Dramatúrgico da Avenida (Visual Narrative Journey) */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    Caminho Dramatúrgico na {venue.shortName}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {script.setores.length} setores ·{' '}
                    {script.obrigatoriedades.totalAlegorias} alegorias
                    {script.obrigatoriedades.totalTripes > 0
                      ? ` · ${script.obrigatoriedades.totalTripes} tripés`
                      : ''}{' '}
                    · {script.obrigatoriedades.totalAlas} alas
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSector('all')}
                    className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                      selectedSector === 'all'
                        ? 'bg-slate-900 border-amber-400 ring-1 ring-amber-400/30'
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                      Cortejo Integral
                    </div>
                    <div className="text-xs font-black text-white mt-1">Todos os Setores</div>
                    <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
                      {activeElements.length} elementos ativos
                    </div>
                  </button>

                  {script.setores.map((setor, idx) => {
                    const isSelected = selectedSector === setor.sectorNumber;
                    const sectorElementsCount = activeElements.filter(
                      (el) => el.sectorNumber === setor.sectorNumber
                    ).length;

                    return (
                      <button
                        key={setor.sectorNumber}
                        type="button"
                        onClick={() =>
                          setSelectedSector(isSelected ? 'all' : setor.sectorNumber)
                        }
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-slate-900 border-amber-400 ring-1 ring-amber-400/30'
                            : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-amber-400 tabular-nums">
                              Setor 0{setor.sectorNumber}
                            </span>
                            <span className="text-slate-500">
                              {getStageLabel(setor.narrativeStage, idx, script.setores.length)}
                            </span>
                          </div>
                          <div className="text-xs font-black text-white mt-1 line-clamp-2 leading-snug">
                            {setor.title
                              .replace(/^\d+º\s*Setor\s*[-–—:]\s*/i, '')
                              .replace(/["“”]/g, '')}
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-2 pt-1.5 border-t border-slate-800/70 tabular-nums">
                          {sectorElementsCount} elementos
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Sector Narrative Spotlight (when filtering a single sector) */}
              {selectedSector !== 'all' &&
                (() => {
                  const sec = script.setores.find((s) => s.sectorNumber === selectedSector);
                  if (!sec) return null;
                  return (
                    <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 space-y-1.5">
                      <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                        Dramaturgia do Setor 0{sec.sectorNumber} — {sec.title}
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-serif">
                        {sec.resumoConceitual || sec.themeSynopsis}
                      </p>
                    </div>
                  );
                })()}

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { id: 'all', label: `Todos (${activeElements.length})` },
                    { id: 'principais', label: 'Segmentos Principais' },
                    {
                      id: 'alegorias',
                      label: `Alegorias & Tripés (${
                        script.obrigatoriedades.totalAlegorias +
                        script.obrigatoriedades.totalTripes
                      })`
                    },
                    { id: 'alas', label: `Alas (${script.obrigatoriedades.totalAlas})` }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFilter(f.id as any)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer tabular-nums ${
                        selectedFilter === f.id
                          ? 'bg-amber-500 text-slate-950 font-black'
                          : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[240px]">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar ala, alegoria ou personagem..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Clean Single-Elevation Editorial Parade List */}
              <div className="space-y-3">
                {filteredElements.map((el) => {
                  const accentClass = getElementAccentColor(el.type);
                  const prodInfo = el.barracaoProduction
                    ? getProductionLabel(el.barracaoProduction.status)
                    : null;

                  return (
                    <article
                      key={el.id}
                      className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                        el.isAllegoryOrTripod
                          ? 'bg-slate-900 border-amber-500/35'
                          : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-2.5 flex-1 min-w-0">
                          {/* Unboxed Editorial Metadata Line */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                            <span className="font-mono font-black text-slate-400 tabular-nums">
                              #{String(el.orderNumber).padStart(2, '0')}
                            </span>
                            <span className={`font-black uppercase tracking-wider ${accentClass}`}>
                              {el.categoryLabel}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="text-slate-400">
                              Setor 0{el.sectorNumber} ({el.sectorTitle})
                            </span>
                            {el.componentsCount > 0 && (
                              <>
                                <span className="text-slate-600">·</span>
                                <span className="text-slate-400 inline-flex items-center gap-1 tabular-nums">
                                  <Users className="w-3 h-3 text-slate-500" />
                                  {el.componentsCount} componentes
                                </span>
                              </>
                            )}
                            {el.isAllegoryOrTripod && el.dimensions && (
                              <>
                                <span className="text-slate-600">·</span>
                                <span className="font-mono text-slate-400 tabular-nums">
                                  {el.dimensions}
                                </span>
                              </>
                            )}
                            {prodInfo && (
                              <>
                                <span className="text-slate-600">·</span>
                                <span className={`font-semibold ${prodInfo.cls}`}>
                                  Barracão: {prodInfo.text}
                                </span>
                              </>
                            )}
                          </div>

                          {/* Element Heading */}
                          <h4 className="text-sm sm:text-base font-black text-white leading-snug">
                            {el.name}
                          </h4>

                          {/* Defesa Artística */}
                          <div className="space-y-1 text-xs text-slate-200 leading-relaxed">
                            <p>{el.defesaEnredo || el.description}</p>
                            {el.detalhesPlasticos?.significadoSimbolico &&
                              el.detalhesPlasticos.significadoSimbolico !== el.defesaEnredo && (
                                <p className="text-[11px] text-slate-400 italic">
                                  Simbolismo: {el.detalhesPlasticos.significadoSimbolico}
                                </p>
                              )}
                          </div>

                          {/* Detalhamento Plástico */}
                          {el.isAllegoryOrTripod ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1 text-[11px]">
                              {el.detalhesPlasticos?.esculturas && (
                                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-0.5">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                    Esculturas & Formas
                                  </span>
                                  <p className="text-slate-300 leading-relaxed">
                                    {el.detalhesPlasticos.esculturas}
                                  </p>
                                </div>
                              )}
                              {el.detalhesPlasticos?.chassiOuModulos && (
                                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-0.5">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                    Arquitetura Cênica & Chassi
                                  </span>
                                  <p className="text-slate-300 leading-relaxed">
                                    {el.detalhesPlasticos.chassiOuModulos}
                                  </p>
                                </div>
                              )}
                              {el.detalhesPlasticos?.aderecos && (
                                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-0.5">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                    Adereços & Acabamentos
                                  </span>
                                  <p className="text-slate-300 leading-relaxed">
                                    {el.detalhesPlasticos.aderecos}
                                  </p>
                                </div>
                              )}
                              {el.detalhesPlasticos?.iluminacaoEEfeitos && (
                                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-0.5">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                    Iluminação & Efeitos Cênicos
                                  </span>
                                  <p className="text-slate-300 leading-relaxed">
                                    {el.detalhesPlasticos.iluminacaoEEfeitos}
                                  </p>
                                </div>
                              )}
                              {!el.detalhesPlasticos?.esculturas && el.costumeDetails && (
                                <div className="md:col-span-2 p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-0.5">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                    Concepção Plástica & Cenografia
                                  </span>
                                  <p className="text-slate-300 leading-relaxed">
                                    {el.costumeDetails}
                                  </p>
                                </div>
                              )}
                            </div>
                          ) : (
                            (el.detalhesPlasticos?.estruturaFantasia || el.costumeDetails) && (
                              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/90 space-y-1 text-[11px] leading-relaxed">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                                  Composição da Fantasia & Adereços
                                </span>
                                <p className="text-slate-200">
                                  {el.costumeDetails || el.detalhesPlasticos?.estruturaFantasia}
                                </p>
                                {el.detalhesPlasticos?.iluminacaoEEfeitos && (
                                  <p className="text-slate-400 pt-1 border-t border-slate-800/80">
                                    <strong className="text-slate-300">Efeitos Cênicos:</strong>{' '}
                                    {el.detalhesPlasticos.iluminacaoEEfeitos}
                                  </p>
                                )}
                              </div>
                            )
                          )}

                          {el.detalhesPlasticos?.destaquesComposicoes && (
                            <div className="text-[11px] text-slate-300 pt-1">
                              <strong className="text-amber-400">
                                {el.isAllegoryOrTripod
                                  ? 'Destaques & Composições:'
                                  : 'Guardiões & Composições:'}
                              </strong>{' '}
                              {el.detalhesPlasticos.destaquesComposicoes}
                            </div>
                          )}

                          {/* Paleta & Materiais */}
                          {((el.detalhesPlasticos?.paletaCores &&
                            el.detalhesPlasticos.paletaCores.length > 0) ||
                            (el.suggestedMaterials && el.suggestedMaterials.length > 0)) && (
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-slate-400">
                              {el.detalhesPlasticos?.paletaCores &&
                                el.detalhesPlasticos.paletaCores.length > 0 && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-500">Paleta:</span>
                                    {el.detalhesPlasticos.paletaCores.slice(0, 5).map((hex, i) => (
                                      <span
                                        key={`${hex}-${i}`}
                                        className="w-3 h-3 rounded-full border border-white/20 inline-block"
                                        style={{ backgroundColor: hex }}
                                        title={hex}
                                      />
                                    ))}
                                  </div>
                                )}
                              {el.suggestedMaterials && el.suggestedMaterials.length > 0 && (
                                <span>
                                  <strong className="text-slate-300">Materiais:</strong>{' '}
                                  {el.suggestedMaterials.join(', ')}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {el.highlightPeople && (
                          <div className="shrink-0 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-300 sm:max-w-[220px] self-start">
                            <span className="text-amber-400 font-bold block text-[10px] uppercase tracking-wider mb-0.5">
                              Destaque / Responsável
                            </span>
                            <span>{el.highlightPeople}</span>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}

                {filteredElements.length === 0 && (
                  <div className="p-8 rounded-xl bg-slate-900/50 border border-slate-800 text-center text-slate-400">
                    Nenhum elemento encontrado com o filtro atual.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: SINOPSE, DEFESA & SETORES */}
          {activeTab === 'sinopse_setores' && (
            <div className="space-y-6">
              {/* Folha de Rosto do Livro Abre-Alas */}
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
                <div className="text-[10px] uppercase tracking-[0.2em] font-black text-amber-400">
                  {governingBody} · LIVRO ABRE-ALAS OFICIAL · {venue.fullName.toUpperCase()}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  G.R.E.S. {cleanSchoolName(school).toUpperCase()}
                </h1>
                <div className="text-sm sm:text-base font-serif italic text-amber-200 max-w-2xl mx-auto">
                  "{script.enredoTitle}"
                </div>
                <div className="pt-4 border-t border-slate-800 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
                  <span>
                    Presidente:{' '}
                    <strong className="text-slate-200">
                      {script.presidente || 'Diretoria Executiva'}
                    </strong>
                  </span>
                  <span>
                    Carnavalesco: <strong className="text-slate-200">{script.carnavalesco}</strong>
                  </span>
                  <span>
                    Linha Temática:{' '}
                    <strong className="text-slate-200">{script.enredoTheme}</strong>
                  </span>
                  <span>
                    Divisão: <strong className="text-slate-200">{script.divisionLabel}</strong>
                  </span>
                </div>
              </div>

              {/* Justificativa do Enredo */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  <span>Justificativa do Enredo (Defesa Perante o Corpo de Jurados)</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-serif">
                  {script.justificativaEnredo}
                </div>
              </div>

              {/* Sinopse Oficial */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>Sinopse Oficial do Enredo</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-serif italic bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {script.synopsis}
                </div>
              </div>

              {/* Abordagem Setorizada */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  <span>Abordagem Setorizada (Dramaturgia do Desfile)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {script.setores.map((sec, idx) => (
                    <div
                      key={sec.sectorNumber}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-amber-400 tabular-nums">
                          Setor 0{sec.sectorNumber}
                        </span>
                        <span className="text-slate-500">
                          {getStageLabel(sec.narrativeStage, idx, script.setores.length)}
                        </span>
                      </div>
                      <div className="text-xs font-black text-white">{sec.title}</div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {sec.resumoConceitual || sec.themeSynopsis}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pesquisa Bibliográfica */}
              {script.pesquisaBibliografica && script.pesquisaBibliografica.length > 0 && (
                <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                    <Award className="w-4 h-4" />
                    <span>Pesquisa Bibliográfica & Documental</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-5 font-serif">
                    {script.pesquisaBibliografica.map((ref, i) => (
                      <li key={i}>{ref}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FICHA DA BATERIA & BOSSAS */}
          {activeTab === 'bateria' && script.fichaBateria && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                    <Drum className="w-4 h-4" />
                    <span>Ficha Técnica Oficial da Bateria</span>
                  </div>
                  <span className="text-xs font-bold text-slate-200 tabular-nums">
                    {script.fichaBateria.totalRitmistas} Ritmistas
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">
                      Diretor Geral de Bateria
                    </span>
                    <strong className="text-white text-sm">
                      {script.fichaBateria.mestreGeral}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">
                      Diretoria de Naipes
                    </span>
                    <span className="text-slate-300">{script.fichaBateria.diretores}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                  {script.fichaBateria.particularidades}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                  Quantitativo de Instrumentos por Grupo
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  {Object.entries(script.fichaBateria.instrumentos).map(([inst, count]) => (
                    <div
                      key={inst}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800"
                    >
                      <div className="text-[10px] text-slate-400 truncate">{inst}</div>
                      <div className="text-sm font-black text-white font-mono tabular-nums mt-0.5">
                        {count}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Music className="w-4 h-4" />
                  Defesa dos Arranjos Musicais, Bossas e Paradinhas
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {script.fichaBateria.bossas.map((b) => (
                    <div
                      key={b.numero}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-white">
                          Arranjo {b.numero}: {b.nome}
                        </span>
                        <span className="text-[10px] font-mono text-amber-400">
                          Bossa 0{b.numero}
                        </span>
                      </div>
                      <div className="text-xs text-amber-200 font-serif italic">
                        "{b.trechoSamba}"
                      </div>
                      <div className="text-[11px] text-slate-400">
                        <strong className="text-slate-300">Sinal do Mestre:</strong> {b.sinal}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                        {b.defesa}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SAMBA-ENREDO & DEFESAS */}
          {activeTab === 'samba' && script.fichaSambaEnredo && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                    <Music className="w-4 h-4" />
                    <span>Ficha Técnica do Samba-Enredo</span>
                  </div>
                  <span className="text-xs font-bold text-white">
                    Intérprete: {script.fichaSambaEnredo.interprete}
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  Autoria:{' '}
                  <strong className="text-slate-200">
                    {script.fichaSambaEnredo.compositores.join(', ')}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">
                    Letra Oficial do Samba-Enredo
                  </h4>
                  <pre className="text-xs text-amber-100/90 leading-relaxed font-serif whitespace-pre-wrap bg-slate-950 p-4 rounded-xl border border-slate-800">
                    {script.fichaSambaEnredo.letra}
                  </pre>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                      Defesa da Melodia & Harmonia
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {script.fichaSambaEnredo.defesaMelodia}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-black text-white uppercase tracking-wider">
                      Defesa da Letra (Verso a Verso)
                    </h4>
                    <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                      {script.fichaSambaEnredo.defesaLetra.map((def, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                        >
                          <div className="text-[11px] font-bold text-amber-200 font-serif italic">
                            "{def.versoOuEstrofe}"
                          </div>
                          <p className="text-[11px] text-slate-300 leading-snug">
                            {def.explicacao}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: COMISSÃO, CASAIS & EQUIPE */}
          {activeTab === 'comissao_casais' && (
            <div className="space-y-6">
              {script.fichaComissaoFrente && (
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                      <Crown className="w-4 h-4" />
                      <span>Ficha Técnica: Comissão de Frente</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 tabular-nums">
                      {script.fichaComissaoFrente.totalComponentes} Integrantes
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        Coreógrafo(a)
                      </span>
                      <strong className="text-white">
                        {script.fichaComissaoFrente.coreografo}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        Encenação
                      </span>
                      <strong className="text-white">
                        {script.fichaComissaoFrente.nomeApresentacao}
                      </strong>
                    </div>
                  </div>

                  {script.fichaComissaoFrente.elementoCenografico && (
                    <div className="text-xs text-slate-400">
                      <strong className="text-slate-200">Elemento cenográfico:</strong>{' '}
                      {script.fichaComissaoFrente.elementoCenografico}
                    </div>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {script.fichaComissaoFrente.sinopseAcao}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">
                      Atos Coreográficos Perante as Cabines de Julgamento
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {script.fichaComissaoFrente.atos.map((ato, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                        >
                          <div className="text-[11px] font-bold text-amber-300">{ato.ato}</div>
                          <p className="text-[11px] text-slate-300 leading-snug">{ato.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {script.casaisMSPB && script.casaisMSPB.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <Flag className="w-4 h-4" />
                    Casais Oficiais de Mestre-Sala e Porta-Bandeira
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {script.casaisMSPB.map((c) => (
                      <div
                        key={c.numeroCasal}
                        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-white">
                            {c.numeroCasal}º Casal de MS & PB
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400">
                            Pavilhão Oficial
                          </span>
                        </div>
                        <div className="text-xs text-slate-300">
                          Porta-Bandeira: <strong className="text-white">{c.portaBandeira}</strong>
                          <br />
                          Mestre-Sala: <strong className="text-white">{c.mestreSala}</strong>
                        </div>
                        <div className="text-[11px] text-amber-200 font-serif italic">
                          <strong>Fantasia:</strong> {c.fantasiaCasal}
                        </div>
                        {c.fantasiaGuardioes && (
                          <div className="text-[11px] text-slate-400">
                            <strong className="text-slate-300">Guardiões:</strong>{' '}
                            {c.fantasiaGuardioes}
                          </div>
                        )}
                        <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                          {c.defesaDança}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {script.profissionaisEscola && (
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider">
                    <Wrench className="w-4 h-4" />
                    <span>Profissionais da Escola & Equipe de Criação</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Carnavalesco
                      </span>
                      <strong className="text-white">{script.carnavalesco}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Direção de Carnaval
                      </span>
                      <strong className="text-white">
                        {script.profissionaisEscola.diretorCarnaval || 'Direção Executiva'}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Harmonia Geral
                      </span>
                      <strong className="text-white">
                        {script.profissionaisEscola.diretorHarmonia || 'Direção de Harmonia'}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Produção de Barracão
                      </span>
                      <strong className="text-white">
                        {script.profissionaisEscola.diretorBarracao || 'Diretoria de Barracão'}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Ateliê de Costura
                      </span>
                      <strong className="text-white">
                        {script.profissionaisEscola.chefeCostura || 'Equipe de Ateliê'}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">
                        Esculturas & Formas
                      </span>
                      <strong className="text-white">
                        {script.profissionaisEscola.chefeEscultura || 'Equipe de Escultura'}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 sm:px-6 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Livro Abre-Alas oficial homologado para o corpo de julgadores da{' '}
              <strong className="text-slate-200">{governingBody}</strong> ({venue.fullName}).
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer"
          >
            Fechar Livro Abre-Alas
          </button>
        </div>
      </div>

      {/* Curadoria de Roteiro com IA integrada direto no Livro Abre-Alas */}
      {showAiRoteiroModal && canEdit && (
        <AiRoteiroSuggestionsModal
          school={school}
          division={div}
          onApplyScript={(nextScript, conceptTitle) => {
            persistUpdatedScript(
              nextScript,
              `Concepção "${conceptTitle}" adotada no Livro Abre-Alas e integrada ao Barracão!`
            );
          }}
          onSendToManualEditor={(draftScript) => {
            setManualEditorScript(draftScript);
          }}
          onClose={() => setShowAiRoteiroModal(false)}
        />
      )}

      {/* Editor Manual de Roteiro integrado direto no Livro Abre-Alas */}
      {manualEditorScript && canEdit && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-amber-400">
                  Editor Manual do Livro Abre-Alas
                </span>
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
                  persistUpdatedScript(draft, 'Roteiro salvo como rascunho no Livro Abre-Alas.');
                  setManualEditorScript(null);
                }}
                onConfirmScript={(confirmed) => {
                  persistUpdatedScript(
                    confirmed,
                    'Roteiro atualizado e confirmado no Livro Abre-Alas e no Barracão!'
                  );
                  setManualEditorScript(null);
                }}
                onCancel={() => setManualEditorScript(null)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
