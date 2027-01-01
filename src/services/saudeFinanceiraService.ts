// src/services/saudeFinanceiraService.ts
// Saúde financeira e runway (ciclo G6) — desenho inspirado nos managers
// esportivos da pesquisa (cash runway + saúde com motivos nomeados), sem
// copiar código de nenhum deles. Motor determinístico e honesto: usa só
// números que já existem no jogo (caixa, folha do staff, custos fixos de
// barracão, receitas de abertura, mínimo do desfile, logística jan/fev,
// empréstimos do comitê) e declara o que é estimativa.

import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  FaixaSaudeFinanceira,
  MotivoSaudeFinanceira,
  SaudeFinanceiraResultado
} from '../types/saudeFinanceira';
import { DemonstrativoFinanceiroService } from './demonstrativoFinanceiroService';
import { CUSTOS_FIXOS_BARRACAO } from './financasFMService';
import { getSchoolBarracaoType } from './barracaoCostProjectionService';
import { LogisticsService } from './logisticsService';
import { INJECAO_ABRIL_POR_DIVISAO } from './repassesFinanceirosService';
import { PatrociniosService } from './patrociniosService';
import { DesenvolvimentoQuesitosService } from './desenvolvimentoQuesitosService';

export const ORDEM_MESES_TEMPORADA: SeasonMonthId[] = [
  'marco', 'abril', 'maio', 'junho', 'julho', 'agosto',
  'setembro', 'outubro', 'novembro', 'dezembro', 'janeiro', 'fevereiro'
];

const NOME_MES: Record<SeasonMonthId, string> = {
  marco: 'março', abril: 'abril', maio: 'maio', junho: 'junho',
  julho: 'julho', agosto: 'agosto', setembro: 'setembro', outubro: 'outubro',
  novembro: 'novembro', dezembro: 'dezembro', janeiro: 'janeiro', fevereiro: 'fevereiro'
};

export const FAIXA_LABEL: Record<FaixaSaudeFinanceira, string> = {
  solida: 'Sólida',
  estavel: 'Estável',
  atencao: 'Atenção',
  critica: 'Crítica'
};

const RANK_FAIXA: Record<FaixaSaudeFinanceira, number> = {
  solida: 0, estavel: 1, atencao: 2, critica: 3
};

export function formatarReais(valor: number): string {
  const sinal = valor < 0 ? '-' : '';
  return `${sinal}R$ ${Math.abs(Math.round(valor)).toLocaleString('pt-BR')}`;
}

export interface ContextoSaudeFinanceira {
  ano: number;
  mes: SeasonMonthId;
  allSchools?: School[];
}

export class SaudeFinanceiraService {
  public static calcular(school: School, ctx: ContextoSaudeFinanceira): SaudeFinanceiraResultado {
    const demonstrativo = DemonstrativoFinanceiroService.gerarDemonstrativoFinanceiro(
      school,
      ctx.allSchools && ctx.allSchools.length > 0 ? ctx.allSchools : [school],
      ctx.ano
    );

    const caixa = school.budget || 0;
    const folhaMensal = demonstrativo.folhaEquipeAnual / 12;

    // Custos fixos: se a escola tem gestão financeira própria, usa os
    // institucionais + barracão dela; senão estima pela tabela do tipo de
    // barracão da divisão (mesma tabela do custo mensal operacional).
    let custosFixosMensais: number;
    let custosFixosEstimados: boolean;
    if (school.financas?.custosInstitucionaisAnuais) {
      const inst = school.financas.custosInstitucionaisAnuais;
      const barracao = CUSTOS_FIXOS_BARRACAO[school.financas.tipoBarracao];
      custosFixosMensais =
        (inst.folhaSedeQuadra + inst.manutencaoEspacos +
          inst.impostosJuridicoContabilidade + inst.projetosSociaisEventos) / 12 +
        (barracao ? (barracao.aluguer + barracao.manutencaoEnergia) / 12 : 0);
      custosFixosEstimados = false;
    } else {
      const barracao = CUSTOS_FIXOS_BARRACAO[getSchoolBarracaoType(school)];
      custosFixosMensais = (barracao.aluguer + barracao.manutencaoEnergia) / 12;
      custosFixosEstimados = true;
    }

    // Desenvolvimento por quesito (G10): plano vigente é custo mensal
    // real da equipe; sem plano, zero e nada muda na leitura do G6/G7.
    const desenvolvimento = DesenvolvimentoQuesitosService.leituraFinanceira(
      school, ctx.ano, ctx.mes
    );
    const burnMensal = folhaMensal + custosFixosMensais + desenvolvimento.custoMensal;
    // A injeção de abril é receita conhecida da temporada: entra na
    // leitura estrutural sempre, e na projeção de caixa só enquanto
    // ainda não foi creditada (em março; de abril em diante já está
    // dentro do caixa, contar de novo seria duplicar).
    const injecaoAbril = INJECAO_ABRIL_POR_DIVISAO[school.division] ?? 0;
    // Patrocínio com contrapartida (G8): contrato próprio, separado do
    // temático do demonstrativo — somar os dois não duplica nada.
    const patrocinioContrapartida = PatrociniosService.leituraFinanceira(school, ctx.ano);
    const receitaAnualConhecida =
      demonstrativo.receitasAbertura.totalIgualitarioBruto +
      injecaoAbril +
      demonstrativo.patrocinioTematicoRealizado +
      patrocinioContrapartida.valorConhecido;
    const receitaMensalRateada = receitaAnualConhecida / 12;
    const fluxoLiquidoMensal = receitaMensalRateada - burnMensal;

    // Runway: quantos meses de burn o caixa cobre. Com fluxo estrutural
    // não-negativo não há prazo de zeragem nesse ritmo (null = sem prazo).
    let runwayMeses: number | null;
    if (caixa < 0) runwayMeses = 0;
    else if (fluxoLiquidoMensal >= 0 || burnMensal <= 0) runwayMeses = null;
    else runwayMeses = caixa / burnMensal;

    const idxMes = Math.max(0, ORDEM_MESES_TEMPORADA.indexOf(ctx.mes));
    // Parcelas do contrato com contrapartida ainda pendentes caem até
    // fevereiro (a de entrega, ao cumprir); a já creditada está no caixa.
    const receitaFuturaConhecida =
      (idxMes < ORDEM_MESES_TEMPORADA.indexOf('abril') ? injecaoAbril : 0) +
      patrocinioContrapartida.parcelasFuturas;
    const mesesAteFevereiro = ORDEM_MESES_TEMPORADA.length - 1 - idxMes;

    // Logística ainda por pagar: ensaio técnico (janeiro) e desfile
    // (fevereiro) são debitados ao sair desses meses no avanço mensal.
    const logistica = LogisticsService.calculateSchoolLogistics(school);
    const idxJaneiro = ORDEM_MESES_TEMPORADA.indexOf('janeiro');
    const logisticaRestante =
      (idxMes <= idxJaneiro ? logistica.ensaioTecnicoCosts.total : 0) +
      logistica.desfileOficialCosts.total;

    const restanteDesfile = demonstrativo.restanteObrigatorioDesfile;
    // burn × meses inclui o plano de desenvolvimento em cada mês até
    // fevereiro; o compromisso real do plano é só nos meses ainda
    // processáveis (março–janeiro não cobrados), então ajusta a diferença.
    const compromissosAteCarnaval =
      restanteDesfile +
      logisticaRestante +
      burnMensal * mesesAteFevereiro +
      patrocinioContrapartida.custoPendente -
      desenvolvimento.custoMensal * mesesAteFevereiro +
      desenvolvimento.compromissoRestante;
    const projecaoFevereiro = caixa + receitaFuturaConhecida - compromissosAteCarnaval;
    const projecaoFechamento = projecaoFevereiro - burnMensal;

    // Mês estimado de zeragem: distribui o restante do desfile linearmente
    // até fevereiro e debita a logística em janeiro/fevereiro.
    let mesZeragemLabel: string | undefined;
    if (caixa < 0) {
      mesZeragemLabel = NOME_MES[ctx.mes];
    } else if (projecaoFevereiro < 0 && mesesAteFevereiro > 0) {
      let saldo = caixa + receitaFuturaConhecida;
      const parcelaDesfile = restanteDesfile / mesesAteFevereiro;
      for (let i = idxMes + 1; i < ORDEM_MESES_TEMPORADA.length; i++) {
        saldo -= burnMensal + parcelaDesfile;
        if (i === idxJaneiro) saldo -= logistica.ensaioTecnicoCosts.total;
        if (i === ORDEM_MESES_TEMPORADA.length - 1) saldo -= logistica.desfileOficialCosts.total;
        if (saldo < 0) {
          mesZeragemLabel = NOME_MES[ORDEM_MESES_TEMPORADA[i]];
          break;
        }
      }
      if (!mesZeragemLabel) mesZeragemLabel = 'fevereiro';
    } else if (projecaoFevereiro < 0) {
      mesZeragemLabel = 'fevereiro';
    }

    const totalDividaEmprestimos = demonstrativo.totalDividaEmprestimos;

    // Faixa: regras nomeadas, da pior para a melhor.
    let faixa: FaixaSaudeFinanceira;
    if (caixa < 0 || projecaoFevereiro < 0 || (runwayMeses !== null && runwayMeses < 2)) {
      faixa = 'critica';
    } else if (
      projecaoFevereiro < burnMensal * 2 ||
      (runwayMeses !== null && runwayMeses < 6) ||
      (fluxoLiquidoMensal < 0 && runwayMeses !== null && runwayMeses < 12)
    ) {
      faixa = 'atencao';
    } else if (
      fluxoLiquidoMensal >= 0 &&
      totalDividaEmprestimos === 0 &&
      projecaoFevereiro >= Math.max(burnMensal * 6, receitaAnualConhecida * 0.15)
    ) {
      faixa = 'solida';
    } else {
      faixa = 'estavel';
    }

    const motivos: MotivoSaudeFinanceira[] = [];
    if (caixa < 0) {
      motivos.push({ tipo: 'critico', texto: `Caixa negativo em ${formatarReais(Math.abs(caixa))}.` });
    }
    if (runwayMeses === null) {
      motivos.push({
        tipo: 'positivo',
        texto: 'Fluxo estrutural não-negativo: a receita conhecida rateada cobre folha e custos fixos, sem prazo de zeragem nesse ritmo.'
      });
    } else if (caixa >= 0) {
      motivos.push({
        tipo: runwayMeses < 2 ? 'critico' : runwayMeses < 6 ? 'alerta' : 'positivo',
        texto: `Caixa cobre ${runwayMeses.toFixed(1).replace('.', ',')} meses de folha + custos fixos (${formatarReais(burnMensal)}/mês).`
      });
    }
    if (receitaMensalRateada > 0) {
      const pctFolha = Math.round((folhaMensal / receitaMensalRateada) * 100);
      motivos.push({
        tipo: pctFolha > 70 ? 'alerta' : 'positivo',
        texto: `Folha consome ${pctFolha}% da receita conhecida rateada (${formatarReais(folhaMensal)}/mês de ${formatarReais(receitaMensalRateada)}/mês).`
      });
    } else {
      motivos.push({
        tipo: 'alerta',
        texto: 'Sem receita igualitária de abertura nesta divisão: a sustentação depende de patrocínio e eventos.'
      });
    }
    if (projecaoFevereiro < 0) {
      motivos.push({
        tipo: 'critico',
        texto: `Projeção negativa em ${mesZeragemLabel || 'fevereiro'}: faltam ${formatarReais(Math.abs(projecaoFevereiro))} para cobrir desfile, logística e custos até o carnaval.`
      });
    } else {
      motivos.push({
        tipo: projecaoFevereiro < burnMensal * 2 ? 'alerta' : 'positivo',
        texto: `Projeção de caixa em fevereiro: ${formatarReais(projecaoFevereiro)} após o mínimo do desfile, a logística e os custos até lá.`
      });
    }
    if (restanteDesfile > 0) {
      motivos.push({
        tipo: 'alerta',
        texto: `Ainda faltam ${formatarReais(restanteDesfile)} do mínimo obrigatório do desfile por desembolsar.`
      });
    }
    if (patrocinioContrapartida.valorConhecido > 0) {
      motivos.push({
        tipo: patrocinioContrapartida.custoPendente > 0 ? 'alerta' : 'positivo',
        texto:
          `Patrocínio com contrapartida de ${formatarReais(patrocinioContrapartida.valorConhecido)} no ano` +
          (patrocinioContrapartida.parcelasFuturas > 0
            ? `, com ${formatarReais(patrocinioContrapartida.parcelasFuturas)} em parcelas ainda por cair`
            : ', já todo creditado') +
          (patrocinioContrapartida.custoPendente > 0
            ? ` e custo de entrega de ${formatarReais(patrocinioContrapartida.custoPendente)} já contado nos compromissos.`
            : ' e contrapartida já entregue.')
      });
    }
    if (desenvolvimento.custoMensal > 0) {
      motivos.push({
        tipo: 'alerta',
        texto: `Plano de desenvolvimento por quesito custa ${formatarReais(desenvolvimento.custoMensal)}/mês (${formatarReais(desenvolvimento.compromissoRestante)} até fevereiro), já contado na queima e nos compromissos.`
      });
    }
    if (totalDividaEmprestimos > 0) {
      motivos.push({
        tipo: 'alerta',
        texto: `Dívida de empréstimos da liga em ${formatarReais(totalDividaEmprestimos)} (parcelas descontadas dos repasses de abertura, fora desta projeção).`
      });
    }

    const fontes = [
      'Caixa, folha do staff, receitas de abertura, mínimo do desfile e empréstimos vêm do demonstrativo financeiro da escola.',
      custosFixosEstimados
        ? 'Custos fixos estimados pela tabela do tipo de barracão da divisão (a escola não tem gestão financeira própria registrada).'
        : 'Custos fixos dos institucionais e do barracão registrados na gestão financeira da escola.',
      'Receita rateada é leitura estrutural: as receitas de abertura já foram creditadas no caixa e a injeção de abril entra na projeção só antes de cair; eventos (feijoada etc.) e prêmios pós-carnaval não entram na projeção.',
      'Logística de ensaio técnico e desfile calculada pela distância da quadra ao local do desfile.',
      'Patrocínio com contrapartida (G8) entra pelo valor total do contrato na receita conhecida, pelas parcelas pendentes na projeção e pelo custo de entrega nos compromissos; é contrato separado do patrocínio temático, sem dupla contagem.',
      'Desenvolvimento por quesito (G10): o custo mensal do plano vigente entra na queima e o compromisso restante (meses de março a janeiro ainda não cobrados) nos compromissos; fevereiro não cobra plano.'
    ];

    return {
      faixa,
      faixaLabel: FAIXA_LABEL[faixa],
      caixa,
      folhaMensal,
      custosFixosMensais,
      custosFixosEstimados,
      burnMensal,
      custoDesenvolvimentoMensal: desenvolvimento.custoMensal,
      receitaAnualConhecida,
      patrocinioContrapartidaConhecido: patrocinioContrapartida.valorConhecido,
      patrocinioContrapartidaFuturo: patrocinioContrapartida.parcelasFuturas,
      custoContrapartidaPendente: patrocinioContrapartida.custoPendente,
      receitaMensalRateada,
      fluxoLiquidoMensal,
      runwayMeses,
      mesesAteFevereiro,
      receitaFuturaConhecida,
      restanteDesfile,
      logisticaRestante,
      compromissosAteCarnaval,
      projecaoFevereiro,
      projecaoFechamento,
      mesZeragemLabel,
      totalDividaEmprestimos,
      motivos,
      fontes
    };
  }

  /** true se a faixa nova é pior que a anterior (sólida < estável < atenção < crítica). */
  public static piorou(anterior: FaixaSaudeFinanceira, nova: FaixaSaudeFinanceira): boolean {
    return RANK_FAIXA[nova] > RANK_FAIXA[anterior];
  }

  /**
   * Registra a faixa atual na escola e devolve o alerta de piora, se houver.
   * Sem faixa anterior registrada (save antigo/primeira leitura) grava em
   * silêncio; no mesmo nível não repete o alerta.
   */
  public static registrarFaixa(
    school: School,
    resultado: SaudeFinanceiraResultado,
    ctx: { ano: number; mes: SeasonMonthId }
  ): { updatedSchool: School; alerta?: { de: FaixaSaudeFinanceira; para: FaixaSaudeFinanceira; texto: string } } {
    const anterior = school.saudeFinanceira?.ultimaFaixa;
    const updatedSchool: School = {
      ...school,
      saudeFinanceira: {
        ultimaFaixa: resultado.faixa,
        ultimaFaixaAno: ctx.ano,
        ultimaFaixaMes: ctx.mes
      }
    };
    if (!anterior || !this.piorou(anterior, resultado.faixa)) {
      return { updatedSchool };
    }
    const motivoPrincipal =
      resultado.motivos.find((m) => m.tipo === 'critico') ||
      resultado.motivos.find((m) => m.tipo === 'alerta');
    return {
      updatedSchool,
      alerta: {
        de: anterior,
        para: resultado.faixa,
        texto: `Saúde financeira da ${school.name} caiu de ${FAIXA_LABEL[anterior]} para ${resultado.faixaLabel}.${motivoPrincipal ? ` ${motivoPrincipal.texto}` : ''}`
      }
    };
  }
}
