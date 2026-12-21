import React, { useMemo, useState } from 'react';
import {
  Building2,
  Compass,
  Handshake,
  CheckCircle2,
  XCircle,
  X,
  ArrowRight,
  Hammer,
  AlertTriangle,
  Sparkles,
  Wallet
} from 'lucide-react';
import {
  BarracaoNegotiationStanceId,
  BarracaoSponsorCategory,
  School
} from '../types/carnaval';
import {
  BarracaoNegotiationOutcome,
  BarracaoSponsorProposal,
  BarracaoSponsorService,
  MAX_EXTRA_QUOTAS_PER_SEASON,
  QuotaNegotiationOption
} from '../services/barracaoSponsorService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface BarracaoSponsorPanelProps {
  school: School;
  currentYear: number;
  onUpdateSchool: (updatedSchool: School) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  compactHeader?: boolean;
}

type CategoryFilter = 'todas' | BarracaoSponsorCategory;

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString('pt-BR')}`;

export const BarracaoSponsorPanel: React.FC<BarracaoSponsorPanelProps> = ({
  school,
  currentYear,
  onUpdateSchool,
  onShowMessage,
  compactHeader = false
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('todas');
  const [activeProposal, setActiveProposal] = useState<BarracaoSponsorProposal | null>(null);
  const [selectedStance, setSelectedStance] = useState<BarracaoNegotiationStanceId>('contraproposta');
  const [lastOutcome, setLastOutcome] = useState<BarracaoNegotiationOutcome | null>(null);

  const proposals = useMemo(
    () => BarracaoSponsorService.getSeasonProposals(school, currentYear),
    [school, currentYear]
  );

  const summary = useMemo(
    () => BarracaoSponsorService.getSeasonSummary(school, currentYear),
    [school, currentYear]
  );

  const filteredProposals = useMemo(() => {
    if (filter === 'todas') return proposals;
    return proposals.filter((p) => p.category === filter);
  }, [proposals, filter]);

  const negotiationOptions: QuotaNegotiationOption[] = useMemo(() => {
    if (!activeProposal) return [];
    return BarracaoSponsorService.buildQuotaNegotiationOptions(school, activeProposal);
  }, [school, activeProposal]);

  const marcasCount = proposals.filter((p) => p.category === 'marca').length;
  const turismoCount = proposals.filter((p) => p.category === 'turismo').length;

  const openNegotiation = (proposal: BarracaoSponsorProposal) => {
    setActiveProposal(proposal);
    setSelectedStance('contraproposta');
    setLastOutcome(null);
  };

  const closeNegotiation = () => {
    setActiveProposal(null);
    setLastOutcome(null);
  };

  const handleSubmitNegotiation = () => {
    if (!activeProposal) return;
    const outcome = BarracaoSponsorService.resolveQuotaNegotiation(
      school,
      activeProposal,
      selectedStance,
      currentYear
    );

    onUpdateSchool(outcome.updatedSchool);
    setLastOutcome(outcome);

    if (outcome.accepted) {
      onShowMessage(
        `${outcome.headline}: +${formatBRL(outcome.cashCredited)} no orçamento da ${cleanSchoolName(school)} (+${outcome.option.barracaoProgressBonus}% barracão).`,
        'success'
      );
    } else {
      onShowMessage(
        `${outcome.headline}. A proposta foi retirada da mesa para ${currentYear}.`,
        'warning'
      );
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-slate-950/75 border border-slate-800 space-y-5">
      {/* Executive Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
            <Handshake className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className={compactHeader ? 'text-base font-black text-white' : 'text-lg font-black text-white'}>
              Propostas de Patrocínio — Marcas & Órgãos de Turismo
            </h4>
            <p className="text-xs text-slate-400 max-w-2xl">
              Negocie até <strong className="text-slate-200">{MAX_EXTRA_QUOTAS_PER_SEASON} cotas extras por temporada</strong> para reforçar o orçamento da escola e acelerar a produção no barracão. Escolha entre fechamento seguro, contraproposta ou cota premium com risco real de recusa.
            </p>
          </div>
        </div>

        {/* Unboxed KPI Strip */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono tabular-nums shrink-0 lg:text-right">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-500">Cotas {currentYear}</div>
            <div className="text-sm font-black text-white">
              {summary.closedCount}/{summary.maxQuotas}{' '}
              <span className="text-slate-400 font-normal">fechadas</span>
            </div>
          </div>
          <div className="h-7 w-px bg-slate-800 hidden sm:block" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-500">Extra Captado</div>
            <div className="text-sm font-black text-emerald-400">
              +{formatBRL(summary.totalExtraBudget)}
            </div>
          </div>
          <div className="h-7 w-px bg-slate-800 hidden sm:block" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-500">Caixa Atual</div>
            <div className="text-sm font-black text-amber-300">
              {formatBRL(school.budget)}
            </div>
          </div>
        </div>
      </div>

      {/* Active Contracts Table (if any closed this season) */}
      {summary.contracts.length > 0 && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Cotas Extras Homologadas ({summary.closedCount}/{summary.maxQuotas})
            </span>
            <span className="text-slate-400 font-mono tabular-nums">
              Barracão +{summary.totalBarracaoProgressBonus}%
              {summary.totalEnredoCommercialPenalty < 0 && (
                <span className="text-amber-300">
                  {' '}· Pressão Comercial Enredo {summary.totalEnredoCommercialPenalty.toFixed(2)}
                </span>
              )}
            </span>
          </div>
          <div className="divide-y divide-slate-800/80">
            {summary.contracts.map((contract) => (
              <div
                key={contract.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-white truncate">{contract.sponsorName}</div>
                  <div className="text-[11px] text-slate-400">
                    {contract.category === 'turismo' ? 'Órgão de Turismo' : 'Marca Comercial'} ·{' '}
                    {BarracaoSponsorService.getTargetAreaLabel(contract.targetArea)} · +{contract.barracaoProgressBonus}% barracão
                    {contract.attributeBonus && (
                      <span className="text-emerald-400">
                        {' '}· +{contract.attributeBonus.amount}{' '}
                        {contract.attributeBonus.field === 'alegorias' ? 'Alegorias' : 'Fantasias'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-left sm:text-right font-mono tabular-nums shrink-0">
                  <div className="font-black text-emerald-400">
                    +{formatBRL(contract.negotiatedAmount)}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {contract.stance === 'cota_premium'
                      ? 'Cota Premium'
                      : contract.stance === 'contraproposta'
                      ? 'Contraproposta'
                      : 'Proposta Original'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-xl bg-slate-900 border border-slate-800 p-1">
          {(
            [
              { id: 'todas', label: `Todas (${proposals.length})` },
              { id: 'marca', label: `Marcas Comerciais (${marcasCount})` },
              { id: 'turismo', label: `Órgãos de Turismo (${turismoCount})` }
            ] as { id: CategoryFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                filter === tab.id
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-400 font-mono tabular-nums">
          {summary.remainingSlots > 0 ? (
            <span>
              Vagas disponíveis para negociação:{' '}
              <strong className="text-white">{summary.remainingSlots}</strong>
            </span>
          ) : (
            <span className="text-amber-300 font-bold">
              Todas as {summary.maxQuotas} cotas extras de {currentYear} foram preenchidas
            </span>
          )}
        </div>
      </div>

      {/* Proposals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredProposals.map((proposal) => {
          const isClosed = proposal.status === 'fechada';
          const isWithdrawn = proposal.status === 'retirada';
          const isDisabled = isClosed || isWithdrawn || summary.remainingSlots <= 0;
          const isTurismo = proposal.category === 'turismo';

          return (
            <div
              key={proposal.id}
              className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition ${
                isClosed
                  ? 'bg-emerald-950/15 border-emerald-500/40'
                  : isWithdrawn
                  ? 'bg-slate-900/40 border-slate-800/70 opacity-60'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-2.5">
                {/* Metadata row - unboxed, separated by middot */}
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <div className="flex items-center gap-1.5 text-slate-400 min-w-0 truncate">
                    {isTurismo ? (
                      <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    ) : (
                      <Building2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    )}
                    <span className={isTurismo ? 'text-sky-300 font-bold' : 'text-amber-300 font-bold'}>
                      {isTurismo ? 'Órgão de Turismo' : 'Marca Comercial'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{BarracaoSponsorService.getTargetAreaLabel(proposal.targetArea)}</span>
                  </div>

                  <span
                    className={`shrink-0 font-bold ${
                      isClosed
                        ? 'text-emerald-400'
                        : isWithdrawn
                        ? 'text-rose-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {isClosed ? 'Fechada' : isWithdrawn ? 'Retirada' : 'Aberta'}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h5 className="text-sm font-black text-white leading-snug">
                    {proposal.sponsorName}
                  </h5>
                  <div className="text-xs font-semibold text-slate-300 mt-0.5">
                    {proposal.quotaTitle}
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {proposal.description}
                  </p>
                </div>

                {/* Enredo Synergy Note (unboxed) */}
                {proposal.synergyBonusPercent > 0 && proposal.synergyReason && (
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      +{proposal.synergyBonusPercent}% sinergia com o enredo · {proposal.synergyReason}
                    </span>
                  </div>
                )}
              </div>

              {/* Financial Footer & Action */}
              <div className="pt-3 border-t border-slate-800/90 flex items-end justify-between gap-3">
                <div className="font-mono tabular-nums">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    {isClosed ? 'Valor Homologado' : 'Proposta Base (negociável até +40%)'}
                  </div>
                  <div className="text-base font-black text-white">
                    {formatBRL(
                      isClosed && proposal.signedContract
                        ? proposal.signedContract.negotiatedAmount
                        : proposal.baseAmount
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    +{proposal.baseBarracaoBonus}% a +{proposal.premiumBarracaoBonus}% avanço no barracão
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => openNegotiation(proposal)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition shrink-0 ${
                    isClosed
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                      : isWithdrawn
                      ? 'bg-slate-800/70 text-slate-500 cursor-not-allowed'
                      : summary.remainingSlots <= 0
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  }`}
                >
                  {isClosed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Assinada</span>
                    </>
                  ) : isWithdrawn ? (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Encerrada</span>
                    </>
                  ) : summary.remainingSlots <= 0 ? (
                    <span>Limite {summary.maxQuotas}/{summary.maxQuotas}</span>
                  ) : (
                    <>
                      <span>Negociar Cota</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Negotiation Table Modal */}
      {activeProposal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Negociar cota com ${activeProposal.sponsorName}`}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-slate-400">
                  {activeProposal.category === 'turismo' ? 'Órgão de Turismo' : 'Marca Comercial'} ·{' '}
                  {activeProposal.sector} · {BarracaoSponsorService.getTargetAreaLabel(activeProposal.targetArea)}
                </div>
                <h3 className="text-lg font-black text-white">
                  {activeProposal.sponsorName}
                </h3>
                <div className="text-xs text-slate-300">{activeProposal.quotaTitle}</div>
              </div>

              <button
                type="button"
                onClick={closeNegotiation}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                aria-label="Fechar mesa de negociação"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Post-Negotiation Outcome View */}
              {lastOutcome ? (
                <div className="space-y-5">
                  <div
                    className={`p-5 rounded-xl border space-y-3 ${
                      lastOutcome.accepted
                        ? 'bg-emerald-950/25 border-emerald-500/40'
                        : 'bg-rose-950/25 border-rose-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {lastOutcome.accepted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                      <h4 className="text-base font-black text-white">{lastOutcome.headline}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{lastOutcome.summary}</p>

                    {lastOutcome.accepted && lastOutcome.contract && (
                      <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums text-xs">
                        <div>
                          <div className="text-[10px] uppercase text-slate-400">Valor Creditado</div>
                          <div className="text-base font-black text-emerald-400">
                            +{formatBRL(lastOutcome.cashCredited)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase text-slate-400">Novo Orçamento</div>
                          <div className="text-base font-black text-white">
                            {formatBRL(lastOutcome.newBudget)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase text-slate-400">Impacto Barracão</div>
                          <div className="text-base font-black text-amber-300">
                            +{lastOutcome.contract.barracaoProgressBonus}% avanço
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {lastOutcome.accepted && lastOutcome.contract && (
                    <div className="text-xs text-slate-400 space-y-1">
                      <div>
                        <strong className="text-slate-200">Contrapartida acordada:</strong>{' '}
                        {lastOutcome.contract.deliverables}
                      </div>
                      {lastOutcome.contract.attributeBonus && (
                        <div className="text-emerald-400">
                          Reforço técnico aplicado: +{lastOutcome.contract.attributeBonus.amount} em{' '}
                          {lastOutcome.contract.attributeBonus.field === 'alegorias' ? 'Alegorias' : 'Fantasias'}.
                        </div>
                      )}
                      {lastOutcome.contract.enredoCommercialPenalty < 0 && (
                        <div className="text-amber-300">
                          Atenção na avenida: a exposição comercial da cota premium aplica{' '}
                          {lastOutcome.contract.enredoCommercialPenalty.toFixed(2)} pts de pressão no quesito Enredo.
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={closeNegotiation}
                      className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-black text-xs transition cursor-pointer"
                    >
                      Voltar às Propostas
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Context Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs font-mono tabular-nums">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Wallet className="w-4 h-4 text-amber-400" />
                      <span>Orçamento atual:</span>
                      <strong className="text-white">{formatBRL(school.budget)}</strong>
                    </div>
                    <div className="text-slate-400">
                      Cotas extras restantes:{' '}
                      <strong className="text-emerald-400">
                        {summary.remainingSlots}/{summary.maxQuotas}
                      </strong>
                    </div>
                  </div>

                  {/* 3 Negotiation Stances */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-300">
                      Escolha a postura da diretoria comercial na mesa:
                    </div>

                    {negotiationOptions.map((option) => {
                      const isSelected = selectedStance === option.stance;
                      const chanceTone =
                        option.acceptanceChance === 100
                          ? 'text-emerald-400'
                          : option.acceptanceChance >= 70
                          ? 'text-amber-300'
                          : 'text-orange-400';

                      return (
                        <button
                          key={option.stance}
                          type="button"
                          onClick={() => setSelectedStance(option.stance)}
                          className={`w-full text-left p-4 rounded-xl border transition cursor-pointer ${
                            isSelected
                              ? 'bg-slate-800/90 border-emerald-400/70'
                              : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div className="space-y-0.5">
                              <div className="text-sm font-black text-white">{option.label}</div>
                              <div className="text-xs text-slate-400">{option.subtitle}</div>
                            </div>

                            <div className="text-left sm:text-right font-mono tabular-nums shrink-0">
                              <div className="text-base font-black text-emerald-400">
                                {formatBRL(option.proposedAmount)}
                              </div>
                              <div className={`text-[11px] font-bold ${chanceTone}`}>
                                {option.acceptanceChance}% chance de aceite
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono tabular-nums text-slate-300">
                            <span className="flex items-center gap-1 text-amber-300">
                              <Hammer className="w-3 h-3" />
                              +{option.barracaoProgressBonus}% barracão
                            </span>
                            {option.attributeBonus && (
                              <span className="text-emerald-400 font-bold">
                                +{option.attributeBonus.amount}{' '}
                                {option.attributeBonus.field === 'alegorias' ? 'Alegorias' : 'Fantasias'}
                              </span>
                            )}
                            <span className="text-slate-400">{option.riskSummary}</span>
                          </div>

                          <div className="mt-1.5 text-[11px] text-slate-400">
                            <strong className="text-slate-300">Contrapartida:</strong> {option.deliverables}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Modal Footer Actions */}
                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeNegotiation}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitNegotiation}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-2 transition cursor-pointer"
                    >
                      <Handshake className="w-4 h-4" />
                      <span>Apresentar Proposta na Mesa</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export interface BarracaoSponsorModalProps {
  school: School;
  currentYear: number;
  onUpdateSchool: (updatedSchool: School) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
  onClose: () => void;
}

export const BarracaoSponsorModal: React.FC<BarracaoSponsorModalProps> = ({
  school,
  currentYear,
  onUpdateSchool,
  onShowMessage,
  onClose
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Cotas Extras de Patrocínio para o Barracão"
    >
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
        <div className="sticky top-0 z-10 px-6 py-4 bg-slate-900/95 backdrop-blur border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Handshake className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-black text-white">
              Captação Extra para o Barracão · {cleanSchoolName(school)} ({currentYear})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Fechar janela de patrocínios"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <BarracaoSponsorPanel
            school={school}
            currentYear={currentYear}
            onUpdateSchool={onUpdateSchool}
            onShowMessage={onShowMessage}
            compactHeader
          />
        </div>
      </div>
    </div>
  );
};
