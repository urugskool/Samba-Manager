/**
 * Relatório de fim de temporada (comparação ano a ano)
 *
 * Ao fechar uma temporada (avanço de ano), a escola do jogador guarda um
 * retrato honesto do fechamento: ano, divisão, colocação final somente se
 * houver apuração registrada completa, os 9 atributos/quesitos, moral,
 * caixa/reserva e o balanço dos objetivos quando ele existir.
 *
 * O estado vive na escola do jogador (campo opcional `relatorioTemporada`),
 * então persiste no save existente sem migração destrutiva: save antigo sem
 * o campo começa a registrar a partir do próximo fechamento, e estado
 * corrompido é descartado na leitura sem quebrar o jogo.
 */

import { DivisionId, QuesitoId } from './carnaval';

export interface RelatorioObjetivosResumo {
  cumpridos: number;
  total: number;
  moralDelta: number;
  texto: string;
}

export interface RelatorioTemporadaSnapshot {
  ano: number;
  escolaId: string;
  /** Nome curto da escola no fechamento (para o veredito). */
  escolaNome?: string;
  divisao: DivisionId;
  /**
   * Colocação final da apuração registrada; null quando não houve apuração
   * completa registrada. Nunca é simulada/inventada.
   */
  colocacaoFinal: number | null;
  /** Tamanho do grupo de concorrentes; só quando há colocação registrada. */
  totalConcorrentes: number | null;
  /** Atributos dos 9 quesitos no fechamento (não são notas de jurado). */
  atributos: Record<QuesitoId, number>;
  mediaQuesitos: number;
  moral: number;
  /** Caixa/reserva no fechamento, em R$. */
  caixa: number;
  /** Balanço dos objetivos da temporada, quando ele foi avaliado. */
  objetivos: RelatorioObjetivosResumo | null;
}

export interface RelatorioTemporadaState {
  /** Últimos fechamentos, mais recente primeiro (teto de 5 temporadas). */
  historico: RelatorioTemporadaSnapshot[];
}

export interface VariacaoQuesito {
  quesito: QuesitoId;
  label: string;
  /** Valor no fechamento mais recente. */
  atual: number;
  /** Valor no fechamento anterior; null com uma só temporada registrada. */
  anterior: number | null;
  /** atual - anterior; null com uma só temporada registrada. */
  delta: number | null;
}

export interface ComparacaoRelatorioTemporada {
  /** Fechamento mais recente. */
  atual: RelatorioTemporadaSnapshot;
  /** Fechamento anterior; null com uma só temporada registrada. */
  anterior: RelatorioTemporadaSnapshot | null;
  variacoes: VariacaoQuesito[];
  /** Quesito que mais subiu (delta > 0); null se nenhum subiu/sem comparação. */
  maiorEvolucao: VariacaoQuesito | null;
  /** Quesito que mais caiu (delta < 0); null se nenhum caiu/sem comparação. */
  maiorQueda: VariacaoQuesito | null;
  mediaDelta: number | null;
  moralDelta: number | null;
  caixaDelta: number | null;
  /** Veredito curto em pt-BR, com sabor de diretoria/comunidade. */
  veredito: string;
}
