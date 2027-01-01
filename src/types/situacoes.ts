/**
 * Sistema de Situações Dinâmicas (Ciclo G2 na base GitHub/Gemini)
 *
 * Uma "situação" é um evento de temporada que pede uma decisão do presidente:
 * texto curto, 2–3 escolhas com dilema real e efeitos declarativos sobre o
 * estado real da escola (caixa, moral, barracão, ensaios e quesitos).
 *
 * O catálogo vive em src/data/situacoesCatalogo.ts e é propositalmente
 * declarativo: para adicionar uma situação nova basta acrescentar um objeto
 * lá, sem tocar no motor (src/services/situacoesService.ts).
 *
 * Ciclo G3 (base GitHub/Gemini): cadeias com memória — uma escolha pode
 * agendar uma continuação que volta meses depois cobrando a decisão
 * (`continuacao` + situação `somenteContinuacao`), com flags de longo
 * prazo no save (`defineFlags`/`removeFlags`, `condicao.exigeFlag`/
 * `semFlag`). Portado adaptando da linha Rio (ciclo 4 de lá), sem
 * substituir arquivos inteiros.
 */

import { DivisionId, QuesitoId } from './carnaval';
import { SeasonMonthId } from './seasonCycle';

export type SituacaoCategoria =
  | 'barracao'
  | 'bateria'
  | 'financas'
  | 'comunidade'
  | 'clima'
  | 'liga'
  | 'midia';

export const SITUACAO_CATEGORIA_LABEL: Record<SituacaoCategoria, string> = {
  barracao: 'Barracão',
  bateria: 'Bateria',
  financas: 'Finanças',
  comunidade: 'Comunidade',
  clima: 'Clima e Avenida',
  liga: 'Liga e Regulamento',
  midia: 'Mídia e Torcida'
};

/**
 * Efeitos declarativos de uma escolha. Todos opcionais; valores positivos
 * ajudam a escola, negativos prejudicam.
 * - budget: R$ na escala do Grupo Especial (o motor escala pela divisão).
 * - fanBaseMorale / barracaoProgress / rehearsalLevel: pontos (0–100).
 * - attributes: pontos por quesito (atributos da escola, faixa ~68–99).
 */
export interface SituacaoEfeitos {
  budget?: number;
  fanBaseMorale?: number;
  barracaoProgress?: number;
  rehearsalLevel?: number;
  attributes?: Partial<Record<QuesitoId, number>>;
  /** Reputação com patrocinadores (G8, 0–100). Ciclo G9. */
  patrocinioReputacao?: number;
}

export interface SituacaoRisco {
  /** Probabilidade de a aposta dar certo (0–1). */
  probabilidadeSucesso: number;
  /** Efeitos aplicados no lugar dos efeitos principais se der errado. */
  efeitosFalha: SituacaoEfeitos;
  /** Texto de consequência quando dá errado. */
  textoFalha: string;
}

/**
 * Cadeia de situações (Ciclo G3): uma escolha agenda uma situação de
 * continuação para daqui a alguns meses. A continuação tem prioridade
 * sobre o sorteio aleatório quando vence; se o vencimento cair em
 * fevereiro (mês de desfile), desliza para março da temporada seguinte.
 */
export interface SituacaoContinuacao {
  /** Id da situação de continuação (deve existir no catálogo e ser `somenteContinuacao`). */
  situacaoId: string;
  /** Meses até a continuação vencer (1–11). */
  atrasoMeses: number;
  /**
   * Quando a cadeia dispara em relação à aposta da escolha:
   * 'sempre' (padrão), 'sucesso' (aposta deu certo ou escolha sem risco)
   * ou 'falha' (só se a aposta der errado).
   */
  quando?: 'sempre' | 'sucesso' | 'falha';
}

export interface SituacaoEscolha {
  id: string;
  label: string;
  descricao: string;
  efeitos: SituacaoEfeitos;
  /** Se presente, a escolha é uma aposta: sucesso usa `efeitos`, falha usa `risco.efeitosFalha`. */
  risco?: SituacaoRisco;
  /** Texto de consequência (sucesso, ou desfecho único sem risco). Aceita placeholders. */
  textoConsequencia: string;
  /** Agenda uma situação de continuação (cadeia) ao fazer esta escolha. */
  continuacao?: SituacaoContinuacao;
  /** Flags de longo prazo ligadas ao fazer esta escolha (ex.: 'escolinha-tamborim'). */
  defineFlags?: string[];
  /** Flags de longo prazo desligadas ao fazer esta escolha. */
  removeFlags?: string[];
}

/** Condições mínimas declarativas para a situação poder disparar. */
export interface SituacaoCondicao {
  /** Meses da temporada em que pode surgir (vazio/ausente = qualquer mês, exceto fevereiro). */
  meses?: SeasonMonthId[];
  divisoes?: DivisionId[];
  budgetMin?: number;
  budgetMax?: number;
  moralMin?: number;
  moralMax?: number;
  barracaoMax?: number;
  rehearsalMax?: number;
  /** Só dispara se a escola já tem enredo definido. */
  exigeEnredo?: boolean;
  /** Só dispara se o samba-enredo oficial já foi consagrado na temporada. */
  exigeSambaConsagrado?: boolean;
  /** Só dispara se a flag de longo prazo estiver ligada (ver defineFlags). */
  exigeFlag?: string;
  /** Só dispara se a flag de longo prazo NÃO estiver ligada. */
  semFlag?: string;
  /** Só dispara com contrato de patrocínio com contrapartida ativo (G8). Ciclo G9. */
  exigePatrocinioAtivo?: boolean;
  /** Só dispara se o quesito estiver no máximo neste valor (quesito fraco). Ciclo G9. */
  quesitoMax?: { id: QuesitoId; max: number };
}

export interface Situacao {
  id: string;
  categoria: SituacaoCategoria;
  titulo: string;
  /**
   * Texto da situação. Placeholders disponíveis:
   * {escola} {bairro} {enredo} {mestreBateria} {carnavalesco} {interprete} {mes}
   */
  texto: string;
  /** Peso relativo no sorteio entre as situações elegíveis (padrão 1). */
  peso?: number;
  /** Meses mínimos antes de a mesma situação poder repetir (padrão 4). */
  cooldownMeses?: number;
  condicao?: SituacaoCondicao;
  /**
   * Situação de continuação de cadeia: nunca entra no sorteio aleatório,
   * só surge quando uma escolha anterior a agenda (ver `continuacao`).
   */
  somenteContinuacao?: boolean;
  escolhas: SituacaoEscolha[];
}

/** Registro de uma situação já resolvida (histórico persistido no save). */
export interface SituacaoRegistro {
  situacaoId: string;
  titulo: string;
  categoria: SituacaoCategoria;
  escolhaId: string;
  escolhaLabel: string;
  sucesso: boolean | null; // null = escolha sem risco
  ano: number;
  mes: SeasonMonthId;
  textoConsequencia: string;
  /** Efeitos efetivamente aplicados (já escalados e limitados). */
  efeitosAplicados: SituacaoEfeitos;
  /** Continuação agendada por esta decisão, se houver (cadeia). */
  continuacaoAgendada?: { situacaoId: string; titulo: string; ano: number; mes: SeasonMonthId };
}

/** Continuação de cadeia aguardando o mês de vencimento. */
export interface SituacaoAgendada {
  situacaoId: string;
  /** Ano do Carnaval da temporada em que vence. */
  ano: number;
  /** Índice do mês no ciclo (março=0 … fevereiro=11; nunca 11, desliza p/ março). */
  mesIndex: number;
  origemSituacaoId: string;
  origemEscolhaId: string;
}

/**
 * Estado do sistema dentro da escola do jogador. Campo opcional em School:
 * saves antigos não têm o campo e são normalizados na leitura
 * (SituacoesService.normalizeState).
 */
export interface SituacoesState {
  historico: SituacaoRegistro[];
  /** Última vez que cada situação disparou: chave = situacaoId. */
  ultimaVez: Record<string, { ano: number; mesIndex: number }>;
  /** Situação aguardando decisão do jogador (sobrevive a reload via save). */
  pendente: { situacaoId: string; ano: number; mes: SeasonMonthId } | null;
  /** Continuações de cadeia agendadas (Ciclo G3; ausente em saves antigos). */
  agendadas: SituacaoAgendada[];
  /** Flags de longo prazo ligadas por decisões (Ciclo G3; ausente em saves antigos). */
  flags: Record<string, boolean>;
}

export interface SituacaoContexto {
  ano: number;
  mes: SeasonMonthId;
}
