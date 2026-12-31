// src/services/patrociniosService.ts
// Patrocínios com contrapartida (ciclo G8) — desenho inspirado nos
// managers esportivos da pesquisa (patrocínio com obrigação e bônus,
// Openfoot/GPL só como referência de desenho; nenhum código copiado).
//
// O que já existia e continua intacto: patrocínio master/comunitário
// (caixa instantâneo 1x/temporada), temático pelo enredo (instantâneo,
// contado na saúde financeira via demonstrativo) e cotas de barracão
// (negociação com deliverables e efeitos imediatos). O que faltava — e
// entra aqui — é o contrato com duração: parcelas ao longo dos meses e
// uma contrapartida nomeada com custo real, vencimento e consequência
// de cumprir ou falhar. Um contrato ativo por temporada, valores
// escalados por divisão com teto duro para o acesso não ficar rico.

import { DivisionId, School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  ContratoPatrocinioContrapartida,
  OfertaPatrocinioContrapartida,
  ParcelaPatrocinio,
  PatrociniosContrapartidaState,
  TipoContrapartida
} from '../types/patrocinios';

export const ORDEM_MESES_PATROCINIO: SeasonMonthId[] = [
  'marco', 'abril', 'maio', 'junho', 'julho', 'agosto',
  'setembro', 'outubro', 'novembro', 'dezembro', 'janeiro', 'fevereiro'
];

export const NOME_MES_PATROCINIO: Record<SeasonMonthId, string> = {
  marco: 'março', abril: 'abril', maio: 'maio', junho: 'junho',
  julho: 'julho', agosto: 'agosto', setembro: 'setembro', outubro: 'outubro',
  novembro: 'novembro', dezembro: 'dezembro', janeiro: 'janeiro', fevereiro: 'fevereiro'
};

/** Base por divisão: abaixo do temático (1,2M/320k/95k/55k/35k), pois é receita extra. */
export const BASE_PATROCINIO_CONTRAPARTIDA: Record<DivisionId, number> = {
  especial: 1_100_000,
  ouro: 280_000,
  prata: 85_000,
  bronze: 48_000,
  avaliacao: 30_000
};

/** Teto duro por contrato: o acesso ganha fôlego, não fica rico. */
export const TETO_PATROCINIO_CONTRAPARTIDA: Record<DivisionId, number> = {
  especial: 1_500_000,
  ouro: 380_000,
  prata: 115_000,
  bronze: 65_000,
  avaliacao: 42_000
};

interface TemplatePatrocinador {
  id: string;
  patrocinador: string;
  setor: string;
  tipo: TipoContrapartida;
  multiplicador: number;
  duracaoMeses: number;
  custoPercentual: number;
  moralCumprir: number;
  titulo: string;
  descricao: string;
}

// Marcas fictícias, uma por tipo de contrapartida em cada faixa de valor.
const TEMPLATES: TemplatePatrocinador[] = [
  {
    id: 'bebidas-brisa', patrocinador: 'Bebidas Brisa do Mar', setor: 'Bebidas',
    tipo: 'marca_quadra', multiplicador: 1.2, duracaoMeses: 5, custoPercentual: 0.08,
    moralCumprir: -1, titulo: 'Presença da marca na quadra',
    descricao: 'Painéis, backdrop do palco e logo nos copos dos ensaios até o vencimento. A comunidade tolera, mas não ama ver a quadra virar outdoor.'
  },
  {
    id: 'banco-arco', patrocinador: 'Banco Arco Popular', setor: 'Serviços financeiros',
    tipo: 'acao_comunidade', multiplicador: 1.0, duracaoMeses: 4, custoPercentual: 0.12,
    moralCumprir: 3, titulo: 'Ação social no bairro',
    descricao: 'Mutirão de documentação, oficina de percussão para a garotada e feira de serviços na quadra, com a marca como apoiadora. Custa equipe e estrutura — e a comunidade abraça.'
  },
  {
    id: 'telecom-onda', patrocinador: 'Onda Telecom', setor: 'Telecomunicações',
    tipo: 'ativacao_ensaio', multiplicador: 0.85, duracaoMeses: 3, custoPercentual: 0.06,
    moralCumprir: 1, titulo: 'Ativação nos ensaios',
    descricao: 'Espaço da marca e ações rápidas nos intervalos de quatro ensaios de quadra. Ocupa a equipe de produção nas noites mais cheias.'
  },
  {
    id: 'varejo-central', patrocinador: 'Varejo Central do Bairro', setor: 'Varejo',
    tipo: 'marca_quadra', multiplicador: 0.9, duracaoMeses: 4, custoPercentual: 0.07,
    moralCumprir: -1, titulo: 'Vitrine da marca no ensaio',
    descricao: 'Estande e faixas na entrada da quadra durante a temporada de ensaios. Visibilidade boa para a loja, ruído visual para quem é da casa.'
  },
  {
    id: 'saude-vida', patrocinador: 'Clínicas Vida Plena', setor: 'Saúde',
    tipo: 'acao_comunidade', multiplicador: 1.15, duracaoMeses: 5, custoPercentual: 0.13,
    moralCumprir: 3, titulo: 'Saúde na quadra',
    descricao: 'Três sábados de aferição, vacinação e orientação na quadra, organizados pela escola. Dá trabalho de verdade — e volta em carinho da comunidade.'
  },
  {
    id: 'energia-sol', patrocinador: 'Energia Sol Nascente', setor: 'Energia',
    tipo: 'ativacao_ensaio', multiplicador: 1.05, duracaoMeses: 4, custoPercentual: 0.09,
    moralCumprir: 1, titulo: 'Noites de ensaio patrocinadas',
    descricao: 'A marca assina quatro noites de ensaio com iluminação especial e sorteios no intervalo. A produção precisa encaixar tudo sem atrasar a bateria.'
  }
];

function hashTexto(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const idxMes = (mes: SeasonMonthId) => ORDEM_MESES_PATROCINIO.indexOf(mes);
const mesNoIndice = (i: number): SeasonMonthId =>
  ORDEM_MESES_PATROCINIO[Math.max(0, Math.min(ORDEM_MESES_PATROCINIO.length - 1, i))];

function arredondar(valor: number, divisao: DivisionId): number {
  const passo = divisao === 'especial' ? 10000 : divisao === 'ouro' ? 5000 : 1000;
  return Math.round(valor / passo) * passo;
}

export function estadoVazioPatrocinios(): PatrociniosContrapartidaState {
  return { contratos: [], recusadas: [], reputacao: 50 };
}

const TIPOS_VALIDOS: TipoContrapartida[] = ['marca_quadra', 'acao_comunidade', 'ativacao_ensaio'];

/** Normaliza estado vindo do save (antigo sem campo, ou corrompido). */
export function normalizarPatrocinios(raw: unknown): PatrociniosContrapartidaState {
  if (!raw || typeof raw !== 'object') return estadoVazioPatrocinios();
  const r = raw as Partial<PatrociniosContrapartidaState>;
  const contratos: ContratoPatrocinioContrapartida[] = [];
  if (Array.isArray(r.contratos)) {
    for (const c of r.contratos as ContratoPatrocinioContrapartida[]) {
      if (
        c && typeof c.id === 'string' && typeof c.patrocinador === 'string' &&
        Number.isFinite(c.ano) && Number.isFinite(c.valorTotal) && c.valorTotal > 0 &&
        ORDEM_MESES_PATROCINIO.includes(c.mesAssinatura) &&
        ORDEM_MESES_PATROCINIO.includes(c.mesVencimento) &&
        c.contrapartida && TIPOS_VALIDOS.includes(c.contrapartida.tipo) &&
        Number.isFinite(c.contrapartida.custo) && Array.isArray(c.parcelas) &&
        c.parcelas.every((p) => p && Number.isFinite(p.valor) && ORDEM_MESES_PATROCINIO.includes(p.mes)) &&
        ['ativo', 'cumprido', 'falhou'].includes(c.status)
      ) {
        contratos.push(c);
      }
    }
  }
  const recusadas = Array.isArray(r.recusadas)
    ? r.recusadas.filter(
        (x) => x && Number.isFinite(x.ano) && typeof x.ofertaId === 'string'
      )
    : [];
  const reputacao = Number.isFinite(r.reputacao)
    ? Math.max(0, Math.min(100, Math.round(r.reputacao as number)))
    : 50;
  return { contratos: contratos.slice(-6), recusadas: recusadas.slice(-24), reputacao };
}

export function estadoPatrocinios(school: School): PatrociniosContrapartidaState {
  return normalizarPatrocinios(school.patrociniosContrapartida);
}

function fatorPrestigio(school: School): number {
  const attrs = school.attributes ? Object.values(school.attributes) : [];
  const media = attrs.length ? attrs.reduce((a, b) => a + b, 0) / attrs.length : 75;
  const moral = school.fanBaseMorale ?? 75;
  // 0,85–1,15: escola forte e com moral alta atrai proposta melhor, sem explodir.
  return Math.max(0.85, Math.min(1.15, 0.85 + ((media - 65) / 35) * 0.2 + ((moral - 50) / 50) * 0.1));
}

function montarParcelas(
  valorTotal: number,
  mesAssinatura: SeasonMonthId,
  duracaoMeses: number
): { parcelas: ParcelaPatrocinio[]; mesVencimento: SeasonMonthId } {
  const inicio = idxMes(mesAssinatura);
  const vencimentoIdx = Math.min(ORDEM_MESES_PATROCINIO.length - 1, inicio + duracaoMeses);
  const meioIdx = Math.min(vencimentoIdx, inicio + Math.max(1, Math.ceil(duracaoMeses / 2)));
  const assinatura = Math.round(valorTotal * 0.4);
  const entrega = Math.round(valorTotal * 0.2);
  const meio = valorTotal - assinatura - entrega;
  return {
    mesVencimento: mesNoIndice(vencimentoIdx),
    parcelas: [
      { rotulo: 'Assinatura (40%)', mes: mesAssinatura, valor: assinatura, status: 'pendente' },
      { rotulo: 'Meio do contrato (40%)', mes: mesNoIndice(meioIdx), valor: meio, status: 'pendente' },
      { rotulo: 'Entrega da contrapartida (20%)', mes: mesNoIndice(vencimentoIdx), valor: entrega, status: 'pendente' }
    ]
  };
}

export class PatrociniosService {
  /**
   * 3 ofertas determinísticas da temporada (uma de cada tipo de
   * contrapartida), já sem as recusadas e vazias se já há contrato do ano.
   * Fevereiro não recebe oferta nova: é mês de desfile.
   */
  public static gerarOfertas(
    school: School,
    ano: number,
    mes: SeasonMonthId
  ): OfertaPatrocinioContrapartida[] {
    if (mes === 'fevereiro') return [];
    const estado = estadoPatrocinios(school);
    if (estado.contratos.some((c) => c.ano === ano)) return [];
    const recusadas = new Set(
      estado.recusadas.filter((r) => r.ano === ano).map((r) => r.ofertaId)
    );
    const base = BASE_PATROCINIO_CONTRAPARTIDA[school.division] ?? BASE_PATROCINIO_CONTRAPARTIDA.avaliacao;
    const teto = TETO_PATROCINIO_CONTRAPARTIDA[school.division] ?? TETO_PATROCINIO_CONTRAPARTIDA.avaliacao;
    const prestigio = fatorPrestigio(school);
    const fatorReputacao = 0.9 + (estado.reputacao / 100) * 0.2; // 0,90–1,10

    const ofertas: OfertaPatrocinioContrapartida[] = [];
    for (const tipo of TIPOS_VALIDOS) {
      const candidatos = TEMPLATES.filter((t) => t.tipo === tipo);
      const escolhido =
        candidatos[hashTexto(`${school.id}:${ano}:${tipo}`) % candidatos.length];
      const id = `${escolhido.id}_${ano}`;
      if (recusadas.has(id)) continue;
      const bruto = base * escolhido.multiplicador * prestigio * fatorReputacao;
      const valorTotal = Math.min(teto, Math.max(1000, arredondar(bruto, school.division)));
      const { parcelas, mesVencimento } = montarParcelas(valorTotal, mes, escolhido.duracaoMeses);
      ofertas.push({
        id,
        patrocinador: escolhido.patrocinador,
        setor: escolhido.setor,
        ano,
        valorTotal,
        duracaoMeses: escolhido.duracaoMeses,
        parcelas,
        mesVencimento,
        contrapartida: {
          tipo: escolhido.tipo,
          titulo: escolhido.titulo,
          descricao: escolhido.descricao,
          custo: arredondar(valorTotal * escolhido.custoPercentual, school.division),
          moralCumprir: escolhido.moralCumprir,
          moralFalhar: -4,
          reputacaoCumprir: 6,
          reputacaoFalhar: -12,
          multaPercentual: 10
        }
      });
    }
    return ofertas;
  }

  /** Aceita: credita a parcela de assinatura e grava o contrato ativo. */
  public static aceitar(
    school: School,
    oferta: OfertaPatrocinioContrapartida,
    mes: SeasonMonthId
  ): { updatedSchool: School; contrato: ContratoPatrocinioContrapartida } | null {
    const estado = estadoPatrocinios(school);
    if (estado.contratos.some((c) => c.ano === oferta.ano)) return null;
    // Recalcula o cronograma a partir do mês real da assinatura.
    const { parcelas, mesVencimento } = montarParcelas(oferta.valorTotal, mes, oferta.duracaoMeses);
    parcelas[0].status = 'paga';
    const contrato: ContratoPatrocinioContrapartida = {
      id: `contrato_${oferta.id}`,
      ofertaId: oferta.id,
      patrocinador: oferta.patrocinador,
      setor: oferta.setor,
      ano: oferta.ano,
      mesAssinatura: mes,
      mesVencimento,
      duracaoMeses: oferta.duracaoMeses,
      valorTotal: oferta.valorTotal,
      parcelas,
      contrapartida: oferta.contrapartida,
      status: 'ativo'
    };
    return {
      contrato,
      updatedSchool: {
        ...school,
        budget: school.budget + parcelas[0].valor,
        patrociniosContrapartida: {
          ...estado,
          contratos: [...estado.contratos, contrato].slice(-6)
        }
      }
    };
  }

  /** Recusa uma oferta da temporada (sem penalidade; ela não volta no ano). */
  public static recusar(school: School, oferta: OfertaPatrocinioContrapartida): School {
    const estado = estadoPatrocinios(school);
    if (estado.recusadas.some((r) => r.ano === oferta.ano && r.ofertaId === oferta.id)) {
      return school;
    }
    return {
      ...school,
      patrociniosContrapartida: {
        ...estado,
        recusadas: [...estado.recusadas, { ano: oferta.ano, ofertaId: oferta.id }].slice(-24)
      }
    };
  }

  public static contratoAtivo(
    school: School,
    ano: number
  ): ContratoPatrocinioContrapartida | undefined {
    return estadoPatrocinios(school).contratos.find(
      (c) => c.ano === ano && c.status === 'ativo'
    );
  }

  public static contratoDoAno(
    school: School,
    ano: number
  ): ContratoPatrocinioContrapartida | undefined {
    return estadoPatrocinios(school).contratos.find((c) => c.ano === ano);
  }

  /**
   * Cumpre a contrapartida: paga o custo, recebe a parcela de entrega
   * (e a do meio, se ainda pendente), moral conforme o tipo e reputação +6.
   */
  public static cumprir(
    school: School,
    ano: number,
    mes: SeasonMonthId
  ): { updatedSchool: School; recebido: number; custo: number } | null {
    const estado = estadoPatrocinios(school);
    const contrato = estado.contratos.find((c) => c.ano === ano && c.status === 'ativo');
    if (!contrato) return null;
    let recebido = 0;
    const parcelas = contrato.parcelas.map((p) => {
      if (p.status === 'pendente') {
        recebido += p.valor;
        return { ...p, status: 'paga' as const };
      }
      return p;
    });
    const custo = contrato.contrapartida.custo;
    const atualizado: ContratoPatrocinioContrapartida = {
      ...contrato, parcelas, status: 'cumprido', mesResolucao: mes
    };
    return {
      recebido,
      custo,
      updatedSchool: {
        ...school,
        budget: school.budget + recebido - custo,
        fanBaseMorale: Math.max(
          0, Math.min(100, school.fanBaseMorale + contrato.contrapartida.moralCumprir)
        ),
        patrociniosContrapartida: {
          ...estado,
          reputacao: Math.min(100, estado.reputacao + contrato.contrapartida.reputacaoCumprir),
          contratos: estado.contratos.map((c) => (c.id === contrato.id ? atualizado : c))
        }
      }
    };
  }

  private static aplicarFalha(
    school: School,
    estado: PatrociniosContrapartidaState,
    contrato: ContratoPatrocinioContrapartida,
    mes: SeasonMonthId
  ): { updatedSchool: School; multa: number; perdido: number } {
    const multa = Math.round((contrato.valorTotal * contrato.contrapartida.multaPercentual) / 100);
    let perdido = 0;
    const parcelas = contrato.parcelas.map((p) => {
      if (p.status === 'pendente') {
        perdido += p.valor;
        return { ...p, status: 'perdida' as const };
      }
      return p;
    });
    const atualizado: ContratoPatrocinioContrapartida = {
      ...contrato, parcelas, status: 'falhou', mesResolucao: mes
    };
    return {
      multa,
      perdido,
      updatedSchool: {
        ...school,
        budget: school.budget - multa,
        fanBaseMorale: Math.max(
          0, Math.min(100, school.fanBaseMorale + contrato.contrapartida.moralFalhar)
        ),
        patrociniosContrapartida: {
          ...estado,
          reputacao: Math.max(0, estado.reputacao + contrato.contrapartida.reputacaoFalhar),
          contratos: estado.contratos.map((c) => (c.id === contrato.id ? atualizado : c))
        }
      }
    };
  }

  /** Desiste da contrapartida assumindo a falha (multa, moral e reputação). */
  public static falhar(
    school: School,
    ano: number,
    mes: SeasonMonthId
  ): { updatedSchool: School; multa: number; perdido: number } | null {
    const estado = estadoPatrocinios(school);
    const contrato = estado.contratos.find((c) => c.ano === ano && c.status === 'ativo');
    if (!contrato) return null;
    return this.aplicarFalha(school, estado, contrato, mes);
  }

  /**
   * Ao avançar o mês: paga a parcela do meio quando ela vence e, se o
   * destino passou do vencimento sem entrega, aplica a falha automática.
   * Devolve eventos em pt-BR para notícia/toast (vazio se nada aconteceu).
   */
  public static processarAvancoMes(
    school: School,
    ano: number,
    mesDestino: SeasonMonthId
  ): { updatedSchool: School; eventos: string[] } {
    const estado = estadoPatrocinios(school);
    const contrato = estado.contratos.find((c) => c.ano === ano && c.status === 'ativo');
    if (!contrato) return { updatedSchool: school, eventos: [] };
    const destinoIdx = idxMes(mesDestino);
    const eventos: string[] = [];
    let atual = school;
    let contratoAtual = contrato;

    // Parcela do meio vencida (a de entrega só cai cumprindo).
    const meio = contratoAtual.parcelas[1];
    if (meio && meio.status === 'pendente' && idxMes(meio.mes) <= destinoIdx) {
      const parcelas = contratoAtual.parcelas.map((p, i) =>
        i === 1 ? { ...p, status: 'paga' as const } : p
      );
      contratoAtual = { ...contratoAtual, parcelas };
      atual = {
        ...atual,
        budget: atual.budget + meio.valor,
        patrociniosContrapartida: {
          ...estado,
          contratos: estado.contratos.map((c) => (c.id === contratoAtual.id ? contratoAtual : c))
        }
      };
      eventos.push(
        `${contratoAtual.patrocinador} pagou a parcela do meio do contrato: R$ ${meio.valor.toLocaleString('pt-BR')} no caixa. A contrapartida "${contratoAtual.contrapartida.titulo}" vence em ${NOME_MES_PATROCINIO[contratoAtual.mesVencimento]}.`
      );
    }

    if (destinoIdx > idxMes(contratoAtual.mesVencimento)) {
      const estadoAtual = estadoPatrocinios(atual);
      const falha = this.aplicarFalha(atual, estadoAtual, contratoAtual, mesDestino);
      atual = falha.updatedSchool;
      eventos.push(
        `A contrapartida "${contratoAtual.contrapartida.titulo}" do patrocínio ${contratoAtual.patrocinador} venceu sem entrega: multa de R$ ${falha.multa.toLocaleString('pt-BR')}, R$ ${falha.perdido.toLocaleString('pt-BR')} em parcelas perdidas, moral ${contratoAtual.contrapartida.moralFalhar} e reputação com patrocinadores ${contratoAtual.contrapartida.reputacaoFalhar}.`
      );
    }
    return { updatedSchool: atual, eventos };
  }

  /**
   * Leitura para a saúde financeira (G6): valor conhecido do contrato do
   * ano (estrutural), parcelas ainda por cair até fevereiro e custo da
   * contrapartida ainda pendente. Não inclui o temático — sem dupla contagem.
   */
  public static leituraFinanceira(
    school: School,
    ano: number
  ): { valorConhecido: number; parcelasFuturas: number; custoPendente: number } {
    const contrato = this.contratoDoAno(school, ano);
    if (!contrato || contrato.status === 'falhou') {
      return { valorConhecido: 0, parcelasFuturas: 0, custoPendente: 0 };
    }
    const parcelasFuturas = contrato.parcelas
      .filter((p) => p.status === 'pendente')
      .reduce((acc, p) => acc + p.valor, 0);
    return {
      valorConhecido: contrato.valorTotal,
      parcelasFuturas,
      custoPendente: contrato.status === 'ativo' ? contrato.contrapartida.custo : 0
    };
  }
}
