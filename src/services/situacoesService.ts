/**
 * Motor de Situações Dinâmicas (Ciclos G2+G3 na base GitHub/Gemini)
 *
 * Responsabilidades:
 * - sortear uma situação elegível para a escola do jogador num dado mês
 *   (condição declarativa + cooldown + peso), com RNG injetável;
 * - aplicar a escolha do jogador ao estado real da escola, com escala de
 *   valores por divisão e limites seguros (sem NaN, sem moral absurda);
 * - manter histórico/cooldown/pendente dentro da própria escola, para
 *   persistir no save existente sem quebrar saves antigos;
 * - cadeias com memória (G3): escolhas agendam continuações que vencem
 *   meses depois com prioridade sobre o sorteio, e flags de longo prazo
 *   lembram decisões entre meses e temporadas (portado adaptando da
 *   linha Rio).
 *
 * O catálogo é declarativo (src/data/situacoesCatalogo.ts): situações novas
 * entram lá, sem tocar neste motor.
 */

import { DivisionId, QuesitoId, School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import {
  Situacao,
  SituacaoAgendada,
  SituacaoContexto,
  SituacaoEfeitos,
  SituacaoEscolha,
  SituacaoRegistro,
  SituacoesState
} from '../types/situacoes';
import { SITUACOES_CATALOGO } from '../data/situacoesCatalogo';
import { SEASON_PERIODS, SeasonCycleService } from './seasonCycleService';

/** Chance de uma situação surgir ao avançar um mês (antes do sorteio ponderado). */
export const SITUACAO_CHANCE_POR_MES = 0.6;

/** Escala dos valores em R$ do catálogo (pensados para o Grupo Especial). */
const ESCALA_ORCAMENTO_POR_DIVISAO: Record<DivisionId, number> = {
  especial: 1,
  ouro: 0.6,
  prata: 0.35,
  bronze: 0.25,
  avaliacao: 0.18
};

export type Rng = () => number;

const clamp = (valor: number, min: number, max: number): number => {
  if (!Number.isFinite(valor)) return min;
  return Math.min(max, Math.max(min, valor));
};

const numeroSeguro = (valor: unknown, padrao = 0): number =>
  typeof valor === 'number' && Number.isFinite(valor) ? valor : padrao;

export class SituacoesService {
  /** Estado vazio e válido (escola nova ou save antigo sem o campo). */
  public static emptyState(): SituacoesState {
    return { historico: [], ultimaVez: {}, pendente: null, agendadas: [], flags: {} };
  }

  /** Id do mês a partir do índice no ciclo (março=0 … fevereiro=11). */
  public static mesPorIndex(mesIndex: number): SeasonMonthId {
    const period = SEASON_PERIODS.find((p) => p.monthIndex === mesIndex);
    return period ? period.id : 'marco';
  }

  /**
   * Soma meses a um ponto do calendário da temporada. Regra de fevereiro:
   * continuação que venceria no mês de desfile desliza para março da
   * temporada seguinte (a decisão volta como pauta da nova temporada).
   */
  public static somarMeses(
    de: { ano: number; mesIndex: number },
    meses: number
  ): { ano: number; mesIndex: number } {
    const total = de.mesIndex + Math.max(0, Math.floor(meses));
    let ano = de.ano + Math.floor(total / 12);
    let mesIndex = total % 12;
    if (mesIndex === 11) {
      // fevereiro: desliza para março da temporada seguinte
      ano += 1;
      mesIndex = 0;
    }
    return { ano, mesIndex };
  }

  /**
   * Normaliza o estado vindo de um save qualquer (inclusive antigo, sem o
   * campo `situacoes`, ou parcialmente corrompido) para um estado seguro.
   */
  public static normalizeState(raw: unknown): SituacoesState {
    if (!raw || typeof raw !== 'object') return SituacoesService.emptyState();
    const r = raw as Partial<SituacoesState>;

    const historico = Array.isArray(r.historico)
      ? r.historico.filter(
          (h): h is SituacaoRegistro =>
            Boolean(h) && typeof h === 'object' && typeof (h as SituacaoRegistro).situacaoId === 'string'
        )
      : [];

    const ultimaVez: SituacoesState['ultimaVez'] = {};
    if (r.ultimaVez && typeof r.ultimaVez === 'object') {
      for (const [id, v] of Object.entries(r.ultimaVez)) {
        if (v && typeof v === 'object' && Number.isFinite((v as any).ano) && Number.isFinite((v as any).mesIndex)) {
          ultimaVez[id] = { ano: (v as any).ano, mesIndex: (v as any).mesIndex };
        }
      }
    }

    let pendente: SituacoesState['pendente'] = null;
    if (
      r.pendente &&
      typeof r.pendente === 'object' &&
      typeof r.pendente.situacaoId === 'string' &&
      SITUACOES_CATALOGO.some((s) => s.id === r.pendente!.situacaoId)
    ) {
      pendente = {
        situacaoId: r.pendente.situacaoId,
        ano: numeroSeguro(r.pendente.ano),
        mes: r.pendente.mes
      };
    }

    // Cadeias (G3): saves antigos não têm agendadas/flags. Entradas
    // corrompidas ou de situação desconhecida são descartadas e a mesma
    // continuação nunca fica duplicada na fila (vale o vencimento mais cedo).
    const agendadasBrutas: SituacaoAgendada[] = Array.isArray(r.agendadas)
      ? r.agendadas.filter(
          (a): a is SituacaoAgendada =>
            Boolean(a) &&
            typeof a === 'object' &&
            typeof (a as SituacaoAgendada).situacaoId === 'string' &&
            SITUACOES_CATALOGO.some((s) => s.id === (a as SituacaoAgendada).situacaoId) &&
            Number.isFinite((a as SituacaoAgendada).ano) &&
            Number.isInteger((a as SituacaoAgendada).mesIndex) &&
            (a as SituacaoAgendada).mesIndex >= 0 &&
            (a as SituacaoAgendada).mesIndex <= 10
        )
      : [];
    const agendadasPorId = new Map<string, SituacaoAgendada>();
    for (const a of agendadasBrutas) {
      const limpa: SituacaoAgendada = {
        situacaoId: a.situacaoId,
        ano: a.ano,
        mesIndex: a.mesIndex,
        origemSituacaoId: typeof a.origemSituacaoId === 'string' ? a.origemSituacaoId : '',
        origemEscolhaId: typeof a.origemEscolhaId === 'string' ? a.origemEscolhaId : ''
      };
      const existente = agendadasPorId.get(a.situacaoId);
      if (
        !existente ||
        SituacoesService.mesesEntre(limpa, existente) > 0
      ) {
        agendadasPorId.set(a.situacaoId, limpa);
      }
    }
    const agendadas = [...agendadasPorId.values()];

    const flags: Record<string, boolean> = {};
    if (r.flags && typeof r.flags === 'object' && !Array.isArray(r.flags)) {
      for (const [flag, valor] of Object.entries(r.flags)) {
        if (valor === true) flags[flag] = true;
      }
    }

    return { historico, ultimaVez, pendente, agendadas, flags };
  }

  public static getSituacaoById(id: string, catalogo: Situacao[] = SITUACOES_CATALOGO): Situacao | null {
    return catalogo.find((s) => s.id === id) || null;
  }

  /** Índice do mês no ciclo da temporada (marco=0 … fevereiro=11). */
  public static monthIndex(mes: SeasonMonthId): number {
    return SeasonCycleService.getPeriod(mes).monthIndex;
  }

  /** Meses decorridos entre dois pontos do calendário do jogo. */
  private static mesesEntre(
    de: { ano: number; mesIndex: number },
    ate: { ano: number; mesIndex: number }
  ): number {
    // A temporada vai de março (ano-1 no calendário real) a fevereiro (ano do
    // Carnaval); para cooldown basta uma contagem monotônica aproximada.
    return (ate.ano - de.ano) * 12 + (ate.mesIndex - de.mesIndex);
  }

  /** A situação pode disparar para esta escola neste contexto? */
  public static isElegivel(
    situacao: Situacao,
    school: School,
    ctx: SituacaoContexto
  ): boolean {
    if (ctx.mes === 'fevereiro') return false; // mês de desfile: sem situações
    if (situacao.somenteContinuacao) return false; // só surge via cadeia agendada
    const c = situacao.condicao;
    if (c) {
      if (c.meses && c.meses.length > 0 && !c.meses.includes(ctx.mes)) return false;
      if (c.divisoes && c.divisoes.length > 0 && !c.divisoes.includes(school.division)) return false;
      if (c.budgetMin !== undefined && numeroSeguro(school.budget) < c.budgetMin) return false;
      if (c.budgetMax !== undefined && numeroSeguro(school.budget) > c.budgetMax) return false;
      if (c.moralMin !== undefined && numeroSeguro(school.fanBaseMorale) < c.moralMin) return false;
      if (c.moralMax !== undefined && numeroSeguro(school.fanBaseMorale) > c.moralMax) return false;
      if (c.barracaoMax !== undefined && numeroSeguro(school.barracaoProgress, 50) > c.barracaoMax) return false;
      if (c.rehearsalMax !== undefined && numeroSeguro(school.rehearsalLevel, 50) > c.rehearsalMax) return false;
      if (c.exigeEnredo && !school.currentEnredo) return false;
      if (
        c.exigeSambaConsagrado &&
        !SeasonCycleService.hasOfficialSambaEnredo(school, ctx.ano)
      ) {
        return false;
      }
      if (c.exigePatrocinioAtivo) {
        const contratos = school.patrociniosContrapartida?.contratos;
        if (!Array.isArray(contratos) || !contratos.some((ct) => ct?.status === 'ativo')) return false;
      }
      if (c.quesitoMax && numeroSeguro(school.attributes?.[c.quesitoMax.id], 75) > c.quesitoMax.max) {
        return false;
      }
      if (c.exigeFlag || c.semFlag) {
        const flags = SituacoesService.normalizeState(school.situacoes).flags;
        if (c.exigeFlag && !flags[c.exigeFlag]) return false;
        if (c.semFlag && flags[c.semFlag]) return false;
      }
    }

    const state = SituacoesService.normalizeState(school.situacoes);
    const ultima = state.ultimaVez[situacao.id];
    if (ultima) {
      const cooldown = situacao.cooldownMeses ?? 4;
      const decorridos = SituacoesService.mesesEntre(ultima, {
        ano: ctx.ano,
        mesIndex: SituacoesService.monthIndex(ctx.mes)
      });
      if (decorridos < cooldown) return false;
    }
    return true;
  }

  /**
   * Sorteia uma situação para surgir agora, ou null se nenhuma surgir.
   * - Não sorteia se já houver situação pendente aguardando decisão.
   * - `chance` é a probabilidade de surgir alguma situação neste mês.
   * - Entre as elegíveis, o sorteio é ponderado por `peso`.
   */
  public static sortearSituacao(
    school: School,
    ctx: SituacaoContexto,
    rng: Rng = Math.random,
    catalogo: Situacao[] = SITUACOES_CATALOGO,
    chance: number = SITUACAO_CHANCE_POR_MES
  ): Situacao | null {
    const state = SituacoesService.normalizeState(school.situacoes);
    if (state.pendente) return null;
    if (rng() >= chance) return null;

    const elegiveis = catalogo.filter((s) => SituacoesService.isElegivel(s, school, ctx));
    if (elegiveis.length === 0) return null;

    const pesoTotal = elegiveis.reduce((acc, s) => acc + Math.max(0, s.peso ?? 1), 0);
    if (pesoTotal <= 0) return null;

    let sorteio = rng() * pesoTotal;
    for (const situacao of elegiveis) {
      sorteio -= Math.max(0, situacao.peso ?? 1);
      if (sorteio < 0) return situacao;
    }
    return elegiveis[elegiveis.length - 1];
  }

  /**
   * Continuação de cadeia vencida neste mês (ou atrasada), se houver.
   * Tem prioridade sobre o sorteio aleatório e ignora chance/cooldown/
   * condição: ela é consequência de uma decisão anterior do jogador.
   * Fevereiro nunca recebe; vencimento em fevereiro já foi deslizado
   * para março no agendamento (ver somarMeses). Modo observador não
   * chega aqui: o App só chama situacaoParaMes para a escola do jogador.
   */
  public static continuacaoVencida(
    school: School,
    ctx: SituacaoContexto,
    catalogo: Situacao[] = SITUACOES_CATALOGO
  ): Situacao | null {
    if (ctx.mes === 'fevereiro') return null;
    const state = SituacoesService.normalizeState(school.situacoes);
    if (state.pendente) return null;
    const agora = { ano: ctx.ano, mesIndex: SituacoesService.monthIndex(ctx.mes) };
    const vencidas = state.agendadas
      .filter((a) => SituacoesService.mesesEntre(a, agora) >= 0)
      .sort((a, b) => SituacoesService.mesesEntre(b, a));
    for (const agendada of vencidas) {
      const situacao = SituacoesService.getSituacaoById(agendada.situacaoId, catalogo);
      if (situacao) return situacao;
    }
    return null;
  }

  /**
   * Situação que surge neste mês: continuação de cadeia vencida tem
   * prioridade; sem continuação, cai no sorteio aleatório de sempre.
   * No máximo uma por avanço (inclusive multi-mês, no mês de destino);
   * continuação atrasada por avanço multi-mês surge no destino.
   */
  public static situacaoParaMes(
    school: School,
    ctx: SituacaoContexto,
    rng: Rng = Math.random,
    catalogo: Situacao[] = SITUACOES_CATALOGO,
    chance: number = SITUACAO_CHANCE_POR_MES
  ): Situacao | null {
    return (
      SituacoesService.continuacaoVencida(school, ctx, catalogo) ||
      SituacoesService.sortearSituacao(school, ctx, rng, catalogo, chance)
    );
  }

  /** Marca a situação como pendente na escola (persistido no save). */
  public static registrarPendente(school: School, situacao: Situacao, ctx: SituacaoContexto): School {
    const state = SituacoesService.normalizeState(school.situacoes);
    return {
      ...school,
      situacoes: {
        ...state,
        // Se era continuação agendada, ela sai da fila ao virar pendente
        // (nunca duplica: pendente + agendada da mesma situação).
        agendadas: state.agendadas.filter((a) => a.situacaoId !== situacao.id),
        pendente: { situacaoId: situacao.id, ano: ctx.ano, mes: ctx.mes },
        ultimaVez: {
          ...state.ultimaVez,
          [situacao.id]: { ano: ctx.ano, mesIndex: SituacoesService.monthIndex(ctx.mes) }
        }
      }
    };
  }

  /** Escala os efeitos para a divisão da escola (só o dinheiro é escalado). */
  public static escalarEfeitos(efeitos: SituacaoEfeitos, division: DivisionId): SituacaoEfeitos {
    const escala = ESCALA_ORCAMENTO_POR_DIVISAO[division] ?? 1;
    return {
      ...efeitos,
      budget:
        efeitos.budget !== undefined ? Math.round(efeitos.budget * escala) : undefined,
      attributes: efeitos.attributes ? { ...efeitos.attributes } : undefined
    };
  }

  /**
   * Faixa honesta de efeitos de uma escolha para exibição no modal:
   * com risco, mostra do pior ao melhor desfecho; sem risco, valor único.
   */
  public static previewEfeitos(
    escolha: SituacaoEscolha,
    division: DivisionId
  ): { campo: string; min: number; max: number }[] {
    const sucesso = SituacoesService.escalarEfeitos(escolha.efeitos, division);
    const falha = escolha.risco
      ? SituacoesService.escalarEfeitos(escolha.risco.efeitosFalha, division)
      : sucesso;

    const campos: { campo: string; ler: (e: SituacaoEfeitos) => number | undefined }[] = [
      { campo: 'budget', ler: (e) => e.budget },
      { campo: 'fanBaseMorale', ler: (e) => e.fanBaseMorale },
      { campo: 'barracaoProgress', ler: (e) => e.barracaoProgress },
      { campo: 'rehearsalLevel', ler: (e) => e.rehearsalLevel },
      { campo: 'patrocinioReputacao', ler: (e) => e.patrocinioReputacao }
    ];

    const resultado: { campo: string; min: number; max: number }[] = [];
    for (const { campo, ler } of campos) {
      const a = ler(sucesso);
      const b = ler(falha);
      if (a === undefined && b === undefined) continue;
      const va = a ?? 0;
      const vb = b ?? 0;
      resultado.push({ campo, min: Math.min(va, vb), max: Math.max(va, vb) });
    }

    const quesitos = new Set<QuesitoId>([
      ...(Object.keys(sucesso.attributes || {}) as QuesitoId[]),
      ...(Object.keys(falha.attributes || {}) as QuesitoId[])
    ]);
    for (const q of quesitos) {
      const va = sucesso.attributes?.[q] ?? 0;
      const vb = falha.attributes?.[q] ?? 0;
      resultado.push({ campo: `attributes.${q}`, min: Math.min(va, vb), max: Math.max(va, vb) });
    }
    return resultado;
  }

  /** Substitui os placeholders de texto com dados reais da escola. */
  public static preencherTexto(texto: string, school: School, ctx: SituacaoContexto): string {
    const valores: Record<string, string> = {
      escola: school.name || 'sua escola',
      bairro: school.neighborhood || 'seu bairro',
      enredo: school.currentEnredo?.title || 'o enredo deste ano',
      mestreBateria: school.staff?.mestreBateria?.name || 'o mestre de bateria',
      carnavalesco: school.staff?.carnavalesco?.name || 'o carnavalesco',
      interprete: school.staff?.interprete?.name || 'o intérprete',
      mes: SeasonCycleService.getPeriod(ctx.mes).name
    };
    return texto.replace(/\{(\w+)\}/g, (match, chave) => valores[chave] ?? match);
  }

  /**
   * Aplica a escolha do jogador: resolve o risco (se houver), aplica os
   * efeitos com limites seguros, limpa a pendente e registra no histórico.
   * Retorna a escola atualizada e o registro da decisão.
   */
  public static aplicarEscolha(
    school: School,
    situacao: Situacao,
    escolhaId: string,
    ctx: SituacaoContexto,
    rng: Rng = Math.random
  ): { school: School; registro: SituacaoRegistro } {
    const escolha = situacao.escolhas.find((e) => e.id === escolhaId);
    if (!escolha) {
      throw new Error(`Escolha "${escolhaId}" não existe na situação "${situacao.id}".`);
    }

    let sucesso: boolean | null = null;
    let efeitosBrutos = escolha.efeitos;
    let textoConsequencia = escolha.textoConsequencia;
    if (escolha.risco) {
      sucesso = rng() < escolha.risco.probabilidadeSucesso;
      if (!sucesso) {
        efeitosBrutos = escolha.risco.efeitosFalha;
        textoConsequencia = escolha.risco.textoFalha;
      }
    }

    const efeitos = SituacoesService.escalarEfeitos(efeitosBrutos, school.division);

    const attributes = { ...school.attributes };
    if (efeitos.attributes) {
      for (const [quesito, delta] of Object.entries(efeitos.attributes)) {
        const q = quesito as QuesitoId;
        attributes[q] = clamp(numeroSeguro(attributes[q], 75) + numeroSeguro(delta), 40, 99);
      }
    }

    const state = SituacoesService.normalizeState(school.situacoes);

    // Cadeia (G3): agenda a continuação se a condição de desfecho bater.
    // 'sucesso' inclui escolha sem risco; 'falha' só aposta que deu errado.
    // A situação resolvida sai da fila de agendadas (se era continuação),
    // e reagendar a mesma continuação substitui a anterior, sem duplicar.
    let agendadas = state.agendadas.filter((a) => a.situacaoId !== situacao.id);
    let continuacaoAgendada: SituacaoRegistro['continuacaoAgendada'];
    if (escolha.continuacao) {
      const quando = escolha.continuacao.quando ?? 'sempre';
      const dispara =
        quando === 'sempre' ||
        (quando === 'sucesso' && sucesso !== false) ||
        (quando === 'falha' && sucesso === false);
      const alvo = SituacoesService.getSituacaoById(escolha.continuacao.situacaoId);
      if (dispara && alvo) {
        const vencimento = SituacoesService.somarMeses(
          { ano: ctx.ano, mesIndex: SituacoesService.monthIndex(ctx.mes) },
          escolha.continuacao.atrasoMeses
        );
        agendadas = [
          ...agendadas.filter((a) => a.situacaoId !== alvo.id),
          {
            situacaoId: alvo.id,
            ano: vencimento.ano,
            mesIndex: vencimento.mesIndex,
            origemSituacaoId: situacao.id,
            origemEscolhaId: escolha.id
          }
        ];
        continuacaoAgendada = {
          situacaoId: alvo.id,
          titulo: alvo.titulo,
          ano: vencimento.ano,
          mes: SituacoesService.mesPorIndex(vencimento.mesIndex)
        };
      }
    }

    const flags = { ...state.flags };
    for (const flag of escolha.defineFlags || []) flags[flag] = true;
    for (const flag of escolha.removeFlags || []) delete flags[flag];

    const registro: SituacaoRegistro = {
      situacaoId: situacao.id,
      titulo: situacao.titulo,
      categoria: situacao.categoria,
      escolhaId: escolha.id,
      escolhaLabel: escolha.label,
      sucesso,
      ano: ctx.ano,
      mes: ctx.mes,
      textoConsequencia: SituacoesService.preencherTexto(textoConsequencia, school, ctx),
      efeitosAplicados: efeitos,
      continuacaoAgendada
    };

    // Reputação com patrocinadores (G8/G9): estado ausente em save antigo
    // nasce na leitura com 50 (mesmo padrão do motor de patrocínios).
    const patrociniosContrapartida =
      efeitos.patrocinioReputacao !== undefined
        ? {
            contratos: Array.isArray(school.patrociniosContrapartida?.contratos)
              ? school.patrociniosContrapartida!.contratos
              : [],
            recusadas: Array.isArray(school.patrociniosContrapartida?.recusadas)
              ? school.patrociniosContrapartida!.recusadas
              : [],
            reputacao: clamp(
              numeroSeguro(school.patrociniosContrapartida?.reputacao, 50) +
                numeroSeguro(efeitos.patrocinioReputacao),
              0,
              100
            )
          }
        : school.patrociniosContrapartida;

    const updatedSchool: School = {
      ...school,
      patrociniosContrapartida,
      budget: Math.max(0, numeroSeguro(school.budget) + numeroSeguro(efeitos.budget)),
      fanBaseMorale: clamp(numeroSeguro(school.fanBaseMorale, 70) + numeroSeguro(efeitos.fanBaseMorale), 0, 100),
      barracaoProgress: clamp(
        numeroSeguro(school.barracaoProgress, 50) + numeroSeguro(efeitos.barracaoProgress),
        0,
        100
      ),
      rehearsalLevel: clamp(
        numeroSeguro(school.rehearsalLevel, 50) + numeroSeguro(efeitos.rehearsalLevel),
        0,
        100
      ),
      attributes,
      situacoes: {
        historico: [...state.historico, registro].slice(-60),
        ultimaVez: {
          ...state.ultimaVez,
          [situacao.id]: { ano: ctx.ano, mesIndex: SituacoesService.monthIndex(ctx.mes) }
        },
        pendente: null,
        agendadas,
        flags
      }
    };

    return { school: updatedSchool, registro };
  }

  /**
   * Valida a integridade do catálogo (usado em teste e ao adicionar
   * situações novas). Retorna a lista de problemas; vazia = catálogo íntegro.
   */
  public static validarCatalogo(catalogo: Situacao[] = SITUACOES_CATALOGO): string[] {
    const problemas: string[] = [];
    const ids = new Set<string>();

    for (const s of catalogo) {
      if (!s.id || ids.has(s.id)) problemas.push(`id duplicado ou vazio: "${s.id}"`);
      ids.add(s.id);
      if (!s.titulo?.trim()) problemas.push(`${s.id}: título vazio`);
      if (!s.texto?.trim()) problemas.push(`${s.id}: texto vazio`);
      if ((s.peso ?? 1) <= 0) problemas.push(`${s.id}: peso deve ser positivo`);
      if (!Array.isArray(s.escolhas) || s.escolhas.length < 2 || s.escolhas.length > 3) {
        problemas.push(`${s.id}: deve ter 2 ou 3 escolhas`);
        continue;
      }
      const escolhaIds = new Set<string>();
      for (const e of s.escolhas) {
        if (!e.id || escolhaIds.has(e.id)) problemas.push(`${s.id}: escolha com id duplicado/vazio "${e.id}"`);
        escolhaIds.add(e.id);
        if (!e.label?.trim() || !e.descricao?.trim() || !e.textoConsequencia?.trim()) {
          problemas.push(`${s.id}/${e.id}: label, descrição e consequência são obrigatórios`);
        }
        const temEfeito = (efeitos: SituacaoEfeitos) =>
          [efeitos.budget, efeitos.fanBaseMorale, efeitos.barracaoProgress, efeitos.rehearsalLevel, efeitos.patrocinioReputacao].some(
            (v) => v !== undefined && v !== 0
          ) || Object.values(efeitos.attributes || {}).some((v) => v !== 0);
        if (!temEfeito(e.efeitos) && !e.risco) {
          problemas.push(`${s.id}/${e.id}: escolha sem nenhum efeito (dilema grátis)`);
        }
        if (e.risco) {
          if (!(e.risco.probabilidadeSucesso > 0 && e.risco.probabilidadeSucesso < 1)) {
            problemas.push(`${s.id}/${e.id}: probabilidadeSucesso deve estar entre 0 e 1`);
          }
          if (!e.risco.textoFalha?.trim()) problemas.push(`${s.id}/${e.id}: risco sem textoFalha`);
        }
        for (const efeitos of [e.efeitos, e.risco?.efeitosFalha].filter(Boolean) as SituacaoEfeitos[]) {
          for (const [campo, valor] of Object.entries(efeitos)) {
            if (campo === 'attributes') continue;
            if (typeof valor !== 'number' || !Number.isFinite(valor)) {
              problemas.push(`${s.id}/${e.id}: efeito ${campo} não é número finito`);
            }
          }
        }
      }
      if (s.condicao?.meses?.includes('fevereiro')) {
        problemas.push(`${s.id}: fevereiro é mês de desfile e não recebe situações`);
      }
    }

    // Integridade das cadeias (G3): alvo existe, é somenteContinuacao,
    // atraso válido, 'falha' exige risco e nenhuma continuação é órfã.
    const porId = new Map(catalogo.map((s) => [s.id, s]));
    const alvosDeContinuacao = new Set<string>();
    for (const s of catalogo) {
      for (const e of s.escolhas || []) {
        for (const flag of [...(e.defineFlags || []), ...(e.removeFlags || [])]) {
          if (!flag?.trim()) problemas.push(`${s.id}/${e.id}: flag vazia`);
        }
        if (!e.continuacao) continue;
        const alvo = porId.get(e.continuacao.situacaoId);
        if (!alvo) {
          problemas.push(`${s.id}/${e.id}: continuação aponta para situação inexistente "${e.continuacao.situacaoId}"`);
          continue;
        }
        alvosDeContinuacao.add(alvo.id);
        if (alvo.id === s.id) problemas.push(`${s.id}/${e.id}: continuação aponta para si mesma`);
        if (!alvo.somenteContinuacao) {
          problemas.push(`${s.id}/${e.id}: continuação "${alvo.id}" deve ser somenteContinuacao`);
        }
        if (!(e.continuacao.atrasoMeses >= 1 && e.continuacao.atrasoMeses <= 11)) {
          problemas.push(`${s.id}/${e.id}: atrasoMeses deve estar entre 1 e 11`);
        }
        if (e.continuacao.quando === 'falha' && !e.risco) {
          problemas.push(`${s.id}/${e.id}: continuação "falha" exige escolha com risco`);
        }
      }
    }
    for (const s of catalogo) {
      if (s.somenteContinuacao && !alvosDeContinuacao.has(s.id)) {
        problemas.push(`${s.id}: somenteContinuacao órfã (nenhuma escolha agenda esta situação)`);
      }
    }

    return problemas;
  }
}
