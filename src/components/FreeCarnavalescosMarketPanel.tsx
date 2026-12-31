import React, { useMemo, useState } from 'react';
import { School } from '../types/carnaval';
import { CarnavalProfessional } from '../types/professionals';
import { StaffContractEngine } from '../services/staffContractEngine';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Search,
  Users
} from 'lucide-react';

interface FreeCarnavalescosMarketPanelProps {
  school: School;
  freeCarnavalescos: CarnavalProfessional[];
  isWindowOpen: boolean;
  currentSeasonMonth: SeasonMonthId;
  onStartNegotiation: (professional: CarnavalProfessional, mode: 'solo' | 'dupla') => void;
}

type FocusFilter = 'todos' | 'acabamento' | 'harmonia' | 'hibrido';
type SortKey = 'acabamento' | 'harmonia' | 'rating' | 'salary_asc';

const formatBRL = (value: number): string =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });

const formatSigned = (val: number, decimals = 1): string => {
  if (Math.abs(val) < 0.001) return '0.0';
  return `${val > 0 ? '+' : ''}${val.toFixed(decimals)}`;
};

const FOCUS_LABELS: Record<'acabamento' | 'harmonia' | 'hibrido', string> = {
  acabamento: 'Especialista em Acabamento',
  harmonia: 'Especialista em Harmonia',
  hibrido: 'Equilíbrio Acabamento & Harmonia'
};

export const FreeCarnavalescosMarketPanel: React.FC<FreeCarnavalescosMarketPanelProps> = ({
  school,
  freeCarnavalescos,
  isWindowOpen,
  currentSeasonMonth,
  onStartNegotiation
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [focusFilter, setFocusFilter] = useState<FocusFilter>('todos');
  const [onlyAffordable, setOnlyAffordable] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('acabamento');
  const [selectedId, setSelectedId] = useState<string>(freeCarnavalescos[0]?.id || '');

  const isCarnivalWeek = currentSeasonMonth === 'fevereiro';
  const canNegotiateFreeAgent = !isCarnivalWeek;

  const currentCarnavalesco = StaffContractEngine.getStaffMember(school, 'carnavalesco');
  const currentAttrs = useMemo(
    () => StaffContractEngine.getCarnavalescoAttributes(currentCarnavalesco),
    [currentCarnavalesco]
  );
  const currentSpecial = useMemo(
    () => StaffContractEngine.computeCarnavalescoSpecialModifiers(currentCarnavalesco),
    [currentCarnavalesco]
  );

  const enrichedList = useMemo(() => {
    return freeCarnavalescos.map((prof) => {
      const attrs = StaffContractEngine.getCarnavalescoAttributes(prof);
      const special = StaffContractEngine.computeCarnavalescoSpecialModifiers(prof);
      const signingBonus = prof.signingBonus || Math.round(prof.salary * 0.35);
      return {
        prof,
        attrs,
        special,
        signingBonus
      };
    });
  }, [freeCarnavalescos]);

  const filteredList = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return enrichedList
      .filter(({ prof, attrs, signingBonus }) => {
        if (focusFilter !== 'todos' && attrs.signatureTrait.focus !== focusFilter) {
          return false;
        }
        if (onlyAffordable && signingBonus > school.budget) {
          return false;
        }
        if (q) {
          const haystack = [
            prof.name,
            prof.originCity,
            prof.reputation,
            attrs.signatureTrait.name,
            attrs.signatureTrait.summary,
            ...prof.specialties
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'acabamento') {
          return b.attrs.acabamento - a.attrs.acabamento || b.prof.rating - a.prof.rating;
        }
        if (sortBy === 'harmonia') {
          return b.attrs.harmonia - a.attrs.harmonia || b.prof.rating - a.prof.rating;
        }
        if (sortBy === 'salary_asc') {
          return a.prof.salary - b.prof.salary || b.prof.rating - a.prof.rating;
        }
        return b.prof.rating - a.prof.rating;
      });
  }, [enrichedList, focusFilter, onlyAffordable, school.budget, searchQuery, sortBy]);

  const selectedItem =
    filteredList.find((item) => item.prof.id === selectedId) || filteredList[0] || null;

  const avgFreeAcabamento = useMemo(() => {
    if (enrichedList.length === 0) return 0;
    return Math.round(
      enrichedList.reduce((sum, item) => sum + item.attrs.acabamento, 0) / enrichedList.length
    );
  }, [enrichedList]);

  const avgFreeHarmonia = useMemo(() => {
    if (enrichedList.length === 0) return 0;
    return Math.round(
      enrichedList.reduce((sum, item) => sum + item.attrs.harmonia, 0) / enrichedList.length
    );
  }, [enrichedList]);

  return (
    <div className="space-y-5">
      {/* Referência do Titular Atual vs Mercado de Livres */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Titular no Barracão</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-200 font-medium">{currentAttrs.signatureTrait.name}</span>
            <span aria-hidden="true">·</span>
            <span>{FOCUS_LABELS[currentAttrs.signatureTrait.focus]}</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white truncate">
            {currentCarnavalesco.name}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 tabular-nums">
            <span>
              Nível <strong className="text-white">{currentCarnavalesco.rating}</strong>
            </span>
            <span>
              Acabamento <strong className="text-amber-300">{currentAttrs.acabamento}</strong>
            </span>
            <span>
              Harmonia <strong className="text-emerald-300">{currentAttrs.harmonia}</strong>
            </span>
            <span>
              Bônus ativos: Aleg {formatSigned(currentSpecial.alegoriasDelta)} · Fant{' '}
              {formatSigned(currentSpecial.fantasiasDelta)} · Harm{' '}
              {formatSigned(currentSpecial.harmoniaDelta)} · Evol{' '}
              {formatSigned(currentSpecial.evolucaoDelta)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800 pt-3 lg:pt-0 lg:pl-6 tabular-nums">
          <div>
            <div className="text-xs text-slate-400">Livres disponíveis</div>
            <div className="text-xl font-bold text-white">{enrichedList.length}</div>
            <div className="text-[11px] text-slate-500">Sem multa rescisória</div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Média Acab. / Harm.</div>
            <div className="text-xl font-bold text-amber-400">
              {avgFreeAcabamento} <span className="text-slate-600 font-normal">/</span>{' '}
              <span className="text-emerald-400">{avgFreeHarmonia}</span>
            </div>
            <div className="text-[11px] text-slate-500">Caixa: {formatBRL(school.budget)}</div>
          </div>
        </div>
      </div>

      {/* Aviso contextual fora da janela tradicional (Agentes livres continuam contratáveis até Janeiro) */}
      {!isWindowOpen && (
        <div className="p-3.5 rounded-lg bg-slate-900 border border-amber-500/35 text-xs text-amber-200 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            {isCarnivalWeek
              ? 'Desfiles de Fevereiro em andamento: novas contratações de carnavalescos livres reabrem em Março.'
              : 'Janela principal fechada, mas carnavalescos livres (sem multa) podem assinar contratação emergencial com -6% de entrosamento inicial.'}
          </span>
        </div>
      )}

      {/* Barra de Filtros & Ordenação */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar carnavalesco, cidade ou atributo especial..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400 focus:outline-none text-xs text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg overflow-x-auto">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'acabamento', label: 'Acabamento' },
                { id: 'harmonia', label: 'Harmonia' },
                { id: 'hibrido', label: 'Híbridos' }
              ] as { id: FocusFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFocusFilter(opt.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  focusFilter === opt.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setOnlyAffordable((prev) => !prev)}
            className={`px-3 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              onlyAffordable
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-800 bg-slate-950 text-slate-300 hover:text-white'
            }`}
          >
            <Check className={`w-3.5 h-3.5 ${onlyAffordable ? 'opacity-100' : 'opacity-30'}`} />
            <span>Cabem no caixa</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Ordenar carnavalescos livres"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-400 focus:outline-none text-xs text-slate-200"
          >
            <option value="acabamento">Ordenar: Melhor Acabamento</option>
            <option value="harmonia">Ordenar: Melhor Harmonia</option>
            <option value="rating">Ordenar: Maior Nível Geral</option>
            <option value="salary_asc">Ordenar: Menor Salário Anual</option>
          </select>
        </div>
      </div>

      {/* Layout Principal: Tabela Comparativa (7 cols) + Dossiê Técnico (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Lista Executiva */}
        <div className="xl:col-span-7 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                  <th className="text-left py-3 px-4 font-semibold">Carnavalesco e Atributo Especial</th>
                  <th className="text-right py-3 px-2.5 font-semibold">Nível</th>
                  <th className="text-right py-3 px-2.5 font-semibold">Acab.</th>
                  <th className="text-right py-3 px-2.5 font-semibold">Harm.</th>
                  <th className="text-right py-3 px-3 font-semibold">Salário / Ano</th>
                  <th className="text-right py-3 px-4 font-semibold">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 tabular-nums">
                {filteredList.map(({ prof, attrs, signingBonus }) => {
                  const isSelected = selectedItem?.prof.id === prof.id;
                  const acabDiff = attrs.acabamento - currentAttrs.acabamento;
                  const harmDiff = attrs.harmonia - currentAttrs.harmonia;
                  const affordable = school.budget >= signingBonus;

                  return (
                    <tr
                      key={prof.id}
                      onClick={() => setSelectedId(prof.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-amber-500/10' : 'hover:bg-slate-950/50'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white text-sm flex items-center gap-1.5">
                          <span>{prof.name}</span>
                          {prof.isDupla && (
                            <span className="text-[11px] font-normal text-slate-400">· Dupla</span>
                          )}
                        </div>
                        <div className="text-slate-400 mt-0.5 truncate max-w-[270px]">
                          <span className="text-amber-300 font-medium">{attrs.signatureTrait.name}</span>
                          <span className="mx-1.5 text-slate-600">·</span>
                          <span>{prof.originCity}</span>
                        </div>
                      </td>

                      <td className="py-3 px-2.5 text-right font-bold text-slate-200 text-sm">
                        {prof.rating}
                      </td>

                      <td className="py-3 px-2.5 text-right">
                        <div className="font-bold text-amber-300 text-sm">{attrs.acabamento}</div>
                        <div
                          className={`text-[11px] font-medium ${
                            acabDiff > 0
                              ? 'text-emerald-400'
                              : acabDiff < 0
                              ? 'text-rose-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {acabDiff > 0 ? `+${acabDiff}` : acabDiff}
                        </div>
                      </td>

                      <td className="py-3 px-2.5 text-right">
                        <div className="font-bold text-emerald-300 text-sm">{attrs.harmonia}</div>
                        <div
                          className={`text-[11px] font-medium ${
                            harmDiff > 0
                              ? 'text-emerald-400'
                              : harmDiff < 0
                              ? 'text-rose-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {harmDiff > 0 ? `+${harmDiff}` : harmDiff}
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right">
                        <div className="font-semibold text-white">{formatBRL(prof.salary)}</div>
                        <div className={`text-[11px] ${affordable ? 'text-slate-400' : 'text-rose-400'}`}>
                          Luvas {formatBRL(signingBonus)}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          disabled={!canNegotiateFreeAgent}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(prof.id);
                            onStartNegotiation(prof, 'solo');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                            canNegotiateFreeAgent
                              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          Contratar
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredList.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 px-4 text-center space-y-2">
                      <div className="text-sm font-semibold text-slate-200">
                        Nenhum carnavalesco livre encontrado com esses filtros.
                      </div>
                      <p className="text-xs text-slate-400">
                        Ajuste o foco de atributo ou desmarque o filtro de caixa para ver todos os nomes livres.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setFocusFilter('todos');
                          setOnlyAffordable(false);
                        }}
                        className="mt-1 px-3.5 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-amber-300 transition-colors"
                      >
                        Limpar filtros
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dossiê Técnico do Carnavalesco Selecionado */}
        <div className="xl:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
          {selectedItem ? (
            <>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-emerald-400 font-semibold">Agente Livre · Sem Multa</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.prof.originCity}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedItem.prof.experienceYears} anos de pista</span>
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {selectedItem.prof.name}
                </h3>
                <p className="text-xs text-slate-300">{selectedItem.prof.reputation}</p>
              </div>

              {/* Comparativo Acabamento & Harmonia */}
              <div className="pt-4 border-t border-slate-800 space-y-3.5 tabular-nums">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">Acabamento (Alegorias e Fantasias)</span>
                    <span>
                      <strong className="text-amber-300 text-sm">{selectedItem.attrs.acabamento}</strong>
                      <span className="text-slate-500 ml-1.5">
                        vs {currentAttrs.acabamento} atual (
                        {selectedItem.attrs.acabamento - currentAttrs.acabamento >= 0 ? '+' : ''}
                        {selectedItem.attrs.acabamento - currentAttrs.acabamento})
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${selectedItem.attrs.acabamento}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">Harmonia (Leitura, Conforto e Canto)</span>
                    <span>
                      <strong className="text-emerald-300 text-sm">{selectedItem.attrs.harmonia}</strong>
                      <span className="text-slate-500 ml-1.5">
                        vs {currentAttrs.harmonia} atual (
                        {selectedItem.attrs.harmonia - currentAttrs.harmonia >= 0 ? '+' : ''}
                        {selectedItem.attrs.harmonia - currentAttrs.harmonia})
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 rounded-full"
                      style={{ width: `${selectedItem.attrs.harmonia}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Atributo Especial de Assinatura */}
              <div className="pt-4 border-t border-slate-800 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-sm font-bold text-white">
                    {selectedItem.attrs.signatureTrait.name}
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">
                    {FOCUS_LABELS[selectedItem.attrs.signatureTrait.focus]}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedItem.attrs.signatureTrait.summary}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 tabular-nums text-xs">
                  <div className="py-2 px-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Alegorias</div>
                    <div
                      className={`font-bold mt-0.5 ${
                        selectedItem.special.alegoriasDelta >= 0 ? 'text-amber-300' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(selectedItem.special.alegoriasDelta)}
                    </div>
                  </div>
                  <div className="py-2 px-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Fantasias</div>
                    <div
                      className={`font-bold mt-0.5 ${
                        selectedItem.special.fantasiasDelta >= 0 ? 'text-amber-300' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(selectedItem.special.fantasiasDelta)}
                    </div>
                  </div>
                  <div className="py-2 px-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Harmonia</div>
                    <div
                      className={`font-bold mt-0.5 ${
                        selectedItem.special.harmoniaDelta >= 0 ? 'text-emerald-300' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(selectedItem.special.harmoniaDelta)}
                    </div>
                  </div>
                  <div className="py-2 px-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Evolução</div>
                    <div
                      className={`font-bold mt-0.5 ${
                        selectedItem.special.evolucaoDelta >= 0 ? 'text-emerald-300' : 'text-rose-400'
                      }`}
                    >
                      {formatSigned(selectedItem.special.evolucaoDelta)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Perfil e Histórico */}
              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
                <p className="text-slate-300 leading-relaxed">{selectedItem.prof.bio}</p>
                <div className="text-slate-400">
                  <strong className="text-slate-200">Credenciais:</strong> {selectedItem.prof.historyHighlights}
                </div>
                <div className="text-slate-400">
                  <strong className="text-slate-200">Especialidades:</strong>{' '}
                  {selectedItem.prof.specialties.join(' · ')}
                </div>
              </div>

              {/* Resumo Financeiro e Ações de Contratação */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
                  <div>
                    <div className="text-slate-400">Pedido anual</div>
                    <div className="font-bold text-white mt-0.5">
                      {formatBRL(selectedItem.prof.salary)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Luvas estimadas</div>
                    <div
                      className={`font-bold mt-0.5 ${
                        school.budget >= selectedItem.signingBonus ? 'text-amber-300' : 'text-rose-400'
                      }`}
                    >
                      {formatBRL(selectedItem.signingBonus)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Multa rival</div>
                    <div className="font-bold text-emerald-400 mt-0.5">R$ 0</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={!canNegotiateFreeAgent}
                    onClick={() => onStartNegotiation(selectedItem.prof, 'solo')}
                    className={`flex-1 px-4 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      canNegotiateFreeAgent
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Negociar Contrato Solo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {selectedItem.prof.willingToFormDupla && (
                    <button
                      type="button"
                      disabled={!canNegotiateFreeAgent}
                      onClick={() => onStartNegotiation(selectedItem.prof, 'dupla')}
                      className={`px-4 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                        canNegotiateFreeAgent
                          ? 'border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-100'
                          : 'border-slate-800 bg-slate-950/40 text-slate-600 cursor-not-allowed'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>Formar Dupla</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">
              Selecione um carnavalesco livre na tabela para abrir o dossiê completo de Acabamento e Harmonia.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
