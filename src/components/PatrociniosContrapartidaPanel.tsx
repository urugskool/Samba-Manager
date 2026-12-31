// src/components/PatrociniosContrapartidaPanel.tsx
// Patrocínios com contrapartida (ciclo G8) no fluxo de Finanças:
// 3 ofertas da temporada para aceitar/recusar e, com contrato ativo,
// o cronograma de parcelas e o botão de cumprir/desistir da entrega.

import React from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { OfertaPatrocinioContrapartida } from '../types/patrocinios';
import {
  PatrociniosService,
  NOME_MES_PATROCINIO,
  estadoPatrocinios
} from '../services/patrociniosService';
import { formatarReais } from '../services/saudeFinanceiraService';
import { soundService } from '../services/soundService';
import { CheckCircle2, Handshake, ShieldAlert, XCircle } from 'lucide-react';

interface Props {
  school: School;
  currentYear: number;
  currentMonth: SeasonMonthId;
  onUpdateSchool: (updatedSchool: School) => void;
  onShowMessage: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

export const PatrociniosContrapartidaPanel: React.FC<Props> = ({
  school,
  currentYear,
  currentMonth,
  onUpdateSchool,
  onShowMessage
}) => {
  const estado = estadoPatrocinios(school);
  const contrato = PatrociniosService.contratoDoAno(school, currentYear);
  const ofertas = PatrociniosService.gerarOfertas(school, currentYear, currentMonth);

  const aceitar = (oferta: OfertaPatrocinioContrapartida) => {
    const resultado = PatrociniosService.aceitar(school, oferta, currentMonth);
    if (!resultado) {
      soundService.playBuzzer();
      onShowMessage('Já há um contrato com contrapartida nesta temporada.', 'warning');
      return;
    }
    soundService.playGavel();
    onUpdateSchool(resultado.updatedSchool);
    onShowMessage(
      `Contrato assinado com ${oferta.patrocinador}: ${formatarReais(oferta.valorTotal)} em 3 parcelas. ` +
        `A contrapartida "${oferta.contrapartida.titulo}" vence em ${NOME_MES_PATROCINIO[resultado.contrato.mesVencimento]} ` +
        `e custa ${formatarReais(oferta.contrapartida.custo)} para entregar.`,
      'success'
    );
  };

  const recusar = (oferta: OfertaPatrocinioContrapartida) => {
    onUpdateSchool(PatrociniosService.recusar(school, oferta));
    onShowMessage(
      `Proposta de ${oferta.patrocinador} recusada. Ela não volta nesta temporada.`,
      'info'
    );
  };

  const cumprir = () => {
    const resultado = PatrociniosService.cumprir(school, currentYear, currentMonth);
    if (!resultado || !contrato) return;
    soundService.playGavel();
    onUpdateSchool(resultado.updatedSchool);
    onShowMessage(
      `Contrapartida "${contrato.contrapartida.titulo}" entregue para ${contrato.patrocinador}: ` +
        `${formatarReais(resultado.recebido)} em parcelas liberadas, custo de ${formatarReais(resultado.custo)}, ` +
        `moral ${contrato.contrapartida.moralCumprir >= 0 ? '+' : ''}${contrato.contrapartida.moralCumprir} e reputação com patrocinadores +${contrato.contrapartida.reputacaoCumprir}.`,
      'success'
    );
  };

  const desistir = () => {
    const resultado = PatrociniosService.falhar(school, currentYear, currentMonth);
    if (!resultado || !contrato) return;
    soundService.playBuzzer();
    onUpdateSchool(resultado.updatedSchool);
    onShowMessage(
      `Contrapartida de ${contrato.patrocinador} não entregue: multa de ${formatarReais(resultado.multa)}, ` +
        `${formatarReais(resultado.perdido)} em parcelas perdidas, moral ${contrato.contrapartida.moralFalhar} ` +
        `e reputação com patrocinadores ${contrato.contrapartida.reputacaoFalhar}.`,
      'warning'
    );
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h3 className="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <Handshake className="w-4 h-4" />
          Patrocínios com contrapartida
        </h3>
        <span className="text-[11px] text-slate-400">
          Reputação com patrocinadores: {estado.reputacao}/100 · um contrato por temporada
        </span>
      </div>
      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
        Diferente do master e do temático, aqui o dinheiro vem em parcelas e cobra entrega:
        marca na quadra, ação na comunidade ou ativação nos ensaios, com custo, vencimento
        e consequência de cumprir ou falhar.
      </p>

      {contrato ? (
        <div className="mt-4 border border-slate-800 rounded-xl p-4 bg-slate-950/50">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="font-bold text-slate-200 text-sm">
              {contrato.patrocinador} · {contrato.setor}
            </span>
            <span
              className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                contrato.status === 'cumprido'
                  ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
                  : contrato.status === 'falhou'
                  ? 'text-rose-300 border-rose-500/40 bg-rose-500/10'
                  : 'text-amber-300 border-amber-500/40 bg-amber-500/10'
              }`}
            >
              {contrato.status === 'cumprido'
                ? 'Contrapartida entregue'
                : contrato.status === 'falhou'
                ? 'Contrapartida falhou'
                : `Ativo · vence em ${NOME_MES_PATROCINIO[contrato.mesVencimento]}`}
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-2">
            <strong>{contrato.contrapartida.titulo}:</strong> {contrato.contrapartida.descricao}
          </p>
          <div className="grid md:grid-cols-3 gap-2 mt-3">
            {contrato.parcelas.map((p) => (
              <div key={p.rotulo} className="border border-slate-800 rounded-lg p-3 text-xs">
                <div className="text-slate-400">{p.rotulo}</div>
                <div className="font-bold text-slate-100 mt-1">{formatarReais(p.valor)}</div>
                <div className="text-slate-500 mt-1">
                  {NOME_MES_PATROCINIO[p.mes]} ·{' '}
                  {p.status === 'paga' ? 'paga' : p.status === 'perdida' ? 'perdida' : 'pendente'}
                </div>
              </div>
            ))}
          </div>
          {contrato.status === 'ativo' && (
            <>
              <p className="text-xs text-slate-400 mt-3 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                Entregar custa {formatarReais(contrato.contrapartida.custo)} e libera as parcelas
                pendentes (moral {contrato.contrapartida.moralCumprir >= 0 ? '+' : ''}
                {contrato.contrapartida.moralCumprir}, reputação +
                {contrato.contrapartida.reputacaoCumprir}). Passar de{' '}
                {NOME_MES_PATROCINIO[contrato.mesVencimento]} sem entregar é falha automática:
                multa de {contrato.contrapartida.multaPercentual}% do contrato, parcelas
                pendentes perdidas, moral {contrato.contrapartida.moralFalhar} e reputação{' '}
                {contrato.contrapartida.reputacaoFalhar}.
              </p>
              <div className="flex gap-2 mt-4 flex-wrap">
                <button
                  type="button"
                  onClick={cumprir}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Cumprir contrapartida ({formatarReais(contrato.contrapartida.custo)})
                </button>
                <button
                  type="button"
                  onClick={desistir}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs font-bold cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  Desistir e assumir a falha
                </button>
              </div>
            </>
          )}
        </div>
      ) : ofertas.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-3 mt-4">
          {ofertas.map((oferta) => (
            <div
              key={oferta.id}
              className="border border-slate-800 rounded-xl p-4 bg-slate-950/50 flex flex-col"
            >
              <div className="font-bold text-slate-200 text-sm">{oferta.patrocinador}</div>
              <div className="text-[11px] text-slate-500">{oferta.setor}</div>
              <div className="text-lg font-black text-emerald-300 mt-2">
                {formatarReais(oferta.valorTotal)}
              </div>
              <div className="text-[11px] text-slate-400 leading-relaxed">
                {oferta.parcelas
                  .map((p) => `${formatarReais(p.valor)} em ${NOME_MES_PATROCINIO[p.mes]}`)
                  .join(' · ')}
              </div>
              <p className="text-xs text-slate-300 mt-3 flex-1">
                <strong>{oferta.contrapartida.titulo}</strong> (vence em{' '}
                {NOME_MES_PATROCINIO[oferta.mesVencimento]}, custo de entrega{' '}
                {formatarReais(oferta.contrapartida.custo)}, moral{' '}
                {oferta.contrapartida.moralCumprir >= 0 ? '+' : ''}
                {oferta.contrapartida.moralCumprir} ao cumprir): {oferta.contrapartida.descricao}
              </p>
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => aceitar(oferta)}
                  className="flex-1 px-3 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
                >
                  Aceitar
                </button>
                <button
                  type="button"
                  onClick={() => recusar(oferta)}
                  className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Recusar
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-500 mt-4">
          {currentMonth === 'fevereiro'
            ? 'Fevereiro é mês de desfile: novas propostas com contrapartida só na próxima temporada.'
            : 'Todas as propostas desta temporada foram recusadas. Novas propostas só no ano que vem.'}
        </p>
      )}
    </div>
  );
};
