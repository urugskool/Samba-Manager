import { School, Enredo } from '../types/carnaval';
import {
  SambaLyricSection,
  SambaNarrativeAudit,
  SambaNarrativeReferenceMap,
  SambaStyleProfile
} from '../types/sambaDispute';
import { ParadeScript, ParadeSector, ParadeScriptElement } from './paradeScriptService';
import { VenueEconomyService } from './venueEconomyService';

const PT_STOPWORDS = new Set([
  'para', 'como', 'mais', 'pelo', 'pela', 'pelos', 'pelas', 'sobre', 'entre', 'onde',
  'quando', 'com', 'sem', 'uma', 'uns', 'umas', 'dos', 'das', 'nos', 'nas', 'por',
  'que', 'seu', 'sua', 'seus', 'suas', 'isso', 'este', 'esta', 'estes', 'estas',
  'esse', 'essa', 'esses', 'essas', 'aqui', 'ali', 'todo', 'toda', 'todos', 'todas',
  'muito', 'muita', 'tambem', 'ainda', 'mesmo', 'mesma', 'cada', 'num', 'numa',
  'aos', 'ate', 'desde', 'apos', 'antes', 'depois', 'contra', 'sob', 'perante',
  'seja', 'sao', 'foi', 'eram', 'ser', 'estar', 'fazer', 'faz', 'traz', 'trazer',
  'vem', 'vai', 'vão', 'vao', 'tem', 'têm', 'ter', 'nao', 'não', 'mas', 'pois',
  'entao', 'então', 'porque', 'qual', 'quais', 'quem', 'cujo', 'cuja', 'através',
  'atraves', 'atraves', 'dentro', 'fora', 'junto', 'parte', 'setor', 'enredo',
  'escola', 'samba', 'carnaval', 'desfile', 'avenida', 'passarela', 'historia',
  'história', 'tema', 'sinopse', 'roteiro', 'cortejo', 'alegoria', 'carro', 'ala',
  'alas', 'grande', 'grandes', 'novo', 'nova', 'novos', 'novas', 'antigo', 'antiga'
]);

const normalizeText = (raw: string): string =>
  (raw || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const cleanWhitespace = (raw: string): string =>
  (raw || '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();

const stripSectorPrefix = (raw: string): string =>
  cleanWhitespace(
    (raw || '')
      .replace(/^\s*(?:setor\s*\d+|\d+[ºªo]?\s*setor)\s*[-–—:]\s*/i, '')
      .replace(/^["“”'‘’]+|["“”'‘’]+$/g, '')
  );

const stripElementPrefix = (raw: string): string =>
  cleanWhitespace(
    (raw || '')
      .replace(/^\s*(?:alegoria\s*\d+|carro\s*\d+|abre-alas|tripé\s*\d+|ala\s*\d+|comissão de frente)\s*[-–—:]\s*/i, '')
      .replace(/^["“”'‘’]+|["“”'‘’]+$/g, '')
  );

const shortenPhrase = (raw: string, maxWords: number, maxChars: number): string => {
  const cleaned = cleanWhitespace(raw)
    .replace(/^[-–—•*:\s]+/, '')
    .replace(/[.!?;:]+$/, '')
    .trim();
  if (!cleaned) return '';
  const words = cleaned.split(/\s+/);
  let candidate = words.slice(0, maxWords).join(' ');
  if (candidate.length > maxChars) {
    candidate = candidate.slice(0, maxChars).replace(/\s+\S*$/, '').trim();
  }
  // Evita terminar em preposição/artigo/conjunção solta (cláusula truncada:
  // "...guardam a honra do bushido enquanto", "...até o Maracanã, onde")
  let previous = '';
  while (previous !== candidate) {
    previous = candidate;
    candidate = candidate
      .replace(/[,;:]+$/, '')
      .replace(/\s+(de|da|do|das|dos|em|no|na|nos|nas|e|ou|a|o|as|os|ao|aos|à|às|com|por|para|que|um|uma|enquanto|onde|quando|como|sob|sobre|entre|até|pelo|pela|pelos|pelas|sem|se|mas|pois)$/i, '')
      .trim();
  }
  return candidate;
};

const capitalizeFirst = (raw: string): string => {
  const trimmed = cleanWhitespace(raw);
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};

const lowerFirstIfNotProper = (raw: string): string => {
  const trimmed = cleanWhitespace(raw);
  if (!trimmed) return '';
  const firstWord = trimmed.split(/\s+/)[0] || '';
  const rest = trimmed.slice(firstWord.length);
  // Mantém maiúscula se parecer sigla ou nome composto próprio curto
  if (firstWord.length > 1 && firstWord === firstWord.toUpperCase()) return trimmed;
  return firstWord.charAt(0).toLowerCase() + firstWord.slice(1) + rest;
};

/**
 * Polimento gramatical final do verso gerado: contrai preposição+artigo
 * ("em o" -> "no", "de a" -> "da", "do o" -> "do"), remove rótulos crus do
 * roteiro ("última Alegoria (Carro 6):"), aspas abertas sem fechamento e
 * conectores soltos no fim do verso. Não inventa conteúdo: só conserta a
 * costura entre o template e os fragmentos reais do enredo/roteiro.
 */
const polishPortugueseVerse = (raw: string): string => {
  let text = cleanWhitespace(raw || '');
  if (!text) return text;
  text = text
    .replace(/\b(?:última\s+)?[Aa]legoria\s*\(Carro\s*\d+\)\s*:\s*/g, '')
    .replace(/\bcarro\s+Abre-Alas\s*:\s*/gi, 'o Abre-Alas ')
    .replace(/\bAbre-Alas\s*:\s*/g, 'Abre-Alas ');
  const contractions: Record<string, Record<string, string>> = {
    de: { o: 'do', a: 'da', os: 'dos', as: 'das' },
    em: { o: 'no', a: 'na', os: 'nos', as: 'nas' }
  };
  text = text.replace(/\b(de|em)\s+(o|a|os|as)\b/gi, (match, prep: string, art: string) => {
    const contracted = contractions[prep.toLowerCase()]?.[art.toLowerCase()];
    if (!contracted) return match;
    const isUpper = prep === prep.toUpperCase() && art === art.toUpperCase();
    const isCapitalized = prep.charAt(0) === prep.charAt(0).toUpperCase() && prep.slice(1) === prep.slice(1).toLowerCase();
    if (isUpper) return contracted.toUpperCase();
    if (isCapitalized) return contracted.charAt(0).toUpperCase() + contracted.slice(1);
    return contracted;
  });
  // Artigo duplicado após contração já pronta: "do o X" -> "do X", "da a X" -> "da X"
  text = text.replace(/\b(do|da|dos|das|no|na|nos|nas|ao|aos)\s+(o|a|os|as)\b/gi, (match, prep: string, art: string) => {
    const base = prep.toLowerCase().charAt(0); // d = de, n = em, a = a
    const byArticle: Record<string, Record<string, string>> = {
      d: { o: 'do', a: 'da', os: 'dos', as: 'das' },
      n: { o: 'no', a: 'na', os: 'nos', as: 'nas' },
      a: { o: 'ao', os: 'aos' }
    };
    const contracted = byArticle[base]?.[art.toLowerCase()];
    if (!contracted) return match;
    const isUpper = prep === prep.toUpperCase() && art === art.toUpperCase();
    const isCapitalized = prep.charAt(0) === prep.charAt(0).toUpperCase() && prep.slice(1) === prep.slice(1).toLowerCase();
    if (isUpper) return contracted.toUpperCase();
    if (isCapitalized) return contracted.charAt(0).toUpperCase() + contracted.slice(1);
    return contracted;
  });
  // Aspas abertas sem fechamento na mesma linha
  if ((text.match(/“/g) || []).length > (text.match(/”/g) || []).length) {
    text = text.replace(/“/g, '');
  }
  // Conector solto no fim do verso
  let previous = '';
  while (previous !== text) {
    previous = text;
    text = text
      .replace(/[,;:]+$/, '')
      .replace(/\s+(enquanto|onde|quando|como|que|e|ou|de|da|do|das|dos|em|no|na|nos|nas|com|por|para|sob|sobre|entre|até|ao|aos|à|às|a|o|as|os)$/i, '')
      .trim();
  }
  return cleanWhitespace(text);
};

const extractSignificantTokens = (text: string): string[] => {
  const norm = normalizeText(text).replace(/[^a-z0-9\s-]/g, ' ');
  const words = norm
    .split(/\s+/)
    .map((w) => w.replace(/^-+|-+$/g, ''))
    .filter((w) => w.length >= 4 && !PT_STOPWORDS.has(w));
  return Array.from(new Set(words));
};

const hashString = (input: string): number => {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const uniqueNonEmpty = (items: string[]): string[] => {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const cleaned = cleanWhitespace(item);
    if (!cleaned || cleaned.length < 3) continue;
    const key = normalizeText(cleaned);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
  }
  return result;
};

export interface ExtractedNarrativeSource {
  enredoTitle: string;
  titleAnchor: string;
  titleSubtitle: string;
  synopsisClauses: string[];
  synopsisKeyTerms: string[];
  sectors: {
    sectorNumber: number;
    title: string;
    cleanTitle: string;
    summary: string;
    shortBeat: string;
    tokens: string[];
  }[];
  alegorias: {
    name: string;
    cleanName: string;
    concept: string;
    sectorNumber: number;
  }[];
  alasAndCharacters: string[];
  symbolsAndMotifs: string[];
  venueShortName: string;
  schoolShortName: string;
  schoolNeighborhood: string;
}

export interface OriginalSambaCompositionResult {
  title: string;
  styleProfile: SambaStyleProfile;
  styleLabel: string;
  narrativeAngle: string;
  sections: SambaLyricSection[];
  fullLyrics: string;
  refrain: string;
  highlightVerse: string;
  melodicDirection: string;
  enredoConnectionNote: string;
  referenceMap: SambaNarrativeReferenceMap;
  narrativeAudit: SambaNarrativeAudit;
  verseDefense: { versoOuEstrofe: string; explicacao: string }[];
}

interface NarrativeAngleSpec {
  id: string;
  styleProfile: SambaStyleProfile;
  styleLabel: string;
  buildAngleLabel: (src: ExtractedNarrativeSource) => string;
  tonality: string;
  cadenceNote: string;
}

const DYNAMIC_ANGLE_SPECS: NarrativeAngleSpec[] = [
  {
    id: 'cronica_roteiro',
    styleProfile: 'tecnico',
    styleLabel: 'Crônica do Roteiro',
    buildAngleLabel: (src) =>
      `Percorre em ordem narrativa os setores do roteiro a partir de "${src.titleAnchor}"`,
    tonality: 'Ré menor com modulação ascendente para Fá maior',
    cadenceNote: 'dicção limpa e divisão silábica precisa para cada setor do roteiro ser cantado com clareza diante dos jurados'
  },
  {
    id: 'voz_sinopse',
    styleProfile: 'raiz',
    styleLabel: 'Raiz da Sinopse',
    buildAngleLabel: (src) =>
      `Parte da tese central da sinopse e transforma "${src.synopsisClauses[0] ? shortenPhrase(src.synopsisClauses[0], 6, 44) : src.titleAnchor}" em narrativa de terreiro`,
    tonality: 'Mi menor cadenciado com resposta de terreiro',
    cadenceNote: 'balanço firme de chão, valorizando a força oral dos personagens e raízes da sinopse'
  },
  {
    id: 'imagens_alegorias',
    styleProfile: 'poetico',
    styleLabel: 'Lírico-Alegórico',
    buildAngleLabel: (src) =>
      src.alegorias[0]
        ? `Costura a poesia da sinopse às imagens visuais de "${src.alegorias[0].cleanName}" e das alegorias do cortejo`
        : `Traduz em imagens líricas a atmosfera simbólica de "${src.titleAnchor}"`,
    tonality: 'Sol menor com curvas melódicas longas e abertura luminosa',
    cadenceNote: 'desenho melódico expressivo que valoriza o fôlego do intérprete e a plasticidade do enredo'
  },
  {
    id: 'virada_dramatica',
    styleProfile: 'explosao',
    styleLabel: 'Dramático de Avenida',
    buildAngleLabel: (src) =>
      `Constrói tensão dramática nos conflitos da sinopse para explodir no clímax de "${src.sectors[src.sectors.length - 1]?.cleanTitle || src.titleAnchor}"`,
    tonality: 'Lá menor com ataques fortes nas cabeças de estrofe',
    cadenceNote: 'arrancadas marcantes preparadas para resposta imediata da bateria e das arquibancadas'
  },
  {
    id: 'canto_direto',
    styleProfile: 'popular',
    styleLabel: 'Canto de Comunidade',
    buildAngleLabel: (src) =>
      `Traduz a história de "${src.titleAnchor}" em versos diretos e refrões de adesão imediata para a comunidade`,
    tonality: 'Dó maior / Lá menor em andamento fluente e solar',
    cadenceNote: 'frases curtas e comunicação imediata que sustentam o canto uníssono de ponta a ponta'
  },
  {
    id: 'leitura_autoral',
    styleProfile: 'vanguarda',
    styleLabel: 'Síncopa & Vanguarda',
    buildAngleLabel: (src) =>
      `Relê os símbolos de "${src.titleAnchor}" com métrica sincopada e quebras rítmicas sincronizadas ao roteiro`,
    tonality: 'Si menor com pausas estratégicas e saltos melódicos',
    cadenceNote: 'bossa rítmica desenhada para paradinhas de bateria sem perder a linha condutora do enredo'
  }
];

/**
 * Motor de Composição Original de Samba-Enredo (Zero Pré-Definições).
 *
 * Princípios obrigatórios:
 * 1. Todo samba nasce exclusivamente do Enredo (título), Sinopse e Roteiro do Desfile (setores, alegorias, alas).
 * 2. Sem templates genéricos/clichês pré-definidos e sem alusivo misturado (alusivo é composto à parte).
 * 3. Fornece auditoria objetiva de cobertura do tema, sinopse e roteiro e sugestões cirúrgicas para adaptação pós-escolha.
 */
export class OriginalSambaComposer {
  /**
   * Extrai todo o material narrativo concreto do enredo, sinopse e roteiro atual da escola.
   */
  public static extractNarrativeSource(
    school: School,
    enredo: Enredo,
    script?: ParadeScript | null
  ): ExtractedNarrativeSource {
    const rawTitle = cleanWhitespace(enredo.title || 'Enredo Oficial');
    const titleParts = rawTitle.split(/\s*[:–—-]\s*/).map(cleanWhitespace).filter(Boolean);
    const titleAnchor = shortenPhrase(titleParts[0] || rawTitle, 7, 46) || rawTitle;
    const titleSubtitle = titleParts.length > 1
      ? shortenPhrase(titleParts.slice(1).join(' '), 9, 58)
      : '';

    const rawSynopsis = cleanWhitespace(enredo.synopsis || script?.synopsis || '');
    const rawSentences = rawSynopsis
      .split(/(?<=[.!?])\s+|\n+|[;]+/)
      .map((s) => cleanWhitespace(s))
      .filter((s) => s.length >= 16);

    // Quebra frases longas em cláusulas narrativas utilizáveis
    const clauseCandidates: string[] = [];
    for (const sentence of rawSentences) {
      if (sentence.length > 95 && sentence.includes(',')) {
        const subParts = sentence.split(/,\s+/).map(cleanWhitespace).filter((p) => p.length >= 14);
        clauseCandidates.push(...subParts);
      } else {
        clauseCandidates.push(sentence);
      }
    }

    const synopsisClauses = uniqueNonEmpty(
      clauseCandidates.map((c) => shortenPhrase(c, 11, 66))
    );

    // Extrai termos-chave concretos da sinopse (substantivos/nomes/conceitos mais relevantes)
    const synopsisTokensFreq = new Map<string, { original: string; count: number }>();
    const rawWords = rawSynopsis
      .replace(/["""'()\[\]{}.,;:!?]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    for (const w of rawWords) {
      const cleanWord = w.replace(/^-+|-+$/g, '');
      const norm = normalizeText(cleanWord);
      if (norm.length < 4 || PT_STOPWORDS.has(norm)) continue;
      const existing = synopsisTokensFreq.get(norm);
      if (existing) {
        existing.count += 1;
        // Prefere capitalização de nome próprio se aparecer no meio da frase
        if (cleanWord[0] === cleanWord[0].toUpperCase() && existing.original[0] !== existing.original[0].toUpperCase()) {
          existing.original = cleanWord;
        }
      } else {
        synopsisTokensFreq.set(norm, { original: cleanWord, count: 1 });
      }
    }
    const synopsisKeyTerms = Array.from(synopsisTokensFreq.entries())
      .sort((a, b) => b[1].count - a[1].count || b[0].length - a[0].length)
      .slice(0, 14)
      .map(([, v]) => v.original);

    // Extrai setores do ParadeScript
    const rawSectors: ParadeSector[] = script?.setores || [];
    const sectors = rawSectors.map((sec) => {
      const cleanTitle = stripSectorPrefix(sec.title) || `Setor ${sec.sectorNumber}`;
      const summarySource = cleanWhitespace(sec.resumoConceitual || sec.themeSynopsis || sec.sourceExcerpt || '');
      const shortBeat = shortenPhrase(summarySource || cleanTitle, 9, 54) || cleanTitle;
      const tokens = extractSignificantTokens(`${cleanTitle} ${summarySource}`).slice(0, 8);
      return {
        sectorNumber: sec.sectorNumber,
        title: sec.title,
        cleanTitle: shortenPhrase(cleanTitle, 9, 60) || cleanTitle,
        summary: summarySource,
        shortBeat,
        tokens
      };
    });

    // Extrai alegorias, abre-alas e tripés do roteiro
    const elements: ParadeScriptElement[] = script?.elements || [];
    const alegorias = elements
      .filter(
        (el) =>
          el.isAllegoryOrTripod ||
          el.type === 'abre_alas' ||
          el.type === 'alegoria' ||
          el.type === 'tripe'
      )
      .map((el) => ({
        name: el.name,
        cleanName: shortenPhrase(stripElementPrefix(el.name), 9, 58) || el.name,
        concept: shortenPhrase(
          el.personagemOuConceito || el.visualConcept || el.defesaEnredo || el.description || '',
          9,
          54
        ),
        sectorNumber: el.sectorNumber
      }));

    // Extrai alas, personagens e símbolos reais do roteiro
    const alasRaw: string[] = [];
    const symbolsRaw: string[] = [];
    for (const el of elements) {
      if (el.characters && el.characters.length > 0) {
        alasRaw.push(...el.characters);
      }
      if (el.symbols && el.symbols.length > 0) {
        symbolsRaw.push(...el.symbols);
      }
      if (el.type === 'comissao_frente' || el.type === 'ala' || el.type === 'baianas' || el.type === 'passistas') {
        const cleaned = shortenPhrase(stripElementPrefix(el.name), 6, 38);
        if (cleaned) alasRaw.push(cleaned);
      }
      if (el.personagemOuConceito) {
        const cleaned = shortenPhrase(el.personagemOuConceito, 6, 38);
        if (cleaned) symbolsRaw.push(cleaned);
      }
    }

    const venue = VenueEconomyService.getVenueProfile(school.division);
    const schoolShortName = cleanWhitespace(school.shortName || school.name);
    const schoolNeighborhood = cleanWhitespace(school.neighborhood || 'nossa comunidade');

    return {
      enredoTitle: rawTitle,
      titleAnchor,
      titleSubtitle,
      synopsisClauses,
      synopsisKeyTerms,
      sectors,
      alegorias,
      alasAndCharacters: uniqueNonEmpty(alasRaw).slice(0, 10),
      symbolsAndMotifs: uniqueNonEmpty(symbolsRaw).slice(0, 10),
      venueShortName: venue.shortName,
      schoolShortName,
      schoolNeighborhood
    };
  }

  /**
   * Compõe um samba concorrente 100% original a partir do tema, sinopse e roteiro do desfile.
   * Nunca inclui alusivo/esquenta; parte sempre do enredo como eixo narrativo.
   */
  public static composeOriginalCandidate(
    school: School,
    enredo: Enredo,
    script: ParadeScript | null,
    partnershipIndex: number,
    variantSeed: number = 0
  ): OriginalSambaCompositionResult {
    const src = this.extractNarrativeSource(school, enredo, script);
    const spec = DYNAMIC_ANGLE_SPECS[partnershipIndex % DYNAMIC_ANGLE_SPECS.length];
    const seed = hashString(`${school.id}|${enredo.id}|${enredo.title}|${partnershipIndex}|${variantSeed}`);

    const pickFrom = <T,>(arr: T[], offset: number): T | undefined => {
      if (!arr || arr.length === 0) return undefined;
      return arr[(seed + offset) % arr.length];
    };

    // Seleciona âncoras reais dos setores (início, meio e desfecho)
    const secCount = src.sectors.length;
    const secOpening = src.sectors[0];
    const secEarly = src.sectors[Math.min(1, Math.max(0, secCount - 1))];
    const secMid = src.sectors[Math.floor(secCount / 2)];
    const secLate = src.sectors[Math.max(0, secCount - 2)];
    const secFinale = src.sectors[Math.max(0, secCount - 1)];

    // Seleciona cláusulas distintas da sinopse para cada parceria
    const clause1 = src.synopsisClauses[partnershipIndex % Math.max(1, src.synopsisClauses.length)] || src.titleSubtitle || src.titleAnchor;
    const clause2 = src.synopsisClauses[(partnershipIndex + 1) % Math.max(1, src.synopsisClauses.length)] || secMid?.shortBeat || src.titleAnchor;
    const clause3 = src.synopsisClauses[(partnershipIndex + 2) % Math.max(1, src.synopsisClauses.length)] || secFinale?.shortBeat || src.titleAnchor;
    const clause4 = src.synopsisClauses[(partnershipIndex + 3) % Math.max(1, src.synopsisClauses.length)] || secEarly?.shortBeat || clause1;

    // Seleciona alegorias, personagens e motivos reais
    const aleg1 = src.alegorias[partnershipIndex % Math.max(1, src.alegorias.length)];
    const aleg2 = src.alegorias[(partnershipIndex + 1) % Math.max(1, src.alegorias.length)] || aleg1;
    const char1 = pickFrom(src.alasAndCharacters, partnershipIndex) || src.synopsisKeyTerms[0] || src.titleAnchor;
    const char2 = pickFrom(src.alasAndCharacters, partnershipIndex + 2) || src.synopsisKeyTerms[1] || src.titleSubtitle || src.titleAnchor;
    const motif1 = pickFrom(src.symbolsAndMotifs, partnershipIndex) || src.synopsisKeyTerms[2] || secOpening?.cleanTitle || src.titleAnchor;
    const motif2 = pickFrom(src.symbolsAndMotifs, partnershipIndex + 3) || src.synopsisKeyTerms[3] || secFinale?.cleanTitle || src.titleAnchor;

    const termA = src.synopsisKeyTerms[partnershipIndex % Math.max(1, src.synopsisKeyTerms.length)] || src.titleAnchor;
    const termB = src.synopsisKeyTerms[(partnershipIndex + 2) % Math.max(1, src.synopsisKeyTerms.length)] || motif1;
    const termC = src.synopsisKeyTerms[(partnershipIndex + 4) % Math.max(1, src.synopsisKeyTerms.length)] || motif2;

    const sec1Title = secOpening?.cleanTitle || shortenPhrase(clause1, 5, 36);
    const sec2Title = secEarly && secEarly.sectorNumber !== secOpening?.sectorNumber
      ? secEarly.cleanTitle
      : shortenPhrase(clause2, 5, 36);
    const secMidTitle = secMid?.cleanTitle || shortenPhrase(clause2, 5, 36);
    const secLateTitle = secLate && secLate.sectorNumber !== secFinale?.sectorNumber
      ? secLate.cleanTitle
      : shortenPhrase(clause3, 5, 36);
    const secEndTitle = secFinale?.cleanTitle || shortenPhrase(clause3, 5, 36);

    const aleg1Label = aleg1?.cleanName || motif1;
    const aleg2Label = aleg2?.cleanName || motif2;

    const sections = this.buildOriginalSections({
      spec,
      src,
      clause1,
      clause2,
      clause3,
      clause4,
      sec1Title,
      sec2Title,
      secMidTitle,
      secLateTitle,
      secEndTitle,
      secOpeningBeat: secOpening?.shortBeat || clause1,
      secMidBeat: secMid?.shortBeat || clause2,
      secEndBeat: secFinale?.shortBeat || clause3,
      aleg1Label,
      aleg2Label,
      char1,
      char2,
      motif1,
      motif2,
      termA,
      termB,
      termC
    });

    for (const sec of sections) {
      sec.lines = sec.lines.map((line) => polishPortugueseVerse(line)).filter(Boolean);
    }
    const fullLyrics = this.formatSectionsToFullLyrics(sections);
    const mainRefrainSec = sections.find((s) => s.kind === 'refrao_principal') || sections[sections.length - 1];
    const primeiraSec = sections.find((s) => s.kind === 'primeira_parte') || sections[0];
    const refrain = `"${mainRefrainSec.lines.join(' / ')}"`;
    const highlightVerse = primeiraSec.lines.slice(0, 2).join(' / ');

    // Título único derivado diretamente do recorte da obra sobre o enredo
    const titleCandidates = [
      `${src.titleAnchor} — ${capitalizeFirst(shortenPhrase(sec1Title, 4, 28))}`,
      `No Rastro de ${capitalizeFirst(shortenPhrase(termA, 3, 24))}`,
      `${capitalizeFirst(shortenPhrase(aleg1Label, 4, 30))} em Canto`,
      `${capitalizeFirst(shortenPhrase(secMidTitle, 4, 30))}`,
      `A Voz de ${src.titleAnchor}`,
      `${capitalizeFirst(shortenPhrase(secEndTitle, 4, 30))}`
    ];
    const sambaTitle = polishPortugueseVerse(titleCandidates[partnershipIndex % titleCandidates.length]) || src.titleAnchor;

    const narrativeAngle = spec.buildAngleLabel(src);

    const referenceMap: SambaNarrativeReferenceMap = {
      themeAnchor: src.titleAnchor,
      synopsisHighlights: uniqueNonEmpty([clause1, clause2, clause3]).slice(0, 3),
      scriptSectorsUsed: uniqueNonEmpty([
        secOpening ? `Setor ${secOpening.sectorNumber}: ${secOpening.cleanTitle}` : '',
        secMid && secMid.sectorNumber !== secOpening?.sectorNumber
          ? `Setor ${secMid.sectorNumber}: ${secMid.cleanTitle}`
          : '',
        secFinale && secFinale.sectorNumber !== secMid?.sectorNumber
          ? `Setor ${secFinale.sectorNumber}: ${secFinale.cleanTitle}`
          : ''
      ]),
      alegoriasReferenced: uniqueNonEmpty([aleg1?.cleanName || '', aleg2?.cleanName || '']).slice(0, 2)
    };

    const narrativeAudit = this.auditLyricsAgainstEnredo(sections, enredo, script);

    const melodicDirection = `${spec.tonality}, com ${spec.cadenceNote}.`;
    const enredoConnectionNote = `Parte diretamente de "${src.titleAnchor}", articulando ${referenceMap.scriptSectorsUsed.length > 0 ? referenceMap.scriptSectorsUsed.join(' · ') : 'os eixos da sinopse'} com cobertura narrativa de ${narrativeAudit.overallCoverage}%.`;

    const verseDefense = sections.map((sec) => {
      const sample = sec.lines.slice(0, 2).join(' / ');
      switch (sec.kind) {
        case 'primeira_parte':
          return {
            versoOuEstrofe: sample,
            explicacao: `Primeira Parte: inaugura o enredo "${src.enredoTitle}" a partir de "${sec1Title}" e dos primeiros movimentos da sinopse ("${shortenPhrase(clause1, 8, 52)}").`
          };
        case 'refrao_meio':
          return {
            versoOuEstrofe: sample,
            explicacao: `Refrão do Meio: concentra a virada dramática em torno de "${secMidTitle}" e do eixo temático "${termA}".`
          };
        case 'segunda_parte':
          return {
            versoOuEstrofe: sample,
            explicacao: `Segunda Parte: desenvolve "${secLateTitle}" e as imagens de "${aleg2Label}" até a culminância de "${secEndTitle}".`
          };
        case 'refrao_principal':
        default:
          return {
            versoOuEstrofe: sample,
            explicacao: `Refrão Principal (Cabeça): sintetiza a tese de "${src.enredoTitle}" no canto da ${src.schoolShortName} rumo à ${src.venueShortName}.`
          };
      }
    });

    return {
      title: sambaTitle,
      styleProfile: spec.styleProfile,
      styleLabel: spec.styleLabel,
      narrativeAngle,
      sections,
      fullLyrics,
      refrain,
      highlightVerse,
      melodicDirection,
      enredoConnectionNote,
      referenceMap,
      narrativeAudit,
      verseDefense
    };
  }

  /**
   * Constrói estrofes 100% ancoradas no texto real do enredo, sinopse e setores do roteiro.
   * Não contém alusivo (apenas 1ª Parte, Refrão do Meio, 2ª Parte e Refrão Principal).
   */
  private static buildOriginalSections(params: {
    spec: NarrativeAngleSpec;
    src: ExtractedNarrativeSource;
    clause1: string;
    clause2: string;
    clause3: string;
    clause4: string;
    sec1Title: string;
    sec2Title: string;
    secMidTitle: string;
    secLateTitle: string;
    secEndTitle: string;
    secOpeningBeat: string;
    secMidBeat: string;
    secEndBeat: string;
    aleg1Label: string;
    aleg2Label: string;
    char1: string;
    char2: string;
    motif1: string;
    motif2: string;
    termA: string;
    termB: string;
    termC: string;
  }): SambaLyricSection[] {
    const {
      spec,
      src,
      clause1,
      clause2,
      clause3,
      clause4,
      sec1Title,
      sec2Title,
      secMidTitle,
      secLateTitle,
      secEndTitle,
      secOpeningBeat,
      secMidBeat,
      secEndBeat,
      aleg1Label,
      aleg2Label,
      char1,
      char2,
      motif1,
      motif2,
      termA,
      termB,
      termC
    } = params;

    const anchorUp = src.titleAnchor.toUpperCase();
    const schoolUp = src.schoolShortName.toUpperCase();
    const venueUp = src.venueShortName.toUpperCase();
    const sec1Up = shortenPhrase(sec1Title, 5, 36).toUpperCase();
    const secMidUp = shortenPhrase(secMidTitle, 5, 36).toUpperCase();
    const secEndUp = shortenPhrase(secEndTitle, 5, 36).toUpperCase();
    const termAUp = termA.toUpperCase();
    const termBUp = termB.toUpperCase();

    switch (spec.id) {
      case 'cronica_roteiro':
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Começa a história em ${lowerFirstIfNotProper(sec1Title)}`,
              `Onde ${lowerFirstIfNotProper(shortenPhrase(secOpeningBeat, 9, 56))}`,
              `Na linha da sinopse, ${lowerFirstIfNotProper(shortenPhrase(clause1, 8, 52))}`,
              `E ${lowerFirstIfNotProper(char1)} abre o caminho do enredo`,
              `Segue o cortejo por ${lowerFirstIfNotProper(sec2Title)}`,
              `Trazendo ${lowerFirstIfNotProper(aleg1Label)} à luz da memória`,
              `Cada ala revela o sentido de ${lowerFirstIfNotProper(termA)}`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `VIRA A PÁGINA EM ${secMidUp}`,
              `O ENREDO GANHA VOZ E DIREÇÃO`,
              `DO ${sec1Up} AO CORAÇÃO DA HISTÓRIA`,
              `${anchorUp} PULSA EM CADA CORAÇÃO!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Avança o relato por ${lowerFirstIfNotProper(secLateTitle)}`,
              `Mostrando ${lowerFirstIfNotProper(shortenPhrase(clause2, 9, 54))}`,
              `Brilha ${lowerFirstIfNotProper(aleg2Label)} diante do olhar`,
              `Com ${lowerFirstIfNotProper(char2)} e ${lowerFirstIfNotProper(motif2)} a se transformar`,
              `Até que ${lowerFirstIfNotProper(secEndTitle)} sela a jornada`,
              `Onde ${lowerFirstIfNotProper(shortenPhrase(secEndBeat, 9, 54))}`,
              `Do primeiro setor ao desfecho, a verdade cantada`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `${anchorUp} É O ENREDO QUE A ${schoolUp} VAI CONTAR`,
              `DE ${sec1Up} ATÉ ${secEndUp}`,
              `NA ${venueUp} O CANTO FAZ A HISTÓRIA BRILHAR`,
              `É ${termAUp} NO PAVILHÃO DE ${src.schoolNeighborhood.toUpperCase()}!`
            ]
          }
        ];

      case 'voz_sinopse':
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `${capitalizeFirst(shortenPhrase(clause1, 9, 56))}`,
              `Assim desperta a saga de ${src.titleAnchor}`,
              `Na força de ${lowerFirstIfNotProper(char1)} que não se apagou`,
              `Entre ${lowerFirstIfNotProper(motif1)} e o chamado de ${lowerFirstIfNotProper(sec1Title)}`,
              `Vem de longe a marca de ${lowerFirstIfNotProper(termA)}`,
              `Ecoando ${lowerFirstIfNotProper(shortenPhrase(clause4, 8, 52))}`,
              `Raiz que sustenta o enredo no pé do tambor`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `ESCUTA O CHAMADO DE ${termAUp}`,
              `QUE EM ${secMidUp} VEM REVELAR`,
              `A VERDADE QUE A SINOPSE GUARDOU`,
              `PRA ${schoolUp} CANTAR NA AVENIDA!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Quando o cortejo alcança ${lowerFirstIfNotProper(secMidTitle)}`,
              `${capitalizeFirst(shortenPhrase(secMidBeat, 9, 54))}`,
              `${capitalizeFirst(char2)} ergue o sinal de ${lowerFirstIfNotProper(termB)}`,
              `Enquanto ${lowerFirstIfNotProper(aleg2Label)} cruza a pista inteira`,
              `E no encontro final com ${lowerFirstIfNotProper(secEndTitle)}`,
              `${capitalizeFirst(shortenPhrase(clause3, 9, 54))}`,
              `A história inteira floresce na nossa bandeira`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `${anchorUp}, TUA HISTÓRIA É MEU CHÃO`,
              `NA VOZ DE ${src.schoolNeighborhood.toUpperCase()} VAI ECOAR`,
              `COM ${termBUp} E RAIZ NO MEU PAVILHÃO`,
              `A ${schoolUp} FAZ ${secEndUp} TRIUNFAR!`
            ]
          }
        ];

      case 'imagens_alegorias':
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Desenha-se no ar ${lowerFirstIfNotProper(aleg1Label)}`,
              `Abrindo o livro vivo de ${src.titleAnchor}`,
              `Em cada detalhe de ${lowerFirstIfNotProper(sec1Title)}`,
              `Reluz ${lowerFirstIfNotProper(motif1)} no traço da criação`,
              `${capitalizeFirst(shortenPhrase(clause1, 9, 54))}`,
              `E sob a luz de ${lowerFirstIfNotProper(sec2Title)}`,
              `O enredo se faz poesia na palma da mão`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `NUM QUADRO DE LUZ, ${anchorUp} SE REVELA`,
              `${shortenPhrase(aleg1Label, 4, 30).toUpperCase()} ILUMINA A PASSARELA`,
              `ENTRE ${termAUp} E ${termBUp} EM COR`,
              `O ENREDO SE TRANSFORMA EM ESPLENDOR!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `No espelho de ${lowerFirstIfNotProper(secLateTitle)}`,
              `Surge ${lowerFirstIfNotProper(aleg2Label)} bordando a visão`,
              `${capitalizeFirst(shortenPhrase(clause2, 9, 54))}`,
              `Onde ${lowerFirstIfNotProper(char2)} guarda o segredo de ${lowerFirstIfNotProper(termC)}`,
              `E quando desponta ${lowerFirstIfNotProper(secEndTitle)}`,
              `${capitalizeFirst(shortenPhrase(secEndBeat, 9, 54))}`,
              `Cada verso acompanha o brilho da apoteose`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `PINTA A ${venueUp} COM ${anchorUp}`,
              `FAZ DE ${secEndUp} NOSSA CONSAGRAÇÃO`,
              `${schoolUp} CANTA O ENREDO COM AMOR`,
              `ETERNIZANDO A ARTE NO MEU CORAÇÃO!`
            ]
          }
        ];

      case 'virada_dramatica':
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `Irrompe em cena a força de ${src.titleAnchor}`,
              `Trazendo ${lowerFirstIfNotProper(sec1Title)} no primeiro clamor`,
              `${capitalizeFirst(shortenPhrase(clause1, 9, 54))}`,
              `E ${lowerFirstIfNotProper(char1)} enfrenta o tempo sem recuar`,
              `No coração de ${lowerFirstIfNotProper(secMidTitle)}`,
              `A trama cresce em torno de ${lowerFirstIfNotProper(termA)}`,
              `Preparando o grito que vai arrepiar`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `SEGURA O COMPASSO QUE ${secMidUp} CHEGOU`,
              `NA FORÇA DE ${termAUp} A HISTÓRIA VIROU`,
              `QUEM CARREGA ${anchorUp} NO PEITO`,
              `FAZ O CHÃO DA ${venueUp} TREMER!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Rompe a avenida ${lowerFirstIfNotProper(aleg2Label)}`,
              `Anunciando ${lowerFirstIfNotProper(secLateTitle)} em coro vibrante`,
              `${capitalizeFirst(shortenPhrase(clause3, 9, 54))}`,
              `Com ${lowerFirstIfNotProper(motif2)} erguido diante da multidão`,
              `É hora de ${lowerFirstIfNotProper(secEndTitle)} brilhar`,
              `Cumprindo a promessa de ${lowerFirstIfNotProper(termB)}`,
              `Na explosão que consagra todo o enredo`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `EXPLODE ${venueUp}! É ${anchorUp} PASSANDO`,
              `A ${schoolUp} VEM COM ${secEndUp} ARRASTANDO`,
              `DE ${sec1Up} AO CLÍMAX FINAL`,
              `NOSSO ENREDO É GRITO DE CARNAVAL!`
            ]
          }
        ];

      case 'canto_direto':
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `A história de ${src.titleAnchor} começa aqui`,
              `Passando primeiro por ${lowerFirstIfNotProper(sec1Title)}`,
              `Lembra ${lowerFirstIfNotProper(shortenPhrase(clause1, 8, 50))}`,
              `Com ${lowerFirstIfNotProper(char1)} mostrando o valor de ${lowerFirstIfNotProper(termA)}`,
              `Logo adiante vem ${lowerFirstIfNotProper(sec2Title)}`,
              `Trazendo ${lowerFirstIfNotProper(motif1)} pro meio da pista`,
              `Pra todo mundo entender e cantar de cor`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `CANTA COMIGO ${anchorUp}`,
              `QUE EM ${secMidUp} O POVO SE ENCONTRA`,
              `COM ${termAUp} E ${termBUp} NA PALMA DA MÃO`,
              `O ENREDO BATE FORTE NO CORAÇÃO!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Olha chegando ${lowerFirstIfNotProper(aleg2Label)}`,
              `Contando ${lowerFirstIfNotProper(shortenPhrase(clause2, 8, 52))}`,
              `Em ${lowerFirstIfNotProper(secLateTitle)}, o sorriso se abre`,
              `Com ${lowerFirstIfNotProper(char2)} celebrando ${lowerFirstIfNotProper(termC)}`,
              `E no fechamento de ${lowerFirstIfNotProper(secEndTitle)}`,
              `${capitalizeFirst(shortenPhrase(clause3, 8, 52))}`,
              `A comunidade inteira assina o enredo na voz`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `SOLTA A VOZ, ${schoolUp}, PRA HISTÓRIA ECOAR`,
              `${anchorUp} VEIO PRA EMOCIONAR`,
              `DO ${sec1Up} ATÉ ${secEndUp}`,
              `É O ENREDO DE ${src.schoolNeighborhood.toUpperCase()} NA ${venueUp}!`
            ]
          }
        ];

      case 'leitura_autoral':
      default:
        return [
          {
            label: 'Primeira Parte',
            kind: 'primeira_parte',
            lines: [
              `No pulso exato de ${src.titleAnchor}`,
              `${capitalizeFirst(sec1Title)} quebra o silêncio do tempo`,
              `Cruza ${lowerFirstIfNotProper(aleg1Label)} num traço de invenção`,
              `Traduzindo ${lowerFirstIfNotProper(shortenPhrase(clause1, 8, 52))}`,
              `Entre ${lowerFirstIfNotProper(termA)} e ${lowerFirstIfNotProper(motif1)}`,
              `${capitalizeFirst(shortenPhrase(secOpeningBeat, 8, 52))}`,
              `O roteiro vira síncopa no coração da bateria`
            ]
          },
          {
            label: 'Refrão do Meio (Bis)',
            kind: 'refrao_meio',
            isBis: true,
            lines: [
              `VIRA A BOSSA EM ${secMidUp}`,
              `FAZ ${termAUp} RESSOAR NO TAMBOR`,
              `${anchorUp} REESCREVE A MEMÓRIA`,
              `NO COMPASSO OUSADO DESSA HISTÓRIA!`
            ]
          },
          {
            label: 'Segunda Parte',
            kind: 'segunda_parte',
            lines: [
              `Gira a perspectiva em ${lowerFirstIfNotProper(secLateTitle)}`,
              `Onde ${lowerFirstIfNotProper(shortenPhrase(clause2, 8, 52))}`,
              `${capitalizeFirst(char2)} projeta ${lowerFirstIfNotProper(motif2)} no ar`,
              `E ${lowerFirstIfNotProper(aleg2Label)} abre passagem pro novo`,
              `Até a síntese final de ${lowerFirstIfNotProper(secEndTitle)}`,
              `${capitalizeFirst(shortenPhrase(secEndBeat, 8, 52))}`,
              `Provando que a vanguarda também narra o enredo inteiro`
            ]
          },
          {
            label: 'Refrão Principal — Cabeça (Bis)',
            kind: 'refrao_principal',
            isBis: true,
            lines: [
              `NO RITMO DE ${anchorUp}, A ${schoolUp} VAI VIRAR`,
              `${secEndUp} FAZ A ${venueUp} ARREPIAR`,
              `COM ${termBUp} E CORAGEM NO MEU PAVILHÃO`,
              `É O ENREDO REINVENTADO EM FORMA DE CANÇÃO!`
            ]
          }
        ];
    }
  }

  /**
   * Formata blocos estruturados no texto completo usado em exibição e no Livro Abre-Alas.
   */
  public static formatSectionsToFullLyrics(sections: SambaLyricSection[]): string {
    return sections
      .filter((sec) => sec.kind !== 'abertura')
      .map((sec) => `[${sec.label}]\n${sec.lines.join('\n')}`)
      .join('\n\n');
  }

  /**
   * Audita qualquer letra (concorrente, autoral ou adaptada pós-escolha) contra o
   * Tema do Enredo, a Sinopse oficial e os Setores do Roteiro do Desfile.
   */
  public static auditLyricsAgainstEnredo(
    lyricsOrSections: string | SambaLyricSection[],
    enredo: Enredo,
    script?: ParadeScript | null
  ): SambaNarrativeAudit {
    const rawLyrics = Array.isArray(lyricsOrSections)
      ? lyricsOrSections
          .filter((s) => s.kind !== 'abertura')
          .map((s) => s.lines.join(' '))
          .join('\n')
      : lyricsOrSections;

    const normLyrics = normalizeText(rawLyrics);
    const titleTokens = extractSignificantTokens(enredo.title || '');
    const synopsisTokens = extractSignificantTokens(enredo.synopsis || script?.synopsis || '').slice(0, 14);

    // 1. Cobertura do Tema (Título do Enredo)
    const matchedTitleTokens = titleTokens.filter((t) => normLyrics.includes(t));
    const themeScore = titleTokens.length > 0
      ? Math.min(100, Math.round((matchedTitleTokens.length / Math.max(1, Math.min(titleTokens.length, 4))) * 100))
      : 78;

    // 2. Cobertura da Sinopse
    const coveredSynopsisTerms: string[] = [];
    const missingSynopsisTerms: string[] = [];
    const targetSynopsisTerms = synopsisTokens.slice(0, 10);

    for (const term of targetSynopsisTerms) {
      if (normLyrics.includes(term)) {
        coveredSynopsisTerms.push(term);
      } else {
        missingSynopsisTerms.push(term);
      }
    }

    const synopsisScore = targetSynopsisTerms.length > 0
      ? Math.min(100, Math.round((coveredSynopsisTerms.length / Math.min(targetSynopsisTerms.length, 6)) * 100))
      : themeScore;

    // 3. Cobertura dos Setores do Roteiro
    const sectors = script?.setores || [];
    const coveredSectors: SambaNarrativeAudit['coveredSectors'] = [];
    const missingSectors: SambaNarrativeAudit['missingSectors'] = [];

    for (const sec of sectors) {
      const cleanTitle = stripSectorPrefix(sec.title) || sec.title;
      const summary = cleanWhitespace(sec.resumoConceitual || sec.themeSynopsis || '');
      const sectorTokens = extractSignificantTokens(`${cleanTitle} ${summary}`).slice(0, 8);
      const matched = sectorTokens.filter((t) => normLyrics.includes(t));

      if (matched.length > 0) {
        coveredSectors.push({
          sectorNumber: sec.sectorNumber,
          title: cleanTitle,
          matchedTerms: matched.slice(0, 4)
        });
      } else {
        missingSectors.push({
          sectorNumber: sec.sectorNumber,
          title: cleanTitle,
          summary: shortenPhrase(summary || cleanTitle, 12, 78)
        });
      }
    }

    const scriptScore = sectors.length > 0
      ? Math.min(100, Math.round((coveredSectors.length / sectors.length) * 100))
      : Math.round(themeScore * 0.5 + synopsisScore * 0.5);

    const overallCoverage = Math.min(
      100,
      Math.max(12, Math.round(themeScore * 0.30 + synopsisScore * 0.35 + scriptScore * 0.35))
    );

    let verdictNote = '';
    if (overallCoverage >= 85) {
      verdictNote = 'Fidelidade exemplar: a letra narra o tema, a sinopse e percorre os setores-chave do roteiro com clareza para os jurados de Enredo e Samba-Enredo.';
    } else if (overallCoverage >= 68) {
      verdictNote = missingSectors.length > 0
        ? `Boa adesão ao enredo, mas ${missingSectors.length} setor(es) do roteiro ainda podem ganhar menção direta em adaptação pós-escolha.`
        : 'Boa leitura da sinopse; pequenos ajustes de vocabulário podem elevar ainda mais a clareza narrativa.';
    } else {
      verdictNote = 'Atenção da direção de carnaval: há lacunas importantes entre a letra atual, a sinopse e os setores do roteiro — recomenda-se adaptação cirúrgica antes da avenida.';
    }

    return {
      overallCoverage,
      themeScore,
      synopsisScore,
      scriptScore,
      coveredSectors,
      missingSectors,
      coveredSynopsisTerms,
      missingSynopsisTerms,
      verdictNote
    };
  }

  /**
   * Gera uma adaptação original direcionada para uma estrofe específica do samba já escolhido,
   * incorporando setores do roteiro ou elementos da sinopse que ainda estejam descobertos.
   */
  public static generateTargetedSectionAdaptation(params: {
    school: School;
    enredo: Enredo;
    script: ParadeScript | null;
    currentSections: SambaLyricSection[];
    targetKind: Exclude<SambaLyricSection['kind'], 'abertura'>;
    focusSectorNumber?: number;
    focusSynopsisTerm?: string;
  }): {
    adaptedLines: string[];
    explanation: string;
  } {
    const { school, enredo, script, currentSections, targetKind, focusSectorNumber, focusSynopsisTerm } = params;
    const src = this.extractNarrativeSource(school, enredo, script);
    const currentAudit = this.auditLyricsAgainstEnredo(currentSections, enredo, script);
    const existingSection = currentSections.find((s) => s.kind === targetKind);

    // Escolhe o setor alvo (explícito ou o primeiro faltante)
    const targetSector =
      (focusSectorNumber !== undefined
        ? src.sectors.find((s) => s.sectorNumber === focusSectorNumber)
        : undefined) ||
      (currentAudit.missingSectors[0]
        ? src.sectors.find((s) => s.sectorNumber === currentAudit.missingSectors[0].sectorNumber)
        : undefined) ||
      (targetKind === 'primeira_parte'
        ? src.sectors[0]
        : targetKind === 'segunda_parte'
        ? src.sectors[src.sectors.length - 1]
        : src.sectors[Math.floor(src.sectors.length / 2)]);

    const targetTerm =
      focusSynopsisTerm ||
      currentAudit.missingSynopsisTerms[0] ||
      src.synopsisKeyTerms[0] ||
      src.titleAnchor;

    const targetTerm2 =
      currentAudit.missingSynopsisTerms.find((t) => t !== targetTerm) ||
      src.synopsisKeyTerms[1] ||
      src.titleAnchor;

    const sectorTitle = targetSector?.cleanTitle || src.titleAnchor;
    const sectorBeat = targetSector?.shortBeat || src.synopsisClauses[0] || src.titleAnchor;
    const relatedAlegoria =
      (targetSector
        ? src.alegorias.find((a) => a.sectorNumber === targetSector.sectorNumber)
        : undefined) || src.alegorias[0];

    const keepPrefix = existingSection?.lines.slice(0, 2) || [];

    if (targetKind === 'primeira_parte') {
      const lines = [
        `Na abertura do enredo de ${src.titleAnchor}`,
        `${capitalizeFirst(sectorTitle)} acende a narrativa da avenida`,
        `${capitalizeFirst(shortenPhrase(sectorBeat, 9, 54))}`,
        `Revelando ${lowerFirstIfNotProper(targetTerm)} na essência da sinopse`,
        relatedAlegoria
          ? `Com ${lowerFirstIfNotProper(relatedAlegoria.cleanName)} conduzindo o primeiro olhar`
          : `Unindo ${lowerFirstIfNotProper(targetTerm)} e ${lowerFirstIfNotProper(targetTerm2)} num só clamor`,
        keepPrefix[1] && !normalizeText(keepPrefix[1]).includes(normalizeText(sectorTitle))
          ? keepPrefix[1]
          : `Cada verso sustenta a verdade do nosso roteiro`,
        `E prepara o canto que vai emocionar a ${src.venueShortName}`
      ];
      return {
        adaptedLines: lines.map((line) => polishPortugueseVerse(line)).filter(Boolean),
        explanation: `1ª Parte adaptada para ancorar "${src.titleAnchor}", o setor "${sectorTitle}" e o elemento "${targetTerm}" da sinopse.`
      };
    }

    if (targetKind === 'refrao_meio') {
      const lines = [
        `ECOA ${sectorTitle.toUpperCase()} NO COMPASSO DO ENREDO`,
        `${targetTerm.toUpperCase()} E ${targetTerm2.toUpperCase()} BRILHAM SEM SEGREDO`,
        `A SINOPSE SE FAZ CANTO NA PALMA DA MÃO`,
        `${src.titleAnchor.toUpperCase()} PULSA NO MEU CORAÇÃO!`
      ];
      return {
        adaptedLines: lines.map((line) => polishPortugueseVerse(line)).filter(Boolean),
        explanation: `Refrão do Meio lapidado para destacar "${sectorTitle}" e "${targetTerm}" na virada do desfile.`
      };
    }

    if (targetKind === 'segunda_parte') {
      const closingSector = src.sectors[src.sectors.length - 1];
      const closingTitle = closingSector?.cleanTitle || sectorTitle;
      const lines = [
        `Avança o cortejo por ${lowerFirstIfNotProper(sectorTitle)}`,
        `Mostrando ${lowerFirstIfNotProper(shortenPhrase(sectorBeat, 9, 54))}`,
        `A força de ${lowerFirstIfNotProper(targetTerm)} transforma a passarela`,
        relatedAlegoria
          ? `E ${lowerFirstIfNotProper(relatedAlegoria.cleanName)} ilumina o clímax do enredo`
          : `Celebrando ${lowerFirstIfNotProper(targetTerm2)} diante das arquibancadas`,
        `Rumo a ${lowerFirstIfNotProper(closingTitle)}, a história se completa`,
        `Com a sinopse inteira cantada em uníssono pela escola`,
        `Selando a apoteose de ${src.titleAnchor} na ${src.venueShortName}`
      ];
      return {
        adaptedLines: lines.map((line) => polishPortugueseVerse(line)).filter(Boolean),
        explanation: `2ª Parte adaptada para cobrir "${sectorTitle}", "${targetTerm}" e o fechamento em "${closingTitle}".`
      };
    }

    // refrao_principal
    const lines = [
      `${src.titleAnchor.toUpperCase()} É O GRITO QUE A ${src.schoolShortName.toUpperCase()} VAI LEVAR`,
      `COM ${targetTerm.toUpperCase()} E ${sectorTitle.toUpperCase()} A BRILHAR`,
      `NA ${src.venueShortName.toUpperCase()} A COMUNIDADE CANTA DE VERDADE`,
      `O ENREDO INTEIRO EM FORMA DE FELICIDADE!`
    ];
    return {
      adaptedLines: lines.map((line) => polishPortugueseVerse(line)).filter(Boolean),
      explanation: `Refrão Principal (Cabeça) ajustado para sintetizar "${src.titleAnchor}", "${sectorTitle}" e "${targetTerm}".`
    };
  }
}
