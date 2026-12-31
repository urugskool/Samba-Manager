import React, { useState } from 'react';
import {
  HiringShowdownBrief,
  NegotiationStanceId,
  RivalPoachingAlert
} from '../types/professionals';
import { StaffContractEngine } from '../services/staffContractEngine';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Users,
  X
} from 'lucide-react';

interface StaffNegotiationModalProps {
  schoolBudget: number;
  hiringBrief?: HiringShowdownBrief | null;
  poachingAlert?: RivalPoachingAlert | null;
  allowDuplaToggle?: boolean;
  onChangeHiringMode?: (mode: 'solo' | 'dupla') => void;
  onConfirmHiring: (stance: NegotiationStanceId) => void;
  onConfirmRenewal: (stance: NegotiationStanceId) => void;
  onClose: () => void;
}

const formatBRL = (val: number): string =>
  val.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });

export const StaffNegotiationModal: React.FC<StaffNegotiationModalProps> = ({
  schoolBudget,
  hiringBrief,
  poachingAlert,
  allowDuplaToggle = false,
  onChangeHiringMode,
  onConfirmHiring,
  onConfirmRenewal,
  onClose
}) => {
  const [selectedStance, setSelectedStance] = useState<NegotiationStanceId>('mercado');

  if (!hiringBrief && !poachingAlert) return null;

  const isHiring = Boolean(hiringBrief);

  const selectedUpfrontCost = hiringBrief
    ? hiringBrief.options.find((o) => o.id === selectedStance)?.totalUpfrontCash || 0
    : poachingAlert?.options.find((o) => o.id === selectedStance)?.upfrontBonus || 0;

  const canAffordSelected = schoolBudget >= selectedUpfrontCost;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-3xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>
                {isHiring
                  ? 'Mesa de Negociação · Disputa de Mercado'
                  : poachingAlert?.rivalSchoolId
                  ? 'Alerta Crítico · Assédio de Escola Rival'
                  : 'Renovação Contratual'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-200 font-medium">
                {hiringBrief ? hiringBrief.professional.roleName : poachingAlert?.roleLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-amber-300">
                Caixa disponível: {formatBRL(schoolBudget)}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
              {hiringBrief ? hiringBrief.professional.name : poachingAlert?.memberName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Fechar negociação"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Contexto da Disputa (Contratação) */}
          {hiringBrief && (
            <>
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-slate-300 tabular-nums">
                    Nível do alvo: <strong className="text-white">{hiringBrief.professional.rating}</strong> · Titular atual:{' '}
                    <strong className="text-slate-200">
                      {hiringBrief.currentRoleHolderName} ({hiringBrief.currentRoleHolderRating})
                    </strong>
                  </div>
                  <div className="text-slate-400 tabular-nums">
                    Pedido base: <strong className="text-white">{formatBRL(hiringBrief.professional.salary)}/ano</strong>
                  </div>
                </div>

                <p className="text-slate-400 leading-relaxed">{hiringBrief.exclusivity.message}</p>

                {hiringBrief.professional.role === 'carnavalesco' && (() => {
                  const cAttrs = StaffContractEngine.getCarnavalescoAttributes(hiringBrief.professional);
                  const cSpec = StaffContractEngine.computeCarnavalescoSpecialModifiers(hiringBrief.professional);
                  const fmt = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}`;
                  return (
                    <div className="pt-2.5 border-t border-slate-800 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                        <div className="text-slate-200 font-semibold">
                          Atributo Especial: <span className="text-amber-300">{cAttrs.signatureTrait.name}</span>
                        </div>
                        <div className="text-slate-300">
                          Acabamento <strong className="text-amber-300">{cAttrs.acabamento}</strong>
                          <span className="mx-1.5 text-slate-600">·</span>
                          Harmonia <strong className="text-emerald-300">{cAttrs.harmonia}</strong>
                          {hiringBrief.mode === 'dupla' && (
                            <span className="ml-1.5 text-emerald-400 font-semibold">(+2 em dupla)</span>
                          )}
                        </div>
                      </div>
                      <div className="text-slate-400 leading-relaxed">
                        {cAttrs.signatureTrait.summary}{' '}
                        <span className="text-slate-300 tabular-nums">
                          (Aleg {fmt(cSpec.alegoriasDelta)} · Fant {fmt(cSpec.fantasiasDelta)} · Harm {fmt(cSpec.harmoniaDelta)} · Evol {fmt(cSpec.evolucaoDelta)})
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {hiringBrief.competingRivals.length > 0 ? (
                  <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1 text-amber-300">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Concorrência ativa:
                    </span>
                    {hiringBrief.competingRivals.map((r) => (
                      <span key={r.schoolId} className="tabular-nums text-slate-200">
                        {r.schoolName} ({r.division}) · ~{formatBRL(r.estimatedOfferSalary)}/ano
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="pt-2 border-t border-slate-800 text-emerald-400">
                    Sem concorrência direta confirmada nesta rodada — vantagem na mesa.
                  </div>
                )}
              </div>

              {/* Modo Solo vs Dupla */}
              {allowDuplaToggle && onChangeHiringMode && (
                <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>Formato do contrato no cargo:</span>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => onChangeHiringMode('solo')}
                      className={`px-3 py-1.5 rounded-md font-semibold transition-colors whitespace-nowrap ${
                        hiringBrief.mode === 'solo'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Assumir Solo
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeHiringMode('dupla')}
                      className={`px-3 py-1.5 rounded-md font-semibold transition-colors whitespace-nowrap ${
                        hiringBrief.mode === 'dupla'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Formar Dupla (+1 Nível)
                    </button>
                  </div>
                </div>
              )}

              {/* 3 Opções Rápidas com Risco Real */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {hiringBrief.options.map((opt) => {
                  const isSelected = selectedStance === opt.id;
                  const affordable = schoolBudget >= opt.totalUpfrontCash;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedStance(opt.id)}
                      className={`text-left p-4 rounded-lg border transition-colors flex flex-col justify-between gap-3 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-bold ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                            {opt.label}
                          </span>
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              opt.successProbability >= 80
                                ? 'text-emerald-400'
                                : opt.successProbability >= 60
                                ? 'text-amber-300'
                                : 'text-rose-400'
                            }`}
                          >
                            {opt.successProbability}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{opt.tagline}</p>
                      </div>

                      <div className="space-y-1.5 pt-2.5 border-t border-slate-800 text-xs tabular-nums">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Salário anual</span>
                          <span className="text-white font-semibold">{formatBRL(opt.proposedSalary)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Luvas</span>
                          <span className="text-slate-200">{formatBRL(opt.proposedSigningBonus)}</span>
                        </div>
                        {opt.buyoutClause > 0 && (
                          <div className="flex justify-between">
                            <span className="text-slate-400">Multa rival</span>
                            <span className="text-rose-300">{formatBRL(opt.buyoutClause)}</span>
                          </div>
                        )}
                        <div className="flex justify-between pt-1 border-t border-slate-800/80 font-semibold">
                          <span className="text-slate-300">Saída imediata</span>
                          <span className={affordable ? 'text-amber-300' : 'text-rose-400'}>
                            {formatBRL(opt.totalUpfrontCash)}
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] text-slate-400 leading-relaxed">
                        Risco <strong className="text-slate-200">{opt.riskLabel}</strong> · {opt.riskSummary}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Contexto de Renovação / Assédio Rival */}
          {!hiringBrief && poachingAlert && (
            <>
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                  <span className="text-slate-300">
                    Nível atual: <strong className="text-white">{poachingAlert.memberRating}</strong> · Salário vigente:{' '}
                    <strong className="text-white">{formatBRL(poachingAlert.currentSalary)}/ano</strong>
                  </span>
                  {poachingAlert.rivalSchoolId && (
                    <span className="text-rose-300 font-semibold">
                      Oferta rival: {formatBRL(poachingAlert.rivalOfferSalary)}/ano · Multa de proteção:{' '}
                      {formatBRL(poachingAlert.buyoutCompensation)}
                    </span>
                  )}
                </div>
                <p className="text-slate-300 leading-relaxed">{poachingAlert.urgencyNote}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {poachingAlert.options.map((opt) => {
                  const isSelected = selectedStance === opt.id;
                  const affordable = schoolBudget >= opt.upfrontBonus;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedStance(opt.id)}
                      className={`text-left p-4 rounded-lg border transition-colors flex flex-col justify-between gap-3 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-bold ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                            {opt.label}
                          </span>
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              opt.retentionProbability >= 80
                                ? 'text-emerald-400'
                                : opt.retentionProbability >= 60
                                ? 'text-amber-300'
                                : 'text-rose-400'
                            }`}
                          >
                            {opt.retentionProbability}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{opt.tagline}</p>
                      </div>

                      <div className="space-y-1.5 pt-2.5 border-t border-slate-800 text-xs tabular-nums">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Novo salário</span>
                          <span className="text-white font-semibold">{formatBRL(opt.newSalary)}/ano</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Luvas imediatas</span>
                          <span className={affordable ? 'text-amber-300 font-semibold' : 'text-rose-400 font-semibold'}>
                            {formatBRL(opt.upfrontBonus)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Entrosamento</span>
                          <span className={opt.chemistryDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                            {opt.chemistryDelta >= 0 ? `+${opt.chemistryDelta}%` : `${opt.chemistryDelta}%`}
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] text-slate-400 leading-relaxed">
                        Risco <strong className="text-slate-200">{opt.riskLabel}</strong> · {opt.riskSummary}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {!canAffordSelected && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>
                Caixa insuficiente para a postura selecionada ({formatBRL(selectedUpfrontCost)} necessários). Escolha uma opção mais enxuta ou libere verba na Tesouraria.
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Cancelar
          </button>

          <button
            type="button"
            disabled={!canAffordSelected}
            onClick={() => {
              if (!canAffordSelected) return;
              if (isHiring) onConfirmHiring(selectedStance);
              else onConfirmRenewal(selectedStance);
            }}
            className={`px-5 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              canAffordSelected
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isHiring ? 'Enviar Proposta Oficial' : 'Confirmar Decisão Contratual'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
