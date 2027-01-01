/**
 * Testes do Desenvolvimento por Quesito estilo F1 Manager (ciclo G10)
 * Execução: bun run test-desenvolvimento-quesitos
 *
 * Régua: capacidade limitada (4 pontos, máx. 2/quesito), custo mensal
 * escalado por divisão (~11% da receita conhecida mediana no plano
 * cheio de temporada, medido no motor G6/G7), retorno decrescente perto
 * do teto, custo de oportunidade (fora de foco não avança; negligência
 * prolongada enferruja quem está alto, com teto leve), cobrança mensal
 * idempotente, save antigo/corrompido, preview = realizado e critérios
 * de balanceamento do G7 intactos sem plano.
 */
import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { DivisionId, School } from './src/types/carnaval';
import {
  CAPACIDADE_PONTOS_DESENVOLVIMENTO,
  CUSTO_PONTO_MES_DESENVOLVIMENTO,
  DesenvolvimentoQuesitosService,
  estadoDesenvolvimento,
  normalizarDesenvolvimento,
  sanitizarAlocacao,
  totalPontosAlocacao
} from './src/services/desenvolvimentoQuesitosService';
import { SaudeFinanceiraService, formatarReais } from './src/services/saudeFinanceiraService';
import { DemonstrativoFinanceiroService } from './src/services/demonstrativoFinanceiroService';

let passed = 0;
function ok(condicao: boolean, mensagem: string) {
  assert.ok(condicao, mensagem);
  passed++;
  console.log(`  ✓ ${mensagem}`);
}
const clone = (s: School): School => JSON.parse(JSON.stringify(s));
const escolas = DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(
  INITIAL_SCHOOLS.map(clone),
  2027
).filter((s) => !s.isInactive && !s.inactive);
const viradouro = escolas.find((s) => s.name.includes('Viradouro'))!;
const arame = escolas.find((s) => s.name.includes('Arame de Ricardo'))!;
const DIVISOES: DivisionId[] = ['especial', 'ouro', 'prata', 'bronze', 'avaliacao'];
const mediana = (valores: number[]) => {
  const s = [...valores].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const ctxMarco = { ano: 2027, mes: 'marco' as const };

console.log('=== Capacidade e alocação ===');
ok(
  totalPontosAlocacao(sanitizarAlocacao({ bateria: 9, harmonia: 9, enredo: 9 })) ===
    CAPACIDADE_PONTOS_DESENVOLVIMENTO,
  'alocação acima da capacidade é cortada para 4 pontos'
);
ok(
  sanitizarAlocacao({ bateria: 9 }).bateria === 2,
  'máximo de 2 pontos por quesito'
);
ok(
  totalPontosAlocacao(
    sanitizarAlocacao({ bateria: -1, harmonia: Number.NaN, enredo: 1.9 } as never)
  ) === 1,
  'negativo/NaN fora, fração arredonda para baixo'
);

console.log('\n=== Custo escalado por divisão (régua G6/G7) ===');
for (let i = 0; i < DIVISOES.length - 1; i++) {
  ok(
    CUSTO_PONTO_MES_DESENVOLVIMENTO[DIVISOES[i]] >
      CUSTO_PONTO_MES_DESENVOLVIMENTO[DIVISOES[i + 1]],
    `hierarquia de custo: ${DIVISOES[i]} > ${DIVISOES[i + 1]}`
  );
}
for (const divisao of DIVISOES) {
  const resultados = escolas
    .filter((s) => s.division === divisao)
    .map((s) => SaudeFinanceiraService.calcular(s, { ...ctxMarco, allSchools: escolas }));
  const receitaMediana = mediana(resultados.map((r) => r.receitaAnualConhecida));
  const projecaoMediana = mediana(resultados.map((r) => r.projecaoFevereiro));
  const planoCheioTemporada = CUSTO_PONTO_MES_DESENVOLVIMENTO[divisao] * 4 * 11;
  const meioPlanoTemporada = CUSTO_PONTO_MES_DESENVOLVIMENTO[divisao] * 2 * 11;
  const pctReceita = (planoCheioTemporada / receitaMediana) * 100;
  ok(
    pctReceita >= 8 && pctReceita <= 15,
    `${divisao}: plano cheio de temporada ${formatarReais(planoCheioTemporada)} = ${pctReceita.toFixed(1)}% da receita conhecida mediana`
  );
  ok(
    meioPlanoTemporada < projecaoMediana,
    `${divisao}: meio plano (${formatarReais(meioPlanoTemporada)}) cabe na folga mediana de fevereiro (${formatarReais(projecaoMediana)})`
  );
  // Critérios G7 sem plano: projeção mediana positiva em todas, acesso apertado.
  ok(projecaoMediana > 0, `${divisao}: projeção mediana de fevereiro segue positiva sem plano (G7)`);
}

console.log('\n=== Retorno decrescente ===');
const g = DesenvolvimentoQuesitosService.ganhoMensalEsperado;
ok(g(70, 2) > g(85, 2) && g(85, 2) > g(95, 2) && g(95, 2) > g(98, 2) && g(98, 2) > 0,
  `ganho/mês com 2 pontos cai perto do teto: 70→${g(70, 2).toFixed(2)}, 85→${g(85, 2).toFixed(2)}, 95→${g(95, 2).toFixed(2)}, 98→${g(98, 2).toFixed(2)}`);
ok(Math.abs(g(80, 2) - 2 * g(80, 1)) < 1e-9, '2 pontos rendem o dobro de 1 no mesmo quesito');
ok(g(99, 2) === 0 && g(80, 0) === 0, 'teto 99 e fora de foco não rendem');

console.log('\n=== Temporada completa: preview = realizado (Especial e Bronze) ===');
for (const [escola, plano] of [
  [viradouro, { bateria: 2, sambaEnredo: 2 }],
  [arame, { alegorias: 2, fantasias: 2 }]
] as const) {
  const comPlano = DesenvolvimentoQuesitosService.definirAlocacao(clone(escola), plano, ctxMarco);
  const preview = DesenvolvimentoQuesitosService.preview(comPlano, plano, ctxMarco);
  const resultado = DesenvolvimentoQuesitosService.processarAvanco(
    comPlano, 2027, 'marco', 'fevereiro'
  );
  const final = resultado.updatedSchool;
  ok(resultado.mesesProcessados.length === 11, `${escola.name}: 11 meses processados (março–janeiro)`);
  ok(
    resultado.custoTotal === preview.custoRestanteTemporada &&
      final.budget === escola.budget - preview.custoRestanteTemporada,
    `${escola.name}: custo da temporada ${formatarReais(resultado.custoTotal)} = preview`
  );
  ok(
    preview.porQuesito.every((l) => final.attributes[l.quesito] === l.projetadoFevereiro),
    `${escola.name}: atributos finais = projeção do preview nos 9 quesitos`
  );
  const ganhos = Object.entries(estadoDesenvolvimento(final).ganhoTemporada)
    .map(([q, v]) => `${q} +${v}`).join(', ');
  console.log(
    `    ${escola.name} (${escola.division}): ${formatarReais(preview.custoMensal)}/mês, ` +
    `temporada ${formatarReais(resultado.custoTotal)}, ganhos ${ganhos || 'nenhum'}, ` +
    `caixa ${formatarReais(escola.budget)} → ${formatarReais(final.budget)}`
  );
}
const arameFinal = DesenvolvimentoQuesitosService.processarAvanco(
  DesenvolvimentoQuesitosService.definirAlocacao(clone(arame), { alegorias: 2, fantasias: 2 }, ctxMarco),
  2027, 'marco', 'fevereiro'
).updatedSchool;
ok(
  arameFinal.attributes.alegorias > arame.attributes.alegorias &&
    arameFinal.attributes.fantasias > arame.attributes.fantasias,
  `Bronze: foco sobe o atributo que apuração/objetivos leem (Alegorias ${arame.attributes.alegorias}→${arameFinal.attributes.alegorias}, Fantasias ${arame.attributes.fantasias}→${arameFinal.attributes.fantasias})`
);
ok(
  arameFinal.attributes.bateria === arame.attributes.bateria,
  'fora de foco não avança (Bateria do Arame parada na temporada)'
);

console.log('\n=== Custo de oportunidade e negligência ===');
// Viradouro: tudo acima de 75; plano fixo 2+2 enferruja os outros 7.
const virPlano = DesenvolvimentoQuesitosService.definirAlocacao(
  clone(viradouro), { bateria: 2, sambaEnredo: 2 }, ctxMarco
);
const virAno1 = DesenvolvimentoQuesitosService.processarAvanco(virPlano, 2027, 'marco', 'fevereiro').updatedSchool;
const estadoAno1 = estadoDesenvolvimento(virAno1);
ok(
  (estadoAno1.progresso.harmonia ?? 0) < -0.5 &&
    virAno1.attributes.harmonia === viradouro.attributes.harmonia,
  `1ª temporada de negligência: erosão acumulada (${(estadoAno1.progresso.harmonia ?? 0).toFixed(2)}) sem derrubar o ponto ainda`
);
const virAno2 = DesenvolvimentoQuesitosService.processarAvanco(virAno1, 2028, 'marco', 'fevereiro').updatedSchool;
ok(
  virAno2.attributes.harmonia === viradouro.attributes.harmonia - 1 &&
    estadoDesenvolvimento(virAno2).perdaTemporada.harmonia === 1,
  '2ª temporada seguida sem foco: Harmonia perde 1 ponto (teto da temporada)'
);
// Rodar o foco a cada 3 meses evita erosão.
let rotacao = clone(viradouro);
const planosRotacao = [
  { bateria: 1, harmonia: 1, evolucao: 1, enredo: 1 },
  { comissaoDeFrente: 1, fantasias: 1, alegorias: 1, sambaEnredo: 1 },
  { mestreSalaPortaBandeira: 1, bateria: 1, harmonia: 1, evolucao: 1 },
  { enredo: 1, comissaoDeFrente: 1, fantasias: 1, alegorias: 1 }
] as const;
const marcosRotacao = [
  ['marco', 'junho'], ['junho', 'setembro'], ['setembro', 'dezembro'], ['dezembro', 'fevereiro']
] as const;
planosRotacao.forEach((plano, i) => {
  rotacao = DesenvolvimentoQuesitosService.definirAlocacao(rotacao, plano, {
    ano: 2027, mes: marcosRotacao[i][0]
  });
  rotacao = DesenvolvimentoQuesitosService.processarAvanco(
    rotacao, 2027, marcosRotacao[i][0], marcosRotacao[i][1]
  ).updatedSchool;
});
ok(
  Object.values(estadoDesenvolvimento(rotacao).progresso).every((v) => (v ?? 0) >= 0),
  'rodar o foco a cada 3 meses: nenhuma erosão na temporada'
);
// Quesito baixo não enferruja; sem plano, nada acontece.
const arameBaixo = clone(arame);
arameBaixo.attributes.harmonia = 70;
const baixoFinal = DesenvolvimentoQuesitosService.processarAvanco(
  DesenvolvimentoQuesitosService.definirAlocacao(arameBaixo, { bateria: 2, enredo: 2 }, ctxMarco),
  2027, 'marco', 'fevereiro'
).updatedSchool;
ok(
  baixoFinal.attributes.harmonia === 70 &&
    (estadoDesenvolvimento(baixoFinal).progresso.harmonia ?? 0) === 0,
  'quesito até 75 não enferruja (manutenção é de elite)'
);
const semPlano = DesenvolvimentoQuesitosService.processarAvanco(clone(arame), 2027, 'marco', 'fevereiro');
ok(
  semPlano.custoTotal === 0 &&
    semPlano.updatedSchool.budget === arame.budget &&
    JSON.stringify(semPlano.updatedSchool.attributes) === JSON.stringify(arame.attributes),
  'sem plano (save antigo): temporada inteira sem custo, sem ganho, sem negligência'
);

console.log('\n=== Cobrança mensal, idempotência e caixa ===');
const aramePlano = DesenvolvimentoQuesitosService.definirAlocacao(
  clone(arame), { alegorias: 2, fantasias: 2 }, ctxMarco
);
const umMes = DesenvolvimentoQuesitosService.processarAvanco(aramePlano, 2027, 'marco', 'abril');
ok(
  umMes.mesesProcessados.length === 1 && umMes.custoTotal === 4000,
  'avanço de 1 mês cobra 1 mês (Bronze plano cheio: R$ 4.000)'
);
const repetido = DesenvolvimentoQuesitosService.processarAvanco(
  umMes.updatedSchool, 2027, 'marco', 'abril'
);
ok(
  repetido.mesesProcessados.length === 0 && repetido.custoTotal === 0 &&
    repetido.updatedSchool.budget === umMes.updatedSchool.budget,
  'repetir o mesmo avanço não cobra de novo'
);
const recarregado: School = JSON.parse(JSON.stringify(umMes.updatedSchool));
const aposReload = DesenvolvimentoQuesitosService.processarAvanco(recarregado, 2027, 'marco', 'maio');
ok(
  aposReload.mesesProcessados.length === 1 && aposReload.custoTotal === 4000,
  'após roundtrip do save, só o mês novo (abril) é cobrado'
);
const multi = DesenvolvimentoQuesitosService.processarAvanco(aramePlano, 2027, 'marco', 'junho');
ok(multi.mesesProcessados.length === 3 && multi.custoTotal === 12000,
  'avanço multi-mês cobra cada mês que terminou (3 × R$ 4.000)');
const soJaneiro = DesenvolvimentoQuesitosService.processarAvanco(aramePlano, 2027, 'janeiro', 'fevereiro');
ok(soJaneiro.mesesProcessados.join() === 'janeiro', 'janeiro→fevereiro processa só janeiro (fevereiro é desfile)');
const emFevereiro = DesenvolvimentoQuesitosService.processarAvanco(aramePlano, 2027, 'fevereiro', 'fevereiro');
ok(emFevereiro.mesesProcessados.length === 0 && emFevereiro.custoTotal === 0,
  'fevereiro não processa nem cobra');
const previewFevereiro = DesenvolvimentoQuesitosService.preview(aramePlano, { alegorias: 2 }, {
  ano: 2027, mes: 'fevereiro'
});
ok(
  previewFevereiro.mesesRestantes === 0 && previewFevereiro.avisos.length > 0,
  'preview em fevereiro avisa que o plano só rende na próxima temporada'
);
// Caixa zerado pausa; caixa parcial reduz o ritmo proporcionalmente.
const semCaixa = clone(aramePlano);
semCaixa.budget = 0;
const pausado = DesenvolvimentoQuesitosService.processarAvanco(semCaixa, 2027, 'marco', 'abril');
ok(
  pausado.custoTotal === 0 && pausado.updatedSchool.budget === 0 &&
    (estadoDesenvolvimento(pausado.updatedSchool).progresso.alegorias ?? 0) === 0 &&
    pausado.eventos.some((e) => e.includes('pausado')),
  'caixa zerado: plano pausa sem negativar e avisa'
);
const meioCaixa = clone(aramePlano);
meioCaixa.budget = 2000;
const parcial = DesenvolvimentoQuesitosService.processarAvanco(meioCaixa, 2027, 'marco', 'abril');
const progressoCheio = estadoDesenvolvimento(umMes.updatedSchool).progresso.alegorias ?? 0;
const progressoParcial = estadoDesenvolvimento(parcial.updatedSchool).progresso.alegorias ?? 0;
ok(
  parcial.custoTotal === 2000 &&
    Math.abs(progressoParcial - progressoCheio / 2) < 1e-9,
  'caixa cobre metade: cobra metade e progride metade'
);

console.log('\n=== Save antigo, corrompido e virada de temporada ===');
ok(
  estadoDesenvolvimento(clone(arame)).alocacao !== undefined &&
    totalPontosAlocacao(estadoDesenvolvimento(clone(arame)).alocacao) === 0,
  'save antigo sem o campo normaliza para sem plano'
);
const corrompido = normalizarDesenvolvimento({
  ano: 'x',
  alocacao: { bateria: 2, harmonia: 2, enredo: 2, evolucao: -3 },
  progresso: { bateria: 5, harmonia: -5 },
  mesesSemFoco: { bateria: 999 },
  historico: [{ ano: 2027, mes: 'marco', custo: 1000, ganhos: {}, perdas: {} }, { lixo: true }],
  ultimoMesProcessado: { ano: 2027, mes: 'mes-invalido' }
});
ok(
  totalPontosAlocacao(corrompido.alocacao) === 4 &&
    (corrompido.progresso.bateria ?? 0) <= 0.999 &&
    (corrompido.progresso.harmonia ?? 0) >= -0.999 &&
    corrompido.historico.length === 1 &&
    corrompido.ultimoMesProcessado === undefined,
  'estado corrompido normaliza (capacidade, progresso, histórico, trava)'
);
const virada = DesenvolvimentoQuesitosService.processarAvanco(virAno1, 2028, 'marco', 'abril');
ok(
  totalPontosAlocacao(estadoDesenvolvimento(virada.updatedSchool).alocacao) === 4 &&
    estadoDesenvolvimento(virada.updatedSchool).ano === 2028,
  'virada de temporada: plano continua, contadores do ano novo'
);
const zerado = DesenvolvimentoQuesitosService.definirAlocacao(virAno1, {}, {
  ano: 2027, mes: 'fevereiro'
});
ok(
  Object.keys(estadoDesenvolvimento(zerado).mesesSemFoco).length === 0,
  'zerar o plano zera a contagem de negligência'
);

console.log('\n=== Integração com a saúde financeira (G6) ===');
const saudeSem = SaudeFinanceiraService.calcular(clone(arame), { ...ctxMarco, allSchools: escolas });
const saudeCom = SaudeFinanceiraService.calcular(aramePlano, { ...ctxMarco, allSchools: escolas });
ok(
  saudeCom.custoDesenvolvimentoMensal === 4000 &&
    saudeCom.burnMensal === saudeSem.burnMensal + 4000,
  'plano entra na queima mensal da saúde financeira'
);
ok(
  saudeCom.compromissosAteCarnaval === saudeSem.compromissosAteCarnaval + 44000 &&
    saudeCom.projecaoFevereiro === saudeSem.projecaoFevereiro - 44000,
  'compromisso restante (11 × R$ 4.000) entra nos compromissos e na projeção'
);
ok(
  saudeCom.motivos.some((m) => m.texto.includes('desenvolvimento por quesito')),
  'motivo nomeado na saúde financeira quando há plano'
);

console.log(`\n✅ ${passed} verificações passaram.`);
