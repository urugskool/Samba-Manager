/**
 * Teste do compositor local de sambas concorrentes (OriginalSambaComposer),
 * a linha que o Luiz escolheu como base oficial em 28/12/2026.
 *
 * Critério (queixa original do Luiz): os sambas concorrentes não podem surgir
 * iguais nem intercambiáveis — cada obra nasce do tema definido (título,
 * sinopse e roteiro). Dois enredos contrastantes, mesma escola e mesmo ano,
 * devem gerar 6 obras materialmente diferentes entre si e entre os temas,
 * sem refrão idêntico e sem versos gramaticalmente quebrados detectáveis por
 * regra simples (preposição+artigo sem contração, cláusula terminando em
 * "enquanto/onde", título terminando em ":", rótulo cru do roteiro).
 */
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { ParadeScriptService } from './src/services/paradeScriptService';
import { OriginalSambaComposer } from './src/services/originalSambaComposer';
import { School, Enredo } from './src/types/carnaval';

console.log('====================================================');
console.log('TEST SUITE: SAMBAS CONCORRENTES (COMPOSITOR LOCAL)');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  if (condition) {
    console.log(`✅ [PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`❌ [FAIL] ${testName} - ${detail || ''}`);
    failCount++;
  }
}

const baseSchool = INITIAL_SCHOOLS.find((s) => s.id === 'mangueira')!;

const enredoJapao: Enredo = {
  id: 'test_enredo_japao',
  title: 'Cerejeiras de Quioto: Samurais e o Sol Nascente',
  themeType: 'Cultural',
  synopsis:
    'A travessia dos imigrantes japoneses no Kasato Maru até o bairro da Liberdade. Os samurais guardam a honra do bushido enquanto as cerejeiras florescem sob o Monte Fuji. O portal torii recebe a comunidade em festa.',
  qualityBoost: 14,
  cost: 200000,
  thematicUniverse: 'japao'
};

const enredoFutebol: Enredo = {
  id: 'test_enredo_futebol',
  title: 'O Grito de Gol da Várzea',
  themeType: 'Cultural',
  synopsis:
    'Nos campinhos de terra da várzea nasce o drible moleque com bola de meia. A torcida empurra o time até o Maracanã, onde o grito de gol abraça o Brasil inteiro.',
  qualityBoost: 14,
  cost: 200000,
  thematicUniverse: 'futebol'
};

function composeSix(enredo: Enredo) {
  const school: School = { ...baseSchool, currentEnredo: enredo };
  ParadeScriptService.clearCache(school.id);
  const script = ParadeScriptService.getOrGenerateParadeScript(school, 'especial');
  return Array.from({ length: 6 }, (_, i) =>
    OriginalSambaComposer.composeOriginalCandidate(school, enredo, script, i, 0)
  );
}

const sambasJapao = composeSix(enredoJapao);
const sambasFutebol = composeSix(enredoFutebol);
const todos = [...sambasJapao, ...sambasFutebol];

// 1. Seis obras por tema, com títulos próprios
assert(sambasJapao.length === 6 && sambasFutebol.length === 6, '1. Seis sambas concorrentes por enredo');
assert(
  new Set(sambasJapao.map((s) => s.title)).size === 6,
  '1.1 Japão: seis títulos distintos',
  sambasJapao.map((s) => s.title).join(' ; ')
);
assert(
  new Set(sambasFutebol.map((s) => s.title)).size === 6,
  '1.2 Futebol: seis títulos distintos',
  sambasFutebol.map((s) => s.title).join(' ; ')
);

// 2. Nenhum refrão idêntico entre temas nem dentro do mesmo tema
{
  const refrains = todos.map((s) => s.refrain.trim().toLowerCase());
  assert(new Set(refrains).size === refrains.length, '2. Nenhum refrão idêntico entre as 12 obras');
  const lyrics = todos.map((s) => s.fullLyrics.trim().toLowerCase());
  assert(new Set(lyrics).size === lyrics.length, '2.1 Nenhuma letra idêntica entre as 12 obras');
}

// 3. Obras ancoradas no próprio tema (não intercambiáveis)
{
  const japaoText = sambasJapao.map((s) => s.fullLyrics).join('\n');
  const futebolText = sambasFutebol.map((s) => s.fullLyrics).join('\n');
  assert(/quioto|samurai|cerejeira|kasato|torii|fuji|sakura/i.test(japaoText), '3. Japão: letras citam o tema japonês');
  assert(/várzea|maracanã|gol|campinhos|torcida|bola de meia/i.test(futebolText), '3.1 Futebol: letras citam o tema do futebol');
  assert(!/maracanã|várzea|campinhos/i.test(japaoText), '3.2 Japão: sem vazamento do tema futebol');
  assert(!/quioto|samurai|cerejeira|kasato/i.test(futebolText), '3.3 Futebol: sem vazamento do tema Japão');
  // Cada obra individual carrega ao menos um termo do próprio enredo
  const japaoTerms = /quioto|samurai|cerejeira|kasato|torii|fuji|sakura|bushido|japão|liberdade/i;
  const futebolTerms = /várzea|maracanã|gol|campinhos|torcida|bola|drible|futebol/i;
  assert(
    sambasJapao.every((s) => japaoTerms.test(s.fullLyrics)),
    '3.4 Japão: cada obra cita o próprio enredo'
  );
  assert(
    sambasFutebol.every((s) => futebolTerms.test(s.fullLyrics)),
    '3.5 Futebol: cada obra cita o próprio enredo'
  );
}

// 4. Estrutura completa da letra
{
  const kinds = ['primeira_parte', 'refrao_meio', 'segunda_parte', 'refrao_principal'];
  assert(
    todos.every((s) => kinds.every((k) => s.sections.some((sec) => sec.kind === k && sec.lines.length >= 3))),
    '4. Todas as obras têm 1ª parte, refrão do meio, 2ª parte e refrão principal'
  );
}

// 5. Sem versos gramaticalmente quebrados detectáveis por regra simples
{
  const brokenPatterns: { label: string; regex: RegExp }[] = [
    { label: 'preposição+artigo sem contração ("em o", "de a")', regex: /\b(em|de)\s+(o|a|os|as)\b/i },
    { label: 'artigo duplicado ("do o", "da a", "do a")', regex: /\b(do|da|dos|das|no|na|nos|nas)\s+(o|a|os|as)\b/i },
    { label: 'verso terminando em conjunção/cláusula aberta', regex: /\b(enquanto|onde|quando|como|que)\s*$/i },
    { label: 'verso terminando em preposição/artigo solto', regex: /\s(de|da|do|em|no|na|com|por|para|sob|e|ou|a|o)\s*$/i },
    { label: 'rótulo cru do roteiro ("Alegoria (Carro N):")', regex: /Alegoria\s*\(Carro\s*\d+\)/i },
    { label: 'aspas abertas sem fechamento', regex: /“[^”]*$/ }
  ];
  for (const { label, regex } of brokenPatterns) {
    const offenders: string[] = [];
    for (const samba of todos) {
      for (const sec of samba.sections) {
        for (const line of sec.lines) {
          if (regex.test(line.trim())) offenders.push(`[${samba.title}] ${line}`);
        }
      }
    }
    assert(offenders.length === 0, `5. Sem ${label}`, offenders.slice(0, 3).join(' ; '));
  }
  const badTitles = todos.filter((s) => /[:—-]\s*$/.test(s.title.trim()));
  assert(badTitles.length === 0, '5.1 Títulos sem terminar em ":" ou travessão', badTitles.map((s) => s.title).join(' ; '));
}

// 6. Auditoria narrativa presente e dentro da escala
{
  assert(
    todos.every(
      (s) =>
        s.narrativeAudit &&
        s.narrativeAudit.overallCoverage >= 0 &&
        s.narrativeAudit.overallCoverage <= 100 &&
        s.referenceMap &&
        s.referenceMap.scriptSectorsUsed.length > 0
    ),
    '6. Auditoria narrativa e mapa de referências presentes nas 12 obras'
  );
}

// 7. Determinismo: mesma escola/ano/tema gera a mesma disputa
{
  const again = composeSix(enredoJapao);
  assert(
    again.every((s, i) => s.title === sambasJapao[i].title && s.fullLyrics === sambasJapao[i].fullLyrics),
    '7. Determinístico para mesma escola, ano e tema'
  );
}

// Exemplos reais para o relatório
console.log('\n--- Exemplos gerados (Mangueira, mesmo ano) ---');
for (const [label, sambas] of [
  ['Japão', sambasJapao],
  ['Futebol', sambasFutebol]
] as const) {
  const first = sambas[0];
  console.log(`\n[${label}] Samba 1 (${first.styleLabel}): ${first.title}`);
  console.log(first.sections.find((s) => s.kind === 'refrao_principal')?.lines.join('\n'));
}

console.log('\n====================================================');
console.log(`TOTAL PASS: ${passCount} | TOTAL FAIL: ${failCount}`);
console.log('====================================================\n');

process.exit(failCount > 0 ? 1 : 0);
