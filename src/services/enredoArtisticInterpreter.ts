import { Enredo, EnredoThemeType, School } from '../types/carnaval';
import { SambaLyricSection, SambaStyleProfile } from '../types/sambaDispute';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { getLabDirectionOptions } from './laboratorioEnredoService';

export type ThematicUniverse =
  | 'afro'
  | 'religioso'
  | 'japao'
  | 'egito'
  | 'futebol'
  | 'inteligencia_artificial'
  | 'cosmos'
  | 'amazonia'
  | 'sertao'
  | 'historico'
  | 'critica_social'
  | 'mitologia'
  | 'poesia_boemia'
  | 'homenagem'
  | 'ludico'
  | 'ciencia_futuro'
  | 'cultural';

export interface SectorBlueprint {
  sectorNumber: number;
  poeticTitle: string;
  fullTitle: string;
  narrativeStage: 'abertura' | 'desenvolvimento' | 'encerramento';
  curatorialThesis: string;
  conceptualSummary: string;
  dominantMood: string;
  paletteNames: string;
  paletteHex: string[];
  keySymbol: string;
  featuredFigure: string;
  featuredSetting: string;
}

export interface ArtisticPlasticDetails {
  paletaCores: string[];
  elementosVisuais: string;
  destaquesComposicoes?: string;
  chassiOuModulos?: string;
  aderecos?: string;
  esculturas?: string;
  estruturaFantasia?: string;
  iluminacaoEEfeitos?: string;
  significadoSimbolico?: string;
}

export interface EnredoArtisticContext {
  universe: ThematicUniverse;
  schoolName: string;
  schoolNeighborhood: string;
  schoolSymbol: string;
  schoolPrimaryColorName: string;
  schoolSecondaryColorName: string;
  enredoTitle: string;
  coreSubject: string;
  poeticSubjectShort: string;
  figures: string[];
  iconography: string[];
  places: string[];
  motifs: string[];
  paletteHex: string[];
  paletteDescription: string;
  hasResearch: boolean;
  seed: number;
  labPlasticDirective?: string;
  labNarrativeDirective?: string;
  labStructuralDirective?: string;
}

interface UniverseProfile {
  label: string;
  defaultFigures: string[];
  defaultIconography: string[];
  defaultPlaces: string[];
  defaultMotifs: string[];
  paletteHex: string[];
  paletteDescription: string;
  materialsPool: string[][];
  sectorArcs: {
    titleTemplates: ((ctx: EnredoArtisticContext) => string)[];
    mood: string;
    thesisBuilder: (ctx: EnredoArtisticContext, figure: string, place: string, symbol: string) => string;
  }[];
  alaArchetypes: {
    nameBuilder: (ctx: EnredoArtisticContext, figure: string, symbol: string, place: string) => string;
    meaningBuilder: (ctx: EnredoArtisticContext, figure: string, symbol: string, place: string, sectorName: string) => string;
    headpiece: string;
    body: string;
    backpack: string;
    handProp: string;
    fabrics: string;
  }[];
  sculptureThemes: {
    central: (ctx: EnredoArtisticContext, figure: string, symbol: string) => string;
    laterals: (ctx: EnredoArtisticContext, symbol: string, place: string) => string;
    architecture: string;
    propsAndFinish: string;
    lighting: string;
    highlightsCast: (figure: string, symbol: string) => string;
  }[];
  comissaoCharacters: string[];
  comissaoProp: string;
  comissaoChoreoTone: string;
  baianasConcept: {
    titlePrefix: string;
    symbolism: string;
    skirtDetails: string;
    headDetails: string;
  };
  bateriaConcept: {
    titlePrefix: string;
    costumeBody: string;
    headgear: string;
    percussionFlavor: string;
  };
  passistasConcept: {
    titlePrefix: string;
    silhouette: string;
  };
  velhaGuardaConcept: {
    titlePrefix: string;
    tailoring: string;
  };
  sambaImagery: {
    sacredCall: string;
    rhythmWord: string;
    emblemWord: string;
    journeyVerb: string;
    climaxImage: string;
    celebrationCry: string;
  };
  // Títulos temáticos próprios do abre-alas e da última alegoria.
  // Sem eles, o abre-alas usa o portal genérico e o fechamento usa o
  // título do setor final (nunca "A Apoteose Eterna de ..." para todos).
  openingFloatTitle?: (ctx: EnredoArtisticContext) => string;
  closingFloatTitle?: (ctx: EnredoArtisticContext) => string;
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function pick<T>(arr: T[], idx: number): T {
  return arr[((idx % arr.length) + arr.length) % arr.length];
}

function cleanPhrase(raw: string): string {
  return raw
    .replace(/["'“”«»]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[-–—•\d.\s]+/, '')
    .replace(/[,;:.]+$/, '')
    .trim();
}

function titleCasePt(str: string): string {
  const minor = new Set(['de', 'da', 'do', 'dos', 'das', 'e', 'em', 'no', 'na', 'nos', 'nas', 'a', 'o', 'as', 'os', 'ao', 'aos', 'por', 'para', 'com', 'sem', 'sob', 'que']);
  return cleanPhrase(str)
    .split(/\s+/)
    .map((word, idx) => {
      const lower = word.toLowerCase();
      if (idx > 0 && minor.has(lower)) return lower;
      // Capitaliza também depois de hífen: "Nipo-Brasileira", "Futebol-Arte".
      return lower
        .split('-')
        .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : part))
        .join('-');
    })
    .join(' ');
}

/**
 * Converte hex de cor da escola em nome poético carnavalesco (nunca joga "#1e40af" cru no texto)
 */
export function hexToCarnivalColorName(hex?: string): string {
  if (!hex) return 'ouro velho';
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return 'ouro real';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return 'ouro real';

  if (r > 230 && g > 230 && b > 230) return 'branco marfim';
  if (r < 45 && g < 45 && b < 55) return 'preto ônix';
  if (r > 190 && g > 140 && b < 80) return 'ouro solar';
  if (r > 170 && g < 80 && b < 90) return 'vermelho carmim';
  if (r > 180 && g < 110 && b > 120) return 'rosa mangueira';
  if (r < 85 && g > 125 && b < 105) return 'verde esmeralda';
  if (r < 85 && g > 105 && b > 165) return 'azul pavão';
  if (r < 75 && g < 95 && b > 140) return 'azul cobalto';
  if (r > 110 && g < 85 && b > 150) return 'púrpura real';
  if (r > 170 && g > 85 && b < 60) return 'terracota dourada';
  if (r > 150 && g > 150 && b > 165) return 'prata lunar';
  return 'ouro imperial';
}

/**
 * Extrai o assunto central poético sem replicar subtítulos burocráticos
 */
function extractCoreSubject(enredo: Enredo, dossier?: any): { coreSubject: string; poeticSubjectShort: string } {
  const dossierTheme = typeof dossier?.theme === 'string' ? cleanPhrase(dossier.theme) : '';
  const rawTitle = cleanPhrase(enredo.title || 'A Chama do Carnaval');

  // Remove prefixos comuns de abordagens automáticas para chegar à essência do tema
  const stripped = rawTitle
    .replace(/^(?:Nas Asas do Sobrenatural:\s*O Canto Místico e os Encantados de\s+)/i, '')
    .replace(/^(?:A Epopeia Viva da Memória:\s*O Legado Heroico e as Batalhas de\s+)/i, '')
    .replace(/^(?:O Grito que Ecoa no Peito:\s*A Voz do Povo e a Resistência em\s+)/i, '')
    .replace(/^(?:Sinfonia das Cores e Poesia:\s*O Sonho e o Encanto de\s+)/i, '')
    .trim();

  const core = dossierTheme.length >= 3 && dossierTheme.length <= 56
    ? dossierTheme
    : stripped.length >= 4
    ? stripped
    : rawTitle;

  return {
    coreSubject: core,
    poeticSubjectShort: derivePoeticSubjectShort(core)
  };
}

const MINOR_WORDS = new Set([
  'de', 'da', 'do', 'das', 'dos', 'e', 'em', 'no', 'na', 'nos', 'nas', 'a', 'o',
  'as', 'os', 'ao', 'aos', 'à', 'às', 'por', 'para', 'com', 'sem', 'sob', 'que',
  'um', 'uma', 'uns', 'umas', 'pelo', 'pela', 'pelos', 'pelas', 'ao', 'num', 'numa'
]);

function stripLeadingMinorWords(phrase: string): string {
  const words = phrase.split(/\s+/).filter(Boolean);
  while (words.length > 1 && MINOR_WORDS.has(words[0].toLowerCase().replace(/[,;:!?]+$/, ''))) {
    words.shift();
  }
  return words.join(' ');
}

/**
 * Remove artigo inicial de figuras/iconografia/lugares para os moldes
 * "de ${figura}" não gerarem "de o Público Apaixonado".
 */
function stripLeadingArticle(phrase: string): string {
  return phrase.replace(/^(?:O|A|Os|As|Um|Uma)\s+/, '').trim();
}

function stripTrailingMinorWords(phrase: string): string {
  const words = phrase.split(/\s+/).filter(Boolean);
  while (words.length > 1 && MINOR_WORDS.has(words[words.length - 1].toLowerCase().replace(/[,;:!?]+$/, ''))) {
    words.pop();
  }
  return words.join(' ').replace(/[,;:!?]+$/, '').trim();
}

/**
 * Assunto poético curto a partir do título, sem cortar frase no meio:
 * usa o primeiro segmento completo do título (antes de ':' ou ' - '),
 * acumula segmentos de vírgula até ter corpo, corta oração relativa
 * ("... que ...") e nunca termina em preposição/artigo solto.
 * Ex.: "O Império do Sol Nascente: O Voo das Garças de Quioto, ..."
 *   -> "Império do Sol Nascente" (antes: "O Voo das Garças de").
 */
function derivePoeticSubjectShort(core: string): string {
  const cleaned = cleanPhrase(core).replace(/[!?]+$/, '').trim();

  // Segmento principal: primeiro trecho antes de ':' que não termine em
  // palavra menor (prefixos-invocação tipo "O Canto Sagrado de: ..." cedem
  // lugar ao segmento seguinte).
  const colonSegments = cleaned.split(':').map((s) => s.trim()).filter(Boolean);
  let main = colonSegments[0] || cleaned;
  if (colonSegments.length > 1 && stripTrailingMinorWords(main) !== main.replace(/[,;:!?]+$/, '')) {
    main = colonSegments[1];
  }

  // Antes de travessão/hífen de subtítulo e de fim de frase
  // ("Viva o hoje! O amanhã? Fica pra depois" -> "Viva o hoje").
  main = main.split(/\s+[-–—]\s+/)[0].trim();
  const sentenceHead = main.split(/[!?]/)[0].trim();
  if (sentenceHead.split(/\s+/).filter(Boolean).length >= 2) {
    main = sentenceHead;
  }

  // Oração relativa só corta se sobrar assunto com corpo; senão mantém
  // o começo da oração ("O ar que se respira agora..." -> "ar que se respira").
  const queMatch = main.match(/\s+que\s+/i);
  if (queMatch && queMatch.index !== undefined) {
    const before = main.slice(0, queMatch.index).trim();
    if (before.split(/\s+/).filter(Boolean).length >= 3) {
      main = before;
    } else {
      main = main.split(/\s+/).slice(0, before.split(/\s+/).filter(Boolean).length + 3).join(' ');
    }
  }

  // Acumula segmentos de vírgula até o assunto ter pelo menos 3 palavras
  // ("Amazônia, o Coração Verde da Terra", "Macumbembê, Samborembá").
  const commaSegments = main.split(',').map((s) => s.trim()).filter(Boolean);
  let subject = commaSegments[0] || main;
  for (let i = 1; i < commaSegments.length && subject.split(/\s+/).length < 3; i++) {
    subject = `${subject}, ${stripLeadingMinorWords(commaSegments[i])}`;
  }

  subject = stripLeadingMinorWords(subject);
  // Advérbio inicial de oração não é assunto ("Onde o Mar Abraça a Lagoa"
  // -> "Mar Abraça a Lagoa").
  subject = subject.replace(/^(?:Onde|Quando|Como)\s+(?:o|a|os|as)\s+/i, '');

  // Teto de 6 palavras, recuando até uma fronteira limpa.
  const words = subject.split(/\s+/).filter(Boolean);
  if (words.length > 6) {
    subject = stripTrailingMinorWords(words.slice(0, 6).join(' '));
  }

  subject = stripTrailingMinorWords(subject);
  return subject.length >= 2 ? subject : cleaned;
}

/**
 * Extrai nomes próprios / figuras / lugares da sinopse sem nunca devolver frases truncadas
 */
function extractNamedEntities(text: string): string[] {
  if (!text) return [];
  const blocked = new Set([
    'O', 'A', 'Os', 'As', 'Um', 'Uma', 'Em', 'No', 'Na', 'Nos', 'Nas', 'De', 'Do', 'Da',
    'Dos', 'Das', 'Por', 'Para', 'Com', 'Sem', 'Mas', 'Que', 'Quando', 'Onde', 'Entre',
    'Sobre', 'Sob', 'Mais', 'Neste', 'Nesta', 'Nessa', 'Nesse', 'Aqui', 'Ali', 'Cada',
    'Todo', 'Toda', 'Todos', 'Todas', 'Seu', 'Sua', 'Seus', 'Suas', 'Era', 'Foi', 'São',
    'Escola', 'Samba', 'Carnaval', 'Desfile', 'Enredo', 'Sinopse', 'Setor', 'Sapucaí',
    'Avenida', 'Passarela', 'Comunidade', 'Pavilhão', 'Bateria', 'Alegoria', 'Abram',
    'Senhores', 'Venha', 'Antes', 'Depois', 'Assim', 'Além', 'Pelo', 'Pela'
  ]);

  // Unicode de verdade: \b do JS não enxerga letras acentuadas e cortava
  // "Maracanã" -> "Maracan", "Macumbembê" -> "Macumbemb".
  const regex = /(?<![\p{L}])([\p{Lu}][\p{Ll}]{2,}(?:\s+(?:de|da|do|dos|das|e)\s+[\p{Lu}][\p{Ll}]{2,}|\s+[\p{Lu}][\p{Ll}]{2,}){0,2})(?![\p{L}])/gu;
  const found: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const candidate = cleanPhrase(match[1]);
    const firstWord = candidate.split(/\s+/)[0];
    if (
      candidate.length >= 4 &&
      candidate.length <= 36 &&
      !blocked.has(candidate) &&
      !blocked.has(firstWord) &&
      !found.includes(candidate)
    ) {
      found.push(candidate);
    }
  }
  return found.slice(0, 10);
}

const KNOWN_UNIVERSES: ThematicUniverse[] = [
  'afro', 'religioso', 'japao', 'egito', 'futebol', 'inteligencia_artificial',
  'cosmos', 'amazonia', 'sertao', 'historico', 'critica_social', 'mitologia',
  'poesia_boemia', 'homenagem', 'ludico', 'ciencia_futuro', 'cultural'
];

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/**
 * Palavras-sinal por universo (sem acento). Sinais específicos (samurai,
 * faraó, chuteira, algoritmo, galáxia) pesam mais que palavras genéricas
 * de sinopse (sonho, fantasia, futuro), que antes sequestravam Japão,
 * Futebol e IA para o universo lúdico.
 */
const UNIVERSE_SIGNALS: Partial<Record<ThematicUniverse, string[]>> = {
  japao: ['japao', 'samurai', 'sakura', 'cerejeira', 'kasato', 'quioto', 'bushido', 'xinto', 'torii', 'kabuki', 'taiko', 'gueixa', 'monte fuji', 'sol nascente', 'oriente', 'imigracao japonesa', 'nipo'],
  egito: ['egito', 'farao', 'piramide', 'nilo', 'tutancamon', 'anubis', 'cleopatra', 'hieroglifo', 'esfinge', 'horus', 'isis', 'gize', 'sarcófago', 'sarcofago'],
  futebol: ['futebol', 'maracana', 'chuteira', 'drible', 'varzea', 'bola de meia', 'gramado', 'garrincha', 'pele', 'torcida', 'camisa canarinho', 'gol'],
  inteligencia_artificial: ['inteligencia artificial', 'algoritmo', 'androide', 'redes neurais', 'cibernet', 'maquina pensante', 'silicio', 'robo', 'singularidade'],
  cosmos: ['astronomia', 'galaxia', 'cosmos', 'big bang', 'telescopio', 'nebulosa', 'constelacao', 'planeta', 'orbita', 'estelar', 'universo'],
  afro: ['orixa', 'ogum', 'oxum', 'xango', 'iansa', 'oxossi', 'iemanja', 'oxala', 'exu', 'candomble', 'umbanda', 'quilombo', 'palmares', 'zumbi', 'dandara', 'terreiro', 'ioruba', 'axe', 'kalunga', 'baoba', 'orun', 'aiye', 'africa', 'macumb', 'bembé', 'bembe'],
  religioso: ['religiao', 'romaria', 'procissao', 'cirio', 'catedral', 'basilica', 'santuario', 'milagre', 'padroeir', 'devocao', 'evangelho', 'biblia', 'altar', 'liturgia', 'sincretismo'],
  amazonia: ['amazon', 'indigen', 'paje', 'xama', 'floresta', 'samauma', 'iara', 'curupira', 'icamiaba', 'yanomami', 'tupi', 'guarani', 'rio negro', 'solimoes', 'vitoria-regia', 'mata atlantica', 'pantanal', 'encantados', 'igarap'],
  sertao: ['sertao', 'cangaco', 'lampiao', 'maria bonita', 'cordel', 'xilogravura', 'caatinga', 'nordeste', 'mandacaru', 'padre cicero', 'vaqueiro', 'forro', 'baiao', 'frevo', 'maracatu', 'juazeiro'],
  critica_social: ['favela', 'periferia', 'operari', 'trabalhador', 'resistencia', 'mordaca', 'oprimid', 'manifesto', 'desigualdade', 'invisiveis', 'protesto', 'cidadania'],
  mitologia: ['mitolog', 'olimpo', 'oraculo', 'profecia', 'sobrenatural', 'deuses', 'nordic', 'lenda', 'fabula', 'astrolog', 'zodiaco', 'alquimia'],
  ciencia_futuro: ['ciencia', 'invenção', 'invencao', 'engrenag', 'eletricidade', 'tecnolog', 'futuro'],
  ludico: ['circo', 'brinquedo', 'infancia', 'palhaco', 'pierro', 'colombina', 'carrossel', 'faz de conta', 'marionete', 'sonho', 'fantasia', 'magica'],
  homenagem: ['homenagem', 'biografia', 'trajetoria', 'baluarte', 'patrono'],
  historico: ['imperio', 'colonia', 'barroco', 'revolucao', 'independencia', 'republica', 'seculo', 'monarquia', 'galeao', 'inconfid', 'batalha', 'coroa', 'navegac'],
  poesia_boemia: ['poesia', 'boemia', 'serenata', 'lapa', 'violao', 'aquarela', 'soneto', 'literatura', 'teatro', 'pintura', 'armorial', 'samba-cancao']
};

const THEME_TYPE_AFFINITY: Partial<Record<string, ThematicUniverse>> = {
  'Afro-brasileiro': 'afro',
  'Afro-Brasileiro': 'afro',
  'Religioso': 'religioso',
  'Ambiental & Natureza': 'amazonia',
  'Crítica Social': 'critica_social',
  'Mitológico': 'mitologia',
  'Ciência e Tecnologia': 'ciencia_futuro',
  'Ciência & Tecnologia': 'ciencia_futuro',
  'Lúdico': 'ludico',
  'Homenagem': 'homenagem',
  'Histórico': 'historico',
  'Literário & Artes': 'poesia_boemia'
};

function detectThematicUniverse(enredo: Enredo, dossier?: any): ThematicUniverse {
  // Vínculo explícito (preset/núcleo conhecido) vence qualquer palavra da sinopse.
  const explicit = enredo.thematicUniverse as ThematicUniverse | undefined;
  if (explicit && KNOWN_UNIVERSES.includes(explicit)) {
    return explicit;
  }

  const title = normalizeForMatch(`${enredo.title} ${dossier?.theme || ''}`);
  const body = normalizeForMatch(`${enredo.synopsis || ''} ${dossier?.historicalContext || ''}`);

  const scores = new Map<ThematicUniverse, number>();
  const add = (universe: ThematicUniverse, points: number) =>
    scores.set(universe, (scores.get(universe) || 0) + points);

  const affinity = THEME_TYPE_AFFINITY[enredo.themeType];
  if (affinity) add(affinity, 4);

  (Object.entries(UNIVERSE_SIGNALS) as [ThematicUniverse, string[]][]).forEach(([universe, signals]) => {
    let bodyPoints = 0;
    signals.forEach((signal) => {
      const needle = normalizeForMatch(signal).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Sinal só conta no início de palavra (radical): "gol" não dispara em
      // "Angola", "nilo" não dispara em "Danilo".
      const pattern = new RegExp(`(^|[^a-z])${needle}`);
      // Título manda: sinal no título vale 6, na sinopse vale 2 (com teto,
      // para a sinopse formular não afogar o tema declarado no título).
      if (pattern.test(title)) add(universe, 6);
      else if (pattern.test(body)) bodyPoints += 2;
    });
    add(universe, Math.min(bodyPoints, 6));
  });

  let best: ThematicUniverse = 'cultural';
  let bestScore = 0;
  // Ordem de desempate: universos específicos antes dos genéricos.
  KNOWN_UNIVERSES.forEach((universe) => {
    const score = scores.get(universe) || 0;
    if (score > bestScore) {
      best = universe;
      bestScore = score;
    }
  });
  return best;
}

/**
 * Perfis dos universos canônicos (Japão, Egito, Futebol, IA, Cosmos) no
 * mesmo formato dos perfis artesanais abaixo, montados por fábrica para
 * não duplicar a anatomia de alas/esculturas. O conteúdo temático (setores,
 * figuras, iconografia, baianas, bateria, carros) é próprio de cada tema,
 * ecoando o README_AI_STUDIO.md ("o enredo dita o desfile").
 */
interface UniverseSpec {
  label: string;
  figures: string[];
  iconography: string[];
  places: string[];
  motifs: string[];
  paletteHex: string[];
  paletteDescription: string;
  materialsPool: string[][];
  sectorArcs: {
    titles: string[];
    mood: string;
    thesis: (ctx: EnredoArtisticContext, figure: string, place: string, symbol: string) => string;
  }[];
  alaNames: ((ctx: EnredoArtisticContext, figure: string, symbol: string, place: string) => string)[];
  alaCostume: { headpiece: string; body: string; backpack: string; handProp: string; fabrics: string };
  sculpture: {
    central: (ctx: EnredoArtisticContext, figure: string, symbol: string) => string;
    laterals: (ctx: EnredoArtisticContext, symbol: string, place: string) => string;
    architecture: string;
    propsAndFinish: string;
    lighting: string;
  };
  comissaoCharacters: string[];
  comissaoProp: string;
  comissaoChoreoTone: string;
  baianasConcept: UniverseProfile['baianasConcept'];
  bateriaConcept: UniverseProfile['bateriaConcept'];
  passistasConcept: UniverseProfile['passistasConcept'];
  velhaGuardaConcept: UniverseProfile['velhaGuardaConcept'];
  sambaImagery: UniverseProfile['sambaImagery'];
  openingFloatTitle: (ctx: EnredoArtisticContext) => string;
  closingFloatTitle: (ctx: EnredoArtisticContext) => string;
}

function defineUniverseProfile(spec: UniverseSpec): UniverseProfile {
  return {
    label: spec.label,
    defaultFigures: spec.figures,
    defaultIconography: spec.iconography,
    defaultPlaces: spec.places,
    defaultMotifs: spec.motifs,
    paletteHex: spec.paletteHex,
    paletteDescription: spec.paletteDescription,
    materialsPool: spec.materialsPool,
    sectorArcs: spec.sectorArcs.map((arc) => ({
      titleTemplates: arc.titles.map((title) => () => title),
      mood: arc.mood,
      thesisBuilder: arc.thesis
    })),
    alaArchetypes: spec.alaNames.map((nameBuilder) => ({
      nameBuilder,
      meaningBuilder: (c, fig, sym, place) =>
        `Traduz em fantasia o encontro de ${fig} com ${sym.toLowerCase()} em ${place}, capítulo vivo de ${c.coreSubject}.`,
      ...spec.alaCostume
    })),
    sculptureThemes: [
      {
        central: spec.sculpture.central,
        laterals: spec.sculpture.laterals,
        architecture: spec.sculpture.architecture,
        propsAndFinish: spec.sculpture.propsAndFinish,
        lighting: spec.sculpture.lighting,
        highlightsCast: (figure, symbol) =>
          `Destaque Central: ${figure}; Destaques Laterais: Guardiões de ${symbol}; 30 Composições do Universo Temático`
      }
    ],
    comissaoCharacters: spec.comissaoCharacters,
    comissaoProp: spec.comissaoProp,
    comissaoChoreoTone: spec.comissaoChoreoTone,
    baianasConcept: spec.baianasConcept,
    bateriaConcept: spec.bateriaConcept,
    passistasConcept: spec.passistasConcept,
    velhaGuardaConcept: spec.velhaGuardaConcept,
    sambaImagery: spec.sambaImagery,
    openingFloatTitle: spec.openingFloatTitle,
    closingFloatTitle: spec.closingFloatTitle
  };
}

const JAPAO_PROFILE = defineUniverseProfile({
  label: 'Japão: Sol Nascente, Samurais & Sakura',
  figures: ['Amaterasu, a Deusa Sol', 'Samurais de Quioto', 'Gueixas do Teatro Kabuki', 'Imigrantes do Kasato Maru', 'Mestres do Taiko'],
  iconography: ['Portal Torii Vermelho', 'Cerejeiras Sakura em Flor', 'Templo Dourado Kinkaku-ji', 'Monte Fuji Sagrado', 'Orizurus de Papel', 'Katanas Cerimoniais'],
  places: ['Quioto Ancestral', 'Monte Fuji', 'Bairro da Liberdade', 'Porto de Kobe', 'Tóquio Neon'],
  motifs: ['A Honra do Bushido', 'O Florescer da Sakura', 'A Travessia dos Oceanos', 'O Laço Nipo-Brasileiro'],
  paletteHex: ['#DC2626', '#F8FAFC', '#F9A8D4', '#1E3A8A', '#D97706'],
  paletteDescription: 'vermelho torii, branco de neve do Fuji, rosa sakura, azul índigo e ouro de templo',
  materialsPool: [
    ['seda estampada com sakura', 'laca vermelha brilhante', 'bambu trançado', 'papel washi estruturado'],
    ['brocado dourado', 'organza rosa em camadas', 'acetato espelhado', 'cordões de seda trançados']
  ],
  sectorArcs: [
    {
      titles: ['O Arquipélago Sagrado: O Sol Nascente e os Deuses Xintoístas', 'O Amanhecer de Amaterasu sobre Quioto'],
      mood: 'Solenidade zen e luz inaugural',
      thesis: (c, fig, place, sym) => `Abre o cortejo com a criação mística do arquipélago: ${fig} desperta sobre ${place} e ${sym.toLowerCase()} marca o portal entre o sagrado e a avenida em ${c.coreSubject}.`
    },
    {
      titles: ['A Era dos Samurais e o Florescer das Artes Milenares', 'Bushido: Honra, Katana e Cerejeira em Flor'],
      mood: 'Honra, disciplina e poesia guerreira',
      thesis: (c, fig, place, sym) => `O código de honra ganha corpo: ${fig} desfilam entre artes milenares, teatro e caligrafia, com ${sym.toLowerCase()} como insígnia de ${c.coreSubject}.`
    },
    {
      titles: ['A Travessia dos Oceanos: O Kasato Maru e a Fraternidade Nipo-Brasileira', 'Do Porto de Kobe ao Bairro da Liberdade'],
      mood: 'Epopeia migrante e acolhimento fraterno',
      thesis: (c, fig, place, sym) => `A travessia de 1908 vira desfile: ${fig} plantam raízes em terra brasileira e fazem florescer, em ${place}, a fraternidade que sustenta ${c.coreSubject}.`
    },
    {
      titles: ['O Japão do Futuro: Tóquio Neon, Mangás e Robôs', 'Tradição e Neon no Mesmo Cortejo'],
      mood: 'Vanguarda pop e brilho urbano',
      thesis: (c, fig, place, sym) => `O Japão contemporâneo entra em cena sem apagar o ancestral: ${fig} cruzam ${place} entre luzes de neon e ${sym.toLowerCase()}, provando que tradição também sabe ser futuro.`
    },
    {
      titles: ['Sakura Eterna: Brasil e Japão de Mãos Dadas', 'O Florescer da Amizade Nipo-Brasileira'],
      mood: 'Celebração fraterna e pétalas ao vento',
      thesis: (c, fig, place, sym) => `Encerra sob chuva de pétalas: ${fig} selam em ${place} o laço eterno entre dois povos, coroando ${c.coreSubject} com ${sym.toLowerCase()}.`
    }
  ],
  alaNames: [
    (_c, fig) => `Guerreiros de ${fig}`,
    (_c, _fig, sym) => `Guardiões de ${sym}`,
    (_c, _fig, _sym, place) => `Floresceres de ${place}`
  ],
  alaCostume: {
    headpiece: 'Elmo samurai leve ou arranjo de cerejeira com leques de seda',
    body: 'Quimono estruturado com obi bordado e mangas amplas em degradê sakura',
    backpack: 'Portal torii em miniatura ou ramo de cerejeira florido em acetato',
    handProp: 'Leque sensu ou katana cênica espelhada',
    fabrics: 'Seda estampada, brocado dourado, organza rosa e bambu trançado'
  },
  sculpture: {
    central: (_c, fig, sym) => `Templo dourado monumental com ${fig} em destaque e ${sym.toLowerCase()} coroando a estrutura sob pétalas cenográficas`,
    laterals: (_c, sym, place) => `Dragões guardiões, lanternas chochin acesas e cerejeiras em flor evocando ${place} e ${sym.toLowerCase()}`,
    architecture: 'Chassi duplo com portal frontal articulado, escadaria de templo e plataformas em níveis',
    propsAndFinish: 'Laca vermelha e dourada, folhas de ouro cenográfico, lanternas de fibra ótica e pétalas em tecido',
    lighting: 'Luz quente de templo, névoa baixa de jardim zen e projeção de pétalas caindo'
  },
  comissaoCharacters: ['Samurais de Quioto', 'Amaterasu, a Deusa Sol', 'Gueixas de Leque', 'Guardiões do Torii'],
  comissaoProp: 'Biombos dourados giratórios que se abrem revelando Amaterasu sob chuva de pétalas de cerejeira',
  comissaoChoreoTone: 'combate coreografado do Bushido com leques, katanas cênicas e reverências rituais',
  baianasConcept: {
    titlePrefix: 'Matriarcas das Cerejeiras em Flor de',
    symbolism: 'Suas saias rodadas viram um bosque de sakura em flor, espalhando bênçãos e perfume suave pela pista.',
    skirtDetails: 'Saia rodada em degradê de pétalas rosa, branco e prata com quimono e obi bordados',
    headDetails: 'Arranjo de cerejeira com sombrinha wagasa de bambu'
  },
  bateriaConcept: {
    titlePrefix: 'Guerreiros do Taiko e Guardiões de',
    costumeBody: 'Indumentária de samurai leve com faixas hachimaki e coletes bordados',
    headgear: 'Faixa hachimaki com o disco do sol nascente',
    percussionFlavor: 'paradinhas de impacto que fundem o surdo carioca à precisão dos tambores taiko'
  },
  passistasConcept: {
    titlePrefix: 'Leques, Sakura e Molejo de',
    silhouette: 'Figurinos leves com mangas de quimono encurtadas, leques e brilho rosa-dourado'
  },
  velhaGuardaConcept: {
    titlePrefix: 'Guardiões da Tradição e da Memória de',
    tailoring: 'Ternos claros com lenço sakura no bolso e insígnia do torii'
  },
  sambaImagery: {
    sacredCall: 'Amaterasu acende o sol na avenida',
    rhythmWord: 'taiko e tamborim',
    emblemWord: 'sakura em flor',
    journeyVerb: 'cruza o oceano da memória',
    climaxImage: 'chove pétala sobre o pavilhão',
    celebrationCry: 'Brasil e Japão, um só coração na avenida'
  },
  openingFloatTitle: () => 'O Templo Dourado de Kinkaku-ji e o Portal Sagrado Torii',
  closingFloatTitle: () => 'Sakura Eterna: O Laço Brasil-Japão em Flor'
});

const EGITO_PROFILE = defineUniverseProfile({
  label: 'Egito Antigo: Faraós, Nilo & Imortalidade',
  figures: ['Tutancâmon, o Faraó Menino', 'Cleópatra de Alexandria', 'Anúbis, Guardião dos Mortos', 'Ísis, Mãe dos Deuses', 'Faraós do Nilo'],
  iconography: ['Pirâmides de Gizé', 'Esfinge Dourada', 'Barca Solar de Rá', 'Olho de Hórus', 'Papiros e Hieróglifos', 'Balança de Anúbis'],
  places: ['Rio Nilo Sagrado', 'Planalto de Gizé', 'Vale dos Reis', 'Alexandria de Cleópatra', 'Templo de Karnak'],
  motifs: ['A Dádiva do Nilo', 'O Julgamento da Alma', 'O Ouro da Imortalidade', 'O Alvorecer dos Deuses'],
  paletteHex: ['#D97706', '#0F766E', '#1D4ED8', '#F8FAFC', '#92400E'],
  paletteDescription: 'ouro faraônico, turquesa do Nilo, lápis-lazúli, linho branco e areia de Gizé',
  materialsPool: [
    ['linho cru plissado', 'lamê ouro envelhecido', 'pedraria turquesa', 'papiro cenográfico'],
    ['veludo azul profundo', 'espelho dourado', 'contas de faiença', 'cetim areia']
  ],
  sectorArcs: [
    {
      titles: ['O Nilo Sagrado e o Panteão dos Deuses Primordiais', 'A Dádiva do Nilo: Nasce uma Civilização'],
      mood: 'Majestade fluvial e gênese sagrada',
      thesis: (c, fig, place, sym) => `O rio que fez nascer um império abre o desfile: ${fig} regem as águas de ${place} e ${sym.toLowerCase()} anuncia ${c.coreSubject}.`
    },
    {
      titles: ['Os Mistérios da Eternidade: As Pirâmides de Gizé e o Livro dos Mortos', 'Hieróglifos, Papiros e o Segredo das Tumbas'],
      mood: 'Mistério, pedra e eternidade',
      thesis: (c, fig, place, sym) => `Pedra sobre pedra, o desejo de eternidade ganha forma em ${place}: ${fig} guardam ${sym.toLowerCase()} e os segredos escritos para durar milênios.`
    },
    {
      titles: ['A Idade de Ouro dos Faraós e a Tumba Dourada de Tutancâmon', 'Ouro, Glória e a Corte dos Reis'],
      mood: 'Esplendor imperial e ouro por toda parte',
      thesis: (c, fig, place, sym) => `O auge do império desfila em ouro: ${fig} ocupam ${place} entre tesouros e ${sym.toLowerCase()}, coração luminoso de ${c.coreSubject}.`
    },
    {
      titles: ['O Esplendor de Cleópatra em Alexandria e o Legado Eterno', 'A Rainha que Encantou Impérios'],
      mood: 'Sedução, inteligência e poder',
      thesis: (c, fig, place, sym) => `Alexandria brilha como farol do mundo antigo: ${fig} reinam sobre ${place} com ${sym.toLowerCase()}, unindo beleza, ciência e estratégia.`
    },
    {
      titles: ['A Luz Eterna das Pirâmides sobre a Avenida', 'A Barca Solar de Rá Cruza a Sapucaí'],
      mood: 'Consagração luminosa e imortalidade',
      thesis: (c, fig, place, sym) => `O sol renasce para o fechamento: ${fig} conduzem ${sym.toLowerCase()} por ${place} e eternizam ${c.coreSubject} no coração da avenida.`
    }
  ],
  alaNames: [
    (_c, fig) => `Corte de ${fig}`,
    (_c, _fig, sym) => `Guardiões de ${sym}`,
    (_c, _fig, _sym, place) => `Sacerdotes de ${place}`
  ],
  alaCostume: {
    headpiece: 'Coroa faraônica leve ou diadema com o Olho de Hórus',
    body: 'Túnica de linho plissado com gola larga de pedraria turquesa e ouro',
    backpack: 'Esfinge ou pirâmide em miniatura dourada',
    handProp: 'Cetro heka ou leque de plumas de avestruz',
    fabrics: 'Linho plissado, lamê ouro, faiença turquesa e veludo azul'
  },
  sculpture: {
    central: (_c, fig, sym) => `Pirâmide monumental escalonada com ${fig} no topo e ${sym.toLowerCase()} em destaque dourado`,
    laterals: (_c, sym, place) => `Esfinges guardiãs, obeliscos e barcas do Nilo evocando ${place} e ${sym.toLowerCase()}`,
    architecture: 'Chassi monumental com pirâmide central, rampas de templo e plataformas de destaque',
    propsAndFinish: 'Dourado envelhecido, hieróglifos em relevo, turquesa e lápis-lazúli cenográficos',
    lighting: 'Luz solar quente de deserto, reflexos dourados e névoa de rio ao amanhecer'
  },
  comissaoCharacters: ['Anúbis, o Guardião', 'Sacerdotes de Rá', 'Guardiões do Sarcófago', 'Dançarinas do Nilo'],
  comissaoProp: 'Balança monumental de Anúbis pesando o coração contra a pena da verdade de Maat',
  comissaoChoreoTone: 'ritual de julgamento da alma com poses de hieróglifo vivo e giros solenes',
  baianasConcept: {
    titlePrefix: 'Sacerdotisas de Ísis e Guardiãs de',
    symbolism: 'Suas saias viram as águas abençoadas do Nilo girando em rito de fertilidade e proteção.',
    skirtDetails: 'Saia rodada em degradê turquesa e ouro com bordados de lótus',
    headDetails: 'Diadema de Ísis com disco solar e chifres dourados'
  },
  bateriaConcept: {
    titlePrefix: 'Tambores do Nilo e Guardiões de',
    costumeBody: 'Túnicas de linho com gola faraônica de pedraria e faixas douradas',
    headgear: 'Coroa nemés listrada em azul e ouro',
    percussionFlavor: 'bossas que imitam o pulsar do rio e o rufar dos tambores de templo'
  },
  passistasConcept: {
    titlePrefix: 'Dançarinas do Nilo e Molejo de',
    silhouette: 'Figurinos dourados com saias de franjas de contas e brilho turquesa'
  },
  velhaGuardaConcept: {
    titlePrefix: 'Escribas da Memória e Guardiões de',
    tailoring: 'Ternos areia com lenço turquesa e insígnia do escaravelho'
  },
  sambaImagery: {
    sacredCall: 'Rá acende o sol sobre o Nilo',
    rhythmWord: 'tambor de templo',
    emblemWord: 'ouro da eternidade',
    journeyVerb: 'navega a barca do destino',
    climaxImage: 'a pirâmide brilha na avenida',
    celebrationCry: 'Faraó do samba, imortal na Sapucaí'
  },
  openingFloatTitle: () => 'O Alvorecer de Gizé: A Esfinge Dourada e o Templo Solar de Rá',
  closingFloatTitle: () => 'A Barca Solar de Rá: A Imortalidade dos Faraós'
});

const FUTEBOL_PROFILE = defineUniverseProfile({
  label: 'Futebol: Pátria de Chuteiras & Grito de Gol',
  figures: ['Pelé, o Rei do Futebol', 'Garrincha, o Anjo das Pernas Tortas', 'Marta, a Rainha', 'Moleques da Várzea', 'Torcidas Apaixonadas'],
  iconography: ['Bola de Meia', 'Chuteiras Aladas', 'Taça do Mundo', 'Camisa Canarinho', 'Maracanã Monumental', 'Rede Balançando'],
  places: ['Maracanã Sagrado', 'Campinhos de Terra Batida', 'Várzea da Periferia', 'Arquibancadas do Brasil', 'Gramado dos Sonhos'],
  motifs: ['O Drible Moleque', 'A Emoção do Gol', 'A Fé das Torcidas', 'A Glória da Camisa Canarinho'],
  paletteHex: ['#16A34A', '#FACC15', '#1D4ED8', '#F8FAFC', '#DC2626'],
  paletteDescription: 'verde gramado, amarelo canarinho, azul da seleção, branco de cal e vermelho de torcida',
  materialsPool: [
    ['malha esportiva brilhante', 'cetim verde gramado', 'acetato espelhado', 'franjas de torcida'],
    ['paetê amarelo ouro', 'tule azul seleção', 'espuma modelada', 'fitas de arquibancada']
  ],
  sectorArcs: [
    {
      titles: ['A Bola de Meia e os Campinhos de Terra Batida', 'Onde Nasce o Drible: A Infância do Futebol'],
      mood: 'Nostalgia, poeira e sonho de moleque',
      thesis: (c, fig, place, sym) => `Tudo começa no terrão: ${fig} revelam o talento em ${place}, onde ${sym.toLowerCase()} é brinquedo, escola e destino em ${c.coreSubject}.`
    },
    {
      titles: ['A Várzea, a Torcida e a Fé no Gramado', 'Domingo de Várzea: O Povo em Festa'],
      mood: 'Festa popular e pertencimento',
      thesis: (c, fig, place, sym) => `O futebol do povo ocupa a avenida: ${fig} fazem de ${place} um templo a céu aberto, com ${sym.toLowerCase()} tremulando sobre a comunidade.`
    },
    {
      titles: ['Maracanã: O Templo da Catarse Coletiva', 'O Gigante que Abraça o Brasil'],
      mood: 'Grandiosidade e emoção coletiva',
      thesis: (c, fig, place, sym) => `O estádio-templo entra em cena: ${fig} pisam ${place} sob o rugido das arquibancadas e ${sym.toLowerCase()} vira altar da fé brasileira.`
    },
    {
      titles: ['Reis e Rainhas do Futebol-Arte', 'De Pelé a Marta: A Realeza dos Gramados'],
      mood: 'Reverência aos gênios da bola',
      thesis: (c, fig, place, sym) => `A realeza da pelota desfila: ${fig} eternizam em ${place} a arte que fez o mundo parar, com ${sym.toLowerCase()} como coroa.`
    },
    {
      titles: ['O Grito de Gol que Abraça o Brasil', 'Volta Olímpica na Avenida do Samba'],
      mood: 'Catarse, taça erguida e abraço coletivo',
      thesis: (c, fig, place, sym) => `O apito final vira festa: ${fig} erguem ${sym.toLowerCase()} em ${place} e o grito de gol consagra ${c.coreSubject} diante do país inteiro.`
    }
  ],
  alaNames: [
    (_c, fig) => `Craques de ${fig}`,
    (_c, _fig, sym) => `Guardiões de ${sym}`,
    (_c, _fig, _sym, place) => `Torcida de ${place}`
  ],
  alaCostume: {
    headpiece: 'Boné de torcida ou arranjo de chuteira alada',
    body: 'Camisa estilizada em malha brilhante com número bordado em paetê',
    backpack: 'Bola gigante ou taça cenográfica dourada',
    handProp: 'Bandeira de torcida ou apito de juiz cenográfico',
    fabrics: 'Malha esportiva, cetim gramado, paetê canarinho e franjas'
  },
  sculpture: {
    central: (_c, fig, sym) => `Estádio monumental em arco com ${fig} erguendo ${sym.toLowerCase()} sobre o gramado cenográfico`,
    laterals: (_c, sym, place) => `Arquibancadas vivas, redes balançando e bandeirões evocando ${place} e ${sym.toLowerCase()}`,
    architecture: 'Chassi com arquibancada curva, túnel de vestiário e plataforma de taça',
    propsAndFinish: 'Verde gramado texturizado, dourado de troféu, cal branca e bandeiras de torcida',
    lighting: 'Refletores de estádio, flashes de arquibancada e luz de jogo noturno'
  },
  comissaoCharacters: ['Moleques da Várzea', 'O Rei da Bola', 'A Rainha dos Gramados', 'Guardiões da Taça'],
  comissaoProp: 'Bola monumental que se abre revelando a taça e os craques em formação de time',
  comissaoChoreoTone: 'dribles coreografados, embaixadinhas cênicas e comemoração de gol em câmera lenta',
  baianasConcept: {
    titlePrefix: 'Madrinhas da Torcida e Guardiãs de',
    symbolism: 'Suas saias viram bandeirões de arquibancada girando em festa, abraçando o time e a comunidade.',
    skirtDetails: 'Saia rodada verde e amarela com franjas de torcida e bordado de bola',
    headDetails: 'Arranjo de taça dourada com fitas canarinho'
  },
  bateriaConcept: {
    titlePrefix: 'Coração da Arquibancada e Ritmo de',
    costumeBody: 'Camisa de torcida estilizada com faixa de campeão e calça esportiva de gala',
    headgear: 'Boné de campeão com estrela dourada',
    percussionFlavor: 'bossas com batidas de arquibancada e o pulsar do grito de gol'
  },
  passistasConcept: {
    titlePrefix: 'Drible, Ginga e Molejo de',
    silhouette: 'Figurinos canarinho reluzentes com franjas e brilho de festa de torcida'
  },
  velhaGuardaConcept: {
    titlePrefix: 'Baluartes da Arquibancada e Memória de',
    tailoring: 'Ternos claros com lenço verde-amarelo e insígnia da taça'
  },
  sambaImagery: {
    sacredCall: 'Apita o juiz, começou a festa',
    rhythmWord: 'batida de arquibancada',
    emblemWord: 'grito de gol',
    journeyVerb: 'dribla o destino',
    climaxImage: 'a rede balança e o Brasil abraça',
    celebrationCry: 'É gol, é samba, é campeão na avenida'
  },
  openingFloatTitle: () => 'O Maracanã Monumental: O Templo do Futebol Brasileiro',
  closingFloatTitle: () => 'A Volta Olímpica: A Taça Erguida pela Comunidade'
});

const IA_PROFILE = defineUniverseProfile({
  label: 'Inteligência Artificial: O Algoritmo do Tamborim',
  figures: ['Androides Poetas', 'Redes Neurais Dançantes', 'Inventores do Código', 'O Tamborim Consciente', 'Guardiões dos Dados'],
  iconography: ['Circuitos Dourados', 'Chips de Silício', 'Olho Digital', 'Redes Neurais Luminosas', 'Robôs Carnavalescos', 'Código Binário'],
  places: ['Metrópole Hiperconectada', 'Laboratório do Futuro', 'Nuvem de Dados', 'Oficina dos Inventores', 'Cidade de Neon e Silício'],
  motifs: ['A Máquina que Aprende', 'O Dilema da Alma', 'O Código e o Coração', 'A Vitória do Axé'],
  paletteHex: ['#0EA5E9', '#8B5CF6', '#111827', '#F8FAFC', '#F59E0B'],
  paletteDescription: 'azul elétrico, violeta neural, preto grafite, branco luz e ouro de circuito',
  materialsPool: [
    ['acetato translúcido azul', 'fibra ótica luminosa', 'lamê prata espelhado', 'malha grafite'],
    ['organza violeta', 'paetê holográfico', 'espuma modelada robótica', 'fitas de LED cênicas']
  ],
  sectorArcs: [
    {
      titles: ['O Código Primordial: A Máquina Desperta', 'Zeros e Uns: Nasce uma Mente'],
      mood: 'Despertar elétrico e curiosidade',
      thesis: (c, fig, place, sym) => `A primeira faísca de consciência acende em ${place}: ${fig} despertam entre ${sym.toLowerCase()} e perguntam o que é estar vivo em ${c.coreSubject}.`
    },
    {
      titles: ['Redes Neurais e Circuitos de Silício', 'A Cidade que Pensa em Luz'],
      mood: 'Vertigem tecnológica e brilho urbano',
      thesis: (c, fig, place, sym) => `A metrópole hiperconectada desfila: ${fig} tecem ${place} com ${sym.toLowerCase()}, aprendendo o mundo em velocidade de luz.`
    },
    {
      titles: ['Androides em Busca de Alma', 'Pode a Máquina Ter Alma?'],
      mood: 'Poesia, dúvida e espelho do humano',
      thesis: (c, fig, place, sym) => `O espelho se volta para nós: ${fig} procuram em ${place} aquilo que ${sym.toLowerCase()} não consegue medir — emoção, fé e arrepio.`
    },
    {
      titles: ['O Dilema: A Precisão da Máquina e o Calor do Samba', 'Entre o Chip e o Couro de Surdo'],
      mood: 'Confronto filosófico e tensão criativa',
      thesis: (c, fig, place, sym) => `Precisão contra ginga: ${fig} tentam decifrar em ${place} o mistério que ${sym.toLowerCase()} não explica — a batida imperfeita e perfeita do samba.`
    },
    {
      titles: ['A Alma Humana Vence o Algoritmo', 'A Singularidade do Axé na Avenida'],
      mood: 'Triunfo do coração e comunhão',
      thesis: (c, fig, place, sym) => `O veredito é festa: ${fig} rendem-se em ${place} ao calor humano, e ${sym.toLowerCase()} se curva diante do axé que nenhum código explica.`
    }
  ],
  alaNames: [
    (_c, fig) => `Filhos de ${fig}`,
    (_c, _fig, sym) => `Guardiões de ${sym}`,
    (_c, _fig, _sym, place) => `Viajantes de ${place}`
  ],
  alaCostume: {
    headpiece: 'Capacete androide leve com antenas luminosas',
    body: 'Macacão grafite com circuitos dourados bordados e painéis translúcidos',
    backpack: 'Rede neural em fibra ótica ou chip gigante espelhado',
    handProp: 'Tablet cenográfico ou cetro de luz',
    fabrics: 'Acetato azul, fibra ótica, lamê prata e paetê holográfico'
  },
  sculpture: {
    central: (_c, fig, sym) => `Cérebro monumental de circuitos luminosos com ${fig} em destaque e ${sym.toLowerCase()} pulsando no topo`,
    laterals: (_c, sym, place) => `Torres de dados, robôs carnavalescos e telas vivas evocando ${place} e ${sym.toLowerCase()}`,
    architecture: 'Chassi com núcleo central giratório, passarelas de circuito e plataformas em níveis',
    propsAndFinish: 'Grafite fosco, dourado de circuito, acrílico azul e fibra ótica',
    lighting: 'LEDs pulsantes em azul e violeta, projeção de código e névoa fria'
  },
  comissaoCharacters: ['O Androide Poeta', 'Redes Neurais Dançantes', 'Inventores do Código', 'Guardiões do Olho Digital'],
  comissaoProp: 'Núcleo de processamento monumental que se abre revelando um coração luminoso',
  comissaoChoreoTone: 'movimentos robóticos que se humanizam até virar samba no pé',
  baianasConcept: {
    titlePrefix: 'Matriarcas do Código e Guardiãs de',
    symbolism: 'Suas saias viram redes neurais girando em luz, guardando a memória e o afeto que a máquina não alcança.',
    skirtDetails: 'Saia rodada grafite com circuitos dourados e fibra ótica azul',
    headDetails: 'Arranjo de chip dourado com halo luminoso'
  },
  bateriaConcept: {
    titlePrefix: 'Pulso Binário e Coração de',
    costumeBody: 'Macacão grafite com circuitos bordados e colete luminoso',
    headgear: 'Capacete leve com visor azul elétrico',
    percussionFlavor: 'bossas que alternam precisão metronômica e explosão de samba humano'
  },
  passistasConcept: {
    titlePrefix: 'Ginga Digital e Molejo de',
    silhouette: 'Figurinos holográficos azul-violeta com franjas luminosas'
  },
  velhaGuardaConcept: {
    titlePrefix: 'Guardiões da Memória Humana e de',
    tailoring: 'Ternos grafite com lenço azul elétrico e insígnia de circuito'
  },
  sambaImagery: {
    sacredCall: 'A máquina acordou e ouviu o tambor',
    rhythmWord: 'pulso binário',
    emblemWord: 'coração luminoso',
    journeyVerb: 'decifra o mistério do arrepio',
    climaxImage: 'o código se rende ao axé',
    celebrationCry: 'Nenhum algoritmo explica o meu samba'
  },
  openingFloatTitle: () => 'O Portal do Código: A Máquina que Aprendeu a Sambar',
  closingFloatTitle: () => 'A Singularidade do Axé: O Coração que Nenhum Código Explica'
});

const COSMOS_PROFILE = defineUniverseProfile({
  label: 'Cosmos: Galáxias, Estrelas & Infinito',
  figures: ['Astrônomos do Infinito', 'Guardiões das Galáxias', 'Viajantes da Luz', 'Poetas do Cosmos', 'Cartógrafos das Estrelas'],
  iconography: ['Galáxias Espirais', 'Telescópio Espacial', 'Nebulosas Coloridas', 'Anéis de Saturno', 'Poeira de Estrelas', 'Cometas Dourados'],
  places: ['Via Láctea', 'Nebulosa de Órion', 'Observatório do Infinito', 'Pálido Ponto Azul', 'Anéis de Saturno'],
  motifs: ['O Big Bang', 'A Dança das Galáxias', 'Somos Poeira de Estrelas', 'O Infinito na Avenida'],
  paletteHex: ['#1E3A8A', '#7C3AED', '#F59E0B', '#F8FAFC', '#0F172A'],
  paletteDescription: 'azul profundo do vácuo, violeta de nebulosa, ouro de estrela e branco lunar',
  materialsPool: [
    ['organza azul profundo', 'paetê estrela dourado', 'acetato furta-cor', 'tule de nebulosa'],
    ['veludo noite', 'lamê prata lunar', 'pedraria cristal', 'fibra ótica estelar']
  ],
  sectorArcs: [
    {
      titles: ['O Big Bang: Nasceu a Luz', 'A Primeira Faísca do Universo'],
      mood: 'Explosão primordial e assombro',
      thesis: (c, fig, place, sym) => `Do nada, tudo: ${fig} acendem a primeira luz em ${place} e ${sym.toLowerCase()} marca o nascimento do tempo em ${c.coreSubject}.`
    },
    {
      titles: ['A Dança das Galáxias e das Nebulosas', 'Espirais de Luz no Céu da Avenida'],
      mood: 'Vertigem bela e imensidão',
      thesis: (c, fig, place, sym) => `Galáxias giram como baianas cósmicas: ${fig} conduzem ${sym.toLowerCase()} por ${place} numa coreografia de bilhões de anos.`
    },
    {
      titles: ['Telescópios que Olham o Infinito', 'O Olho Humano Alcança as Estrelas'],
      mood: 'Curiosidade, ciência e maravilhamento',
      thesis: (c, fig, place, sym) => `A humanidade aponta o olhar para cima: ${fig} revelam em ${place} mundos que ${sym.toLowerCase()} apenas sonhava.`
    },
    {
      titles: ['Poeira de Estrelas: Somos Cosmos', 'O Homem no Espelho do Universo'],
      mood: 'Reflexão profunda e pertencimento',
      thesis: (c, fig, place, sym) => `Somos feitos da mesma matéria das estrelas: ${fig} lembram em ${place} que ${sym.toLowerCase()} também habita cada corpo que samba.`
    },
    {
      titles: ['O Pálido Ponto Azul Abraçado pelo Samba', 'O Infinito Dança na Sapucaí'],
      mood: 'Comunhão cósmica e festa luminosa',
      thesis: (c, fig, place, sym) => `A nave Terra inteira cabe num abraço: ${fig} coroam ${sym.toLowerCase()} em ${place} e o infinito aprende a sambar em ${c.coreSubject}.`
    }
  ],
  alaNames: [
    (_c, fig) => `Filhos de ${fig}`,
    (_c, _fig, sym) => `Guardiões de ${sym}`,
    (_c, _fig, _sym, place) => `Viajantes de ${place}`
  ],
  alaCostume: {
    headpiece: 'Diadema de estrela ou capacete de viajante da luz',
    body: 'Túnica azul profundo com galáxias bordadas em paetê dourado',
    backpack: 'Anéis de Saturno ou cometa cenográfico',
    handProp: 'Telescópio cenográfico ou esfera planetária',
    fabrics: 'Organza nebulosa, veludo noite, paetê estrela e lamê lunar'
  },
  sculpture: {
    central: (_c, fig, sym) => `Galáxia espiral monumental giratória com ${fig} em destaque e ${sym.toLowerCase()} no núcleo luminoso`,
    laterals: (_c, sym, place) => `Planetas suspensos, cometas dourados e nebulosas evocando ${place} e ${sym.toLowerCase()}`,
    architecture: 'Chassi com núcleo espiral giratório, órbitas em níveis e plataformas planetárias',
    propsAndFinish: 'Azul profundo, dourado estelar, acrílico furta-cor e fibra ótica',
    lighting: 'Campo de estrelas em LED, luz violeta de nebulosa e névoa cósmica'
  },
  comissaoCharacters: ['Astrônomos do Infinito', 'Guardiões das Galáxias', 'Viajantes da Luz', 'Cartógrafos das Estrelas'],
  comissaoProp: 'Telescópio monumental que se abre revelando uma galáxia giratória',
  comissaoChoreoTone: 'órbitas coreografadas, giros de planeta e expansão do universo em cena',
  baianasConcept: {
    titlePrefix: 'Sacerdotisas das Estrelas e Guardiãs de',
    symbolism: 'Suas saias viram galáxias girando em luz, guardando o mistério e a beleza do céu.',
    skirtDetails: 'Saia rodada azul profundo com espirais douradas e estrelas bordadas',
    headDetails: 'Diadema de estrela com véu de nebulosa'
  },
  bateriaConcept: {
    titlePrefix: 'Pulso Cósmico e Tambores de',
    costumeBody: 'Túnicas azul profundo com constelações bordadas em ouro',
    headgear: 'Capacete leve de viajante da luz',
    percussionFlavor: 'bossas que imitam o pulsar das estrelas e a expansão do universo'
  },
  passistasConcept: {
    titlePrefix: 'Cometas, Brilho e Molejo de',
    silhouette: 'Figurinos azul-violeta reluzentes com caudas de cometa em franjas'
  },
  velhaGuardaConcept: {
    titlePrefix: 'Cartógrafos da Memória e Guardiões de',
    tailoring: 'Ternos azul-noite com lenço dourado e insígnia de estrela'
  },
  sambaImagery: {
    sacredCall: 'Nasceu a luz, o universo sambou',
    rhythmWord: 'pulso das estrelas',
    emblemWord: 'poeira de estrelas',
    journeyVerb: 'viaja na luz do infinito',
    climaxImage: 'a galáxia gira sobre a avenida',
    celebrationCry: 'Somos cosmos, somos samba, somos luz'
  },
  openingFloatTitle: () => 'O Portal das Galáxias: O Big Bang na Avenida',
  closingFloatTitle: () => 'Poeira de Estrelas: O Infinito Dança na Sapucaí'
});

const UNIVERSE_PROFILES: Record<ThematicUniverse, UniverseProfile> = {
  japao: JAPAO_PROFILE,
  egito: EGITO_PROFILE,
  futebol: FUTEBOL_PROFILE,
  inteligencia_artificial: IA_PROFILE,
  cosmos: COSMOS_PROFILE,
  afro: {
    label: 'Matriz Ancestral Afro-Brasileira',
    defaultFigures: ['Guardiões de Iorubá', 'Rainhas de Palmares', 'Alabês do Terreiro', 'Matriarcas do Axé', 'Guerreiros do Ferro e do Vento'],
    defaultIconography: ['Fios de Contas Sagrados', 'Abebés de Ouro', 'Búzios e Conchas da Kalunga', 'Tambores Atabaques', 'Árvore Sagrada do Baobá', 'Coroas de Filigrana'],
    defaultPlaces: ['Kalunga Grande', 'Reino Ancestral de Ifé', 'Terreiros da Bahia', 'Quilombo da Liberdade', 'Altar do Sagrado'],
    defaultMotifs: ['A Travessia da Memória', 'A Força dos Elementos', 'O Rufar do Couro Sagrado', 'A Coroação da Ancestralidade'],
    paletteHex: ['#D97706', '#1D4ED8', '#047857', '#DC2626', '#F8FAFC'],
    paletteDescription: 'ouro ritual, branco oxalá, azul das águas profundas, terracota de barro sagrado e vermelho de fogo',
    materialsPool: [
      ['palha da costa tratada', 'linho cru bordado', 'espelho acrílico dourado', 'contas de porcelana'],
      ['veludo molhado', 'búzios resinados', 'lamê cobre', 'acetato entalhado em filigrana'],
      ['organza estruturada', 'rendas richelieu', 'fibra natural trançada', 'pedraria âmbar'],
      ['brocado real', 'plumas sintéticas em degradê', 'ferragem leve dourada', 'cetim duchese']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Sopro da Criação e os Caminhos de ${c.poeticSubjectShort}`, () => 'Na Morada do Sagrado: O Despertar do Axé'],
        mood: 'Solenidade mística e invocação ancestral',
        thesisBuilder: (c, fig, place, sym) => `Abre o cortejo pedindo licença aos guardiões primordiais de ${c.coreSubject}. A narrativa atravessa ${place} sob a regência de ${fig}, transformando ${sym.toLowerCase()} em portal visual que desperta a energia sagrada na passarela.`
      },
      {
        titleTemplates: [() => 'A Travessia da Kalunga e a Semente da Resistência', (c) => `Raízes de ${c.poeticSubjectShort}: Memória que Não se Apaga`],
        mood: 'Dramaticidade épica e altivez histórica',
        thesisBuilder: (c, fig, place, sym) => `Mergulha na travessia atlântica e na reinvenção da vida em solo brasileiro. O simbolismo de ${sym.toLowerCase()} e a bravura de ${fig} mostram como a sabedoria vinda de ${place} sobreviveu às correntes e floresceu em arte e fé.`
      },
      {
        titleTemplates: [() => 'O Chão do Terreiro, a Força das Águas e do Tambor', () => 'No Pulsar dos Atabaques: Saberes, Ervas e Encanto'],
        mood: 'Vibração percussiva, cor e ritual comunitário',
        thesisBuilder: (c, fig, place, sym) => `Celebra a vida cotidiana dos terreiros, as rodas de canto, a medicina das folhas e a força coletiva. Sob o comando simbólico de ${fig}, a escola verte ${c.coreSubject} em dança, cadência e devoção vibrante.`
      },
      {
        titleTemplates: [() => 'Realeza Negra e a Estética do Sagrado Popular', () => 'Coroas de Ouro, Espelhos e Manto Real'],
        mood: 'Esplendor barroco afro-brasileiro e realeza',
        thesisBuilder: (c, fig, place, sym) => `Exalta a nobreza das matriarcas, dos cortejos de coroação e da joalheria ancestral. O brilho de ${sym.toLowerCase()} reveste a pista de majestade, afirmando a soberania cultural que sustenta ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `A Apoteose do Axé: ${c.poeticSubjectShort} Eterno no Pavilhão`, () => 'Gira o Tempo no Terreiro da Glória'],
        mood: 'Catarse luminosa e bênção coletiva',
        thesisBuilder: (c, fig, place, sym) => `Consagra o legado imortal de ${c.coreSubject} em festa de luz branca e dourada. Comunidade, ancestrais e o pavilhão de ${c.schoolName} fundem-se num juramento de continuidade e glória eterna.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Mensageiros de ${fig}`,
        meaningBuilder: (c, fig, sym, _p, sec) => `Traduz em movimento o chamado espiritual de ${fig} dentro de "${sec}", anunciando a abertura dos caminhos de ${c.coreSubject} com o brilho simbólico de ${sym.toLowerCase()}.`,
        headpiece: 'Adê esculpido em acetato dourado com franja de miçangas translúcidas e resplendor radial leve',
        body: 'Túnica sobreposta em linho cru e brocado metálico, cintura marcada por faixas trançadas e bordado geométrico',
        backpack: 'Costeiro em meia-lua de palha da costa tingida com hastes irradiando búzios cenográficos',
        handProp: 'Cetro ritual estilizado com fios de contas e espelho acrílico reflexivo',
        fabrics: 'Linho rústico, brocado dourado, palha da costa tratada e contas acrílicas'
      },
      {
        nameBuilder: (_c, _f, sym) => `Guardiões de ${sym}`,
        meaningBuilder: (c, _f, sym, place) => `Materializa a potência mística de ${sym.toLowerCase()} nas paragens de ${place}, revelando como cada signo visual protege a memória viva de ${c.coreSubject}.`,
        headpiece: 'Elmo cerimonial estilizado em EVA termomoldado com relevo de filigrana e penacho de penas ecológicas',
        body: 'Macaquinho estruturado com peitoral vazado em recortes a laser, saia-tira em camadas e braceletes metálicos',
        backpack: 'Resplendor vertical em arame leve revestido de lamê, contornado por folhas estilizadas',
        handProp: 'Escudo ou abebé cenográfico espelhado com grafismos ancestrais pintados à mão',
        fabrics: 'Veludo molhado, lamê cobre, tule ilusion e EVA esculpido'
      },
      {
        nameBuilder: (_c, _f, _s, place) => `Filhos da Travessia de ${place}`,
        meaningBuilder: (c, fig, _s, place) => `Evoca a resistência heroica nascida em ${place}: o corpo do sambista encarna a força de ${fig} rompendo o silêncio da história para fazer brilhar ${c.coreSubject}.`,
        headpiece: 'Turbante escultural alto em tecido estampado à mão com broche central em resina âmbar',
        body: 'Conjunto fluido de mangas amplas em organza, corpete com aplicações de cordão de seda e calça ampla com fendas',
        backpack: 'Estrutura de leque aberto em vime leve e organza degradê evocando ondas e ventos',
        handProp: 'Estandarte de mão em madeira torneada e tecido esvoaçante com símbolos solares',
        fabrics: 'Organza cristal, algodão estampado exclusivo, vime leve e cordões de seda'
      },
      {
        nameBuilder: () => 'Sacerdotes das Folhas e das Águas Claras',
        meaningBuilder: (c, _f, sym, _p, sec) => `Celebra a ciência ancestral das ervas de cura e a purificação das águas dentro de "${sec}", integrando natureza e espiritualidade no coração de ${c.coreSubject}.`,
        headpiece: 'Coroa botânica de folhas douradas e folhagens em acetato verde-esmeralda com cascatas de cristais',
        body: 'Vestimenta esvoaçante em degradê de verde-mata e azul-turquesa com rendas aplicadas no colo e nos punhos',
        backpack: 'Arco orgânico em fibras trançadas com flores de seda e fitas que ondulam na evolução',
        handProp: 'Cuia cenográfica resinada transbordando ervas estilizadas e pedras cristalinas',
        fabrics: 'Voil degradê, renda guipir, acetato recortado e seda sintética'
      },
      {
        nameBuilder: () => 'Cortejo dos Alabês e do Couro Sagrado',
        meaningBuilder: (c, fig) => `Homenageia a comunicação ancestral pelo som dos tambores: cada componente celebra o pulso rítmico que une ${fig} à comunidade de ${c.schoolName}.`,
        headpiece: 'Chapéu cerimonial em camurça sintética com tiras de couro ecológico trançado e apliques metálicos',
        body: 'Colete ajustado com tachas douradas, camisa ampla em cetim texturizado e bermuda estilizada com franjas',
        backpack: 'Mini-esplendor circular inspirado na pele esticada do tambor com grafismos rítmicos',
        handProp: 'Mini-atabaque ou agogô cênico decorado com fitas coloridas de cetim',
        fabrics: 'Camurça sintética, cetim fosco, passamanaria dourada e franjas de seda'
      },
      {
        nameBuilder: () => 'Realeza do Manto Estrelado',
        meaningBuilder: (c, _f, sym) => `Encena a coroação popular dos saberes negros, vestindo a avenida de nobreza e evocando ${sym.toLowerCase()} como joia eterna de ${c.coreSubject}.`,
        headpiece: 'Diadema real imponente com raios solares, pedraria furta-cor e plumas sintéticas',
        body: 'Capa curta de corte imperial sobre túnica bordada em paetê fosco e brocado reluzente',
        backpack: 'Esplendor de gala em formato de coroa aberta com acetato espelhado',
        handProp: 'Insígnia real em bastão dourado com pendentes de cristal acrílico',
        fabrics: 'Brocado imperial, paetê fosco, cetim duchese e pedraria acrílica'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura monumental em EPS resinado e fibra de vidro de ${fig} (7m de altura), com braços erguidos sustentando um gigantesco ${sym.toLowerCase()} giratório, acabamento em patina de bronze e folhas de ouro`,
        laterals: (_c, sym, place) => `Quatro figuras guardiãs articuladas ladeando a proa, emolduradas por raízes de baobá estilizadas e relevos narrando ${place} com ${sym.toLowerCase()} em resina translúcida`,
        architecture: 'Conjunto alegórico em 2 módulos acoplados com escadaria central escalonada, pórtico vazado em serralheria artística e 5 queijos elevados para destaques',
        propsAndFinish: 'Revestimento em espelhos acrílicos, tramas de palha da costa resinada, pintura de arte com efeito marmorizado e franjas de canutilhos gigantes',
        lighting: 'LEDs endereçáveis em tom âmbar e azul-índigo embutidos sob o piso de vidro cenográfico, refletores cênicos destacando a escultura principal e jatos de névoa seca',
        highlightsCast: (fig, sym) => `Destaque Central Alto: A Soberania de ${fig}; 2 Semi-destaques Laterais: Guardiões de ${sym}; 28 Composições de Chassi: Cortejo do Sagrado`
      },
      {
        central: (c, fig, sym) => `Trono monumental em forma de templo-árvore com busto esculpido de ${fig} em acabamento policromado, rodeado por tambores gigantes e ${sym.toLowerCase()} flutuando em arcos metálicos`,
        laterals: (_c, _sym, place) => `Conjunto de esculturas em movimento retratando embarcações místicas e aves sagradas sobre ondas esculpidas em acrílico azulado que evocam ${place}`,
        architecture: 'Chassi principal com 3 níveis cenográficos, passarelas laterais inclinadas, plataforma elevatória central e fundo com vitral geométrico vazado',
        propsAndFinish: 'Tecidos metalizados drapeados, bordados gigantes em espuma modelada, búzios em fibra de vidro e ferragens pintadas em cobre envelhecido',
        lighting: 'Cascata de micro-lâmpadas douradas, projetores de luz quente sincronizados à batida da bateria e contorno neon em ouro solar',
        highlightsCast: (fig, sym) => `Destaque Principal: O Espírito de ${fig}; Destaques de Proa: Arautos de ${sym}; 26 Composições: Filhos do Terreiro`
      }
    ],
    comissaoCharacters: ['Guardião dos Caminhos', 'Mães Ancestrais', 'Mensageiros do Vento', 'Portadores do Fogo Sagrado'],
    comissaoProp: 'Tripé cênico transformável em forma de Portal de Baobá com espelhos ocultos e névoa ritual',
    comissaoChoreoTone: 'dança afro-contemporânea com gestualidade litúrgica, giros em espiral e revelação cênica de mantos dourados',
    baianasConcept: {
      titlePrefix: 'Sacerdotisas do Axé e Matriarcas de',
      symbolism: 'Consagram o solo da passarela em giros contínuos que desenham a ancestralidade e abençoam a escola sob a proteção do sagrado.',
      skirtDetails: 'Saia monumental com 5 metros de roda em brocado e renda richelieu, barrados pintados à mão com símbolos rituais e anágua estruturada em crinolina',
      headDetails: 'Torço alto escultural com aplicação de búzios dourados, pano da costa bordado em fio de ouro e múltiplos fios de contas'
    },
    bateriaConcept: {
      titlePrefix: 'Tambores Sagrados e Guerreiros de',
      costumeBody: 'Túnica guerreira leve em cetim texturizado com peitoral bordado em grafismos iorubás, braçadeiras e calça confortável para evolução',
      headgear: 'Capacete/adê estilizado em EVA moldado leve com acabamento bronze e detalhes de palha da costa',
      percussionFlavor: 'toques inspirados nos ritmos de ijexá, barravento e maculelê fundidos à cadência tradicional dos surdos e repiques'
    },
    passistasConcept: {
      titlePrefix: 'Chamas da Liberdade e Gingado de',
      silhouette: 'Figurino ágil em lamê dourado e pedraria leve com franjas de movimento e pequenos resplendores de cabeça que destacam o samba no pé'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Griôs e Baluartes Sagrados de',
      tailoring: 'Ternos de linho nobre e vestidos de gala com brocado discreto, chapéu panamá com fita bordada em ouro e lenço cerimonial'
    },
    sambaImagery: {
      sacredCall: 'Bate o tambor no terreiro, pede licença ao sagrado',
      rhythmWord: 'atabaque',
      emblemWord: 'axé',
      journeyVerb: 'cruza o mar da memória',
      climaxImage: 'coroa o manto ancestral sob a luz da alvorada',
      celebrationCry: 'Eparrei, saravá, a nossa força venceu'
    }
  },

  amazonia: {
    label: 'Cosmologia da Floresta & Povos Originários',
    defaultFigures: ['O Grande Pajé da Mata', 'Guardiãs Icamiabas', 'Encantados das Águas', 'Curupira Protetor', 'Espírito da Samaúma'],
    defaultIconography: ['Flor da Vitória-Régia', 'Grafismos de Jenipapo e Urucum', 'Canoa Sagrada dos Rios', 'Cocar de Plumas Solares', 'Onça e Gavião-Real'],
    defaultPlaces: ['Coração da Floresta Viva', 'Encontro das Águas', 'Copa da Grande Samaúma', 'Aldeia das Estrelas', 'Santuário Verde'],
    defaultMotifs: ['O Sopro da Floresta', 'O Encanto dos Rios', 'O Clamor contra a Devastação', 'O Pacto pela Vida'],
    paletteHex: ['#059669', '#10B981', '#DC2626', '#D97706', '#0F172A'],
    paletteDescription: 'verde-esmeralda da mata, vermelho urucum, ocre de terra úmida, azul-rio e dourado solar',
    materialsPool: [
      ['fibras naturais tingidas', 'sementes cenográficas em resina', 'acetato verde-esmeralda', 'organza translúcida'],
      ['algodão cru com grafismos', 'plumas sintéticas multicoloridas', 'palha de buriti tratada', 'espelho d’água acrílico'],
      ['veludo musgo', 'EVA esculpido em textura de casca', 'fitas de seda degradê', 'pedraria turquesa']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Sopro da Samaúma e a Gênese de ${c.poeticSubjectShort}`, () => 'Quando a Floresta Desperta: O Canto dos Rios'],
        mood: 'Mistério telúrico e grandiosidade natural',
        thesisBuilder: (c, fig, place, sym) => `Descerra a cortina verde de ${place}, onde ${fig} convoca os elementos da natureza para narrar ${c.coreSubject}. O esplendor de ${sym.toLowerCase()} ilumina o nascimento da vida em comunhão com a terra.`
      },
      {
        titleTemplates: [() => 'Os Encantados das Águas e os Mistérios da Mata', (c) => `Saberes Ancestrais e Encantos de ${c.poeticSubjectShort}`],
        mood: 'Encantamento mítico e riqueza iconográfica',
        thesisBuilder: (c, fig, place, sym) => `Navega pelos igarapés encantados e pelas lendas transmitidas à luz das fogueiras. Sob a guarda de ${fig}, ${sym.toLowerCase()} traduz a cosmovisão que conecta fauna, flora e espírito.`
      },
      {
        titleTemplates: [() => 'O Grito da Terra Ferida e a Resistência dos Guardiões da Floresta', () => 'Fogo na Copa, Coragem no Chão: O Levante da Mata'],
        mood: 'Tensão dramática e alerta ecológico visceral',
        thesisBuilder: (c, fig, place, sym) => `Cria contraste dramático na avenida ao denunciar a ganância que ameaça ${place}. A força guerreira de ${fig} ergue-se em defesa da vida, transformando dor em grito de preservação.`
      },
      {
        titleTemplates: [() => 'A Cura das Folhas e o Renascimento das Águas', () => 'Sementes do Amanhã: A Floresta Volta a Florescer'],
        mood: 'Esperança renovada e explosão botânica',
        thesisBuilder: (c, fig, place, sym) => `Anuncia a regeneração da terra através da sabedoria originária e do respeito ambiental. A simbologia de ${sym.toLowerCase()} cobre a pista de brotos, águas límpidas e cores radiantes.`
      },
      {
        titleTemplates: [(c) => `O Juramento Verde: ${c.poeticSubjectShort} pelo Futuro da Terra`, () => 'O Juramento da Mãe Natureza Amazônica no Coração do Samba'],
        mood: 'Celebração luminosa e consciência planetária',
        thesisBuilder: (c, fig, place, sym) => `Encerra o cortejo consagrando a união entre a comunidade de ${c.schoolName} e a preservação da vida, celebrando ${c.coreSubject} como legado de paz e equilíbrio.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Sentinela de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Encarna a vigilância sagrada de ${fig} protegendo os domínios de ${c.coreSubject}, trazendo ${sym.toLowerCase()} como emblema de respeito à terra.`,
        headpiece: 'Cocar radial escultural em penas sintéticas degradê com testeira de grafismo geométrico',
        body: 'Túnica em algodão cru estampado com grafismos de urucum e jenipapo, ombro assimétrico em fibra trançada',
        backpack: 'Costeiro em formato de asas de gavião-real recortadas em acetato iridescente',
        handProp: 'Borduna ou lança cerimonial leve decorada com fibras tingidas e sementes cenográficas',
        fabrics: 'Algodão estampado, fibras de buriti, acetato furta-cor e penas sintéticas'
      },
      {
        nameBuilder: (_c, _f, sym) => `Encantados de ${sym}`,
        meaningBuilder: (c, _f, sym, place) => `Dá forma plástica à magia de ${sym.toLowerCase()} nas águas de ${place}, mergulhando o espectador na dimensão encantada de ${c.coreSubject}.`,
        headpiece: 'Tiara orgânica esculpida em pétalas translúcidas com gotas de cristal acrílico',
        body: 'Macaquinho fluido em degradê azul-rio e verde-água com escamas leves em paetê fosco',
        backpack: 'Resplendor circular lembrando o espelho d’água da vitória-régia com nervuras douradas',
        handProp: 'Espelho d’água cênico ou flor gigante em organza aramada',
        fabrics: 'Organza cristal, paetê furta-cor, tule verde-água e arame leve revestido'
      },
      {
        nameBuilder: () => 'Xamãs da Cura e dos Perfumes da Mata',
        meaningBuilder: (c, fig) => `Representa a ciência milenar das ervas, resinas e cantos de cura conduzidos por ${fig} na narrativa de ${c.coreSubject}.`,
        headpiece: 'Máscara-capacete de inspiração xamânica com cipós moldados e folhas metálicas',
        body: 'Vestimenta em camadas orgânicas de veludo musgo e tiras de sisal tingido em ocre e terra',
        backpack: 'Estrutura arbórea leve simulando galhos floridos com sementes brilhantes',
        handProp: 'Maracá cerimonial cenográfico com plumas e fitas em movimento',
        fabrics: 'Veludo musgo, sisal tratado, EVA texturizado e seda tingida'
      },
      {
        nameBuilder: () => 'Brasas do Alerta e Cinzas que Renascem',
        meaningBuilder: (c, _f, _s, place) => `Traduz o clímax dramático do enredo: o contraste entre o fogo predatório em ${place} e os brotos verdes que resistem para manter vivo ${c.coreSubject}.`,
        headpiece: 'Resplendor de labaredas em acetato rubro e âmbar coroado por um broto verde-esmeralda',
        body: 'Corpo em preto fosco craquelado com veios brilhantes de fogo que se transformam em folhagens no peito',
        backpack: 'Arco flamejante com hastes flexíveis em degradê de carmim, laranja e verde-vivo',
        handProp: 'Tocha cênica com fita luminosa e ramo de folhas douradas',
        fabrics: 'Tecido craquelado, acetato translúcido, lamê fogo e organza verde'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura colossal da Árvore Samaúma com raízes abraçando a figura de ${fig} (8m de altura), galhos articulados e uma gigantesca ${sym.toLowerCase()} iluminada ao centro`,
        laterals: (_c, sym, place) => `Animais totêmicos em movimento — onça-pintada, araras e boto encantado — esculpidos em fibra de vidro com pintura realista emergindo de cascatas que evocam ${place} e ${sym.toLowerCase()}`,
        architecture: 'Alegoria em 2 chassis acoplados com topografia orgânica em desníveis, ponte de cipós cenográficos e lago espelhado no piso frontal',
        propsAndFinish: 'Folhagens artesanais em acetato recortado, cascas modeladas em espuma resinada, pintura de arte aerografada e flores gigantes em tecido aramado',
        lighting: 'Feixes de luz verde-esmeralda e azul-turquesa rasgando a névoa de floresta, bioluminescência em fibra ótica nas copas e refletores âmbar',
        highlightsCast: (fig, sym) => `Destaque Central: Espírito de ${fig}; Destaques Laterais: Guardiãs de ${sym}; 28 Composições: Seres da Floresta Viva`
      }
    ],
    comissaoCharacters: ['O Grande Pajé', 'Espíritos da Mata', 'Guardiões das Águas', 'Aves Encantadas'],
    comissaoProp: 'Tripé cenográfico em forma de Canoa Mítica sobre névoa d’água com copa de árvore que se abre em cena',
    comissaoChoreoTone: 'movimentação orgânica e ritualística evocando o balanço das copas, o bote da onça e o voo dos pássaros',
    baianasConcept: {
      titlePrefix: 'Mães das Águas e Guardiãs da Floresta de',
      symbolism: 'Representam a fertilidade dos rios e o útero verde da terra, girando como redemoinhos sagrados que protegem a vida.',
      skirtDetails: 'Saia rodada em degradê de azul-rio e verde-mata com vitórias-régias em relevo 3D e bordados de raízes douradas',
      headDetails: 'Cabeça floral monumental de vitória-régia e sementes brilhantes com cascatas de cristais de água'
    },
    bateriaConcept: {
      titlePrefix: 'Rufar da Mata e Guerreiros de',
      costumeBody: 'Colete leve com grafismos corporais pintados à mão, ombreiras de fibras naturais e calça em tom terra e esmeralda',
      headgear: 'Capacete-cocar compacto que garante total visibilidade e conforto aos ritmistas',
      percussionFlavor: 'batidas tribais de surdos em diálogo com chocalhos e cuícas simulando a sinfonia viva da floresta'
    },
    passistasConcept: {
      titlePrefix: 'Plumas do Sol e Encanto de',
      silhouette: 'Fantasias tropicais leves com plumas sintéticas multicoloridas, pedrarias em esmeralda e urucum e franjas de brilho'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Anciãos da Sabedoria e Raízes de',
      tailoring: 'Trajes de gala em linho marfim e verde-musgo com bordados botânicos sutis e chapéus estilizados'
    },
    sambaImagery: {
      sacredCall: 'Ecoa o canto da mata, desperta o espírito da terra',
      rhythmWord: 'tambor da floresta',
      emblemWord: 'encanto',
      journeyVerb: 'navega nas águas sagradas',
      climaxImage: 'faz renascer o verde em festa de luz',
      celebrationCry: 'Salve a floresta viva, raiz do meu Brasil'
    }
  },

  sertao: {
    label: 'Estética Armorial, Sertão & Cultura Nordestina',
    defaultFigures: ['O Rei do Sertão', 'A Rainha da Caatinga', 'Poetas Violeiros e Cordelistas', 'Mestres Xilogravadores', 'Romeiros da Fé'],
    defaultIconography: ['Estrela de Salomão em Couro', 'Xilogravuras de Cordel', 'Mandacaru em Flor', 'Sanfona e Rabeca', 'Barro Esculpido de Mestre Vitalino'],
    defaultPlaces: ['Caatinga Dourada', 'Feira de Caruaru', 'Veredas do Sertão', 'Juazeiro da Fé', 'Pátio das Fogueiras'],
    defaultMotifs: ['O Sol que Forja a Coragem', 'A Poesia do Cordel', 'A Devoção Popular', 'A Festa do Povo Sertanejo'],
    paletteHex: ['#D97706', '#92400E', '#B45309', '#DC2626', '#FEF3C7'],
    paletteDescription: 'couro envelhecido, ouro solar, terracota de barro, branco algodão e fitas multicor de festa popular',
    materialsPool: [
      ['couro ecológico entalhado', 'algodão cru com estampa xilogravada', 'tachas metálicas', 'renda renascença'],
      ['chita artesanal rebordada', 'palha de carnaúba', 'barro cenográfico em EVA', 'fitas de cetim coloridas'],
      ['linho rústico', 'lamê cobre solar', 'madeira leve esculpida', 'pedraria âmbar e rubi']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `Sob o Sol Escaldante: As Raízes de ${c.poeticSubjectShort}`, () => 'Terra Rachada, Alma de Ouro: O Berço do Sertão'],
        mood: 'Grandiosidade telúrica e estética de xilogravura',
        thesisBuilder: (c, fig, place, sym) => `Desenha na avenida a paisagem poética de ${place}, onde a aridez forja a beleza. Sob o olhar de ${fig}, ${sym.toLowerCase()} abre os caminhos de ${c.coreSubject} com traços de cordel e luz solar.`
      },
      {
        titleTemplates: [() => 'A Feira, a Viola e a Arte do Povo', (c) => `Versos de Cordel e Ofícios de ${c.poeticSubjectShort}`],
        mood: 'Alegria barroca popular, ritmo e cores vibrantes',
        thesisBuilder: (c, fig, place, sym) => `Transforma a pista num grande cortejo de mestres artesãos, repentistas e cantadores. A inventividade de ${fig} e o encanto de ${sym.toLowerCase()} celebram a riqueza criativa de ${place}.`
      },
      {
        titleTemplates: [() => 'Coragem, Fé e Honra nas Veredas da Luta', () => 'Entre a Espada e o Rosário: O Clímax da Lenda'],
        mood: 'Dramaticidade intensa e bravura sertaneja',
        thesisBuilder: (c, fig, place, sym) => `Apresenta o embate dramático entre opressão e altivez que imortalizou ${c.coreSubject}. A presença marcante de ${fig} funde misticismo, coragem e senso de justiça popular.`
      },
      {
        titleTemplates: [() => 'Chuva no Mandacaru: Milagre e Festa Popular', () => 'No Risca-Faca do Forró e do Maracatu'],
        mood: 'Explosão festiva, cores e celebração das raízes',
        thesisBuilder: (c, fig, place, sym) => `Quando a chuva abençoa a terra seca, floresce a festa! Fogueiras, estandartes e ${sym.toLowerCase()} transbordam música e gratidão em louvor à resistência de ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `Apoteose do Cordel: ${c.poeticSubjectShort} Imortal na Sapucaí`, () => 'O Sertão Vira Mar de Glória na Avenida'],
        mood: 'Consagração épica e orgulho brasileiro',
        thesisBuilder: (c, fig, place, sym) => `Imortaliza ${c.coreSubject} nas páginas douradas da memória popular, unindo o pavilhão de ${c.schoolName} à força indomável do povo sertanejo.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Cortejo de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Homenageia a altivez e a estética rica de ${fig}, trazendo ${sym.toLowerCase()} como signo de bravura dentro de ${c.coreSubject}.`,
        headpiece: 'Chapéu de aba dobrada em couro ecológico entalhado com estrela metálica e fitas de seda',
        body: 'Gibão estilizado com recortes arabescos, bordado em cordão dourado e lenço de pescoço estampado',
        backpack: 'Costeiro em forma de sol sertanejo em palha tingida e raios de acetato cobre',
        handProp: 'Bornal bordado ou estandarte de cordel com xilogravura original',
        fabrics: 'Couro ecológico, algodão cru, passamanaria dourada e seda estampada'
      },
      {
        nameBuilder: () => 'Folhetos Voadores da Xilogravura',
        meaningBuilder: (c, _f, sym) => `Dá vida às capas preto-e-branco dos cordéis populares, transformando a poesia oral e ${sym.toLowerCase()} em movimento cênico de ${c.coreSubject}.`,
        headpiece: 'Resplendor de páginas abertas em acetato com estampas em alto contraste preto e marfim',
        body: 'Túnica escultural com saia pregueada estampada em xilogravura artesanal e detalhes carmim',
        backpack: 'Estrutura de livro-cordel aberto com silhuetas recortadas em alto relevo',
        handProp: 'Pena gigante ou matriz de xilogravura cenográfica',
        fabrics: 'Tecido estruturado impresso, acetato recortado, renda preta e fitas rubras'
      },
      {
        nameBuilder: () => 'Bonecos de Barro e Artesãos da Feira',
        meaningBuilder: (c, _f, _s, place) => `Celebra as mãos que modelam o barro em ${place}, eternizando personagens populares e a estética armorial que enriquece ${c.coreSubject}.`,
        headpiece: 'Coroa cerâmica cenográfica modelada em espuma com miniaturas de pássaros e flores',
        body: 'Vestimenta em tons de terracota, ocre e azul-cobalto com pintura artesanal imitando cerâmica vitrificada',
        backpack: 'Arco de balaios e fitas multicor evocando a fartura das feiras populares',
        handProp: 'Quartinha ou instrumento de barro cenográfico adornado com flores de chita',
        fabrics: 'Algodão pintado à mão, chita rebordada, espuma moldada e fitas de cetim'
      },
      {
        nameBuilder: () => 'Flor do Mandacaru e Promessa de Chuva',
        meaningBuilder: (c, _f, sym) => `Simboliza a esperança que brota mesmo na seca mais severa, conectando ${sym.toLowerCase()} à renovação da vida em ${c.coreSubject}.`,
        headpiece: 'Arranjo escultural de flor branca de mandacaru rodeada por gotas de cristal brilhante',
        body: 'Corpete verde-cacto texturizado com nervuras douradas e saia esvoaçante em branco perolado',
        backpack: 'Resplendor de raios prateados e flores abertas simulando a chuva abençoada',
        handProp: 'Ramo florido de mandacaru em resina leve e tecido brilhante',
        fabrics: 'Veludo verde-musgo, organza perolada, lamê prata e pedraria cristal'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura monumental em estética de xilogravura tridimensional de ${fig} (7,5m), cercada por mandacarus gigantes floridos e um grande ${sym.toLowerCase()} dourado giratório`,
        laterals: (_c, sym, place) => `Cavalos de pau-de-sebo, sanfoneiros gigantes em estética de barro modelado e pórticos inspirados em ${place} ornamentados com ${sym.toLowerCase()}`,
        architecture: 'Chassi duplo com piso simulando solo rachado em relevo, arcos de igreja barroca sertaneja e palcos elevados para destaques e músicos',
        propsAndFinish: 'Texturas de barro craquelado, couro entalhado em grande escala, bandeirinhas de acetato espelhado e pintura de arte em terracota e ouro',
        lighting: 'Iluminação solar quente em âmbar e dourado intenso, contra-luz recortando as silhuetas de cordel e cintilação festiva nas bandeiras',
        highlightsCast: (fig, sym) => `Destaque Central: A Lenda de ${fig}; Destaques Laterais: Musa do Cordel e Guardião de ${sym}; 28 Composições: Romeiros e Artistas do Sertão`
      }
    ],
    comissaoCharacters: ['O Poeta Cantador', 'Figuras da Xilogravura', 'Guardiões do Couro', 'A Flor da Caatinga'],
    comissaoProp: 'Tripé cenográfico em formato de Grande Folheto de Cordel que se abre revelando o universo sertanejo',
    comissaoChoreoTone: 'fusão vigorosa de xaxado, frevo-teatro e dança contemporânea com marcação forte de pés e chapéus',
    baianasConcept: {
      titlePrefix: 'Rendeiras da Fé e Mães Sertanejas de',
      symbolism: 'Homenageiam as rendeiras de bilro e a devoção das mulheres do sertão, girando saias que parecem grandes mandalas de renda e sol.',
      skirtDetails: 'Saia armada em chita nobre rebordada e camadas de renda renascença com estampas de xilogravura no barrado',
      headDetails: 'Cabeça inspirada nos chapéus de festa popular e flores de algodão com bordados dourados'
    },
    bateriaConcept: {
      titlePrefix: 'Zabumba, Couro e Cadência de',
      costumeBody: 'Gibão leve em tecido respirável cor de couro dourado com bordados armoriais e lenço rubro no pescoço',
      headgear: 'Chapéu estilizado de cangaceiro/vaqueiro em material ultraleve com estrela frontal',
      percussionFlavor: 'arranjos que fundem baião, maracatu e xaxado às convenções tradicionais de caixa, tamborim e surdo'
    },
    passistasConcept: {
      titlePrefix: 'Fitas de Festa e Vigor de',
      silhouette: 'Figurino leve em chita luxuosa com pedrarias, fitas esvoaçantes de cetim e adereços solares na cabeça'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Mestres do Cordel e Baluartes de',
      tailoring: 'Ternos claros de linho com colete em brocado dourado, chapéu estilizado e lenço armorial'
    },
    sambaImagery: {
      sacredCall: 'Risca a viola no terreiro, abre o livro do cordel',
      rhythmWord: 'zabumba e tambor',
      emblemWord: 'sertão de ouro',
      journeyVerb: 'corta a caatinga sob o sol',
      climaxImage: 'faz o mandacaru florir na passarela',
      celebrationCry: 'O sertão virou mar de poesia e paixão'
    }
  },

  historico: {
    label: 'Épico Histórico & Memória Documental',
    defaultFigures: ['Os Pioneiros da Memória', 'Heróis da Liberdade', 'Cronistas do Tempo', 'Artífices do Brasil', 'Soberanos da História'],
    defaultIconography: ['Caravelas e Bússolas de Bronze', 'Pergaminhos Lacrados', 'Brasões Heráldicos', 'Arcos Barrocos', 'Estandartes da Liberdade'],
    defaultPlaces: ['Arquivos do Tempo', 'Praças da Memória', 'Fortalezas Históricas', 'Portos do Passado', 'Panteão Nacional'],
    defaultMotifs: ['A Semente dos Séculos', 'O Embate das Ideias', 'A Coragem dos Pioneiros', 'O Memorial da Liberdade'],
    paletteHex: ['#B45309', '#1E3A8A', '#065F46', '#991B1B', '#E2E8F0'],
    paletteDescription: 'bronze antigo, azul-imperial, ouro barroco, vermelho-carmim e marfim de pergaminho',
    materialsPool: [
      ['veludo imperial', 'brocado adamascado', 'passamanaria ouro velho', 'resina em pátina de bronze'],
      ['linho envelhecido', 'renda guipir marfim', 'acetato metálico', 'plumas nobres sintéticas'],
      ['tafetá estruturado', 'couro sintético trabalhado', 'pedraria safira e rubi', 'ferragem leve dourada']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Alvorecer dos Séculos e as Origens de ${c.poeticSubjectShort}`, () => 'Abram-se os Arquivos: A Gênese da Epopeia'],
        mood: 'Grandiosidade clássica e rigor documental',
        thesisBuilder: (c, fig, place, sym) => `Desdobra diante do público as páginas inaugurais de ${c.coreSubject}. A partir de ${place}, a figura de ${fig} e o emblema de ${sym.toLowerCase()} contextualizam o tempo e o território da saga.`
      },
      {
        titleTemplates: [() => 'Ofícios, Rotas e o Encontro de Mundos', (c) => `A Construção Histórica de ${c.poeticSubjectShort}`],
        mood: 'Riqueza de época e detalhamento cenográfico',
        thesisBuilder: (c, fig, place, sym) => `Retrata o cotidiano, os saberes e as transformações sociais que forjaram o período. O trabalho coletivo e a visão de ${fig} ganham vida em texturas nobres e iconografia fiel.`
      },
      {
        titleTemplates: [() => 'Os Ventos da Mudança e as Batalhas Decisivas', () => 'Coragem na Encruzilhada do Tempo'],
        mood: 'Tensão épica e bravura cívica',
        thesisBuilder: (c, fig, place, sym) => `Encena o ponto de inflexão que definiu os rumos de ${c.coreSubject}. Entre estandartes e ${sym.toLowerCase()}, a escola exalta a coragem de quem desafiou o destino.`
      },
      {
        titleTemplates: [() => 'A Conquista da Dignidade e o Despertar de Uma Era', () => 'Os Frutos da Coragem na Cultura Brasileira'],
        mood: 'Reverência e luminosidade triunfal',
        thesisBuilder: (c, fig, place, sym) => `Mostra como as lutas e sonhos do passado reverberam no Brasil contemporâneo, coroando o legado de ${fig} em celebração popular.`
      },
      {
        titleTemplates: [(c) => `O Panteão Imortal: ${c.poeticSubjectShort} na Eternidade`, () => 'Memorial de Ouro no Altar da Sapucaí'],
        mood: 'Apoteose solene e consagração histórica',
        thesisBuilder: (c, fig, place, sym) => `Ergue um monumento vivo à memória na reta final da avenida, unindo a história de ${c.coreSubject} à grandeza do pavilhão de ${c.schoolName}.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Cronistas e Guardiões de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Traduz o registro histórico dos feitos de ${fig}, transformando documentos antigos e ${sym.toLowerCase()} em narrativa visual de ${c.coreSubject}.`,
        headpiece: 'Tricórnio ou chapéu de época estilizado em veludo com pluma lateral e broche heráldico',
        body: 'Casaca adamascada com jabô de renda marfim, botões dourados em relevo e faixa diagonal',
        backpack: 'Resplendor barroco em formato de pergaminho aberto e moldura dourada',
        handProp: 'Pergaminho selado ou astrolábio cenográfico em patina de bronze',
        fabrics: 'Brocado adamascado, veludo leve, renda marfim e passamanaria ouro velho'
      },
      {
        nameBuilder: (_c, _f, sym) => `Artífices de ${sym}`,
        meaningBuilder: (c, _f, sym, place) => `Homenageia os construtores anônimos que ergueram ${place} com suor e engenho, destacando ${sym.toLowerCase()} como marco de ${c.coreSubject}.`,
        headpiece: 'Capacete-coroa em acetato bronzeado com engrenagens barrocas e relevos arquitetônicos',
        body: 'Túnica de corte histórico com colete trabalhado em relevo metálico e mangas bufantes leves',
        backpack: 'Arco estrutural inspirado em fachadas coloniais e vitrais históricos',
        handProp: 'Ferramenta de artífice estilizada ou lanterna de época em resina dourada',
        fabrics: 'Tafetá encorpado, lamê bronze, linho tingido e acetato recortado'
      },
      {
        nameBuilder: () => 'Batalhão dos Ideais e da Liberdade',
        meaningBuilder: (c, fig) => `Representa o levante corajoso que impulsionou ${fig} e o povo na virada histórica narrada em ${c.coreSubject}.`,
        headpiece: 'Barretina cerimonial estilizada com penacho vertical e brasão metálico',
        body: 'Fardamento de gala reinterpretado em tons vibrantes com dragonas douradas e alamares',
        backpack: 'Esplendor de estandartes cruzados e louros dourados em estrutura leve',
        handProp: 'Flâmula ou clarim cenográfico com fitas nas cores da agremiação',
        fabrics: 'Cetim duchese, veludo marinho/carmim, cordões dourados e espuma estruturada'
      },
      {
        nameBuilder: () => 'Damas e Cavaleiros da Memória Viva',
        meaningBuilder: (c, _f, _s, place) => `Recria a elegância e o espírito das celebrações de época em ${place}, conduzindo ${c.coreSubject} para a apoteose.`,
        headpiece: 'Diadema neoclássico com louros dourados e pedraria cristal',
        body: 'Vestimenta de corte nobre em brocado claro e azul-real com punhos rendados e capa curta',
        backpack: 'Resplendor de arabescos barrocos espelhados com acabamento em ouro velho',
        handProp: 'Leque cenográfico bordado ou bastão heráldico',
        fabrics: 'Brocado imperial, organza estruturada, renda dourada e pedraria acrílica'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Monumento neoclássico em fibra de vidro com pátina de bronze retratando ${fig} em pose heroica (7,5m), sob um arco triunfal coroado por um gigantesco ${sym.toLowerCase()}`,
        laterals: (_c, sym, place) => `Colunas barrocas retorcidas, caravelas e brasões esculpidos em alto-relevo recriando ${place} e o simbolismo de ${sym.toLowerCase()}`,
        architecture: 'Chassi monumental de 2 módulos acoplados com escadaria de honra, balaustradas douradas e 4 queijos giratórios para destaques',
        propsAndFinish: 'Acabamento em mármore cenográfico, bronze envelhecido, madeira naval texturizada e estandartes de veludo bordado',
        lighting: 'Refletores cênicos em luz quente de candelabro, contornos arquitetônicos em LED âmbar e holofotes destacando os brasões centrais',
        highlightsCast: (fig, sym) => `Destaque Central Alto: A Honra de ${fig}; Semi-destaques: Guardiões de ${sym}; 30 Composições: Corte da Memória Nacional`
      }
    ],
    comissaoCharacters: ['Cronistas do Tempo', 'Vultos dos Pioneiros', 'Guardas da Memória', 'Alegoria da História'],
    comissaoProp: 'Tripé cênico em formato de Grande Arquivo Imperial com pergaminhos monumentais que se desenrolam na pista',
    comissaoChoreoTone: 'teatro físico solene com formações marciais estilizadas, quadros vivos e revelação de bandeiras históricas',
    baianasConcept: {
      titlePrefix: 'Damas da Memória e Guardiãs Históricas de',
      symbolism: 'Representam a permanência das mulheres que sustentaram a história nos bastidores dos séculos, trazendo elegância barroca ao cortejo.',
      skirtDetails: 'Saia monumental em brocado marfim e ouro velho com barrados de renda guipir e medalhões históricos estampados',
      headDetails: 'Penteado escultural barroco com coroa de louros dourados e plumas brancas'
    },
    bateriaConcept: {
      titlePrefix: 'Regimento de Honra e Tambores de',
      costumeBody: 'Fardamento histórico estilizado em tecido leve com dragonas douradas, alamares e faixa diagonal nas cores da escola',
      headgear: 'Quepe ou barretina cerimonial leve com brasão do enredo',
      percussionFlavor: 'toques de marcha de cortejo e rufadas marciais de caixa que desembocam no balanço irresistível do samba'
    },
    passistasConcept: {
      titlePrefix: 'Brilho dos Salões e Alegria de',
      silhouette: 'Figurinos leves inspirados nas festas de época com corpetes bordados, franjas douradas e pequenas plumas de cabeça'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Patriarcas e Baluartes Históricos de',
      tailoring: 'Ternos impecáveis em linho nobre com lapela acetinada, broche heráldico e chapéu clássico'
    },
    sambaImagery: {
      sacredCall: 'Abre os arquivos do tempo, a história vai falar',
      rhythmWord: 'clarim e tambor',
      emblemWord: 'legado imortal',
      journeyVerb: 'cruza os séculos de glória',
      climaxImage: 'ergue a bandeira da liberdade no altar do povo',
      celebrationCry: 'Honra e memória que o tempo jamais apagou'
    }
  },

  critica_social: {
    label: 'Manifesto Popular & Neorrealismo Carnavalesco',
    defaultFigures: ['O Povo Trabalhador', 'Mães da Periferia', 'Jovens Artistas do Morro', 'Operários da Madrugada', 'Vozes Insubmissas'],
    defaultIconography: ['Correntes Rompidas', 'Mãos Calejadas que Constroem', 'Grafite e Arte Urbana', 'Balança da Justiça', 'Lajes Iluminadas da Favela'],
    defaultPlaces: ['Morro e Asfalto', 'Estação da Madrugada', 'Fábrica dos Sonhos', 'Praça do Manifesto', 'Laje da Esperança'],
    defaultMotifs: ['O Contraste da Cidade', 'A Dignidade do Suor', 'A Arte que Salva', 'O Grito de Liberdade'],
    paletteHex: ['#DC2626', '#0F172A', '#F59E0B', '#F8FAFC', '#10B981'],
    paletteDescription: 'vermelho-manifesto, grafite urbano, amarelo-sinalização, branco-paz e cores neon da periferia',
    materialsPool: [
      ['lona urbana grafitada', 'metais reciclados leves', 'acetato espelhado', 'algodão tingido'],
      ['jeans estilizado com bordado', 'tela metálica leve', 'fitas refletivas', 'paetê colorido'],
      ['tecidos de patchwork nobre', 'espuma modelada industrial', 'LED flexível', 'voil estampado']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Espelho Partido: O Contraste de ${c.poeticSubjectShort}`, () => 'A Balança Desigual: Do Ouro Oco ao Chão Real'],
        mood: 'Impacto visual direto e crítica contundente',
        thesisBuilder: (c, fig, place, sym) => `Escancara sem rodeios a contradição que move ${c.coreSubject}. Ao contrapor o luxo distante à realidade de ${place}, a escola coloca ${fig} no centro da cena sob o signo de ${sym.toLowerCase()}.`
      },
      {
        titleTemplates: [() => 'O Suor da Madrugada e a Força de Quem Constrói', (c) => `Mãos que Erguem o País em ${c.poeticSubjectShort}`],
        mood: 'Humanidade visceral e dignidade trabalhadora',
        thesisBuilder: (c, fig, place, sym) => `Presta tributo à rotina heroica de ${fig}, que acorda antes do sol para mover a cidade. Cada fantasia transforma ferramentas do dia a dia em joias de orgulho e respeito.`
      },
      {
        titleTemplates: [() => 'A Cultura da Periferia Quebra a Mordaça', () => 'Do Beco ao Palco: Arte, Som e Resistência'],
        mood: 'Energia urbana contemporânea e explosão criativa',
        thesisBuilder: (c, fig, place, sym) => `Mostra que onde falta recurso sobra genialidade: o grafite, a rima, o samba e a solidariedade comunitária rompem o preconceito e transformam ${place} em potência cultural.`
      },
      {
        titleTemplates: [() => 'A União das Comunidades e o Amanhã Conquistado', () => 'Correntes no Chão, Bandeira no Alto'],
        mood: 'Catarse libertária e comunhão popular',
        thesisBuilder: (c, fig, place, sym) => `Simboliza a virada coletiva: ${sym.toLowerCase()} deixa de ser denúncia para virar conquista, coroando o protagonismo popular na história de ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `O Grito Vencedor: ${c.poeticSubjectShort} é Voz da Favela`, () => 'Respeite o Nosso Chão: Apoteose da Cidadania'],
        mood: 'Apoteose arrebatadora de orgulho comunitário',
        thesisBuilder: (c, fig, place, sym) => `Encerra o desfile fazendo da Marquês de Sapucaí um parlamento do povo, onde o pavilhão de ${c.schoolName} consagra dignidade, justiça e esperança.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Retrato Vivo de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Coloca ${fig} como protagonista absoluto de ${c.coreSubject}, elevando a rotina popular e ${sym.toLowerCase()} à condição de alta arte carnavalesca.`,
        headpiece: 'Estrutura urbana estilizada com recortes de casario, refletores leves e coroa metálica',
        body: 'Macacão estilizado em tecido tecnológico com estampas de grafite autoral e faixas luminosas',
        backpack: 'Costeiro em tela vazada com letras de manifesto e flores brotando do concreto',
        handProp: 'Megafone cenográfico dourado ou placa poética iluminada',
        fabrics: 'Sarja leve estampada, tela metálica flexível, fitas refletivas e paetê fosco'
      },
      {
        nameBuilder: () => 'Engrenagens que Viram Flores',
        meaningBuilder: (c, _f, sym) => `Metáfora plástica da superação: o peso da labuta e ${sym.toLowerCase()} transmutam-se em beleza e poesia no enredo ${c.coreSubject}.`,
        headpiece: 'Coroa de engrenagens prateadas entrelaçadas com flores vibrantes em acetato',
        body: 'Colete estruturado em textura industrial contrastando com mangas amplas em cetim colorido',
        backpack: 'Roda mecânica leve de onde irrompem hastes florais multicoloridas',
        handProp: 'Flor metálica estilizada ou ferramenta revestida de cristais',
        fabrics: 'EVA metalizado, cetim vibrante, acetato colorido e tule estruturado'
      },
      {
        nameBuilder: () => 'Cores do Grafite e Vozes da Laje',
        meaningBuilder: (c, _f, _s, place) => `Traduz a explosão criativa que nasce em ${place}, mostrando a arte jovem como escudo e afirmação de identidade em ${c.coreSubject}.`,
        headpiece: 'Viseira escultural futurista com splashes de tinta neon em acetato recortado',
        body: 'Conjunto streetwear de luxo com recortes geométricos, pintura spray artesanal e brilho estratégico',
        backpack: 'Mural portátil leve em formato de asas urbanas grafitadas',
        handProp: 'Lata de spray cenográfica brilhante ou bandeira comunitária',
        fabrics: 'Neoprene leve estampado, vinil colorido, organza neon e bordado em paetê'
      },
      {
        nameBuilder: () => 'Livros Abertos e Sementes do Amanhã',
        meaningBuilder: (c, fig) => `Exalta a educação e a consciência coletiva como caminho de libertação defendido por ${fig} em ${c.coreSubject}.`,
        headpiece: 'Chapéu-escultura em forma de livro aberto com pássaros dourados alçando voo',
        body: 'Túnica branca e dourada com versos manuscritos estampados e detalhes em carmim',
        backpack: 'Leque de folhas escritas em acetato translúcido com bordas iluminadas',
        handProp: 'Caderno cênico gigante de onde brotam notas musicais',
        fabrics: 'Algodão nobre impresso, acetato cristal, cetim branco e fios dourados'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura expressiva em escala monumental de ${fig} (7,5m) rompendo correntes douradas que se transformam em fitas de samba, erguendo ${sym.toLowerCase()} acima da cidade`,
        laterals: (_c, _sym, place) => `Favela vertical esculpida em perspectiva com janelas iluminadas, grafites autorais e mãos gigantes erguendo o chão de ${place}`,
        architecture: 'Estrutura metálica aparente estilo andaime artístico em 3 níveis, passarelas conectadas e painéis de LED integrados ao chassi',
        propsAndFinish: 'Arte urbana pintada à mão por grafiteiros, sucata nobre resinada, espelhos quebrados em mosaico e tecidos de patchwork luxuoso',
        lighting: 'Painéis de LED pulsantes, luzes quentes nas janelinhas do casario e feixes dramáticos em vermelho e branco na escultura central',
        highlightsCast: (fig, sym) => `Destaque Central: A Voz de ${fig}; Destaques Laterais: Símbolo de ${sym} e Musa da Comunidade; 30 Composições: Trabalhadores e Artistas do Povo`
      }
    ],
    comissaoCharacters: ['Trabalhadores Acorrentados', 'O Poeta do Morro', 'Jovens da Libertação', 'A Consciência Popular'],
    comissaoProp: 'Tripé cênico em forma de Muro Cinzento que gira e se abre num vibrante painel grafitado de flores e bandeiras',
    comissaoChoreoTone: 'dança contemporânea visceral misturada a passinho e teatro de protesto, culminando na quebra simbólica das mordaças',
    baianasConcept: {
      titlePrefix: 'Mães do Morro e Guardiãs da Dignidade em',
      symbolism: 'Homenageiam as matriarcas chefes de família que sustentam a comunidade com afeto, coragem e sabedoria.',
      skirtDetails: 'Saia rodada em patchwork de tecidos nobres retratando janelas do casario, flores de quintal e bordados com nomes de heroínas populares',
      headDetails: 'Turbante majestoso com coroa de flores e pequeno resplendor luminoso'
    },
    bateriaConcept: {
      titlePrefix: 'Batalhão do Chão e Pulso Urbano de',
      costumeBody: 'Uniforme de trabalhadores urbanos reinterpretado em luxo carnavalesco com faixas refletivas, brilho metálico e corte ergonômico',
      headgear: 'Boné/capacete estilizado superleve com emblema da comunidade',
      percussionFlavor: 'paradinhas secas de impacto seguidas de viradas de funk-carioca e samba de raiz que fazem a arquibancada pular'
    },
    passistasConcept: {
      titlePrefix: 'Ginga da Laje e Energia de',
      silhouette: 'Fantasias urbanas vibrantes com recortes modernos, franjas neon e muito brilho para explosão no samba no pé'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Baluartes da Resistência e Honra de',
      tailoring: 'Ternos clássicos imaculados com cravo na lapela, simbolizando o respeito eterno aos fundadores da comunidade'
    },
    sambaImagery: {
      sacredCall: 'Desce o morro pra falar, quebra a mordaça e vem cantar',
      rhythmWord: 'surdo da favela',
      emblemWord: 'voz do povo',
      journeyVerb: 'rasga o silêncio do asfalto',
      climaxImage: 'faz a dignidade vencer na avenida',
      celebrationCry: 'Respeita a minha escola, a voz do povo não cala'
    }
  },

  mitologia: {
    label: 'Mitologia, Oráculos & Realismo Mágico',
    defaultFigures: ['Os Oráculos do Infinito', 'Deuses do Tempo', 'Guardiões das Estrelas', 'Seres Encantados', 'Alquimistas da Luz'],
    defaultIconography: ['Espelhos do Destino', 'Constelações Douradas', 'Chaves do Mistério', 'Asas de Fênix', 'Ampulheta Cósmica'],
    defaultPlaces: ['Portal do Infinito', 'Jardim das Quimeras', 'Santuário dos Astros', 'Labirinto dos Sonhos', 'Panteão Celestial'],
    defaultMotifs: ['A Profecia Inaugural', 'O Domínio dos Elementos', 'O Desafio das Sombras', 'O Triunfo da Luz'],
    paletteHex: ['#7C3AED', '#F59E0B', '#1D4ED8', '#EC4899', '#F8FAFC'],
    paletteDescription: 'púrpura astral, azul meia-noite, ouro celestial, prata lunar e brilho furta-cor',
    materialsPool: [
      ['veludo azul meia-noite', 'espelho acrílico prismático', 'organza furta-cor', 'fibra ótica leve'],
      ['brocado estrelado', 'plumas sintéticas metálicas', 'resina translúcida', 'pedraria cristal'],
      ['tule bordado em fios de prata', 'acetato holográfico', 'lamê ouro lunar', 'arame artístico']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Portal dos Oráculos e o Mito de ${c.poeticSubjectShort}`, () => 'Nas Dobras do Infinito: O Despertar da Profecia'],
        mood: 'Encantamento cósmico e teatralidade mágica',
        thesisBuilder: (c, fig, place, sym) => `Convida o espectador a cruzar a fronteira do real rumo a ${place}. Guiada por ${fig}, a escola descortina o mistério primordial de ${c.coreSubject} através do brilho de ${sym.toLowerCase()}.`
      },
      {
        titleTemplates: [() => 'Os Senhores dos Elementos e as Maravilhas Ocultas', (c) => `Símbolos Sagrados e Encantamentos de ${c.poeticSubjectShort}`],
        mood: 'Fausto místico e metamorfose plástica',
        thesisBuilder: (c, fig, place, sym) => `Dá corpo às forças invisíveis que regem a lenda: fogo, água, ar e terra dançam em fantasias esculturais que traduzem os segredos de ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'O Labirinto das Sombras e a Prova do Destino', () => 'Entre o Eclipse e a Chama: O Embate Mítico'],
        mood: 'Suspense dramático e alto contraste visual',
        thesisBuilder: (c, fig, place, sym) => `Mergulha na provação central do mito, onde a escuridão tenta silenciar o encanto. A força luminosa de ${fig} e o talismã de ${sym.toLowerCase()} rompem o eclipse.`
      },
      {
        titleTemplates: [() => 'A Alvorada dos Astros e a Alquimia do Encanto', () => 'Constelações em Festa no Céu da Avenida'],
        mood: 'Luminosidade etérea e beleza transcendental',
        thesisBuilder: (c, fig, place, sym) => `Celebra a transmutação da matéria em poesia pura: a avenida vira abóbada estrelada onde cada ala brilha como astro da narrativa de ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `O Panteão Eterno: ${c.poeticSubjectShort} Coroado de Estrelas`, () => 'Apoteose Celestial na Passarela do Samba'],
        mood: 'Glória radiante e maravilha final',
        thesisBuilder: (c, fig, place, sym) => `Eterniza a lenda no panteão do Carnaval, coroando o pavilhão de ${c.schoolName} sob uma chuva de estrelas e encanto.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Oráculos de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Revela as visões proféticas ligadas a ${fig}, usando ${sym.toLowerCase()} como metáfora luminosa do destino em ${c.coreSubject}.`,
        headpiece: 'Coroa astral em arcos concêntricos de metal leve com lua crescente e cristais suspensos',
        body: 'Manto translúcido estrelado sobre túnica em veludo meia-noite com bordados de constelações',
        backpack: 'Resplendor de raios solares e espirais galácticas em acetato espelhado',
        handProp: 'Esfera armilar ou espelho oracular cenográfico em resina translúcida',
        fabrics: 'Veludo meia-noite, organza furta-cor, acetato espelhado e fios de prata'
      },
      {
        nameBuilder: (_c, _f, sym) => `Alquimistas de ${sym}`,
        meaningBuilder: (c, _f, sym, place) => `Representa a magia transformadora nascida em ${place}, onde ${sym.toLowerCase()} converte sonho em matéria brilhante dentro de ${c.coreSubject}.`,
        headpiece: 'Máscara-coroa escultural com engrenagens celestes e gemas translúcidas',
        body: 'Casaco estruturado em brocado púrpura e ouro com golas altas e recortes geométricos',
        backpack: 'Asas estilizadas de luz em vime leve revestido de tule holográfico',
        handProp: 'Ampulheta dourada ou cálice alquímico iluminado',
        fabrics: 'Brocado púrpura, tule holográfico, lamê ouro e pedraria furta-cor'
      },
      {
        nameBuilder: () => 'Seres do Eclipse e Guardiões do Mistério',
        meaningBuilder: (c, fig) => `Traduz o confronto dramático entre sombra e luz que desafia ${fig} no coração da lenda de ${c.coreSubject}.`,
        headpiece: 'Elmo bicromático (metade prata lunar, metade ouro solar) com chamas esculturais',
        body: 'Figurino assimétrico em preto ônix e dourado com texturas escamadas e capa curta recortada',
        backpack: 'Disco solar eclipsado em acetato negro e borda luminosa',
        handProp: 'Cetro bífido representando o equilíbrio entre o dia e a noite',
        fabrics: 'Veludo ônix, lamê espelhado, EVA metalizado e organza fumê'
      },
      {
        nameBuilder: () => 'Constelações da Alvorada',
        meaningBuilder: (c, _f, _s, place) => `Celebra o triunfo da luz sobre ${place}, preparando o cortejo para a coroação apoteótica de ${c.coreSubject}.`,
        headpiece: 'Estrela de oito pontas em filigrana leve cravejada de cristais',
        body: 'Túnica radiante em branco pérola e ouro com cauda curta em organza cintilante',
        backpack: 'Esplendor de feixes luminosos em acetato prismático e plumas brancas',
        handProp: 'Lira ou astro reluzente erguido no compasso do samba',
        fabrics: 'Cetim perolado, organza cristal, acetato prismático e plumas sintéticas'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura monumental articulada de ${fig} (8m) emergindo de um portal zodiacal giratório, com asas espelhadas e ${sym.toLowerCase()} suspenso em feixes de luz`,
        laterals: (_c, sym, place) => `Seres alados, esfinges e constelações em resina translúcida flutuando sobre nuvens esculpidas que evocam ${place} e ${sym.toLowerCase()}`,
        architecture: 'Alegoria monumental de 2 chassis acoplados com arcos elípticos giratórios, piso espelhado e plataformas suspensas',
        propsAndFinish: 'Espelhos prismáticos, resinas translúcidas com iluminação interna, pintura furta-cor e drapeados de organza brilhante',
        lighting: 'Fibra ótica estelar, refletores em púrpura, azul-astral e dourado, projeção de constelações e névoa cenográfica',
        highlightsCast: (fig, sym) => `Destaque Central: A Divindade de ${fig}; Destaques Laterais: Guardiões de ${sym}; 28 Composições: Seres do Encanto`
      }
    ],
    comissaoCharacters: ['Magos do Tempo', 'Oráculos Espelhados', 'Seres Alados', 'O Guardião do Portal'],
    comissaoProp: 'Tripé cenográfico em forma de Esfera Celestial que gira e revela efeitos de levitação e troca instantânea de mantos',
    comissaoChoreoTone: 'dança teatral ilusionista com metamorfoses de figurino, sincronia geométrica e jogo de espelhos',
    baianasConcept: {
      titlePrefix: 'Sacerdotisas das Estrelas e Mistérios de',
      symbolism: 'Encarnam a sabedoria ancestral dos oráculos, desenhando órbitas celestes com o giro de suas saias estreladas.',
      skirtDetails: 'Saia monumental em veludo azul-noite e organza cristal com constelações bordadas em pedraria e fios metálicos',
      headDetails: 'Coroa lunar escultural com cascatas de cristais furta-cor e véu leve cintilante'
    },
    bateriaConcept: {
      titlePrefix: 'Guardiões dos Tambores Celestes de',
      costumeBody: 'Túnica mística leve em azul-noite e ouro com grafismos zodiacais no peito e braçadeiras metálicas',
      headgear: 'Elmo estilizado leve com estrela frontal e pequeno penacho dourado',
      percussionFlavor: 'convenções misteriosas com agogôs e cuícas em diálogo com ataques súbitos e poderosos de toda a bateria'
    },
    passistasConcept: {
      titlePrefix: 'Fagulhas Estelares e Encanto de',
      silhouette: 'Fantasias cintilantes em prata, púrpura e ouro com asas leves e pedrarias furta-cor'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Sábios do Panteão e Baluartes de',
      tailoring: 'Ternos de gala em branco marfim e detalhes ouro-lunar com chapéus bordados'
    },
    sambaImagery: {
      sacredCall: 'Abre o portal do infinito, o oráculo vai revelar',
      rhythmWord: 'tambor das estrelas',
      emblemWord: 'mistério e luz',
      journeyVerb: 'voa nas asas do encanto',
      climaxImage: 'acende a alvorada no céu da avenida',
      celebrationCry: 'Brilhou a estrela eterna do meu Carnaval'
    }
  },

  poesia_boemia: {
    label: 'Lirismo, Poesia, Artes & Boemia',
    defaultFigures: ['Os Poetas da Madrugada', 'A Musa Inspiradora', 'Seresteiros da Lua', 'Pintores da Aquarela', 'Artistas do Palco'],
    defaultIconography: ['Lira Dourada e Violão', 'Penas de Escrever e Sonetos', 'Arcos da Boemia', 'Aquarelas e Pincéis', 'Flores de Seda e Luar'],
    defaultPlaces: ['Salões da Boemia', 'Jardim das Metáforas', 'Palco dos Sonhos', 'Esquina da Serenata', 'Ateliê da Poesia'],
    defaultMotifs: ['O Primeiro Acorde', 'A Palavra que Vira Cor', 'O Amor ao Luar', 'A Arte Eterna no Samba'],
    paletteHex: ['#F59E0B', '#EC4899', '#38BDF8', '#A855F7', '#F8FAFC'],
    paletteDescription: 'dourado de ribalta, rosa-antigo, azul-serenata, lavanda poética e branco-porcelana',
    materialsPool: [
      ['seda pura sintética', 'renda francesa', 'madrepérola cenográfica', 'organza pintada à mão'],
      ['veludo suave', 'cetim perolado', 'porcelana cenográfica em resina', 'flores artesanais de tecido'],
      ['tule bordado', 'paetê delicado', 'arame de filigrana dourada', 'fitas de veludo']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Suspiro da Musa e a Inspiração de ${c.poeticSubjectShort}`, () => 'Na Folha em Branco: O Primeiro Acorde da Poesia'],
        mood: 'Delicadeza lírica e encanto romântico',
        thesisBuilder: (c, fig, place, sym) => `Desperta o universo sensível de ${c.coreSubject} sob a luz suave de ${place}. Conduzido por ${fig}, o primeiro setor transforma ${sym.toLowerCase()} em verso bordado na pista.`
      },
      {
        titleTemplates: [() => 'Aquarelas da Vida e o Jardim das Metáforas', (c) => `Cores, Rimas e Beleza em ${c.poeticSubjectShort}`],
        mood: 'Exuberância pictórica e leveza plástica',
        thesisBuilder: (c, fig, place, sym) => `Traduz emoções, paisagens e metáforas literárias em pinceladas vivas de cor e tecido, revelando o olhar poético que sustenta ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'A Noite Boêmia, a Serenata e o Palco da Vida', () => 'Sob os Arcos do Luar: Música, Teatro e Paixão'],
        mood: 'Charme boêmio, nostalgia e vibração musical',
        thesisBuilder: (c, fig, place, sym) => `Convida a avenida para uma grande serenata em ${place}: violões, máscaras teatrais e ${sym.toLowerCase()} celebram a boemia onde o samba e a poesia sempre caminharam de mãos dadas.`
      },
      {
        titleTemplates: [() => 'A Imortalidade da Obra no Coração do Povo', () => 'Quando o Verso Ganha Voz na Arquibancada'],
        mood: 'Emoção crescente e elegância clássica',
        thesisBuilder: (c, fig, place, sym) => `Mostra como a obra de ${fig} transcende o papel e vira patrimônio afetivo do povo brasileiro, iluminando a reta final de ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `Sinfonia Final: ${c.poeticSubjectShort} em Apoteose Lírica`, () => 'O Aplauso Eterno da Poesia na Sapucaí'],
        mood: 'Apoteose romântica e requinte inesquecível',
        thesisBuilder: (c, fig, place, sym) => `Consagra o samba como a mais bela poesia popular, fechando o cortejo de ${c.schoolName} sob chuva de pétalas e aplausos.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Sonetos e Versos de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Materializa a delicadeza literária de ${fig}, transformando ${sym.toLowerCase()} em figurino de pura poesia para ${c.coreSubject}.`,
        headpiece: 'Chapéu poético em organza plissada com pena caligráfica dourada e flores de seda',
        body: 'Vestimenta romântica com gola plissada, corpete bordado em arabescos e mangas bufantes leves',
        backpack: 'Leque de páginas poéticas e arabescos dourados com notas musicais suspensas',
        handProp: 'Pena dourada gigante ou livro aberto com flores cenográficas',
        fabrics: 'Organza pintada à mão, seda sintética, renda fina e fios de ouro'
      },
      {
        nameBuilder: () => 'Pinceladas da Aquarela Viva',
        meaningBuilder: (c, _f, _s, place) => `Transforma as paisagens de ${place} em tela em movimento, colorindo a passarela com a sensibilidade de ${c.coreSubject}.`,
        headpiece: 'Paleta de pintor escultural coroada por flores e laços em degradê aquarelado',
        body: 'Túnica fluida com tingimento artesanal em aquarela e bordados de cristais discretos',
        backpack: 'Moldura barroca leve em ouro fosco emoldurando fitas coloridas esvoaçantes',
        handProp: 'Pincel gigante cenográfico com fitas degradê',
        fabrics: 'Voil aquarelado, cetim suave, renda guipir e acetato translúcido'
      },
      {
        nameBuilder: () => 'Seresteiros da Madrugada e do Luar',
        meaningBuilder: (c, _f, sym) => `Revive a magia das serenatas e rodas musicais, evocando ${sym.toLowerCase()} na alma boêmia de ${c.coreSubject}.`,
        headpiece: 'Chapéu panamá ou cartola estilizada em veludo azul-luar com broche de clave de sol',
        body: 'Fraque curto leve com lapela acetinada, colete bordado e lenço de seda no pescoço',
        backpack: 'Mini-esplendor em formato de violão estilizado com cordas luminosas',
        handProp: 'Violão ou bandolim cenográfico leve ornamentado com flores',
        fabrics: 'Veludo suave, cetim perolado, passamanaria prata e organza'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura lírica em acabamento de porcelana e ouro de ${fig} (7m) tocando uma lira monumental, cercada por flores de seda gigantes e ${sym.toLowerCase()} pairando sob arcos iluminados`,
        laterals: (_c, sym, place) => `Cisnes esculpidos, coretos iluminados e livros gigantes abertos de onde brotam pássaros evocando ${place} e ${sym.toLowerCase()}`,
        architecture: 'Alegoria em curvas rococó com coreto central elevado, escadarias suaves e cascatas de cristais',
        propsAndFinish: 'Rendas resinadas em grande escala, flores artesanais, porcelana cenográfica, madrepérola e arabescos metálicos finos',
        lighting: 'Luz quente de ribalta e candelabros, cintilação perolada nas cascatas de cristal e tons pastel iluminados em LED',
        highlightsCast: (fig, sym) => `Destaque Central: A Musa de ${fig}; Semi-destaques: Guardiões de ${sym}; 26 Composições: Poetas e Artistas da Ribalta`
      }
    ],
    comissaoCharacters: ['As Musas da Inspiração', 'O Poeta Sonhador', 'Borboletas de Ouro', 'Arautos da Melodia'],
    comissaoProp: 'Tripé cênico em forma de Coreto-Lira iluminado que gira revelando bailarinos em voo suave',
    comissaoChoreoTone: 'balé contemporâneo de extrema fluidez, valsas estilizadas e gestualidade romântica em diálogo com o samba',
    baianasConcept: {
      titlePrefix: 'Bordadeiras do Luar e Rendas de',
      symbolism: 'Evocam o aconchego das serenatas e a delicadeza das artes manuais, girando como grandes flores de seda e renda.',
      skirtDetails: 'Saia armada em camadas de renda filé, organza rosa-chá e marfim com flores aplicadas e bordados em ouro suave',
      headDetails: 'Arranjo floral romântico com pérolas cenográficas e resplendor rendado'
    },
    bateriaConcept: {
      titlePrefix: 'Trovadores do Ritmo e Melodia de',
      costumeBody: 'Fraque leve estilizado em azul-serenata e ouro com broche musical e corte confortável para tocar',
      headgear: 'Cartola ou chapéu boêmio leve com fita de cetim e pequena pluma',
      percussionFlavor: 'cadência aveludada e musical que valoriza as nuances da melodia com bossas elegantes de tamborim e cuíca'
    },
    passistasConcept: {
      titlePrefix: 'Aquarela no Pé e Charme de',
      silhouette: 'Fantasias delicadas e cintilantes em tons pastel e dourado com franjas de seda e plumas leves'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Imortais da Poesia e Baluartes de',
      tailoring: 'Ternos de gala impecáveis em marfim e azul-noite com rosa na lapela e chapéu clássico'
    },
    sambaImagery: {
      sacredCall: 'Quando a poesia desce o morro em noite de luar',
      rhythmWord: 'violão e tambor',
      emblemWord: 'verso imortal',
      journeyVerb: 'pinta a aquarela do sonho',
      climaxImage: 'transforma cada verso em flor na passarela',
      celebrationCry: 'É pura poesia o canto do meu grande amor'
    }
  },

  homenagem: {
    label: 'Tributo Biográfico & Memória Afetiva',
    defaultFigures: ['O Grande Homenageado', 'Mestres e Parceiros de Jornada', 'A Família e as Raízes', 'O Público Apaixonado', 'Herdeiros do Legado'],
    defaultIconography: ['Coroa de Louros do Artista', 'Microfone e Palco Iluminado', 'Retratos da Memória', 'Fitas de Consagração', 'Estrela da Calçada da Fama'],
    defaultPlaces: ['Berço da Infância', 'Palcos da Consagração', 'Rodas de Encontro', 'Altar da Cultura Brasileira', 'Coração do Povo'],
    defaultMotifs: ['A Semente do Talento', 'A Consagração nos Palcos', 'O Amor do Brasil', 'A Imortalidade da Obra'],
    paletteHex: ['#F59E0B', '#2563EB', '#EC4899', '#10B981', '#F8FAFC'],
    paletteDescription: 'ouro de gala, branco-homenagem, azul-ribalta, rubi de cortina teatral e brilho cristal',
    materialsPool: [
      ['veludo teatral', 'brocado dourado', 'paetê espelhado', 'organza perolada'],
      ['cetim duchese', 'plumas sintéticas de gala', 'acetato espelhado', 'pedraria cristal'],
      ['algodão estampado retrô', 'renda nobre', 'lamê prata e ouro', 'fitas de cetim']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Berço e os Primeiros Sonhos de ${c.poeticSubjectShort}`, () => 'Onde Tudo Começou: Raízes de Um Talento'],
        mood: 'Afeto nostálgico e luminosidade biográfica',
        thesisBuilder: (c, fig, place, sym) => `Resgata a infância, a família e as primeiras influências de ${c.coreSubject} em ${place}, mostrando como ${sym.toLowerCase()} anunciou cedo um destino brilhante.`
      },
      {
        titleTemplates: [() => 'Os Primeiros Passos e as Parcerias Inesquecíveis', (c) => `A Caminhada Criativa de ${c.poeticSubjectShort}`],
        mood: 'Energia criativa e camaradagem artística',
        thesisBuilder: (c, fig, place, sym) => `Reconstitui os encontros decisivos, os bastidores e as obras que forjaram a assinatura única celebrada em ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'A Luz dos Grandes Palcos e a Consagração', () => 'Sob os Holofotes: Obras que Marcaram o Brasil'],
        mood: 'Glamour de espetáculo e vibração coletiva',
        thesisBuilder: (c, fig, place, sym) => `Abre as cortinas da consagração nacional! Os grandes momentos, prêmios e clássicos ligados a ${c.coreSubject} brilham em estética de gala.`
      },
      {
        titleTemplates: [() => 'O Abraço do Povo e a Emoção Compartilhada', () => 'No Coração da Comunidade: Gratidão e Afeto'],
        mood: 'Carinho popular e identidade compartilhada',
        thesisBuilder: (c, fig, place, sym) => `Traduz o vínculo afetivo entre a trajetória homenageada e o povo brasileiro, mostrando que a verdadeira grandeza mora na memória coletiva.`
      },
      {
        titleTemplates: [(c) => `Aplausos Eternos: ${c.poeticSubjectShort} Coroado na Avenida`, () => 'Apoteose em Pé: Um Tributo Imortal'],
        mood: 'Emoção às lágrimas e consagração triunfal',
        thesisBuilder: (c, fig, place, sym) => `Fecha o cortejo com toda a Sapucaí aplaudindo de pé o legado eterno de ${c.coreSubject}, abraçado pelo pavilhão de ${c.schoolName}.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Memórias de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Revive passagens marcantes da trajetória ligada a ${fig}, transformando ${sym.toLowerCase()} em homenagem afetuosa dentro de ${c.coreSubject}.`,
        headpiece: 'Coroa de ribalta estilizada com mini-lâmpadas cênicas e estrela central',
        body: 'Traje de espetáculo em cetim duchese com recortes geométricos, ombreiras bordadas e brilho elegante',
        backpack: 'Esplendor em formato de cortina teatral aberta com raios dourados',
        handProp: 'Estandarte de homenagem ou troféu cenográfico reluzente',
        fabrics: 'Cetim duchese, veludo rubi, paetê ouro e organza cristal'
      },
      {
        nameBuilder: () => 'Estrelas da Ribalta e Grandes Clássicos',
        meaningBuilder: (c, _f, sym) => `Celebra o auge criativo e os marcos inesquecíveis que eternizaram ${c.coreSubject} sob o brilho de ${sym.toLowerCase()}.`,
        headpiece: 'Resplendor de raios de holofote em acetato espelhado e plumas brancas',
        body: 'Figurino de gala com paetês degradê, capa curta acetinada e aplicações de cristais',
        backpack: 'Estrela monumental leve cravejada de espelhos acrílicos',
        handProp: 'Microfone vintage dourado ou claquete/partitura cenográfica',
        fabrics: 'Paetê espelhado, lamê prata, acetato reflexivo e plumas sintéticas'
      },
      {
        nameBuilder: () => 'O Abraço dos Fãs e da Comunidade',
        meaningBuilder: (c) => `Simboliza o carinho popular que transforma o artista homenageado em patrimônio eterno de ${c.schoolName} e do Brasil.`,
        headpiece: 'Arranjo festivo de flores, fitas e coração estilizado em brilho dourado',
        body: 'Túnica alegre nas cores da agremiação com estampas comemorativas e detalhes cintilantes',
        backpack: 'Arco de aplausos e fitas esvoaçantes em cetim colorido',
        handProp: 'Buquê cenográfico de flores luminosas ou flâmula de tributo',
        fabrics: 'Cetim colorido, organza leve, bordado em paetê e fitas de seda'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura monumental sorridente em tributo a ${fig} (7,5m) sob um grande arco de ribalta iluminado, ladeada por ${sym.toLowerCase()} em acabamento ouro e cristal`,
        laterals: (_c, sym, place) => `Molduras cenográficas gigantes, cortinas esculpidas em movimento e estrelas douradas evocando ${place} e ${sym.toLowerCase()}`,
        architecture: 'Alegoria em formato de grande palco-teatro com escadaria iluminada, telões cênicos e plataformas para convidados e destaques',
        propsAndFinish: 'Veludo cenográfico, espelhos facetados, letreiros luminosos vintage e flores nobres artesanais',
        lighting: 'Luzes de camarim e ribalta em branco quente, refletores cruzados de estreia de gala e cascata de brilho dourado',
        highlightsCast: (fig, sym) => `Destaque Central: A Coroa de ${fig}; Destaques Laterais: Guardiões de ${sym}; 30 Composições: Artistas e Admiradores`
      }
    ],
    comissaoCharacters: ['O Jovem Sonhador', 'Os Mestres do Palco', 'Alegoria do Aplauso', 'Guardiões da Obra'],
    comissaoProp: 'Tripé cênico em formato de Grande Palco de Estreia com cortina rubra que se abre sob holofotes',
    comissaoChoreoTone: 'coreografia vibrante de teatro musical brasileiro com expressividade emocionante e saudações de gala',
    baianasConcept: {
      titlePrefix: 'Madrinhas do Afeto e Gratidão a',
      symbolism: 'Carregam o abraço carinhoso da escola ao homenageado, transformando suas saias em buquês luminosos de reverência.',
      skirtDetails: 'Saia rodada em cetim perolado e dourado com medalhões comemorativos e flores bordadas em relevo',
      headDetails: 'Coroa festiva de flores douradas e pedrarias cristalinas'
    },
    bateriaConcept: {
      titlePrefix: 'Orquestra de Gala e Ritmo de',
      costumeBody: 'Smoking/casaca carnavalesca leve com lapela reluzente, gravata estilizada e total mobilidade para os ritmistas',
      headgear: 'Chapéu ou cartola de gala ultraleve com faixa dourada',
      percussionFlavor: 'bossas musicais que dialogam com os grandes sucessos e levadas consagradas ligadas à homenagem'
    },
    passistasConcept: {
      titlePrefix: 'Brilho do Espetáculo e Alegria de',
      silhouette: 'Fantasias de show de gala com pedrarias cintilantes, franjas douradas e esplendor leve na cabeça'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Companheiros de Jornada e Baluartes de',
      tailoring: 'Ternos de gala impecáveis em homenagem solene com broche comemorativo na lapela'
    },
    sambaImagery: {
      sacredCall: 'Abre a cortina da emoção, o Brasil inteiro vai aplaudir',
      rhythmWord: 'palma e tambor',
      emblemWord: 'tributo imortal',
      journeyVerb: 'ilumina o palco da memória',
      climaxImage: 'faz a avenida inteira cantar de pé',
      celebrationCry: 'Bravo, aplausos eternos no altar do meu samba'
    }
  },

  ludico: {
    label: 'Universo Lúdico, Circo & Imaginação',
    defaultFigures: ['Pierrô e Colombina', 'O Mestre de Cerimônias', 'Saltimbancos do Sonho', 'Artistas do Picadeiro', 'Crianças da Fantasia'],
    defaultIconography: ['Carrossel Encantado', 'Balões Coloridos', 'Cataventos e Pipas', 'Lona de Circo Estrelada', 'Caixa de Brinquedos'],
    defaultPlaces: ['Reino do Faz de Conta', 'Picadeiro da Lua', 'Parque das Maravilhas', 'Fábrica de Sonhos', 'Praça da Alegria'],
    defaultMotifs: ['A Chave da Imaginação', 'O Picadeiro das Cores', 'A Brincadeira que Liberta', 'A Criança que Vive em Nós'],
    paletteHex: ['#EC4899', '#F59E0B', '#3B82F6', '#10B981', '#F8FAFC'],
    paletteDescription: 'multicolorido circense, ouro de picadeiro, azul-céu, rosa-algodão-doce e branco-nuvem',
    materialsPool: [
      ['cetim listrado vibrante', 'tule colorido em camadas', 'acetato brilho doce', 'pompons e fitas de seda'],
      ['paetê multicolorido', 'espuma modelada lúdica', 'organza transparente', 'pedraria arco-íris']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `Era Uma Vez: O Despertar Lúdico de ${c.poeticSubjectShort}`, () => 'A Chave da Imaginação Abre o Reino do Sonho'],
        mood: 'Deslumbramento infantil e cor pura',
        thesisBuilder: (c, fig, place, sym) => `Convida adultos e crianças a voltarem a sonhar em ${place}. Guiado por ${fig}, o cortejo abre a caixa mágica de ${c.coreSubject} com o giro encantado de ${sym.toLowerCase()}.`
      },
      {
        titleTemplates: [() => 'Respeitável Público: O Grande Picadeiro das Cores', (c) => `Brincadeiras e Fantasias de ${c.poeticSubjectShort}`],
        mood: 'Euforia circense e alegria contagiante',
        thesisBuilder: (c, fig, place, sym) => `Transforma a avenida numa grande lona a céu aberto com acrobatas, cores vibrantes e a leveza irreverente de ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'O Castelo de Papel e a Magia dos Brinquedos', () => 'Onde Tudo Ganha Vida no Compasso do Samba'],
        mood: 'Inventividade cênica e encantamento',
        thesisBuilder: (c, fig, place, sym) => `Dá movimento a brinquedos antigos, carrosséis e personagens da imaginação, celebrando a criatividade popular que alimenta ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'O Baile das Máscaras e a Festa da Alegria', () => 'Confete, Serpentina e Sorriso Aberto'],
        mood: 'Folião puro e catarse festiva',
        thesisBuilder: (c, fig, place, sym) => `Reúne a tradição carnavalesca dos antigos bailes com a leveza do sonho, fazendo a comunidade brincar e cantar sem amarras.`
      },
      {
        titleTemplates: [(c) => `Para Sempre Criança: ${c.poeticSubjectShort} no Céu da Folia`, () => 'Apoteose do Arco-Íris e da Alegria Eterna'],
        mood: 'Explosão multicolorida e felicidade pura',
        thesisBuilder: (c, fig, place, sym) => `Encerra o desfile lembrando que sonhar é ato de coragem, coroando ${c.schoolName} sob uma tempestade de cores e sorrisos.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Saltimbancos de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Traz a leveza e o humor poético de ${fig}, transformando ${sym.toLowerCase()} em pura brincadeira carnavalesca de ${c.coreSubject}.`,
        headpiece: 'Chapéu cônico de arlequim ou cartola colorida com molas brilhantes e estrelas',
        body: 'Macaquinho em losangos multicoloridos com gola plissada de tule e pompons de paetê',
        backpack: 'Catavento gigante giratório em acetato colorido que gira com o vento da avenida',
        handProp: 'Balão cenográfico ou cetro de malabarista cheio de fitas',
        fabrics: 'Cetim vibrante, tule colorido, paetê arco-íris e acetato translúcido'
      },
      {
        nameBuilder: () => 'Pipas no Céu e Brinquedos de Papel',
        meaningBuilder: (c, _f, _s, place) => `Resgata a memória afetiva das brincadeiras de rua em ${place}, colorindo o céu do enredo ${c.coreSubject}.`,
        headpiece: 'Arranjo leve de dobraduras e pipas geométricas com rabiolas coloridas',
        body: 'Túnica de corte geométrico em cores primárias vibrantes com estampas de nuvens e estrelas',
        backpack: 'Estrutura de pipa multicolorida com fitas esvoaçantes',
        handProp: 'Catavento ou aviãozinho de papel cenográfico gigante',
        fabrics: 'Nylon leve colorido, organza azul-céu, acetato e fitas de cetim'
      },
      {
        nameBuilder: () => 'Baile Encantado de Confete e Serpentina',
        meaningBuilder: (c, _f, sym) => `Une o universo lúdico de ${sym.toLowerCase()} à essência foliã do Carnaval em ${c.coreSubject}.`,
        headpiece: 'Máscara veneziana lúdica coroada por serpentinas espiraladas em arame brilhante',
        body: 'Vestimenta festiva cheia de círculos de confete em paetê sobre saia leve de tule',
        backpack: 'Explosão de serpentinas coloridas em molas flexíveis e estrelas',
        handProp: 'Lança-confete cênico ou sombrinha colorida rendada',
        fabrics: 'Paetê grande, tule armado, lamê furta-cor e cetim colorido'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Carrossel monumental giratório (8m) com esculturas lúdicas de ${fig}, cavalos alados policromados e um gigantesco ${sym.toLowerCase()} no topo sob lona estrelada`,
        laterals: (_c, sym, place) => `Balões de ar quente cenográficos, caixas de música abertas e palhaços equilibristas evocando ${place} e ${sym.toLowerCase()}`,
        architecture: 'Chassi duplo com mecanismo giratório central, rampas em espiral e arquibancada de brinquedos gigantes',
        propsAndFinish: 'Pintura laqueada em cores doces e vibrantes, lonas listradas, molas cenográficas e confetes gigantes espelhados',
        lighting: 'Contornos de parque de diversões em lâmpadas coloridas, refletores arco-íris e efeitos de bolhas de sabão cênicas',
        highlightsCast: (fig, sym) => `Destaque Central: A Magia de ${fig}; Destaques Laterais: Guardiões de ${sym}; 30 Composições: Artistas do Picadeiro`
      }
    ],
    comissaoCharacters: ['Mestre de Cerimônias', 'Equilibristas do Sonho', 'Bonecos que Ganham Vida', 'A Menina dos Balões'],
    comissaoProp: 'Tripé cenográfico em forma de Caixa de Música Gigante cuja chave gira e liberta os bailarinos',
    comissaoChoreoTone: 'acrobacia teatral, pantomima divertida e coreografia contagiante com truques visuais lúdicos',
    baianasConcept: {
      titlePrefix: 'Carrosséis de Sonho e Alegria de',
      symbolism: 'Suas saias rodadas transformam-se em verdadeiras lonas de circo e carrosséis mágicos girando no coração da pista.',
      skirtDetails: 'Saia armada em gomos coloridos listrados com bandeirinhas bordadas, estrelas brilhantes e babados de tule',
      headDetails: 'Cabeça em formato de topo de carrossel com mini-balões e estrelas douradas'
    },
    bateriaConcept: {
      titlePrefix: 'Fanfarra Encantada e Ritmo de',
      costumeBody: 'Casaco de mestre de picadeiro leve com botões dourados, calça listrada e faixa colorida',
      headgear: 'Cartola circense compacta com estrela brilhante',
      percussionFlavor: 'bossas alegres com citações de marchinhas e fanfarras circenses antes da explosão do samba'
    },
    passistasConcept: {
      titlePrefix: 'Confetes Vivos e Molejo de',
      silhouette: 'Fantasias coloridas e reluzentes com plumas arco-íris, franjas alegres e brilho de festa'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Guardiões da Fantasia e Memória de',
      tailoring: 'Ternos claros festivos com lenço colorido no bolso e chapéu com fita de cetim'
    },
    sambaImagery: {
      sacredCall: 'Respeitável público, chegou a hora de sonhar',
      rhythmWord: 'fanfarra e tambor',
      emblemWord: 'alegria sem fim',
      journeyVerb: 'gira o carrossel da imaginação',
      climaxImage: 'explode em arco-íris de confete e emoção',
      celebrationCry: 'Vem brincar no meu samba, a magia tomou a avenida'
    }
  },

  ciencia_futuro: {
    label: 'Ciência, Engenho & Visão do Futuro',
    defaultFigures: ['Os Inventores do Amanhã', 'Astrônomos do Cosmos', 'Guardiões do Conhecimento', 'Viajantes da Luz', 'A Mente Criadora'],
    defaultIconography: ['Órbitas e Engrenagens de Luz', 'Circuitos Dourados', 'Telescópios e Galáxias', 'Hélice da Vida', 'Farol da Ciência'],
    defaultPlaces: ['Observatório do Infinito', 'Laboratório das Ideias', 'Cidade do Amanhã', 'Estação das Estrelas', 'Horizonte Luminoso'],
    defaultMotifs: ['A Faísca da Descoberta', 'O Código da Vida', 'Ciência com Humanidade', 'O Futuro que Construímos'],
    paletteHex: ['#06B6D4', '#3B82F6', '#6366F1', '#F59E0B', '#F8FAFC'],
    paletteDescription: 'ciano elétrico, azul-cosmos, prata cromado, ouro-circuito e branco-luz',
    materialsPool: [
      ['acetato cromado', 'vinil iridescente', 'LED flexível integrado', 'neoprene estruturado'],
      ['espelho acrílico geométrico', 'lamê prata líquida', 'tule metálico', 'fibra ótica']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `A Faísca do Saber e a Gênese de ${c.poeticSubjectShort}`, () => 'Do Olhar às Estrelas: A Curiosidade que Move o Mundo'],
        mood: 'Deslumbramento cósmico e precisão estética',
        thesisBuilder: (c, fig, place, sym) => `Inicia o cortejo celebrando o instante em que a imaginação humana vira ciência em ${place}. Sob o olhar de ${fig}, ${sym.toLowerCase()} ilumina a jornada de ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'Engrenagens, Código e a Arquitetura da Vida', (c) => `As Descobertas que Moldam ${c.poeticSubjectShort}`],
        mood: 'Sofisticação cinética e brilho metálico',
        thesisBuilder: (c, fig, place, sym) => `Traduz fórmulas, invenções e conexões humanas em esculturas cinéticas e fantasias geométricas que dão forma visível ao pensamento.`
      },
      {
        titleTemplates: [() => 'Entre a Máquina e o Coração: O Dilema do Futuro', () => 'Tecnologia com Alma: O Pulso Humano Não se Apaga'],
        mood: 'Tensão futurista resolvida pela emoção humana',
        thesisBuilder: (c, fig, place, sym) => `Questiona o futuro frio e afirma que nenhum algoritmo substitui o calor da comunidade, o abraço e a batida do tambor na história de ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'Horizonte Sustentável: Ciência a Serviço da Vida', () => 'Energia Limpa e Sabedoria Compartilhada'],
        mood: 'Esperança luminosa e harmonia tecnológica',
        thesisBuilder: (c, fig, place, sym) => `Une inovação, natureza e inclusão social, desenhando um amanhã onde ${sym.toLowerCase()} serve à saúde, à arte e à paz.`
      },
      {
        titleTemplates: [(c) => `O Amanhã Já Chegou: ${c.poeticSubjectShort} em Luz Infinita`, () => 'Apoteose do Futuro no Coração do Samba'],
        mood: 'Espetáculo futurista arrebatador',
        thesisBuilder: (c, fig, place, sym) => `Consagra o encontro entre tradição e vanguarda, projetando o pavilhão de ${c.schoolName} para o futuro sob um mar de luzes.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Pioneiros de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Representa o espírito investigativo de ${fig}, traduzindo ${sym.toLowerCase()} em linhas futuristas para ${c.coreSubject}.`,
        headpiece: 'Viseira-coroa em acetato cromado com órbitas metálicas giratórias',
        body: 'Macacão geométrico em neoprene prata e azul-cosmos com circuitos dourados em relevo',
        backpack: 'Estrutura atômica leve com anéis cruzados e micro-espelhos',
        handProp: 'Prisma luminoso ou esfera holográfica cenográfica',
        fabrics: 'Neoprene metálico, acetato cromado, vinil furta-cor e lamê prata'
      },
      {
        nameBuilder: () => 'Código da Luz e Sinapses do Saber',
        meaningBuilder: (c, _f, _s, place) => `Dá forma visual ao fluxo de ideias e energia nascido em ${place} dentro de ${c.coreSubject}.`,
        headpiece: 'Antenas luminosas estilizadas formando coroa radial de fibra ótica',
        body: 'Túnica assimétrica em azul-elétrico e branco com traços luminosos que imitam redes de energia',
        backpack: 'Asas geométricas vazadas em acrílico espelhado ciano',
        handProp: 'Bastão de luz cenográfico em LED difuso',
        fabrics: 'Tecido tecnológico metalizado, acrílico espelhado, LED flexível e organza cristal'
      },
      {
        nameBuilder: () => 'Coração Humano no Centro do Amanhã',
        meaningBuilder: (c, _f, sym) => `Afirma que a emoção e a solidariedade guiam o progresso de ${sym.toLowerCase()} em ${c.coreSubject}.`,
        headpiece: 'Coroa solar estilizada mesclando linhas tecnológicas e pétalas douradas',
        body: 'Vestimenta branco-luz com coração luminoso central em rubi e ouro',
        backpack: 'Resplendor de raios prismáticos em degradê do ciano ao dourado quente',
        handProp: 'Globo terrestre iluminado em estrutura leve',
        fabrics: 'Cetim branco ótico, lamê ouro, acetato prismático e tule brilhante'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura futurista articulada de ${fig} (8m) em acabamento cromado e ouro, cercada por anéis orbitais giratórios e ${sym.toLowerCase()} iluminado por laser cênico`,
        laterals: (_c, sym, place) => `Engrenagens cinéticas gigantes, hélices de DNA luminosas e estruturas espelhadas recriando ${place} e ${sym.toLowerCase()}`,
        architecture: 'Alegoria de linhas aerodinâmicas com 2 módulos acoplados, piso de LED interativo e arcos metálicos vazados',
        propsAndFinish: 'Cromagem cenográfica, acrílicos espelhados cortados a laser, fibra ótica e pintura automotiva furta-cor',
        lighting: 'Coreografia de LEDs endereçáveis em ciano, índigo e branco-luz, feixes sincronizados ao ritmo da bateria',
        highlightsCast: (fig, sym) => `Destaque Central: A Visão de ${fig}; Destaques Laterais: Guardiões de ${sym}; 28 Composições: Viajantes do Amanhã`
      }
    ],
    comissaoCharacters: ['Viajantes do Tempo', 'A Mente Criadora', 'Sentinelas de Luz', 'O Coração do Futuro'],
    comissaoProp: 'Tripé cinético em formato de Nave-Observatório com painéis de LED que se transformam em constelação',
    comissaoChoreoTone: 'dança contemporânea de precisão geométrica que evolui do movimento mecânico para a explosão humana do samba',
    baianasConcept: {
      titlePrefix: 'Galáxias Giratórias e Energia de',
      symbolism: 'Unem a tradição mais antiga do Carnaval ao futuro, girando suas saias como órbitas estelares e hélices da vida.',
      skirtDetails: 'Saia armada em branco ótico e azul-cosmos com circuitos dourados, espelhos acrílicos e contorno luminoso',
      headDetails: 'Coroa orbital em metal leve com cristais e brilho prateado'
    },
    bateriaConcept: {
      titlePrefix: 'Pulso Cósmico e Engrenagens de',
      costumeBody: 'Macacão leve futurista em prata, índigo e ouro com grafismos luminosos e ótimo conforto térmico',
      headgear: 'Capacete-viseira vazado ultraleve com luz ciano',
      percussionFlavor: 'precisão rítmica cirúrgica com convenções sincopadas e efeito de aceleração eletrônica nos tamborins'
    },
    passistasConcept: {
      titlePrefix: 'Feixes de Luz e Velocidade de',
      silhouette: 'Fantasias espelhadas leves em prata e ciano com recortes futuristas e brilho intenso sob os refletores'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Guardiões da Sabedoria Eterna de',
      tailoring: 'Ternos brancos de corte impecável com detalhes prateados, simbolizando a ponte entre a raiz e o futuro'
    },
    sambaImagery: {
      sacredCall: 'Acende o farol do saber, o futuro já começou',
      rhythmWord: 'pulso do tambor',
      emblemWord: 'luz do amanhã',
      journeyVerb: 'desbrava as galáxias do sonho',
      climaxImage: 'une a ciência ao coração da comunidade',
      celebrationCry: 'O amanhã é nosso, brilha a luz do meu pavilhão'
    }
  },

  cultural: {
    label: 'Tradição Cultural & Identidade Brasileira',
    defaultFigures: ['Mestres da Cultura Popular', 'Guardiões da Memória', 'Artistas do Chão', 'Foliões da Tradição', 'Herdeiros do Saber'],
    defaultIconography: ['Estandartes Bordados', 'Fitas de Festa Popular', 'Tambores e Cordas', 'A Coroa da Memória', 'Mosaico de Raízes'],
    defaultPlaces: ['Praça das Tradições', 'Terreiro da Memória', 'Coração do Brasil', 'Ateliê do Povo', 'Altar do Carnaval'],
    defaultMotifs: ['O Encontro das Raízes', 'A Riqueza dos Saberes', 'A Festa que Une o Povo', 'O Orgulho da Nossa Cultura'],
    paletteHex: ['#F59E0B', '#2563EB', '#10B981', '#EC4899', '#F8FAFC'],
    paletteDescription: 'ouro festivo, azul-tradição, verde-esperança, carmim popular e branco-harmonia',
    materialsPool: [
      ['brocado colorido', 'rendas artesanais', 'acetato espelhado', 'fitas de cetim'],
      ['veludo leve', 'algodão estampado autoral', 'paetê brilhante', 'plumas sintéticas'],
      ['organza estruturada', 'lamê dourado', 'espuma esculpida', 'pedraria multicor']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `As Raízes Vivas e o Despertar de ${c.poeticSubjectShort}`, () => 'Onde Nasce a Tradição: O Portal da Memória'],
        mood: 'Solenidade festiva e encantamento popular',
        thesisBuilder: (c, fig, place, sym) => `Abre o cortejo apresentando o solo fértil onde floresceu ${c.coreSubject}. Em ${place}, a presença simbólica de ${fig} e ${sym.toLowerCase()} anuncia a grandeza cultural do desfile.`
      },
      {
        titleTemplates: [() => 'Saberes, Ofícios e Cores do Nosso Povo', (c) => `O Mosaico Cultural de ${c.poeticSubjectShort}`],
        mood: 'Riqueza de detalhes, ritmo e diversidade estética',
        thesisBuilder: (c, fig, place, sym) => `Desdobra a multiplicidade de expressões, artes e histórias que compõem ${c.coreSubject}, celebrando as mãos e vozes que mantêm viva essa herança.`
      },
      {
        titleTemplates: [() => 'O Encontro das Festas e a Força da Comunidade', () => 'Na Roda da Vida: Canto, Dança e Identidade'],
        mood: 'Vibração contagiante e comunhão popular',
        thesisBuilder: (c, fig, place, sym) => `Mergulha na celebração coletiva que dá sentido ao tema: ${fig} conduz a festa em ${place} sob o brilho de ${sym.toLowerCase()} e o pulsar da bateria.`
      },
      {
        titleTemplates: [() => 'A Travessia dos Tempos e a Beleza que Resiste', () => 'Do Passado ao Presente: Uma Herança Viva'],
        mood: 'Orgulho identitário e refinamento plástico',
        thesisBuilder: (c, fig, place, sym) => `Evidencia a vitalidade contemporânea de ${c.coreSubject}, mostrando como a tradição se reinventa a cada geração sem perder suas raízes.`
      },
      {
        titleTemplates: [(c) => `Apoteose Cultural: ${c.poeticSubjectShort} no Coração da Sapucaí`, () => 'O Triunfo da Nossa Arte na Passarela'],
        mood: 'Catarse coletiva e brilho monumental',
        thesisBuilder: (c, fig, place, sym) => `Consagra a identidade brasileira em festa inesquecível, unindo o pavilhão de ${c.schoolName} ao aplauso caloroso das arquibancadas.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Embaixadores de ${fig}`,
        meaningBuilder: (c, fig, sym) => `Personifica o espírito criativo de ${fig}, conduzindo ${sym.toLowerCase()} como cartão de visitas visual de ${c.coreSubject}.`,
        headpiece: 'Coroa festiva em acetato recortado com fitas coloridas e pequeno penacho central',
        body: 'Túnica trabalhada em brocado e estamparia exclusiva com golas bordadas e faixa de cintura',
        backpack: 'Resplendor de estandartes estilizados e arabescos em estrutura leve',
        handProp: 'Estandarte de mão bordado com emblema alusivo ao setor',
        fabrics: 'Brocado festivo, algodão estampado, cetim brilhante e passamanaria dourada'
      },
      {
        nameBuilder: (_c, _f, sym) => `Guardiões de ${sym}`,
        meaningBuilder: (c, _f, sym, place) => `Celebra o valor afetivo e simbólico de ${sym.toLowerCase()} nas manifestações populares de ${place} retratadas em ${c.coreSubject}.`,
        headpiece: 'Chapéu escultural ornamentado com flores artesanais, espelhos acrílicos e cordões dourados',
        body: 'Conjunto alegre de camadas leves em organza e cetim com aplicações de renda',
        backpack: 'Leque radial de cores vibrantes evocando as bandeiras das festas brasileiras',
        handProp: 'Instrumento popular cenográfico ou ramo festivo com fitas',
        fabrics: 'Organza estruturada, renda guipir, lamê dourado e fitas de seda'
      },
      {
        nameBuilder: () => 'Mosaico de Cores e Ofícios Populares',
        meaningBuilder: (c, fig) => `Traduz em linguagem plástica a riqueza artesanal que sustenta ${fig} e a beleza popular de ${c.coreSubject}.`,
        headpiece: 'Arranjo geométrico em mosaico brilhante com plumas sintéticas',
        body: 'Colete estruturado com patchwork de tecidos nobres sobre túnica fluida e punhos bordados',
        backpack: 'Arco colorido em vime leve revestido de paetê e espelhos',
        handProp: 'Insígnia artesanal modelada em espuma e resina brilhante',
        fabrics: 'Patchwork de brocados, paetê colorido, vime leve e cetim'
      },
      {
        nameBuilder: () => 'Foliões da Memória e da Alegria',
        meaningBuilder: (c) => `Prepara o clímax festivo da escola, celebrando a união da comunidade de ${c.schoolName} em torno de ${c.coreSubject}.`,
        headpiece: 'Diadema cintilante de festa com raios solares e pedraria furta-cor',
        body: 'Vestimenta leve e radiante nas cores da agremiação com franjas de movimento',
        backpack: 'Esplendor aberto em formato de sol popular com acetato espelhado',
        handProp: 'Flâmula festiva ou adereço de mão reluzente',
        fabrics: 'Cetim duchese, lamê ouro, franjas de seda e pedraria acrílica'
      }
    ],
    sculptureThemes: [
      {
        central: (c, fig, sym) => `Escultura monumental policromada de ${fig} (7,5m) em gesto de celebração, emoldurada por um grande arco festivo coroado por ${sym.toLowerCase()}`,
        laterals: (_c, sym, place) => `Conjunto de esculturas expressivas retratando músicos, dançarinos e elementos arquitetônicos de ${place} rodeados por ${sym.toLowerCase()}`,
        architecture: 'Alegoria em 2 módulos articulados com escadaria central festiva, balcões para destaques e acabamento barroco-popular',
        propsAndFinish: 'Pintura de arte vibrante, fitas e bandeiras resinadas, espelhos facetados e flores cenográficas gigantes',
        lighting: 'Iluminação cênica calorosa em ouro e cores festivas, contornos luminosos em LED e efeitos cintilantes no topo',
        highlightsCast: (fig, sym) => `Destaque Central: A Essência de ${fig}; Semi-destaques: Arautos de ${sym}; 28 Composições: Cortejo da Cultura Viva`
      }
    ],
    comissaoCharacters: ['Mestres da Tradição', 'Arautos da Festa', 'Guardiões da Memória', 'O Espírito do Carnaval'],
    comissaoProp: 'Tripé cenográfico em forma de Grande Estandarte-Portal que se abre revelando o universo do enredo',
    comissaoChoreoTone: 'teatro popular brasileiro vibrante combinando danças tradicionais, samba no pé e quadros expressivos',
    baianasConcept: {
      titlePrefix: 'Matriarcas da Festa e Tradição de',
      symbolism: 'Representam a alma acolhedora e a memória afetiva que mantém acesa a chama da cultura brasileira na avenida.',
      skirtDetails: 'Saia armada monumental em brocado e rendas finas com barrados estampados e laços nas cores da escola',
      headDetails: 'Torço festivo de luxo com flores artesanais, espelhos e pedraria dourada'
    },
    bateriaConcept: {
      titlePrefix: 'Coração Rítmico e Foliões de',
      costumeBody: 'Fantasia ergonômica de gala popular com colete bordado, camisa leve e detalhes nas cores do pavilhão',
      headgear: 'Chapéu estilizado leve com emblema temático',
      percussionFlavor: 'balanço tradicional de escola de samba enriquecido por bossas criativas que exaltam o refrão principal'
    },
    passistasConcept: {
      titlePrefix: 'Ginga Brasileira e Brilho de',
      silhouette: 'Fantasias leves, vibrantes e reluzentes com franjas, pedrarias e penas sintéticas em harmonia com o setor'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Baluartes Eternos e Honra de',
      tailoring: 'Ternos clássicos de linho e vestidos de gala nas cores da escola com chapéu panamá bordado'
    },
    sambaImagery: {
      sacredCall: 'Abre a roda da memória, o Brasil inteiro vai cantar',
      rhythmWord: 'batuque do tambor',
      emblemWord: 'arte e tradição',
      journeyVerb: 'desfila a beleza da nossa história',
      climaxImage: 'faz o pavilhão brilhar em festa de paixão',
      celebrationCry: 'É cultura, é raiz, é o povo feliz na avenida'
    }
  },
  religioso: {
    label: 'Sacro, Fé e Devoção Popular',
    defaultFigures: ['Romeiros da Esperança', 'Arautos da Graça', 'Anjos Barrocos', 'Guardiões do Santuário', 'Peregrinos da Luz'],
    defaultIconography: ['Vitrais Catedrais', 'Sinos de Bronze', 'Mantos Bordados a Ouro', 'Círios e Velas Votivas', 'Rosários e Fitas de Promessa', 'Altares de Talha Dourada'],
    defaultPlaces: ['Santuário da Fé', 'Adro da Catedral', 'Caminho das Romarias', 'Altar Barroco', 'Ladeira das Procissões'],
    defaultMotifs: ['O Chamado dos Sinos', 'A Procissão da Esperança', 'O Milagre e a Promessa', 'A Consagração da Luz'],
    paletteHex: ['#F59E0B', '#F8FAFC', '#1D4ED8', '#7C3AED', '#B91C1C'],
    paletteDescription: 'ouro de talha barroca, branco litúrgico, azul manto celestial, púrpura solene e vermelho votivo',
    materialsPool: [
      ['veludo brocado', 'filigrana dourada', 'renda guipir', 'acetato efeito vitral'],
      ['linho branco bordado', 'fitas de cetim votivas', 'espelho ouro velho', 'cristais transparentes'],
      ['organza plissada', 'folha de ouro sintética', 'pedraria âmbar', 'tule iluminado'],
      ['damasco adamascado', 'plumas brancas ecológicas', 'passamanaria sacra', 'ferragem leve dourada']
    ],
    sectorArcs: [
      {
        titleTemplates: [(c) => `O Badalar dos Sinos: A Invocação de ${c.poeticSubjectShort}`, () => 'Nas Asas da Prece: O Portal do Sagrado'],
        mood: 'Solenidade luminosa e silêncio reverente',
        thesisBuilder: (c, fig, place, sym) =>
          `Inaugura o cortejo no ${place}, evocando ${fig} e ${sym.toLowerCase()} para abrir os caminhos espirituais de ${c.coreSubject}.`
      },
      {
        titleTemplates: [(c) => `Caminhos de Fé e Promessa em ${c.poeticSubjectShort}`, () => 'A Romaria do Povo e o Altar Vivo'],
        mood: 'Devoção popular vibrante e calor humano',
        thesisBuilder: (c, fig, place, sym) =>
          `Retrata a caminhada dos devotos e ${fig} através de ${place}, onde ${sym.toLowerCase()} traduz a entrega e a esperança de ${c.coreSubject}.`
      },
      {
        titleTemplates: [() => 'Milagres, Sincretismo e Luz nos Vitrais', (c) => `O Resplendor Sacro de ${c.poeticSubjectShort}`],
        mood: 'Dramaturgia barroca de luz, sombra e transcendência',
        thesisBuilder: (c, fig, place, sym) =>
          `Aprofunda a dimensão mística de ${c.coreSubject}, cruzando a presença de ${fig} com o brilho de ${sym.toLowerCase()} em ${place}.`
      },
      {
        titleTemplates: [() => 'O Cortejo das Bênçãos e das Fitas', (c) => `A Festa dos Devotos em ${c.poeticSubjectShort}`],
        mood: 'Júbilo comunitário e celebração sincrética',
        thesisBuilder: (c, fig, _place, sym) =>
          `Transforma a oração em festa de rua, unindo ${fig} e ${sym.toLowerCase()} num abraço ecumênico e popular.`
      },
      {
        titleTemplates: [(c) => `Amém, Axé e Glória: A Apoteose de ${c.poeticSubjectShort}`, () => 'Sob o Manto da Graça Eterna'],
        mood: 'Apoteose radiante, emoção coletiva e comunhão',
        thesisBuilder: (c, fig, _place, sym) =>
          `Coroa o desfile de ${c.schoolName} num grande altar de fraternidade, consagrando ${fig} e ${sym.toLowerCase()} na luz eterna da avenida.`
      }
    ],
    alaArchetypes: [
      {
        nameBuilder: (_c, fig) => `Peregrinos e ${fig}`,
        meaningBuilder: (c, fig, sym) => `Representa os devotos que caminham em fé celebrando ${fig} e o sentido de ${sym.toLowerCase()} em ${c.coreSubject}.`,
        headpiece: 'Resplendor solar leve em filigrana dourada com auréola vazada',
        body: 'Túnica longa drapeada com escapulário bordado e capa fluida nas cores do setor',
        backpack: 'Costeiro em formato de vitral gótico translúcido em acetato colorido',
        handProp: 'Círio cenográfico iluminado ou estandarte votivo bordado',
        fabrics: 'Linho trabalhado, brocado dourado, acetato vitral e renda guipir'
      },
      {
        nameBuilder: (_c, _fig, sym) => `Guardadores de ${sym}`,
        meaningBuilder: (c, _fig, sym, place) => `Traduz em figurino barroco o simbolismo de ${sym.toLowerCase()} nos adros e procissões de ${place}, coração de ${c.coreSubject}.`,
        headpiece: 'Mitra ou diadema barroco estilizado com pedraria âmbar e pérolas',
        body: 'Casaca ornamental com mangas bufantes e manto bordado em passamanaria',
        backpack: 'Arco de talha barroca com anjos estilizados e fitas de promessa',
        handProp: 'Turíbulo cenográfico dourado ou ramalhete de lírios artesanais',
        fabrics: 'Veludo adamascado, cetim marfim, passamanaria ouro e pérolas acrílicas'
      },
      {
        nameBuilder: (c) => `Fitas, Promessas e Graças de ${c.poeticSubjectShort}`,
        meaningBuilder: (c) => `Celebra a religiosidade popular brasileira que colore ladeiras e transforma a fé de ${c.coreSubject} em alegria coletiva.`,
        headpiece: 'Coroa festiva de flores brancas, fitas coloridas e pequenos espelhos',
        body: 'Traje leve e festivo com saia ou colete de fitas em movimento contínuo',
        backpack: 'Resplendor aberto de fitas votivas e estrelas douradas',
        handProp: 'Terço cenográfico gigante ou bandeirinha de procissão',
        fabrics: 'Cetim colorido, organza leve, lamê ouro e fitas de gorgurão'
      }
    ],
    sculptureThemes: [
      {
        central: (_c, fig, sym) => `Escultura monumental barroca de ${fig} (8m) com manto esvoaçante dourado sob um pórtico de catedral coroado por ${sym.toLowerCase()}`,
        laterals: (_c, sym, place) => `Anjos músicos, querubins esculpidos e nichos de altar evocando ${place} iluminados por ${sym.toLowerCase()}`,
        architecture: 'Alegoria em 2 módulos inspirada em nave de catedral barroca, com arcos ogivais, escadaria litúrgica e balcões em talha dourada',
        propsAndFinish: 'Folheamento dourado envelhecido, painéis de vitral translúcido em acrílico, incensários cenográficos e flores brancas gigantes',
        lighting: 'Iluminação cênica quente em âmbar e branco lunar atravessando os vitrais, com feixes verticais simulando raios celestiais',
        highlightsCast: (fig, sym) => `Destaque Central: A Luz de ${fig}; Semi-destaques: Querubins de ${sym}; 30 Composições: Cortejo dos Romeiros`
      }
    ],
    comissaoCharacters: ['Anjos Anunciadores', 'Peregrinos da Fé', 'Guardiões do Vitral', 'A Chama da Esperança'],
    comissaoProp: 'Tripé cenográfico em forma de Altar-Vitral articulado que se abre revelando raios dourados e nuvens cênicas',
    comissaoChoreoTone: 'dança contemporânea solene e comovente alternando gestos de prece, elevação e cortejo luminoso',
    baianasConcept: {
      titlePrefix: 'Senhoras da Fé e das Águas de',
      symbolism: 'Evocam o rito da lavagem das escadarias e o encontro ecumênico entre a devoção popular e a bênção das matriarcas do samba.',
      skirtDetails: 'Saia armada monumental em branco litúrgico e renda richelieu com barrado em ouro barroco e fitas votivas',
      headDetails: 'Torço solene de luxo adornado com lírios brancos, pérolas e resplendor dourado'
    },
    bateriaConcept: {
      titlePrefix: 'Tambores da Graça e Sinos de',
      costumeBody: 'Túnica cerimonial leve com escapulário bordado em ouro e cores do pavilhão, desenhada para mobilidade plena',
      headgear: 'Diadema leve ou chapéu estilizado de cortejo festivo com emblema sacro',
      percussionFlavor: 'cadência solene que alterna toques de procissão, repiques em forma de sino e explosões arrebatadoras no refrão'
    },
    passistasConcept: {
      titlePrefix: 'Chamas Vivas e Júbilo de',
      silhouette: 'Fantasias leves em branco, dourado e cores votivas com franjas brilhantes que celebram a alegria da fé na pista'
    },
    velhaGuardaConcept: {
      titlePrefix: 'Baluartes da Bênção e Memória de',
      tailoring: 'Ternos impecáveis em marfim e azul-celeste e vestidos de gala com broches dourados e lenços de seda'
    },
    sambaImagery: {
      sacredCall: 'Bate o sino na ladeira, acende a vela da emoção',
      rhythmWord: 'canto em oração',
      emblemWord: 'fé e devoção',
      journeyVerb: 'caminha em romaria na luz do altar',
      climaxImage: 'faz o milagre florescer na avenida em comunhão',
      celebrationCry: 'É fé, é luz, é bênção que abraça o meu pavilhão'
    }
  }
};

export class EnredoArtisticInterpreter {
  /**
   * Analisa enredo + dossiê de pesquisa + identidade da escola e produz um contexto semântico limpo
   * (sem frases brutas ou truncadas da sinopse).
   */
  public static buildContext(school: School, enredo: Enredo, researchDossier?: any): EnredoArtisticContext {
    const dossier = researchDossier || enredo.researchDossier;
    const universe = detectThematicUniverse(enredo, dossier);
    const profile = UNIVERSE_PROFILES[universe];
    const schoolName = cleanSchoolName(school);
    const { coreSubject, poeticSubjectShort } = extractCoreSubject(enredo, dossier);

    const primaryColorName = hexToCarnivalColorName(school.colors?.primary);
    const secondaryColorName = hexToCarnivalColorName(school.colors?.secondary);

    // Combina entidades da pesquisa aprovada + nomes próprios extraídos da sinopse + arquétipos do universo
    const dossierFigures: string[] = Array.isArray(dossier?.centralFigures)
      ? dossier.centralFigures.map((f: string) => cleanPhrase(f)).filter((f: string) => f.length >= 3 && f.length <= 44)
      : [];
    const dossierIcons: string[] = Array.isArray(dossier?.iconography)
      ? dossier.iconography.map((i: string) => cleanPhrase(i)).filter((i: string) => i.length >= 3 && i.length <= 48)
      : [];

    // Fragmentos do próprio título ("Voo das Garças de Quioto", "Pátria de
    // Chuteiras") e o nome da escola não são figuras/lugares do enredo.
    const normalizedTitle = normalizeForMatch(enredo.title);
    const extractedFromSynopsis = extractNamedEntities(`${enredo.title}. ${enredo.synopsis || ''}`).filter(
      (entity) => {
        const normalized = normalizeForMatch(entity);
        if (normalized === normalizeForMatch(schoolName)) return false;
        if (entity.split(/\s+/).length >= 2 && normalizedTitle.includes(normalized)) return false;
        return true;
      }
    );

    // Arquétipos curados do universo lideram; entidades extraídas da sinopse
    // enriquecem depois (antes elas sequestravam a comissão: "O Chamado de
    // Brasil", "O Chamado de Barreto").
    const figures = Array.from(
      new Set(
        [
          ...dossierFigures,
          ...profile.defaultFigures,
          ...extractedFromSynopsis.slice(0, 4)
        ].map(stripLeadingArticle)
      )
    );

    const iconography = Array.from(
      new Set([...dossierIcons, ...profile.defaultIconography].map(stripLeadingArticle))
    );

    const places = Array.from(
      new Set(
        [...profile.defaultPlaces, ...extractedFromSynopsis.slice(4, 7)].map(stripLeadingArticle)
      )
    );

    const motifs = profile.defaultMotifs;
    const paletteHex = Array.from(
      new Set([
        school.colors?.primary || profile.paletteHex[0],
        school.colors?.secondary || profile.paletteHex[1],
        ...(Array.isArray(dossier?.recommendedPalette?.colors) ? dossier.recommendedPalette.colors.slice(0, 2) : []),
        ...profile.paletteHex
      ])
    ).slice(0, 5);

    const paletteDescription = `${primaryColorName}, ${secondaryColorName} e ${profile.paletteDescription}`;

    const labOptions = enredo.labDirection ? getLabDirectionOptions(enredo.labDirection) : null;

    return {
      universe,
      schoolName,
      schoolNeighborhood: school.neighborhood || 'seu terreiro',
      schoolSymbol: school.symbol || 'pavilhão sagrado',
      schoolPrimaryColorName: primaryColorName,
      schoolSecondaryColorName: secondaryColorName,
      enredoTitle: cleanPhrase(enredo.title),
      coreSubject,
      poeticSubjectShort,
      figures,
      iconography,
      places,
      motifs,
      paletteHex,
      paletteDescription,
      hasResearch: Boolean(dossier && dossier.sourceType !== 'acervo_local'),
      seed: hashString(`${school.id}_${enredo.id}_${enredo.title}`),
      labPlasticDirective: labOptions?.plastic.scriptDirective,
      labNarrativeDirective: labOptions?.narrative.scriptDirective,
      labStructuralDirective: labOptions?.structural.scriptDirective
    };
  }

  public static getUniverseProfile(universe: ThematicUniverse): UniverseProfile {
    return UNIVERSE_PROFILES[universe];
  }

  /**
   * Constrói setores narrativos com títulos poéticos originais e teses curatoriais (sem recortar texto cru).
   */
  public static buildSectorBlueprints(ctx: EnredoArtisticContext, numSectors: number): SectorBlueprint[] {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const arcs = profile.sectorArcs;
    const selectedIndices =
      numSectors <= 4 ? [0, 1, 2, 4] : [0, 1, 2, 3, 4];

    return selectedIndices.slice(0, numSectors).map((arcIdx, idx) => {
      const arc = arcs[arcIdx] || arcs[idx % arcs.length];
      const figure = pick(ctx.figures, idx + (ctx.seed % 3));
      const place = pick(ctx.places, idx);
      const symbol = pick(ctx.iconography, idx);
      const titleFn = pick(arc.titleTemplates, ctx.seed + idx);
      const poeticTitle = titleCasePt(titleFn(ctx));
      const thesis = arc.thesisBuilder(ctx, figure, place, symbol);

      const labSuffix = ctx.labPlasticDirective
        ? ` Direção criativa do barracão: ${ctx.labPlasticDirective}${ctx.labNarrativeDirective ? `, sob ${ctx.labNarrativeDirective}` : ''}.`
        : '';

      return {
        sectorNumber: idx + 1,
        poeticTitle,
        fullTitle: `${idx + 1}º Setor — “${poeticTitle}”`,
        narrativeStage: idx === 0 ? 'abertura' : idx === numSectors - 1 ? 'encerramento' : 'desenvolvimento',
        curatorialThesis: thesis,
        conceptualSummary: `${thesis} Estética guiada por ${arc.mood.toLowerCase()}, em harmonia de ${ctx.paletteDescription}.${labSuffix}`,
        dominantMood: arc.mood,
        paletteNames: ctx.paletteDescription,
        paletteHex: ctx.paletteHex.slice(0, 4),
        keySymbol: symbol,
        featuredFigure: figure,
        featuredSetting: place
      };
    });
  }

  /**
   * Comissão de Frente artística com personagens, atos teatrais, elemento cênico e detalhes de figurino.
   */
  public static buildComissaoDeFrente(ctx: EnredoArtisticContext, s1: SectorBlueprint, count: number) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const fig = s1.featuredFigure;
    const sym = s1.keySymbol;
    const presentationTitle = `O Despertar de ${ctx.poeticSubjectShort}: O Chamado de ${fig}`;

    return {
      name: `Comissão de Frente: “${presentationTitle}”`,
      personagemOuConceito: `${fig} e o portal inaugural de ${ctx.coreSubject}`,
      defesaEnredo: `Abrindo o cortejo de ${ctx.schoolName}, os ${count} bailarinos teatralizam o prólogo de "${s1.poeticTitle}". Em cena, ${fig} rompe o véu do tempo e evoca ${sym.toLowerCase()} diante das cabines, apresentando a tese estética e dramática de ${ctx.coreSubject} através de ${profile.comissaoChoreoTone}.`,
      costumeDetails: `Cabeça: adereço cênico articulado com máscara/coroa leve. Corpo: manto transformável em dupla face (${ctx.schoolPrimaryColorName} revelando ${ctx.schoolSecondaryColorName} e dourado) sobre malha escultural bordada. Adereços: ${sym.toLowerCase()} cenográfico integrado à coreografia. Materiais: ${pick(profile.materialsPool, 0).join(', ')}.`,
      characters: [fig, ...profile.comissaoCharacters.slice(0, 3)],
      choreographyIdea: `Coreografia em 4 atos combinando ${profile.comissaoChoreoTone}, utilizando ${profile.comissaoProp.toLowerCase()} para revelar a metamorfose de figurino perante cada módulo de jurados.`,
      elementoCenografico: profile.comissaoProp,
      suggestedMaterials: pick(profile.materialsPool, 0),
      symbols: [sym, `Portal de ${ctx.poeticSubjectShort}`],
      detalhesPlasticos: {
        paletaCores: ctx.paletteHex.slice(0, 4),
        elementosVisuais: `Cenografia móvel teatral com troca instantânea de mantos e iluminação cênica integrada ao ${profile.comissaoProp.toLowerCase()}.`,
        aderecos: `${profile.comissaoProp}; insígnias leves inspiradas em ${sym.toLowerCase()}.`,
        estruturaFantasia: `Figurino de transformação em 2 estágios: manto solene de entrada que se desprende em cena revelando traje luminoso em ${ctx.schoolPrimaryColorName} e ${ctx.schoolSecondaryColorName}.`,
        iluminacaoEEfeitos: 'LEDs pontuais ocultos no tripé cenográfico, névoa baixa cênica e reflexos espelhados sincronizados ao clímax da coreografia.',
        significadoSimbolico: `Simboliza a passagem do cotidiano para o território poético de ${ctx.coreSubject}, pedindo licença aos ancestrais e abrindo os caminhos da escola.`
      } as ArtisticPlasticDetails,
      atos: [
        {
          ato: `Ato 1 — A Invocação em ${s1.featuredSetting}`,
          descricao: `Os intérpretes entram envoltos em mantos sombreados ao redor do tripé cenográfico, recriando o silêncio solene que precede a revelação de ${ctx.coreSubject}.`
        },
        {
          ato: `Ato 2 — A Revelação de ${fig}`,
          descricao: `Com a abertura do elemento cênico, surge ${fig} portando ${sym.toLowerCase()}; o grupo executa ${profile.comissaoChoreoTone} para apresentar o conflito e a beleza do enredo.`
        },
        {
          ato: 'Ato 3 — A Metamorfose Cênica',
          descricao: `Num giro sincronizado, os mantos revelam a explosão cromática em ${ctx.schoolPrimaryColorName} e ${ctx.schoolSecondaryColorName}, conectando o mito contado ao coração da comunidade.`
        },
        {
          ato: 'Ato 4 — Saudação às Cabines e Abertura do Cortejo',
          descricao: `Em formação triunfal, a comissão reverencia os jurados e abre alas com majestade para a entrada do 1º Casal de Mestre-Sala e Porta-Bandeira.`
        }
      ]
    };
  }

  /**
   * 1º ou 2º Casal de Mestre-Sala e Porta-Bandeira com indumentária nobre detalhada e defesa simbólica.
   */
  public static buildCasalMSPB(ctx: EnredoArtisticContext, sector: SectorBlueprint, rank: 1 | 2) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const isFirst = rank === 1;
    const title = isFirst
      ? `Soberanos do Manto de ${ctx.poeticSubjectShort}`
      : `Guardiões de ${sector.keySymbol}`;

    return {
      name: `${rank}º Casal de MS e PB: “${title}”`,
      fantasiaTitulo: title,
      personagemOuConceito: `${title} — defesa nobre do pavilhão no ${sector.sectorNumber}º Setor`,
      defesaEnredo: isFirst
        ? `Ostentando o pavilhão oficial de ${ctx.schoolName}, o 1º Casal personifica a majestade de ${ctx.coreSubject} dentro de "${sector.poeticTitle}". Cada giro da Porta-Bandeira e cada cortejo do Mestre-Sala transformam ${sector.keySymbol.toLowerCase()} em gesto de honra, fidelidade e reverência ao ${ctx.schoolSymbol}.`
        : `Atuando no coração narrativo de "${sector.poeticTitle}", o 2º Casal traduz em bailado clássico a força simbólica de ${sector.keySymbol.toLowerCase()}, sustentando a elegância e o vigor do pavilhão no miolo do desfile.`,
      costumeDetails: `Porta-Bandeira: saia rodada monumental estruturada em crinolina e brocado ${ctx.schoolPrimaryColorName}, corpete cravejado em cristais, esplendor dorsal em faisões ecológicos e cabeça coroada com ${sector.keySymbol.toLowerCase()}. Mestre-Sala: casaca nobre em veludo e filigrana ${ctx.schoolSecondaryColorName}, jabô de renda, chapéu emplumado e punhos bordados. Guardiões: túnicas cerimoniais em harmonia.`,
      suggestedMaterials: pick(profile.materialsPool, rank),
      symbols: [ctx.schoolSymbol, sector.keySymbol],
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], ctx.paletteHex[1], '#F59E0B', '#FFFFFF'],
        elementosVisuais: `Indumentária de alta costura carnavalesca com bordados em filigrana, pedrarias furta-cor e plumas sustentáveis nas cores ${ctx.schoolPrimaryColorName} e ${ctx.schoolSecondaryColorName}.`,
        estruturaFantasia: `Saia de grande roda balanceada para giros leves; costeiro anatômico em vime leve e faisões; casaca estruturada com bordado espelhado que dialoga com ${sector.keySymbol.toLowerCase()}.`,
        destaquesComposicoes: isFirst
          ? `Guardiões do 1º Casal (12 integrantes): Sentinelas de ${ctx.poeticSubjectShort} em túnicas cerimoniais.`
          : `Guardiões do 2º Casal (8 integrantes): Escudeiros de ${sector.keySymbol}.`,
        significadoSimbolico: `Representa o elo sagrado entre a história de ${ctx.coreSubject} e a identidade eterna de ${ctx.schoolName}, protegida no girar da bandeira.`
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Destaque de Chão / Rainha de Bateria / Musa do Setor.
   */
  public static buildDestaqueDeChao(
    ctx: EnredoArtisticContext,
    sector: SectorBlueprint,
    role: 'abertura' | 'rainha_bateria'
  ) {
    const isRainha = role === 'rainha_bateria';
    const title = isRainha
      ? `A Chama Soberana de ${sector.featuredFigure}`
      : `A Estrela-Guia de ${sector.keySymbol}`;

    return {
      name: isRainha ? `Rainha de Bateria: “${title}”` : `Destaque de Chão: “${title}”`,
      personagemOuConceito: `${title} — personificação poética no ${sector.sectorNumber}º Setor`,
      defesaEnredo: isRainha
        ? `À frente dos ritmistas de ${ctx.schoolName}, a Rainha personifica o magnetismo de ${sector.featuredFigure} em "${sector.poeticTitle}". Sua presença radiante estabelece o elo sensorial entre a pulsação da bateria e o enredo ${ctx.coreSubject}.`
        : `Abrindo os caminhos visuais entre o 1º Casal e as alas de comunidade, o Destaque de Chão encarna o brilho simbólico de ${sector.keySymbol.toLowerCase()}, antecipando a atmosfera de "${sector.poeticTitle}".`,
      costumeDetails: isRainha
        ? `Cabeça: coroa-esplendor escultural cravejada de cristais. Corpo: body/biquíni de alta joalheria carnavalesca em banho dourado e pedrarias ${ctx.schoolPrimaryColorName}. Costeiro: grande resplendor de plumas sintéticas degradê. Calçado: sandália gladiadora bordada.`
        : `Cabeça: diadema radial inspirado em ${sector.keySymbol.toLowerCase()}. Corpo: figurino cênico bordado em pedraria acrílica e tiras metálicas. Costeiro: estrutura leve de penas ecológicas permitindo ampla evolução.`,
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], '#F59E0B', ctx.paletteHex[1]],
        elementosVisuais: 'Alta joalheria cenográfica com costeiro anatômico de alto impacto sob os refletores.',
        estruturaFantasia: `Silhueta esguia de luxo com pedraria lapidada, plumas ecológicas em degradê e adereço de cabeça evocando ${sector.keySymbol.toLowerCase()}.`,
        significadoSimbolico: isRainha
          ? `Simboliza o coração vibrante que rege o encontro entre a bateria e a narrativa de ${ctx.coreSubject}.`
          : `Atua como arauto luminoso que introduz a leitura plástica do primeiro setor.`
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Gera cada Ala Temática com nome único, defesa artística aprofundada e anatomia completa da fantasia.
   */
  public static buildArtisticAla(
    ctx: EnredoArtisticContext,
    sector: SectorBlueprint,
    alaNumber: number,
    indexInSector: number
  ) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const archIdx = (alaNumber - 1 + (ctx.seed % profile.alaArchetypes.length)) % profile.alaArchetypes.length;
    const arch = profile.alaArchetypes[archIdx];

    const figure = pick(ctx.figures, alaNumber + indexInSector);
    const symbol = pick(ctx.iconography, alaNumber + sector.sectorNumber);
    const place = pick(ctx.places, alaNumber + sector.sectorNumber);
    const materials = pick(profile.materialsPool, alaNumber);

    // Evita nomes repetidos em escolas com muitas alas (25 no Especial) acrescentando variação poética refinada
    const baseName = titleCasePt(arch.nameBuilder(ctx, figure, symbol, place));
    const cycle = Math.floor((alaNumber - 1) / profile.alaArchetypes.length);
    const poeticQualifiers = [
      '',
      ` sob a Luz de ${place}`,
      ` no Altar de ${symbol}`,
      ` em Louvor a ${ctx.poeticSubjectShort}`,
      ` na Gira de ${ctx.schoolPrimaryColorName}`
    ];
    const finalAlaTitle = cycle === 0 ? baseName : titleCasePt(`${baseName}${pick(poeticQualifiers, cycle)}`);

    const meaning = arch.meaningBuilder(ctx, figure, symbol, place, sector.poeticTitle);
    const structureSummary = `Cabeça: ${arch.headpiece}. Corpo: ${arch.body}. Costeiro: ${arch.backpack}. Adereço de mão: ${arch.handProp}. Tecidos & Paleta: ${arch.fabrics}, em harmonia de ${ctx.schoolPrimaryColorName}, ${ctx.schoolSecondaryColorName} e dourado.`;

    return {
      name: `Ala ${String(alaNumber).padStart(2, '0')}: “${finalAlaTitle}”`,
      personagemOuConceito: `${finalAlaTitle} (${sector.poeticTitle})`,
      defesaEnredo: `${meaning} Integrada ao ${sector.sectorNumber}º Setor (“${sector.poeticTitle}”), a ala amplia visualmente a narrativa sem perder leveza na evolução da comunidade.`,
      costumeDetails: structureSummary,
      suggestedMaterials: materials,
      symbols: [symbol, figure],
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[alaNumber % ctx.paletteHex.length], ctx.paletteHex[(alaNumber + 1) % ctx.paletteHex.length], '#F59E0B'],
        elementosVisuais: `${arch.body}; destaque visual no ${arch.backpack.toLowerCase()}.`,
        aderecos: `${arch.handProp}.`,
        estruturaFantasia: structureSummary,
        significadoSimbolico: meaning
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Ala das Baianas profundamente integrada ao tema.
   */
  public static buildBaianas(ctx: EnredoArtisticContext, sector: SectorBlueprint, count: number) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const bc = profile.baianasConcept;
    const title = titleCasePt(`${bc.titlePrefix} ${ctx.poeticSubjectShort}`);

    return {
      name: `Ala das Baianas: “${title}”`,
      personagemOuConceito: `${title} — núcleo matriarcal do enredo`,
      defesaEnredo: `As ${count} baianas de ${ctx.schoolName} ocupam o ${sector.sectorNumber}º Setor (“${sector.poeticTitle}”) como pilar sagrado de ${ctx.coreSubject}. ${bc.symbolism} Suas saias rodadas em ${ctx.schoolPrimaryColorName} e ouro transformam a pista num rito vivo de memória.`,
      costumeDetails: `Saia: ${bc.skirtDetails}. Cabeça & Torço: ${bc.headDetails}. Complementos: bata rendada leve, pano da costa bordado e adereço de mão evocando ${sector.keySymbol.toLowerCase()}.`,
      suggestedMaterials: pick(profile.materialsPool, 1),
      symbols: [sector.keySymbol, 'Rodado das Baianas'],
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], '#FEF08A', '#FFFFFF'],
        elementosVisuais: `${bc.skirtDetails}.`,
        estruturaFantasia: `Saia rodada estruturada de grande volume com crinolina leve, bata rendada respirável e ${bc.headDetails.toLowerCase()}.`,
        aderecos: `Pano da costa artesanal e adereço de mão com ${sector.keySymbol.toLowerCase()}.`,
        significadoSimbolico: bc.symbolism
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Bateria Oficial com figurino temático e identidade percussiva ligada ao enredo.
   */
  public static buildBateria(ctx: EnredoArtisticContext, sector: SectorBlueprint, ritmistasCount: number) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const bat = profile.bateriaConcept;
    const title = titleCasePt(`${bat.titlePrefix} ${ctx.poeticSubjectShort}`);

    return {
      name: `Bateria: “${title}”`,
      personagemOuConceito: `${title} — pulsação rítmica do enredo`,
      defesaEnredo: `Os ${ritmistasCount} ritmistas de ${ctx.schoolName} vestem a identidade de "${title}" no ${sector.sectorNumber}º Setor (“${sector.poeticTitle}”). Além da função musical, integram a dramaturgia de ${ctx.coreSubject} executando ${bat.percussionFlavor}.`,
      costumeDetails: `Corpo: ${bat.costumeBody}. Cabeça: ${bat.headgear}. Instrumentos: peles e cintas personalizadas na paleta ${ctx.schoolPrimaryColorName} e ${ctx.schoolSecondaryColorName} com insígnia de ${sector.keySymbol.toLowerCase()}.`,
      suggestedMaterials: pick(profile.materialsPool, 2),
      symbols: [sector.keySymbol, 'Coração da Bateria'],
      percussionFlavor: bat.percussionFlavor,
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], ctx.paletteHex[1], '#F59E0B'],
        elementosVisuais: `${bat.costumeBody}; instrumentos estilizados em unidade visual com o setor.`,
        estruturaFantasia: `${bat.costumeBody}. Cabeça: ${bat.headgear}. Conforto ergonômico priorizado para 70 minutos de pista.`,
        significadoSimbolico: `Materializa o batimento cardíaco de ${ctx.coreSubject}, traduzindo em ritmo o clímax narrativo do cortejo.`
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Ala de Passistas e Velha Guarda.
   */
  public static buildPassistas(ctx: EnredoArtisticContext, sector: SectorBlueprint) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const title = titleCasePt(`${profile.passistasConcept.titlePrefix} ${ctx.poeticSubjectShort}`);
    return {
      name: `Ala de Passistas: “${title}”`,
      personagemOuConceito: `${title} — virtuosismo e ginga no ${sector.sectorNumber}º Setor`,
      defesaEnredo: `Os passistas levam o virtuosismo do samba no pé ao coração de "${sector.poeticTitle}", personificando a vitalidade e o fascínio popular que mantêm ${ctx.coreSubject} pulsante na avenida.`,
      costumeDetails: `${profile.passistasConcept.silhouette} Paleta em ${ctx.schoolPrimaryColorName}, ${ctx.schoolSecondaryColorName} e dourado, sem costeiros pesados para total liberdade de malandragem e evolução.`,
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], ctx.paletteHex[2] || '#F59E0B'],
        estruturaFantasia: profile.passistasConcept.silhouette,
        significadoSimbolico: `Celebra o corpo em festa e o balanço espontâneo da comunidade dentro do universo de ${ctx.coreSubject}.`
      } as ArtisticPlasticDetails
    };
  }

  public static buildVelhaGuarda(ctx: EnredoArtisticContext, lastSector: SectorBlueprint) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const title = titleCasePt(`${profile.velhaGuardaConcept.titlePrefix} ${ctx.poeticSubjectShort}`);
    return {
      name: `Ala da Velha Guarda: “${title}”`,
      personagemOuConceito: `${title} — imortalidade e transmissão de memória`,
      defesaEnredo: `No desfecho de "${lastSector.poeticTitle}", os baluartes e fundadores de ${ctx.schoolName} encerram a narrativa como testemunhas vivas da tradição. Sua presença sela o pacto entre as gerações que construíram o samba e o legado de ${ctx.coreSubject}.`,
      costumeDetails: `${profile.velhaGuardaConcept.tailoring} Acabamento refinado nas cores ${ctx.schoolPrimaryColorName}, ${ctx.schoolSecondaryColorName} e marfim, com insígnia discreta de ${lastSector.keySymbol.toLowerCase()}.`,
      detalhesPlasticos: {
        paletaCores: [ctx.paletteHex[0], ctx.paletteHex[1], '#FFFFFF'],
        estruturaFantasia: profile.velhaGuardaConcept.tailoring,
        significadoSimbolico: `Consagra o respeito aos mestres e a continuidade eterna da memória celebrada no enredo.`
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Constrói Abre-Alas, Alegorias Intermediárias, Tripés Cenográficos e Última Alegoria (Apoteose)
   * com esculturas, arquitetura, adereços, iluminação e elenco de destaques detalhados!
   */
  public static buildAllegoryOrTripod(
    ctx: EnredoArtisticContext,
    sector: SectorBlueprint,
    kind: 'abre_alas' | 'alegoria' | 'tripe' | 'apoteose',
    allegoryNum: number
  ) {
    const profile = UNIVERSE_PROFILES[ctx.universe];
    const sculp = pick(profile.sculptureThemes, allegoryNum + (ctx.seed % 2));
    const fig = sector.featuredFigure;
    const sym = sector.keySymbol;
    const place = sector.featuredSetting;
    const materials = pick(profile.materialsPool, allegoryNum);

    if (kind === 'tripe') {
      const tripeTitle = titleCasePt(`O Altar Cenográfico de ${sym}`);
      return {
        name: `Tripé ${allegoryNum}: “${tripeTitle}”`,
        personagemOuConceito: `${tripeTitle} — síntese plástica de transição`,
        defesaEnredo: `Elemento cenográfico móvel que arremata "${sector.poeticTitle}" e prepara a virada dramática para o setor seguinte. A peça concentra em escala intimista o significado de ${sym.toLowerCase()} na narrativa de ${ctx.coreSubject}.`,
        costumeDetails: `Escultura central em EPS resinado representando ${sym.toLowerCase()} (3,8m) sobre base em serralheria leve revestida de tecidos nobres e espelhos. Iluminação autônoma em LED âmbar e ${ctx.schoolPrimaryColorName}.`,
        visualConcept: `Tripé escultural de leitura imediata exaltando ${sym.toLowerCase()} em estética de ${sector.dominantMood.toLowerCase()}.`,
        suggestedMaterials: materials,
        symbols: [sym, `Transição de ${sector.poeticTitle}`],
        detalhesPlasticos: {
          paletaCores: sector.paletteHex,
          chassiOuModulos: 'Tripé estrutural em ferro leve sobre rodízios de alta resistência, com base escalonada e ponto elevado para 1 destaque.',
          esculturas: `Escultura focal de ${sym.toLowerCase()} (3,8m) em EPS esculpido, fibra de vidro e pintura de arte metalizada, emoldurada por relevos orgânicos.`,
          aderecos: `Fitas estruturadas, acetatos recortados, flores ou símbolos artesanais ligados a ${place}.`,
          iluminacaoEEfeitos: 'Refletores LED a bateria embutidos na base iluminando a escultura de baixo para cima com efeito dramático.',
          elementosVisuais: `Composição vertical elegante com foco absoluto na escultura de ${sym.toLowerCase()}.`,
          destaquesComposicoes: `1 Destaque de Tripé: Guardião de ${sym} em fantasia de luxo leve.`,
          significadoSimbolico: `Atua como pontuação visual que liga "${sector.poeticTitle}" ao próximo capítulo de ${ctx.coreSubject}.`
        } as ArtisticPlasticDetails
      };
    }

    const floatTitles: Record<'abre_alas' | 'alegoria' | 'apoteose', string> = {
      abre_alas: titleCasePt(
        profile.openingFloatTitle
          ? profile.openingFloatTitle(ctx)
          : `O Portal Monumental de ${ctx.poeticSubjectShort}`
      ),
      alegoria: titleCasePt(`${sector.poeticTitle}`),
      // Fechamento temático: título próprio do universo ou o título do
      // setor final — nunca "A Apoteose Eterna de ..." igual para todos.
      apoteose: titleCasePt(
        profile.closingFloatTitle ? profile.closingFloatTitle(ctx) : sector.poeticTitle
      )
    };
    const floatTitle = floatTitles[kind];

    const centralSculp = sculp.central(ctx, fig, sym);
    const lateralSculp = sculp.laterals(ctx, sym, place);
    const highlightsCast = sculp.highlightsCast(fig, sym);

    const prefix =
      kind === 'abre_alas'
        ? 'Carro Abre-Alas'
        : kind === 'apoteose'
        ? `Última Alegoria (Carro ${allegoryNum})`
        : `Carro ${allegoryNum}`;

    const defense =
      kind === 'abre_alas'
        ? `Monumento inaugural que sintetiza a tese de "${sector.poeticTitle}" e abre visualmente o universo de ${ctx.coreSubject}. A alegoria apresenta ${fig} como guardião da narrativa, fundindo a imponência escultural ao pavilhão de ${ctx.schoolName} em harmonia de ${sector.paletteNames}.`
        : kind === 'apoteose'
        ? `Fechando o cortejo em chave de ouro, a última alegoria consagra o triunfo de ${ctx.coreSubject} na avenida. Reúne baluartes, a coroa simbólica de ${sym.toLowerCase()} e o brilho máximo de ${ctx.schoolName}, eternizando a mensagem de "${sector.poeticTitle}" no coração das arquibancadas.`
        : `Alegoria central do ${sector.sectorNumber}º Setor (“${sector.poeticTitle}”), traduzindo em volume arquitetônico e esculturas expressivas a atmosfera de ${place}. A cena destaca ${fig} e o simbolismo de ${sym.toLowerCase()} em diálogo direto com as alas que a antecedem.`;

    return {
      name: `${prefix}: “${floatTitle}”`,
      personagemOuConceito: `${floatTitle} — síntese alegórica do ${sector.sectorNumber}º Setor`,
      defesaEnredo: defense,
      costumeDetails: `Esculturas: ${centralSculp}. Laterais: ${lateralSculp}. Acabamentos: ${sculp.propsAndFinish}. Iluminação: ${sculp.lighting}.`,
      visualConcept: `${centralSculp}. ${sculp.architecture}.`,
      highlightPeople: highlightsCast.split(';')[0] || `Destaque Central: ${fig}`,
      suggestedMaterials: materials,
      symbols: [sym, fig, place],
      detalhesPlasticos: {
        paletaCores: sector.paletteHex,
        chassiOuModulos: kind === 'abre_alas'
          ? `Abre-Alas em 2 chassis acoplados com articulação mecânica frontal, escadaria majestosa e 5 plataformas de destaque.`
          : kind === 'apoteose'
          ? `Chassi monumental de fechamento com 3 níveis escalonados, arco triunfal traseiro e plataforma de honra para baluartes.`
          : sculp.architecture,
        esculturas: `Escultura Principal: ${centralSculp}. Conjunto Lateral e de Proa: ${lateralSculp}.`,
        aderecos: ctx.labPlasticDirective
          ? `${sculp.propsAndFinish} Acabamento alinhado à ${ctx.labPlasticDirective}.`
          : sculp.propsAndFinish,
        iluminacaoEEfeitos: sculp.lighting,
        elementosVisuais: `${sculp.propsAndFinish} Paleta predominante em ${sector.paletteNames}.${
          ctx.labStructuralDirective ? ` Concepção em ${ctx.labStructuralDirective}.` : ''
        }`,
        destaquesComposicoes: highlightsCast,
        significadoSimbolico: `Materializa em grande escala o significado de "${sector.poeticTitle}", consolidando a leitura plástica de ${ctx.coreSubject} diante dos julgadores.`
      } as ArtisticPlasticDetails
    };
  }

  /**
   * Compõe um Samba-Enredo COMPLETO (5 seções: Abertura, 1ª Parte, Refrão do Meio, 2ª Parte, Refrão Principal)
   * genuinamente inspirado no enredo, pesquisa e setores do roteiro, sem copiar frases cruas!
   */
  public static composeFullSambaEnredo(
    school: School,
    enredo: Enredo,
    profile: SambaStyleProfile,
    variantIndex: number,
    sectors?: { sectorNumber: number; title: string }[]
  ): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    refrain: string;
    melodicDirection: string;
    enredoConnectionNote: string;
    verseDefense: { versoOuEstrofe: string; explicacao: string }[];
  } {
    const ctx = this.buildContext(school, enredo);
    const u = UNIVERSE_PROFILES[ctx.universe];
    const img = u.sambaImagery;

    const schoolUp = ctx.schoolName.toUpperCase();
    const subjectShort = ctx.poeticSubjectShort;
    const fig1 = pick(ctx.figures, variantIndex);
    const fig2 = pick(ctx.figures, variantIndex + 1);
    const sym1 = pick(ctx.iconography, variantIndex);
    const sym2 = pick(ctx.iconography, variantIndex + 2);
    const place1 = pick(ctx.places, variantIndex);
    const place2 = pick(ctx.places, variantIndex + 1);
    const neighborhood = ctx.schoolNeighborhood;
    const schoolSymbol = ctx.schoolSymbol;
    const color1 = ctx.schoolPrimaryColorName;
    const color2 = ctx.schoolSecondaryColorName;

    // Extrai nomes limpos dos setores se disponíveis
    const cleanSector = (idx: number, fallback: string) => {
      const raw = sectors?.[idx]?.title;
      if (!raw) return fallback;
      const cleaned = raw.replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '').trim();
      return cleaned.length > 42 ? cleaned.slice(0, 42).trim() : cleaned;
    };
    const sec1Label = cleanSector(0, place1);
    const secLastLabel = cleanSector((sectors?.length || 1) - 1, `o triunfo de ${subjectShort}`);

    let sections: SambaLyricSection[] = [];
    let melodicDirection = '';
    let enredoConnectionNote = '';

    switch (profile) {
      case 'raiz': {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `${img.sacredCall}`,
              `Peço licença pra contar essa história de valor`,
              `Vem de ${place1} o canto que ilumina o meu terreiro`,
              `Na palma da mão, o samba verdadeiro`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Quando o tempo girou na raiz da memória`,
              `${fig1} escreveu com coragem a nossa trajetória`,
              `Entre ${sym1.toLowerCase()} e segredos de fé`,
              `O povo manteve a esperança de pé`,
              `Da força que nasce em ${place2} sem temer`,
              `A semente antiga voltou a florescer`,
              `O ${img.rhythmWord} anunciou que o sonho não morreu`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `GIRA A RODA, DEIXA O TEMPO FALAR`,
              `TEM ${img.emblemWord.toUpperCase()} NO TOQUE DO MEU TAMBOR`,
              `${subjectShort.toUpperCase()} VEM ABENÇOAR`,
              `A RAIZ SAGRADA DO NOSSO AMOR!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `E no cortejo da vida, ${fig2} vem guiar`,
              `Bordando em ${color1} e ${color2} o seu caminhar`,
              `Traz ${sym2.toLowerCase()} brilhando no altar da criação`,
              `Cada ala é retrato da nossa tradição`,
              `A velha guarda saúda, a baiana girou`,
              `A bateria sustenta o canto que o povo guardou`,
              `${img.climaxImage.charAt(0).toUpperCase() + img.climaxImage.slice(1)}`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `BATE NO PEITO, ${schoolUp}, CHEGOU A HORA!`,
              `O ${schoolSymbol.toUpperCase()} BRILHA FORTE NA PASSARELA`,
              `EM ${neighborhood.toUpperCase()} A COMUNIDADE CHORA DE EMOÇÃO`,
              `${subjectShort.toUpperCase()} É A FORÇA DO MEU PAVILHÃO!`
            ]
          }
        ];
        melodicDirection = 'Melodia em Ré menor na 1ª parte com cadência tradicional de terreiro, modulando para Fá maior no refrão do meio e preparando subida firme para o refrão de cabeça.';
        enredoConnectionNote = `Costura a origem em ${place1}, a figura de ${fig1} e o simbolismo de ${sym1.toLowerCase()} com a tradição de ${neighborhood}.`;
        break;
      }

      case 'explosao': {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `Ôôô! Abre alas que o chão vai tremer!`,
              `É ${subjectShort} que hoje vem incendiar`,
              `Das raízes de ${place1} até a Marquês de Sapucaí`,
              `O grito da arquibancada ninguém vai calar!`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Rufa o ${img.rhythmWord}, anuncia o clamor`,
              `A força de ${fig1} venceu toda dor`,
              `Brilhou ${sym1.toLowerCase()} cortando a escuridão`,
              `Virou estandarte na palma da mão`,
              `Em ${place2} o povo ergueu sua voz`,
              `História de luta que vive em todos nós`,
              `Quem tem raiz forte jamais vai recuar!`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `SEGURA O CHÃO, QUE A FORÇA VEM DE LÁ!`,
              `NO RUFAR DO TAMBOR VAI ARREPIAR!`,
              `${img.celebrationCry.toUpperCase()}`,
              `O POVO UNIDO NINGUÉM VENCEU!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Vem ver ${fig2} em festa de cor e esplendor`,
              `Trazendo ${sym2.toLowerCase()} num manto de valor`,
              `Balança a bandeira em ${color1} e ${color2}`,
              `Explode a bateria, levanta o povão`,
              `Do abre-alas imponente à apoteose final`,
              `Minha escola escreve um capítulo imortal`,
              `É hoje a vitória no nosso Carnaval!`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `EXPLODE, SAPUCAÍ! É A ${schoolUp} PASSANDO!`,
              `${subjectShort.toUpperCase()} NO BATUQUE QUE VAI ARREPIANDO`,
              `LEVANTA O ${schoolSymbol.toUpperCase()}, FAZ A ARQUIBANCADA TREMER`,
              `A ${schoolUp} VEIO PRA VENCER!`
            ]
          }
        ];
        melodicDirection = 'Andamento vibrante em Lá menor com ataques ascendentes nas cabeças de estrofe, desenhado para arrancadas de bateria e resposta explosiva das arquibancadas.';
        enredoConnectionNote = `Aposta no impacto dramático de ${fig1} e no grito coletivo de superação para levantar o Setor 1 desde o alusivo.`;
        break;
      }

      case 'poetico': {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `Num fio de ouro o tempo desenhou`,
              `A mais doce lembrança que o vento soprou`,
              `Sobre ${place1} cai um véu de luz e cor`,
              `Despertando ${subjectShort} em versos de amor`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Na aquarela sagrada onde a vida se fez`,
              `${fig1} caminha com graça e altivez`,
              `Reflete em ${sym1.toLowerCase()} o segredo do olhar`,
              `Poesia que o tempo não pode apagar`,
              `E pelos caminhos de ${place2} em flor`,
              `Cada passo é um verso, cada gesto é louvor`,
              `A arte se curva diante dessa emoção`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `BORDA EM LUZ O MANTO DA MEMÓRIA`,
              `FAZ DA AVENIDA UM LIVRO DE POESIA`,
              `ONDE ${subjectShort.toUpperCase()} SE FAZ HISTÓRIA`,
              `NO DOCE ENCANTO DESSA SINfONIA!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Baila o cortejo sob o céu de ${color1} e ${color2}`,
              `${fig2} acende a chama do mais puro sonhar`,
              `Entre ${sym2.toLowerCase()} e risos da comunidade`,
              `O samba traduz nossa própria identidade`,
              `Gira a baiana em mandala de paz`,
              `Saudando a beleza que o passado nos traz`,
              `E o verso se eterniza em coro triunfal`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `NUM VERSO BORDADO DE LUZ E ESPLENDOR`,
              `${subjectShort.toUpperCase()} RENASCE EM FORMA DE AMOR`,
              `GIRA O ${schoolSymbol.toUpperCase()} NO CÉU DA AVENIDA`,
              `${schoolUp}, POESIA DA MINHA VIDA!`
            ]
          }
        ];
        // Corrige caixa alta limpa no refrão do meio
        sections[2].lines[3] = 'NO DOCE ENCANTO DESSA SINFONIA!';
        melodicDirection = 'Curva melódica rica em Sol menor com cromatismos delicados na primeira parte e abertura luminosa em Si bemol maior no refrão principal, valorizando o fôlego do intérprete.';
        enredoConnectionNote = `Privilegia as metáforas líricas de ${sym1.toLowerCase()} e ${sym2.toLowerCase()}, elevando a sinopse a uma aquarela cantada.`;
        break;
      }

      case 'tecnico': {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `Clareou na passarela o roteiro da emoção`,
              `De ${sec1Label} nasce a nossa narrativa`,
              `A ${ctx.schoolName} traz na mente e no coração`,
              `A verdade inteira de ${subjectShort} viva!`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `No primeiro ato, ${place1} se revelou`,
              `${fig1} abriu os caminhos que a pesquisa consagrou`,
              `No brilho de ${sym1.toLowerCase()}, o símbolo maior`,
              `Contando a origem com arte e rigor`,
              `Avança o cortejo por ${place2} em transformação`,
              `Unindo memória, trabalho e devoção`,
              `Cada setor é capítulo dessa lição`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `NA FORÇA DO ${img.rhythmWord.toUpperCase()}, O ENREDO SE FAZ`,
              `PASSADO E PRESENTE NO MESMO COMPASSO`,
              `TRAZENDO O ${img.emblemWord.toUpperCase()} DOS NOSSOS ANCESTRAIS`,
              `NUM GRANDE ABRAÇO DE AMOR E CORAGEM!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Chega o momento em que ${fig2} vai triunfar`,
              `Erguendo ${sym2.toLowerCase()} pra todo mundo enxergar`,
              `As alas desfilam em ${color1} e ${color2} com primor`,
              `Na cadência exata do meu bamba e do tambor`,
              `Rumo a ${secLastLabel}, explode a consagração`,
              `Do barracão à pista, a mais pura perfeição`,
              `O pavilhão sela a história em apoteose real`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `DA PRIMEIRA ALEGORIA À APOTEOSE FINAL`,
              `${subjectShort.toUpperCase()} SE REVELA EM CORTEJO TRIUNFAL`,
              `É A ${schoolUp}, ORGULHO DE ${neighborhood.toUpperCase()}`,
              `DEFENDENDO A VERDADE NO MEU CARNAVAL!`
            ]
          }
        ];
        melodicDirection = 'Estrutura clara em Mi menor com divisão silábica precisa para dicção impecável do canto, garantindo entendimento integral de cada setor do roteiro junto aos jurados.';
        enredoConnectionNote = `Percorre ordenadamente do 1º setor (“${sec1Label}”) ao desfecho (“${secLastLabel}”), citando ${fig1}, ${fig2}, ${sym1.toLowerCase()} e ${sym2.toLowerCase()}.`;
        break;
      }

      case 'popular': {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `Chega pra cá, meu povo, vem cantar feliz!`,
              `Hoje o samba abraça a nossa raiz`,
              `${subjectShort} chegou pra emocionar`,
              `Na voz da comunidade a avenida vai parar!`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Lá em ${place1} essa história começou`,
              `Com a garra de ${fig1} que o Brasil admirou`,
              `Brilha ${sym1.toLowerCase()} no sorriso de quem tem fé`,
              `Quem vem de baixo sabe bem o que a luta é`,
              `Passando por ${place2}, a alegria tomou o lugar`,
              `De mãos dadas a gente aprende a superar`,
              `Bate na palma da mão que o samba vai pegar!`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `Ê, LAIA, DEIXA A ALEGRIA CONTAGIAR`,
              `VEM COM A GENTE, NINGUÉM FICA PARADO`,
              `NO CORAÇÃO DO POVO VAI ECOAR`,
              `${subjectShort.toUpperCase()} É MEU CANTO SAGRADO!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Olha ${fig2} vindo aí pra celebrar`,
              `Com ${sym2.toLowerCase()} fazendo o povo sonhar`,
              `Veste ${color1} e ${color2}, traz a família pro chão`,
              `Que a nossa bateria já acelerou o coração`,
              `Da quadra de ${neighborhood} para o mundo inteiro ver`,
              `Quando essa escola passa faz o peito estremecer`,
              `Não há tristeza que resista ao nosso prazer!`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `CANTA FORTE, COMUNIDADE, SOLTA A VOZ!`,
              `${subjectShort.toUpperCase()} HOJE BRILHA POR TODOS NÓS!`,
              `${schoolUp}, MEU GRANDE AMOR, EU VOU CONTIGO`,
              `COM O ${schoolSymbol.toUpperCase()} NO PEITO EU SOU FELIZ!`
            ]
          }
        ];
        melodicDirection = 'Melodia fluente e solar em Dó maior/Lá menor, com frases curtas, rimas diretas e refrãos de adesão imediata que garantem canto uníssono de ponta a ponta da pista.';
        enredoConnectionNote = `Traduz o enredo de ${place1} e ${fig1} em linguagem calorosa e acessível, maximizando o canto espontâneo da comunidade.`;
        break;
      }

      case 'vanguarda':
      default: {
        sections = [
          {
            label: 'Abertura (Alusivo)',
            kind: 'abertura',
            lines: [
              `Vira o espelho do tempo, escuta o novo sinal!`,
              `${ctx.schoolName} reinventa o ritual`,
              `${subjectShort} rompe o véu da convenção`,
              `No compasso ousado da nossa criação!`
            ]
          },
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `De ${place1} ecoou um pulso diferente`,
              `${fig1} desafiou o passado e o presente`,
              `Em ${sym1.toLowerCase()} acendeu a chama da invenção`,
              `Misturando sagrado, rua e revolução`,
              `Cruzando ${place2} num cortejo multicor`,
              `Onde a ousadia vira arte no tambor`,
              `A história se abre num traço inovador`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `QUEBRA O SILÊNCIO, FAZ A BOSSA VIRAR!`,
              `TEM FOGO NOVO NO TOQUE DO ${img.rhythmWord.toUpperCase()}!`,
              `${img.journeyVerb.toUpperCase()}`,
              `PRA ETERNIZAR O NOSSO CLAMOR!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Surge ${fig2} desenhando um novo olhar`,
              `Com ${sym2.toLowerCase()} pronto pra iluminar`,
              `Choque de ${color1} e ${color2} rasgando a madrugada`,
              `Paradinha de arrepio na pista iluminada`,
              `Cada ala é manifesto, cada carro é visão`,
              `O samba de vanguarda tem raiz no coração`,
              `E faz o futuro nascer na palma da mão!`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `NO COMPASSO DA BOSSA QUE FAZ ARREPIAR`,
              `${subjectShort.toUpperCase()} CHEGA PRA REVOLUCIONAR`,
              `BRILHA O ${schoolSymbol.toUpperCase()} NA FORÇA DO MEU CANTAR`,
              `É A ${schoolUp} REINVENTANDO A PASSARELA!`
            ]
          }
        ];
        melodicDirection = 'Desenho melódico arrojado em Si menor com pausas rítmicas estratégicas para paradinhas de bateria, saltos melódicos marcantes e clímax contemporâneo no refrão de cabeça.';
        enredoConnectionNote = `Lê ${ctx.coreSubject} com estética ousada e ritmo sincopado, abrindo espaço para bossas arrojadas da bateria.`;
        break;
      }
    }

    // Samba-Enredo puro: remove o bloco de Alusivo (composto separadamente na concentração)
    sections = sections.filter((sec) => sec.kind !== 'abertura');

    const fullLyrics = sections
      .map((sec) => `[${sec.label}]\n${sec.lines.join('\n')}`)
      .join('\n\n');

    const mainRefrain = sections.find((s) => s.kind === 'refrao_principal');
    const refrain = mainRefrain
      ? `"${mainRefrain.lines.join(' / ')}"`
      : `"${subjectShort} no coração da ${ctx.schoolName}!"`;

    const verseDefense = sections.map((sec) => {
      const sample = sec.lines.slice(0, 2).join(' / ');
      switch (sec.kind) {
        case 'abertura':
          return {
            versoOuEstrofe: sample,
            explicacao: `Alusivo inaugural: estabelece a atmosfera de "${sec1Label}" e convida o público para a jornada artística de "${ctx.coreSubject}".`
          };
        case 'primeira_parte':
          return {
            versoOuEstrofe: sample,
            explicacao: `Primeira Parte: desenvolve o berço temático em ${place1}, destacando ${fig1} e o simbolismo de ${sym1.toLowerCase()} sem perder fluidez poética.`
          };
        case 'refrao_meio':
          return {
            versoOuEstrofe: sample,
            explicacao: `Refrão do Meio: marco rítmico e emocional de virada dramática, unindo o pulso percussivo da escola à tese central do enredo.`
          };
        case 'segunda_parte':
          return {
            versoOuEstrofe: sample,
            explicacao: `Segunda Parte: conduz o clímax através de ${fig2}, ${sym2.toLowerCase()} e as cores ${color1} e ${color2} até "${secLastLabel}".`
          };
        case 'refrao_principal':
        default:
          return {
            versoOuEstrofe: sample,
            explicacao: `Refrão Principal (Cabeça): síntese explosiva que funde o espírito de "${ctx.coreSubject}" ao orgulho comunitário de ${ctx.schoolName} e do seu ${schoolSymbol}.`
          };
      }
    });

    return {
      sections,
      fullLyrics,
      refrain,
      melodicDirection,
      enredoConnectionNote,
      verseDefense
    };
  }

  /**
   * Realiza uma Junção real e musicalmente coerente entre dois sambas finalistas,
   * preservando a autoria de cada parte (Abertura + 2ª Parte + Refrão Principal do Campeão
   * unidos à 1ª Parte + Refrão do Meio do Vice-Campeão).
   */
  public static mergeJunctionSamba(
    primary: { number: number; composers: string; sections: SambaLyricSection[]; melodicDirection?: string },
    secondary: { number: number; composers: string; sections: SambaLyricSection[]; melodicDirection?: string }
  ): {
    sections: SambaLyricSection[];
    fullLyrics: string;
    refrain: string;
    melodicDirection: string;
  } {
    const findKind = (list: SambaLyricSection[], kind: SambaLyricSection['kind']) =>
      list.find((s) => s.kind === kind);

    const primeira = findKind(secondary.sections, 'primeira_parte') || secondary.sections[0] || primary.sections[0];
    const refraoMeio = findKind(secondary.sections, 'refrao_meio') || secondary.sections[1] || primary.sections[1];
    const segunda = findKind(primary.sections, 'segunda_parte') || primary.sections[2];
    const refraoPrincipal = findKind(primary.sections, 'refrao_principal') || primary.sections[3];

    const mergedSections: SambaLyricSection[] = [
      primeira && {
        ...primeira,
        label: `Primeira Parte (Samba ${secondary.number})`,
        sourceLabel: `Samba ${secondary.number}`
      },
      refraoMeio && {
        ...refraoMeio,
        label: `Refrão do Meio — Bis (Samba ${secondary.number})`,
        sourceLabel: `Samba ${secondary.number}`,
        isBis: true
      },
      segunda && {
        ...segunda,
        label: `Segunda Parte (Samba ${primary.number})`,
        sourceLabel: `Samba ${primary.number}`
      },
      refraoPrincipal && {
        ...refraoPrincipal,
        label: `Refrão Principal — Cabeça · Bis (Samba ${primary.number})`,
        sourceLabel: `Samba ${primary.number}`,
        isBis: true
      }
    ].filter(Boolean) as SambaLyricSection[];

    const fullLyrics = mergedSections
      .map((sec) => `[${sec.label}]\n${sec.lines.join('\n')}`)
      .join('\n\n');

    const refrain = refraoPrincipal
      ? `"${refraoPrincipal.lines.join(' / ')}"`
      : '';

    const melodicDirection = `Junção oficial harmonizada pela direção musical: combina a 1ª parte e o refrão do meio do Samba ${secondary.number} com a 2ª parte e o explosivo refrão de cabeça do Samba ${primary.number}, unificados no mesmo tom e andamento de avenida.`;

    return {
      sections: mergedSections,
      fullLyrics,
      refrain,
      melodicDirection
    };
  }
}
