/**
 * Objetivos da temporada + guia da primeira temporada (ciclo G4, portado do Ciclo 6 da linha Rio)
 *
 * A diretoria/comunidade apresenta 4 metas calibradas pela força da escola:
 * posição na apuração, reserva de caixa, moral da comunidade e evolução de
 * um quesito. O estado vive na escola do jogador (campo opcional
 * `objetivosTemporada`), então persiste no save existente sem migração;
 * saves antigos sem o campo geram os objetivos na leitura/início.
 */

import { QuesitoId } from './carnaval';

export type ObjetivoTipo = 'posicao' | 'caixa' | 'moral' | 'quesito';

export interface ObjetivoTemporada {
  id: string;
  tipo: ObjetivoTipo;
  titulo: string;
  descricao: string;
  /** Meta numérica: posição (menor é melhor), R$ de caixa, pontos de moral ou atributo do quesito. */
  meta: number;
  unidade: 'posicao' | 'reais' | 'pontos';
  /** Só para tipo 'quesito'. */
  quesito?: QuesitoId;
  /** Valor da escola quando o objetivo foi gerado (referência honesta no painel). */
  valorInicial: number;
  /** Só para tipo 'posicao': tamanho do grupo de concorrentes. */
  totalConcorrentes?: number;
}

export interface ObjetivoAvaliado {
  objetivoId: string;
  tipo: ObjetivoTipo;
  titulo: string;
  meta: number;
  unidade: ObjetivoTemporada['unidade'];
  quesito?: QuesitoId;
  /** Valor final medido; null quando não houve apuração registrada (posição). */
  valorFinal: number | null;
  /** null quando não foi possível avaliar (sem apuração registrada). */
  cumprido: boolean | null;
  detalhe: string;
}

export interface BalancoObjetivos {
  ano: number;
  escolaId: string;
  resultados: ObjetivoAvaliado[];
  cumpridos: number;
  /** Objetivos avaliáveis (exclui os sem apuração registrada). */
  total: number;
  /** Consequência leve aplicada à moral da temporada seguinte (-3 a +4). */
  moralDelta: number;
  texto: string;
}

export interface ObjetivosTemporadaState {
  ano: number;
  objetivos: ObjetivoTemporada[];
  /** Balanço da temporada anterior, exibido no painel no início da nova. */
  balancoAnterior?: BalancoObjetivos | null;
  /** Últimos balanços (mais recente primeiro, teto de 5). */
  historicoBalancos?: BalancoObjetivos[];
  /** Guia da primeira temporada dispensado pelo jogador (persiste no save). */
  guiaPrimeiraTemporadaDispensado?: boolean;
  /** Ano em que o jogador assumiu a escola pela primeira vez neste save. */
  primeiraTemporadaAno?: number;
}

export type ObjetivoEstado = 'cumprido' | 'no_ritmo' | 'em_andamento' | 'em_risco' | 'aguardando_apuracao';

export interface ObjetivoProgresso {
  objetivo: ObjetivoTemporada;
  /** Valor atual (para posição: colocação projetada pela força atual). */
  atual: number;
  /** 0–100, quanto do caminho até a meta já foi percorrido. */
  percentual: number;
  estado: ObjetivoEstado;
  rotuloAtual: string;
  rotuloMeta: string;
}
