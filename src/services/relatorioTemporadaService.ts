/**
 * Motor do relatório de fim de temporada (comparação ano a ano)
 *
 * Determinístico e honesto: registra apenas o que o jogo já sabe no
 * fechamento (atributos, moral, caixa, balanço de objetivos) e a colocação
 * somente quando ela veio de uma apuração registrada completa. Nada de
 * simular nota ou posição que não existe.
 */

import { DivisionId, QuesitoId, School } from '../types/carnaval';
import { BalancoObjetivos } from '../types/objetivos';
import {
  ComparacaoRelatorioTemporada,
  RelatorioObjetivosResumo,
  RelatorioTemporadaSnapshot,
  RelatorioTemporadaState,
  VariacaoQuesito
} from '../types/relatorioTemporada';
import { QUESITO_LABEL } from './objetivosService';

export const RELATORIO_HISTORICO_MAX = 5;

export const QUESITOS_RELATORIO: QuesitoId[] = [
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

export const DIVISAO_LABEL_RELATORIO: Record<DivisionId, string> = {
  especial: 'Grupo Especial',
  ouro: 'Série Ouro',
  prata: 'Série Prata',
  bronze: 'Série Bronze',
  avaliacao: 'Grupo de Avaliação'
};

const DIVISOES: DivisionId[] = ['especial', 'ouro', 'prata', 'bronze', 'avaliacao'];

const clamp = (valor: number, min: number, max: number) =>
  Math.max(min, Math.min(max, valor));

const ehNumeroFinito = (valor: unknown): valor is number =>
  typeof valor === 'number' && Number.isFinite(valor);

const arredondar1 = (valor: number) => Math.round(valor * 10) / 10;

export class RelatorioTemporadaService {
  static mediaAtributos(atributos: Record<QuesitoId, number>): number {
    const soma = QUESITOS_RELATORIO.reduce((acc, q) => acc + (atributos[q] || 0), 0);
    return arredondar1(soma / QUESITOS_RELATORIO.length);
  }

  /** Retrato do fechamento a partir dos valores reais da escola. */
  static criarSnapshot(params: {
    school: School;
    ano: number;
    colocacaoFinal: number | null;
    totalConcorrentes?: number | null;
    balanco?: BalancoObjetivos | null;
  }): RelatorioTemporadaSnapshot {
    const { school, ano, colocacaoFinal, totalConcorrentes, balanco } = params;
    const atributos = Object.fromEntries(
      QUESITOS_RELATORIO.map((q) => [
        q,
        clamp(Math.round(school.attributes[q] || 0), 0, 100)
      ])
    ) as Record<QuesitoId, number>;

    const colocacaoValida =
      ehNumeroFinito(colocacaoFinal) && colocacaoFinal >= 1
        ? Math.round(colocacaoFinal)
        : null;

    const objetivos: RelatorioObjetivosResumo | null = balanco
      ? {
          cumpridos: balanco.cumpridos,
          total: balanco.total,
          moralDelta: balanco.moralDelta,
          texto: balanco.texto
        }
      : null;

    return {
      ano: Math.round(ano),
      escolaId: school.id,
      escolaNome: school.shortName,
      divisao: school.division,
      colocacaoFinal: colocacaoValida,
      totalConcorrentes:
        colocacaoValida !== null && ehNumeroFinito(totalConcorrentes) && totalConcorrentes >= 1
          ? Math.round(totalConcorrentes)
          : null,
      atributos,
      mediaQuesitos: this.mediaAtributos(atributos),
      moral: clamp(Math.round(school.fanBaseMorale || 0), 0, 100),
      caixa: Math.round(school.budget || 0),
      objetivos
    };
  }

  private static normalizarSnapshot(raw: unknown): RelatorioTemporadaSnapshot | null {
    if (!raw || typeof raw !== 'object') return null;
    const s = raw as Partial<RelatorioTemporadaSnapshot>;
    if (!ehNumeroFinito(s.ano) || typeof s.escolaId !== 'string' || !s.escolaId) return null;
    if (!DIVISOES.includes(s.divisao as DivisionId)) return null;
    if (!s.atributos || typeof s.atributos !== 'object') return null;
    if (!QUESITOS_RELATORIO.every((q) => ehNumeroFinito(s.atributos![q]))) return null;
    if (!ehNumeroFinito(s.moral) || !ehNumeroFinito(s.caixa)) return null;

    const atributos = Object.fromEntries(
      QUESITOS_RELATORIO.map((q) => [q, clamp(Math.round(s.atributos![q]), 0, 100)])
    ) as Record<QuesitoId, number>;

    const colocacaoFinal =
      ehNumeroFinito(s.colocacaoFinal) && s.colocacaoFinal >= 1
        ? Math.round(s.colocacaoFinal)
        : null;

    let objetivos: RelatorioObjetivosResumo | null = null;
    if (s.objetivos && typeof s.objetivos === 'object') {
      const o = s.objetivos as Partial<RelatorioObjetivosResumo>;
      if (
        ehNumeroFinito(o.cumpridos) &&
        ehNumeroFinito(o.total) &&
        ehNumeroFinito(o.moralDelta) &&
        typeof o.texto === 'string'
      ) {
        objetivos = {
          cumpridos: Math.round(o.cumpridos),
          total: Math.round(o.total),
          moralDelta: Math.round(o.moralDelta),
          texto: o.texto
        };
      }
    }

    return {
      ano: Math.round(s.ano),
      escolaId: s.escolaId,
      escolaNome: typeof s.escolaNome === 'string' && s.escolaNome ? s.escolaNome : undefined,
      divisao: s.divisao as DivisionId,
      colocacaoFinal,
      totalConcorrentes:
        colocacaoFinal !== null && ehNumeroFinito(s.totalConcorrentes) && s.totalConcorrentes >= 1
          ? Math.round(s.totalConcorrentes)
          : null,
      atributos,
      // Média recalculada dos atributos: estado adulterado não distorce a comparação.
      mediaQuesitos: this.mediaAtributos(atributos),
      moral: clamp(Math.round(s.moral), 0, 100),
      caixa: Math.round(s.caixa),
      objetivos
    };
  }

  /**
   * Valida/normaliza o estado vindo do save. Ausente ou corrompido vira
   * histórico vazio (o próximo fechamento começa a registrar); entradas
   * inválidas são descartadas, duplicadas do mesmo ano/escola são
   * deduplicadas e o histórico fica limitado às últimas temporadas.
   */
  static normalizeState(raw: unknown): RelatorioTemporadaState {
    if (!raw || typeof raw !== 'object') return { historico: [] };
    const historicoRaw = (raw as Partial<RelatorioTemporadaState>).historico;
    if (!Array.isArray(historicoRaw)) return { historico: [] };

    const vistos = new Set<string>();
    const historico: RelatorioTemporadaSnapshot[] = [];
    for (const item of historicoRaw) {
      const snapshot = this.normalizarSnapshot(item);
      if (!snapshot) continue;
      const chave = `${snapshot.escolaId}:${snapshot.ano}`;
      if (vistos.has(chave)) continue;
      vistos.add(chave);
      historico.push(snapshot);
    }
    historico.sort((a, b) => b.ano - a.ano);
    return { historico: historico.slice(0, RELATORIO_HISTORICO_MAX) };
  }

  /**
   * Acrescenta um snapshot ao histórico. Idempotente: fechar o mesmo ano da
   * mesma escola duas vezes não duplica nem sobrescreve o primeiro retrato.
   */
  static registrarSnapshot(
    rawState: unknown,
    snapshot: RelatorioTemporadaSnapshot
  ): { state: RelatorioTemporadaState; registrado: boolean } {
    const atual = this.normalizeState(rawState);
    const jaExiste = atual.historico.some(
      (s) => s.escolaId === snapshot.escolaId && s.ano === snapshot.ano
    );
    if (jaExiste) return { state: atual, registrado: false };

    const historico = [snapshot, ...atual.historico]
      .sort((a, b) => b.ano - a.ano)
      .slice(0, RELATORIO_HISTORICO_MAX);
    return { state: { historico }, registrado: true };
  }

  /**
   * Fecha a temporada no relatório: monta o retrato com os valores de
   * fechamento e o guarda na escola já transicionada para a nova temporada,
   * preservando o histórico que estava na escola de fechamento (e o da nova,
   * se a transição tiver carregado algum). Save antigo sem o campo começa a
   * registrar aqui.
   */
  static registrarFechamento(params: {
    escolaFechamento: School;
    escolaNovaTemporada: School;
    anoFechamento: number;
    colocacaoFinal: number | null;
    totalConcorrentes?: number | null;
    balanco?: BalancoObjetivos | null;
  }): {
    school: School;
    snapshot: RelatorioTemporadaSnapshot;
    registrado: boolean;
    comparacao: ComparacaoRelatorioTemporada | null;
  } {
    const snapshot = this.criarSnapshot({
      school: params.escolaFechamento,
      ano: params.anoFechamento,
      colocacaoFinal: params.colocacaoFinal,
      totalConcorrentes: params.totalConcorrentes,
      balanco: params.balanco
    });

    // Funde os históricos conhecidos (fechamento tem prioridade na dedupe).
    const historicoFechamento = this.normalizeState(
      params.escolaFechamento.relatorioTemporada
    ).historico;
    const historicoNova = this.normalizeState(
      params.escolaNovaTemporada.relatorioTemporada
    ).historico;
    const base: RelatorioTemporadaState = {
      historico: [...historicoFechamento, ...historicoNova]
    };

    const { state, registrado } = this.registrarSnapshot(base, snapshot);
    const school: School = {
      ...params.escolaNovaTemporada,
      relatorioTemporada: state
    };
    return {
      school,
      snapshot,
      registrado,
      comparacao: this.comparar(state, snapshot.escolaId)
    };
  }

  /**
   * Compara o fechamento mais recente com o anterior da mesma escola.
   * Com uma só temporada, devolve o retrato sem variações inventadas.
   */
  static comparar(
    rawState: unknown,
    escolaId?: string
  ): ComparacaoRelatorioTemporada | null {
    const { historico } = this.normalizeState(rawState);
    const daEscola = escolaId
      ? historico.filter((s) => s.escolaId === escolaId)
      : historico;
    if (daEscola.length === 0) return null;

    const atual = daEscola[0];
    const anterior = daEscola[1] ?? null;

    const variacoes: VariacaoQuesito[] = QUESITOS_RELATORIO.map((quesito) => {
      const valorAtual = atual.atributos[quesito];
      const valorAnterior = anterior ? anterior.atributos[quesito] : null;
      return {
        quesito,
        label: QUESITO_LABEL[quesito],
        atual: valorAtual,
        anterior: valorAnterior,
        delta: valorAnterior === null ? null : valorAtual - valorAnterior
      };
    });

    const comDelta = variacoes.filter(
      (v): v is VariacaoQuesito & { delta: number } => v.delta !== null
    );
    const maiorEvolucao =
      comDelta.length > 0
        ? comDelta.reduce((melhor, v) => (v.delta > melhor.delta ? v : melhor))
        : null;
    const maiorQueda =
      comDelta.length > 0
        ? comDelta.reduce((pior, v) => (v.delta < pior.delta ? v : pior))
        : null;

    const mediaDelta = anterior
      ? arredondar1(atual.mediaQuesitos - anterior.mediaQuesitos)
      : null;
    const moralDelta = anterior ? atual.moral - anterior.moral : null;
    const caixaDelta = anterior ? atual.caixa - anterior.caixa : null;

    return {
      atual,
      anterior,
      variacoes,
      maiorEvolucao: maiorEvolucao && maiorEvolucao.delta > 0 ? maiorEvolucao : null,
      maiorQueda: maiorQueda && maiorQueda.delta < 0 ? maiorQueda : null,
      mediaDelta,
      moralDelta,
      caixaDelta,
      veredito: this.gerarVeredito({
        atual,
        anterior,
        maiorEvolucao: maiorEvolucao && maiorEvolucao.delta > 0 ? maiorEvolucao : null,
        maiorQueda: maiorQueda && maiorQueda.delta < 0 ? maiorQueda : null,
        mediaDelta,
        moralDelta,
        caixaDelta
      })
    };
  }

  private static gerarVeredito(params: {
    atual: RelatorioTemporadaSnapshot;
    anterior: RelatorioTemporadaSnapshot | null;
    maiorEvolucao: VariacaoQuesito | null;
    maiorQueda: VariacaoQuesito | null;
    mediaDelta: number | null;
    moralDelta: number | null;
    caixaDelta: number | null;
  }): string {
    const { atual, anterior, maiorEvolucao, maiorQueda, mediaDelta, moralDelta, caixaDelta } =
      params;

    const colocacaoTexto =
      atual.colocacaoFinal !== null
        ? `fechou em ${atual.colocacaoFinal}º${atual.totalConcorrentes ? ` de ${atual.totalConcorrentes}` : ''} no ${DIVISAO_LABEL_RELATORIO[atual.divisao]}`
        : `fechou a temporada no ${DIVISAO_LABEL_RELATORIO[atual.divisao]} sem apuração registrada`;

    if (!anterior || mediaDelta === null) {
      return (
        `Primeiro retrato registrado: a ${atual.escolaNome || 'escola'} ${colocacaoTexto} em ${atual.ano}, ` +
        `com média de quesitos ${atual.mediaQuesitos.toLocaleString('pt-BR')}, moral ${atual.moral} ` +
        `e caixa de R$ ${atual.caixa.toLocaleString('pt-BR')}. ` +
        `A comparação ano a ano nasce no próximo fechamento de temporada.`
      );
    }

    const abertura =
      mediaDelta >= 1.5
        ? 'A diretoria saiu da reunião sorrindo'
        : mediaDelta > 0
          ? 'A comunidade sentiu a escola andar para a frente'
          : mediaDelta === 0
            ? 'A diretoria pregou o relatório na parede e cobrou o próximo passo'
            : mediaDelta >= -1.5
              ? 'A quadra cobrou, mas sem perder a fé'
              : 'A cobrança na quadra foi grande';

    const mediaTexto =
      mediaDelta === 0
        ? `a média dos quesitos ficou estável em ${atual.mediaQuesitos.toLocaleString('pt-BR')}`
        : `a média dos quesitos ${mediaDelta > 0 ? 'subiu' : 'caiu'} ${Math.abs(mediaDelta).toLocaleString('pt-BR')} ` +
          `(${anterior.mediaQuesitos.toLocaleString('pt-BR')} → ${atual.mediaQuesitos.toLocaleString('pt-BR')})`;

    const destaques: string[] = [];
    if (maiorEvolucao) {
      destaques.push(
        `${maiorEvolucao.label} foi a maior evolução (${maiorEvolucao.anterior} → ${maiorEvolucao.atual})`
      );
    }
    if (maiorQueda) {
      destaques.push(
        `${maiorQueda.label} pede atenção (${maiorQueda.anterior} → ${maiorQueda.atual})`
      );
    }
    if (!maiorEvolucao && !maiorQueda) {
      destaques.push('nenhum quesito mexeu em relação ao fechamento anterior');
    }

    const bastidores: string[] = [];
    if (moralDelta !== null && moralDelta !== 0) {
      bastidores.push(`moral ${moralDelta > 0 ? '+' : ''}${moralDelta}`);
    }
    if (caixaDelta !== null && caixaDelta !== 0) {
      bastidores.push(
        `caixa ${caixaDelta > 0 ? '+' : '−'}R$ ${Math.abs(caixaDelta).toLocaleString('pt-BR')}`
      );
    }
    if (atual.objetivos) {
      bastidores.push(
        `${atual.objetivos.cumpridos} de ${atual.objetivos.total} objetivos cumpridos`
      );
    }

    return (
      `${abertura}: a ${atual.escolaNome || 'escola'} ${colocacaoTexto} em ${atual.ano} e ${mediaTexto} ` +
      `em relação a ${anterior.ano}; ${destaques.join(', e ')}.` +
      (bastidores.length > 0 ? ` Nos bastidores: ${bastidores.join(' • ')}.` : '')
    );
  }

  /** "+3", "−2" ou "0" para exibição de variação. */
  static formatarDelta(delta: number | null): string {
    if (delta === null) return '—';
    if (delta > 0) return `+${delta.toLocaleString('pt-BR')}`;
    if (delta < 0) return `−${Math.abs(delta).toLocaleString('pt-BR')}`;
    return '0';
  }
}
