// src/types/desenvolvimento.ts
// Desenvolvimento por quesito estilo F1 Manager (ciclo G10). Campo
// opcional na escola: saves antigos sem o campo normalizam para estado
// vazio (sem plano, sem cobrança, sem negligência) na leitura.

import { QuesitoId } from './carnaval';
import { SeasonMonthId } from './seasonCycle';

/** Pontos de esforço por quesito: 0 (fora de foco), 1 ou 2 (foco forte). */
export type AlocacaoDesenvolvimento = Partial<Record<QuesitoId, number>>;

export interface RegistroMesDesenvolvimento {
  ano: number;
  mes: SeasonMonthId;
  /** R$ efetivamente cobrado no mês (pode ser parcial sem caixa). */
  custo: number;
  /** Pontos inteiros ganhos por quesito no mês. */
  ganhos: Partial<Record<QuesitoId, number>>;
  /** Pontos inteiros perdidos por negligência no mês. */
  perdas: Partial<Record<QuesitoId, number>>;
  /** true quando o caixa não cobriu o custo e o ritmo caiu/pausou. */
  parcial?: boolean;
}

export interface DesenvolvimentoQuesitosState {
  /** Temporada dos contadores (ganho/perda/histórico resetam ao virar). */
  ano: number;
  /** Plano vigente: soma <= capacidade, máx. 2 por quesito. Persiste entre temporadas. */
  alocacao: AlocacaoDesenvolvimento;
  /** Fração rumo ao próximo ponto (-1–1; negativa = erosão por negligência). */
  progresso: Partial<Record<QuesitoId, number>>;
  /** Meses consecutivos fora de foco (só conta com plano ativo). */
  mesesSemFoco: Partial<Record<QuesitoId, number>>;
  /** Pontos inteiros ganhos na temporada, por quesito. */
  ganhoTemporada: Partial<Record<QuesitoId, number>>;
  /** Pontos inteiros perdidos por negligência na temporada (teto 1/quesito). */
  perdaTemporada: Partial<Record<QuesitoId, number>>;
  /**
   * Último mês já processado (cobrado/progredido). É a trava de
   * idempotência: recarregar o save ou repetir o avanço não cobra de novo.
   */
  ultimoMesProcessado?: { ano: number; mes: SeasonMonthId };
  historico: RegistroMesDesenvolvimento[];
}
