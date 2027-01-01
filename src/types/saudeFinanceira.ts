// src/types/saudeFinanceira.ts
// Saúde financeira e runway (ciclo G6). O estado persistido é mínimo:
// só a última faixa conhecida, para alertar uma única vez quando ela piora.
// Todo o resto é derivado na leitura a partir dos números reais do jogo.

export type FaixaSaudeFinanceira = 'solida' | 'estavel' | 'atencao' | 'critica';

export interface SaudeFinanceiraState {
  ultimaFaixa?: FaixaSaudeFinanceira;
  ultimaFaixaAno?: number;
  ultimaFaixaMes?: string;
}

export interface MotivoSaudeFinanceira {
  tipo: 'positivo' | 'alerta' | 'critico';
  texto: string;
}

export interface SaudeFinanceiraResultado {
  faixa: FaixaSaudeFinanceira;
  faixaLabel: string;
  caixa: number;
  /** Folha da equipe por mês (salários anuais do staff / 12). */
  folhaMensal: number;
  /** Custos fixos de barracão/institucionais por mês. */
  custosFixosMensais: number;
  /** true quando os custos fixos vieram da tabela por tipo de barracão (estimativa). */
  custosFixosEstimados: boolean;
  /** Queima mensal estrutural: folha + custos fixos + plano de desenvolvimento (G10). */
  burnMensal: number;
  /** Custo mensal do plano de desenvolvimento por quesito (G10; 0 sem plano). */
  custoDesenvolvimentoMensal: number;
  /** Receitas anuais conhecidas da temporada (abertura igualitária + injeção de abril + patrocínio temático + patrocínio com contrapartida). */
  receitaAnualConhecida: number;
  /** Valor total do contrato com contrapartida do ano (G8; 0 sem contrato ou se falhou). */
  patrocinioContrapartidaConhecido: number;
  /** Parcelas do contrato com contrapartida ainda por cair (entram na projeção). */
  patrocinioContrapartidaFuturo: number;
  /** Custo da contrapartida ainda pendente (entra nos compromissos). */
  custoContrapartidaPendente: number;
  /** Receita anual conhecida rateada por mês, só para leitura estrutural. */
  receitaMensalRateada: number;
  /** receitaMensalRateada - burnMensal. */
  fluxoLiquidoMensal: number;
  /** Meses de burn que o caixa cobre; null = sem prazo (fluxo estrutural >= 0). */
  runwayMeses: number | null;
  mesesAteFevereiro: number;
  /** Injeção de abril ainda não creditada no caixa (0 depois de abril). */
  receitaFuturaConhecida: number;
  /** Restante do mínimo obrigatório do desfile ainda não desembolsado. */
  restanteDesfile: number;
  /** Logística de ensaio técnico/desfile ainda por pagar nesta temporada. */
  logisticaRestante: number;
  /** restanteDesfile + logisticaRestante + burn até fevereiro. */
  compromissosAteCarnaval: number;
  /** Caixa projetado ao chegar em fevereiro, pagando os compromissos. */
  projecaoFevereiro: number;
  /** Projeção de fevereiro menos um mês de burn (março, antes das receitas da nova temporada). */
  projecaoFechamento: number;
  /** Mês estimado em que o caixa zera no ritmo projetado, se zerar até fevereiro. */
  mesZeragemLabel?: string;
  totalDividaEmprestimos: number;
  motivos: MotivoSaudeFinanceira[];
  /** De onde cada número veio; o que é estimativa está dito aqui. */
  fontes: string[];
}
