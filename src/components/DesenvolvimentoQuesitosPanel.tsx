// src/components/DesenvolvimentoQuesitosPanel.tsx
// Desenvolvimento por quesito estilo F1 Manager (ciclo G10) no dashboard:
// distribui a capacidade mensal da equipe (4 pontos, máx. 2 por quesito),
// mostra o preview honesto (custo, ganho do próximo mês, projeção até
// fevereiro e risco de negligência) antes de confirmar o plano.

import React, { useEffect, useState } from 'react';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { AlocacaoDesenvolvimento } from '../types/desenvolvimento';
import {
  CAPACIDADE_PONTOS_DESENVOLVIMENTO,
  DesenvolvimentoQuesitosService,
  MAX_PONTOS_POR_QUESITO,
  NOME_MES_DESENVOLVIMENTO,
  NOME_QUESITO_DESENVOLVIMENTO,
  QUESITOS_DESENVOLVIMENTO,
  estadoDesenvolvimento,
  totalPontosAlocacao
} from '../services/desenvolvimentoQuesitosService';
import { formatarReais } from '../services/saudeFinanceiraService';
import { soundService } from '../services/soundService';
import { ChevronDown, ChevronUp, Gauge, Minus, Plus, TriangleAlert } from 'lucide-react';

interface Props {
  school: School;
  currentYear: number;
  currentMonth?: SeasonMonthId;
  onUpdateSchool?: (updatedSchool: School) => void;
  onShowMessage?: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
}

const mesmaAlocacao = (a: AlocacaoDesenvolvimento, b: AlocacaoDesenvolvimento) =>
  QUESITOS_DESENVOLVIMENTO.every((q) => (a[q] ?? 0) === (b[q] ?? 0));

export const DesenvolvimentoQuesitosPanel: React.FC<Props> = ({
  school,
  currentYear,
  currentMonth = 'marco',
  onUpdateSchool,
  onShowMessage
}) => {
  const [aberto, setAberto] = useState(false);
  const estado = estadoDesenvolvimento(school);
  const planoAtual = estado.alocacao;
  const [rascunho, setRascunho] = useState<AlocacaoDesenvolvimento>(planoAtual);

  // Trocar de escola recarrega o rascunho a partir do plano dela.
  useEffect(() => {
    setRascunho(estadoDesenvolvimento(school).alocacao);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [school.id]);

  const preview = DesenvolvimentoQuesitosService.preview(school, rascunho, {
    ano: currentYear,
    mes: currentMonth
  });
  const pontosUsados = totalPontosAlocacao(preview.alocacao);
  const alterado = !mesmaAlocacao(preview.alocacao, planoAtual);
  const custoAtual = DesenvolvimentoQuesitosService.custoMensal(school.division, planoAtual);
  const ultimoRegistro = estado.historico[estado.historico.length - 1];
  const ganhoTemporada = QUESITOS_DESENVOLVIMENTO.filter(
    (q) => (estado.ganhoTemporada[q] ?? 0) > 0
  );

  const ajustar = (quesito: (typeof QUESITOS_DESENVOLVIMENTO)[number], delta: number) => {
    setRascunho((prev) => {
      const atual = prev[quesito] ?? 0;
      const novo = Math.max(0, Math.min(MAX_PONTOS_POR_QUESITO, atual + delta));
      if (delta > 0 && totalPontosAlocacao(prev) >= CAPACIDADE_PONTOS_DESENVOLVIMENTO) {
        return prev;
      }
      const copia = { ...prev };
      if (novo === 0) delete copia[quesito];
      else copia[quesito] = novo;
      return copia;
    });
  };

  const confirmar = () => {
    if (!onUpdateSchool || !alterado) return;
    const atualizada = DesenvolvimentoQuesitosService.definirAlocacao(
      school,
      preview.alocacao,
      { ano: currentYear, mes: currentMonth }
    );
    soundService.playGavel();
    onUpdateSchool(atualizada);
    onShowMessage?.(
      pontosUsados === 0
        ? 'Plano de desenvolvimento zerado: sem custo mensal e sem negligência.'
        : `Plano de desenvolvimento confirmado: ${pontosUsados} ponto(s) por ${formatarReais(preview.custoMensal)}/mês, cobrado ao avançar cada mês até janeiro.`,
      'success'
    );
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="w-full flex items-center justify-between text-amber-400 font-bold text-sm cursor-pointer"
        title="Ver o desenvolvimento por quesito"
      >
        <span className="flex items-center gap-2">
          <Gauge className="w-4 h-4" />
          Desenvolvimento por quesito
          <span className="text-[11px] font-semibold text-slate-400">
            {totalPontosAlocacao(planoAtual) > 0
              ? `plano ativo: ${totalPontosAlocacao(planoAtual)}/${CAPACIDADE_PONTOS_DESENVOLVIMENTO} pontos • ${formatarReais(custoAtual)}/mês`
              : `sem plano • ${CAPACIDADE_PONTOS_DESENVOLVIMENTO} pontos de esforço para distribuir`}
          </span>
        </span>
        {aberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {aberto && (
        <div className="mt-4 space-y-3 text-xs text-slate-300">
          <p className="leading-relaxed">
            A equipe tem <strong className="text-slate-100">{CAPACIDADE_PONTOS_DESENVOLVIMENTO} pontos de esforço por mês</strong>{' '}
            (máx. {MAX_PONTOS_POR_QUESITO} por quesito). Quesito em foco progride com retorno
            decrescente perto do teto 99; fora de foco não avança e, acima de 75, enferruja
            após 4 meses sem foco (teto de -1 por temporada). O custo é cobrado ao avançar
            cada mês, de março a janeiro — fevereiro é desfile.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {preview.porQuesito.map((linha) => (
              <div
                key={linha.quesito}
                className="flex items-center justify-between gap-2 rounded-lg bg-slate-950/50 border border-slate-800 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-slate-100 truncate">
                    {linha.nome}{' '}
                    <span className="text-amber-300">{linha.atual}</span>
                    {linha.progressoAtual !== 0 && (
                      <span
                        className={
                          linha.progressoAtual > 0
                            ? 'text-slate-500 font-semibold'
                            : 'text-rose-400 font-semibold'
                        }
                      >
                        {' '}
                        {linha.progressoAtual > 0 ? '+' : ''}
                        {linha.progressoAtual.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {linha.pontos > 0
                      ? `+${linha.ganhoProximoMes.toFixed(2).replace('.', ',')}/mês • projeção fev: ${linha.projetadoFevereiro}`
                      : linha.perdaProjetadaNegligencia > 0
                        ? `risco de negligência: projeção fev ${linha.projetadoFevereiro} (-1)`
                        : linha.progressoProjetadoFevereiro <= -0.5
                          ? `enferrujando: erosão ${linha.progressoProjetadoFevereiro.toFixed(2).replace('.', ',')} até fev`
                        : linha.mesesSemFoco > 0
                          ? `${linha.mesesSemFoco} mês(es) sem foco`
                          : 'fora de foco'}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => ajustar(linha.quesito, -1)}
                    disabled={linha.pontos === 0}
                    className="p-1 rounded bg-slate-800 text-slate-200 disabled:opacity-30 cursor-pointer"
                    title={`Tirar foco de ${linha.nome}`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-slate-100">
                    {linha.pontos}
                  </span>
                  <button
                    type="button"
                    onClick={() => ajustar(linha.quesito, 1)}
                    disabled={
                      linha.pontos >= MAX_PONTOS_POR_QUESITO ||
                      pontosUsados >= CAPACIDADE_PONTOS_DESENVOLVIMENTO
                    }
                    className="p-1 rounded bg-slate-800 text-slate-200 disabled:opacity-30 cursor-pointer"
                    title={`Dar foco a ${linha.nome}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-slate-950/50 border border-slate-800 px-3 py-2 space-y-1">
            <p>
              <strong className="text-slate-100">Preview do plano:</strong>{' '}
              {pontosUsados}/{CAPACIDADE_PONTOS_DESENVOLVIMENTO} pontos •{' '}
              {formatarReais(preview.custoMensal)}/mês •{' '}
              {formatarReais(preview.custoRestanteTemporada)} até fevereiro (
              {preview.mesesRestantes} mês(es) de cobrança restante(s))
            </p>
            {preview.avisos.map((aviso) => (
              <p key={aviso} className="flex gap-1.5 text-amber-200">
                <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{aviso}</span>
              </p>
            ))}
            {ganhoTemporada.length > 0 && (
              <p className="text-emerald-300">
                Ganho na temporada:{' '}
                {ganhoTemporada
                  .map(
                    (q) =>
                      `${NOME_QUESITO_DESENVOLVIMENTO[q]} +${estado.ganhoTemporada[q]}`
                  )
                  .join(', ')}
                .
              </p>
            )}
            {ultimoRegistro && (
              <p className="text-slate-400">
                Último mês processado: {NOME_MES_DESENVOLVIMENTO[ultimoRegistro.mes]} de{' '}
                {ultimoRegistro.ano}, custo {formatarReais(ultimoRegistro.custo)}
                {ultimoRegistro.parcial ? ' (ritmo parcial por caixa)' : ''}.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={confirmar}
              disabled={!alterado || !onUpdateSchool}
              className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold disabled:opacity-40 cursor-pointer"
            >
              Confirmar plano
            </button>
            <button
              type="button"
              onClick={() => setRascunho({})}
              disabled={pontosUsados === 0}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold disabled:opacity-40 cursor-pointer"
            >
              Zerar rascunho
            </button>
            {alterado && (
              <button
                type="button"
                onClick={() => setRascunho(planoAtual)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold cursor-pointer"
              >
                Voltar ao plano atual
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
