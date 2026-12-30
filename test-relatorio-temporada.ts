/**
 * Testes do Relatório de Fim de Temporada (comparação ano a ano)
 * Execução: bun run test-relatorio-temporada  (ou: npx tsx test-relatorio-temporada.ts)
 *
 * Cobre: registro do retrato no fechamento (ano, divisão, colocação da
 * apuração registrada, 9 quesitos, moral, caixa e balanço de objetivos),
 * comparação/variações com maior evolução e maior queda, limite de
 * histórico (5 temporadas), save antigo/corrompido, fechamento sem apuração
 * registrada (colocação nunca inventada) e determinismo/idempotência
 * (fechar o mesmo ano duas vezes não duplica).
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { School } from './src/types/carnaval';
import { ObjetivosService } from './src/services/objetivosService';
import {
  QUESITOS_RELATORIO,
  RELATORIO_HISTORICO_MAX,
  RelatorioTemporadaService
} from './src/services/relatorioTemporadaService';

let passed = 0;
function ok(condicao: boolean, mensagem: string) {
  assert.ok(condicao, mensagem);
  passed++;
  console.log(`  ✓ ${mensagem}`);
}

const clone = (s: School): School => JSON.parse(JSON.stringify(s));
const porId = (id: string) => clone(INITIAL_SCHOOLS.find((s) => s.id === id)!);

console.log('=== Testes do Relatório de Fim de Temporada ===\n');

// ------------------------------------------------- registro no fechamento
console.log('1) Registro do retrato no fechamento (Mangueira, 2027)...');
const mangueira2027: School = {
  ...porId('mangueira'),
  budget: 850_000,
  fanBaseMorale: 91,
  attributes: {
    bateria: 94, comissaoDeFrente: 92, evolucao: 93, harmonia: 94, enredo: 93,
    fantasias: 92, alegorias: 91, sambaEnredo: 95, mestreSalaPortaBandeira: 93
  }
};
delete (mangueira2027 as Partial<School>).relatorioTemporada;
const comObjetivos = ObjetivosService.ensureObjetivos(mangueira2027, INITIAL_SCHOOLS, 2027);
const escolaFechamento2027: School = { ...mangueira2027, objetivosTemporada: comObjetivos.objetivosTemporada };
const balanco2027 = ObjetivosService.avaliarBalanco(
  escolaFechamento2027,
  comObjetivos.objetivosTemporada!,
  4
);
const fechamento2027 = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: escolaFechamento2027,
  escolaNovaTemporada: clone(escolaFechamento2027),
  anoFechamento: 2027,
  colocacaoFinal: 4,
  totalConcorrentes: 12,
  balanco: balanco2027
});
ok(fechamento2027.registrado === true, 'primeiro fechamento é registrado');
ok(
  fechamento2027.school.relatorioTemporada?.historico.length === 1,
  'histórico nasce com 1 temporada (save antigo sem o campo)'
);
const snap2027 = fechamento2027.snapshot;
ok(
  snap2027.ano === 2027 && snap2027.divisao === 'especial' && snap2027.escolaId === 'mangueira',
  'retrato guarda ano, divisão e escola'
);
ok(
  snap2027.colocacaoFinal === 4 && snap2027.totalConcorrentes === 12,
  'colocação da apuração registrada entra no retrato (4º de 12)'
);
ok(
  QUESITOS_RELATORIO.length === 9 &&
    QUESITOS_RELATORIO.every((q) => snap2027.atributos[q] === escolaFechamento2027.attributes[q]),
  'os 9 atributos/quesitos do fechamento são registrados'
);
ok(
  snap2027.mediaQuesitos === RelatorioTemporadaService.mediaAtributos(snap2027.atributos),
  `média dos quesitos calculada do retrato (${snap2027.mediaQuesitos})`
);
ok(
  snap2027.moral === 91 && snap2027.caixa === 850_000,
  'moral e caixa/reserva do fechamento registrados'
);
ok(
  snap2027.objetivos?.cumpridos === balanco2027.cumpridos &&
    snap2027.objetivos?.total === balanco2027.total,
  `balanço dos objetivos anexado (${balanco2027.cumpridos} de ${balanco2027.total})`
);

// ------------------------------------------- uma só temporada registrada
console.log('\n2) Uma só temporada: retrato honesto, sem comparação inventada...');
const comparacao1 = fechamento2027.comparacao!;
ok(comparacao1.anterior === null, 'sem temporada anterior para comparar');
ok(
  comparacao1.variacoes.length === 9 &&
    comparacao1.variacoes.every((v) => v.anterior === null && v.delta === null),
  'variações ficam vazias (nada de delta inventado)'
);
ok(
  comparacao1.maiorEvolucao === null && comparacao1.maiorQueda === null,
  'sem maior evolução/queda com um retrato só'
);
ok(
  comparacao1.veredito.includes('Primeiro retrato registrado') &&
    comparacao1.veredito.includes('próximo fechamento'),
  'veredito diz honestamente que a comparação nasce no próximo fechamento'
);

// ------------------------------------------------- comparação ano a ano
console.log('\n3) Segundo fechamento (2028) e comparação ano a ano...');
const escolaFechamento2028: School = {
  ...fechamento2027.school,
  budget: 1_020_000,
  fanBaseMorale: 94,
  attributes: {
    bateria: 99, comissaoDeFrente: 93, evolucao: 93, harmonia: 95, enredo: 94,
    fantasias: 92, alegorias: 87, sambaEnredo: 96, mestreSalaPortaBandeira: 93
  }
};
const fechamento2028 = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: escolaFechamento2028,
  escolaNovaTemporada: clone(escolaFechamento2028),
  anoFechamento: 2028,
  colocacaoFinal: 2,
  totalConcorrentes: 12,
  balanco: { ...balanco2027, ano: 2028, cumpridos: 3, total: 4 }
});
ok(fechamento2028.registrado === true, 'segundo fechamento é registrado');
const historico2 = fechamento2028.school.relatorioTemporada!.historico;
ok(
  historico2.length === 2 && historico2[0].ano === 2028 && historico2[1].ano === 2027,
  'histórico guarda as duas temporadas, mais recente primeiro'
);
const comparacao2 = fechamento2028.comparacao!;
ok(
  comparacao2.atual.ano === 2028 && comparacao2.anterior?.ano === 2027,
  'comparação é 2028 contra 2027'
);
const variacao = (q: string) => comparacao2.variacoes.find((v) => v.quesito === q)!;
ok(
  variacao('bateria').anterior === 94 && variacao('bateria').atual === 99 && variacao('bateria').delta === 5,
  'variação da Bateria: 94 → 99 (+5)'
);
ok(
  variacao('alegorias').delta === -4 && variacao('evolucao').delta === 0,
  'variações de Alegorias (−4) e Evolução (0) corretas'
);
ok(
  comparacao2.maiorEvolucao?.quesito === 'bateria' && comparacao2.maiorEvolucao.delta === 5,
  'maior evolução é a Bateria (+5)'
);
ok(
  comparacao2.maiorQueda?.quesito === 'alegorias' && comparacao2.maiorQueda.delta === -4,
  'maior queda é Alegorias e Adereços (−4)'
);
ok(
  comparacao2.moralDelta === 3 && comparacao2.caixaDelta === 170_000,
  'deltas de moral (+3) e caixa (+R$ 170.000) corretos'
);
ok(
  comparacao2.mediaDelta !== null &&
    Math.abs(comparacao2.mediaDelta - (comparacao2.atual.mediaQuesitos - comparacao2.anterior!.mediaQuesitos)) < 0.11,
  `delta da média dos quesitos consistente (${comparacao2.mediaDelta})`
);
ok(
  comparacao2.veredito.includes('Bateria') &&
    comparacao2.veredito.includes('Alegorias') &&
    comparacao2.veredito.includes('2º de 12'),
  'veredito cita maior evolução, maior queda e colocação registrada'
);
console.log(`   Exemplo gerado — Mangueira: ${comparacao2.veredito}`);
console.log(
  '   Quesitos 2027 → 2028:',
  comparacao2.variacoes
    .map((v) => `${v.label} ${v.anterior}→${v.atual} (${RelatorioTemporadaService.formatarDelta(v.delta)})`)
    .join(' | ')
);

// ---------------------------------------------------- sem apuração registrada
console.log('\n4) Fechamento sem apuração registrada...');
const semApuracao = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: { ...porId('mangueira'), budget: 500_000, fanBaseMorale: 88 },
  escolaNovaTemporada: porId('mangueira'),
  anoFechamento: 2027,
  colocacaoFinal: null,
  totalConcorrentes: 12,
  balanco: null
});
ok(
  semApuracao.snapshot.colocacaoFinal === null && semApuracao.snapshot.totalConcorrentes === null,
  'sem apuração, colocação e total ficam null (nada inventado)'
);
ok(semApuracao.snapshot.objetivos === null, 'sem balanço de objetivos, o resumo fica null');
ok(
  semApuracao.comparacao!.veredito.includes('sem apuração registrada'),
  'veredito assume que não houve apuração registrada'
);

// ------------------------------------------------------- limite de histórico
console.log('\n5) Limite de histórico (últimas 5 temporadas)...');
let escolaLimite = porId('mangueira');
delete (escolaLimite as Partial<School>).relatorioTemporada;
for (let ano = 2027; ano <= 2033; ano++) {
  const resultado = RelatorioTemporadaService.registrarFechamento({
    escolaFechamento: escolaLimite,
    escolaNovaTemporada: clone(escolaLimite),
    anoFechamento: ano,
    colocacaoFinal: null,
    balanco: null
  });
  escolaLimite = resultado.school;
}
const historicoLimite = escolaLimite.relatorioTemporada!.historico;
ok(
  RELATORIO_HISTORICO_MAX === 5 && historicoLimite.length === 5,
  '7 fechamentos guardam só as últimas 5 temporadas'
);
ok(
  historicoLimite[0].ano === 2033 && historicoLimite[4].ano === 2029,
  'as temporadas mais antigas saem do histórico (2033 até 2029)'
);

// --------------------------------------------- save antigo e estado corrompido
console.log('\n6) Save antigo e estado corrompido...');
ok(
  RelatorioTemporadaService.normalizeState(undefined).historico.length === 0 &&
    RelatorioTemporadaService.comparar(undefined) === null,
  'save sem o campo normaliza para histórico vazio, sem comparação'
);
ok(
  RelatorioTemporadaService.normalizeState({ historico: 'lixo' }).historico.length === 0 &&
    RelatorioTemporadaService.normalizeState('lixo').historico.length === 0 &&
    RelatorioTemporadaService.normalizeState(null).historico.length === 0,
  'estado corrompido é descartado sem quebrar'
);
const corrompidoParcial = {
  historico: [
    null,
    'lixo',
    { ano: 'x', escolaId: 'mangueira' },
    { ...snap2027, mediaQuesitos: 1 }, // média adulterada deve ser recalculada
    { ...snap2027 }, // duplicado do mesmo ano/escola
    { ...snap2027, ano: 2026, atributos: { bateria: 90 } } // quesitos faltando
  ]
};
const normalizado = RelatorioTemporadaService.normalizeState(corrompidoParcial);
ok(
  normalizado.historico.length === 1 && normalizado.historico[0].ano === 2027,
  'entradas inválidas e duplicadas são descartadas; a válida é preservada'
);
ok(
  normalizado.historico[0].mediaQuesitos === snap2027.mediaQuesitos,
  'média adulterada no save é recalculada dos atributos'
);
const escolaCorrompida: School = {
  ...porId('mangueira'),
  relatorioTemporada: { historico: 'lixo' } as never
};
const aposCorrompido = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: escolaCorrompida,
  escolaNovaTemporada: clone(escolaCorrompida),
  anoFechamento: 2027,
  colocacaoFinal: null,
  balanco: null
});
ok(
  aposCorrompido.registrado && aposCorrompido.school.relatorioTemporada!.historico.length === 1,
  'fechamento após estado corrompido regenera o histórico e registra'
);

// ------------------------------------------- determinismo e idempotência
console.log('\n7) Determinismo e idempotência...');
const snapshotA = RelatorioTemporadaService.criarSnapshot({
  school: escolaFechamento2027,
  ano: 2027,
  colocacaoFinal: 4,
  totalConcorrentes: 12,
  balanco: balanco2027
});
const snapshotB = RelatorioTemporadaService.criarSnapshot({
  school: escolaFechamento2027,
  ano: 2027,
  colocacaoFinal: 4,
  totalConcorrentes: 12,
  balanco: balanco2027
});
ok(
  JSON.stringify(snapshotA) === JSON.stringify(snapshotB),
  'mesma escola e mesmo fechamento geram o mesmo retrato (determinístico)'
);
ok(
  JSON.stringify(RelatorioTemporadaService.comparar(fechamento2028.school.relatorioTemporada, 'mangueira')) ===
    JSON.stringify(comparacao2),
  'comparação repetida gera o mesmo resultado, veredito incluído'
);
const refechamento = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: {
    ...escolaFechamento2028,
    budget: 1,
    attributes: { ...escolaFechamento2028.attributes, bateria: 60 }
  },
  escolaNovaTemporada: clone(fechamento2028.school),
  anoFechamento: 2028,
  colocacaoFinal: 12,
  totalConcorrentes: 12,
  balanco: null
});
ok(refechamento.registrado === false, 'fechar 2028 de novo não registra duplicado');
ok(
  refechamento.school.relatorioTemporada!.historico.length === 2 &&
    refechamento.school.relatorioTemporada!.historico[0].atributos.bateria === 99 &&
    refechamento.school.relatorioTemporada!.historico[0].colocacaoFinal === 2,
  'o primeiro retrato de 2028 é preservado (idempotente)'
);
ok(
  RelatorioTemporadaService.comparar(fechamento2028.school.relatorioTemporada, 'outra_escola') === null,
  'comparação filtra pela escola (retrato de outra escola não vaza)'
);

// ------------------------------------------------- roundtrip JSON do save
console.log('\n8) Roundtrip JSON do save...');
const escolaSalva: School = JSON.parse(JSON.stringify(fechamento2028.school));
ok(
  escolaSalva.relatorioTemporada?.historico.length === 2,
  'histórico sobrevive ao roundtrip JSON do save'
);
ok(
  JSON.stringify(
    RelatorioTemporadaService.comparar(escolaSalva.relatorioTemporada, 'mangueira')
  ) === JSON.stringify(comparacao2),
  'comparação após recarregar o save é idêntica (veredito incluído)'
);
const fechamentoAposReload = RelatorioTemporadaService.registrarFechamento({
  escolaFechamento: escolaSalva,
  escolaNovaTemporada: clone(escolaSalva),
  anoFechamento: 2029,
  colocacaoFinal: null,
  balanco: null
});
ok(
  fechamentoAposReload.registrado &&
    fechamentoAposReload.school.relatorioTemporada!.historico.length === 3 &&
    fechamentoAposReload.comparacao?.anterior?.ano === 2028,
  'fechamento seguinte ao reload compara contra 2028, sem apuração inventada'
);

console.log(`\n✅ ${passed} verificações passaram.`);
