/**
 * Testes da Saúde Financeira e Runway (ciclo G6)
 * Execução: bun run test-saude-financeira  (ou: npx tsx test-saude-financeira.ts)
 *
 * Cobre: escola saudável (Especial), escola no limite, escola crítica
 * (caixa baixo; pós-G7 o acesso não nasce crítico), caixa negativo,
 * receita maior que despesa (runway sem prazo), projeção até fevereiro
 * cruzando a virada do ano civil (dezembro → janeiro → fevereiro), motivos
 * nomeados, transição de faixa alertando uma única vez, save antigo sem o
 * campo, determinismo e exemplo numérico completo com escola real.
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { School } from './src/types/carnaval';
import { DemonstrativoFinanceiroService } from './src/services/demonstrativoFinanceiroService';
import { SaudeFinanceiraService, formatarReais } from './src/services/saudeFinanceiraService';

let passed = 0;
function ok(condicao: boolean, mensagem: string) {
  assert.ok(condicao, mensagem);
  passed++;
  console.log(`  ✓ ${mensagem}`);
}

const clone = (s: School): School => JSON.parse(JSON.stringify(s));
const escolasAbertura = DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(
  INITIAL_SCHOOLS.map(clone),
  2027
);
const porDivisao = (div: string) => clone(escolasAbertura.find((s) => s.division === div)!);
const ctxMarco = { ano: 2027, mes: 'marco' as const, allSchools: escolasAbertura };

console.log('=== Testes de Saúde Financeira e Runway ===\n');

// ---------------------------------------------------------- escola saudável
console.log('1) Escola saudável (Grupo Especial na abertura)...');
const especial = porDivisao('especial');
const rEspecial = SaudeFinanceiraService.calcular(especial, ctxMarco);
ok(rEspecial.caixa === 22_000_000, `caixa de abertura do Especial é ${formatarReais(rEspecial.caixa)}`);
ok(rEspecial.fluxoLiquidoMensal > 0, 'fluxo estrutural positivo (receita rateada cobre folha + fixos)');
ok(rEspecial.runwayMeses === null, 'runway sem prazo quando a receita cobre a queima mensal');
ok(rEspecial.projecaoFevereiro > 0, `projeção de fevereiro positiva (${formatarReais(rEspecial.projecaoFevereiro)})`);
ok(rEspecial.faixa === 'solida', `faixa sólida (veio ${rEspecial.faixaLabel})`);
ok(rEspecial.restanteDesfile === 14_000_000, 'restante do mínimo do desfile é o mínimo integral na abertura');
ok(rEspecial.mesesAteFevereiro === 11, 'março está a 11 meses de fevereiro');

// ------------------------------------------------------------- escola crítica
// Pós-rebalanceamento G7, o Bronze de abertura não nasce mais crítico; o
// cenário crítico é montado com caixa baixo (escola que gastou a abertura).
console.log('2) Escola crítica (Bronze com caixa baixo, números do jogo)...');
const bronze = porDivisao('bronze');
const rBronzeAbertura = SaudeFinanceiraService.calcular(bronze, ctxMarco);
ok(rBronzeAbertura.faixa !== 'critica', `Bronze de abertura não nasce crítico pós-G7 (veio ${rBronzeAbertura.faixaLabel})`);
const bronzeCritica: School = { ...bronze, budget: 20_000 };
const rBronze = SaudeFinanceiraService.calcular(bronzeCritica, ctxMarco);
ok(rBronze.runwayMeses === null, 'runway estrutural sem prazo (fluxo positivo), mas os compromissos até o carnaval estouram o caixa');
ok(rBronze.projecaoFevereiro < 0, `projeção de fevereiro negativa (${formatarReais(rBronze.projecaoFevereiro)})`);
ok(rBronze.faixa === 'critica', 'faixa crítica');
ok(Boolean(rBronze.mesZeragemLabel), `mês de zeragem nomeado (${rBronze.mesZeragemLabel})`);
ok(
  rBronze.motivos.some((m) => m.tipo === 'critico' && m.texto.includes('Projeção negativa')),
  'motivo crítico nomeia a projeção negativa'
);
ok(
  rBronze.motivos.some((m) => m.texto.includes('Fluxo estrutural')),
  'motivo nomeia o fluxo estrutural mesmo na faixa crítica'
);
ok(rBronze.custosFixosEstimados, 'custos fixos marcados como estimativa sem gestão financeira própria');
ok(rBronze.fontes.some((f) => f.includes('estimados')), 'fontes declaram a estimativa dos custos fixos');
ok(rBronze.receitaFuturaConhecida > 0, 'injeção de abril ainda não creditada entra na projeção de março');
const rBronzeMaio = SaudeFinanceiraService.calcular(bronzeCritica, { ano: 2027, mes: 'maio', allSchools: escolasAbertura });
ok(rBronzeMaio.receitaFuturaConhecida === 0, 'depois de abril a injeção não é contada de novo (já está no caixa)');

// -------------------------------------------------------------- no limite
console.log('3) Escola no limite (caixa cobre o carnaval, mas sem folga)...');
const limite: School = { ...porDivisao('ouro') };
// Ouro: abertura 1,8M, mínimo 1M; caixa reforçado para fechar fevereiro
// positivo, porém abaixo de dois meses de queima.
const rOuroBase = SaudeFinanceiraService.calcular(limite, ctxMarco);
limite.budget = Math.round(-rOuroBase.projecaoFevereiro + limite.budget + rOuroBase.burnMensal);
const rLimite = SaudeFinanceiraService.calcular(limite, ctxMarco);
ok(rLimite.projecaoFevereiro >= 0, `projeção de fevereiro não-negativa (${formatarReais(rLimite.projecaoFevereiro)})`);
ok(rLimite.projecaoFevereiro < rLimite.burnMensal * 2, 'folga menor que dois meses de queima');
ok(rLimite.faixa === 'atencao', `faixa de atenção no limite (veio ${rLimite.faixaLabel})`);

// ------------------------------------------------------------ caixa negativo
console.log('4) Caixa negativo...');
const negativa: School = { ...porDivisao('prata'), budget: -120_000 };
const rNegativa = SaudeFinanceiraService.calcular(negativa, ctxMarco);
ok(rNegativa.runwayMeses === 0, 'runway zero com caixa negativo');
ok(rNegativa.faixa === 'critica', 'faixa crítica com caixa negativo');
ok(
  rNegativa.motivos.some((m) => m.tipo === 'critico' && m.texto.includes('Caixa negativo')),
  'motivo crítico nomeia o caixa negativo'
);

// ------------------------------------------- projeção cruzando a virada do ano
console.log('5) Projeção dezembro → janeiro → fevereiro...');
const dezembro = SaudeFinanceiraService.calcular(especial, {
  ano: 2027, mes: 'dezembro', allSchools: escolasAbertura
});
const janeiro = SaudeFinanceiraService.calcular(especial, {
  ano: 2028, mes: 'janeiro', allSchools: escolasAbertura
});
const fevereiro = SaudeFinanceiraService.calcular(especial, {
  ano: 2028, mes: 'fevereiro', allSchools: escolasAbertura
});
ok(dezembro.mesesAteFevereiro === 2, 'dezembro está a 2 meses de fevereiro');
ok(janeiro.mesesAteFevereiro === 1, 'janeiro está a 1 mês de fevereiro');
ok(fevereiro.mesesAteFevereiro === 0, 'fevereiro é o mês do carnaval');
ok(
  dezembro.logisticaRestante > fevereiro.logisticaRestante,
  'logística restante cai depois do ensaio técnico de janeiro'
);
ok(
  fevereiro.projecaoFechamento === fevereiro.projecaoFevereiro - fevereiro.burnMensal,
  'fechamento = fevereiro menos um mês de queima (março, antes das novas receitas)'
);

// ------------------------------------------------- transição de faixa / alerta
console.log('6) Transição de faixa alerta uma única vez...');
const semHistorico: School = { ...porDivisao('bronze') };
delete (semHistorico as Partial<School>).saudeFinanceira;
const primeiro = SaudeFinanceiraService.registrarFaixa(semHistorico, rBronze, { ano: 2027, mes: 'marco' });
ok(!primeiro.alerta, 'save antigo/primeira leitura registra em silêncio, sem alerta');
ok(
  primeiro.updatedSchool.saudeFinanceira?.ultimaFaixa === 'critica',
  'última faixa persistida na escola'
);
const estavelRegistrada: School = {
  ...semHistorico,
  saudeFinanceira: { ultimaFaixa: 'estavel', ultimaFaixaAno: 2027, ultimaFaixaMes: 'marco' }
};
const piora = SaudeFinanceiraService.registrarFaixa(estavelRegistrada, rBronze, { ano: 2027, mes: 'abril' });
ok(Boolean(piora.alerta), 'piora estável → crítica gera alerta');
ok(
  Boolean(piora.alerta && piora.alerta.texto.includes('Estável') && piora.alerta.texto.includes('Crítica')),
  'alerta nomeia a faixa de origem e a de destino'
);
const repetido = SaudeFinanceiraService.registrarFaixa(piora.updatedSchool, rBronze, { ano: 2027, mes: 'maio' });
ok(!repetido.alerta, 'mesmo nível no mês seguinte não repete o alerta');
const melhora = SaudeFinanceiraService.registrarFaixa(piora.updatedSchool, rEspecial, { ano: 2027, mes: 'junho' });
ok(!melhora.alerta, 'melhora de faixa não gera alerta de piora');
ok(SaudeFinanceiraService.piorou('solida', 'atencao'), 'ordem das faixas: sólida < atenção');
ok(!SaudeFinanceiraService.piorou('critica', 'estavel'), 'ordem das faixas: crítica não piora para estável');

// ------------------------------------------------------------- determinismo
console.log('7) Determinismo e exemplo completo...');
const r1 = SaudeFinanceiraService.calcular(bronze, ctxMarco);
const r2 = SaudeFinanceiraService.calcular(clone(bronze), ctxMarco);
ok(JSON.stringify(r1) === JSON.stringify(r2), 'mesma escola e contexto geram o mesmo resultado');
ok(
  r1.compromissosAteCarnaval ===
    r1.restanteDesfile + r1.logisticaRestante + r1.burnMensal * r1.mesesAteFevereiro,
  'compromissos = restante do desfile + logística + queima até fevereiro'
);
ok(r1.projecaoFevereiro === r1.caixa + r1.receitaFuturaConhecida - r1.compromissosAteCarnaval, 'projeção de fevereiro = caixa + receita futura conhecida − compromissos');
console.log(
  `\nExemplo — ${bronze.name} (Série Bronze, março): caixa ${formatarReais(r1.caixa)}, ` +
    `queima ${formatarReais(r1.burnMensal)}/mês, runway ${r1.runwayMeses === null ? 'sem prazo' : r1.runwayMeses.toFixed(1) + ' meses'}, ` +
    `projeção fevereiro ${formatarReais(r1.projecaoFevereiro)}, faixa ${r1.faixaLabel}.`
);
console.log(
  `Exemplo — ${especial.name} (Grupo Especial, março): caixa ${formatarReais(rEspecial.caixa)}, ` +
    `queima ${formatarReais(rEspecial.burnMensal)}/mês, runway sem prazo, ` +
    `projeção fevereiro ${formatarReais(rEspecial.projecaoFevereiro)}, faixa ${rEspecial.faixaLabel}.`
);

console.log(`\n✅ ${passed} verificações passaram.`);
