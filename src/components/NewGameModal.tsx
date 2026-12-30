import React, { useState } from 'react';
import { School, DivisionId } from '../types/carnaval';
import { getSchoolConsolidatedStats } from '../data/carnavalData';
import { Trophy, Shield, Sparkles, User, Search } from 'lucide-react';
import { soundService } from '../services/soundService';
import {
  cleanSchoolName,
  getSchoolCorporateName,
  getSchoolDenomination
} from '../utils/schoolNameUtils';

interface NewGameModalProps {
  isOpen: boolean;
  especialSchools: School[];
  ouroSchools: School[];
  prataSchools: School[];
  bronzeSchools: School[];
  avaliacaoSchools?: School[];
  inactiveSchools?: School[];
  onStartGame: (selectedSchoolId: string | null, managerName: string) => void;
  onOpenCreateMode?: () => void;
  onClose?: () => void;
}

export const NewGameModal: React.FC<NewGameModalProps> = ({
  isOpen,
  especialSchools,
  ouroSchools,
  prataSchools,
  bronzeSchools,
  avaliacaoSchools = [],
  inactiveSchools = [],
  onStartGame,
  onOpenCreateMode,
  onClose
}) => {
  const [managerName, setManagerName] = useState<string>('Diretor Presidente');
  const [selectedDivision, setSelectedDivision] = useState<DivisionId | 'inativas'>('especial');
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(especialSchools[0]?.id || 'viradouro');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSpectator, setIsSpectator] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeSchoolList =
    selectedDivision === 'especial'
      ? especialSchools
      : selectedDivision === 'ouro'
      ? ouroSchools
      : selectedDivision === 'prata'
      ? prataSchools
      : selectedDivision === 'bronze'
      ? bronzeSchools
      : selectedDivision === 'avaliacao'
      ? avaliacaoSchools
      : inactiveSchools;

  const filteredSchoolList = activeSchoolList.filter((s) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.shortName.toLowerCase().includes(q) ||
      s.neighborhood.toLowerCase().includes(q)
    );
  });

  const currentSelectedSchool =
    activeSchoolList.find((s) => s.id === selectedSchoolId) ||
    filteredSchoolList[0] ||
    activeSchoolList[0];

  const isSelectedInactive = Boolean(
    currentSelectedSchool && (currentSelectedSchool.isInactive || currentSelectedSchool.inactive)
  );

  const handleConfirm = () => {
    soundService.playGavel();
    onStartGame(
      isSpectator ? null : currentSelectedSchool?.id || selectedSchoolId,
      managerName
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Title */}
        <div className="text-center pb-4 border-b border-slate-800 space-y-1 relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute right-0 top-0 text-slate-400 hover:text-white p-1 rounded-lg text-xs"
            >
              ✕
            </button>
          )}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5" />
            <span>NOVA CARREIRA • CARNAVAL 2027</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Samba Manager • O Simulador das Escolas de Samba
          </h2>
          <p className="text-xs text-slate-400">
            Assuma o comando de uma agremiação no Grupo Especial, Série Ouro, Série Prata, Série Bronze ou Grupo de Avaliação a partir do Carnaval 2027.
          </p>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5 pr-1">
          {/* Manager Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <User className="w-4 h-4 text-amber-400" />
              <span>Nome do Diretor / Presidente da Agremiação</span>
            </label>
            <input
              type="text"
              value={managerName}
              onChange={(e) => setManagerName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 font-semibold"
              placeholder="Ex: Laíla da Beija-Flor, Fernando Pamplona..."
            />
          </div>

          {/* Mode Switch: Manage School vs Create School vs Spectator Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <button
              type="button"
              onClick={() => setIsSpectator(false)}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                !isSpectator
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Comandar Escola</span>
            </button>

            {onOpenCreateMode && (
              <button
                type="button"
                onClick={onOpenCreateMode}
                className="py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer bg-gradient-to-r from-purple-900/60 to-indigo-900/60 hover:from-purple-800 hover:to-indigo-800 text-purple-200 border border-purple-500/40"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Criar sua Escola</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsSpectator(true)}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                isSpectator
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Modo Observador</span>
            </button>
          </div>

          {!isSpectator && (
            <div className="space-y-4">
              {/* Division Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-1 gap-2">
                <span className="text-xs font-bold text-slate-300">Escolha a Divisão de Início:</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedDivision('especial');
                      setSelectedSchoolId(especialSchools[0]?.id || '');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedDivision === 'especial'
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Grupo Especial ({especialSchools.length})
                  </button>
                  <button
                    onClick={() => {
                      setSelectedDivision('ouro');
                      setSelectedSchoolId(ouroSchools[0]?.id || '');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedDivision === 'ouro'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Série Ouro ({ouroSchools.length})
                  </button>
                  <button
                    onClick={() => {
                      setSelectedDivision('prata');
                      setSelectedSchoolId(prataSchools[0]?.id || '');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedDivision === 'prata'
                        ? 'bg-slate-300 text-slate-950'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Série Prata ({prataSchools.length})
                  </button>
                  <button
                    onClick={() => {
                      setSelectedDivision('bronze');
                      setSelectedSchoolId(bronzeSchools[0]?.id || '');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedDivision === 'bronze'
                        ? 'bg-amber-700 text-amber-100 ring-1 ring-amber-500'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Série Bronze ({bronzeSchools.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDivision('avaliacao');
                      setSelectedSchoolId(avaliacaoSchools[0]?.id || '');
                      setSearchTerm('');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      selectedDivision === 'avaliacao'
                        ? 'bg-purple-600 text-white ring-1 ring-purple-400'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Avaliação ({avaliacaoSchools.length})
                  </button>
                  {inactiveSchools.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDivision('inativas');
                        setSelectedSchoolId(inactiveSchools[0]?.id || '');
                        setSearchTerm('');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        selectedDivision === 'inativas'
                          ? 'bg-rose-600 text-white ring-1 ring-rose-400'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Inativas / Extintas ({inactiveSchools.length})
                    </button>
                  )}
                </div>
              </div>

              {selectedDivision === 'inativas' && (
                <div className="p-3 rounded-xl bg-slate-950 border border-rose-500/30 text-[11px] text-slate-300 leading-relaxed">
                  <strong className="text-amber-300">Reativação no Último Grupo:</strong> a escola
                  inativa ou extinta escolhida é reativada oficialmente na Superliga e inicia a
                  temporada no <strong className="text-white">Grupo de Avaliação</strong> (Intendente
                  Magalhães).
                </div>
              )}

              {/* Search box */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar agremiação por nome ou bairro..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              {/* Schools Grid Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
                {filteredSchoolList.map((school) => {
                  const isSelected = (currentSelectedSchool?.id || selectedSchoolId) === school.id;
                  return (
                    <button
                      type="button"
                      key={school.id}
                      onClick={() => setSelectedSchoolId(school.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-500 shadow-md ring-1 ring-amber-400'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded-full border flex-shrink-0"
                        style={{
                          backgroundColor: school.colors.primary,
                          borderColor: school.colors.border || '#fff'
                        }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {cleanSchoolName(school)}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {school.neighborhood}
                        </div>
                      </div>
                    </button>
                  );
                })}
                {filteredSchoolList.length === 0 && (
                  <div className="col-span-full py-6 text-center text-xs text-slate-500">
                    Nenhuma escola encontrada com "{searchTerm}".
                  </div>
                )}
              </div>

              {/* Selected School Preview Details - Perfil Cadastral */}
              {currentSelectedSchool && (() => {
                const stats = getSchoolConsolidatedStats(currentSelectedSchool);
                return (
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-amber-300 text-sm">
                          {cleanSchoolName(currentSelectedSchool)}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          {getSchoolDenomination(currentSelectedSchool)}
                        </span>
                      </div>
                      <span className="text-slate-400 italic">
                        "{currentSelectedSchool.nickname}"
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-300">
                      Razão Social: <span className="font-semibold text-white">{getSchoolCorporateName(currentSelectedSchool)}</span>
                    </div>

                    {isSelectedInactive && (
                      <div className="text-[11px] text-rose-200 bg-rose-950/40 px-2.5 py-2 rounded-lg border border-rose-500/30 space-y-1">
                        <div>
                          <strong className="text-rose-300">Inativa / Extinta:</strong>{' '}
                          {currentSelectedSchool.inactiveReason ||
                            currentSelectedSchool.suspensionReason ||
                            'Agremiação histórica elegível para retorno pela Superliga.'}
                        </div>
                        <div className="text-amber-300">
                          Ao iniciar, a agremiação será reativada no <strong>Grupo de Avaliação</strong>
                          {currentSelectedSchool.isBlocoCarnavalesco
                            ? ' (convertida para G.R.E.S.).'
                            : '.'}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 text-[11px] text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                      <Trophy className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>
                        Palmarés: <strong>{stats.totalEspecialTitles}</strong> Esp ({stats.totalEspecialVices} vices) • <strong>{stats.totalOuroTitles}</strong> Ouro ({stats.totalOuroVices} vices){stats.totalPrataTitles > 0 ? ` • ${stats.totalPrataTitles} Prata` : ''}{stats.totalBronzeTitles > 0 ? ` • ${stats.totalBronzeTitles} Bronze` : ''} — <em>(🏛️ {stats.ancientEspecialTitles + stats.ancientOuroTitles + stats.ancientPrataTitles + stats.ancientBronzeTitles} Históricos + 🌟 {stats.inGameEspecialTitles + stats.inGameOuroTitles + stats.inGamePrataTitles + stats.inGameBronzeTitles} no Jogo/2027 em diante)</em>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] text-slate-300">
                      <div>
                        Orçamento: <strong className="text-emerald-400">R$ {(currentSelectedSchool.budget / 1000).toFixed(0)}k</strong>
                      </div>
                      <div>
                        Moral: <strong className="text-white">{currentSelectedSchool.fanBaseMorale}%</strong>
                      </div>
                      <div>
                        Bateria: <strong className="text-amber-400">{currentSelectedSchool.attributes.bateria} pts</strong>
                      </div>
                      <div>
                        Harmonia: <strong className="text-amber-400">{currentSelectedSchool.attributes.harmonia} pts</strong>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black rounded-xl text-sm transition shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {!isSpectator && isSelectedInactive
                ? 'REATIVAR E INICIAR NO GRUPO DE AVALIAÇÃO'
                : 'INICIAR CARREIRA DE SAMBA'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
