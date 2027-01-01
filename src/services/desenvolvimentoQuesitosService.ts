// src/services/desenvolvimentoQuesitosService.ts
// Desenvolvimento por quesito estilo F1 Manager (ciclo G10) — desenho
// inspirado no foco de desenvolvimento com capacidade limitada dos
// managers de F1 (referência de desenho, nenhum código copiado),
// adaptado aos 9 quesitos do carnaval do Rio.
//
// Como joga: a equipe tem CAPACIDADE_PONTOS de esforço por mês para
// distribuir entre os quesitos (máx. 2 por quesito). Concentrar (2+2),
// equilibrar (2+1+1) ou espalhar (1+1+1+1) é a decisão. Cada ponto
// custa R$/mês escalado por divisão — plano cheio a temporada inteira
// custa ~11% da receita conhecida mediana de cada divisão (medido no
// motor do G6/G7), ou seja: no acesso ele consome a folga projetada e
// pede patrocínio/eventos; não é grátis nem quebra quem não usa.
//
// Progresso: fração mensal com retorno decrescente perto do teto (99),
// acumulada em `progresso` até virar ponto inteiro no atributo que a
// apuração e os objetivos já leem — sem sistema paralelo. Quesito fora
// de foco não avança; com plano ativo, ficar 4+ meses sem foco enferruja
// quem está alto (>75): -0,12 de progresso/mês corroendo primeiro a
// fração acumulada (progresso negativo = enferrujando), e só vira -1
// ponto inteiro após ~1 ponto de erosão, com teto de 1/quesito/temporada.
// Rodar o foco a cada poucos meses evita a erosão por completo. Sem plano, nada cobra e nada enferruja
// (save antigo intacto). Sem caixa, o ritmo cai proporcionalmente ao
// que o caixa cobre (e pausa com caixa zerado) em vez de negativar.
//
// Cobrança/progresso acontecem ao sair de cada mês (março–janeiro;
// fevereiro é desfile e não processa), com trava de idempotência em
// `ultimoMesProcessado`: recarregar ou repetir avanço não cobra de novo.

import { DivisionId, QuesitoId, School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  AlocacaoDesenvolvimento,
  DesenvolvimentoQuesitosState,
  RegistroMesDesenvolvimento
} from '../types/desenvolvimento';

export const QUESITOS_DESENVOLVIMENTO: QuesitoId[] = [
  'bateria', 'comissaoDeFrente', 'evolucao', 'harmonia', 'enredo',
  'fantasias', 'alegorias', 'sambaEnredo', 'mestreSalaPortaBandeira'
];

export const NOME_QUESITO_DESENVOLVIMENTO: Record<QuesitoId, string> = {
  bateria: 'Bateria',
  comissaoDeFrente: 'Comissão de Frente',
  evolucao: 'Evolução',
  harmonia: 'Harmonia',
  enredo: 'Enredo',
  fantasias: 'Fantasias',
  alegorias: 'Alegorias e Adereços',
  sambaEnredo: 'Samba-Enredo',
  mestreSalaPortaBandeira: 'Mestre-Sala e Porta-Bandeira'
};

export const ORDEM_MESES_DESENVOLVIMENTO: SeasonMonthId[] = [
  'marco', 'abril', 'maio', 'junho', 'julho', 'agosto',
  'setembro', 'outubro', 'novembro', 'dezembro', 'janeiro', 'fevereiro'
];

export const NOME_MES_DESENVOLVIMENTO: Record<SeasonMonthId, string> = {
  marco: 'março', abril: 'abril', maio: 'maio', junho: 'junho',
  julho: 'julho', agosto: 'agosto', setembro: 'setembro', outubro: 'outubro',
  novembro: 'novembro', dezembro: 'dezembro', janeiro: 'janeiro', fevereiro: 'fevereiro'
};

/** Capacidade mensal da equipe (pontos de esforço) e teto por quesito. */
export const CAPACIDADE_PONTOS_DESENVOLVIMENTO = 4;
export const MAX_PONTOS_POR_QUESITO = 2;

/**
 * Custo por ponto/mês por divisão. Plano cheio (4 pontos × 11 meses):
 * Especial R$ 2,42M, Ouro R$ 264 mil, Prata R$ 66 mil, Bronze R$ 44 mil,
 * Avaliação R$ 22 mil — ~11% da receita conhecida mediana de cada
 * divisão e da ordem da folga de fevereiro do acesso (G7): decisão com
 * peso, sem transformar acesso em rico nem inviabilizar meio plano.
 */
export const CUSTO_PONTO_MES_DESENVOLVIMENTO: Record<DivisionId, number> = {
  especial: 55_000,
  ouro: 6_000,
  prata: 1_500,
  bronze: 1_000,
  avaliacao: 500
};

export const TETO_ATRIBUTO_DESENVOLVIMENTO = 99;
/** Quesito só enferruja acima deste nível (manutenção de elite). */
export const PISO_NEGLIGENCIA_DESENVOLVIMENTO = 75;
/** Meses sem foco tolerados antes de enferrujar (perde do 4º em diante). */
export const MESES_GRACA_NEGLIGENCIA = 3;
export const PERDA_PROGRESSO_NEGLIGENCIA_MES = 0.12;
/** Teto de pontos inteiros perdidos por negligência/quesito/temporada. */
export const TETO_PERDA_NEGLIGENCIA_TEMPORADA = 1;

const BASE_GANHO_PONTO_MES = 0.38;

const idxMes = (mes: SeasonMonthId) => ORDEM_MESES_DESENVOLVIMENTO.indexOf(mes);
const ordinal = (ano: number, mes: SeasonMonthId) => ano * 12 + idxMes(mes);
const numeroSeguro = (v: unknown, padrao = 0) =>
  typeof v === 'number' && Number.isFinite(v) ? v : padrao;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function estadoVazioDesenvolvimento(ano = 0): DesenvolvimentoQuesitosState {
  return {
    ano,
    alocacao: {},
    progresso: {},
    mesesSemFoco: {},
    ganhoTemporada: {},
    perdaTemporada: {},
    historico: []
  };
}

function normalizarMapaQuesitos(
  raw: unknown,
  transformar: (v: number) => number
): Partial<Record<QuesitoId, number>> {
  const mapa: Partial<Record<QuesitoId, number>> = {};
  if (!raw || typeof raw !== 'object') return mapa;
  for (const q of QUESITOS_DESENVOLVIMENTO) {
    const v = (raw as Record<string, unknown>)[q];
    if (typeof v === 'number' && Number.isFinite(v)) {
      const t = transformar(v);
      if (t !== 0) mapa[q] = t;
    }
  }
  return mapa;
}

/** Alocação válida: inteiros 0–2 por quesito, soma <= capacidade (corta o excesso na ordem dos quesitos). */
export function sanitizarAlocacao(raw: unknown): AlocacaoDesenvolvimento {
  const alocacao: AlocacaoDesenvolvimento = {};
  if (!raw || typeof raw !== 'object') return alocacao;
  let restante = CAPACIDADE_PONTOS_DESENVOLVIMENTO;
  for (const q of QUESITOS_DESENVOLVIMENTO) {
    const bruto = numeroSeguro((raw as Record<string, unknown>)[q]);
    const pontos = clamp(Math.floor(bruto), 0, Math.min(MAX_PONTOS_POR_QUESITO, restante));
    if (pontos > 0) {
      alocacao[q] = pontos;
      restante -= pontos;
    }
  }
  return alocacao;
}

export function totalPontosAlocacao(alocacao: AlocacaoDesenvolvimento): number {
  return QUESITOS_DESENVOLVIMENTO.reduce((acc, q) => acc + (alocacao[q] ?? 0), 0);
}

/** Normaliza estado vindo do save (antigo sem campo, ou corrompido). */
export function normalizarDesenvolvimento(raw: unknown): DesenvolvimentoQuesitosState {
  if (!raw || typeof raw !== 'object') return estadoVazioDesenvolvimento();
  const r = raw as Partial<DesenvolvimentoQuesitosState>;
  const historico: RegistroMesDesenvolvimento[] = [];
  if (Array.isArray(r.historico)) {
    for (const h of r.historico as RegistroMesDesenvolvimento[]) {
      if (
        h && Number.isFinite(h.ano) &&
        ORDEM_MESES_DESENVOLVIMENTO.includes(h.mes) &&
        Number.isFinite(h.custo)
      ) {
        historico.push({
          ano: h.ano,
          mes: h.mes,
          custo: Math.max(0, Math.round(h.custo)),
          ganhos: normalizarMapaQuesitos(h.ganhos, (v) => Math.max(0, Math.floor(v))),
          perdas: normalizarMapaQuesitos(h.perdas, (v) => Math.max(0, Math.floor(v))),
          ...(h.parcial ? { parcial: true } : {})
        });
      }
    }
  }
  const ultimo = r.ultimoMesProcessado;
  return {
    ano: Number.isFinite(r.ano) ? (r.ano as number) : 0,
    alocacao: sanitizarAlocacao(r.alocacao),
    progresso: normalizarMapaQuesitos(r.progresso, (v) => clamp(v, -0.999, 0.999)),
    mesesSemFoco: normalizarMapaQuesitos(r.mesesSemFoco, (v) =>
      clamp(Math.floor(v), 0, 24)
    ),
    ganhoTemporada: normalizarMapaQuesitos(r.ganhoTemporada, (v) =>
      Math.max(0, Math.floor(v))
    ),
    perdaTemporada: normalizarMapaQuesitos(r.perdaTemporada, (v) =>
      clamp(Math.floor(v), 0, TETO_PERDA_NEGLIGENCIA_TEMPORADA)
    ),
    ...(ultimo && Number.isFinite(ultimo.ano) &&
    ORDEM_MESES_DESENVOLVIMENTO.includes(ultimo.mes)
      ? { ultimoMesProcessado: { ano: ultimo.ano, mes: ultimo.mes } }
      : {}),
    historico: historico.slice(-12)
  };
}

export function estadoDesenvolvimento(school: School): DesenvolvimentoQuesitosState {
  return normalizarDesenvolvimento(school.desenvolvimentoQuesitos);
}

/** Estado da temporada do ano pedido: virou o ano, contadores resetam e o plano continua. */
function estadoDaTemporada(
  estado: DesenvolvimentoQuesitosState,
  ano: number
): DesenvolvimentoQuesitosState {
  if (estado.ano === ano) return estado;
  return {
    ...estado,
    ano,
    mesesSemFoco: {},
    ganhoTemporada: {},
    perdaTemporada: {},
    historico: estado.historico.filter((h) => h.ano === ano)
  };
}

export class DesenvolvimentoQuesitosService {
  public static custoMensal(divisao: DivisionId, alocacao: AlocacaoDesenvolvimento): number {
    const porPonto =
      CUSTO_PONTO_MES_DESENVOLVIMENTO[divisao] ??
      CUSTO_PONTO_MES_DESENVOLVIMENTO.avaliacao;
    return porPonto * totalPontosAlocacao(sanitizarAlocacao(alocacao));
  }

  /**
   * Fração de ponto ganha num mês: retorno decrescente perto do teto.
   * Ex.: 2 pontos em quesito 79 rende ~0,45/mês; em 95, ~0,12/mês.
   */
  public static ganhoMensalEsperado(atributoAtual: number, pontos: number): number {
    if (pontos <= 0 || atributoAtual >= TETO_ATRIBUTO_DESENVOLVIMENTO) return 0;
    const distancia = (TETO_ATRIBUTO_DESENVOLVIMENTO - atributoAtual) / 39;
    const fator = Math.max(0.04, Math.pow(clamp(distancia, 0, 1.4), 0.8));
    return pontos * BASE_GANHO_PONTO_MES * fator;
  }

  /** Meses ainda processáveis na temporada a partir do mês atual (inclui o atual, exclui fevereiro). */
  public static mesesRestantesProcessaveis(
    estado: DesenvolvimentoQuesitosState,
    ano: number,
    mes: SeasonMonthId
  ): SeasonMonthId[] {
    const meses: SeasonMonthId[] = [];
    for (let i = idxMes(mes); i < idxMes('fevereiro'); i++) {
      const m = ORDEM_MESES_DESENVOLVIMENTO[i];
      if (
        estado.ultimoMesProcessado &&
        ordinal(ano, m) <=
          ordinal(estado.ultimoMesProcessado.ano, estado.ultimoMesProcessado.mes)
      ) {
        continue;
      }
      meses.push(m);
    }
    return meses;
  }

  /**
   * Aplica um mês de desenvolvimento sobre atributos/estado (puro).
   * fatorCaixa 0–1 escala progresso e cobrança quando o caixa não cobre.
   */
  private static aplicarMes(
    attributes: School['attributes'],
    estado: DesenvolvimentoQuesitosState,
    fatorCaixa: number
  ): {
    attributes: School['attributes'];
    estado: DesenvolvimentoQuesitosState;
    ganhos: Partial<Record<QuesitoId, number>>;
    perdas: Partial<Record<QuesitoId, number>>;
  } {
    const attrs = { ...attributes };
    const progresso = { ...estado.progresso };
    const mesesSemFoco = { ...estado.mesesSemFoco };
    const ganhoTemporada = { ...estado.ganhoTemporada };
    const perdaTemporada = { ...estado.perdaTemporada };
    const ganhos: Partial<Record<QuesitoId, number>> = {};
    const perdas: Partial<Record<QuesitoId, number>> = {};
    const planoAtivo = totalPontosAlocacao(estado.alocacao) > 0;

    for (const q of QUESITOS_DESENVOLVIMENTO) {
      const atual = clamp(numeroSeguro(attrs[q], 75), 40, TETO_ATRIBUTO_DESENVOLVIMENTO);
      attrs[q] = atual;
      const pontos = estado.alocacao[q] ?? 0;
      if (pontos > 0) {
        mesesSemFoco[q] = 0;
        let fracao = (progresso[q] ?? 0) +
          this.ganhoMensalEsperado(atual, pontos) * fatorCaixa;
        let valor = atual;
        while (fracao >= 1 && valor < TETO_ATRIBUTO_DESENVOLVIMENTO) {
          valor += 1;
          fracao -= 1;
          ganhos[q] = (ganhos[q] ?? 0) + 1;
          ganhoTemporada[q] = (ganhoTemporada[q] ?? 0) + 1;
        }
        attrs[q] = valor;
        progresso[q] = valor >= TETO_ATRIBUTO_DESENVOLVIMENTO ? 0 : clamp(fracao, 0, 0.999);
      } else if (planoAtivo) {
        const semFoco = (mesesSemFoco[q] ?? 0) + 1;
        mesesSemFoco[q] = semFoco;
        if (
          semFoco > MESES_GRACA_NEGLIGENCIA &&
          atual > PISO_NEGLIGENCIA_DESENVOLVIMENTO &&
          (perdaTemporada[q] ?? 0) < TETO_PERDA_NEGLIGENCIA_TEMPORADA
        ) {
          // Erosão: corrói a fração (pode ficar negativa = enferrujando)
          // e só derruba o ponto inteiro ao acumular ~1 de erosão.
          let fracao = (progresso[q] ?? 0) - PERDA_PROGRESSO_NEGLIGENCIA_MES;
          if (fracao <= -1) {
            attrs[q] = atual - 1;
            fracao += 1;
            perdas[q] = (perdas[q] ?? 0) + 1;
            perdaTemporada[q] = (perdaTemporada[q] ?? 0) + 1;
          }
          progresso[q] = clamp(fracao, -0.999, 0.999);
        }
      } else {
        // Sem plano ninguém enferruja nem acumula negligência.
        mesesSemFoco[q] = 0;
      }
    }

    return {
      attributes: attrs,
      estado: { ...estado, progresso, mesesSemFoco, ganhoTemporada, perdaTemporada },
      ganhos,
      perdas
    };
  }

  /**
   * Preview honesto antes de confirmar: custo mensal/restante e, por
   * quesito, ganho esperado no próximo mês e projeção até fevereiro
   * simulando a mesma regra mês a mês (supondo caixa para pagar).
   */
  public static preview(
    school: School,
    alocacaoBruta: AlocacaoDesenvolvimento,
    ctx: { ano: number; mes: SeasonMonthId }
  ): {
    alocacao: AlocacaoDesenvolvimento;
    totalPontos: number;
    custoMensal: number;
    mesesRestantes: number;
    custoRestanteTemporada: number;
    porQuesito: {
      quesito: QuesitoId;
      nome: string;
      atual: number;
      pontos: number;
      progressoAtual: number;
      ganhoProximoMes: number;
      projetadoFevereiro: number;
      progressoProjetadoFevereiro: number;
      perdaProjetadaNegligencia: number;
      mesesSemFoco: number;
    }[];
    avisos: string[];
  } {
    const alocacao = sanitizarAlocacao(alocacaoBruta);
    const estadoBase = estadoDaTemporada(estadoDesenvolvimento(school), ctx.ano);
    const meses = this.mesesRestantesProcessaveis(estadoBase, ctx.ano, ctx.mes);
    const custoMensal = this.custoMensal(school.division, alocacao);
    const custoRestanteTemporada = custoMensal * meses.length;

    let attrs = { ...school.attributes };
    let estadoSim: DesenvolvimentoQuesitosState = { ...estadoBase, alocacao };
    const perdasProjetadas: Partial<Record<QuesitoId, number>> = {};
    for (const _mes of meses) {
      const passo = this.aplicarMes(attrs, estadoSim, 1);
      attrs = passo.attributes;
      estadoSim = passo.estado;
      for (const q of QUESITOS_DESENVOLVIMENTO) {
        if (passo.perdas[q]) perdasProjetadas[q] = (perdasProjetadas[q] ?? 0) + passo.perdas[q]!;
      }
    }

    const avisos: string[] = [];
    if (totalPontosAlocacao(alocacao) > 0 && meses.length === 0) {
      avisos.push('Fevereiro é mês de desfile: o plano só volta a render na próxima temporada.');
    }
    if (custoRestanteTemporada > Math.max(0, school.budget || 0) && custoMensal > 0) {
      avisos.push(
        'O custo restante da temporada passa do caixa atual: sem receita nova, o ritmo cai proporcionalmente ao caixa de cada mês (e pausa com caixa zerado).'
      );
    }
    const emRisco = QUESITOS_DESENVOLVIMENTO.filter(
      (q) =>
        (perdasProjetadas[q] ?? 0) > 0 ||
        ((alocacao[q] ?? 0) === 0 && (estadoSim.progresso[q] ?? 0) <= -0.5)
    ).map((q) => NOME_QUESITO_DESENVOLVIMENTO[q]);
    if (emRisco.length > 0) {
      avisos.push(
        `Negligência projetada até fevereiro: ${emRisco.join(', ')} enferruja(m) por ficar 4+ meses fora de foco acima de ${PISO_NEGLIGENCIA_DESENVOLVIMENTO} (erosão vira -1 ponto ao acumular ~1). Rodar o foco evita.`
      );
    }

    return {
      alocacao,
      totalPontos: totalPontosAlocacao(alocacao),
      custoMensal,
      mesesRestantes: meses.length,
      custoRestanteTemporada,
      porQuesito: QUESITOS_DESENVOLVIMENTO.map((q) => ({
        quesito: q,
        nome: NOME_QUESITO_DESENVOLVIMENTO[q],
        atual: clamp(numeroSeguro(school.attributes?.[q], 75), 40, TETO_ATRIBUTO_DESENVOLVIMENTO),
        pontos: alocacao[q] ?? 0,
        progressoAtual: estadoBase.progresso[q] ?? 0,
        ganhoProximoMes:
          meses.length > 0
            ? this.ganhoMensalEsperado(
                clamp(numeroSeguro(school.attributes?.[q], 75), 40, TETO_ATRIBUTO_DESENVOLVIMENTO),
                alocacao[q] ?? 0
              )
            : 0,
        projetadoFevereiro: attrs[q],
        progressoProjetadoFevereiro: estadoSim.progresso[q] ?? 0,
        perdaProjetadaNegligencia: perdasProjetadas[q] ?? 0,
        mesesSemFoco: estadoBase.mesesSemFoco[q] ?? 0
      })),
      avisos
    };
  }

  /** Confirma o plano (trocar é grátis; vale já para o mês corrente ao avançar). */
  public static definirAlocacao(
    school: School,
    alocacaoBruta: AlocacaoDesenvolvimento,
    ctx: { ano: number; mes: SeasonMonthId }
  ): School {
    const estado = estadoDaTemporada(estadoDesenvolvimento(school), ctx.ano);
    const alocacao = sanitizarAlocacao(alocacaoBruta);
    return {
      ...school,
      desenvolvimentoQuesitos: {
        ...estado,
        alocacao,
        // Plano zerado zera a contagem de negligência: ninguém é punido
        // por desligar o sistema.
        ...(totalPontosAlocacao(alocacao) === 0 ? { mesesSemFoco: {} } : {})
      }
    };
  }

  /**
   * Ao avançar de mesOrigem para mesDestino: processa cada mês que
   * terminou no caminho (origem .. destino-1), cobrando e progredindo
   * uma única vez por mês (trava em ultimoMesProcessado). Fevereiro
   * nunca processa. Devolve eventos notáveis (ponto ganho/perdido,
   * ritmo parcial) para notícia/toast.
   */
  public static processarAvanco(
    school: School,
    ano: number,
    mesOrigem: SeasonMonthId,
    mesDestino: SeasonMonthId
  ): {
    updatedSchool: School;
    eventos: string[];
    mesesProcessados: SeasonMonthId[];
    custoTotal: number;
  } {
    let estado = estadoDaTemporada(estadoDesenvolvimento(school), ano);
    let atual = school;
    const eventos: string[] = [];
    const mesesProcessados: SeasonMonthId[] = [];
    let custoTotal = 0;

    for (let i = idxMes(mesOrigem); i < idxMes(mesDestino); i++) {
      const mes = ORDEM_MESES_DESENVOLVIMENTO[i];
      if (mes === 'fevereiro') continue;
      if (
        estado.ultimoMesProcessado &&
        ordinal(ano, mes) <=
          ordinal(estado.ultimoMesProcessado.ano, estado.ultimoMesProcessado.mes)
      ) {
        continue; // já cobrado: idempotência
      }

      const custo = this.custoMensal(atual.division, estado.alocacao);
      const caixa = atual.budget || 0;
      const fatorCaixa = custo <= 0 ? 1 : caixa <= 0 ? 0 : clamp(caixa / custo, 0, 1);
      const cobrado = Math.round(custo * fatorCaixa);

      const passo = this.aplicarMes(atual.attributes, estado, fatorCaixa);
      estado = {
        ...passo.estado,
        ultimoMesProcessado: { ano, mes },
        historico:
          custo > 0 || Object.keys(passo.perdas).length > 0
            ? [
                ...passo.estado.historico,
                {
                  ano,
                  mes,
                  custo: cobrado,
                  ganhos: passo.ganhos,
                  perdas: passo.perdas,
                  ...(fatorCaixa < 1 ? { parcial: true } : {})
                }
              ].slice(-12)
            : passo.estado.historico
      };
      atual = {
        ...atual,
        budget: caixa - cobrado,
        attributes: passo.attributes,
        desenvolvimentoQuesitos: estado
      };
      mesesProcessados.push(mes);
      custoTotal += cobrado;

      const nomeMes = NOME_MES_DESENVOLVIMENTO[mes];
      for (const q of QUESITOS_DESENVOLVIMENTO) {
        if (passo.ganhos[q]) {
          eventos.push(
            `Desenvolvimento de ${nomeMes}: ${NOME_QUESITO_DESENVOLVIMENTO[q]} subiu para ${passo.attributes[q]} (+${passo.ganhos[q]}).`
          );
        }
        if (passo.perdas[q]) {
          eventos.push(
            `Negligência em ${nomeMes}: ${NOME_QUESITO_DESENVOLVIMENTO[q]} enferrujou e caiu para ${passo.attributes[q]} (-${passo.perdas[q]}) após meses fora de foco.`
          );
        }
      }
      if (custo > 0 && fatorCaixa < 1) {
        eventos.push(
          fatorCaixa === 0
            ? `Desenvolvimento pausado em ${nomeMes}: caixa zerado não cobre os R$ ${custo.toLocaleString('pt-BR')} do plano.`
            : `Desenvolvimento em ritmo parcial em ${nomeMes}: o caixa cobriu R$ ${cobrado.toLocaleString('pt-BR')} dos R$ ${custo.toLocaleString('pt-BR')} do plano.`
        );
      }
    }

    if (mesesProcessados.length === 0) {
      // Ainda assim grava a virada de temporada dos contadores, se houve.
      if (estado.ano !== estadoDesenvolvimento(school).ano) {
        return {
          updatedSchool: { ...school, desenvolvimentoQuesitos: estado },
          eventos,
          mesesProcessados,
          custoTotal
        };
      }
      return { updatedSchool: school, eventos, mesesProcessados, custoTotal };
    }
    return { updatedSchool: atual, eventos, mesesProcessados, custoTotal };
  }

  /**
   * Leitura para a saúde financeira (G6): custo mensal do plano vigente
   * e compromisso restante até fevereiro (meses ainda processáveis).
   */
  public static leituraFinanceira(
    school: School,
    ano: number,
    mes: SeasonMonthId
  ): { custoMensal: number; compromissoRestante: number; mesesRestantes: number } {
    const estado = estadoDaTemporada(estadoDesenvolvimento(school), ano);
    const custoMensal = this.custoMensal(school.division, estado.alocacao);
    const mesesRestantes = this.mesesRestantesProcessaveis(estado, ano, mes).length;
    return {
      custoMensal,
      compromissoRestante: custoMensal * mesesRestantes,
      mesesRestantes
    };
  }
}
