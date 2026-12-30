/**
 * Motor de objetivos da temporada (ciclo G4: portado do Ciclo 6 da linha Rio preservada)
 *
 * Geração determinística (sem RNG) calibrada pela força da escola dentro do
 * seu grupo de concorrentes na divisão (base Rio-only). Progresso honesto durante a temporada
 * (posição é projeção pela força atual, nunca promessa de apuração) e
 * balanço determinístico no fechamento, com consequência leve de moral.
 */

import { QuesitoId, School, SchoolParadeScores } from '../types/carnaval';
import {
  BalancoObjetivos,
  ObjetivoAvaliado,
  ObjetivoProgresso,
  ObjetivoTemporada,
  ObjetivosTemporadaState
} from '../types/objetivos';

export const QUESITO_LABEL: Record<QuesitoId, string> = {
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

const QUESITOS: QuesitoId[] = [
  'bateria',
  'comissaoDeFrente',
  'evolucao',
  'harmonia',
  'enredo',
  'fantasias',
  'alegorias',
  'sambaEnredo',
  'mestreSalaPortaBandeira'
];

const DIVISAO_LABEL: Record<School['division'], string> = {
  especial: 'Grupo Especial',
  ouro: 'Série Ouro',
  prata: 'Série Prata',
  bronze: 'Série Bronze',
  avaliacao: 'Grupo de Avaliação'
};

const clamp = (valor: number, min: number, max: number) =>
  Math.max(min, Math.min(max, valor));

const ehNumeroFinito = (valor: unknown): valor is number =>
  typeof valor === 'number' && Number.isFinite(valor);

export class ObjetivosService {
  /** Força comparável da escola: média dos 9 atributos de quesito. */
  static forca(school: School): number {
    const soma = QUESITOS.reduce((acc, q) => acc + (school.attributes[q] || 0), 0);
    return soma / QUESITOS.length;
  }

  /** Grupo de concorrentes: escolas ativas da mesma divisão. */
  static grupoConcorrentes(school: School, todas: School[]): School[] {
    const grupo = todas.filter(
      (s) => !s.isInactive && !s.inactive && s.division === school.division
    );
    return grupo.some((s) => s.id === school.id) ? grupo : [school, ...grupo];
  }

  /** Colocação projetada pela força atual (1 = mais forte do grupo). */
  static colocacaoProjetada(school: School, todas: School[]): { posicao: number; total: number } {
    const grupo = this.grupoConcorrentes(school, todas);
    const minhaForca = this.forca(school);
    const posicao = 1 + grupo.filter((s) => s.id !== school.id && this.forca(s) > minhaForca).length;
    return { posicao, total: grupo.length };
  }

  /**
   * Gera os 4 objetivos da temporada. Determinístico: mesma escola, mesmo
   * grupo e mesmo ano geram sempre as mesmas metas.
   */
  static gerarObjetivos(school: School, todas: School[], ano: number): ObjetivoTemporada[] {
    const { posicao: projetada, total } = this.colocacaoProjetada(school, todas);
    // Meta de posição: um degrau acima da projeção (campeã para quem projeta
    // 1º/2º; fugir da lanterna para quem projeta último).
    const metaPosicao = clamp(projetada - 1, 1, Math.max(1, total));
    const contexto = `no ${DIVISAO_LABEL[school.division]}`;

    const metaCaixa = Math.max(25_000, Math.round((school.budget * 0.12) / 10_000) * 10_000);
    const moralAtual = Math.round(school.fanBaseMorale);
    const metaMoral = clamp(moralAtual + (moralAtual >= 90 ? -2 : 3), 70, 95);

    const quesitoFraco = [...QUESITOS].sort(
      (a, b) => (school.attributes[a] || 0) - (school.attributes[b] || 0)
    )[0];
    const valorQuesito = Math.round(school.attributes[quesitoFraco] || 0);
    const metaQuesito = clamp(valorQuesito + 3, valorQuesito, 98);

    return [
      {
        id: `obj_posicao_${ano}`,
        tipo: 'posicao',
        titulo: metaPosicao === 1 ? 'Brigar pelo título' : `Terminar entre os ${metaPosicao} primeiros`,
        descricao: `A diretoria espera a ${school.shortName} até a ${metaPosicao}ª colocação ${contexto} na apuração de ${ano}.`,
        meta: metaPosicao,
        unidade: 'posicao',
        valorInicial: projetada,
        totalConcorrentes: total
      },
      {
        id: `obj_caixa_${ano}`,
        tipo: 'caixa',
        titulo: 'Fechar a temporada com reserva',
        descricao: 'A tesouraria pede para encerrar a temporada com uma reserva mínima em caixa, sem depender de empréstimo de última hora.',
        meta: metaCaixa,
        unidade: 'reais',
        valorInicial: Math.round(school.budget)
      },
      {
        id: `obj_moral_${ano}`,
        tipo: 'moral',
        titulo: moralAtual >= 90 ? 'Manter a comunidade abraçada' : 'Levantar a moral da comunidade',
        descricao: 'A comunidade quer chegar ao desfile cantando junto: moral alta na quadra vira harmonia na avenida.',
        meta: metaMoral,
        unidade: 'pontos',
        valorInicial: moralAtual
      },
      {
        id: `obj_quesito_${ano}`,
        tipo: 'quesito',
        titulo: `Evoluir ${QUESITO_LABEL[quesitoFraco]}`,
        descricao: `A comissão de carnaval identificou ${QUESITO_LABEL[quesitoFraco]} como o quesito a desenvolver nesta temporada.`,
        meta: metaQuesito,
        unidade: 'pontos',
        quesito: quesitoFraco,
        valorInicial: valorQuesito
      }
    ];
  }

  /** Valida/normaliza o estado vindo do save; null se ausente ou corrompido. */
  static normalizeState(raw: unknown): ObjetivosTemporadaState | null {
    if (!raw || typeof raw !== 'object') return null;
    const state = raw as Partial<ObjetivosTemporadaState>;
    if (!ehNumeroFinito(state.ano) || !Array.isArray(state.objetivos)) return null;
    const objetivos = state.objetivos.filter(
      (o): o is ObjetivoTemporada =>
        !!o &&
        typeof o === 'object' &&
        typeof o.id === 'string' &&
        ['posicao', 'caixa', 'moral', 'quesito'].includes(o.tipo) &&
        typeof o.titulo === 'string' &&
        ehNumeroFinito(o.meta)
    );
    if (objetivos.length === 0) return null;

    const balancoValido = (b: unknown): b is BalancoObjetivos =>
      !!b &&
      typeof b === 'object' &&
      ehNumeroFinito((b as BalancoObjetivos).ano) &&
      Array.isArray((b as BalancoObjetivos).resultados);

    return {
      ano: state.ano,
      objetivos,
      balancoAnterior: balancoValido(state.balancoAnterior) ? state.balancoAnterior : null,
      historicoBalancos: Array.isArray(state.historicoBalancos)
        ? state.historicoBalancos.filter(balancoValido).slice(0, 5)
        : [],
      guiaPrimeiraTemporadaDispensado: state.guiaPrimeiraTemporadaDispensado === true,
      primeiraTemporadaAno: ehNumeroFinito(state.primeiraTemporadaAno)
        ? state.primeiraTemporadaAno
        : undefined
    };
  }

  /**
   * Garante objetivos do ano vigente na escola do jogador. Save antigo sem o
   * campo (ou de temporada anterior) gera na hora, preservando balanço,
   * histórico e dispensa do guia. Retorna a mesma referência se já estiver ok.
   */
  static ensureObjetivos(school: School, todas: School[], ano: number): School {
    const atual = this.normalizeState(school.objetivosTemporada);
    if (atual && atual.ano === ano && atual.objetivos.length >= 3) {
      // Já válido: devolve a mesma referência (leituras normalizam quando usam).
      return school;
    }
    return {
      ...school,
      objetivosTemporada: {
        ano,
        objetivos: this.gerarObjetivos(school, todas, ano),
        balancoAnterior: atual?.balancoAnterior ?? null,
        historicoBalancos: atual?.historicoBalancos ?? [],
        guiaPrimeiraTemporadaDispensado: atual?.guiaPrimeiraTemporadaDispensado ?? false,
        primeiraTemporadaAno: atual?.primeiraTemporadaAno ?? ano
      }
    };
  }

  static formatarValor(objetivo: ObjetivoTemporada, valor: number): string {
    if (objetivo.unidade === 'reais') return `R$ ${Math.round(valor).toLocaleString('pt-BR')}`;
    if (objetivo.unidade === 'posicao') return `${Math.round(valor)}º lugar`;
    return `${Math.round(valor)} pts`;
  }

  /** Progresso atual de cada objetivo (posição = projeção, sem promessa). */
  static progresso(
    school: School,
    todas: School[],
    state: ObjetivosTemporadaState
  ): ObjetivoProgresso[] {
    return state.objetivos.map((objetivo) => {
      let atual: number;
      let percentual: number;
      let estado: ObjetivoProgresso['estado'];
      let rotuloAtual: string;

      if (objetivo.tipo === 'posicao') {
        const { posicao, total } = this.colocacaoProjetada(school, todas);
        atual = posicao;
        percentual = clamp(Math.round((objetivo.meta / Math.max(1, posicao)) * 100), 0, 100);
        estado = posicao <= objetivo.meta ? 'no_ritmo' : posicao <= objetivo.meta + 2 ? 'em_andamento' : 'em_risco';
        rotuloAtual = `Projeção atual: ${posicao}º de ${total}`;
      } else {
        atual =
          objetivo.tipo === 'caixa'
            ? Math.round(school.budget)
            : objetivo.tipo === 'moral'
              ? Math.round(school.fanBaseMorale)
              : Math.round(school.attributes[objetivo.quesito || 'bateria'] || 0);
        percentual =
          objetivo.meta > 0 ? clamp(Math.round((atual / objetivo.meta) * 100), 0, 100) : 100;
        estado = atual >= objetivo.meta ? 'cumprido' : percentual >= 70 ? 'em_andamento' : 'em_risco';
        rotuloAtual = `Atual: ${this.formatarValor(objetivo, atual)}`;
      }

      return {
        objetivo,
        atual,
        percentual,
        estado,
        rotuloAtual,
        rotuloMeta:
          objetivo.tipo === 'posicao'
            ? `Meta: até ${objetivo.meta}º lugar na apuração`
            : `Meta: ${this.formatarValor(objetivo, objetivo.meta)}`
      };
    });
  }

  /**
   * Colocação final a partir das notas registradas. Só devolve posição se
   * TODAS as concorrentes tiverem nota — sem simular nota que não existe.
   */
  static colocacaoPorNotas(
    school: School,
    todas: School[],
    notas: SchoolParadeScores[]
  ): number | null {
    const grupo = this.grupoConcorrentes(school, todas);
    const notaPorEscola = new Map(notas.map((n) => [n.schoolId, n.finalScore]));
    if (!grupo.every((s) => notaPorEscola.has(s.id))) return null;
    const minhaNota = notaPorEscola.get(school.id)!;
    return 1 + grupo.filter((s) => s.id !== school.id && (notaPorEscola.get(s.id) ?? 0) > minhaNota).length;
  }

  /**
   * Balanço de fim de temporada: avalia cada objetivo com os valores de
   * fechamento da escola e a colocação final (null sem apuração registrada).
   * Consequência leve: moral da temporada seguinte entre -3 e +4.
   */
  static avaliarBalanco(
    school: School,
    state: ObjetivosTemporadaState,
    colocacaoFinal: number | null
  ): BalancoObjetivos {
    const resultados: ObjetivoAvaliado[] = state.objetivos.map((objetivo) => {
      let valorFinal: number | null;
      let cumprido: boolean | null;
      let detalhe: string;

      if (objetivo.tipo === 'posicao') {
        valorFinal = colocacaoFinal;
        cumprido = colocacaoFinal === null ? null : colocacaoFinal <= objetivo.meta;
        detalhe =
          colocacaoFinal === null
            ? 'Sem apuração registrada para todas as concorrentes; objetivo não avaliado.'
            : `Terminou em ${colocacaoFinal}º lugar (meta: até ${objetivo.meta}º).`;
      } else {
        valorFinal =
          objetivo.tipo === 'caixa'
            ? Math.round(school.budget)
            : objetivo.tipo === 'moral'
              ? Math.round(school.fanBaseMorale)
              : Math.round(school.attributes[objetivo.quesito || 'bateria'] || 0);
        cumprido = valorFinal >= objetivo.meta;
        detalhe = `Fechou com ${this.formatarValor(objetivo, valorFinal)} (meta: ${this.formatarValor(objetivo, objetivo.meta)}).`;
      }

      return {
        objetivoId: objetivo.id,
        tipo: objetivo.tipo,
        titulo: objetivo.titulo,
        meta: objetivo.meta,
        unidade: objetivo.unidade,
        quesito: objetivo.quesito,
        valorFinal,
        cumprido,
        detalhe
      };
    });

    const avaliaveis = resultados.filter((r) => r.cumprido !== null);
    const cumpridos = avaliaveis.filter((r) => r.cumprido).length;
    const total = avaliaveis.length;
    const moralDelta =
      total === 0 ? 0 : cumpridos === total ? 4 : cumpridos >= Math.ceil(total / 2) ? 2 : cumpridos === 0 ? -3 : -1;

    const texto =
      total === 0
        ? `A ${school.shortName} encerrou a temporada ${state.ano} sem apuração registrada para avaliar os objetivos.`
        : cumpridos === total
          ? `Temporada de metas batidas: a ${school.shortName} cumpriu ${cumpridos} de ${total} objetivos de ${state.ano} e a comunidade abraçou a diretoria.`
          : cumpridos === 0
            ? `A ${school.shortName} não cumpriu nenhum dos ${total} objetivos de ${state.ano}; a cobrança na quadra promete ser grande.`
            : `A ${school.shortName} cumpriu ${cumpridos} de ${total} objetivos da temporada ${state.ano}.`;

    return {
      ano: state.ano,
      escolaId: school.id,
      resultados,
      cumpridos,
      total,
      moralDelta,
      texto
    };
  }

  /**
   * Fecha a temporada da escola do jogador e já abre a seguinte: aplica o
   * balanço (moral leve), guarda no histórico e gera os objetivos do novo ano
   * a partir da escola já transicionada. `escolaFechamento` traz os valores
   * de fim de temporada; `escolaNovaTemporada` é a mesma escola pós-transição.
   */
  static fecharEAbrirTemporada(
    escolaFechamento: School,
    escolaNovaTemporada: School,
    todasNovaTemporada: School[],
    novoAno: number,
    colocacaoFinal: number | null
  ): { school: School; balanco: BalancoObjetivos | null } {
    const stateAnterior = this.normalizeState(escolaFechamento.objetivosTemporada);
    const balanco = stateAnterior
      ? this.avaliarBalanco(escolaFechamento, stateAnterior, colocacaoFinal)
      : null;

    const comMoral: School = balanco
      ? {
          ...escolaNovaTemporada,
          fanBaseMorale: clamp(
            Math.round(escolaNovaTemporada.fanBaseMorale + balanco.moralDelta),
            0,
            100
          )
        }
      : escolaNovaTemporada;

    const historico = balanco
      ? [balanco, ...(stateAnterior?.historicoBalancos ?? [])].slice(0, 5)
      : stateAnterior?.historicoBalancos ?? [];

    return {
      balanco,
      school: {
        ...comMoral,
        objetivosTemporada: {
          ano: novoAno,
          objetivos: this.gerarObjetivos(comMoral, todasNovaTemporada, novoAno),
          balancoAnterior: balanco,
          historicoBalancos: historico,
          guiaPrimeiraTemporadaDispensado:
            stateAnterior?.guiaPrimeiraTemporadaDispensado ?? false,
          primeiraTemporadaAno: stateAnterior?.primeiraTemporadaAno
        }
      }
    };
  }

  /**
   * Guia da primeira temporada: aparece só para quem está na primeira
   * temporada do save e ainda não dispensou. Veterano (já fechou temporada
   * jogável) não vê.
   */
  static deveMostrarGuia(params: {
    state: ObjetivosTemporadaState | null;
    anoAtual: number;
    jaFechouTemporadaJogavel: boolean;
    decisoesTomadas: number;
  }): boolean {
    const { state, anoAtual, jaFechouTemporadaJogavel, decisoesTomadas } = params;
    if (state?.guiaPrimeiraTemporadaDispensado) return false;
    if (jaFechouTemporadaJogavel) return false;
    if (state?.primeiraTemporadaAno && state.primeiraTemporadaAno < anoAtual) return false;
    // Save antigo já avançado (muitas decisões) não é primeira temporada.
    if (!state && decisoesTomadas > 0) return false;
    return true;
  }
}
