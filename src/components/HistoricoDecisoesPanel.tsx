import React, { useState } from 'react';
import { School } from '../types/carnaval';
import { SITUACAO_CATEGORIA_LABEL } from '../types/situacoes';
import { SituacoesService } from '../services/situacoesService';
import { SeasonCycleService } from '../services/seasonCycleService';
import { ChevronDown, ChevronUp, History, Link2 } from 'lucide-react';

interface HistoricoDecisoesPanelProps {
  school: School;
  currentYear: number;
}

/**
 * Memória de decisões (Ciclo G3): lista as situações já resolvidas pelo
 * presidente — quando, o que foi decidido, a consequência e os efeitos —
 * a partir do histórico persistido na escola, e mostra no topo as
 * continuações de cadeia que ainda vão vencer (a conta que volta meses
 * depois). Fica no fim do dashboard, recolhido por padrão para não
 * poluir a tela; some quando ainda não há decisão nem consequência a
 * caminho. Portado adaptando da linha Rio.
 */
export const HistoricoDecisoesPanel: React.FC<HistoricoDecisoesPanelProps> = ({
  school,
  currentYear
}) => {
  const [aberto, setAberto] = useState(false);
  const state = SituacoesService.normalizeState(school.situacoes);
  // Mais recentes primeiro; o histórico guarda até 60 decisões no save,
  // o painel mostra as 20 últimas (inclui temporadas anteriores, porque
  // cadeia pode deslizar de fevereiro para março do ano seguinte).
  const decisoes = [...state.historico].reverse().slice(0, 20);
  const totalDecisoes = state.historico.length;
  const agendadas = [...state.agendadas].sort(
    (a, b) => a.ano - b.ano || a.mesIndex - b.mesIndex
  );

  if (decisoes.length === 0 && agendadas.length === 0) return null;

  const formatarEfeitos = (efeitos: (typeof decisoes)[number]['efeitosAplicados']): string => {
    const partes: string[] = [];
    if (efeitos.budget) {
      partes.push(
        `Caixa ${efeitos.budget > 0 ? '+' : '−'}R$ ${Math.abs(efeitos.budget).toLocaleString('pt-BR')}`
      );
    }
    if (efeitos.fanBaseMorale) {
      partes.push(`Moral ${efeitos.fanBaseMorale > 0 ? '+' : ''}${efeitos.fanBaseMorale}`);
    }
    if (efeitos.barracaoProgress) {
      partes.push(`Barracão ${efeitos.barracaoProgress > 0 ? '+' : ''}${efeitos.barracaoProgress}`);
    }
    if (efeitos.rehearsalLevel) {
      partes.push(`Ensaios ${efeitos.rehearsalLevel > 0 ? '+' : ''}${efeitos.rehearsalLevel}`);
    }
    for (const [quesito, delta] of Object.entries(efeitos.attributes || {})) {
      if (delta) partes.push(`${quesito} ${delta > 0 ? '+' : ''}${delta}`);
    }
    return partes.join(' • ');
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow">
      <button
        onClick={() => setAberto((v) => !v)}
        className="w-full flex items-center justify-between text-amber-400 font-bold text-sm cursor-pointer"
        title="Ver as decisões tomadas e as consequências a caminho"
      >
        <span className="flex items-center gap-2">
          <History className="w-4 h-4" />
          Decisões da temporada
          <span className="text-[11px] font-semibold text-slate-400">
            {totalDecisoes} {totalDecisoes === 1 ? 'decisão' : 'decisões'}
            {agendadas.length > 0 &&
              ` • ${agendadas.length} ${agendadas.length === 1 ? 'consequência a caminho' : 'consequências a caminho'}`}
          </span>
        </span>
        {aberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {aberto && (
        <div className="space-y-3 pt-4">
          {agendadas.map((agendada) => {
            const situacao = SituacoesService.getSituacaoById(agendada.situacaoId);
            const origem = agendada.origemSituacaoId
              ? SituacoesService.getSituacaoById(agendada.origemSituacaoId)
              : null;
            return (
              <div
                key={`${agendada.situacaoId}-${agendada.ano}-${agendada.mesIndex}`}
                className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/30 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5" />
                    {situacao?.titulo || 'Consequência a caminho'}
                  </span>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {SeasonCycleService.getPeriod(SituacoesService.mesPorIndex(agendada.mesIndex)).name} de{' '}
                    {agendada.ano}
                  </span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {origem
                    ? `Consequência da decisão em “${origem.titulo}” — ela volta como nova decisão nesse mês.`
                    : 'Consequência de uma decisão anterior — ela volta como nova decisão nesse mês.'}
                </p>
              </div>
            );
          })}

          {decisoes.map((registro, idx) => (
            <div
              key={`${registro.situacaoId}-${registro.ano}-${registro.mes}-${idx}`}
              className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-300">{registro.titulo}</span>
                <span className="text-[10px] text-slate-500 shrink-0">
                  {SeasonCycleService.getPeriod(registro.mes).name} de {registro.ano}
                  {registro.ano !== currentYear && ' (temporada anterior)'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {SITUACAO_CATEGORIA_LABEL[registro.categoria]} • Decisão:{' '}
                <span className="text-slate-200 font-semibold">{registro.escolhaLabel}</span>
                {registro.sucesso === true && ' • aposta deu certo'}
                {registro.sucesso === false && ' • aposta deu errado'}
              </p>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {registro.textoConsequencia}
              </p>
              {formatarEfeitos(registro.efeitosAplicados) && (
                <p className="text-[10px] font-semibold text-slate-400">
                  {formatarEfeitos(registro.efeitosAplicados)}
                </p>
              )}
              {registro.continuacaoAgendada && (
                <p className="text-[10px] font-semibold text-amber-400/90 flex items-center gap-1">
                  <Link2 className="w-3 h-3" />
                  Essa decisão volta em{' '}
                  {SeasonCycleService.getPeriod(registro.continuacaoAgendada.mes).name} de{' '}
                  {registro.continuacaoAgendada.ano}: {registro.continuacaoAgendada.titulo}
                </p>
              )}
            </div>
          ))}

          {decisoes.length === 0 && (
            <p className="text-[11px] text-slate-400">
              Nenhuma decisão resolvida ainda — as consequências a caminho aparecem acima.
            </p>
          )}
          {totalDecisoes > decisoes.length && (
            <p className="text-[10px] text-slate-500">
              Mostrando as {decisoes.length} decisões mais recentes de {totalDecisoes} registradas.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
