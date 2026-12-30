/**
 * Testes dos Objetivos da Temporada (ciclo G4 — portado do Ciclo 6 da linha Rio)
 * Execução: npm run test-objetivos  (ou: npx tsx test-objetivos.ts)
 *
 * Cobre: geração calibrada (escola forte, escola fraca e escola da Série
 * Bronze, todas do Rio), progresso honesto, balanço determinístico com
 * consequência leve de moral, colocação só com apuração completa,
 * compatibilidade com save antigo/corrompido e regra do guia da primeira
 * temporada (dispensa persistida, veterano não vê).
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { School, SchoolParadeScores } from './src/types/carnaval';
import { ObjetivosService } from './src/services/objetivosService';

let passed = 0;
function ok(condicao: boolean, mensagem: string) {
  assert.ok(condicao, mensagem);
  passed++;
  console.log(`  ✓ ${mensagem}`);
}

const clone = (s: School): School => JSON.parse(JSON.stringify(s));
const porId = (id: string) => clone(INITIAL_SCHOOLS.find((s) => s.id === id)!);

console.log('=== Testes dos Objetivos da Temporada ===\n');

// ---------------------------------------------------------- geração Rio
console.log('1) Geração calibrada — escola forte do Rio (Mangueira)...');
const mangueira = porId('mangueira');
const objetivosMangueira = ObjetivosService.gerarObjetivos(mangueira, INITIAL_SCHOOLS, 2027);
ok(objetivosMangueira.length === 4, 'gera 4 objetivos');
ok(
  new Set(objetivosMangueira.map((o) => o.tipo)).size === 4,
  'um de cada tipo (posição, caixa, moral, quesito)'
);
const posMangueira = objetivosMangueira.find((o) => o.tipo === 'posicao')!;
ok(posMangueira.totalConcorrentes === 12, 'concorrentes = 12 do Grupo Especial');
ok(
  posMangueira.meta === posMangueira.valorInicial - 1 && posMangueira.meta <= 6,
  `escola forte mira um degrau acima da projeção, dentro do G6 (meta ${posMangueira.meta}º, projeção ${posMangueira.valorInicial}º)`
);
const caixaMangueira = objetivosMangueira.find((o) => o.tipo === 'caixa')!;
ok(
  caixaMangueira.meta > 0 && caixaMangueira.meta < mangueira.budget * 0.3,
  `reserva de caixa proporcional ao orçamento (R$ ${caixaMangueira.meta.toLocaleString('pt-BR')})`
);
const moralMangueira = objetivosMangueira.find((o) => o.tipo === 'moral')!;
ok(
  moralMangueira.meta <= mangueira.fanBaseMorale && moralMangueira.meta >= 85,
  `moral já alta vira meta de manutenção (${moralMangueira.meta} pts)`
);
const quesitoMangueira = objetivosMangueira.find((o) => o.tipo === 'quesito')!;
ok(
  quesitoMangueira.quesito === 'comissaoDeFrente' && quesitoMangueira.meta === 95,
  'quesito a desenvolver é o mais fraco (Comissão de Frente 92 -> 95)'
);
ok(
  JSON.stringify(ObjetivosService.gerarObjetivos(mangueira, INITIAL_SCHOOLS, 2027)) ===
    JSON.stringify(objetivosMangueira),
  'geração determinística (mesma escola, mesmas metas)'
);

// -------------------------------------------------------- geração fraca
console.log('\n2) Geração calibrada — escola fraca...');
const avaliacao = INITIAL_SCHOOLS.filter((s) => s.division === 'avaliacao');
const maisFraca = clone(
  [...avaliacao].sort((a, b) => ObjetivosService.forca(a) - ObjetivosService.forca(b))[0]
);
const objetivosFraca = ObjetivosService.gerarObjetivos(maisFraca, INITIAL_SCHOOLS, 2027);
const posFraca = objetivosFraca.find((o) => o.tipo === 'posicao')!;
ok(
  posFraca.meta > posMangueira.meta && posFraca.meta >= (posFraca.totalConcorrentes || 0) - 1,
  `escola fraca mira fugir da lanterna (meta ${posFraca.meta}º de ${posFraca.totalConcorrentes})`
);
ok(
  objetivosFraca.find((o) => o.tipo === 'caixa')!.meta >= 25_000,
  'reserva mínima respeitada mesmo com orçamento curto'
);

// ----------------------------------------------------- geração Bronze
console.log('\n3) Geração calibrada — escola da Série Bronze...');
const bronzeTeste: School = {
  ...porId('mangueira'),
  id: 'escola_bronze_teste',
  shortName: 'Bronze Teste',
  division: 'bronze',
  budget: 420_000,
  fanBaseMorale: 85,
  attributes: {
    bateria: 87, comissaoDeFrente: 82, evolucao: 83, harmonia: 84, enredo: 85,
    fantasias: 81, alegorias: 78, sambaEnredo: 86, mestreSalaPortaBandeira: 82
  }
};
const objetivosBronzeTeste = ObjetivosService.gerarObjetivos(bronzeTeste, INITIAL_SCHOOLS, 2027);
const posBronzeTeste = objetivosBronzeTeste.find((o) => o.tipo === 'posicao')!;
ok(
  posBronzeTeste.totalConcorrentes === INITIAL_SCHOOLS.filter((s) => s.division === 'bronze' && !s.isInactive && !s.inactive).length + 1,
  'concorrentes = escolas ativas da Série Bronze do Rio'
);
ok(
  posBronzeTeste.descricao.includes('Série Bronze'),
  'texto de posição cita a divisão do Rio'
);
ok(
  objetivosBronzeTeste.find((o) => o.tipo === 'quesito')!.quesito === 'alegorias',
  'quesito a desenvolver é Alegorias (78, o mais fraco)'
);
ok(
  objetivosBronzeTeste.find((o) => o.tipo === 'caixa')!.meta === 50_000,
  'reserva calibrada ao orçamento (R$ 50 mil)'
);
console.log(
  '   Objetivos da escola Bronze:',
  objetivosBronzeTeste.map((o) => `${o.titulo} [meta ${ObjetivosService.formatarValor(o, o.meta)}]`).join(' | ')
);
console.log(
  '   Objetivos da Mangueira:',
  objetivosMangueira.map((o) => `${o.titulo} [meta ${ObjetivosService.formatarValor(o, o.meta)}]`).join(' | ')
);

// ------------------------------------------------------------- progresso
console.log('\n4) Progresso honesto durante a temporada...');
const stateBronzeTeste = ObjetivosService.ensureObjetivos(bronzeTeste, INITIAL_SCHOOLS, 2027)
  .objetivosTemporada!;
const progresso = ObjetivosService.progresso(bronzeTeste, INITIAL_SCHOOLS, stateBronzeTeste);
ok(progresso.length === 4, 'progresso para os 4 objetivos');
const progPosicao = progresso.find((p) => p.objetivo.tipo === 'posicao')!;
ok(
  progPosicao.estado === 'no_ritmo' || progPosicao.estado === 'em_andamento' || progPosicao.estado === 'em_risco',
  'posição é projeção (nunca "cumprido" antes da apuração)'
);
ok(
  progPosicao.rotuloAtual.includes('Projeção atual'),
  'rótulo deixa claro que é projeção, não promessa'
);
const bronzeTesteSemCaixa = { ...bronzeTeste, budget: 1_000 };
const progCaixa = ObjetivosService.progresso(bronzeTesteSemCaixa, INITIAL_SCHOOLS, stateBronzeTeste).find(
  (p) => p.objetivo.tipo === 'caixa'
)!;
ok(progCaixa.estado === 'em_risco', 'caixa muito abaixo da reserva = em risco');
const bronzeTesteRica = { ...bronzeTeste, budget: 900_000, fanBaseMorale: 99 };
const progRica = ObjetivosService.progresso(bronzeTesteRica, INITIAL_SCHOOLS, stateBronzeTeste);
ok(
  progRica.find((p) => p.objetivo.tipo === 'caixa')!.estado === 'cumprido' &&
    progRica.find((p) => p.objetivo.tipo === 'moral')!.estado === 'cumprido',
  'caixa e moral acima da meta = cumprido por enquanto'
);

// --------------------------------------------------------------- balanço
console.log('\n5) Balanço de fim de temporada...');
const fechamentoBom: School = {
  ...bronzeTeste,
  objetivosTemporada: stateBronzeTeste,
  budget: 120_000,
  fanBaseMorale: 95,
  attributes: { ...bronzeTeste.attributes, alegorias: 85 }
};
const balancoBom = ObjetivosService.avaliarBalanco(fechamentoBom, stateBronzeTeste, 1);
ok(balancoBom.cumpridos === 4 && balancoBom.total === 4, 'temporada perfeita cumpre 4 de 4');
ok(balancoBom.moralDelta === 4, 'consequência leve: moral +4 na temporada seguinte');

const fechamentoRuim: School = {
  ...bronzeTeste,
  budget: 0,
  fanBaseMorale: 60,
  attributes: { ...bronzeTeste.attributes, alegorias: 70 }
};
const balancoRuim = ObjetivosService.avaliarBalanco(fechamentoRuim, stateBronzeTeste, 6);
ok(balancoRuim.cumpridos === 0, 'temporada ruim não cumpre nenhum');
ok(balancoRuim.moralDelta === -3, 'consequência leve: moral -3 (sem punição desproporcional)');

const balancoSemApuracao = ObjetivosService.avaliarBalanco(fechamentoBom, stateBronzeTeste, null);
ok(
  balancoSemApuracao.total === 3 &&
    balancoSemApuracao.resultados.find((r) => r.tipo === 'posicao')!.cumprido === null,
  'sem apuração registrada, posição não é avaliada (nada simulado)'
);

// ------------------------------------------- colocação só com notas reais
console.log('\n6) Colocação a partir das notas...');
const concorrentesBronze = [bronzeTeste, ...INITIAL_SCHOOLS.filter((s) => s.division === 'bronze' && !s.isInactive && !s.inactive)];
const nota = (schoolId: string, finalScore: number): SchoolParadeScores =>
  ({ schoolId, finalScore } as SchoolParadeScores);
const notasCompletas = concorrentesBronze.map((s, i) => nota(s.id, 270 - i * 0.5));
const colocacao = ObjetivosService.colocacaoPorNotas(bronzeTeste, INITIAL_SCHOOLS, notasCompletas);
ok(
  colocacao === concorrentesBronze.findIndex((s) => s.id === bronzeTeste.id) + 1,
  `colocação calculada entre as concorrentes da divisão (${colocacao}º)`
);
ok(
  ObjetivosService.colocacaoPorNotas(bronzeTeste, INITIAL_SCHOOLS, notasCompletas.slice(0, 3)) === null,
  'notas parciais não geram colocação inventada'
);

// ---------------------------------------------- fechar e abrir temporada
console.log('\n7) Fechar temporada e abrir a seguinte...');
const novaTemporada: School = { ...fechamentoBom, fanBaseMorale: 97 };
const { school: bronzeTeste2028, balanco } = ObjetivosService.fecharEAbrirTemporada(
  fechamentoBom,
  novaTemporada,
  INITIAL_SCHOOLS,
  2028,
  1
);
ok(balanco?.ano === 2027 && balanco.cumpridos === 4, 'balanço de 2027 registrado');
ok(bronzeTeste2028.fanBaseMorale === 100, 'moral +4 aplicada com teto de 100');
ok(
  bronzeTeste2028.objetivosTemporada?.ano === 2028 &&
    bronzeTeste2028.objetivosTemporada.objetivos.length === 4,
  'objetivos de 2028 gerados na abertura'
);
ok(
  bronzeTeste2028.objetivosTemporada?.balancoAnterior?.ano === 2027 &&
    bronzeTeste2028.objetivosTemporada?.historicoBalancos?.length === 1,
  'balanço anterior visível no painel e guardado no histórico'
);

// ------------------------------------------------------- save antigo etc
console.log('\n8) Save antigo e estado corrompido...');
const escolaSaveAntigo = porId('mangueira');
delete (escolaSaveAntigo as Partial<School>).objetivosTemporada;
const comObjetivos = ObjetivosService.ensureObjetivos(escolaSaveAntigo, INITIAL_SCHOOLS, 2027);
ok(
  comObjetivos.objetivosTemporada?.ano === 2027 &&
    comObjetivos.objetivosTemporada.objetivos.length === 4,
  'save sem o campo gera objetivos na leitura'
);
ok(
  ObjetivosService.ensureObjetivos(comObjetivos, INITIAL_SCHOOLS, 2027) === comObjetivos,
  'ensure é idempotente no mesmo ano (não regenera à toa)'
);
ok(ObjetivosService.normalizeState(undefined) === null, 'estado ausente normaliza para null');
ok(
  ObjetivosService.normalizeState({ ano: 'x', objetivos: 'y' }) === null,
  'estado corrompido normaliza para null'
);
const corrompido = {
  ...escolaSaveAntigo,
  objetivosTemporada: { ano: 2027, objetivos: [{ id: 1 }, null, 'lixo'] } as never
};
ok(
  ObjetivosService.ensureObjetivos(corrompido, INITIAL_SCHOOLS, 2027).objetivosTemporada
    ?.objetivos.length === 4,
  'objetivos corrompidos são regenerados sem quebrar'
);

// ------------------------------------------------------------------ guia
console.log('\n9) Guia da primeira temporada...');
ok(
  ObjetivosService.deveMostrarGuia({
    state: stateBronzeTeste,
    anoAtual: 2027,
    jaFechouTemporadaJogavel: false,
    decisoesTomadas: 0
  }) === true,
  'primeira temporada vê o guia'
);
const stateDispensado = { ...stateBronzeTeste, guiaPrimeiraTemporadaDispensado: true };
ok(
  ObjetivosService.deveMostrarGuia({
    state: stateDispensado,
    anoAtual: 2027,
    jaFechouTemporadaJogavel: false,
    decisoesTomadas: 0
  }) === false,
  'guia dispensado não volta'
);
ok(
  ObjetivosService.deveMostrarGuia({
    state: stateBronzeTeste,
    anoAtual: 2028,
    jaFechouTemporadaJogavel: true,
    decisoesTomadas: 5
  }) === false,
  'veterano (já fechou temporada) não vê o guia'
);
ok(
  ObjetivosService.deveMostrarGuia({
    state: null,
    anoAtual: 2030,
    jaFechouTemporadaJogavel: false,
    decisoesTomadas: 12
  }) === false,
  'save antigo avançado sem estado não recebe guia intrusivo'
);
// Dispensa persiste ao fechar/abrir temporada
const { school: aposDispensa } = ObjetivosService.fecharEAbrirTemporada(
  { ...fechamentoBom, objetivosTemporada: stateDispensado },
  novaTemporada,
  INITIAL_SCHOOLS,
  2028,
  2
);
ok(
  aposDispensa.objetivosTemporada?.guiaPrimeiraTemporadaDispensado === true,
  'dispensa do guia persiste entre temporadas'
);

// ------------------------------------- roundtrip de save (JSON) — G4
console.log('\n10) Roundtrip de save (JSON) preserva objetivos e balanço...');
const escolaComEstado: School = {
  ...bronzeTeste2028,
  objetivosTemporada: { ...bronzeTeste2028.objetivosTemporada!, guiaPrimeiraTemporadaDispensado: true }
};
const restaurada: School = JSON.parse(JSON.stringify(escolaComEstado));
const stateRestaurado = ObjetivosService.normalizeState(restaurada.objetivosTemporada);
ok(
  stateRestaurado?.ano === 2028 &&
    stateRestaurado.objetivos.length === 4 &&
    stateRestaurado.balancoAnterior?.ano === 2027 &&
    stateRestaurado.guiaPrimeiraTemporadaDispensado === true,
  'estado sobrevive ao roundtrip JSON do save (metas, balanço, dispensa)'
);
ok(
  ObjetivosService.ensureObjetivos(restaurada, INITIAL_SCHOOLS, 2028) === restaurada,
  'save restaurado no mesmo ano não regenera metas'
);
ok(
  ObjetivosService.progresso(restaurada, INITIAL_SCHOOLS, stateRestaurado!).length === 4,
  'progresso calculável a partir do save restaurado'
);

console.log(`\n✅ ${passed} verificações passaram.`);
