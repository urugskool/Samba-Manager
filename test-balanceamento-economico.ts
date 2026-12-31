/**
 * Testes do Rebalanceamento Econômico das Divisões de Acesso (ciclo G7)
 * Execução: bun run test-balanceamento-economico
 *
 * Régua: simulação de abertura (março) de TODAS as escolas ativas de cada
 * divisão com o motor de saúde financeira do G6, antes/depois medidos no
 * ciclo. Antes: Ouro/Prata/Bronze/Avaliação 100% críticas, projeções
 * medianas de fevereiro entre -R$ 520k e -R$ 1,02M.
 *
 * Critérios travados aqui:
 * (a) escola típica (mediana) de cada divisão de acesso em atenção/estável;
 * (b) runway típico cobre até o carnaval (sem prazo ou >= 11 meses) e a
 *     projeção mediana de fevereiro é positiva mas apertada no acesso;
 * (c) Grupo Especial sólido e claramente acima; Série Ouro viável;
 * (d) hierarquia econômica monotônica entre divisões (receita, mínimo,
 *     barracão e projeção mediana);
 * (e) nenhuma divisão de acesso com maioria crítica.
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { DivisionId, School } from './src/types/carnaval';
import { DemonstrativoFinanceiroService, REGRAS_ORCAMENTO_POR_DIVISAO } from './src/services/demonstrativoFinanceiroService';
import { SaudeFinanceiraService, formatarReais } from './src/services/saudeFinanceiraService';
import { CUSTOS_FIXOS_BARRACAO } from './src/services/financasFMService';
import { getSchoolBarracaoType } from './src/services/barracaoCostProjectionService';
import { FaixaSaudeFinanceira } from './src/types/saudeFinanceira';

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
const ctxMarco = { ano: 2027, mes: 'marco' as const, allSchools: escolas };

const mediana = (valores: number[]) => {
  const s = [...valores].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const RANK: Record<FaixaSaudeFinanceira, number> = { solida: 0, estavel: 1, atencao: 2, critica: 3 };
const FAIXA_POR_RANK: FaixaSaudeFinanceira[] = ['solida', 'estavel', 'atencao', 'critica'];

interface ResumoDivisao {
  divisao: DivisionId;
  n: number;
  faixas: Record<string, number>;
  faixaMediana: FaixaSaudeFinanceira;
  runwayMediano: number | null;
  projecaoMediana: number;
  receitaMediana: number;
  caixaMediano: number;
  burnMediano: number;
}

const DIVISOES: DivisionId[] = ['especial', 'ouro', 'prata', 'bronze', 'avaliacao'];
const resumos = new Map<DivisionId, ResumoDivisao>();

console.log('=== Balanceamento Econômico (abertura de março, todas as escolas) ===\n');
for (const divisao of DIVISOES) {
  const daDivisao = escolas.filter((s) => s.division === divisao);
  const resultados = daDivisao.map((s) => SaudeFinanceiraService.calcular(s, ctxMarco));
  const faixas: Record<string, number> = {};
  resultados.forEach((r) => (faixas[r.faixa] = (faixas[r.faixa] || 0) + 1));
  const ranks = resultados.map((r) => RANK[r.faixa]).sort((a, b) => a - b);
  const resumo: ResumoDivisao = {
    divisao,
    n: daDivisao.length,
    faixas,
    faixaMediana: FAIXA_POR_RANK[ranks[Math.floor(ranks.length / 2)]],
    runwayMediano: mediana(resultados.map((r) => (r.runwayMeses === null ? 99 : r.runwayMeses))) >= 99
      ? null
      : mediana(resultados.map((r) => r.runwayMeses ?? 99)),
    projecaoMediana: mediana(resultados.map((r) => r.projecaoFevereiro)),
    receitaMediana: mediana(resultados.map((r) => r.receitaAnualConhecida)),
    caixaMediano: mediana(resultados.map((r) => r.caixa)),
    burnMediano: mediana(resultados.map((r) => r.burnMensal))
  };
  resumos.set(divisao, resumo);
  console.log(
    `${divisao.padEnd(10)} n=${String(resumo.n).padStart(2)} faixas=${JSON.stringify(faixas)} ` +
      `mediana=${resumo.faixaMediana} runway=${resumo.runwayMediano === null ? 'sem prazo' : resumo.runwayMediano.toFixed(1)} ` +
      `projFev=${formatarReais(resumo.projecaoMediana)} receita=${formatarReais(resumo.receitaMediana)}`
  );
}
console.log('');

// (a) + (e) típica em atenção/estável, sem maioria crítica
console.log('Critério (a/e): escola típica do acesso em atenção/estável...');
for (const divisao of ['ouro', 'prata', 'bronze', 'avaliacao'] as DivisionId[]) {
  const r = resumos.get(divisao)!;
  ok(
    r.faixaMediana === 'atencao' || r.faixaMediana === 'estavel',
    `${divisao}: faixa mediana ${r.faixaMediana} (não crítica)`
  );
  ok(
    (r.faixas['critica'] || 0) < r.n / 2,
    `${divisao}: críticas são minoria (${r.faixas['critica'] || 0}/${r.n})`
  );
}

// (b) runway cobre até o carnaval; projeção positiva e apertada no acesso
console.log('Critério (b): runway até o carnaval, projeção positiva e apertada...');
for (const divisao of DIVISOES) {
  const r = resumos.get(divisao)!;
  ok(
    r.runwayMediano === null || r.runwayMediano >= 11,
    `${divisao}: runway mediano ${r.runwayMediano === null ? 'sem prazo' : r.runwayMediano.toFixed(1) + ' meses'} cobre os 11 meses até fevereiro`
  );
  ok(r.projecaoMediana > 0, `${divisao}: projeção mediana de fevereiro positiva (${formatarReais(r.projecaoMediana)})`);
}
for (const divisao of ['prata', 'bronze', 'avaliacao'] as DivisionId[]) {
  const r = resumos.get(divisao)!;
  ok(
    r.projecaoMediana < r.receitaMediana * 0.25,
    `${divisao}: folga mediana apertada (${formatarReais(r.projecaoMediana)} < 25% da receita) — exige gestão, não é folga de Especial`
  );
}

// (c) Especial sólido e claramente acima; Ouro viável
console.log('Critério (c): Especial rico, Ouro apertada mas viável...');
const especial = resumos.get('especial')!;
const ouro = resumos.get('ouro')!;
ok(especial.faixaMediana === 'solida', 'Especial: faixa mediana sólida');
ok(
  especial.projecaoMediana > ouro.projecaoMediana * 5,
  `Especial projeta ${formatarReais(especial.projecaoMediana)} em fevereiro, mais de 5x a Série Ouro`
);
ok(
  ouro.projecaoMediana > 0 && ouro.projecaoMediana < ouro.receitaMediana * 0.25,
  `Ouro viável e apertada: projeção mediana ${formatarReais(ouro.projecaoMediana)}`
);

// (d) hierarquia monotônica
console.log('Critério (d): hierarquia econômica monotônica...');
for (let i = 0; i < DIVISOES.length - 1; i++) {
  const acima = resumos.get(DIVISOES[i])!;
  const abaixo = resumos.get(DIVISOES[i + 1])!;
  ok(
    acima.receitaMediana > abaixo.receitaMediana,
    `receita ${DIVISOES[i]} (${formatarReais(acima.receitaMediana)}) > ${DIVISOES[i + 1]} (${formatarReais(abaixo.receitaMediana)})`
  );
  ok(
    REGRAS_ORCAMENTO_POR_DIVISAO[DIVISOES[i]].minimoObrigatorio >
      REGRAS_ORCAMENTO_POR_DIVISAO[DIVISOES[i + 1]].minimoObrigatorio,
    `mínimo do desfile ${DIVISOES[i]} > ${DIVISOES[i + 1]}`
  );
  const barracaoAcima = escolas.find((s) => s.division === DIVISOES[i])!;
  const barracaoAbaixo = escolas.find((s) => s.division === DIVISOES[i + 1])!;
  const custoAcima = CUSTOS_FIXOS_BARRACAO[getSchoolBarracaoType(barracaoAcima)];
  const custoAbaixo = CUSTOS_FIXOS_BARRACAO[getSchoolBarracaoType(barracaoAbaixo)];
  ok(
    custoAcima.aluguer + custoAcima.manutencaoEnergia >
      custoAbaixo.aluguer + custoAbaixo.manutencaoEnergia,
    `barracão ${DIVISOES[i]} (${getSchoolBarracaoType(barracaoAcima)}) custa mais que ${DIVISOES[i + 1]} (${getSchoolBarracaoType(barracaoAbaixo)})`
  );
  ok(
    acima.projecaoMediana > abaixo.projecaoMediana,
    `projeção mediana ${DIVISOES[i]} (${formatarReais(acima.projecaoMediana)}) > ${DIVISOES[i + 1]} (${formatarReais(abaixo.projecaoMediana)})`
  );
}

// Exemplos nomeados
console.log('Exemplos...');
const arame = escolas.find((s) => s.name.includes('Arame de Ricardo'))!;
const rArame = SaudeFinanceiraService.calcular(arame, ctxMarco);
ok(rArame.faixa !== 'critica', `Arame de Ricardo (Bronze) abre em ${rArame.faixaLabel}, projeção ${formatarReais(rArame.projecaoFevereiro)}`);
const bangu = escolas.find((s) => s.name.includes('Unidos de Bangu'))!;
const rBangu = SaudeFinanceiraService.calcular(bangu, ctxMarco);
ok(rBangu.faixa !== 'critica', `Unidos de Bangu (Ouro) abre em ${rBangu.faixaLabel}, projeção ${formatarReais(rBangu.projecaoFevereiro)}`);
console.log(
  `\nExemplo — Arame de Ricardo (Bronze, março): caixa ${formatarReais(rArame.caixa)}, queima ${formatarReais(rArame.burnMensal)}/mês, ` +
    `projeção fevereiro ${formatarReais(rArame.projecaoFevereiro)}, faixa ${rArame.faixaLabel} (antes: caixa R$ 80.000, projeção -R$ 982.113, Crítica).`
);
console.log(
  `Exemplo — Unidos de Bangu (Ouro, março): caixa ${formatarReais(rBangu.caixa)}, queima ${formatarReais(rBangu.burnMensal)}/mês, ` +
    `projeção fevereiro ${formatarReais(rBangu.projecaoFevereiro)}, faixa ${rBangu.faixaLabel} (antes: projeção ≈ -R$ 540.207, Crítica).`
);

console.log(`\n✅ ${passed} verificações passaram.`);
