import React, { useState } from 'react';
import { School } from '../types/carnaval';
import {
  DIVISAO_LABEL_RELATORIO,
  RelatorioTemporadaService
} from '../services/relatorioTemporadaService';
import {
  ChevronDown,
  ChevronUp,
  ClipboardList,
  TrendingDown,
  TrendingUp,
  Trophy,
  Wallet
} from 'lucide-react';

interface RelatorioTemporadaPanelProps {
  school: School;
  currentYear: number;
}

const classeDelta = (delta: number | null): string =>
  delta === null || delta === 0
    ? 'text-slate-400 border-slate-700 bg-slate-800/60'
    : delta > 0
      ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
      : 'text-rose-300 border-rose-500/40 bg-rose-500/10';

const formatarReais = (valor: number) =>
  `R$ ${Math.round(valor).toLocaleString('pt-BR')}`;

/**
 * Relatório de fim de temporada (comparação ano a ano): retrato do último
 * fechamento contra o anterior — os 9 quesitos com variação, maior evolução,
 * maior queda e um veredito da diretoria/comunidade. Some enquanto nenhuma
 * temporada foi fechada (mesmo padrão do histórico de decisões, para não
 * poluir o dashboard); com uma só temporada, mostra o retrato e avisa que a
 * comparação nasce no próximo fechamento. Colocação só aparece se houve
 * apuração registrada — nada é simulado.
 */
export const RelatorioTemporadaPanel: React.FC<RelatorioTemporadaPanelProps> = ({
  school
}) => {
  const [aberto, setAberto] = useState(true);
  const state = RelatorioTemporadaService.normalizeState(school.relatorioTemporada);
  const comparacao = RelatorioTemporadaService.comparar(state, school.id);

  if (!comparacao) return null;

  const { atual, anterior, variacoes, maiorEvolucao, maiorQueda, veredito } = comparacao;
  const historico = state.historico.filter((s) => s.escolaId === school.id);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="w-full flex items-center justify-between text-amber-400 font-bold text-sm cursor-pointer"
        title="Ver o relatório de fim de temporada"
      >
        <span className="flex items-center gap-2">
          <ClipboardList className="w-4 h-4" />
          Relatório de fim de temporada
          <span className="text-[11px] font-semibold text-slate-400">
            {anterior
              ? `${atual.ano} contra ${anterior.ano} • quesitos ano a ano`
              : `retrato de ${atual.ano} • comparação a partir do próximo fechamento`}
          </span>
        </span>
        {aberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {aberto && (
        <div className="space-y-3 pt-4">
          <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/30 text-xs space-y-1.5">
            <p className="text-slate-200 text-[11px] leading-relaxed">{veredito}</p>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
              <span className="px-2 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-slate-200 flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-400" />
                {atual.colocacaoFinal !== null
                  ? `${atual.colocacaoFinal}º${atual.totalConcorrentes ? ` de ${atual.totalConcorrentes}` : ''} no ${DIVISAO_LABEL_RELATORIO[atual.divisao]} (${atual.ano})`
                  : `${DIVISAO_LABEL_RELATORIO[atual.divisao]} (${atual.ano}) • sem apuração registrada`}
              </span>
              <span className="px-2 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-slate-200">
                Média dos quesitos {atual.mediaQuesitos.toLocaleString('pt-BR')}
                {comparacao.mediaDelta !== null &&
                  ` (${RelatorioTemporadaService.formatarDelta(comparacao.mediaDelta)})`}
              </span>
              <span className="px-2 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-slate-200">
                Moral {atual.moral}
                {comparacao.moralDelta !== null &&
                  ` (${RelatorioTemporadaService.formatarDelta(comparacao.moralDelta)})`}
              </span>
              <span className="px-2 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-slate-200 flex items-center gap-1">
                <Wallet className="w-3 h-3 text-amber-400" />
                Caixa {formatarReais(atual.caixa)}
                {comparacao.caixaDelta !== null &&
                  ` (${comparacao.caixaDelta >= 0 ? '+' : '−'}${formatarReais(Math.abs(comparacao.caixaDelta))})`}
              </span>
              {atual.objetivos && (
                <span className="px-2 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-slate-200">
                  Objetivos {atual.objetivos.cumpridos} de {atual.objetivos.total}
                </span>
              )}
            </div>
          </div>

          {anterior && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950/50 border border-emerald-500/30 text-xs space-y-1">
                <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Maior evolução
                </p>
                <p className="text-[11px] text-slate-300">
                  {maiorEvolucao
                    ? `${maiorEvolucao.label}: ${maiorEvolucao.anterior} → ${maiorEvolucao.atual} (${RelatorioTemporadaService.formatarDelta(maiorEvolucao.delta)})`
                    : 'Nenhum quesito subiu em relação ao fechamento anterior.'}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/50 border border-rose-500/30 text-xs space-y-1">
                <p className="font-bold text-rose-300 flex items-center gap-1.5">
                  <TrendingDown className="w-3.5 h-3.5" />
                  Maior queda
                </p>
                <p className="text-[11px] text-slate-300">
                  {maiorQueda
                    ? `${maiorQueda.label}: ${maiorQueda.anterior} → ${maiorQueda.atual} (${RelatorioTemporadaService.formatarDelta(maiorQueda.delta)})`
                    : 'Nenhum quesito caiu em relação ao fechamento anterior.'}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {variacoes.map((v) => (
              <div
                key={v.quesito}
                className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs flex items-center justify-between gap-2"
              >
                <span className="text-slate-300 font-semibold">{v.label}</span>
                <span className="flex items-center gap-1.5 tabular-nums shrink-0">
                  <span className="text-slate-400 text-[11px]">
                    {v.anterior !== null ? `${v.anterior} → ` : ''}
                    <strong className="text-white">{v.atual}</strong>
                  </span>
                  {anterior && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${classeDelta(v.delta)}`}
                    >
                      {RelatorioTemporadaService.formatarDelta(v.delta)}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>

          {historico.length > 1 && (
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-slate-300">
                Fechamentos registrados (últimas {historico.length} temporadas)
              </p>
              {historico.map((s) => (
                <p
                  key={`${s.escolaId}-${s.ano}`}
                  className="text-[11px] text-slate-400 tabular-nums flex flex-wrap gap-x-2"
                >
                  <strong className="text-slate-200">{s.ano}</strong>
                  <span>{DIVISAO_LABEL_RELATORIO[s.divisao]}</span>
                  <span>
                    {s.colocacaoFinal !== null
                      ? `${s.colocacaoFinal}º${s.totalConcorrentes ? ` de ${s.totalConcorrentes}` : ''}`
                      : 'sem apuração registrada'}
                  </span>
                  <span>média {s.mediaQuesitos.toLocaleString('pt-BR')}</span>
                  <span>moral {s.moral}</span>
                  <span>caixa {formatarReais(s.caixa)}</span>
                  {s.objetivos && (
                    <span>
                      objetivos {s.objetivos.cumpridos}/{s.objetivos.total}
                    </span>
                  )}
                </p>
              ))}
            </div>
          )}

          <p className="text-[10px] text-slate-500">
            Os números são o retrato dos atributos no fechamento de cada temporada — não são
            notas de jurado. A colocação só entra quando houve apuração registrada de todas as
            concorrentes; sem isso, o relatório diz que não houve apuração registrada.
          </p>
        </div>
      )}
    </div>
  );
};
