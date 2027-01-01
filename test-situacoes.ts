/**
 * Testes automatizados do Sistema de Situações Dinâmicas (Ciclo G2, base GitHub/Gemini)
 * Execução: bun run test-situacoes  (ou: npx tsx test-situacoes.ts)
 *
 * Cobre: integridade do catálogo, elegibilidade (mês/condição/cooldown),
 * sorteio determinístico com RNG injetável, aplicação de escolhas com
 * escala por divisão e limites seguros, preview de faixas e
 * compatibilidade com save antigo (sem o campo `situacoes`).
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

/** RNG determinístico a partir de uma sequência fixa de valores em [0,1). */
function rngSequencia(valores: number[]): () => number {
  let i = 0;
  return () => valores[Math.min(i++, valores.length - 1)];
}

function escolaBase(overrides: Partial<School> = {}): School {
  const base: School = JSON.parse(JSON.stringify(INITIAL_SCHOOLS[0]));
  return { ...base, situacoes: undefined, ...overrides };
}

console.log('=== Testes do Sistema de Situações Dinâmicas ===\n');

// ---------------------------------------------------------------- catálogo
console.log('1) Integridade do catálogo...');
const problemas = SituacoesService.validarCatalogo();
ok(problemas.length === 0, `catálogo íntegro (${problemas.join('; ') || 'sem problemas'})`);
ok(
  SITUACOES_CATALOGO.filter((s) => !s.somenteContinuacao).length === 22 &&
    SITUACOES_CATALOGO.filter((s) => s.somenteContinuacao).length === 13,
  `22 situações base + 13 continuações de cadeia (há ${SITUACOES_CATALOGO.length})`
);
ok(
  SITUACOES_CATALOGO.every((s) => s.escolhas.length === 3),
  'toda situação tem 3 escolhas'
);
ok(
  SITUACOES_CATALOGO.every((s) =>
    s.escolhas.every((e) => {
      const temCusto = (efeitos: typeof e.efeitos) =>
        [efeitos.budget, efeitos.fanBaseMorale, efeitos.barracaoProgress, efeitos.rehearsalLevel].some(
          (v) => v !== undefined && v < 0
        ) || Object.values(efeitos.attributes || {}).some((v) => (v ?? 0) < 0);
      return temCusto(e.efeitos) || Boolean(e.risco);
    })
  ),
  'nenhuma escolha é grátis (toda escolha custa algo ou é aposta)'
);
const categorias = new Set(SITUACOES_CATALOGO.map((s) => s.categoria));
ok(
  ['barracao', 'bateria', 'financas', 'comunidade', 'clima', 'liga', 'midia'].every((c) =>
    categorias.has(c as any)
  ),
  'todas as 7 categorias representadas'
);
ok(
  SITUACOES_CATALOGO.some((s) => s.id.includes('tamborin')),
  'há situação de bateria/tamborim'
);
ok(
  SITUACOES_CATALOGO.some((s) => s.categoria === 'clima' && s.id.includes('calor')),
  'há situação de calor em ensaio'
);

// ------------------------------------------------------------ elegibilidade
console.log('\n2) Elegibilidade, condição e cooldown...');
const escola = escolaBase({ division: 'especial', budget: 2000000, fanBaseMorale: 80 });
const calor = SituacoesService.getSituacaoById('calor-extremo-ensaio')!;
ok(
  SituacoesService.isElegivel(calor, escola, { ano: 2027, mes: 'dezembro' }),
  'calor no ensaio é elegível em dezembro'
);
ok(
  !SituacoesService.isElegivel(calor, escola, { ano: 2027, mes: 'abril' }),
  'calor no ensaio não dispara em abril (fora dos meses da condição)'
);
ok(
  !SituacoesService.isElegivel(calor, escola, { ano: 2027, mes: 'fevereiro' }),
  'nenhuma situação dispara em fevereiro (mês de desfile)'
);
const viral = SituacoesService.getSituacaoById('samba-viraliza')!;
ok(
  !SituacoesService.isElegivel(viral, escolaBase({ sambaDispute: undefined }), {
    ano: 2027,
    mes: 'outubro'
  }),
  'samba viralizando exige samba-enredo consagrado'
);

// Cooldown: disparou em setembro, cooldown de 4 meses -> só volta em janeiro+
const comCooldown = escolaBase({
  situacoes: {
    historico: [],
    pendente: null,
    agendadas: [],
    flags: {},
    ultimaVez: { 'calor-extremo-ensaio': { ano: 2027, mesIndex: 6 } } // setembro
  }
});
ok(
  !SituacoesService.isElegivel(calor, comCooldown, { ano: 2027, mes: 'novembro' }),
  'cooldown bloqueia repetição imediata (setembro -> novembro)'
);
ok(
  SituacoesService.isElegivel(calor, comCooldown, { ano: 2027, mes: 'janeiro' }),
  'após o cooldown a situação volta a ser elegível (setembro -> janeiro)'
);

// ------------------------------------------------------------------ sorteio
console.log('\n3) Sorteio determinístico com RNG injetável...');
const sorteada = SituacoesService.sortearSituacao(
  escola,
  { ano: 2027, mes: 'dezembro' },
  rngSequencia([0, 0]),
  SITUACOES_CATALOGO,
  1
);
ok(Boolean(sorteada), 'com chance 1 e RNG favorável, uma situação é sorteada');
ok(
  SituacoesService.sortearSituacao(escola, { ano: 2027, mes: 'dezembro' }, rngSequencia([0.99])) === null,
  'RNG acima da chance do mês = nenhuma situação'
);
const comPendente = SituacoesService.registrarPendente(escola, calor, { ano: 2027, mes: 'dezembro' });
ok(
  SituacoesService.sortearSituacao(comPendente, { ano: 2027, mes: 'dezembro' }, rngSequencia([0, 0]), SITUACOES_CATALOGO, 1) === null,
  'situação pendente bloqueia novo sorteio'
);
ok(
  comPendente.situacoes?.pendente?.situacaoId === 'calor-extremo-ensaio',
  'pendente registrada na escola (persiste no save)'
);

// ------------------------------------------------------- aplicação de escolha
console.log('\n4) Aplicação de escolhas, escala e limites...');
const atraso = SituacoesService.getSituacaoById('atraso-alegoria-principal')!;
const escolaEspecial = escolaBase({ division: 'especial', budget: 1000000, fanBaseMorale: 80, barracaoProgress: 60 });
const mutirao = SituacoesService.aplicarEscolha(
  escolaEspecial,
  atraso,
  'mutirao',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0])
);
ok(mutirao.school.budget === 1000000 - 180000, 'custo do mutirão aplicado integral no Grupo Especial');
ok(mutirao.school.barracaoProgress === 69, 'progresso do barracão aplicado (+9)');
ok(mutirao.registro.sucesso === null, 'escolha sem risco registra sucesso null');
ok(mutirao.school.situacoes?.historico.length === 1, 'decisão registrada no histórico');
ok(mutirao.school.situacoes?.pendente === null, 'pendente limpa após resolver');

const escolaAvaliacao = escolaBase({ division: 'avaliacao', budget: 500000, fanBaseMorale: 80, barracaoProgress: 60 });
const mutiraoAvaliacao = SituacoesService.aplicarEscolha(
  escolaAvaliacao,
  atraso,
  'mutirao',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0])
);
ok(
  mutiraoAvaliacao.school.budget === 500000 - Math.round(180000 * 0.18),
  'custo escalado para o Grupo de Avaliação (18% do valor base)'
);

// Aposta: sucesso e falha determinísticos
const apostaSucesso = SituacoesService.aplicarEscolha(
  escolaEspecial,
  atraso,
  'apostar-equipe',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0.1])
);
ok(apostaSucesso.registro.sucesso === true && apostaSucesso.school.barracaoProgress === 68, 'aposta que dá certo aplica efeitos de sucesso');
const apostaFalha = SituacoesService.aplicarEscolha(
  escolaEspecial,
  atraso,
  'apostar-equipe',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0.99])
);
ok(apostaFalha.registro.sucesso === false && apostaFalha.school.barracaoProgress === 54, 'aposta que falha aplica efeitos de falha');

// Limites seguros: moral não estoura, caixa não fica negativo, sem NaN
const escolaLimite = escolaBase({ division: 'especial', budget: 10000, fanBaseMorale: 98, barracaoProgress: 99, rehearsalLevel: 99 });
escolaLimite.attributes = { ...escolaLimite.attributes, alegorias: 99 };
const limite = SituacoesService.aplicarEscolha(
  escolaLimite,
  atraso,
  'mutirao',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0])
);
ok(limite.school.budget === 0, 'caixa nunca fica negativo (piso em 0)');
ok(limite.school.fanBaseMorale === 100, 'moral limitada a 100');
ok(limite.school.barracaoProgress === 100, 'barracão limitado a 100');
ok(
  [limite.school.budget, limite.school.fanBaseMorale, limite.school.barracaoProgress].every(Number.isFinite),
  'nenhum campo vira NaN'
);

// Preview honesto: faixa inclui o pior e o melhor desfecho da aposta
const preview = SituacoesService.previewEfeitos(
  atraso.escolhas.find((e) => e.id === 'apostar-equipe')!,
  'especial'
);
const previewBarracao = preview.find((p) => p.campo === 'barracaoProgress');
ok(
  Boolean(previewBarracao && previewBarracao.min === -6 && previewBarracao.max === 8),
  'preview da aposta mostra a faixa completa (-6 a +8 no barracão)'
);

// ------------------------------------------------- save antigo / normalização
console.log('\n5) Compatibilidade com save antigo...');
const saveAntigo = escolaBase();
delete (saveAntigo as any).situacoes;
ok(
  SituacoesService.normalizeState((saveAntigo as any).situacoes).historico.length === 0,
  'save sem o campo situacoes normaliza para estado vazio'
);
const resolvidaSaveAntigo = SituacoesService.aplicarEscolha(
  saveAntigo,
  calor,
  'estrutura-calor',
  { ano: 2027, mes: 'dezembro' },
  rngSequencia([0])
);
ok(
  resolvidaSaveAntigo.school.situacoes?.historico.length === 1,
  'escola de save antigo resolve situação e ganha histórico'
);
ok(
  SituacoesService.normalizeState({ historico: 'lixo', ultimaVez: 42, pendente: { situacaoId: 'nao-existe' } }).pendente === null,
  'estado corrompido/desconhecido é descartado com segurança'
);

// Fevereiro e avanço multi-mês: no máximo uma situação por avanço
ok(
  SituacoesService.situacaoParaMes(escola, { ano: 2027, mes: 'fevereiro' }, rngSequencia([0, 0]), SITUACOES_CATALOGO, 1) === null,
  'fevereiro (mês de desfile) não sorteia situação'
);
const umaPorAvanco = SituacoesService.situacaoParaMes(
  escola,
  { ano: 2027, mes: 'dezembro' },
  rngSequencia([0, 0]),
  SITUACOES_CATALOGO,
  1
);
ok(Boolean(umaPorAvanco), 'avanço (inclusive multi-mês) sorteia no máximo uma situação, no mês de destino');
const escolaComUma = SituacoesService.registrarPendente(escola, umaPorAvanco!, { ano: 2027, mes: 'dezembro' });
ok(
  SituacoesService.situacaoParaMes(escolaComUma, { ano: 2027, mes: 'dezembro' }, rngSequencia([0, 0]), SITUACOES_CATALOGO, 1) === null,
  'com pendente aguardando decisão, nenhum segundo sorteio acontece'
);
// Persistência: pendente sobrevive a roundtrip JSON do save e reabre
const saveRoundtrip: School = JSON.parse(JSON.stringify(escolaComUma));
ok(
  SituacoesService.normalizeState(saveRoundtrip.situacoes).pendente?.situacaoId === umaPorAvanco!.id,
  'situação pendente persiste no save (roundtrip JSON) e reabre ao recarregar'
);

// Placeholders de texto
const texto = SituacoesService.preencherTexto(calor.texto, escolaEspecial, { ano: 2027, mes: 'dezembro' });
ok(!texto.includes('{escola}'), 'placeholders substituídos pelos dados da escola');

console.log(`\n=== ${passed} verificações passaram ===`);
