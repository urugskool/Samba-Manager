/**
 * Testes das Situações estilo F1 Manager (Ciclo G9).
 * Execução: bun run test-situacoes-f1
 *
 * Cobre: as 8 situações novas + 5 continuações no catálogo íntegro,
 * nenhuma escolha grátis, elegibilidade (mês, divisão, patrocínio
 * ativo do G8, enredo/samba consagrado), cadeias novas ponta a ponta
 * (assédio ao mestre, fornecedor, auditoria, intérprete, remendo),
 * efeito de reputação com patrocinadores e save antigo sem os campos.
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
  return {
    ...base,
    situacoes: undefined,
    patrociniosContrapartida: undefined,
    division: 'especial',
    budget: 5000000,
    fanBaseMorale: 80,
    barracaoProgress: 60,
    rehearsalLevel: 60,
    ...overrides
  };
}

const get = (id: string) => SituacoesService.getSituacaoById(id)!;

const NOVAS = [
  'f1-rival-assedia-mestre',
  'f1-fornecedor-atrasa-peca',
  'f1-auditoria-teto-gastos',
  'f1-interprete-perde-confianca',
  'f1-alegoria-quebra-ensaio-tecnico',
  'f1-chuva-prevista-desfile',
  'f1-patrocinador-ativacao-extra',
  'f1-rival-copia-conceito'
];
const NOVAS_CONT = [
  'cadeia-rival-volta-pelo-mestre',
  'cadeia-fornecedor-cobra-exclusividade',
  'cadeia-auditoria-resultado',
  'cadeia-interprete-volta-por-cima',
  'cadeia-remendo-alegoria-testa'
];

console.log('=== Testes das Situações F1 Manager (G9) ===\n');

// ------------------------------------------------------------- catálogo
console.log('1) Catálogo com as situações F1...');
const problemas = SituacoesService.validarCatalogo();
ok(problemas.length === 0, `catálogo íntegro (${problemas.join('; ') || 'sem problemas'})`);
ok(NOVAS.every((id) => get(id) && !get(id).somenteContinuacao), '8 situações F1 base presentes');
ok(NOVAS_CONT.every((id) => get(id)?.somenteContinuacao), '5 continuações F1 presentes e somenteContinuacao');
ok(
  SITUACOES_CATALOGO.filter((s) => !s.somenteContinuacao).length === 22 &&
    SITUACOES_CATALOGO.filter((s) => s.somenteContinuacao).length === 13,
  '22 base + 13 continuações no total'
);
const todasNovas = [...NOVAS, ...NOVAS_CONT].map(get);
ok(
  todasNovas.every((s) =>
    s.escolhas.every((e) => {
      const temCusto = (efeitos: typeof e.efeitos) =>
        [
          efeitos.budget,
          efeitos.fanBaseMorale,
          efeitos.barracaoProgress,
          efeitos.rehearsalLevel,
          efeitos.patrocinioReputacao
        ].some((v) => v !== undefined && v < 0) ||
        Object.values(efeitos.attributes || {}).some((v) => (v ?? 0) < 0);
      return temCusto(e.efeitos) || Boolean(e.risco);
    })
  ),
  'nenhuma escolha grátis nas situações F1 (custa algo ou é aposta)'
);
ok(
  todasNovas.every((s) => s.escolhas.length === 3),
  'toda situação F1 tem 3 escolhas'
);
const comCadeia = NOVAS.map(get).filter((s) => s.escolhas.some((e) => e.continuacao));
ok(comCadeia.length >= 4, `pelo menos 4 situações F1 com cadeia (há ${comCadeia.length})`);

// ---------------------------------------------------------- elegibilidade
console.log('\n2) Elegibilidade...');
const escola = escolaBase();
ok(
  SituacoesService.isElegivel(get('f1-rival-assedia-mestre'), escola, { ano: 2027, mes: 'dezembro' }),
  'assédio ao mestre surge em dezembro'
);
ok(
  !SituacoesService.isElegivel(get('f1-rival-assedia-mestre'), escola, { ano: 2027, mes: 'maio' }),
  'assédio ao mestre não surge em maio (é crise de meio de temporada)'
);
ok(
  SituacoesService.isElegivel(get('f1-auditoria-teto-gastos'), escola, { ano: 2027, mes: 'junho' }),
  'auditoria surge no Especial em junho'
);
ok(
  !SituacoesService.isElegivel(
    get('f1-auditoria-teto-gastos'),
    escolaBase({ division: 'bronze' }),
    { ano: 2027, mes: 'junho' }
  ),
  'auditoria de teto não mira o Bronze'
);
ok(
  !SituacoesService.isElegivel(get('f1-patrocinador-ativacao-extra'), escola, { ano: 2027, mes: 'novembro' }),
  'ativação extra exige contrato de patrocínio ativo (sem contrato, não surge)'
);
const comContrato = escolaBase({
  patrociniosContrapartida: {
    contratos: [
      {
        id: 'c1',
        ofertaId: 'o1',
        patrocinador: 'Bebidas Brisa do Mar',
        setor: 'bebidas',
        ano: 2027,
        mesAssinatura: 'marco',
        mesVencimento: 'agosto',
        duracaoMeses: 5,
        valorTotal: 1000000,
        parcelas: [],
        contrapartida: {
          tipo: 'marca_quadra',
          titulo: 'Presença da marca na quadra',
          descricao: 'Logo na quadra',
          custo: 80000,
          moralCumprir: -1,
          moralFalhar: -4,
          reputacaoCumprir: 6,
          reputacaoFalhar: -12,
          multaPercentual: 10
        },
        status: 'ativo'
      }
    ],
    recusadas: [],
    reputacao: 50
  } as School['patrociniosContrapartida']
});
ok(
  SituacoesService.isElegivel(get('f1-patrocinador-ativacao-extra'), comContrato, { ano: 2027, mes: 'novembro' }),
  'ativação extra surge com contrato ativo do G8'
);
ok(
  !SituacoesService.isElegivel(get('f1-rival-copia-conceito'), escolaBase({ currentEnredo: undefined }), {
    ano: 2027,
    mes: 'setembro'
  }),
  'rival copia conceito exige enredo definido'
);
ok(
  NOVAS_CONT.map(get).every(
    (s) => !SituacoesService.isElegivel(s, escola, { ano: 2027, mes: 'outubro' })
  ),
  'continuações F1 nunca entram no sorteio'
);

// ------------------------------------------------- cadeias ponta a ponta
console.log('\n3) Cadeias F1 ponta a ponta...');
// Assédio ao mestre: cobrir em novembro -> rival volta em fevereiro->março
const assedio = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-rival-assedia-mestre'),
  'cobrir-proposta',
  { ano: 2027, mes: 'novembro' }
);
let estado = SituacoesService.normalizeState(assedio.school.situacoes);
ok(
  estado.agendadas[0]?.situacaoId === 'cadeia-rival-volta-pelo-mestre' &&
    estado.flags['mestre-blindado'] === true,
  'cobrir a proposta agenda a volta da rival e liga a flag'
);
ok(
  SituacoesService.mesPorIndex(estado.agendadas[0].mesIndex) === 'marco' &&
    estado.agendadas[0].ano === 2028,
  'vencimento em fevereiro desliza para março da temporada seguinte'
);
const vencida = SituacoesService.continuacaoVencida(assedio.school, { ano: 2028, mes: 'marco' });
ok(vencida?.id === 'cadeia-rival-volta-pelo-mestre', 'continuação vencida tem prioridade no mês');
const segurou = SituacoesService.aplicarEscolha(
  assedio.school,
  get('cadeia-rival-volta-pelo-mestre'),
  'estrutura-para-bateria',
  { ano: 2028, mes: 'marco' }
);
ok(
  SituacoesService.normalizeState(segurou.school.situacoes).agendadas.length === 0,
  'resolver a continuação limpa a fila (sem duplicar)'
);

// Apelo que falha também agenda a volta da rival (quando: falha)
const apeloFalhou = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-rival-assedia-mestre'),
  'apelo-a-casa',
  { ano: 2027, mes: 'dezembro' },
  rngSequencia([0.99])
);
ok(
  apeloFalhou.registro.sucesso === false &&
    SituacoesService.normalizeState(apeloFalhou.school.situacoes).agendadas[0]?.situacaoId ===
      'cadeia-rival-volta-pelo-mestre',
  'apelo que falha agenda a volta da rival em 2 meses'
);
const apeloDeuCerto = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-rival-assedia-mestre'),
  'apelo-a-casa',
  { ano: 2027, mes: 'dezembro' },
  rngSequencia([0.1])
);
ok(
  apeloDeuCerto.registro.sucesso === true &&
    SituacoesService.normalizeState(apeloDeuCerto.school.situacoes).agendadas.length === 0,
  'apelo que dá certo não agenda continuação'
);

// Fornecedor: frete expresso -> exclusividade 3 meses depois
const frete = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-fornecedor-atrasa-peca'),
  'frete-expresso',
  { ano: 2027, mes: 'setembro' }
);
estado = SituacoesService.normalizeState(frete.school.situacoes);
ok(
  estado.agendadas[0]?.situacaoId === 'cadeia-fornecedor-cobra-exclusividade' &&
    SituacoesService.mesPorIndex(estado.agendadas[0].mesIndex) === 'dezembro',
  'frete expresso agenda a cobrança de exclusividade (setembro -> dezembro)'
);

// Auditoria: abrir livros -> resultado 3 meses depois; pagar limpa a flag
const auditoria = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-auditoria-teto-gastos'),
  'abrir-livros',
  { ano: 2027, mes: 'junho' }
);
estado = SituacoesService.normalizeState(auditoria.school.situacoes);
ok(
  estado.agendadas[0]?.situacaoId === 'cadeia-auditoria-resultado' && estado.flags['auditoria-aberta'],
  'abrir os livros agenda o resultado da auditoria e liga a flag'
);
const pagou = SituacoesService.aplicarEscolha(
  auditoria.school,
  get('cadeia-auditoria-resultado'),
  'pagar-multa-parcelada',
  { ano: 2027, mes: 'setembro' }
);
ok(
  !SituacoesService.normalizeState(pagou.school.situacoes).flags['auditoria-aberta'],
  'pagar a multa encerra a auditoria (flag desligada)'
);

// Intérprete: apoio -> volta por cima 2 meses depois
const apoio = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-interprete-perde-confianca'),
  'apoio-e-preparacao',
  { ano: 2027, mes: 'outubro' }
);
estado = SituacoesService.normalizeState(apoio.school.situacoes);
ok(
  estado.agendadas[0]?.situacaoId === 'cadeia-interprete-volta-por-cima' &&
    SituacoesService.mesPorIndex(estado.agendadas[0].mesIndex) === 'dezembro',
  'apoio ao intérprete agenda a volta por cima (outubro -> dezembro)'
);

// Remendo: remendar em novembro -> teste em janeiro
const remendo = SituacoesService.aplicarEscolha(
  escolaBase(),
  get('f1-alegoria-quebra-ensaio-tecnico'),
  'remendar-estrutura',
  { ano: 2027, mes: 'novembro' },
  rngSequencia([0.1])
);
estado = SituacoesService.normalizeState(remendo.school.situacoes);
ok(
  estado.agendadas[0]?.situacaoId === 'cadeia-remendo-alegoria-testa' &&
    SituacoesService.mesPorIndex(estado.agendadas[0].mesIndex) === 'janeiro',
  'remendar agenda o teste do remendo (novembro -> janeiro)'
);

// ------------------------------------------- reputação e save antigo
console.log('\n4) Reputação com patrocinadores e save antigo...');
const aceitou = SituacoesService.aplicarEscolha(
  comContrato,
  get('f1-patrocinador-ativacao-extra'),
  'aceitar-ativacao-extra',
  { ano: 2027, mes: 'novembro' }
);
ok(
  aceitou.school.patrociniosContrapartida?.reputacao === 56,
  'aceitar ativação sobe a reputação (50 -> 56) sem apagar o contrato'
);
ok(
  aceitou.school.patrociniosContrapartida?.contratos.length === 1,
  'contrato ativo preservado ao aplicar efeito de reputação'
);
const recusou = SituacoesService.aplicarEscolha(
  comContrato,
  get('f1-patrocinador-ativacao-extra'),
  'recusar-proteger-ensaio',
  { ano: 2027, mes: 'novembro' }
);
ok(
  recusou.school.patrociniosContrapartida?.reputacao === 42,
  'recusar ativação derruba a reputação (50 -> 42)'
);
const preview = SituacoesService.previewEfeitos(
  get('f1-patrocinador-ativacao-extra').escolhas[0],
  'especial'
);
ok(
  preview.some((p) => p.campo === 'patrocinioReputacao' && p.min === 6 && p.max === 6),
  'preview honesto mostra a faixa de reputação no modal'
);
// Save antigo: sem situacoes e sem patrociniosContrapartida
const antiga = escolaBase();
const resolveuAntiga = SituacoesService.aplicarEscolha(
  antiga,
  get('f1-chuva-prevista-desfile'),
  'plano-b-molhado',
  { ano: 2027, mes: 'janeiro' }
);
ok(
  resolveuAntiga.school.budget === antiga.budget - 90000 &&
    SituacoesService.normalizeState(resolveuAntiga.school.situacoes).historico.length === 1,
  'save antigo resolve situação F1 e registra no histórico'
);
const roundtrip: School = JSON.parse(JSON.stringify(segurou.school));
ok(
  SituacoesService.normalizeState(roundtrip.situacoes).historico.length ===
    SituacoesService.normalizeState(segurou.school.situacoes).historico.length,
  'estado com cadeias F1 sobrevive a roundtrip JSON do save'
);
// Escala por divisão continua valendo nas novas
const bronze = SituacoesService.aplicarEscolha(
  escolaBase({ division: 'bronze', budget: 300000 }),
  get('f1-rival-assedia-mestre'),
  'cobrir-proposta',
  { ano: 2027, mes: 'dezembro' }
);
ok(
  bronze.registro.efeitosAplicados.budget === -40000,
  'efeito em R$ escala pela divisão (Bronze paga 25% do Especial)'
);

console.log(`\n✅ ${passed} verificações passaram.`);
