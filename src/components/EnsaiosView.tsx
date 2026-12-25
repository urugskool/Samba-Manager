import React, { useEffect, useState } from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { NewsArticle } from '../types/news';
import { Music, Flag, Users, CheckCircle, Sparkles, Zap, Award, Mic2 } from 'lucide-react';
import { soundService } from '../services/soundService';
import { SambaDisputePanel } from './SambaDisputePanel';
import { VenueEconomyService } from '../services/venueEconomyService';

interface EnsaiosViewProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  currentSeasonMonth: SeasonMonthId;
  onUpdateSchool: (updatedSchool: School) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  onPublishSambaNews?: (article: NewsArticle, shortNews?: { title: string; body: string }) => void;
  onOpenNewsPortal?: () => void;
  onNavigateToBarracao?: () => void;
}

export const EnsaiosView: React.FC<EnsaiosViewProps> = ({
  school,
  allSchools = [],
  currentYear,
  currentSeasonMonth,
  onUpdateSchool,
  onShowMessage,
  onPublishSambaNews,
  onOpenNewsPortal,
  onNavigateToBarracao
}) => {
  const hasActiveDispute = Boolean(
    school.sambaDispute &&
      school.sambaDispute.seasonYear === currentYear &&
      school.sambaDispute.stage !== 'consagrado'
  );
  const hasCrownedSamba = Boolean(
    school.sambaDispute &&
      school.sambaDispute.seasonYear === currentYear &&
      school.sambaDispute.stage === 'consagrado'
  );

  // Em Agosto ou Setembro (enquanto não houver samba oficial) ou com disputa aberta, abre direto na aba de Samba-Enredo
  const [subView, setSubView] = useState<'disputa' | 'ensaios'>(() =>
    currentSeasonMonth === 'agosto' ||
    (currentSeasonMonth === 'setembro' && !hasCrownedSamba) ||
    hasActiveDispute
      ? 'disputa'
      : 'ensaios'
  );

  useEffect(() => {
    if ((currentSeasonMonth === 'agosto' || currentSeasonMonth === 'setembro') && !hasCrownedSamba) {
      setSubView('disputa');
    }
  }, [currentSeasonMonth, hasCrownedSamba]);

  const handleEnsaioQuadra = () => {
    const cost = 25000;
    if (school.budget < cost) {
      onShowMessage('Orçamento insuficiente para custear os custos do ensaio de quadra!', 'warning');
      return;
    }

    soundService.playSurdoBeat(true);

    const updated: School = {
      ...school,
      budget: school.budget - cost,
      rehearsalLevel: Math.min(100, school.rehearsalLevel + 6),
      fanBaseMorale: Math.min(100, school.fanBaseMorale + 2),
      attributes: {
        ...school.attributes,
        harmonia: Math.min(99, school.attributes.harmonia + 1),
        bateria: Math.min(99, school.attributes.bateria + 1)
      }
    };

    onUpdateSchool(updated);
    onShowMessage('Ensaio de quadra fervendo! A comunidade cantou o samba com força!', 'success');
  };

  const venueProfile = VenueEconomyService.getVenueProfile(school.division);

  const handleEnsaioTecnicoPassarela = () => {
    if (school.technicalParadeDone) {
      onShowMessage(`O ensaio técnico na ${venueProfile.shortName} deste ano já foi realizado!`, 'info');
      return;
    }

    const cost = venueProfile.technicalRehearsalCost;
    if (school.budget < cost) {
      onShowMessage(
        `Orçamento insuficiente para a logística do ensaio técnico na ${venueProfile.shortName} (R$ ${cost.toLocaleString('pt-BR')})!`,
        'warning'
      );
      return;
    }

    soundService.playGavel();
    soundService.playSurdoBeat(true);

    const updated: School = {
      ...school,
      budget: school.budget - cost,
      rehearsalLevel: Math.min(100, school.rehearsalLevel + 15),
      fanBaseMorale: Math.min(100, school.fanBaseMorale + venueProfile.technicalRehearsalMoraleGain),
      technicalParadeDone: true,
      attributes: {
        ...school.attributes,
        evolucao: Math.min(99, school.attributes.evolucao + 2),
        comissaoDeFrente: Math.min(99, school.attributes.comissaoDeFrente + 2),
        mestreSalaPortaBandeira: Math.min(99, school.attributes.mestreSalaPortaBandeira + 1)
      }
    };

    onUpdateSchool(updated);
    onShowMessage(
      venueProfile.venueId === 'sapucai'
        ? `Sucesso absoluto no Ensaio Técnico da Marquês de Sapucaí! Povo cantou "É Campeã" nas arquibancadas (+${venueProfile.technicalRehearsalMoraleGain}% moral)!`
        : `Festa na Estrada Intendente Magalhães! A comunidade lotou a grade no Campinho e incendiou a pista (+${venueProfile.technicalRehearsalMoraleGain}% moral)!`,
      'success'
    );
  };

  const handleTuneSamba = (type: 'cadencia' | 'explosao') => {
    const cost = 40000;
    if (school.budget < cost) {
      onShowMessage('Orçamento insuficiente na tesouraria!', 'warning');
      return;
    }

    const updated: School = {
      ...school,
      budget: school.budget - cost,
      attributes: {
        ...school.attributes,
        sambaEnredo: Math.min(99, school.attributes.sambaEnredo + 1),
        harmonia: type === 'cadencia' ? Math.min(99, school.attributes.harmonia + 1) : school.attributes.harmonia,
        evolucao: type === 'explosao' ? Math.min(99, school.attributes.evolucao + 1) : school.attributes.evolucao
      }
    };

    onUpdateSchool(updated);
    onShowMessage(
      type === 'cadencia'
        ? 'Ajuste de andamento: Bateria acertou a cadência e o canto melódico ganhou corpo!'
        : 'Ajuste de pegada: Bateria impôs ritmo forte e explosão no refrão principal!',
      'success'
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Header + Clean Integrated Switcher */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {school.quadraName || 'Quadra da Comunidade'} · Nível {school.quadraLevel || 1}
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Quadra, Samba-Enredo &amp; Ensaios
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Conduza as eliminatórias de samba-enredo, afine a bateria e prepare a comunidade para a passarela.
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs tabular-nums shrink-0">
            <div>
              <div className="text-[11px] text-slate-400">Entrosamento</div>
              <div className="text-lg font-extrabold text-emerald-400">{school.rehearsalLevel}%</div>
            </div>
            <span className="h-7 w-px bg-slate-800" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-slate-400">Samba-Enredo</div>
              <div className="text-lg font-extrabold text-amber-400">{school.attributes.sambaEnredo} pts</div>
            </div>
            <span className="h-7 w-px bg-slate-800" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-slate-400">Hino {currentYear}</div>
              <div className={`text-sm font-bold ${hasCrownedSamba ? 'text-emerald-400' : 'text-amber-300'}`}>
                {hasCrownedSamba ? 'Consagrado' : hasActiveDispute ? 'Em Disputa' : 'Pendente'}
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Sub-view Switcher */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-800 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSubView('disputa')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
              subView === 'disputa'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-950/70 text-slate-300 border border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <Mic2 className="w-3.5 h-3.5" />
            <span>Disputa de Samba-Enredo</span>
            <span
              className={`text-[10px] font-semibold ${
                subView === 'disputa' ? 'text-slate-900/80' : 'text-amber-400'
              }`}
            >
              · {hasCrownedSamba ? 'Campeão' : hasActiveDispute ? 'Em Andamento' : 'Eliminatórias'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('ensaios')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer whitespace-nowrap shrink-0 ${
              subView === 'ensaios'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-950/70 text-slate-300 border border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>Ensaios &amp; Andamento</span>
          </button>
        </div>
      </div>

      {subView === 'disputa' ? (
        <SambaDisputePanel
          school={school}
          allSchools={allSchools}
          currentYear={currentYear}
          currentSeasonMonth={currentSeasonMonth}
          onUpdateSchool={onUpdateSchool}
          onPublishSambaNews={onPublishSambaNews}
          onOpenNewsPortal={onOpenNewsPortal}
          onNavigateToBarracao={onNavigateToBarracao}
          onShowMessage={onShowMessage}
        />
      ) : (
        <>
          {/* Main Rehearsal Activities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ensaio Técnico na Passarela Oficial (Sapucaí ou Intendente Magalhães) */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Flag className="w-5 h-5 text-amber-400" />
                    <div>
                      <h3 className="text-base font-bold text-white">{venueProfile.technicalRehearsalTitle}</h3>
                      <span className="text-[11px] text-slate-400 block">
                        {venueProfile.location} · {venueProfile.governingLeague}
                      </span>
                    </div>
                  </div>
                  {school.technicalParadeDone ? (
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <CheckCircle className="w-3.5 h-3.5" /> Realizado
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-amber-400">Disponível</span>
                  )}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {venueProfile.technicalRehearsalDescription}
                </p>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-1.5 tabular-nums">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Ganho em Evolução &amp; Comissão</span>
                    <span className="text-emerald-400 font-semibold">+2 pts em cada</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Moral da Comunidade na Quadra</span>
                    <span className="text-emerald-400 font-semibold">+{venueProfile.technicalRehearsalMoraleGain}%</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Custo de Logística &amp; Transporte</span>
                    <span className="text-white font-semibold">
                      R$ {venueProfile.technicalRehearsalCost.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={school.technicalParadeDone}
                onClick={handleEnsaioTecnicoPassarela}
                className={`w-full py-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  school.technicalParadeDone
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {school.technicalParadeDone
                    ? venueProfile.technicalRehearsalDoneLabel
                    : venueProfile.technicalRehearsalButtonLabel}
                </span>
              </button>
            </div>

            {/* Ensaio Geral na Quadra */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-emerald-400" />
                    <div>
                      <h3 className="text-base font-bold text-white">Ensaio de Quadra com a Bateria</h3>
                      <span className="text-[11px] text-slate-400 block">
                        {school.quadraName || 'Quadra da Comunidade'} · Nível {school.quadraLevel || 1}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                    Bateria: {school.attributes.bateria} pts
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Ensaio semanal na quadra da escola. O mestre de bateria afina os tamborins, caixas e surdos,
                  enquanto o intérprete oficial puxa as alas de comunidade no gogó.
                </p>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-1.5 tabular-nums">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Ganho em Harmonia &amp; Bateria</span>
                    <span className="text-emerald-400 font-semibold">+1 pt em cada</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Aumento do Entrosamento</span>
                    <span className="text-emerald-400 font-semibold">+6%</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Custo de Sonorização e Apoio</span>
                    <span className="text-white font-semibold">R$ 25.000</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleEnsaioQuadra}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Fazer Ensaio Geral de Quadra</span>
              </button>
            </div>
          </div>

          {/* Ajustes Táticos de Samba e Andamento */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Ajustes de Andamento do Samba-Enredo</h3>
              </div>
              <span className="text-xs font-semibold text-amber-400 tabular-nums">
                Samba-Enredo: {school.attributes.sambaEnredo} pts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-bold text-white text-sm">Andamento Cadenciado &amp; Melódico</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Foco no canto das cordas, afinação dos naipes e clareza da letra na avenida. Melhora Harmonia.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTuneSamba('cadencia')}
                  className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-semibold transition text-center cursor-pointer"
                >
                  Aplicar Andamento Cadenciado (R$ 40.000)
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-bold text-white text-sm">Andamento Valente &amp; Explosivo</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Foco em paradinhas eletrizantes e pegada acelerada para empolgar o público. Melhora Evolução.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTuneSamba('explosao')}
                  className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-semibold transition text-center cursor-pointer"
                >
                  Aplicar Andamento Explosivo (R$ 40.000)
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
