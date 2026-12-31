import React, { useState } from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { FaixaSaudeFinanceira } from '../types/saudeFinanceira';
import { SaudeFinanceiraService, formatarReais } from '../services/saudeFinanceiraService';
import {
  AlertTriangle,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Flame,
  HeartPulse,
  ShieldAlert,
  Wallet
} from 'lucide-react';

interface SaudeFinanceiraPanelProps {
  school: School;
  allSchools?: School[];
  currentYear: number;
  currentMonth?: SeasonMonthId;
}

const FAIXA_CLASSE: Record<FaixaSaudeFinanceira, string> = {
  solida: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  estavel: 'text-teal-300 border-teal-500/40 bg-teal-500/10',
  atencao: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  critica: 'text-rose-300 border-rose-500/40 bg-rose-500/10'
};

const MOTIVO_CLASSE = {
  positivo: 'text-emerald-300',
  alerta: 'text-amber-300',
  critico: 'text-rose-300'
} as const;

/**
 * Saúde financeira e runway (G6): faixa com motivos nomeados, queima mensal,
 * meses de caixa e projeção até fevereiro/fechamento — tudo derivado dos
 * números reais do jogo na leitura, sem estado próprio além da última faixa.
 */
export const SaudeFinanceiraPanel: React.FC<SaudeFinanceiraPanelProps> = ({
  school,
  allSchools,
  currentYear,
  currentMonth = 'marco'
}) => {
  const [aberto, setAberto] = useState(true);
  const r = SaudeFinanceiraService.calcular(school, {
    ano: currentYear,
    mes: currentMonth,
    allSchools
  });

  const runwayTexto =
    r.runwayMeses === null
      ? 'Sem prazo no ritmo atual'
      : `${r.runwayMeses.toFixed(1).replace('.', ',')} meses de caixa`;

  return (
    <div
      className={`bg-slate-900/90 border rounded-xl p-5 shadow ${
        r.faixa === 'critica' ? 'border-rose-500/50' : 'border-slate-800'
      }`}
    >
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="w-full flex items-center justify-between text-amber-400 font-bold text-sm cursor-pointer"
        title="Ver a saúde financeira e o runway da escola"
      >
        <span className="flex items-center gap-2">
          <HeartPulse className="w-4 h-4" />
          Saúde financeira e runway
          <span className={`px-2 py-0.5 rounded border text-[11px] ${FAIXA_CLASSE[r.faixa]}`}>
            {r.faixaLabel}
          </span>
          {r.faixa === 'critica' && (
            <span className="flex items-center gap-1 text-rose-300 text-[11px]">
              <ShieldAlert className="w-3.5 h-3.5" />
              {r.mesZeragemLabel
                ? `Caixa zera em ${r.mesZeragemLabel} no ritmo projetado`
                : 'Caixa sob risco'}
            </span>
          )}
        </span>
        {aberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {aberto && (
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <div className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1">
              <p className="text-slate-400 flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-amber-400" /> Caixa atual
              </p>
              <p className={`font-bold ${r.caixa < 0 ? 'text-rose-300' : 'text-slate-100'}`}>
                {formatarReais(r.caixa)}
              </p>
              <p className="text-[11px] text-slate-400">{runwayTexto}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1">
              <p className="text-slate-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-orange-400" /> Queima mensal
              </p>
              <p className="font-bold text-slate-100">{formatarReais(r.burnMensal)}/mês</p>
              <p className="text-[11px] text-slate-400">
                Folha {formatarReais(r.folhaMensal)} + fixos {formatarReais(r.custosFixosMensais)}
                {r.custosFixosEstimados ? ' (estimados)' : ''}
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1">
              <p className="text-slate-400 flex items-center gap-1.5">
                <CalendarClock className="w-3.5 h-3.5 text-teal-400" /> Projeção em fevereiro
              </p>
              <p className={`font-bold ${r.projecaoFevereiro < 0 ? 'text-rose-300' : 'text-slate-100'}`}>
                {formatarReais(r.projecaoFevereiro)}
              </p>
              <p className="text-[11px] text-slate-400">
                Compromissos até o carnaval: {formatarReais(r.compromissosAteCarnaval)}
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1">
              <p className="text-slate-400 flex items-center gap-1.5">
                <CalendarClock className="w-3.5 h-3.5 text-slate-400" /> Fechamento da temporada
              </p>
              <p className={`font-bold ${r.projecaoFechamento < 0 ? 'text-rose-300' : 'text-slate-100'}`}>
                {formatarReais(r.projecaoFechamento)}
              </p>
              <p className="text-[11px] text-slate-400">
                Antes das receitas da próxima temporada; fluxo estrutural{' '}
                {r.fluxoLiquidoMensal >= 0 ? '+' : ''}
                {formatarReais(r.fluxoLiquidoMensal)}/mês
              </p>
            </div>
          </div>

          <ul className="space-y-1">
            {r.motivos.map((m, i) => (
              <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                <AlertTriangle className={`w-3 h-3 mt-0.5 shrink-0 ${MOTIVO_CLASSE[m.tipo]}`} />
                <span>{m.texto}</span>
              </li>
            ))}
          </ul>

          <p className="text-[10px] text-slate-500 leading-relaxed">{r.fontes.join(' ')}</p>
        </div>
      )}
    </div>
  );
};
