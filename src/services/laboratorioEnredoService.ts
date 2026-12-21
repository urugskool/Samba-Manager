import {
  Enredo,
  EnredoLabClassification,
  EnredoLabDirection,
  EnredoThemeType,
  LabMusicalDirectionId,
  LabNarrativeAxisId,
  LabPlasticLanguageId,
  LabStructuralAmbitionId,
  QuesitoId,
  School
} from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { isEnredoAnnounced } from './enredoLifecycleService';
import {
  HISTORICAL_CULTURAL_BONUS_PERCENT,
  isHistoricalEnredoTheme
} from './thematicSponsorService';

export interface LabStyleOption<TId extends string = string> {
  id: TId;
  label: string;
  tagline: string;
  description: string;
  costMultiplierDelta: number; // e.g. +0.18 or -0.10
  scoreModifiers: Partial<Record<QuesitoId, number>>;
  scriptDirective: string;
  sambaDirective?: string;
  tradeoffNote: string;
}

export interface LabAuthorDraft {
  themeIdea: string;
  title: string;
  synopsis: string;
}

export interface LabQuesitoProjection {
  quesitoId: QuesitoId;
  label: string;
  currentRating: number;
  labDelta: number;
  projectedRating: number;
  currentNote: number; // 9.0 - 10.0
  projectedNote: number; // 9.0 - 10.0
  noteDelta: number;
}

export interface LabRivalComparisonRow {
  schoolId: string;
  schoolName: string;
  isPlayer: boolean;
  enredoIndex: number;
  plasticaIndex: number;
  chaoIndex: number;
  overallIndex: number;
  deltaVsPlayer: number;
  announcedThemeType?: string;
  announcedTitle?: string;
  sameThemeClash: boolean;
}

export interface LabExecutiveReport {
  classification: EnredoLabClassification;
  synopsisMetrics: {
    wordCount: number;
    paragraphCount: number;
    coherenceScore: number; // 0 - 100
    depthScore: number; // 0 - 100
    overallCraftScore: number; // 0 - 100
    verdictLabel: string;
  };
  quesitoProjections: LabQuesitoProjection[];
  labScoreImpact: Partial<Record<QuesitoId, number>>;
  projectedTotalScore: number; // out of 270.0
  currentTotalScore: number; // out of 270.0
  totalScoreDelta: number;
  qualityBoost: number; // 5 - 15
  estimatedCost: number;
  costMultiplier: number;
  budgetCoveragePct: number;
  carnavalescoSynergy: number; // 0 - 100
  staffSynergyNotes: { role: string; name: string; rating: number; impact: string }[];
  divisionAverage: {
    enredoIndex: number;
    plasticaIndex: number;
    chaoIndex: number;
    overallIndex: number;
  };
  playerMetrics: {
    enredoIndex: number;
    plasticaIndex: number;
    chaoIndex: number;
    overallIndex: number;
    rankInDivision: number;
    totalDivisionSchools: number;
  };
  rivalComparison: LabRivalComparisonRow[];
  originalityStatus: {
    isUniqueInDivision: boolean;
    clashingSchools: string[];
    enredoBonus: number;
    summary: string;
  };
  sponsorshipAlert?: string;
}

export const LAB_PLASTIC_OPTIONS: LabStyleOption<LabPlasticLanguageId>[] = [
  {
    id: 'barroco_monumental',
    label: 'Barroco & Monumental',
    tagline: 'Carros imponentes, luxo clássico e volumetria máxima',
    description:
      'Prioriza esculturas de grande porte, acabamentos dourados, iluminação cênica pesada e impacto imediato nas cabines de Alegorias e Fantasias.',
    costMultiplierDelta: 0.22,
    scoreModifiers: {
      alegorias: 1.8,
      fantasias: 1.3,
      comissaoDeFrente: 0.4,
      evolucao: -0.4
    },
    scriptDirective:
      'estética barroco-monumental com ferragens de grande altura, douração artesanal, volumes escultóricos imponentes e luxo cênico clássico',
    tradeoffNote: '+22% no custo de barracão · exige atenção à evolução'
  },
  {
    id: 'vanguarda_cenica',
    label: 'Vanguarda & Teatro Cênico',
    tagline: 'Truques visuais, narrativa dramática e leitura contemporânea',
    description:
      'Aposta em soluções cenográficas ousadas, efeitos de transformação na Comissão de Frente e alegorias narrativas de forte assinatura autoral.',
    costMultiplierDelta: 0.14,
    scoreModifiers: {
      comissaoDeFrente: 1.8,
      enredo: 1.2,
      alegorias: 0.9,
      fantasias: 0.5,
      harmonia: -0.3
    },
    scriptDirective:
      'estética de vanguarda teatral com soluções cênicas contemporâneas, jogos de luz, mecanismos de transformação e composição dramática',
    tradeoffNote: '+14% no custo · pode exigir adaptação no canto popular'
  },
  {
    id: 'raiz_artesanal',
    label: 'Raiz Orgânica & Artesanal',
    tagline: 'Texturas naturais, bordados de ateliê e identidade de terreiro',
    description:
      'Valoriza palha, fibras, tecidos nobres trabalhados à mão, símbolos profundos e leitura cristalina da pesquisa sem depender de gigantismo.',
    costMultiplierDelta: -0.08,
    scoreModifiers: {
      fantasias: 1.5,
      enredo: 1.3,
      harmonia: 0.8,
      alegorias: 0.3
    },
    scriptDirective:
      'estética artesanal de matriz orgânica com bordados manuais, texturas naturais, simbologia ancestral apurada e acabamento minucioso',
    tradeoffNote: '-8% no custo de barracão · excelente leitura de Fantasias e Enredo'
  },
  {
    id: 'popular_solar',
    label: 'Popular, Leve & Solar',
    tagline: 'Fantasias leves para brincar na pista e explosão cromática',
    description:
      'Desenha um cortejo ágil, colorido e confortável para o componente cantar e evoluir com folga, reduzindo risco de estouro de tempo ou buracos.',
    costMultiplierDelta: -0.12,
    scoreModifiers: {
      evolucao: 1.6,
      harmonia: 1.2,
      fantasias: 0.8,
      alegorias: -0.3
    },
    scriptDirective:
      'estética solar, leve e comunicativa com paleta vibrante, fantasias confortáveis de alta mobilidade e plasticidade de fácil leitura popular',
    tradeoffNote: '-12% no custo · máximo ganho de chão, leve perda em gigantismo alegórico'
  }
];

export const LAB_NARRATIVE_OPTIONS: LabStyleOption<LabNarrativeAxisId>[] = [
  {
    id: 'fidelidade_documental',
    label: 'Fidelidade Documental',
    tagline: 'Roteiro rigoroso, cronologia clara e zero brecha na cabine',
    description:
      'Organiza cada setor como um capítulo preciso do Livro Abre-Alas, blindando o quesito Enredo diante dos jurados mais técnicos.',
    costMultiplierDelta: 0.06,
    scoreModifiers: {
      enredo: 1.8,
      alegorias: 0.5,
      sambaEnredo: 0.4,
      evolucao: -0.2
    },
    scriptDirective:
      'condução narrativa documental de alta precisão histórica e iconográfica, estruturando setores em capítulos de leitura rigorosa',
    tradeoffNote: 'Máxima segurança em Enredo · ritmo ligeiramente mais contido'
  },
  {
    id: 'lirismo_poetico',
    label: 'Lirismo Poético',
    tagline: 'Metáforas sensíveis, emoção e cadência envolvente',
    description:
      'Traduz o tema em imagens líricas e símbolos emocionais, abrindo caminho para um samba-enredo marcante e um bailado inesquecível do 1º Casal.',
    costMultiplierDelta: 0.0,
    scoreModifiers: {
      sambaEnredo: 1.4,
      enredo: 1.1,
      mestreSalaPortaBandeira: 1.0,
      fantasias: 0.5
    },
    scriptDirective:
      'condução narrativa lírico-poética baseada em metáforas visuais, simbolismo afetivo e elegância coreográfica',
    tradeoffNote: 'Custo neutro · equilibra Samba-Enredo, Enredo e 1º Casal'
  },
  {
    id: 'manifesto_critico',
    label: 'Manifesto & Provocação',
    tagline: 'Discurso contundente, impacto político-social e protagonismo',
    description:
      'Coloca a escola no centro do debate cultural da temporada com cenas cortantes, forte presença cênica e engajamento apaixonado da arquibancada.',
    costMultiplierDelta: 0.04,
    scoreModifiers: {
      enredo: 1.4,
      comissaoDeFrente: 1.2,
      harmonia: 0.8,
      mestreSalaPortaBandeira: -0.3
    },
    scriptDirective:
      'condução narrativa em tom de manifesto contundente, com contrastes simbólicos fortes e encenação de forte impacto social',
    tradeoffNote: 'Alto impacto em Enredo e Comissão · exige cuidado com o rigor clássico do Casal'
  },
  {
    id: 'rito_espetaculo',
    label: 'Rito & Espetáculo de Avenida',
    tagline: 'Clímax crescente pensado para arrebatar o público',
    description:
      'Estrutura o enredo em atos crescentes de catarse, sincronizando bateria, alas e elementos cênicos para levantar o público do Setor 1 à Apoteose.',
    costMultiplierDelta: 0.08,
    scoreModifiers: {
      comissaoDeFrente: 1.1,
      harmonia: 1.0,
      evolucao: 0.9,
      bateria: 0.6
    },
    scriptDirective:
      'condução narrativa ritualística em crescendo dramático, pensada para catarse coletiva e impacto cênico contínuo na avenida',
    tradeoffNote: '+8% no custo · eleva o conjunto de chão e espetáculo'
  }
];

export const LAB_STRUCTURAL_OPTIONS: LabStyleOption<LabStructuralAmbitionId>[] = [
  {
    id: 'enxuto_direto',
    label: 'Enxuto & Direto',
    tagline: '4 setores bem amarrados, controle financeiro e pista fluida',
    description:
      'Reduz excesso de elementos para concentrar qualidade no essencial, preservando caixa do barracão e garantindo fluidez impecável.',
    costMultiplierDelta: -0.15,
    scoreModifiers: {
      evolucao: 1.1,
      harmonia: 0.7,
      alegorias: -0.5
    },
    scriptDirective:
      'estrutura enxuta e coesa, priorizando clareza visual imediata, acabamento limpo e deslocamento fluido',
    tradeoffNote: '-15% no custo total · menor impacto monumental em Alegorias'
  },
  {
    id: 'equilibrado',
    label: 'Arquitetura Equilibrada',
    tagline: 'Equilíbrio entre impacto visual, leitura de enredo e caixa',
    description:
      'Distribui investimento de forma homogênea entre alegorias, fantasias e chão, entregando um desfile competitivo sem sufocar as finanças.',
    costMultiplierDelta: 0.0,
    scoreModifiers: {
      enredo: 0.6,
      alegorias: 0.6,
      fantasias: 0.6,
      evolucao: 0.4
    },
    scriptDirective:
      'arquitetura equilibrada entre narrativa, acabamento plástico e fluidez de pista',
    tradeoffNote: 'Custo padrão · sem penalidades em nenhum quesito'
  },
  {
    id: 'epico_monumental',
    label: 'Épico Monumental',
    tagline: 'Aposta máxima em grandiosidade para brigar pelo título',
    description:
      'Expande a escala cenográfica ao limite do regulamento para buscar gabarito nos quesitos plásticos, assumindo custo elevado e maior exigência de evolução.',
    costMultiplierDelta: 0.2,
    scoreModifiers: {
      alegorias: 1.6,
      enredo: 1.2,
      fantasias: 1.0,
      evolucao: -0.8
    },
    scriptDirective:
      'escala épica monumental de grande porte, com múltiplos planos cenográficos e riqueza extrema de composição',
    tradeoffNote: '+20% no custo · penaliza Evolução se os ensaios estiverem fracos'
  }
];

export const LAB_MUSICAL_OPTIONS: LabStyleOption<LabMusicalDirectionId>[] = [
  {
    id: 'cadencia_terreiro',
    label: 'Cadência de Terreiro',
    tagline: 'Balanço tradicional, versos fortes e bateria assentada',
    description:
      'Orienta a ala de compositores a buscar um samba de raiz, com divisão rítmica limpa para o mestre de bateria e canto firme da comunidade.',
    costMultiplierDelta: 0.0,
    scoreModifiers: {
      bateria: 1.2,
      sambaEnredo: 1.1,
      harmonia: 0.8,
      evolucao: 0.3
    },
    scriptDirective: 'pulso cadenciado de terreiro valorizando a integração entre ala de baianas, bateria e canto tradicional',
    sambaDirective: 'raiz',
    tradeoffNote: 'Fortalece Bateria, Samba-Enredo e Harmonia na disputa de quadra'
  },
  {
    id: 'explosao_arquibancada',
    label: 'Explosão de Arquibancada',
    tagline: 'Refrão avassalador, canto fácil e empolgação máxima',
    description:
      'Direciona a disputa de samba para obras de comunicação instantânea, refrões de cabeça explosivos e máxima energia de pista.',
    costMultiplierDelta: 0.0,
    scoreModifiers: {
      harmonia: 1.5,
      evolucao: 1.1,
      bateria: 0.7,
      sambaEnredo: 0.4
    },
    scriptDirective: 'energia vibrante de arquibancada com clímax populares em cada setor',
    sambaDirective: 'explosao',
    tradeoffNote: 'Impulsiona Harmonia e Evolução · favorece sambas populares e explosivos'
  },
  {
    id: 'melodia_lirica',
    label: 'Melodia Lírica & Clássica',
    tagline: 'Curva melódica rica, poesia apurada e sofisticação musical',
    description:
      'Pede aos compositores passagens melódicas elaboradas e letra poética rigorosamente fiel à sinopse, encantando o júri técnico de Samba-Enredo.',
    costMultiplierDelta: 0.0,
    scoreModifiers: {
      sambaEnredo: 1.7,
      enredo: 0.7,
      mestreSalaPortaBandeira: 0.6,
      bateria: -0.2
    },
    scriptDirective: 'ambiência lírica e sofisticada que valoriza a letra poética e a apresentação do 1º Casal',
    sambaDirective: 'poetico',
    tradeoffNote: 'Máximo bônus em Samba-Enredo · exige atenção às bossas da bateria'
  },
  {
    id: 'bossa_ousadia',
    label: 'Bossa & Ousadia Rítmica',
    tagline: 'Paradinhas arrojadas, subidas inesperadas e impacto rítmico',
    description:
      'Abre espaço para convenções ousadas de bateria e desenhos melódicos modernos que chamam atenção imediata das cabines.',
    costMultiplierDelta: 0.02,
    scoreModifiers: {
      bateria: 1.6,
      sambaEnredo: 0.9,
      comissaoDeFrente: 0.5,
      harmonia: -0.3
    },
    scriptDirective: 'ritmo arrojado com pausas dramáticas sincronizadas à Comissão de Frente e bateria',
    sambaDirective: 'vanguarda',
    tradeoffNote: 'Grande salto em Bateria · exige ensaios fortes para manter o canto coeso'
  }
];

export const DEFAULT_LAB_DIRECTION: EnredoLabDirection = {
  plasticLanguage: 'raiz_artesanal',
  narrativeAxis: 'lirismo_poetico',
  structuralAmbition: 'equilibrado',
  musicalDirection: 'cadencia_terreiro'
};

interface CategoryLexiconRule {
  category: EnredoThemeType;
  label: string;
  strongTerms: { pattern: RegExp; label: string; weight: number }[];
  secondaryTerms: { pattern: RegExp; label: string; weight: number }[];
  summaryTemplate: (signals: string[]) => string;
}

const CLASSIFICATION_RULES: CategoryLexiconRule[] = [
  {
    category: 'Religioso',
    label: 'Religioso',
    strongTerms: [
      { pattern: /\b(deus|jesus|cristo|messias|evangelho|b[ií]blia|sagrado|sacra|sacro)\b/i, label: 'sagrado/fé', weight: 4.2 },
      { pattern: /\b(igreja|catedral|bas[ií]lica|capela|santu[aá]rio|templo|altar|diocese)\b/i, label: 'templos e altares', weight: 4.0 },
      { pattern: /\b(romaria|prociss[aã]o|c[ií]rio|nazar[eé]|aparecida|f[aá]tima|bonfim|penha)\b/i, label: 'romarias e procissões', weight: 4.5 },
      { pattern: /\b(santo|santa|s[aã]o\s+[a-z\u00C0-\u017F]+|padroeir[oa]|milagre|milagres|profeta|ap[oó]stolo)\b/i, label: 'santos e milagres', weight: 4.0 },
      { pattern: /\b(religi[aã]o|religios[oa]|f[eé]|devo[cç][aã]o|devot[oa]s?|ora[cç][aã]o|prece|b[eê]n[cç][aã]o)\b/i, label: 'devoção e fé', weight: 3.6 },
      { pattern: /\b(espiritualidade|esp[ií]rito|alma|anjo|arcanjo|celestial|divino|divina|padre|frei|freira|monge|sincretismo)\b/i, label: 'espiritualidade', weight: 3.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(vela|incenso|ter[cç]o|ros[aá]rio|cruz|crucifixo|promessa|festa religiosa|missa|liturgia)\b/i, label: 'liturgia e promessas', weight: 2.5 },
      { pattern: /\b(c[eé]u|para[ií]so|perd[aã]o|esperan[cç]a|gra[cç]a|sagrada)\b/i, label: 'simbologia celestial', weight: 1.6 }
    ],
    summaryTemplate: (signals) =>
      `Obra classificada no eixo Religioso pela forte carga espiritual e devocional (${signals.slice(0, 3).join(', ')}). Gera forte comoção comunitária e excelente leitura em Baianas e Comissão de Frente.`
  },
  {
    category: 'Afro-Brasileiro',
    label: 'Afro-Brasileiro',
    strongTerms: [
      { pattern: /\b(orix[aá]s?|ogum|oxum|xang[oô]|ians[aã]|ox[oó]ssi|iemanj[aá]|oxalá|exu|obaluai[eê]|omolu|nan[aã]|loguned[eé])\b/i, label: 'orixás', weight: 5.0 },
      { pattern: /\b(candombl[eé]|umbanda|terreiro|ax[eé]|iorub[aá]|banto|jejes?|ketu|nag[oô]|atabaque|alab[eê])\b/i, label: 'matriz afro-religiosa', weight: 4.8 },
      { pattern: /\b(quilombo|palmares|zumbi|dandara|escravid[aã]o|aboli[cç][aã]o|di[aá]spora|tumbeiro|navio negreiro)\b/i, label: 'resistência quilombola', weight: 4.4 },
      { pattern: /\b([aá]frica|african[oa]s?|afro-?brasileir[oa]|ancestralidade negra|baob[aá]|kalunga|capoeira|jongo|maracatu)\b/i, label: 'ancestralidade africana', weight: 4.2 }
    ],
    secondaryTerms: [
      { pattern: /\b(tambor|batuque|couro|b[uú]zios|palha da costa|tias baianas|pequena [aá]frica|valongo)\b/i, label: 'elementos de terreiro', weight: 2.8 }
    ],
    summaryTemplate: (signals) =>
      `Obra enquadrada como Afro-Brasileiro pela presença marcante de matriz ancestral e simbologia diaspórica (${signals.slice(0, 3).join(', ')}). Potencializa Bateria, Baianas e identidade de chão.`
  },
  {
    category: 'Histórico',
    label: 'Histórico',
    strongTerms: [
      { pattern: /\b(hist[oó]ria|hist[oó]ric[oa]|s[eé]culo\s+[ivx\d]+|imp[eé]rio|imperial|monarquia|rep[uú]blica|col[oô]nia|colonial)\b/i, label: 'recorte histórico', weight: 4.5 },
      { pattern: /\b(revolu[cç][aã]o|independ[eê]ncia|inconfid[eê]ncia|guerra|batalha|revolta|conjura[cç][aã]o|proclama[cç][aã]o)\b/i, label: 'marcos e revoluções', weight: 4.4 },
      { pattern: /\b(rei|rainha|imperador|imperatriz|pr[ií]ncipe|princesa|dom\s+pedro|cortes|coroa|navega[cç][oõ]es|caravela|gale[aã]o)\b/i, label: 'realeza e navegações', weight: 3.8 },
      { pattern: /\b(antiguidade|civiliza[cç][aã]o|medieval|renascimento|barroco|bandeirantes|ciclo do ouro|era vargas|ditadura)\b/i, label: 'épocas e civilizações', weight: 4.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(mem[oó]ria|passado|cr[oô]nica|arquivo|documento|heran[cç]a|patrim[oô]nio|s[eé]culos|ancestral)\b/i, label: 'memória e legado', weight: 1.8 },
      { pattern: /\b(1[5-9]\d{2}|20[0-2]\d)\b/, label: 'datas históricas', weight: 2.2 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Histórico pela densidade documental e temporal (${signals.slice(0, 3).join(', ')}). Habilita bônus de +${HISTORICAL_CULTURAL_BONUS_PERCENT}% em patrocínios culturais e incentivos de lei de cultura.`
  },
  {
    category: 'Crítica Social',
    label: 'Crítica Social',
    strongTerms: [
      { pattern: /\b(desigualdade|injusti[cç]a|oprimid[oa]s?|opress[aã]o|corrup[cç][aã]o|mis[eé]ria|fome|pobreza|explora[cç][aã]o)\b/i, label: 'denúncia social', weight: 4.6 },
      { pattern: /\b(favela|periferia|sub[uú]rbio|morro|invis[ií]veis|marginais|exclu[ií]d[oa]s?|trabalhador(es)?|oper[aá]ri[oa]s?)\b/i, label: 'voz da periferia', weight: 4.1 },
      { pattern: /\b(protesto|manifesto|resist[eê]ncia|morda[cç]a|censura|luta social|direitos humanos|cidadania|preconceito|racismo)\b/i, label: 'manifesto e resistência', weight: 4.3 }
    ],
    secondaryTerms: [
      { pattern: /\b(sistema|poder|gan[aâ]ncia|hipocrisia|den[uú]ncia|grito|liberdade|dignidade)\b/i, label: 'tensão crítica', weight: 2.1 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Crítica Social pelo discurso incisivo e engajamento contemporâneo (${signals.slice(0, 3).join(', ')}). Forte repercussão na imprensa e alto impacto em Comissão de Frente.`
  },
  {
    category: 'Ambiental & Natureza',
    label: 'Ambiental & Natureza',
    strongTerms: [
      { pattern: /\b(amaz[oô]nia|floresta|mata atl[aâ]ntica|pantanal|cerrado|bioma|biodiversidade|ecologia|ambiental|sustentabilidade)\b/i, label: 'biomas e ecologia', weight: 4.8 },
      { pattern: /\b(ind[ií]genas?|paj[eé]|yanomami|tupi|guarani|povos origin[aá]rios|aldeia|xam[aã]|sama[uú]ma)\b/i, label: 'povos originários', weight: 4.3 },
      { pattern: /\b(natureza|fauna|flora|oceano|rios?|nascente|desmatamento|queimada|clima|planeta|m[aã]e terra|ecossistema)\b/i, label: 'defesa ambiental', weight: 3.8 }
    ],
    secondaryTerms: [
      { pattern: /\b([aá]gua|terra|vento|fogo|semente|[aá]rvore|p[aá]ssaro|on[cç]a|arara|verde|preserva[cç][aã]o)\b/i, label: 'elementos naturais', weight: 2.0 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Ambiental & Natureza pela centralidade ecológica e orgânica (${signals.slice(0, 3).join(', ')}). Permite paletas exuberantes e forte apelo visual em Alegorias.`
  },
  {
    category: 'Homenagem',
    label: 'Homenagem',
    strongTerms: [
      { pattern: /\b(homenagem|homenageia|biografia|trajet[oó]ria|vida e obra|tributo|legado de|mestre da|baluarte|patrono)\b/i, label: 'tributo biográfico', weight: 4.8 },
      { pattern: /\b(cantor[a]?|compositor[a]?|poeta|escritor[a]?|atriz|ator|pintor[a]?|escultor[a]?|craque|campe[aã]o|artista)\b/i, label: 'personalidade homenageada', weight: 3.5 }
    ],
    secondaryTerms: [
      { pattern: /\b(nascimento|inf[aâ]ncia|carreira|sucesso|aplausos|imortal|estrela|genialidade|obra)\b/i, label: 'arco biográfico', weight: 2.1 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Homenagem por centrar a narrativa na celebração de uma trajetória marcante (${signals.slice(0, 3).join(', ')}). Gera identificação imediata com o público e facilidade de canto.`
  },
  {
    category: 'Regional',
    label: 'Regional',
    strongTerms: [
      { pattern: /\b(sert[aã]o|nordeste|caatinga|canga[cç]o|lampi[aã]o|cordel|xilogravura|bahia|pernambuco|minas gerais|par[aá]|rio grande)\b/i, label: 'território regional', weight: 4.5 },
      { pattern: /\b(frevo|bai[aã]o|forr[oó]|carimb[oó]|bumba meu boi|vaqueiro|jangadeiro|ga[uú]cho|pantaneiro|ribeirinho|caipira)\b/i, label: 'tradições regionais', weight: 4.2 },
      { pattern: /\b(culin[aá]ria|feira livre|s[aã]o jo[aã]o|quadrilha|juazeiro|recife|olinda|salvador|bel[eé]m|ouro preto|parintins)\b/i, label: 'geografia cultural', weight: 3.8 }
    ],
    secondaryTerms: [
      { pattern: /\b(interior|ro[cç]a|estrada|fronteira|sotaque|povo do norte|povo do sul|mandacaru|sanfona)\b/i, label: 'cores locais', weight: 2.2 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Regional pela riqueza geográfica e cultural de um território específico (${signals.slice(0, 3).join(', ')}). Ótima matéria-prima para figurinos característicos e ritmos vibrantes.`
  },
  {
    category: 'Mitológico',
    label: 'Mitológico',
    strongTerms: [
      { pattern: /\b(mitologia|mitol[oó]gic[oa]|olimpo|deuses|deusa|tit[aã]s?|or[aá]culo|profecia|fara[oó]|egito antigo|n[oó]rdic[oa]|valhalla)\b/i, label: 'panteão e mitos', weight: 4.8 },
      { pattern: /\b(drag[aã]o|f[eê]nix|sereia|minotauro|medusa|pegaso|atl[aâ]ntida|alquimia|zod[ií]aco|astrologia|cosmos|constela[cç][aã]o)\b/i, label: 'seres e símbolos míticos', weight: 4.2 }
    ],
    secondaryTerms: [
      { pattern: /\b(mito|encantamento|portais|imortalidade|lenda antiga|sobrenatural|magia|mist[eé]rio)\b/i, label: 'universo mítico', weight: 2.3 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Mitológico pela construção simbólica de arquétipos e cosmologias (${signals.slice(0, 3).join(', ')}). Abre enorme liberdade escultórica e teatral no barracão.`
  },
  {
    category: 'Folclore & Lendas',
    label: 'Folclore & Lendas',
    strongTerms: [
      { pattern: /\b(folclore|folcl[oó]ric[oa]|lenda|lendas|curupira|iara|saci|boto|boitat[aá]|mula sem cabe[cç]a|cuca|caipora|lobisomem)\b/i, label: 'folclore e encantados', weight: 4.8 },
      { pattern: /\b(assombra[cç][aã]o|causos|encantado|encantada|m[aã]e d'[aá]gua|mapinguari|vit[oó]ria-?r[eé]gia|conto popular)\b/i, label: 'narrativa oral', weight: 4.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(fogueira|sertanejo|floresta encantada|mist[eé]rio|crendice|supersti[cç][aã]o|tradi[cç][aã]o oral)\b/i, label: 'imaginário popular', weight: 2.2 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Folclore & Lendas pelo mergulho no imaginário popular e na tradição oral (${signals.slice(0, 3).join(', ')}). Excelente gancho para alas criativas e alegorias narrativas.`
  },
  {
    category: 'Literário & Artes',
    label: 'Literário & Artes',
    strongTerms: [
      { pattern: /\b(literatura|romance|poesia|soneto|verso|livro|biblioteca|teatro|[oó]pera|cinema|pintura|escultura|museu|aquarela)\b/i, label: 'artes e letras', weight: 4.5 },
      { pattern: /\b(modernismo|barroco mineiro|armorial|surrealismo|impressionismo|bossa nova|mpb|serenata|bo[eê]mia|lapa|viol[aã]o)\b/i, label: 'movimentos artísticos', weight: 4.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(palco|tela|pincel|tinta|melodia|est[eé]tica|po[eé]tico|dramaturgia|can[cç][aã]o|autor)\b/i, label: 'linguagem artística', weight: 2.1 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Literário & Artes pela força poética e estética (${signals.slice(0, 3).join(', ')}). Eleva a qualidade lírica do Samba-Enredo e o refinamento das Fantasias.`
  },
  {
    category: 'Lúdico',
    label: 'Lúdico',
    strongTerms: [
      { pattern: /\b(circo|palha[cç]o|picadeiro|brinquedo|inf[aâ]ncia|carrossel|marionete|pierr[oô]|colombina|arlequim|faz de conta)\b/i, label: 'universo lúdico', weight: 4.8 },
      { pattern: /\b(sonho|sonhos|imagina[cç][aã]o|fantasia infantil|parque de divers[oõ]es|m[aá]gica|ilusionismo|bal[aã]o|pipa|brincadeira)\b/i, label: 'sonho e brincadeira', weight: 4.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(sorriso|alegria|cores|confete|serpentina|m[aá]scara|festa|divers[aã]o)\b/i, label: 'leveza festiva', weight: 2.0 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Lúdico pela leveza, imaginação e apelo afetivo (${signals.slice(0, 3).join(', ')}). Favorece fantasias leves, evolução solta e empatia imediata nas arquibancadas.`
  },
  {
    category: 'Ciência e Tecnologia',
    label: 'Ciência e Tecnologia',
    strongTerms: [
      { pattern: /\b(ci[eê]ncia|cient[ií]fic[oa]|tecnologia|futuro|futurista|rob[oô]|intelig[eê]ncia artificial|cibern[eé]tic[oa]|digital|algoritmo)\b/i, label: 'ciência e futuro', weight: 4.8 },
      { pattern: /\b(espa[cç]o|gal[aá]xia|astronomia|planeta|foguete|universo|eletricidade|inven[cç][aã]o|engrenagem|laborat[oó]rio|energia|qu[aâ]ntic[oa])\b/i, label: 'invenção e cosmos', weight: 4.2 }
    ],
    secondaryTerms: [
      { pattern: /\b(descoberta|m[aá]quina|tempo|progresso|luz|neon|metal|inova[cç][aã]o|conex[aã]o)\b/i, label: 'inovação tecnológica', weight: 2.2 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Ciência e Tecnologia pela abordagem inventiva e futurista (${signals.slice(0, 3).join(', ')}). Pede efeitos de iluminação marcantes e soluções arrojadas na Comissão de Frente.`
  },
  {
    category: 'Cultural',
    label: 'Cultural',
    strongTerms: [
      { pattern: /\b(cultura|cultural|carnaval|samba|festa popular|folia|identidade|brasilidade|tradi[cç][aã]o|povo brasileiro|costumes)\b/i, label: 'cultura brasileira', weight: 3.4 },
      { pattern: /\b(m[uú]sica|dan[cç]a|gastronomia|artesanato|esporte|futebol|rua|pra[cç]a|cotidiano|sub[uú]rbio carioca|rio de janeiro)\b/i, label: 'expressões populares', weight: 3.0 }
    ],
    secondaryTerms: [
      { pattern: /\b(celebra[cç][aã]o|encontro|ra[ií]zes|comunidade|paix[aã]o|alegria|cores do brasil)\b/i, label: 'celebração coletiva', weight: 1.8 }
    ],
    summaryTemplate: (signals) =>
      `Classificado como Cultural pela celebração ampla de expressões, costumes e identidade coletiva (${signals.slice(0, 3).join(', ') || 'brasilidade e festa popular'}). Equilibrado em todos os quesitos.`
  }
];

const QUESITO_LABELS: Record<QuesitoId, string> = {
  enredo: 'Enredo',
  alegorias: 'Alegorias',
  fantasias: 'Fantasias',
  sambaEnredo: 'Samba-Enredo',
  harmonia: 'Harmonia',
  bateria: 'Bateria',
  evolucao: 'Evolução',
  comissaoDeFrente: 'Comissão de Frente',
  mestreSalaPortaBandeira: '1º Casal MS/PB'
};

const ALL_QUESITOS: QuesitoId[] = [
  'enredo',
  'alegorias',
  'fantasias',
  'sambaEnredo',
  'harmonia',
  'bateria',
  'evolucao',
  'comissaoDeFrente',
  'mestreSalaPortaBandeira'
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

/**
 * Converte rating efetivo (50-105+) em projeção realista de nota de jurado (9.0 a 10.0)
 * alinhada à curva oficial do SimulationEngine.
 */
export function estimateJudgeNoteFromEffective(effectiveScore: number): number {
  if (effectiveScore >= 98) return 10.0;
  if (effectiveScore >= 93) return 9.9;
  if (effectiveScore >= 88) return 9.8;
  if (effectiveScore >= 83) return 9.7;
  if (effectiveScore >= 78) return 9.6;
  if (effectiveScore >= 73) return 9.5;
  if (effectiveScore >= 68) return 9.4;
  if (effectiveScore >= 63) return 9.3;
  if (effectiveScore >= 57) return 9.2;
  if (effectiveScore >= 52) return 9.1;
  return 9.0;
}

function getBaseEffectiveForQuesito(school: School, quesitoId: QuesitoId): number {
  const attr = school.attributes[quesitoId] || 82;
  let modifier = 0;

  if (quesitoId === 'bateria') {
    modifier += (school.staff.mestreBateria.rating - 85) * 0.18;
    modifier += (school.rehearsalLevel - 80) * 0.08;
  } else if (quesitoId === 'comissaoDeFrente') {
    modifier += (school.staff.coreografo.rating - 85) * 0.18;
    modifier += (school.rehearsalLevel - 80) * 0.08;
  } else if (quesitoId === 'evolucao' || quesitoId === 'harmonia') {
    modifier += (school.staff.harmonia.rating - 85) * 0.15;
    modifier += (school.rehearsalLevel - 80) * 0.12;
  } else if (quesitoId === 'enredo') {
    modifier += (school.staff.carnavalesco.rating - 85) * 0.15;
    if (school.currentEnredo) modifier += (school.currentEnredo.qualityBoost - 8) * 0.5;
  } else if (quesitoId === 'fantasias' || quesitoId === 'alegorias') {
    modifier += (school.staff.carnavalesco.rating - 85) * 0.15;
    modifier += (school.barracaoProgress - 80) * 0.18;
  } else if (quesitoId === 'sambaEnredo') {
    modifier += (school.staff.interprete.rating - 85) * 0.18;
    if (school.currentEnredo) modifier += (school.currentEnredo.qualityBoost - 8) * 0.3;
  } else if (quesitoId === 'mestreSalaPortaBandeira') {
    modifier += (school.staff.mestreSalaPortaBandeira.rating - 85) * 0.2;
    modifier += (school.rehearsalLevel - 80) * 0.08;
  }

  return attr + modifier;
}

function getDivisionBaseEnredoCost(division: School['division']): number {
  switch (division) {
    case 'especial':
      return 185000;
    case 'ouro':
      return 115000;
    case 'prata':
      return 62000;
    case 'bronze':
      return 38000;
    default:
      return 24000;
  }
}

export function getLabDirectionOptions(direction: EnredoLabDirection) {
  const plastic =
    LAB_PLASTIC_OPTIONS.find((o) => o.id === direction.plasticLanguage) || LAB_PLASTIC_OPTIONS[2];
  const narrative =
    LAB_NARRATIVE_OPTIONS.find((o) => o.id === direction.narrativeAxis) || LAB_NARRATIVE_OPTIONS[1];
  const structural =
    LAB_STRUCTURAL_OPTIONS.find((o) => o.id === direction.structuralAmbition) || LAB_STRUCTURAL_OPTIONS[1];
  const musical =
    LAB_MUSICAL_OPTIONS.find((o) => o.id === direction.musicalDirection) || LAB_MUSICAL_OPTIONS[0];
  return { plastic, narrative, structural, musical };
}

/**
 * Avalia qualidade estrutural e coerência do material autoral escrito pelo jogador
 * (sem alterar, substituir ou pré-programar o texto do jogador).
 */
export function evaluateAuthorialSynopsis(draft: LabAuthorDraft): {
  wordCount: number;
  paragraphCount: number;
  coherenceScore: number;
  depthScore: number;
  overallCraftScore: number;
  verdictLabel: string;
} {
  const themeClean = draft.themeIdea.trim();
  const titleClean = draft.title.trim();
  const synopsisClean = draft.synopsis.trim();

  const words = synopsisClean ? synopsisClean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const paragraphs = synopsisClean
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 12);
  const paragraphCount = Math.max(synopsisClean ? 1 : 0, paragraphs.length);

  // Coerência: termos significativos do tema e título ressoam na sinopse
  const stopWords = new Set([
    'para', 'como', 'sobre', 'entre', 'pelo', 'pela', 'com', 'sem', 'dos', 'das', 'que',
    'uma', 'uns', 'umas', 'nos', 'nas', 'seu', 'sua', 'seus', 'suas', 'mais', 'onde', 'todo', 'toda'
  ]);
  const extractTokens = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stopWords.has(w));

  const anchorTokens = Array.from(new Set([...extractTokens(themeClean), ...extractTokens(titleClean)]));
  const synopsisNorm = synopsisClean
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  let matchedAnchors = 0;
  for (const tk of anchorTokens) {
    if (synopsisNorm.includes(tk)) matchedAnchors += 1;
  }

  const coherenceRatio = anchorTokens.length > 0 ? matchedAnchors / Math.min(anchorTokens.length, 6) : 0.5;
  const coherenceScore = Math.round(clamp(54 + coherenceRatio * 44, 50, 98));

  // Profundidade: extensão equilibrada + variedade lexical + divisões de raciocínio
  const uniqueWords = new Set(extractTokens(synopsisClean));
  const lexicalRichness = wordCount > 0 ? uniqueWords.size / Math.max(wordCount * 0.45, 1) : 0;

  let lengthPoints = 40;
  if (wordCount >= 180) lengthPoints = 88;
  else if (wordCount >= 110) lengthPoints = 82;
  else if (wordCount >= 65) lengthPoints = 75;
  else if (wordCount >= 35) lengthPoints = 66;
  else if (wordCount >= 18) lengthPoints = 56;

  const structureBonus = paragraphCount >= 3 ? 8 : paragraphCount === 2 ? 4 : 0;
  const lexicalBonus = clamp(Math.round(lexicalRichness * 6), 0, 6);
  const depthScore = Math.round(clamp(lengthPoints + structureBonus + lexicalBonus, 45, 99));

  const overallCraftScore = Math.round(coherenceScore * 0.48 + depthScore * 0.52);

  let verdictLabel = 'Rascunho Inicial';
  if (overallCraftScore >= 88) verdictLabel = 'Sinopse de Nível Campeão';
  else if (overallCraftScore >= 78) verdictLabel = 'Sinopse Sólida e Competitiva';
  else if (overallCraftScore >= 68) verdictLabel = 'Boa Base Narrativa';
  else if (overallCraftScore >= 58) verdictLabel = 'Estrutura Enxuta';

  return {
    wordCount,
    paragraphCount,
    coherenceScore,
    depthScore,
    overallCraftScore,
    verdictLabel
  };
}

/**
 * Classifica o enredo SOMENTE APÓS tema, título e sinopse estarem prontos.
 * Nenhuma categoria é forçada ou pré-programada antes do jogador escrever sua obra.
 */
export function classifyFinishedEnredo(draft: LabAuthorDraft): EnredoLabClassification {
  const titleAndTheme = `${draft.themeIdea} ${draft.title}`;
  const fullText = `${draft.themeIdea}. ${draft.title}. ${draft.synopsis}`;

  const scores: {
    category: EnredoThemeType;
    score: number;
    signals: string[];
    rule: CategoryLexiconRule;
  }[] = [];

  for (const rule of CLASSIFICATION_RULES) {
    let score = 0;
    const matchedSignals: string[] = [];

    for (const term of rule.strongTerms) {
      const inHeader = term.pattern.test(titleAndTheme);
      const inBody = term.pattern.test(draft.synopsis);
      if (inHeader || inBody) {
        score += term.weight * (inHeader && inBody ? 1.45 : inHeader ? 1.25 : 1.0);
        if (!matchedSignals.includes(term.label)) matchedSignals.push(term.label);
      }
    }

    for (const term of rule.secondaryTerms) {
      if (term.pattern.test(fullText)) {
        score += term.weight;
        if (!matchedSignals.includes(term.label)) matchedSignals.push(term.label);
      }
    }

    scores.push({ category: rule.category, score, signals: matchedSignals, rule });
  }

  scores.sort((a, b) => b.score - a.score);

  const top = scores[0];
  const second = scores[1];

  // Fallback limpo para Cultural apenas se nenhum sinal específico apareceu
  const primary = top && top.score >= 1.8 ? top : scores.find((s) => s.category === 'Cultural') || top;
  const secondary =
    second && second.category !== primary.category && second.score >= 3.2 && second.score >= primary.score * 0.52
      ? second
      : undefined;

  const scoreGap = primary.score - (second ? second.score : 0);
  const rawConfidence =
    primary.score < 1.8
      ? 62
      : clamp(Math.round(64 + Math.min(22, primary.score * 1.9) + Math.min(12, scoreGap * 1.6)), 60, 98);

  const signals = Array.from(
    new Set([
      ...primary.signals,
      ...(secondary ? secondary.signals.slice(0, 2) : [])
    ])
  ).slice(0, 5);

  const isHistorical =
    isHistoricalEnredoTheme(String(primary.category)) ||
    Boolean(secondary && isHistoricalEnredoTheme(String(secondary.category)));

  return {
    primaryCategory: primary.category,
    secondaryCategory: secondary?.category,
    confidence: rawConfidence,
    detectedSignals: signals.length > 0 ? signals : ['expressão autoral livre'],
    isHistoricalSponsorEligible: isHistorical,
    classificationSummary: primary.rule.summaryTemplate(signals),
    classifiedAt: new Date().toISOString()
  };
}

function computeSchoolCompositeIndices(
  school: School,
  overrideAttributes?: Partial<Record<QuesitoId, number>>
): { enredoIndex: number; plasticaIndex: number; chaoIndex: number; overallIndex: number } {
  const getVal = (q: QuesitoId) => (school.attributes[q] || 80) + (overrideAttributes?.[q] || 0);
  const enredoIndex = round1(
    getVal('enredo') * 0.6 + getVal('sambaEnredo') * 0.4 + (school.staff.carnavalesco.rating - 82) * 0.12
  );
  const plasticaIndex = round1(
    (getVal('alegorias') + getVal('fantasias') + getVal('comissaoDeFrente')) / 3 +
      (school.barracaoProgress - 75) * 0.08
  );
  const chaoIndex = round1(
    (getVal('harmonia') + getVal('evolucao') + getVal('bateria') + getVal('mestreSalaPortaBandeira')) / 4 +
      (school.rehearsalLevel - 75) * 0.08
  );
  const overallIndex = round1(enredoIndex * 0.34 + plasticaIndex * 0.33 + chaoIndex * 0.33);
  return { enredoIndex, plasticaIndex, chaoIndex, overallIndex };
}

/**
 * Gera o relatório executivo enxuto com:
 * - Classificação pós-criação (Histórico, Religioso, etc.)
 * - Impacto real nas notas por quesito
 * - Comparativo numérico direto com os rivais da mesma divisão
 * - Impacto financeiro no Barracão e sinergia com a equipe
 */
export function buildLabExecutiveReport(
  school: School,
  draft: LabAuthorDraft,
  direction: EnredoLabDirection,
  allSchools: School[] = []
): LabExecutiveReport {
  const classification = classifyFinishedEnredo(draft);
  const synopsisMetrics = evaluateAuthorialSynopsis(draft);
  const { plastic, narrative, structural, musical } = getLabDirectionOptions(direction);

  // Originalidade temática vs rivais anunciados da mesma divisão
  const divisionRivals = allSchools.filter(
    (s) => s.id !== school.id && s.division === school.division && !s.isInactive && !s.inactive
  );
  const clashingSchools = divisionRivals
    .filter((r) => {
      if (!isEnredoAnnounced(r) || !r.currentEnredo?.themeType) return false;
      return String(r.currentEnredo.themeType).toLowerCase() === String(classification.primaryCategory).toLowerCase();
    })
    .map((r) => cleanSchoolName(r));

  const isUniqueInDivision = clashingSchools.length === 0;
  const originalityBonus = isUniqueInDivision ? 0.5 : -0.3;

  // Bônus pela solidez da sinopse escrita pelo jogador (sem pré-programação)
  const craftEnredoBonus = round1(((synopsisMetrics.overallCraftScore - 68) / 30) * 1.1);
  const craftSambaBonus = round1(((synopsisMetrics.coherenceScore - 68) / 30) * 0.6);

  // Sinergia com o carnavalesco atual (rating + entrosamento + estabilidade contratual)
  const carnavalescoRating = school.staff.carnavalesco.rating || 82;
  const carnavalescoChemistry = school.staff.carnavalesco.chemistry ?? 76;
  const contractBonus =
    school.staff.carnavalesco.contractStatus === 'renovado'
      ? 4
      : school.staff.carnavalesco.contractStatus === 'assediado_rival'
      ? -6
      : 0;
  const carnavalescoSynergy = Math.round(
    clamp(
      68 +
        (carnavalescoRating - 78) * 1.15 +
        (carnavalescoChemistry - 76) * 0.35 +
        contractBonus +
        (synopsisMetrics.overallCraftScore - 70) * 0.35 +
        (isUniqueInDivision ? 5 : -4),
      52,
      99
    )
  );

  // Soma consolidada dos modificadores reais por quesito
  const labScoreImpact: Partial<Record<QuesitoId, number>> = {};
  for (const q of ALL_QUESITOS) {
    let delta =
      (plastic.scoreModifiers[q] || 0) +
      (narrative.scoreModifiers[q] || 0) +
      (structural.scoreModifiers[q] || 0) +
      (musical.scoreModifiers[q] || 0);

    if (q === 'enredo') {
      delta += craftEnredoBonus + originalityBonus;
    } else if (q === 'sambaEnredo') {
      delta += craftSambaBonus;
    }

    // Nuance leve da classificação detectada após conclusão
    if (classification.primaryCategory === 'Religioso' && q === 'harmonia') delta += 0.3;
    if (classification.primaryCategory === 'Afro-Brasileiro' && q === 'bateria') delta += 0.3;
    if (classification.primaryCategory === 'Histórico' && q === 'enredo') delta += 0.3;
    if (classification.primaryCategory === 'Crítica Social' && q === 'comissaoDeFrente') delta += 0.3;
    if (classification.primaryCategory === 'Ambiental & Natureza' && q === 'alegorias') delta += 0.3;
    if (classification.primaryCategory === 'Lúdico' && q === 'evolucao') delta += 0.3;
    if (classification.primaryCategory === 'Literário & Artes' && q === 'sambaEnredo') delta += 0.3;

    const rounded = round1(clamp(delta, -1.6, 3.8));
    if (rounded !== 0) {
      labScoreImpact[q] = rounded;
    }
  }

  // QualityBoost final (5 a 15) que alimenta SimulationEngine e Barracão
  const totalPositiveShift = Object.values(labScoreImpact).reduce((acc, v) => acc + (v || 0), 0);
  const qualityBoost = Math.round(
    clamp(7 + (synopsisMetrics.overallCraftScore - 60) * 0.14 + totalPositiveShift * 0.45, 6, 15)
  );

  // Projeção de notas (9.0 a 10.0) por quesito
  const quesitoProjections: LabQuesitoProjection[] = ALL_QUESITOS.map((q) => {
    const currentEffective = getBaseEffectiveForQuesito(school, q);
    const labDelta = labScoreImpact[q] || 0;
    const enredoBoostDelta =
      q === 'enredo'
        ? (qualityBoost - (school.currentEnredo?.qualityBoost ?? 8)) * 0.5
        : q === 'sambaEnredo'
        ? (qualityBoost - (school.currentEnredo?.qualityBoost ?? 8)) * 0.3
        : 0;
    const projectedEffective = currentEffective + labDelta + enredoBoostDelta;
    const currentNote = estimateJudgeNoteFromEffective(currentEffective);
    const projectedNote = estimateJudgeNoteFromEffective(projectedEffective);

    return {
      quesitoId: q,
      label: QUESITO_LABELS[q],
      currentRating: round1(currentEffective),
      labDelta: round1(labDelta),
      projectedRating: round1(projectedEffective),
      currentNote,
      projectedNote,
      noteDelta: round1(projectedNote - currentNote)
    };
  });

  // 3 notas válidas por quesito -> 9 quesitos * 30.0 = 270.0 máximo
  const currentTotalScore = round1(quesitoProjections.reduce((acc, p) => acc + p.currentNote * 3, 0));
  const projectedTotalScore = round1(quesitoProjections.reduce((acc, p) => acc + p.projectedNote * 3, 0));
  const totalScoreDelta = round1(projectedTotalScore - currentTotalScore);

  // Impacto de custo no Barracão
  const costMultiplier = round1(
    clamp(
      1 +
        plastic.costMultiplierDelta +
        narrative.costMultiplierDelta +
        structural.costMultiplierDelta +
        musical.costMultiplierDelta,
      0.72,
      1.48
    )
  );
  const baseCost = getDivisionBaseEnredoCost(school.division);
  const estimatedCost = Math.round((baseCost * costMultiplier) / 1000) * 1000;
  const availableBudget = Math.max(1, school.budget || 0);
  const budgetCoveragePct = Math.round(clamp((availableBudget / Math.max(estimatedCost, 1)) * 100, 0, 999));

  // Sinergia executiva da equipe
  const staffSynergyNotes = [
    {
      role: 'Carnavalesco',
      name: school.staff.carnavalesco.name,
      rating: school.staff.carnavalesco.rating,
      impact: `${plastic.label} · ${carnavalescoSynergy}% sintonia`
    },
    {
      role: 'Intérprete',
      name: school.staff.interprete.name,
      rating: school.staff.interprete.rating,
      impact: `${musical.label} (${(labScoreImpact.sambaEnredo || 0) >= 0 ? '+' : ''}${labScoreImpact.sambaEnredo || 0} pts)`
    },
    {
      role: 'Mestre de Bateria',
      name: school.staff.mestreBateria.name,
      rating: school.staff.mestreBateria.rating,
      impact: `${(labScoreImpact.bateria || 0) >= 0 ? '+' : ''}${labScoreImpact.bateria || 0} pts na pista`
    },
    {
      role: 'Coreógrafo',
      name: school.staff.coreografo.name,
      rating: school.staff.coreografo.rating,
      impact: `${(labScoreImpact.comissaoDeFrente || 0) >= 0 ? '+' : ''}${labScoreImpact.comissaoDeFrente || 0} pts Comissão`
    }
  ];

  // Comparativo numérico com os rivais da mesma divisão
  const playerComposite = computeSchoolCompositeIndices(school, labScoreImpact);

  const rivalStats = divisionRivals.map((rival) => {
    const announced = isEnredoAnnounced(rival);
    const comp = computeSchoolCompositeIndices(rival, rival.currentEnredo?.labScoreImpact);
    const sameThemeClash =
      announced &&
      Boolean(rival.currentEnredo?.themeType) &&
      String(rival.currentEnredo?.themeType).toLowerCase() === String(classification.primaryCategory).toLowerCase();

    return {
      schoolId: rival.id,
      schoolName: cleanSchoolName(rival),
      isPlayer: false,
      enredoIndex: comp.enredoIndex,
      plasticaIndex: comp.plasticaIndex,
      chaoIndex: comp.chaoIndex,
      overallIndex: comp.overallIndex,
      deltaVsPlayer: round1(playerComposite.overallIndex - comp.overallIndex),
      announcedThemeType: announced ? String(rival.currentEnredo?.themeType || '') : undefined,
      announcedTitle: announced ? rival.currentEnredo?.title : undefined,
      sameThemeClash
    };
  });

  const divisionAverage =
    rivalStats.length > 0
      ? {
          enredoIndex: round1(rivalStats.reduce((a, b) => a + b.enredoIndex, 0) / rivalStats.length),
          plasticaIndex: round1(rivalStats.reduce((a, b) => a + b.plasticaIndex, 0) / rivalStats.length),
          chaoIndex: round1(rivalStats.reduce((a, b) => a + b.chaoIndex, 0) / rivalStats.length),
          overallIndex: round1(rivalStats.reduce((a, b) => a + b.overallIndex, 0) / rivalStats.length)
        }
      : {
          enredoIndex: playerComposite.enredoIndex,
          plasticaIndex: playerComposite.plasticaIndex,
          chaoIndex: playerComposite.chaoIndex,
          overallIndex: playerComposite.overallIndex
        };

  const playerRow: LabRivalComparisonRow = {
    schoolId: school.id,
    schoolName: cleanSchoolName(school),
    isPlayer: true,
    enredoIndex: playerComposite.enredoIndex,
    plasticaIndex: playerComposite.plasticaIndex,
    chaoIndex: playerComposite.chaoIndex,
    overallIndex: playerComposite.overallIndex,
    deltaVsPlayer: 0,
    announcedThemeType: String(classification.primaryCategory),
    announcedTitle: draft.title.trim(),
    sameThemeClash: false
  };

  const allSorted = [playerRow, ...rivalStats].sort((a, b) => b.overallIndex - a.overallIndex);
  const rankInDivision = Math.max(1, allSorted.findIndex((r) => r.isPlayer) + 1);

  // Seleciona Top 4 rivais (incluindo qualquer rival com choque de categoria temática)
  const topRivals = [...rivalStats]
    .sort((a, b) => {
      if (a.sameThemeClash !== b.sameThemeClash) return a.sameThemeClash ? -1 : 1;
      return b.overallIndex - a.overallIndex;
    })
    .slice(0, 4);

  const originalityStatus = {
    isUniqueInDivision,
    clashingSchools,
    enredoBonus: originalityBonus,
    summary: isUniqueInDivision
      ? `Categoria ${classification.primaryCategory} inédita entre os enredos já anunciados da divisão (+0.5 Enredo).`
      : `Choque temático: ${clashingSchools.join(', ')} já anunciou enredo ${classification.primaryCategory} (-0.3 originalidade).`
  };

  const sponsorshipAlert = classification.isHistoricalSponsorEligible
    ? `Tema classificado como Histórico: habilita +${HISTORICAL_CULTURAL_BONUS_PERCENT}% em patrocínios culturais e editais na aba Finanças.`
    : undefined;

  return {
    classification,
    synopsisMetrics,
    quesitoProjections,
    labScoreImpact,
    projectedTotalScore,
    currentTotalScore,
    totalScoreDelta,
    qualityBoost,
    estimatedCost,
    costMultiplier,
    budgetCoveragePct,
    carnavalescoSynergy,
    staffSynergyNotes,
    divisionAverage,
    playerMetrics: {
      ...playerComposite,
      rankInDivision,
      totalDivisionSchools: allSorted.length
    },
    rivalComparison: [playerRow, ...topRivals],
    originalityStatus,
    sponsorshipAlert
  };
}

/**
 * Converte o projeto autoral concluído + relatório em um Enredo oficial pronto para
 * alimentar Barracão, Roteiro Oficial, Disputa de Samba-Enredo e SimulationEngine.
 */
export function buildApprovedLabEnredo(
  school: School,
  draft: LabAuthorDraft,
  direction: EnredoLabDirection,
  report: LabExecutiveReport
): Enredo {
  const { plastic, narrative, structural, musical } = getLabDirectionOptions(direction);

  const cleanTheme = draft.themeIdea.trim();
  const cleanTitle = draft.title.trim();
  const cleanSynopsis = draft.synopsis.trim();

  const researchDossier = {
    theme: cleanTheme,
    sourceType: 'laboratorio_autoral',
    summary: cleanSynopsis,
    historicalContext: `Projeto autoral concebido no Laboratório de Enredos (${report.classification.primaryCategory}${
      report.classification.secondaryCategory ? ` / ${report.classification.secondaryCategory}` : ''
    }). Linguagem plástica: ${plastic.label}. Eixo narrativo: ${narrative.label}. Arquitetura: ${structural.label}. Direção musical: ${musical.label}.`,
    labStyleNotes: {
      plasticDirective: plastic.scriptDirective,
      narrativeDirective: narrative.scriptDirective,
      structuralDirective: structural.scriptDirective,
      musicalDirective: musical.scriptDirective
    },
    approvedAt: new Date().toISOString()
  };

  return {
    id: `enr_lab_${Date.now()}`,
    title: cleanTitle,
    themeType: report.classification.primaryCategory,
    synopsis: cleanSynopsis,
    qualityBoost: report.qualityBoost,
    cost: report.estimatedCost,
    proponent: 'Laboratório Autoral da Diretoria',
    carnavalescoAffinity: report.carnavalescoSynergy,
    historicalAffinity: Math.min(99, Math.max(60, Math.round(school.attributes.enredo || 78))),
    commercialTradeoff: `${plastic.label} · ${narrative.label} · ${structural.label} · ${musical.label}`,
    researchDossier,
    labDirection: {
      ...direction,
      customThemeIdea: cleanTheme
    },
    labClassification: report.classification,
    labScoreImpact: report.labScoreImpact,
    labCostMultiplier: report.costMultiplier
  };
}
