/**
 * Teste do gerador temático (linha GitHub/Gemini).
 *
 * Histórico: a versão anterior deste teste assumia que as escolas iniciais
 * carregavam os enredos temáticos canônicos (Japão na Viradouro etc.). Os
 * dados atuais têm outros enredos ("Pra cima, Ciça!", "Bembé"...), então o
 * teste falhava 11/15 sem o motor estar quebrado — teste desatualizado vs
 * dados. NÃO editamos os dados do produto para agradar teste velho.
 *
 * Agora o teste aplica os presets canônicos via EnredoService.getThematicPreset
 * e valida a fidelidade do roteiro gerado. Isso expôs (e agora trava) o bug
 * real de fidelidade: Japão, futebol e IA caíam no universo lúdico/circo por
 * palavras formulaicas da sinopse ("sonho", "fantasia", "infância"), com
 * sujeito poético truncado ("O Voo das Garças de", "Maracan").
 */
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { ParadeScriptService } from './src/services/paradeScriptService';
import { EnredoService } from './src/services/enredoService';
import { School, Enredo } from './src/types/carnaval';

console.log('====================================================');
console.log('TEST SUITE: GERADOR TEMÁTICO (SAMBA MANAGER)');
console.log('CRITÉRIO PRINCIPAL: "O ENREDO DITA O DESFILE"');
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

function scriptForPreset(
  key: 'japao' | 'egito' | 'amazonia' | 'futebol' | 'inteligencia_artificial' | 'astronomia',
  division: 'especial' | 'ouro' = 'especial'
) {
  const enredo = EnredoService.getThematicPreset(key, baseSchool, 2027);
  const school: School = { ...baseSchool, id: `test_${key}_${division}`, currentEnredo: enredo };
  ParadeScriptService.clearCache(school.id);
  return { enredo, script: ParadeScriptService.getOrGenerateParadeScript(school, division) };
}

function scriptText(script: ReturnType<typeof scriptForPreset>['script']): string {
  return [
    ...script.setores.map((s) => `${s.title} ${s.themeSynopsis || ''}`),
    ...script.elements.map((e) => `${e.name} ${e.description || ''}`)
  ].join(' | ');
}

// 1. Japão: universo próprio, sem sequestro lúdico
{
  const { enredo, script } = scriptForPreset('japao');
  const text = scriptText(script);
  assert(enredo.thematicUniverse === 'japao', '1. Japão: preset carrega universo explícito', enredo.thematicUniverse);
  assert(/samurai|sol nascente|kasato|sakura|quioto|torii|kinkaku/i.test(text), '1.1 Japão: roteiro caracterizado com cultura japonesa');
  assert(!/picadeiro|carrossel|respeitável público/i.test(text), '1.2 Japão: sem sequestro pelo universo lúdico/circo');
  const abreAlas = script.elements.find((e) => e.type === 'abre_alas');
  assert(!!abreAlas && /kinkaku|torii|templo|sol nascente/i.test(abreAlas.name), '1.3 Japão: abre-alas temático', abreAlas?.name);
}

// 2. Egito
{
  const { script } = scriptForPreset('egito');
  const text = scriptText(script);
  assert(/faraó|pirâmide|tutancâmon|nilo|anúbis|cleópatra|gizé/i.test(text), '2. Egito: roteiro caracterizado com história egípcia');
  const baianas = script.elements.find((e) => e.type === 'baianas');
  assert(!!baianas && /íris|nilo|sacerdotisas/i.test(baianas.name), '2.1 Egito: baianas temáticas', baianas?.name);
}

// 3. Amazônia
{
  const { script } = scriptForPreset('amazonia');
  const text = scriptText(script);
  assert(/samaúma|floresta|encantados|amazônia|mata/i.test(text), '3. Amazônia: roteiro caracterizado com floresta e encantados');
  const bateria = script.elements.find((e) => e.type === 'bateria');
  assert(!!bateria && /mata|floresta|selva/i.test(bateria.name), '3.1 Amazônia: bateria temática', bateria?.name);
}

// 4. Futebol: sem circo, sem "Maracan" truncado
{
  const { enredo, script } = scriptForPreset('futebol');
  const text = scriptText(script);
  assert(enredo.thematicUniverse === 'futebol', '4. Futebol: preset carrega universo explícito');
  assert(/futebol|maracanã|gol|drible|várzea|chuteira|campinhos/i.test(text), '4.1 Futebol: roteiro caracterizado com futebol');
  assert(!/picadeiro|carrossel|respeitável público/i.test(text), '4.2 Futebol: sem sequestro pelo universo lúdico/circo');
  assert(!/Maracan(?![ãa-záéíóúâêôãõç])/i.test(text), '4.3 Futebol: "Maracanã" sem corte de acento');
}

// 5. Inteligência Artificial
{
  const { script } = scriptForPreset('inteligencia_artificial');
  const text = scriptText(script);
  assert(/algoritmo|inteligência artificial|código|androide|máquina|chip/i.test(text), '5. IA: roteiro caracterizado com tecnologia');
  assert(!/picadeiro|castelo de papel|para sempre criança/i.test(text), '5.1 IA: sem sequestro pelo universo lúdico');
}

// 6. Astronomia
{
  const { script } = scriptForPreset('astronomia');
  const text = scriptText(script);
  assert(/galáxia|cosmos|universo|estrelas|big bang|infinito/i.test(text), '6. Astronomia: roteiro caracterizado com cosmos');
}

// 7. Nenhum nome truncado em preposição/artigo nos presets
{
  const keys = ['japao', 'egito', 'amazonia', 'futebol', 'inteligencia_artificial', 'astronomia'] as const;
  const truncated: string[] = [];
  for (const key of keys) {
    const { script } = scriptForPreset(key);
    for (const el of script.elements) {
      const name = el.name.replace(/[”"]/g, '').trim();
      if (/\s(de|da|do|das|dos|em|no|na|e|a|o|ao)$/i.test(name)) truncated.push(`${key}: ${name}`);
    }
    for (const setor of script.setores) {
      if (/\s(de|da|do|em|no|na|e|a|o)”?$/i.test(setor.title.trim())) truncated.push(`${key} setor: ${setor.title}`);
    }
  }
  assert(truncated.length === 0, '7. Sem nomes de elementos/setores truncados em preposição', truncated.join(' ; '));
}

// 8. Enredo livre (sem preset): detecção por pontuação não sequestra
{
  const customEnredo: Enredo = {
    id: 'enr_custom_cinema',
    title: 'Luzes da Ribalta: Chaplin, o Cinema Mudo e a Ilusão na Passarela',
    themeType: 'Cultural',
    synopsis:
      'A era dourada do cinema clássico, o vagabundo Carlitos, as películas preto e branco e a magia das telas de projeção no Carnaval carioca.',
    qualityBoost: 14,
    cost: 180000
  };
  const school: School = { ...baseSchool, id: 'test_custom_cinema', currentEnredo: customEnredo };
  ParadeScriptService.clearCache(school.id);
  const script = ParadeScriptService.getOrGenerateParadeScript(school, 'especial');
  assert(/cinema|ribalta|chaplin|película|tela|luzes/i.test(scriptText(script)), '8. Enredo livre de cinema gera roteiro de cinema');
}

// 9. Armadilhas de substring: "gol" em Angola e "nilo" em Danilo não disparam tema
{
  const trapEnredo: Enredo = {
    id: 'enr_trap',
    title: 'Nzinga de Angola: A Rainha Guerreira',
    themeType: 'Histórico',
    synopsis: 'A trajetória de Nzinga, rainha de Angola, e de Danilo, cronista da corte, na resistência contra a colonização.',
    qualityBoost: 14,
    cost: 180000
  };
  const school: School = { ...baseSchool, id: 'test_trap', currentEnredo: trapEnredo };
  ParadeScriptService.clearCache(school.id);
  const script = ParadeScriptService.getOrGenerateParadeScript(school, 'especial');
  const text = scriptText(script);
  assert(!/maracanã|chuteira|várzea/i.test(text), '9. "Angola" não vira futebol');
  assert(!/faraó|pirâmides de gizé/i.test(text), '9.1 "Danilo" não vira Egito');
}

// 10. Troca dinâmica de enredo invalida e regenera
{
  const school: School = {
    ...baseSchool,
    id: 'test_switch',
    currentEnredo: EnredoService.getThematicPreset('japao', baseSchool, 2027)
  };
  ParadeScriptService.clearCache(school.id);
  const before = ParadeScriptService.getOrGenerateParadeScript(school, 'especial');
  const switched: School = {
    ...school,
    currentEnredo: EnredoService.getThematicPreset('futebol', baseSchool, 2027)
  };
  ParadeScriptService.clearCache(switched.id);
  const after = ParadeScriptService.getOrGenerateParadeScript(switched, 'especial');
  assert(/samurai|quioto|sakura/i.test(scriptText(before)), '10. Antes da troca: Japão');
  assert(/maracanã|várzea|chuteira/i.test(scriptText(after)), '10.1 Depois da troca: futebol');
}

// 11. Divisão Série Ouro: regulamento próprio (18 alas de desfile + obrigatórias)
{
  const { script } = scriptForPreset('japao', 'ouro');
  assert(script.division === 'ouro', '11. Série Ouro: divisão preservada');
  assert(
    script.obrigatoriedades.totalAlas >= 18 && script.obrigatoriedades.totalAlas <= 22,
    '11.1 Série Ouro: total de alas dentro do regulamento da divisão',
    String(script.obrigatoriedades.totalAlas)
  );
  assert(/samurai|quioto|sakura/i.test(scriptText(script)), '11.2 Série Ouro: caracterização temática mantida');
}

// 12. Escolas iniciais atuais: roteiro válido para o enredo que elas têm hoje
{
  const invalid: string[] = [];
  for (const school of INITIAL_SCHOOLS.slice(0, 12)) {
    if (!school.currentEnredo) continue;
    ParadeScriptService.clearCache(school.id);
    const script = ParadeScriptService.getOrGenerateParadeScript(school, 'especial');
    if (!script.setores.length || !script.elements.length) invalid.push(school.id);
  }
  assert(invalid.length === 0, '12. Escolas iniciais geram roteiro válido com os enredos atuais', invalid.join(','));
}

console.log('\n====================================================');
console.log(`TOTAL PASS: ${passCount} | TOTAL FAIL: ${failCount}`);
console.log('====================================================\n');

process.exit(failCount > 0 ? 1 : 0);
