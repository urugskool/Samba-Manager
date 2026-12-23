import React, { useState, useMemo, useEffect } from 'react';
import { School, YearHistory } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  computeInterpretesRanking,
  InterpreteRankingEntry,
  INTERPRETES_CAMPEOES_HISTORICO,
  getChampionInterpretesByYear
} from '../services/interpretesRankingService';
import { getTopDivisionMetadata } from '../services/carnavalescosRankingService';
import { getLatestCompletedCarnavalYear } from '../services/liesaRankingService';
import {
  X,
  Search,
  Crown,
  Mic,
  ChevronRight,
  Info,
  RotateCcw,
  History,
  ListOrdered
} from 'lucide-react';

interface InterpretesRankingModalProps {
  isOpen: boolean;
  onClose: () => void;
  schools: School[];
  inGameHistory?: YearHistory[];
  currentYear?: number;
  onSelectSchool?: (schoolId: string) => void;
  embedded?: boolean;
}

type ViewMode = 'ranking' | 'timeline';
type SortMode = 'titles' | 'solo' | 'recent' | 'name';

export const InterpretesRankingModal: React.FC<InterpretesRankingModalProps> = ({
  isOpen,
  onClose,
  schools,
  inGameHistory = [],
  currentYear = 2027,
  onSelectSchool,
  embedded = false
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('ranking');
  const [sortMode, setSortMode] = useState<SortMode>('titles');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  useEffect(() => {
    if (embedded || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [embedded, isOpen, onClose]);

  const latestCompletedYear = useMemo(
    () => getLatestCompletedCarnavalYear(inGameHistory, currentYear),
    [inGameHistory, currentYear]
  );

  const rankingSummary = useMemo(
    () => computeInterpretesRanking(schools, inGameHistory),
    [schools, inGameHistory]
  );

  const filteredAndSortedEntries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    let list = rankingSummary.entries.filter((entry) => {
      if (!q) return true;

      const matchesName = entry.name.toLowerCase().includes(q);
      const matchesSchool = entry.schools.some((s) => s.schoolName.toLowerCase().includes(q));
      const matchesTitleDetail = entry.titles.some(
        (t) =>
          t.year.toString().includes(q) ||
          (t.enredo && t.enredo.toLowerCase().includes(q)) ||
          t.divisionName.toLowerCase().includes(q) ||
          t.organizer.toLowerCase().includes(q)
      );
      return matchesName || matchesSchool || matchesTitleDetail;
    });

    list = [...list].sort((a, b) => {
      if (sortMode === 'solo') {
        if (b.soloTitles !== a.soloTitles) return b.soloTitles - a.soloTitles;
        if (b.totalTitles !== a.totalTitles) return b.totalTitles - a.totalTitles;
        return b.lastYear - a.lastYear;
      }
      if (sortMode === 'recent') {
        if (b.lastYear !== a.lastYear) return b.lastYear - a.lastYear;
        if (b.totalTitles !== a.totalTitles) return b.totalTitles - a.totalTitles;
        return a.name.localeCompare(b.name, 'pt-BR');
      }
      if (sortMode === 'name') {
        return a.name.localeCompare(b.name, 'pt-BR');
      }
      if (b.totalTitles !== a.totalTitles) return b.totalTitles - a.totalTitles;
      if (b.soloTitles !== a.soloTitles) return b.soloTitles - a.soloTitles;
      if (b.lastYear !== a.lastYear) return b.lastYear - a.lastYear;
      return a.name.localeCompare(b.name, 'pt-BR');
    });

    return list;
  }, [rankingSummary.entries, searchQuery, sortMode]);

  const computedDisplayPositions = useMemo(() => {
    const posMap = new Map<string, number>();
    let currentRank = 1;
    filteredAndSortedEntries.forEach((entry, idx) => {
      if (idx > 0 && sortMode === 'titles') {
        const prev = filteredAndSortedEntries[idx - 1];
        if (entry.totalTitles === prev.totalTitles) {
          posMap.set(entry.canonicalKey, posMap.get(prev.canonicalKey) || currentRank);
          return;
        }
      }
      if (idx > 0 && sortMode === 'solo') {
        const prev = filteredAndSortedEntries[idx - 1];
        if (entry.soloTitles === prev.soloTitles) {
          posMap.set(entry.canonicalKey, posMap.get(prev.canonicalKey) || currentRank);
          return;
        }
      }
      currentRank = idx + 1;
      posMap.set(entry.canonicalKey, currentRank);
    });
    return posMap;
  }, [filteredAndSortedEntries, sortMode]);

  const timelineRows = useMemo(() => {
    const yearsSet = new Set<number>();
    for (let y = 1932; y <= 2026; y++) yearsSet.add(y);
    inGameHistory.forEach((h) => {
      if (h.year && h.year > 2026) yearsSet.add(h.year);
    });

    const q = searchQuery.toLowerCase().trim();
    const sortedYears = Array.from(yearsSet).sort((a, b) => b - a);

    return sortedYears
      .map((year) => {
        if (year === 1938) {
          return {
            year,
            specialNote: 'As escolas desfilaram, mas não foram julgadas.',
            entries: []
          };
        }
        if (year === 1952) {
          return {
            year,
            specialNote: 'A apuração oficial não foi realizada.',
            entries: []
          };
        }
        if (year === 2021) {
          return {
            year,
            specialNote: 'Desfiles cancelados devido à pandemia de Covid-19.',
            entries: []
          };
        }

        const entries = getChampionInterpretesByYear(year, inGameHistory, schools);
        return {
          year,
          specialNote: null as string | null,
          entries
        };
      })
      .filter((row) => {
        if (!q) return true;
        if (row.year.toString().includes(q)) return true;
        if (row.specialNote && row.specialNote.toLowerCase().includes(q)) return true;
        return row.entries.some(
          (e) =>
            e.schoolName.toLowerCase().includes(q) ||
            e.displayLabel.toLowerCase().includes(q) ||
            (e.leagueOrRound && e.leagueOrRound.toLowerCase().includes(q))
        );
      });
  }, [inGameHistory, schools, searchQuery]);

  if (!embedded && !isOpen) return null;

  const resetFilters = () => {
    setSortMode('titles');
    setSearchQuery('');
  };

  const handleSchoolNavigate = (schoolId: string, schoolName: string) => {
    if (!onSelectSchool) return;
    const match =
      schools.find((s) => s.id === schoolId) ||
      schools.find((s) => cleanSchoolName(s).toLowerCase() === schoolName.toLowerCase());
    if (match) {
      if (!embedded) onClose();
      onSelectSchool(match.id);
    }
  };

  return (
    <div
      className={
        embedded
          ? 'w-full pb-12 animate-fadeIn'
          : 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-2 sm:p-4'
      }
      onClick={embedded ? undefined : onClose}
    >
      <div
        className={
          embedded
            ? 'w-full bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl flex flex-col overflow-hidden'
            : 'w-full max-w-6xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden'
        }
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Mic className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="tabular-nums">
                Palmarés da 1ª Divisão · 1932–{latestCompletedYear}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white mt-0.5 truncate">
              Ranking Histórico de Intérpretes Campeões
            </h2>
          </div>

          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar Ranking de Intérpretes"
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* KPI Summary Strip + View Switcher */}
        <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 space-y-3 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('ranking')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'ranking'
                    ? 'bg-sky-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>Ranking Geral</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'timeline'
                    ? 'bg-sky-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>Cronologia (1932–{latestCompletedYear})</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>
                {viewMode === 'ranking'
                  ? 'Clique em qualquer intérprete para abrir escolas, enredos e parcerias'
                  : 'Ordem decrescente de todas as edições da 1ª divisão'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Recordista Histórico
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="text-sm font-black text-white truncate">
                  {rankingSummary.leader?.name || '—'}
                </span>
                <span className="text-sm font-black font-mono tabular-nums text-amber-400 shrink-0">
                  {rankingSummary.leader?.totalTitles || 0}x
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Intérpretes Campeões
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="text-sm font-black font-mono tabular-nums text-white">
                  {rankingSummary.entries.length}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  Vozes campeãs da elite
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Edições & Faixas Catalogadas
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="text-sm font-black font-mono tabular-nums text-white">
                  {rankingSummary.totalCatalogedEditions} edições
                </span>
                <span className="text-[11px] font-mono tabular-nums text-slate-400">
                  {rankingSummary.totalChampionRecords} faixas
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Escopo Oficial
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="text-sm font-black text-sky-300 truncate">
                  Grupo Especial
                </span>
                <span className="text-[11px] font-mono tabular-nums text-slate-400 shrink-0">
                  1932–{latestCompletedYear}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {viewMode === 'ranking' ? (
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 self-start">
                {(
                  [
                    { id: 'titles', label: 'Mais Títulos' },
                    { id: 'solo', label: 'Solo' },
                    { id: 'recent', label: 'Mais Recente' },
                    { id: 'name', label: 'A–Z' }
                  ] as { id: SortMode; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortMode(opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                      sortMode === opt.id
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400">
                {INTERPRETES_CAMPEOES_HISTORICO.length} registros históricos oficiais + temporadas simuladas
              </div>
            )}

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar intérprete, escola, enredo ou ano..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-sky-500/60 rounded-xl pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 outline-none transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {viewMode === 'ranking' ? (
            filteredAndSortedEntries.length === 0 ? (
              <div className="p-10 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-3">
                <p className="text-sm font-bold text-slate-300">
                  Nenhum intérprete encontrado para os filtros aplicados.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Limpar filtros</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-900 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        <th className="py-3 px-4 w-16 text-center">Pos.</th>
                        <th className="py-3 px-4">Intérprete Oficial</th>
                        <th className="py-3 px-4 hidden md:table-cell">Escolas Campeãs</th>
                        <th className="py-3 px-3 text-center w-20">Solo</th>
                        <th className="py-3 px-3 text-center w-24">Dupla / Trio</th>
                        <th className="py-3 px-3 text-center w-28">Período</th>
                        <th className="py-3 px-4 text-right w-24">Títulos</th>
                        <th className="py-3 px-3 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredAndSortedEntries.map((entry: InterpreteRankingEntry) => {
                        const displayPos = computedDisplayPositions.get(entry.canonicalKey) || entry.position;
                        const isExpanded = expandedKey === entry.canonicalKey;
                        const isTop3 = sortMode === 'titles' && displayPos <= 3;

                        return (
                          <React.Fragment key={entry.canonicalKey}>
                            <tr
                              onClick={() =>
                                setExpandedKey((prev) =>
                                  prev === entry.canonicalKey ? null : entry.canonicalKey
                                )
                              }
                              className={`hover:bg-slate-900/70 transition cursor-pointer ${
                                isExpanded ? 'bg-slate-900/80' : ''
                              }`}
                            >
                              <td className="py-3 px-4 text-center font-mono tabular-nums font-black">
                                {isTop3 ? (
                                  <span
                                    className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs border ${
                                      displayPos === 1
                                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                                        : displayPos === 2
                                        ? 'bg-slate-300/20 text-slate-200 border-slate-400/40'
                                        : 'bg-amber-700/25 text-amber-400 border-amber-600/40'
                                    }`}
                                  >
                                    {displayPos}º
                                  </span>
                                ) : (
                                  <span className="text-slate-400">{displayPos}º</span>
                                )}
                              </td>

                              <td className="py-3 px-4">
                                <span className="font-bold text-white text-sm">
                                  {entry.name}
                                </span>
                                <div className="md:hidden text-[11px] text-slate-400 mt-0.5">
                                  {entry.schools
                                    .map((s) => (s.count > 1 ? `${s.schoolName} (${s.count}x)` : s.schoolName))
                                    .join(' · ')}
                                </div>
                              </td>

                              <td className="py-3 px-4 hidden md:table-cell text-slate-300">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                                  {entry.schools.map((s) => (
                                    <span
                                      key={`${entry.canonicalKey}-${s.schoolName}`}
                                      className="inline-flex items-center gap-1.5 text-slate-200"
                                    >
                                      {s.colors?.primary && (
                                        <span
                                          className="w-2 h-2 rounded-full shrink-0"
                                          style={{ backgroundColor: s.colors.primary }}
                                        />
                                      )}
                                      <span>{s.schoolName}</span>
                                      {s.count > 1 && (
                                        <span className="font-mono tabular-nums text-sky-300 font-bold">
                                          {s.count}x
                                        </span>
                                      )}
                                    </span>
                                  ))}
                                </div>
                              </td>

                              <td className="py-3 px-3 text-center font-mono tabular-nums text-slate-200 font-semibold">
                                {entry.soloTitles}
                              </td>

                              <td className="py-3 px-3 text-center font-mono tabular-nums text-slate-400 font-semibold">
                                {entry.sharedTitles}
                              </td>

                              <td className="py-3 px-3 text-center font-mono tabular-nums text-slate-400 whitespace-nowrap">
                                {entry.firstYear === entry.lastYear
                                  ? entry.firstYear
                                  : `${entry.firstYear}–${entry.lastYear}`}
                              </td>

                              <td className="py-3 px-4 text-right">
                                <span className="inline-flex items-center gap-1 font-mono tabular-nums font-black text-sm text-amber-300">
                                  {displayPos === 1 && sortMode === 'titles' && (
                                    <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                  )}
                                  {entry.totalTitles}
                                </span>
                              </td>

                              <td className="py-3 px-3 text-right">
                                <ChevronRight
                                  className={`w-4 h-4 text-slate-500 transition-transform ${
                                    isExpanded ? 'rotate-90 text-sky-400' : ''
                                  }`}
                                />
                              </td>
                            </tr>

                            {isExpanded && (
                              <tr className="bg-slate-900/50">
                                <td colSpan={8} className="p-4 border-t border-slate-800">
                                  <div className="space-y-2">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                                      Conquistas de {entry.name} ({entry.totalTitles}{' '}
                                      {entry.totalTitles === 1 ? 'título' : 'títulos'})
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                      {entry.titles.map((title, tIdx) => (
                                        <div
                                          key={`${entry.canonicalKey}-${title.year}-${title.schoolId}-${tIdx}`}
                                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-3"
                                        >
                                          <div className="space-y-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                              <span className="font-mono tabular-nums font-black text-amber-300 text-xs">
                                                {title.year}
                                              </span>
                                              <button
                                                type="button"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleSchoolNavigate(title.schoolId, title.schoolName);
                                                }}
                                                className={`font-bold text-white text-xs text-left ${
                                                  onSelectSchool
                                                    ? 'hover:text-sky-300 underline decoration-dotted cursor-pointer'
                                                    : ''
                                                }`}
                                              >
                                                {title.schoolName}
                                              </button>
                                              {title.isInGame && (
                                                <span className="text-[10px] font-bold text-emerald-300">
                                                  · Simulação
                                                </span>
                                              )}
                                            </div>

                                            {title.enredo && (
                                              <div className="text-[11px] text-slate-300 italic truncate" title={title.enredo}>
                                                "{title.enredo}"
                                              </div>
                                            )}

                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                                              <span>
                                                {title.divisionName} ({title.organizer})
                                                {title.leagueOrRound &&
                                                title.leagueOrRound !== title.organizer
                                                  ? ` · ${title.leagueOrRound}`
                                                  : ''}
                                              </span>
                                              <span>·</span>
                                              <span>
                                                {title.isSolo
                                                  ? 'Voz solo'
                                                  : `Com: ${title.coInterpretes.join(', ')}`}
                                              </span>
                                            </div>

                                            {title.note && (
                                              <div className="text-[10px] text-slate-400 pt-0.5">
                                                {title.note}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-4 w-20">Ano</th>
                      <th className="py-3 px-4">Escola Campeã</th>
                      <th className="py-3 px-4">Intérprete Oficial</th>
                      <th className="py-3 px-4 hidden sm:table-cell">Liga / Organização</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {timelineRows.map((row) => {
                      const divMeta = getTopDivisionMetadata(row.year);
                      if (row.specialNote) {
                        return (
                          <tr key={`year-${row.year}`} className="bg-slate-900/30">
                            <td className="py-2.5 px-4 font-mono tabular-nums font-bold text-slate-500">
                              {row.year}
                            </td>
                            <td colSpan={3} className="py-2.5 px-4 text-slate-400 italic">
                              {row.specialNote}
                            </td>
                          </tr>
                        );
                      }

                      return row.entries.map((entry, idx) => (
                        <tr
                          key={`year-${row.year}-${entry.schoolId}-${idx}`}
                          className="hover:bg-slate-900/60 transition"
                        >
                          <td className="py-2.5 px-4 font-mono tabular-nums font-black text-amber-300">
                            {idx === 0 ? row.year : ''}
                          </td>
                          <td className="py-2.5 px-4">
                            <button
                              type="button"
                              onClick={() => handleSchoolNavigate(entry.schoolId, entry.schoolName)}
                              className={`font-bold text-white text-left ${
                                onSelectSchool
                                  ? 'hover:text-sky-300 underline decoration-dotted cursor-pointer'
                                  : ''
                              }`}
                            >
                              {entry.schoolName}
                            </button>
                            {entry.isInGame && (
                              <span className="ml-2 text-[10px] font-bold text-emerald-300">
                                · Simulação
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-4">
                            {entry.entryType === 'unknown' ? (
                              <span className="text-slate-500 italic">Não registrado (*)</span>
                            ) : (
                              <span className="font-semibold text-sky-200">{entry.displayLabel}</span>
                            )}
                          </td>
                          <td className="py-2.5 px-4 hidden sm:table-cell text-slate-400">
                            {entry.leagueOrRound || divMeta.organizer}
                          </td>
                        </tr>
                      ));
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Methodological Note */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div className="font-bold text-slate-300">Critérios de Contabilização Histórica</div>
            <p>
              • Em títulos divididos no microfone (duplas ou trios de intérpretes), cada integrante recebe 1 título no total, com separação clara entre conquistas <strong>Solo</strong> e <strong>Dupla / Trio</strong>.
            </p>
            <p>
              • Edições sem julgamento ou canceladas (<strong>1938</strong>, <strong>1952</strong> e <strong>2021</strong>) não geram títulos. Em <strong>1984</strong>, a conquista da Mangueira (Segunda-Feira + Supercampeonato) conta como 1 título da edição para Jamelão. Registros sem intérprete documentado nos arquivos (<strong>1934 A Hora</strong>, <strong>1937</strong> e <strong>1950 UGESB</strong>) permanecem marcados como não registrados (*).
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-400 shrink-0">
          <span className="text-[11px]">
            Acervo histórico 1932–2026 integrado às temporadas simuladas a partir de 2027.
          </span>
          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition cursor-pointer whitespace-nowrap shrink-0"
            >
              Fechar Ranking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
