import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { School, DivisionId } from '../types/carnaval';
import { cleanSchoolName, getSchoolDenomination } from '../utils/schoolNameUtils';
import {
  PavilhaoCraftStyle,
  PAVILHAO_CRAFT_STYLES,
  generateCraftedPavilhao,
  readFileAsDataUrl
} from '../services/pavilhaoBordadoService';
import {
  StoredPavilhaoRecord,
  getActiveSchoolPavilhaoImage
} from '../services/pavilhaoStorageService';
import {
  X,
  Upload,
  Sparkles,
  Check,
  Download,
  Trash2,
  Search,
  Flag,
  RefreshCw,
  Scissors,
  Eye,
  Layers,
  AlertCircle,
  Image as ImageIcon
} from 'lucide-react';

interface PavilhaoAtelieModalProps {
  isOpen: boolean;
  onClose: () => void;
  schools: School[];
  initialSchoolId?: string | null;
  onSaveSchoolPavilhao: (record: StoredPavilhaoRecord) => Promise<void> | void;
  onRemoveSchoolPavilhao: (schoolId: string) => Promise<void> | void;
  embedded?: boolean;
}

type DivisionFilter = 'todas' | DivisionId | 'inativas' | 'com_pavilhao';

const DIVISION_LABELS: Record<DivisionFilter, string> = {
  todas: 'Todas',
  com_pavilhao: 'Com Pavilhão',
  especial: 'Especial',
  ouro: 'Ouro',
  prata: 'Prata',
  bronze: 'Bronze',
  avaliacao: 'Avaliação',
  inativas: 'Inativas'
};

export const PavilhaoAtelieModal: React.FC<PavilhaoAtelieModalProps> = ({
  isOpen,
  onClose,
  schools,
  initialSchoolId,
  onSaveSchoolPavilhao,
  onRemoveSchoolPavilhao,
  embedded = false
}) => {
  const isActive = embedded || isOpen;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilter>('todas');

  // Estado do editor artesanal para a escola selecionada
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [embroideredPreview, setEmbroideredPreview] = useState<string | null>(null);
  const [craftStyle, setCraftStyle] = useState<PavilhaoCraftStyle>('bordado_cetim');
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('contain');
  const [intensity, setIntensity] = useState<number>(2);
  const [goldFringe, setGoldFringe] = useState<boolean>(true);
  const [clothWave, setClothWave] = useState<boolean>(true);
  const [goldOutline, setGoldOutline] = useState<boolean>(true);
  const [activeView, setActiveView] = useState<'embroidered' | 'original'>('embroidered');

  const [isCrafting, setIsCrafting] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<boolean>(false);

  // Selecionar escola inicial ao abrir
  useEffect(() => {
    if (!isActive) return;
    setErrorMsg(null);
    setSavedFeedback(null);
    setConfirmRemove(false);
    if (initialSchoolId && schools.some((s) => s.id === initialSchoolId)) {
      setSelectedSchoolId(initialSchoolId);
    } else if (!selectedSchoolId && schools.length > 0) {
      setSelectedSchoolId(schools[0].id);
    }
  }, [isActive, initialSchoolId, schools]);

  const selectedSchool = useMemo(
    () => schools.find((s) => s.id === selectedSchoolId) || schools[0] || null,
    [schools, selectedSchoolId]
  );

  // Carregar pavilhão existente ao trocar de escola
  useEffect(() => {
    if (!isActive || !selectedSchool) return;
    setErrorMsg(null);
    setSavedFeedback(null);
    setConfirmRemove(false);

    if (selectedSchool.customPavilhaoOriginal || selectedSchool.customPavilhaoEmbroidered) {
      setSourceImage(
        selectedSchool.customPavilhaoOriginal || selectedSchool.customPavilhaoEmbroidered || null
      );
      setOriginalPreview(selectedSchool.customPavilhaoOriginal || null);
      setEmbroideredPreview(selectedSchool.customPavilhaoEmbroidered || null);
      setCraftStyle(selectedSchool.customPavilhaoStyle || 'bordado_cetim');
      setActiveView(selectedSchool.customPavilhaoActiveView || 'embroidered');
    } else {
      setSourceImage(null);
      setOriginalPreview(null);
      setEmbroideredPreview(null);
      setCraftStyle('bordado_cetim');
      setActiveView('embroidered');
    }
  }, [isOpen, selectedSchool?.id]);

  // Função para sintetizar o bordado artesanal sempre que imagem ou parâmetros mudam
  const runCraftSynthesis = useCallback(
    async (
      rawDataUrl: string,
      opts: {
        style: PavilhaoCraftStyle;
        fitMode: 'contain' | 'cover';
        intensity: number;
        goldFringe: boolean;
        clothWave: boolean;
        goldOutline: boolean;
      },
      school: School
    ) => {
      setIsCrafting(true);
      setErrorMsg(null);
      try {
        const result = await generateCraftedPavilhao(rawDataUrl, {
          ...opts,
          schoolPrimaryColor: school.colors.primary,
          schoolSecondaryColor: school.colors.secondary,
          schoolAccentColor: school.colors.accent || school.colors.border
        });
        setOriginalPreview(result.originalDataUrl);
        setEmbroideredPreview(result.embroideredDataUrl);
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Erro ao processar o bordado artesanal da imagem.'
        );
      } finally {
        setIsCrafting(false);
      }
    },
    []
  );

  // Re-gerar bordado ao ajustar opções (apenas quando o jogador já tem uma imagem carregada)
  const optionsModifiedRef = useRef<boolean>(false);
  useEffect(() => {
    if (!isOpen || !selectedSchool || !sourceImage) return;
    if (!optionsModifiedRef.current) return;

    const timer = window.setTimeout(() => {
      runCraftSynthesis(
        sourceImage,
        { style: craftStyle, fitMode, intensity, goldFringe, clothWave, goldOutline },
        selectedSchool
      );
    }, 90);

    return () => window.clearTimeout(timer);
  }, [
    isOpen,
    selectedSchool,
    sourceImage,
    craftStyle,
    fitMode,
    intensity,
    goldFringe,
    clothWave,
    goldOutline,
    runCraftSynthesis
  ]);

  // Resetar flag de edição ao trocar escola
  useEffect(() => {
    optionsModifiedRef.current = false;
  }, [selectedSchool?.id]);

  const handleIncomingFile = useCallback(
    async (file: File) => {
      if (!selectedSchool) return;
      if (!file.type.startsWith('image/')) {
        setErrorMsg('Envie um arquivo de imagem válido (PNG, JPG, WebP ou SVG).');
        return;
      }
      setErrorMsg(null);
      setSavedFeedback(null);
      try {
        const dataUrl = await readFileAsDataUrl(file);
        optionsModifiedRef.current = true;
        setSourceImage(dataUrl);
        await runCraftSynthesis(
          dataUrl,
          { style: craftStyle, fitMode, intensity, goldFringe, clothWave, goldOutline },
          selectedSchool
        );
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Não foi possível carregar a imagem enviada.'
        );
      }
    },
    [
      selectedSchool,
      craftStyle,
      fitMode,
      intensity,
      goldFringe,
      clothWave,
      goldOutline,
      runCraftSynthesis
    ]
  );

  // Suporte a colar imagem da área de transferência (Ctrl+V / Cmd+V)
  useEffect(() => {
    if (!isActive) return;
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleIncomingFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isActive, handleIncomingFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleIncomingFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleIncomingFile(file);
    }
  };

  const handleSave = async () => {
    if (!selectedSchool || !embroideredPreview) return;
    const record: StoredPavilhaoRecord = {
      schoolId: selectedSchool.id,
      originalDataUrl: originalPreview || sourceImage || embroideredPreview,
      embroideredDataUrl: embroideredPreview,
      style: craftStyle,
      activeView,
      updatedAt: new Date().toLocaleDateString('pt-BR')
    };
    await onSaveSchoolPavilhao(record);
    setSavedFeedback(`Pavilhão bordado de ${cleanSchoolName(selectedSchool)} salvo no jogo!`);
  };

  const handleRemove = async () => {
    if (!selectedSchool) return;
    await onRemoveSchoolPavilhao(selectedSchool.id);
    setSourceImage(null);
    setOriginalPreview(null);
    setEmbroideredPreview(null);
    setConfirmRemove(false);
    setSavedFeedback(`Pavilhão personalizado de ${cleanSchoolName(selectedSchool)} removido.`);
  };

  const handleDownloadEmbroidered = () => {
    if (!embroideredPreview || !selectedSchool) return;
    const link = document.createElement('a');
    link.href = embroideredPreview;
    const safeName = cleanSchoolName(selectedSchool)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_');
    link.download = `pavilhao_bordado_${safeName}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Contagem total de escolas com pavilhão personalizado
  const craftedCount = useMemo(
    () =>
      schools.filter(
        (s) => Boolean(s.customPavilhaoEmbroidered || s.customPavilhaoOriginal)
      ).length,
    [schools]
  );

  // Lista filtrada de escolas na barra lateral
  const filteredSchools = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return schools
      .filter((s) => {
        const isInact = Boolean(s.isInactive || s.inactive);
        if (divisionFilter === 'com_pavilhao') {
          if (!s.customPavilhaoEmbroidered && !s.customPavilhaoOriginal) return false;
        } else if (divisionFilter === 'inativas') {
          if (!isInact) return false;
        } else if (divisionFilter !== 'todas') {
          if (isInact || s.division !== divisionFilter) return false;
        }

        if (!q) return true;
        return (
          cleanSchoolName(s).toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q) ||
          (s.neighborhood || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const aHas = a.customPavilhaoEmbroidered ? 1 : 0;
        const bHas = b.customPavilhaoEmbroidered ? 1 : 0;
        if (divisionFilter === 'com_pavilhao' && aHas !== bHas) return bHas - aHas;
        return cleanSchoolName(a).localeCompare(cleanSchoolName(b), 'pt-BR');
      });
  }, [schools, searchTerm, divisionFilter]);

  if (!isActive || !selectedSchool) return null;

  const hasExistingSaved = Boolean(
    selectedSchool.customPavilhaoEmbroidered || selectedSchool.customPavilhaoOriginal
  );

  return (
    <div
      className={
        embedded
          ? 'w-full pb-12 animate-fadeIn'
          : 'fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn'
      }
    >
      <div
        className={
          embedded
            ? 'relative w-full bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[72vh]'
            : 'relative w-full max-w-6xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]'
        }
      >
        {/* Header */}
        <div
          className="px-4 sm:px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0"
          style={{
            background: `linear-gradient(135deg, ${selectedSchool.colors.primary || '#b45309'}30 0%, rgba(15,23,42,0.97) 75%)`
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Scissors className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-amber-300">Ateliê Oficial</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {craftedCount} {craftedCount === 1 ? 'pavilhão salvo' : 'pavilhões salvos'}
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">
                Ateliê de Pavilhões Bordados
              </h2>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Envie a imagem da bandeira de qualquer escola para recriar automaticamente no padrão bordado e artesanal do jogo.
              </p>
            </div>
          </div>

          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition cursor-pointer shrink-0"
              title="Fechar Ateliê"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body: Sidebar de Escolas + Área de Bordado */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
          {/* Sidebar de Seleção de Escola */}
          <aside className="lg:w-72 xl:w-80 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-950/80 flex flex-col shrink-0 max-h-48 lg:max-h-none">
            <div className="p-3 border-b border-slate-800 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar escola ou bairro..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {(Object.keys(DIVISION_LABELS) as DivisionFilter[]).map((divKey) => (
                  <button
                    key={divKey}
                    type="button"
                    onClick={() => setDivisionFilter(divKey)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition cursor-pointer border ${
                      divisionFilter === divKey
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {DIVISION_LABELS[divKey]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
              {filteredSchools.map((sc) => {
                const isSelected = sc.id === selectedSchool.id;
                const thumb = getActiveSchoolPavilhaoImage(sc);
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedSchoolId(sc.id)}
                    className={`w-full px-3 py-2 flex items-center justify-between gap-2.5 text-left transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/15 border-l-2 border-l-amber-400'
                        : 'hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={cleanSchoolName(sc)}
                          referrerPolicy="no-referrer"
                          className="w-9 h-6 rounded object-cover border border-amber-400/60 shrink-0 shadow-sm"
                        />
                      ) : (
                        <div
                          className="w-9 h-6 rounded border shrink-0 flex items-center justify-center text-[10px] font-black"
                          style={{
                            backgroundColor: sc.colors.primary,
                            color: sc.colors.text,
                            borderColor: sc.colors.border || '#475569'
                          }}
                        >
                          {cleanSchoolName(sc).slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {cleanSchoolName(sc)}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {sc.isInactive || sc.inactive
                            ? 'Inativa'
                            : sc.division === 'especial'
                            ? 'Especial'
                            : sc.division === 'ouro'
                            ? 'Série Ouro'
                            : sc.division === 'prata'
                            ? 'Série Prata'
                            : sc.division === 'bronze'
                            ? 'Série Bronze'
                            : 'Avaliação'}{' '}
                          • {sc.neighborhood}
                        </div>
                      </div>
                    </div>

                    {thumb && (
                      <span
                        className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                        title="Pavilhão cadastrado"
                      />
                    )}
                  </button>
                );
              })}

              {filteredSchools.length === 0 && (
                <div className="p-5 text-center text-xs text-slate-500">
                  Nenhuma escola encontrada neste filtro.
                </div>
              )}
            </div>
          </aside>

          {/* Estúdio Principal de Upload e Bordado */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-900/60">
            {/* Cabeçalho da Escola Selecionada */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border-2 shrink-0"
                  style={{
                    backgroundColor: selectedSchool.colors.primary,
                    color: selectedSchool.colors.text,
                    borderColor: selectedSchool.colors.border || '#f59e0b'
                  }}
                >
                  {cleanSchoolName(selectedSchool).charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                    {getSchoolDenomination(selectedSchool)} • {selectedSchool.neighborhood}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white truncate">
                    {cleanSchoolName(selectedSchool)}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-xs font-black transition flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
                >
                  <Upload className="w-4 h-4" />
                  <span>{sourceImage ? 'Trocar Imagem do Pavilhão' : 'Enviar Imagem do Pavilhão'}</span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {savedFeedback && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{savedFeedback}</span>
              </div>
            )}

            {/* Zona de Drop / Preview Comparativo */}
            {!sourceImage ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition cursor-pointer flex flex-col items-center justify-center gap-3 ${
                  isDragging
                    ? 'border-amber-400 bg-amber-500/10'
                    : 'border-slate-700 bg-slate-950/60 hover:border-amber-400/70 hover:bg-slate-950'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
                  <Flag className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-md">
                  <div className="text-sm sm:text-base font-black text-white">
                    Arraste a bandeira/pavilhão de {cleanSchoolName(selectedSchool)} aqui
                  </div>
                  <p className="text-xs text-slate-400">
                    Clique para escolher do computador/celular ou cole diretamente com <strong className="text-slate-200">Ctrl+V</strong>. O ateliê gera automaticamente a versão estilo bordado e artesanato com franjas douradas.
                  </p>
                </div>
                <span className="px-4 py-2 rounded-xl bg-slate-800 text-amber-300 border border-slate-700 text-xs font-bold inline-flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Selecionar Imagem (PNG, JPG, WebP, SVG)
                </span>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Comparação lado a lado: Versão Bordada (destaque) + Original */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-start rounded-2xl transition ${
                    isDragging ? 'ring-2 ring-amber-400 p-2 bg-amber-500/10' : ''
                  }`}
                >
                  {/* Destaque Principal: Versão Bordada / Artesanato */}
                  <div className="md:col-span-8 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Versão Estilo Bordado / Artesanato
                      </span>
                      {isCrafting && (
                        <span className="text-[11px] text-amber-300 flex items-center gap-1 font-semibold">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Bordando pavilhão...
                        </span>
                      )}
                    </div>

                    <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border-2 border-amber-400/60 bg-slate-950 shadow-2xl shadow-amber-500/10">
                      {embroideredPreview ? (
                        <img
                          src={embroideredPreview}
                          alt={`Pavilhão Bordado de ${cleanSchoolName(selectedSchool)}`}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-contain transition-opacity duration-200 ${
                            isCrafting ? 'opacity-60' : 'opacity-100'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                          Gerando versão bordada...
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Miniatura da Imagem Original Enviada */}
                  <div className="md:col-span-4 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      Imagem Original Enviada
                    </span>
                    <div className="aspect-[3/2] w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-inner">
                      <img
                        src={originalPreview || sourceImage}
                        alt={`Pavilhão Original de ${cleanSchoolName(selectedSchool)}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Escolha de qual versão exibir nas telas do jogo */}
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        Exibição no Jogo
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveView('embroidered')}
                          className={`px-2 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                            activeView === 'embroidered'
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          Bordado
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveView('original')}
                          className={`px-2 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                            activeView === 'original'
                              ? 'bg-blue-500/20 border-blue-400 text-blue-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          Original
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        Ambas as versões (original e bordada) ficam salvas no registro da escola.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Seletor de Técnica de Bordado / Artesanato */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-300">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>Técnica de Bordado & Artesanato</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                    {PAVILHAO_CRAFT_STYLES.map((st) => {
                      const active = craftStyle === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            optionsModifiedRef.current = true;
                            setCraftStyle(st.id);
                          }}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer space-y-1 ${
                            active
                              ? 'bg-amber-500/15 border-amber-400 shadow-md shadow-amber-500/10'
                              : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-black text-white">{st.name}</span>
                            {active && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                          </div>
                          <span className="text-[10px] font-bold text-amber-300 block">
                            {st.badge}
                          </span>
                          <p className="text-[10px] text-slate-400 leading-snug">
                            {st.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Controles Finos do Ateliê */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                  {/* Enquadramento */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Enquadramento (3:2)
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          optionsModifiedRef.current = true;
                          setFitMode('contain');
                        }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          fitMode === 'contain'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-900 text-slate-300 border-slate-700'
                        }`}
                      >
                        Inteira
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          optionsModifiedRef.current = true;
                          setFitMode('cover');
                        }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          fitMode === 'cover'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-900 text-slate-300 border-slate-700'
                        }`}
                      >
                        Preencher
                      </button>
                    </div>
                  </div>

                  {/* Intensidade do Relevo */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Relevo do Ponto
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      {[
                        { val: 1, label: 'Sutil' },
                        { val: 2, label: 'Clássico' },
                        { val: 3, label: 'Alto' }
                      ].map((lvl) => (
                        <button
                          key={lvl.val}
                          type="button"
                          onClick={() => {
                            optionsModifiedRef.current = true;
                            setIntensity(lvl.val);
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                            intensity === lvl.val
                              ? 'bg-amber-500 text-slate-950 border-amber-400'
                              : 'bg-slate-900 text-slate-300 border-slate-700'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Acabamentos de Passamanaria */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Acabamentos
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          optionsModifiedRef.current = true;
                          setGoldFringe((v) => !v);
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                          goldFringe
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-400'
                        }`}
                      >
                        Franjas Douradas
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          optionsModifiedRef.current = true;
                          setClothWave((v) => !v);
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                          clothWave
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-400'
                        }`}
                      >
                        Ondulação
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          optionsModifiedRef.current = true;
                          setGoldOutline((v) => !v);
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                          goldOutline
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-400'
                        }`}
                      >
                        Fio de Ouro
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer com Ações */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {hasExistingSaved && !confirmRemove && (
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                className="px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 border border-rose-500/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remover Pavilhão</span>
              </button>
            )}
            {confirmRemove && (
              <div className="flex items-center gap-2 bg-rose-950/80 border border-rose-500/50 px-3 py-1.5 rounded-xl">
                <span className="text-[11px] font-bold text-rose-200">Confirmar remoção?</span>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-black cursor-pointer"
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRemove(false)}
                  className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-bold cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            )}

            {embroideredPreview && (
              <button
                type="button"
                onClick={handleDownloadEmbroidered}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Baixar PNG Bordado</span>
                <span className="sm:hidden">PNG</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {!embedded && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-bold transition cursor-pointer"
              >
                Fechar
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={!embroideredPreview || isCrafting}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black transition flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/25 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Check className="w-4 h-4" />
              <span>Salvar Pavilhão da Escola</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
