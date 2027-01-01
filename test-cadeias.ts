/**
 * Testes automatizados das Cadeias com Memória + Histórico (Ciclo G3,
 * base GitHub/Gemini). Execução: bun run test-cadeias
 *
 * Cobre: integridade das cadeias no catálogo, agendamento a partir de
 * escolha (sempre/sucesso/falha), vencimento e prioridade sobre o
 * sorteio, não-duplicação, regra de fevereiro→março, continuação
 * atrasada, flags de longo prazo, save antigo/corrompido normalizado,
 * roundtrip JSON do estado de cadeia/histórico e um exemplo completo
 * escolha → meses depois → continuação resolvida.
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { School } from './src/types/carnaval';
import { SITUACOES_CATALOGO } from './src/data/situacoesCatalogo';
import { SituacoesService } from './src/services/situacoesService';

let passed = 0;
function ok(condicao: boolean, mensagem: string) {
  assert.ok(condicao, mensagem);
  passed++;
  console.log(`  ✓ ${mensagem}`);
}

function rngSequencia(valores: number[]): () => number {
  let i = 0;
  return () => valores[Math.min(i++, valores.length - 1)];
}

function escolaBase(overrides: Partial<School> = {}): School {
  const base: School = JSON.parse(JSON.stringify(INITIAL_SCHOOLS[0]));
  return { ...base, situacoes: undefined, division: 'especial', budget: 3000000, fanBaseMorale: 80, ...overrides };
}

const get = (id: string) => SituacoesService.getSituacaoById(id)!;

console.log('=== Testes das Cadeias com Memória (G3) ===\n');

// ------------------------------------------------------------- catálogo
console.log('1) Integridade das cadeias no catálogo...');
const problemas = SituacoesService.validarCatalogo();
ok(problemas.length === 0, `catálogo íntegro com cadeias (${problemas.join('; ') || 'sem problemas'})`);
const continuacoes = SITUACOES_CATALOGO.filter((s) => s.somenteContinuacao);
ok(continuacoes.length === 13, `13 situações de continuação (há ${continuacoes.length})`);
const categoriasCadeia = new Set(continuacoes.map((s) => s.categoria));
ok(
  categoriasCadeia.has('bateria') && categoriasCadeia.has('barracao') &&
    (categoriasCadeia.has('financas') || categoriasCadeia.has('midia')),
  'cadeias cobrem bateria/tamborim, barracão e finanças/mídia'
);
ok(
  continuacoes.every((s) =>
    s.escolhas.every((e) => {
      const temCusto = (efeitos: typeof e.efeitos) =>
        [efeitos.budget, efeitos.fanBaseMorale, efeitos.barracaoProgress, efeitos.rehearsalLevel].some(
          (v) => v !== undefined && v < 0
        ) || Object.values(efeitos.attributes || {}).some((v) => (v ?? 0) < 0);
      return temCusto(e.efeitos) || Boolean(e.risco);
    })
  ),
  'nenhuma escolha grátis nas continuações (custa algo ou é aposta)'
);
ok(
  continuacoes.every((s) => !SituacoesService.isElegivel(s, escolaBase(), { ano: 2027, mes: 'outubro' })),
  'continuação nunca entra no sorteio (isElegivel sempre falso)'
);

// ---------------------------------------------------------- agendamento
console.log('\n2) Agendamento a partir de escolha...');
const naipe = get('naipe-tamborins-desfalcado');
const escola = escolaBase();
const escolinha = SituacoesService.aplicarEscolha(escola, naipe, 'escolinha', { ano: 2027, mes: 'setembro' }, rngSequencia([0.1]));
const estado1 = SituacoesService.normalizeState(escolinha.school.situacoes);
ok(estado1.agendadas.length === 1 && estado1.agendadas[0].situacaoId === 'cadeia-escolinha-tamborim-formatura',
  'escolinha de tamborim agenda a formatura');
ok(estado1.agendadas[0].ano === 2027 && SituacoesService.mesPorIndex(estado1.agendadas[0].mesIndex) === 'novembro',
  'vencimento 2 meses depois (setembro -> novembro)');
ok(estado1.flags['escolinha-tamborim'] === true, 'flag de longo prazo ligada (escolinha-tamborim)');
ok(
  escolinha.registro.continuacaoAgendada?.titulo === 'A escolinha de tamborim quer desfilar' &&
    escolinha.registro.continuacaoAgendada?.mes === 'novembro',
  'registro da decisão guarda a continuação agendada (histórico)'
);
ok(estado1.historico.length === 1 && estado1.historico[0].escolhaId === 'escolinha',
  'histórico guarda o que foi decidido e quando');

// quando: 'sucesso' só agenda se a aposta der certo
const patrocinador = get('patrocinador-atrasa-repasse');
const cobrouCerto = SituacoesService.aplicarEscolha(escolaBase(), patrocinador, 'cobrar-publicamente', { ano: 2027, mes: 'maio' }, rngSequencia([0.1]));
ok(SituacoesService.normalizeState(cobrouCerto.school.situacoes).agendadas.length === 1,
  "cobrança pública com sucesso agenda 'o patrocinador cobrou a contrapartida'");
const cobrouErrado = SituacoesService.aplicarEscolha(escolaBase(), patrocinador, 'cobrar-publicamente', { ano: 2027, mes: 'maio' }, rngSequencia([0.99]));
ok(SituacoesService.normalizeState(cobrouErrado.school.situacoes).agendadas.length === 0,
  "cobrança pública que falha NÃO agenda a contrapartida (quando: 'sucesso')");

// ------------------------------------------- vencimento, prioridade, fev
console.log('\n3) Vencimento, prioridade sobre sorteio e fevereiro...');
ok(
  SituacoesService.situacaoParaMes(escolinha.school, { ano: 2027, mes: 'outubro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0) === null,
  'antes do vencimento, sem sorteio (chance 0) nada surge'
);
const vencida = SituacoesService.situacaoParaMes(escolinha.school, { ano: 2027, mes: 'novembro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0);
ok(vencida?.id === 'cadeia-escolinha-tamborim-formatura',
  'continuação vencida surge mesmo com chance de sorteio 0 (prioridade)');
const atrasada = SituacoesService.situacaoParaMes(escolinha.school, { ano: 2027, mes: 'janeiro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0);
ok(atrasada?.id === 'cadeia-escolinha-tamborim-formatura',
  'continuação atrasada (avanço multi-mês) surge no mês de destino');
ok(
  SituacoesService.situacaoParaMes(escolinha.school, { ano: 2027, mes: 'fevereiro' }, rngSequencia([0, 0]), SITUACOES_CATALOGO, 1) === null,
  'fevereiro (desfile) não recebe continuação nem sorteio'
);
// Vencimento em fevereiro desliza para março da temporada seguinte:
// ponte feita em outubro + 4 meses = fevereiro -> março/2028.
const ponte = SituacoesService.aplicarEscolha(escolaBase(), patrocinador, 'ponte-bancaria', { ano: 2027, mes: 'outubro' }, rngSequencia([0]));
const agPonte = SituacoesService.normalizeState(ponte.school.situacoes).agendadas[0];
ok(agPonte.ano === 2028 && SituacoesService.mesPorIndex(agPonte.mesIndex) === 'marco',
  'vencimento em fevereiro desliza para março da temporada seguinte (outubro +4)');
ok(
  SituacoesService.situacaoParaMes(ponte.school, { ano: 2028, mes: 'marco' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0)?.id === 'cadeia-ponte-credito-vence',
  'a conta da ponte volta em março da nova temporada'
);

// ------------------------------------------------------- não-duplicação
console.log('\n4) Não-duplicação...');
const comPendente = SituacoesService.registrarPendente(escolinha.school, vencida!, { ano: 2027, mes: 'novembro' });
const estadoPendente = SituacoesService.normalizeState(comPendente.situacoes);
ok(estadoPendente.pendente?.situacaoId === 'cadeia-escolinha-tamborim-formatura' && estadoPendente.agendadas.length === 0,
  'ao virar pendente, a continuação sai da fila (sem duplicar)');
ok(
  SituacoesService.situacaoParaMes(comPendente, { ano: 2027, mes: 'novembro' }, rngSequencia([0, 0]), SITUACOES_CATALOGO, 1) === null,
  'com pendente aguardando, nenhum segundo surgimento no mesmo avanço'
);
// Reagendar a mesma continuação substitui, não empilha
const escolinhaDeNovo = SituacoesService.aplicarEscolha(escolinha.school, naipe, 'escolinha', { ano: 2027, mes: 'outubro' }, rngSequencia([0.1]));
const ags = SituacoesService.normalizeState(escolinhaDeNovo.school.situacoes).agendadas;
ok(ags.length === 1 && SituacoesService.mesPorIndex(ags[0].mesIndex) === 'dezembro',
  'reagendar a mesma continuação substitui o vencimento anterior');
// Save com agendada duplicada/corrompida normaliza para uma só
const saveDuplicado = SituacoesService.normalizeState({
  historico: [], ultimaVez: {}, pendente: null,
  agendadas: [
    { situacaoId: 'cadeia-ponte-credito-vence', ano: 2027, mesIndex: 9, origemSituacaoId: 'x', origemEscolhaId: 'y' },
    { situacaoId: 'cadeia-ponte-credito-vence', ano: 2027, mesIndex: 7, origemSituacaoId: 'x', origemEscolhaId: 'y' },
    { situacaoId: 'nao-existe', ano: 2027, mesIndex: 7 },
    { situacaoId: 'cadeia-marca-quer-o-refrao', ano: 2027, mesIndex: 11 },
    'lixo'
  ],
  flags: { 'ponte-credito': true, falsa: false, numero: 1 }
});
ok(saveDuplicado.agendadas.length === 1 && saveDuplicado.agendadas[0].mesIndex === 7,
  'agendada duplicada/corrompida/desconhecida normalizada (vale a mais cedo)');
ok(saveDuplicado.flags['ponte-credito'] === true && !('falsa' in saveDuplicado.flags) && !('numero' in saveDuplicado.flags),
  'flags normalizadas (só true sobrevive)');

// ----------------------------------------------------------------- flags
console.log('\n5) Flags de longo prazo...');
const calor = get('calor-extremo-ensaio');
const comPlano = SituacoesService.aplicarEscolha(escolaBase(), calor, 'estrutura-calor', { ano: 2027, mes: 'setembro' }, rngSequencia([0]));
ok(SituacoesService.normalizeState(comPlano.school.situacoes).flags['plano-calor'] === true,
  'estrutura contra o calor liga a flag plano-calor');
const tradicao = get('cadeia-plano-calor-vira-tradicao');
const permanente = SituacoesService.aplicarEscolha(comPlano.school, tradicao, 'politica-permanente', { ano: 2027, mes: 'dezembro' }, rngSequencia([0]));
ok(SituacoesService.normalizeState(permanente.school.situacoes).flags['plano-calor-permanente'] === true,
  'política permanente liga plano-calor-permanente');
ok(!SituacoesService.isElegivel(calor, permanente.school, { ano: 2028, mes: 'dezembro' }),
  'com plano permanente, a crise de calor não volta a sortear (semFlag)');
ok(SituacoesService.isElegivel(calor, escolaBase(), { ano: 2028, mes: 'dezembro' }),
  'sem a flag, a crise de calor segue elegível em dezembro');
// removeFlags: quitar a ponte apaga a memória da dívida
const quitou = SituacoesService.aplicarEscolha(ponte.school, get('cadeia-ponte-credito-vence'), 'quitar-agora', { ano: 2028, mes: 'marco' }, rngSequencia([0]));
ok(!SituacoesService.normalizeState(quitou.school.situacoes).flags['ponte-credito'],
  'quitar a ponte remove a flag ponte-credito');

// ------------------------------------------- save antigo + roundtrip JSON
console.log('\n6) Save antigo e roundtrip JSON...');
const saveAntigo = escolaBase();
delete (saveAntigo as any).situacoes;
const estadoAntigo = SituacoesService.normalizeState((saveAntigo as any).situacoes);
ok(estadoAntigo.agendadas.length === 0 && Object.keys(estadoAntigo.flags).length === 0 && estadoAntigo.historico.length === 0,
  'save antigo (sem situacoes/agendadas/flags) normaliza para estado vazio');
// Save do G2: tem historico/pendente, mas não agendadas/flags
const saveG2 = SituacoesService.normalizeState({
  historico: [{ situacaoId: 'calor-extremo-ensaio', titulo: 'Calor', categoria: 'clima', escolhaId: 'estrutura-calor', escolhaLabel: 'Estrutura', sucesso: null, ano: 2027, mes: 'dezembro', textoConsequencia: 'ok', efeitosAplicados: {} }],
  ultimaVez: {}, pendente: null
});
ok(saveG2.historico.length === 1 && saveG2.agendadas.length === 0,
  'save do G2 (histórico sem cadeias) continua carregando');
// Roundtrip: fechar e reabrir o jogo preserva cadeia + histórico + flags
const reaberto: School = JSON.parse(JSON.stringify(escolinha.school));
const estadoReaberto = SituacoesService.normalizeState(reaberto.situacoes);
ok(
  estadoReaberto.agendadas.length === 1 &&
    estadoReaberto.flags['escolinha-tamborim'] === true &&
    estadoReaberto.historico[0].continuacaoAgendada?.situacaoId === 'cadeia-escolinha-tamborim-formatura',
  'roundtrip JSON preserva agendada, flag e histórico (fechar/reabrir)'
);
ok(
  SituacoesService.situacaoParaMes(reaberto, { ano: 2027, mes: 'novembro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0)?.id === 'cadeia-escolinha-tamborim-formatura',
  'depois de reabrir, a continuação vencida continua surgindo'
);

// --------------------------------------------- exemplo completo ponta a ponta
console.log('\n7) Exemplo completo: escolha -> meses depois -> continuação resolvida...');
// Setembro: escolinha de tamborim. Novembro: formatura cobra a decisão.
let escolaJogo = escolaBase({ budget: 1000000, fanBaseMorale: 70 });
const passo1 = SituacoesService.aplicarEscolha(escolaJogo, naipe, 'escolinha', { ano: 2027, mes: 'setembro' }, rngSequencia([0.1]));
escolaJogo = passo1.school;
ok(escolaJogo.budget === 1000000 - 25000, 'setembro: escolinha custou R$ 25 mil');
const surgiu = SituacoesService.situacaoParaMes(escolaJogo, { ano: 2027, mes: 'novembro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0);
ok(surgiu?.titulo === 'A escolinha de tamborim quer desfilar', 'novembro: a formatura voltou cobrando a decisão');
escolaJogo = SituacoesService.registrarPendente(escolaJogo, surgiu!, { ano: 2027, mes: 'novembro' });
const moralAntes = escolaJogo.fanBaseMorale;
const passo2 = SituacoesService.aplicarEscolha(escolaJogo, surgiu!, 'formandos-desfilam', { ano: 2027, mes: 'novembro' }, rngSequencia([0.1]));
escolaJogo = passo2.school;
const estadoFinal = SituacoesService.normalizeState(escolaJogo.situacoes);
ok(passo2.registro.sucesso === true && escolaJogo.fanBaseMorale === Math.min(100, moralAntes + 8),
  'formandos desfilam: aposta deu certo, moral +8 aplicado de verdade');
ok(estadoFinal.historico.length === 2 && estadoFinal.agendadas.length === 0 && estadoFinal.pendente === null,
  'histórico com as 2 decisões, fila vazia e nenhuma pendente');
// Barracão: mutirão em outubro -> equipe cobra em dezembro
const atraso = get('atraso-alegoria-principal');
const mutirao = SituacoesService.aplicarEscolha(escolaBase(), atraso, 'mutirao', { ano: 2027, mes: 'outubro' }, rngSequencia([0]));
ok(
  SituacoesService.situacaoParaMes(mutirao.school, { ano: 2027, mes: 'dezembro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0)?.id === 'cadeia-mutirao-cobra-a-conta',
  'barracão: mutirão de outubro volta em dezembro (equipe cobra a conta)'
);
// Mídia: surfar nas marcas em setembro -> marca quer o refrão em dezembro
const viral = get('samba-viraliza');
const surfou = SituacoesService.aplicarEscolha(escolaBase(), viral, 'surfar-marcas', { ano: 2027, mes: 'setembro' }, rngSequencia([0]));
ok(
  SituacoesService.situacaoParaMes(surfou.school, { ano: 2027, mes: 'dezembro' }, rngSequencia([0.99]), SITUACOES_CATALOGO, 0)?.id === 'cadeia-marca-quer-o-refrao',
  'mídia: surfar no viral em setembro volta em dezembro (marca quer o refrão)'
);
// Preview honesto numa continuação com aposta
const preview = SituacoesService.previewEfeitos(
  get('cadeia-escolinha-tamborim-formatura').escolhas.find((e) => e.id === 'formandos-desfilam')!,
  'especial'
);
const previewBateria = preview.find((p) => p.campo === 'attributes.bateria');
ok(Boolean(previewBateria && previewBateria.min === -2 && previewBateria.max === 1),
  'preview da continuação mostra a faixa honesta (Bateria -2 a +1)');

console.log(`\n=== ${passed} verificações passaram ===`);
