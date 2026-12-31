/**
 * Testes dos Patrocínios com Contrapartida (ciclo G8)
 * Execução: bun run test-patrocinios
 */
import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { DivisionId, School } from './src/types/carnaval';
import {
  PatrociniosService,
  TETO_PATROCINIO_CONTRAPARTIDA,
  normalizarPatrocinios,
  estadoPatrocinios
} from './src/services/patrociniosService';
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
const porDivisao = (d: DivisionId) => escolas.find((s) => s.division === d)!;
const viradouro = escolas.find((s) => s.name.includes('Viradouro'))!;
const arame = escolas.find((s) => s.name.includes('Arame de Ricardo'))!;

console.log('=== Ofertas determinísticas e escala por divisão ===');
const ofertas1 = PatrociniosService.gerarOfertas(viradouro, 2027, 'marco');
const ofertas2 = PatrociniosService.gerarOfertas(clone(viradouro), 2027, 'marco');
ok(ofertas1.length === 3, 'três ofertas (uma por tipo de contrapartida)');
ok(JSON.stringify(ofertas1) === JSON.stringify(ofertas2), 'mesma escola+ano+mês gera ofertas idênticas');
ok(new Set(ofertas1.map((o) => o.contrapartida.tipo)).size === 3, 'tipos distintos: marca, comunidade e ensaio');
ok(
  ofertas1.every((o) => o.parcelas.reduce((a, p) => a + p.valor, 0) === o.valorTotal),
  'parcelas 40/40/20 somam o valor total'
);
ok(
  ofertas1.every((o) => o.contrapartida.custo > 0 && o.contrapartida.multaPercentual > 0),
  'toda contrapartida tem custo real e multa — nada é dinheiro grátis'
);
const DIVISOES: DivisionId[] = ['especial', 'ouro', 'prata', 'bronze', 'avaliacao'];
const maximos = new Map<DivisionId, number>();
for (const d of DIVISOES) {
  const todas = escolas
    .filter((s) => s.division === d)
    .flatMap((s) => PatrociniosService.gerarOfertas(s, 2027, 'marco'));
  const maximo = Math.max(...todas.map((o) => o.valorTotal));
  maximos.set(d, maximo);
  ok(maximo <= TETO_PATROCINIO_CONTRAPARTIDA[d], `${d}: maior oferta ${formatarReais(maximo)} respeita o teto ${formatarReais(TETO_PATROCINIO_CONTRAPARTIDA[d])}`);
}
for (let i = 0; i < DIVISOES.length - 1; i++) {
  ok(
    maximos.get(DIVISOES[i])! > maximos.get(DIVISOES[i + 1])!,
    `hierarquia: ${DIVISOES[i]} (${formatarReais(maximos.get(DIVISOES[i])!)}) > ${DIVISOES[i + 1]} (${formatarReais(maximos.get(DIVISOES[i + 1])!)})`
  );
}
ok(maximos.get('bronze')! <= 65000 && maximos.get('avaliacao')! <= 42000, 'acesso ganha fôlego sem ficar rico (Bronze ≤ R$ 65 mil, Avaliação ≤ R$ 42 mil)');
ok(PatrociniosService.gerarOfertas(viradouro, 2027, 'fevereiro').length === 0, 'fevereiro não recebe oferta nova');

console.log('=== Aceitar, recusar e um contrato por temporada ===');
const oferta = ofertas1[0];
const aceito = PatrociniosService.aceitar(viradouro, oferta, 'marco')!;
ok(aceito.updatedSchool.budget === viradouro.budget + oferta.parcelas[0].valor, 'assinatura credita só a primeira parcela (40%)');
ok(PatrociniosService.gerarOfertas(aceito.updatedSchool, 2027, 'abril').length === 0, 'com contrato do ano, não surgem novas ofertas');
ok(PatrociniosService.aceitar(aceito.updatedSchool, ofertas1[1], 'abril') === null, 'segundo contrato na mesma temporada é recusado pelo motor');
const recusada = PatrociniosService.recusar(arame, PatrociniosService.gerarOfertas(arame, 2027, 'marco')[0]);
ok(PatrociniosService.gerarOfertas(recusada, 2027, 'marco').length === 2, 'oferta recusada some e não volta no ano');
ok(recusada.budget === arame.budget && recusada.fanBaseMorale === arame.fanBaseMorale, 'recusar não tem penalidade');

console.log('=== Cumprir a contrapartida ===');
const meio = aceito.contrato.parcelas[1];
const avanco = PatrociniosService.processarAvancoMes(aceito.updatedSchool, 2027, meio.mes);
ok(avanco.eventos.length === 1 && avanco.updatedSchool.budget === aceito.updatedSchool.budget + meio.valor, `parcela do meio cai ao avançar para ${meio.mes}`);
const avancoDeNovo = PatrociniosService.processarAvancoMes(avanco.updatedSchool, 2027, meio.mes);
ok(avancoDeNovo.eventos.length === 0 && avancoDeNovo.updatedSchool.budget === avanco.updatedSchool.budget, 'parcela do meio não paga duas vezes');
const cumprido = PatrociniosService.cumprir(avanco.updatedSchool, 2027, aceito.contrato.mesVencimento)!;
const esperadoCumprir =
  avanco.updatedSchool.budget + aceito.contrato.parcelas[2].valor - aceito.contrato.contrapartida.custo;
ok(cumprido.updatedSchool.budget === esperadoCumprir, 'cumprir libera a parcela de entrega e debita o custo');
ok(
  cumprido.updatedSchool.fanBaseMorale ===
    Math.max(0, Math.min(100, avanco.updatedSchool.fanBaseMorale + aceito.contrato.contrapartida.moralCumprir)),
  'moral ao cumprir segue o tipo da contrapartida'
);
ok(estadoPatrocinios(cumprido.updatedSchool).reputacao === 56, 'reputação com patrocinadores sobe +6 ao cumprir');
ok(PatrociniosService.cumprir(cumprido.updatedSchool, 2027, 'fevereiro') === null, 'contrato cumprido não cumpre de novo');

console.log('=== Falhar: desistir e vencimento automático ===');
const ofertaArame = PatrociniosService.gerarOfertas(arame, 2027, 'marco')[1];
const aceitoArame = PatrociniosService.aceitar(arame, ofertaArame, 'marco')!;
const falhou = PatrociniosService.falhar(aceitoArame.updatedSchool, 2027, 'maio')!;
const multaEsperada = Math.round(ofertaArame.valorTotal * 0.1);
ok(falhou.multa === multaEsperada && falhou.updatedSchool.budget === aceitoArame.updatedSchool.budget - multaEsperada, 'desistir cobra multa de 10% do contrato');
ok(falhou.perdido === ofertaArame.parcelas[1].valor + ofertaArame.parcelas[2].valor, 'parcelas pendentes são perdidas ao falhar');
ok(falhou.updatedSchool.fanBaseMorale === Math.max(0, arame.fanBaseMorale - 4), 'moral cai -4 ao falhar');
ok(estadoPatrocinios(falhou.updatedSchool).reputacao === 38, 'reputação cai -12 ao falhar');
// Vencimento automático: avançar além do mês de vencimento sem entregar
const meses = ['marco','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro','janeiro','fevereiro'] as const;
const idxVenc = meses.indexOf(aceitoArame.contrato.mesVencimento);
const depois = meses[Math.min(11, idxVenc + 1)];
const vencido = PatrociniosService.processarAvancoMes(aceitoArame.updatedSchool, 2027, depois);
ok(
  PatrociniosService.contratoDoAno(vencido.updatedSchool, 2027)?.status === 'falhou' &&
    vencido.eventos.some((e) => e.includes('venceu sem entrega')),
  `passar do vencimento (${aceitoArame.contrato.mesVencimento} → ${depois}) falha automaticamente com evento`
);

console.log('=== Saúde financeira (G6) sem dupla contagem ===');
const ctx = { ano: 2027, mes: 'marco' as const, allSchools: escolas };
const semContrato = SaudeFinanceiraService.calcular(viradouro, ctx);
const comContrato = SaudeFinanceiraService.calcular(aceito.updatedSchool, ctx);
ok(comContrato.patrocinioContrapartidaConhecido === oferta.valorTotal, 'valor total do contrato entra como receita conhecida');
ok(
  comContrato.receitaAnualConhecida === semContrato.receitaAnualConhecida + oferta.valorTotal,
  'receita conhecida sobe exatamente o valor do contrato'
);
ok(
  comContrato.patrocinioContrapartidaFuturo === oferta.parcelas[1].valor + oferta.parcelas[2].valor,
  'parcelas pendentes entram na receita futura da projeção'
);
ok(comContrato.custoContrapartidaPendente === oferta.contrapartida.custo, 'custo de entrega pendente entra nos compromissos');
ok(
  comContrato.projecaoFevereiro ===
    semContrato.projecaoFevereiro + oferta.parcelas[0].valor +
      (oferta.parcelas[1].valor + oferta.parcelas[2].valor) - oferta.contrapartida.custo,
  'projeção de fevereiro = caixa com assinatura + parcelas futuras − custo (sem duplicar)'
);
// Com temático ativo ao mesmo tempo: os dois somam, cada um uma vez
const comTematico: School = {
  ...aceito.updatedSchool,
  thematicSponsorClaimedYear: 2027,
  activeThematicSponsor: {
    sponsorId: 'teste', sponsorName: 'Temático Teste', sector: 'Cultura',
    enredoTitle: 'Teste', enredoThemeType: 'Cultural', matchedThemeLabel: 'Cultural',
    baseAmount: 500000, culturalBonusPercent: 0, culturalBonusAmount: 0,
    totalAmount: 500000, hasHistoricalCulturalBonus: false, year: 2027
  }
};
const saudeAmbos = SaudeFinanceiraService.calcular(comTematico, ctx);
ok(
  saudeAmbos.receitaAnualConhecida === comContrato.receitaAnualConhecida + 500000,
  'temático e contrapartida coexistem somando uma vez cada (sem dupla contagem)'
);
const saudeFalhou = SaudeFinanceiraService.calcular(falhou.updatedSchool, ctx);
ok(saudeFalhou.patrocinioContrapartidaConhecido === 0, 'contrato falhado não conta como receita conhecida');

console.log('=== Save antigo e corrompido ===');
const saveAntigo = clone(arame);
delete (saveAntigo as Partial<School>).patrociniosContrapartida;
ok(PatrociniosService.gerarOfertas(saveAntigo, 2027, 'marco').length === 3, 'save antigo sem o campo gera ofertas normalmente');
ok(estadoPatrocinios(saveAntigo).reputacao === 50, 'reputação padrão 50 no save antigo');
const corrompido = { ...clone(arame), patrociniosContrapartida: { contratos: [{ lixo: true }, null], recusadas: 'x', reputacao: 999 } } as unknown as School;
const normalizado = estadoPatrocinios(corrompido);
ok(normalizado.contratos.length === 0 && normalizado.recusadas.length === 0 && normalizado.reputacao === 100, 'estado corrompido normaliza sem quebrar (reputação limitada a 100)');
ok(normalizarPatrocinios(undefined).contratos.length === 0, 'undefined normaliza para estado vazio');
const roundtrip = JSON.parse(JSON.stringify(cumprido.updatedSchool)) as School;
ok(
  PatrociniosService.contratoDoAno(roundtrip, 2027)?.status === 'cumprido',
  'contrato sobrevive ao roundtrip JSON do save'
);

console.log('\nExemplos:');
for (const escola of [viradouro, arame]) {
  const o = PatrociniosService.gerarOfertas(escola, 2027, 'marco');
  console.log(
    `— ${escola.name} (${escola.division}): ` +
      o.map((x) => `${x.patrocinador} ${formatarReais(x.valorTotal)} / "${x.contrapartida.titulo}" custo ${formatarReais(x.contrapartida.custo)} vence ${x.mesVencimento}`).join(' | ')
  );
}
console.log(`\n✅ ${passed} verificações passaram.`);
