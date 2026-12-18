import React, { useState, useEffect, useRef, useCallback } from 'react';
import { School, SchoolAttributes, Enredo } from '../types/carnaval';
import { createStaggeredScheduleForSchool } from '../services/enredoLifecycleService';
import { EnredoCreatorModal } from './EnredoCreatorModal';
import { ParadeScript, ParadeScriptService } from '../services/paradeScriptService';
import {
  Sparkles,
  Shield,
  Palette,
  Building2,
  MapPin,
  Calendar,
  Flag,
  Award,
  Plus,
  Minus,
  Check,
  ChevronRight,
  Crown,
  Shuffle,
  Grid,
  Layers,
  Sparkle,
  Upload,
  Scissors,
  Trash2,
  RefreshCw,
  Eye,
  Image as ImageIcon,
  AlertCircle
} from 'lucide-react';
import { soundService } from '../services/soundService';
import { SchoolFlag, FlagPatternId, FlagEmblemStyle } from './SchoolFlag';
import { CreateMirimSchoolParams, MirimDenomination, MirimSchool } from '../types/mirim';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  PavilhaoCraftStyle,
  PAVILHAO_CRAFT_STYLES,
  generateCraftedPavilhao,
  readFileAsDataUrl
} from '../services/pavilhaoBordadoService';

interface SchoolCreationEditorProps {
  currentYear: number;
  allSchools?: School[];
  existingMirimSchools?: MirimSchool[];
  onConfirmCreation: (newSchool: School, managerName: string) => void;
  onConfirmMirimCreation?: (params: CreateMirimSchoolParams, managerName: string) => void;
  onCancel?: () => void;
}

// Bairros tradicionais do Rio de Janeiro categorizados por Zonas
const RIO_NEIGHBORHOODS_BY_ZONE: Record<string, string[]> = {
  'Zona Norte': [
    'Madureira',
    'Tijuca',
    'Ramos',
    'Parada de Lucas',
    'Vila Isabel',
    'Olaria',
    'Rocha Miranda',
    'Engenho de Dentro',
    'Méier',
    'Penha',
    'Bonsucesso',
    'Pavuna',
    'Irajá',
    'Vaz Lobo',
    'Vicente de Carvalho',
    'Cascadura',
    'Pilares',
    'Andaraí',
    'Grajaú',
    'Maracanã',
    'Mangueira',
    'Sampaio',
    'Del Castilho',
    'Inhaúma',
    'Engenho Novo',
    'Higienópolis'
  ],
  'Zona Sul': [
    'Botafogo',
    'Copacabana',
    'Catete',
    'Laranjeiras',
    'Ipanema',
    'Leblon',
    'Leme',
    'Glória',
    'Flamengo',
    'Rocinha',
    'Vidigal',
    'Urca',
    'Gávea',
    'Jardim Botânico',
    'Humaitá'
  ],
  'Centro & Região Portuária': [
    'São Cristóvão',
    'Saúde',
    'Gamboa',
    'Santo Cristo',
    'Estácio',
    'Lapa',
    'Santa Teresa',
    'Centro',
    'Cidade Nova',
    'Caju',
    'Praça da Bandeira'
  ],
  'Zona Oeste': [
    'Bangu',
    'Padre Miguel',
    'Campo Grande',
    'Santa Cruz',
    'Realengo',
    'Jacarepaguá',
    'Taquara',
    'Curicica',
    'Anil',
    'Freguesia',
    'Recreio dos Bandeirantes',
    'Barra da Tijuca',
    'Pedra de Guaratiba',
    'Sepetiba',
    'Vargem Grande',
    'Vargem Pequena',
    'Paciência',
    'Cosmos',
    'Inhoaíba',
    'Senador Camará',
    'Vila Valqueire'
  ],
  'Ilha do Governador': [
    'Ilha do Governador',
    'Ribeira',
    'Cocotá',
    'Cacuia',
    'Freguesia (Ilha)',
    'Jardim Guanabara',
    'Zumbi',
    'Tauá',
    'Bancários',
    'Praia da Bandeira'
  ]
};

// Cidades de fora do Rio sugeridas
const SUGGESTED_EXTERNAL_CITIES = [
  'Niterói - RJ',
  'Duque de Caxias - RJ',
  'São Gonçalo - RJ',
  'Maricá - RJ',
  'Nova Iguaçu - RJ',
  'Petrópolis - RJ',
  'Cabo Frio - RJ',
  'Campos dos Goytacazes - RJ',
  'São João de Meriti - RJ',
  'Belford Roxo - RJ',
  'Mesquita - RJ',
  'Nilópolis - RJ',
  'Magé - RJ',
  'Itaboraí - RJ',
  'Angra dos Reis - RJ',
  'Volta Redonda - RJ',
  'São Paulo - SP',
  'Santos - SP',
  'Campinas - SP',
  'Salvador - BA',
  'Recife - PE',
  'Florianópolis - SC',
  'Porto Alegre - RS',
  'Belo Horizonte - MG',
  'Juiz de Fora - MG',
  'Belém - PA',
  'Manaus - AM',
  'Brasília - DF'
];

// Presets de cores populares do carnaval
interface ColorPreset {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  border: string;
}

const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Azul e Branco', primary: '#1d4ed8', secondary: '#ffffff', accent: '#60a5fa', text: '#ffffff', border: '#93c5fd' },
  { name: 'Verde e Rosa', primary: '#15803d', secondary: '#db2777', accent: '#f472b6', text: '#ffffff', border: '#22c55e' },
  { name: 'Vermelho e Branco', primary: '#dc2626', secondary: '#ffffff', accent: '#ef4444', text: '#ffffff', border: '#f87171' },
  { name: 'Verde e Branco', primary: '#15803d', secondary: '#ffffff', accent: '#22c55e', text: '#ffffff', border: '#4ade80' },
  { name: 'Azul e Amarelo Ouro', primary: '#1e40af', secondary: '#eab308', accent: '#fde047', text: '#ffffff', border: '#facc15' },
  { name: 'Preto e Ouro', primary: '#0f172a', secondary: '#f59e0b', accent: '#fbbf24', text: '#ffffff', border: '#d97706' },
  { name: 'Roxo e Amarelo', primary: '#7e22ce', secondary: '#facc15', accent: '#fbbf24', text: '#ffffff', border: '#a855f7' },
  { name: 'Vermelho, Preto e Branco', primary: '#b91c1c', secondary: '#09090b', accent: '#ffffff', text: '#ffffff', border: '#ef4444' },
  { name: 'Azul Turquesa e Coral', primary: '#0284c7', secondary: '#f97316', accent: '#fb923c', text: '#ffffff', border: '#38bdf8' },
  { name: 'Bordeaux e Dourado', primary: '#881337', secondary: '#d97706', accent: '#fbbf24', text: '#ffffff', border: '#be123c' },
  { name: 'Dourado Imperial e Branco', primary: '#b45309', secondary: '#ffffff', accent: '#fbbf24', text: '#ffffff', border: '#f59e0b' },
  { name: 'Verde Esmeralda e Ouro', primary: '#047857', secondary: '#eab308', accent: '#fde047', text: '#ffffff', border: '#10b981' },
  { name: 'Azul Royal, Vermelho e Branco', primary: '#1e3a8a', secondary: '#dc2626', accent: '#ffffff', text: '#ffffff', border: '#60a5fa' },
  { name: 'Lilás Místico e Prata', primary: '#6b21a8', secondary: '#e2e8f0', accent: '#c084fc', text: '#ffffff', border: '#cbd5e1' },
  { name: 'Laranja Solar e Preto', primary: '#ea580c', secondary: '#18181b', accent: '#fb923c', text: '#ffffff', border: '#f97316' }
];

// Categorias e Símbolos clássicos e contemporâneos do samba
interface SymbolPreset {
  id: string;
  label: string;
  emoji: string;
  category: 'Fauna' | 'Soberania' | 'Sagrado & Cultura' | 'Música & Festa' | 'Natureza & Mar' | 'História & Cidade';
}

const SYMBOL_PRESETS: SymbolPreset[] = [
  // Fauna
  { id: 'aguia', label: 'Águia Altaneira', emoji: '🦅', category: 'Fauna' },
  { id: 'leao', label: 'Leão Majestoso', emoji: '🦁', category: 'Fauna' },
  { id: 'tigre', label: 'Tigre Guerreiro', emoji: '🐯', category: 'Fauna' },
  { id: 'pavao', label: 'Pavão Real Místico', emoji: '🦚', category: 'Fauna' },
  { id: 'pomba', label: 'Pomba Branca da Paz', emoji: '🕊️', category: 'Fauna' },
  { id: 'serpente', label: 'Serpente Sagrada', emoji: '🐍', category: 'Fauna' },
  { id: 'cavalo', label: 'Cavalo Alado / Pégaso', emoji: '🐎', category: 'Fauna' },
  { id: 'boto', label: 'Boto Encantado', emoji: '🐬', category: 'Fauna' },
  { id: 'dragao', label: 'Dragão Alado de Fogo', emoji: '🐉', category: 'Fauna' },
  { id: 'onca', label: 'Onça-Pintada Guardiã', emoji: '🐆', category: 'Fauna' },
  { id: 'lobo', label: 'Lobo Solitário Guerreiro', emoji: '🐺', category: 'Fauna' },
  { id: 'gaviao', label: 'Gavião Real', emoji: '🪶', category: 'Fauna' },
  { id: 'touro', label: 'Touro Bravo Majestoso', emoji: '🐂', category: 'Fauna' },
  { id: 'borboleta', label: 'Borboleta Encantada', emoji: '🦋', category: 'Fauna' },
  { id: 'tubarao', label: 'Tubarão dos Mares', emoji: '🦈', category: 'Fauna' },

  // Soberania
  { id: 'coroa', label: 'Coroa Imperial', emoji: '👑', category: 'Soberania' },
  { id: 'estrela', label: 'Estrela Guia Radiante', emoji: '⭐', category: 'Soberania' },
  { id: 'flordelis', label: 'Flor de Lis Imperial', emoji: '⚜️', category: 'Soberania' },
  { id: 'cetro', label: 'Cetro e Manto Imperial', emoji: '🪄', category: 'Soberania' },
  { id: 'trono', label: 'Trono Ancestral', emoji: '🪑', category: 'Soberania' },
  { id: 'diamante', label: 'Diamante Brilhante', emoji: '💎', category: 'Soberania' },

  // Sagrado & Cultura
  { id: 'arco', label: 'Arco e Flecha de Oxóssi', emoji: '🏹', category: 'Sagrado & Cultura' },
  { id: 'espada', label: 'Espadas Cruzadas de Ogum', emoji: '⚔️', category: 'Sagrado & Cultura' },
  { id: 'axe', label: 'Machado Sagrado de Xangô', emoji: '🪓', category: 'Sagrado & Cultura' },
  { id: 'concha', label: 'Concha de Iemanjá', emoji: '🐚', category: 'Sagrado & Cultura' },
  { id: 'carranca', label: 'Carranca Protetora', emoji: '🗿', category: 'Sagrado & Cultura' },
  { id: 'piramide', label: 'Pirâmide dos Faraós', emoji: '🔺', category: 'Sagrado & Cultura' },
  { id: 'sol_sagrado', label: 'Sol Dourado da Vitória', emoji: '☀️', category: 'Sagrado & Cultura' },
  { id: 'lua', label: 'Lua de Prata dos Boêmios', emoji: '🌙', category: 'Sagrado & Cultura' },

  // Música & Festa
  { id: 'tamborim', label: 'Tamborim & Pandeiro', emoji: '🥁', category: 'Música & Festa' },
  { id: 'mascara', label: 'Máscaras da Folia', emoji: '🎭', category: 'Música & Festa' },
  { id: 'trompete', label: 'Trompete & Clarin', emoji: '🎺', category: 'Música & Festa' },
  { id: 'violao', label: 'Violão & Cavaquinho', emoji: '🎸', category: 'Música & Festa' },
  { id: 'clube', label: 'Cartola & Bengala Boêmia', emoji: '🎩', category: 'Música & Festa' },
  { id: 'fogos', label: 'Fogos de Artifício', emoji: '🎆', category: 'Música & Festa' },
  { id: 'trofeu', label: 'Taça da Vitória', emoji: '🏆', category: 'Música & Festa' },

  // Natureza & Mar
  { id: 'ancora', label: 'Âncora dos Navegantes', emoji: '⚓', category: 'Natureza & Mar' },
  { id: 'caravela', label: 'Caravela da Esperança', emoji: '⛵', category: 'Natureza & Mar' },
  { id: 'palmeira', label: 'Palmeira Imperial', emoji: '🌴', category: 'Natureza & Mar' },
  { id: 'farol', label: 'Farol Guia dos Mares', emoji: '🗼', category: 'Natureza & Mar' },
  { id: 'flor', label: 'Rosa Vermelha Perfumada', emoji: '🌹', category: 'Natureza & Mar' },
  { id: 'girassol', label: 'Girassol Iluminado', emoji: '🌻', category: 'Natureza & Mar' },
  { id: 'onda', label: 'Onda Sagrada dos Mares', emoji: '🌊', category: 'Natureza & Mar' },

  // História & Cidade
  { id: 'locomotiva', label: 'Locomotiva da Avenida', emoji: '🚂', category: 'História & Cidade' },
  { id: 'castelo', label: 'Fortaleza / Castelo', emoji: '🏰', category: 'História & Cidade' },
  { id: 'bussola', label: 'Bússola / Rosa dos Ventos', emoji: '🧭', category: 'História & Cidade' },
  { id: 'livro', label: 'Pergaminho da Sabedoria', emoji: '📜', category: 'História & Cidade' },
  { id: 'chama', label: 'Chama Eterna do Samba', emoji: '🔥', category: 'História & Cidade' }
];

// Padrões / Traçados de Pavilhão
interface PatternOption {
  id: FlagPatternId;
  label: string;
  description: string;
  iconName: string;
}

const FLAG_PATTERNS: PatternOption[] = [
  { id: 'raios_16', label: '16 Raios Clássicos', description: 'Tradição do carnaval carioca (Portela, Mangueira, Salgueiro)', iconName: '☀️' },
  { id: 'raios_8', label: '8 Raios Largos', description: 'Traços abertos e imponentes de grande impacto visual', iconName: '🔆' },
  { id: 'raios_24', label: '24 Raios Finos', description: 'Raios detalhados em alta densidade com brilho expansivo', iconName: '✨' },
  { id: 'raios_ondulados', label: 'Raios Ondulados', description: 'Traçado místico e dinâmico com curvas que imitam o mar e chamas', iconName: '🌊' },
  { id: 'faixa_diagonal', label: 'Faixa Diagonal', description: 'Faixa transversal tradicional atravessando todo o pavilhão', iconName: '📐' },
  { id: 'faixa_diagonal_dupla', label: 'Faixa Diagonal Dupla', description: 'Duas faixas paralelas com traçado moderno e esportivo', iconName: '📏' },
  { id: 'cruz', label: 'Cruz Central', description: 'Divisão em quatro campos em cruz inspirada em brasões clássicos', iconName: '➕' },
  { id: 'losango', label: 'Losango Central', description: 'Losango heráldico no centro do pavilhão em destaque solene', iconName: '🔶' },
  { id: 'quatro_quadrantes', label: 'Quatro Quadrantes', description: 'Quatro campos intercalados com contraste marcante das cores', iconName: '⊞' },
  { id: 'faixas_horizontais', label: 'Três Faixas Horizontais', description: 'Listras horizontais clássicas com acabamento nobre', iconName: '≡' },
  { id: 'faixas_verticais', label: 'Três Faixas Verticais', description: 'Listras verticais em três campos proporcionais', iconName: '|||' },
  { id: 'bicolor_meio', label: 'Bicolor Metade / Metade', description: 'Divisão ao meio com contraste total entre as duas cores oficiais', iconName: '◐' },
  { id: 'circulos_concentricos', label: 'Círculos Concêntricos', description: 'Ondas circulares concêntricas emanando do brasão central', iconName: '◎' },
  { id: 'estrelas_espalhadas', label: 'Campo Estrelado', description: 'Constelação de estrelas distribuídas pelo manto sagrado', iconName: '⭐' }
];

// Molduras de Brasão
interface EmblemOption {
  id: FlagEmblemStyle;
  label: string;
  icon: string;
}

const EMBLEM_OPTIONS: EmblemOption[] = [
  { id: 'circulo', label: 'Círculo Clássico', icon: '⭕' },
  { id: 'escudo', label: 'Escudo Medieval', icon: '🛡️' },
  { id: 'losango', label: 'Losango Nobre', icon: '💎' },
  { id: 'coroa', label: 'Coroa Imperial', icon: '👑' },
  { id: 'estrela', label: 'Estrela Real', icon: '⭐' },
  { id: 'nenhum', label: 'Sem Moldura (Livre)', icon: '✨' }
];

// Lista completa de Denominações Oficiais
const DENOMINATIONS = [
  { id: 'G.R.E.S.', label: 'G.R.E.S.', full: 'Grêmio Recreativo Escola de Samba' },
  { id: 'E.S.', label: 'E.S.', full: 'Escola de Samba' },
  { id: 'C.C.E.S.', label: 'C.C.E.S.', full: 'Clube Carnavalesco Escola de Samba' },
  { id: 'S.R.E.S.', label: 'S.R.E.S.', full: 'Sociedade Recreativa Escola de Samba' },
  { id: 'A.R.E.S.', label: 'A.R.E.S.', full: 'Associação Recreativa Escola de Samba' },
  { id: 'SERES', label: 'SERES', full: 'Sociedade Esportiva Recreativa Escola de Samba' },
  { id: 'G.R.B.C.', label: 'G.R.B.C.', full: 'Grêmio Recreativo Bloco Carnavalesco' }
];

const MIRIM_DENOMINATIONS: Array<{ id: MirimDenomination; label: string; full: string }> = [
  { id: 'G.R.C.E.S.M.', label: 'G.R.C.E.S.M.', full: 'Grêmio Recreativo Cultural Escola de Samba Mirim' },
  { id: 'G.R.E.S.M.', label: 'G.R.E.S.M.', full: 'Grêmio Recreativo Escola de Samba Mirim' }
];

export const SchoolCreationEditor: React.FC<SchoolCreationEditorProps> = ({
  currentYear,
  allSchools = [],
  existingMirimSchools = [],
  onConfirmCreation,
  onConfirmMirimCreation,
  onCancel
}) => {
  // Categoria da agremiação criada: Adulta (Grupo de Avaliação) ou Escola Mirim (LIESA)
  const [creationCategory, setCreationCategory] = useState<'adulta' | 'mirim'>('adulta');
  const [mirimIsSocialProject, setMirimIsSocialProject] = useState<boolean>(true);
  const [mirimMotherSchoolId, setMirimMotherSchoolId] = useState<string>('');
  const [formValidationError, setFormValidationError] = useState<string | null>(null);

  // Identidade básica
  const [denomination, setDenomination] = useState<string>('G.R.E.S.');
  const [name, setName] = useState<string>('Estrela do Amanhã');
  const [shortName, setShortName] = useState<string>('Estrela do Amanhã');
  const [abbreviation, setAbbreviation] = useState<string>('EST');
  const [nickname, setNickname] = useState<string>('A Queridinha da Comunidade');
  const [motto, setMotto] = useState<string>('Comunidade, Raça e Coração');
  const [managerName, setManagerName] = useState<string>('Diretor Presidente');

  const availableMotherSchools = React.useMemo(() => {
    const linkedIds = new Set(existingMirimSchools.map((m) => m.motherSchoolId).filter(Boolean));
    return allSchools
      .filter((s) => !linkedIds.has(s.id))
      .sort((a, b) => cleanSchoolName(a.name).localeCompare(cleanSchoolName(b.name), 'pt-BR'));
  }, [allSchools, existingMirimSchools]);

  const activeDenominations = creationCategory === 'mirim' ? MIRIM_DENOMINATIONS : DENOMINATIONS;

  // Origem Territorial
  const [originType, setOriginType] = useState<'rio_bairro' | 'outra_cidade'>('rio_bairro');
  const [selectedRioZone, setSelectedRioZone] = useState<string>('Zona Norte');
  const [rioNeighborhood, setRioNeighborhood] = useState<string>('Madureira');
  const [customCityState, setCustomCityState] = useState<string>('Niterói - RJ');

  // Cores
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [primaryColor, setPrimaryColor] = useState<string>(COLOR_PRESETS[0].primary);
  const [secondaryColor, setSecondaryColor] = useState<string>(COLOR_PRESETS[0].secondary);
  const [accentColor, setAccentColor] = useState<string>(COLOR_PRESETS[0].accent);
  const [colorsDescription, setColorsDescription] = useState<string>('Azul Real e Branco Neve');

  // Traçado & Padrão do Pavilhão (NOVO)
  const [flagPattern, setFlagPattern] = useState<FlagPatternId>('raios_16');
  const [flagEmblemStyle, setFlagEmblemStyle] = useState<FlagEmblemStyle>('circulo');
  const [patternOpacity, setPatternOpacity] = useState<number>(0.55);

  // Envio e Recriação de Pavilhão por Imagem (Padrão Artesanal/Bordado do Jogo)
  const [pavilhaoMode, setPavilhaoMode] = useState<'geometric' | 'upload'>('geometric');
  const [pavilhaoSourceImage, setPavilhaoSourceImage] = useState<string | null>(null);
  const [pavilhaoOriginalPreview, setPavilhaoOriginalPreview] = useState<string | null>(null);
  const [pavilhaoEmbroideredPreview, setPavilhaoEmbroideredPreview] = useState<string | null>(null);
  const [pavilhaoCraftStyle, setPavilhaoCraftStyle] = useState<PavilhaoCraftStyle>('bordado_cetim');
  const [pavilhaoFitMode, setPavilhaoFitMode] = useState<'contain' | 'cover'>('contain');
  const [pavilhaoIntensity, setPavilhaoIntensity] = useState<number>(2);
  const [pavilhaoGoldFringe, setPavilhaoGoldFringe] = useState<boolean>(true);
  const [pavilhaoClothWave, setPavilhaoClothWave] = useState<boolean>(true);
  const [pavilhaoGoldOutline, setPavilhaoGoldOutline] = useState<boolean>(true);
  const [pavilhaoActiveView, setPavilhaoActiveView] = useState<'embroidered' | 'original'>('embroidered');
  const [isCraftingPavilhao, setIsCraftingPavilhao] = useState<boolean>(false);
  const [isDraggingPavilhao, setIsDraggingPavilhao] = useState<boolean>(false);
  const [pavilhaoError, setPavilhaoError] = useState<string | null>(null);
  const pavilhaoFileInputRef = useRef<HTMLInputElement | null>(null);
  const pavilhaoCraftJobIdRef = useRef<number>(0);

  // Símbolo
  const [selectedSymbolCategory, setSelectedSymbolCategory] = useState<string>('Todos');
  const [selectedSymbol, setSelectedSymbol] = useState<SymbolPreset>(SYMBOL_PRESETS[1]); // Coroa
  const [customSymbolText, setCustomSymbolText] = useState<string>('');
  const [customSymbolEmoji, setCustomSymbolEmoji] = useState<string>('');

  // Fundação & Quadra
  const [foundationDay, setFoundationDay] = useState<number>(20);
  const [foundationMonth, setFoundationMonth] = useState<number>(1); // 1 = Janeiro
  const [foundationYear, setFoundationYear] = useState<number>(currentYear);
  const [quadraName, setQuadraName] = useState<string>('Palácio do Samba e da Folia');

  const MONTH_NAMES = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const foundationDate = `${String(foundationDay).padStart(2, '0')} de ${MONTH_NAMES[foundationMonth - 1]} de ${foundationYear}`;

  // Atributos de Quesitos (Base 74 + 5 pontos bônus customizáveis)
  const [bonusPoints, setBonusPoints] = useState<Record<string, number>>({
    bateria: 1,
    comissaoDeFrente: 1,
    evolucao: 0,
    harmonia: 1,
    enredo: 1,
    fantasias: 0,
    alegorias: 0,
    sambaEnredo: 1,
    mestreSalaPortaBandeira: 0
  });

  const totalBonusUsed = Object.values(bonusPoints).reduce((a, b) => a + b, 0);
  const maxBonusPoints = 5;

  // Enredo Inaugural & Projeto de Desfile
  const [customEnredo, setCustomEnredo] = useState<Enredo | null>(null);
  const [customParadeScript, setCustomParadeScript] = useState<ParadeScript | null>(null);
  const [showEnredoCreatorModal, setShowEnredoCreatorModal] = useState<boolean>(false);

  const handleAdjustBonus = (key: string, delta: number) => {
    const current = bonusPoints[key] || 0;
    const nextVal = current + delta;
    if (nextVal < 0) return;
    if (delta > 0 && totalBonusUsed >= maxBonusPoints) return;
    setBonusPoints({ ...bonusPoints, [key]: nextVal });
  };

  const handlePresetSelect = (preset: ColorPreset, idx: number) => {
    setSelectedPresetIndex(idx);
    setPrimaryColor(preset.primary);
    setSecondaryColor(preset.secondary);
    setAccentColor(preset.accent);
    setColorsDescription(preset.name);
  };

  const effectiveNeighborhood =
    originType === 'rio_bairro' ? rioNeighborhood : customCityState;

  // Símbolo e Emoji efetivo
  const effectiveEmoji = customSymbolEmoji.trim()
    ? customSymbolEmoji.trim()
    : selectedSymbol.emoji;

  const effectiveSymbol = customSymbolText.trim()
    ? customSymbolText.trim()
    : `${effectiveEmoji} ${selectedSymbol.label}`;

  // Filtragem dos símbolos
  const filteredSymbols = selectedSymbolCategory === 'Todos'
    ? SYMBOL_PRESETS
    : SYMBOL_PRESETS.filter((s) => s.category === selectedSymbolCategory);

  // Motor de Recriação do Pavilhão Enviado no Padrão Bordado/Artesanal do Jogo
  const runCraftPavilhao = useCallback(
    async (rawDataUrl: string) => {
      const jobId = ++pavilhaoCraftJobIdRef.current;
      setIsCraftingPavilhao(true);
      setPavilhaoError(null);
      try {
        const result = await generateCraftedPavilhao(rawDataUrl, {
          style: pavilhaoCraftStyle,
          fitMode: pavilhaoFitMode,
          intensity: pavilhaoIntensity,
          goldFringe: pavilhaoGoldFringe,
          clothWave: pavilhaoClothWave,
          goldOutline: pavilhaoGoldOutline,
          schoolPrimaryColor: primaryColor,
          schoolSecondaryColor: secondaryColor,
          schoolAccentColor: accentColor
        });
        if (pavilhaoCraftJobIdRef.current !== jobId) return;
        setPavilhaoOriginalPreview(result.originalDataUrl);
        setPavilhaoEmbroideredPreview(result.embroideredDataUrl);
      } catch (err) {
        if (pavilhaoCraftJobIdRef.current !== jobId) return;
        console.error('[SchoolCreationEditor] Erro ao recriar pavilhão:', err);
        setPavilhaoError(
          'Não foi possível processar esta imagem. Tente um arquivo PNG, JPG, WebP ou SVG válido.'
        );
      } finally {
        if (pavilhaoCraftJobIdRef.current === jobId) {
          setIsCraftingPavilhao(false);
        }
      }
    },
    [
      pavilhaoCraftStyle,
      pavilhaoFitMode,
      pavilhaoIntensity,
      pavilhaoGoldFringe,
      pavilhaoClothWave,
      pavilhaoGoldOutline,
      primaryColor,
      secondaryColor,
      accentColor
    ]
  );

  // Recria automaticamente o pavilhão quando o jogador envia uma imagem ou altera estilo/acabamento/cores
  useEffect(() => {
    if (!pavilhaoSourceImage || creationCategory !== 'adulta') return;
    const timer = window.setTimeout(() => {
      runCraftPavilhao(pavilhaoSourceImage);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [pavilhaoSourceImage, creationCategory, runCraftPavilhao]);

  const handleIncomingPavilhaoFile = useCallback(async (file: File) => {
    setPavilhaoError(null);
    if (!file.type.startsWith('image/')) {
      setPavilhaoError('Por favor, selecione um arquivo de imagem válido (PNG, JPG, WebP ou SVG).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setPavilhaoError('A imagem é muito grande (limite: 15 MB).');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setPavilhaoMode('upload');
      setPavilhaoSourceImage(dataUrl);
    } catch (err) {
      console.error(err);
      setPavilhaoError('Erro ao carregar o arquivo de imagem selecionado.');
    }
  }, []);

  // Permite colar a imagem do pavilhão com Ctrl+V quando o modo de envio estiver aberto
  useEffect(() => {
    if (creationCategory !== 'adulta' || pavilhaoMode !== 'upload') return;
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleIncomingPavilhaoFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [creationCategory, pavilhaoMode, handleIncomingPavilhaoFile]);

  const handlePavilhaoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleIncomingPavilhaoFile(file);
    }
    e.target.value = '';
  };

  const handlePavilhaoDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingPavilhao(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleIncomingPavilhaoFile(file);
    }
  };

  const handleRemoveUploadedPavilhao = () => {
    pavilhaoCraftJobIdRef.current++;
    setPavilhaoSourceImage(null);
    setPavilhaoOriginalPreview(null);
    setPavilhaoEmbroideredPreview(null);
    setPavilhaoError(null);
    setIsCraftingPavilhao(false);
  };

  const hasCustomUploadedPavilhao =
    creationCategory === 'adulta' &&
    pavilhaoMode === 'upload' &&
    Boolean(pavilhaoEmbroideredPreview || pavilhaoOriginalPreview);

  const activeCustomPavilhaoPreview = hasCustomUploadedPavilhao
    ? pavilhaoActiveView === 'original'
      ? pavilhaoOriginalPreview || pavilhaoEmbroideredPreview
      : pavilhaoEmbroideredPreview || pavilhaoOriginalPreview
    : null;

  // Sorteio / Criação Aleatória Divertida
  const handleRandomizeDesign = () => {
    soundService.playSurdoBeat(false);
    const randomPresetIdx = Math.floor(Math.random() * COLOR_PRESETS.length);
    handlePresetSelect(COLOR_PRESETS[randomPresetIdx], randomPresetIdx);

    const randomPattern = FLAG_PATTERNS[Math.floor(Math.random() * FLAG_PATTERNS.length)].id;
    setFlagPattern(randomPattern);

    const randomEmblem = EMBLEM_OPTIONS[Math.floor(Math.random() * EMBLEM_OPTIONS.length)].id;
    setFlagEmblemStyle(randomEmblem);

    const randomSymbol = SYMBOL_PRESETS[Math.floor(Math.random() * SYMBOL_PRESETS.length)];
    setSelectedSymbol(randomSymbol);
    setCustomSymbolText('');
    setCustomSymbolEmoji('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidationError(null);

    if (!name.trim()) {
      setFormValidationError('Por favor, informe o nome oficial da sua Escola de Samba.');
      return;
    }

    const cleanBaseName = name
      .replace(/^Grêmio Recreativo Cultural Escola de Samba Mirim\s+/i, '')
      .replace(/^Grêmio Recreativo Escola de Samba Mirim\s+/i, '')
      .replace(/^Escola de Samba Mirim\s+/i, '')
      .replace(/^G\.?R\.?C\.?E\.?S\.?M\.?\s+/i, '')
      .replace(/^G\.?R\.?E\.?S\.?M\.?\s+/i, '')
      .replace(/^Escola de Samba\s+/i, '')
      .replace(/^Grêmio Recreativo Escola de Samba\s+/i, '')
      .replace(/^G\.?R\.?E\.?S\.?\s+/i, '')
      .replace(/^E\.?S\.?\s+/i, '')
      .replace(/^Clube Carnavalesco Escola de Samba\s+/i, '')
      .replace(/^C\.?C\.?E\.?S\.?\s+/i, '')
      .replace(/^A\.?R\.?E\.?S\.?\s+/i, '')
      .replace(/^SERES\s+/i, '')
      .trim();

    // Fluxo dedicado para fundação de Escola de Samba Mirim (Categoria de Base • LIESA)
    if (creationCategory === 'mirim' && onConfirmMirimCreation) {
      if (!mirimIsSocialProject && !mirimMotherSchoolId) {
        setFormValidationError('Selecione uma Escola-Mãe ou marque a opção Projeto Social (Verba LIESA).');
        return;
      }

      const mother = !mirimIsSocialProject
        ? allSchools.find((s) => s.id === mirimMotherSchoolId)
        : undefined;

      const mirimDenom: MirimDenomination =
        denomination === 'G.R.E.S.M.' ? 'G.R.E.S.M.' : 'G.R.C.E.S.M.';

      const mirimParams: CreateMirimSchoolParams = {
        denomination: mirimDenom,
        name: cleanBaseName,
        calledName: shortName.trim() || cleanBaseName,
        abbreviation: abbreviation.trim().toUpperCase() || cleanBaseName.substring(0, 10),
        motherSchoolId: mother?.id,
        motherSchoolName: mother ? cleanSchoolName(mother.name) : undefined,
        isSocialProject: mirimIsSocialProject || !mother,
        neighborhood: originType === 'rio_bairro' ? rioNeighborhood : customCityState,
        city: originType === 'outra_cidade' ? customCityState : 'Rio de Janeiro',
        foundationYear,
        foundationDate,
        colors: accentColor ? [primaryColor, secondaryColor, accentColor] : [primaryColor, secondaryColor],
        colorsDescription,
        symbol: effectiveSymbol,
        symbolEmoji: effectiveEmoji,
        flagConfig: {
          primaryColor,
          secondaryColor,
          accentColor,
          pattern: flagPattern,
          emblemStyle: flagEmblemStyle,
          symbolEmoji: effectiveEmoji,
          abbreviation: abbreviation.trim().toUpperCase() || cleanBaseName.substring(0, 8).toUpperCase(),
          foundationYear,
          schoolName: shortName.trim() || cleanBaseName,
          denomination: mirimDenom,
          showBanner: true,
          patternOpacity
        },
        initialEnredoTitle: customEnredo?.title || '',
        initialEnredoSynopsis: customEnredo?.synopsis || '',
        initialEnredoThemeType: customEnredo?.themeType || 'Lúdico'
      };

      soundService.playLevelUp();
      onConfirmMirimCreation(mirimParams, managerName.trim() || 'Diretor Presidente');
      return;
    }

    const corporateName = `${denomination} ${cleanBaseName}`;
    const schoolId = `custom_${cleanBaseName.toLowerCase().replace(/[^\w]/g, '_')}_${Date.now()}`;

    // Atributos finais (base 74 + bônus distribuído)
    const attributes: SchoolAttributes = {
      bateria: 74 + (bonusPoints.bateria || 0),
      comissaoDeFrente: 74 + (bonusPoints.comissaoDeFrente || 0),
      evolucao: 74 + (bonusPoints.evolucao || 0),
      harmonia: 74 + (bonusPoints.harmonia || 0),
      enredo: 74 + (bonusPoints.enredo || 0),
      fantasias: 74 + (bonusPoints.fantasias || 0),
      alegorias: 74 + (bonusPoints.alegorias || 0),
      sambaEnredo: 74 + (bonusPoints.sambaEnredo || 0),
      mestreSalaPortaBandeira: 74 + (bonusPoints.mestreSalaPortaBandeira || 0)
    };

    // Corpo técnico inicial qualificado para o Grupo de Avaliação
    const staff: School['staff'] = {
      carnavalesco: {
        id: `st_c_${schoolId}`,
        name: `Mestre ${cleanBaseName.split(' ')[0]}`,
        role: 'carnavalesco',
        roleName: 'Carnavalesco',
        rating: 74,
        salary: 11000,
        reputation: 'Idealizador Fundador'
      },
      mestreBateria: {
        id: `st_b_${schoolId}`,
        name: 'Mestre da Comunidade',
        role: 'mestreBateria',
        roleName: 'Mestre de Bateria',
        rating: 74,
        salary: 12000,
        reputation: 'Baque da Fundação'
      },
      harmonia: {
        id: `st_h_${schoolId}`,
        name: 'Diretor Geral de Harmonia',
        role: 'harmonia',
        roleName: 'Diretor de Harmonia',
        rating: 74,
        salary: 10000,
        reputation: 'Canto Comunitário'
      },
      mestreSalaPortaBandeira: {
        id: `st_m_${schoolId}`,
        name: '1º Casal MS e PB Fundadores',
        role: 'mestreSalaPortaBandeira',
        roleName: '1º Casal MS e PB',
        rating: 74,
        salary: 10000,
        reputation: 'Pavilhão Sagrado'
      },
      interprete: {
        id: `st_i_${schoolId}`,
        name: 'Voz Oficial da Agremiação',
        role: 'interprete',
        roleName: 'Intérprete Oficial',
        rating: 74,
        salary: 11000,
        reputation: 'Trombeta da Colina'
      },
      coreografo: {
        id: `st_cf_${schoolId}`,
        name: 'Coreógrafo da Comissão',
        role: 'coreografo',
        roleName: 'Coreógrafo Comissão',
        rating: 73,
        salary: 9000,
        reputation: 'Passo Inicial'
      }
    };

    const dummySchool: School = {
      id: schoolId,
      denomination,
      corporateName,
      name: cleanBaseName,
      shortName: shortName.trim() || cleanBaseName,
      abbreviation: abbreviation.trim().toUpperCase() || cleanBaseName.substring(0, 3).toUpperCase(),
      nickname: nickname.trim() || `A Força de ${effectiveNeighborhood}`,
      motto: motto.trim() || 'Comunidade, Raça e Samba',
      foundationYear,
      foundationDate,
      neighborhood: effectiveNeighborhood,
      originType,
      cityState: originType === 'outra_cidade' ? customCityState : 'Rio de Janeiro - RJ',
      isCustomSchool: true,
      quadraLevel: 1, // Galpão Rústico Comunitário
      quadraName: quadraName.trim() || 'Quadra da Comunidade',
      colors: {
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor,
        text: '#ffffff',
        border: accentColor || '#ffffff'
      },
      colorsDescription,
      symbol: effectiveSymbol,
      flagPattern,
      flagEmblemStyle,
      division: 'avaliacao', // OBRIGATORIAMENTE GRUPO DE AVALIAÇÃO
      budget: 220000, // Orçamento inicial balanceado para a Superliga
      fanBaseMorale: 78,
      championshipsEspecial: 0,
      championshipsOuro: 0,
      championshipsPrata: 0,
      championshipsBronze: 0,
      championshipsAvaliacao: 0,
      runnerUpsEspecial: 0,
      runnerUpsOuro: 0,
      runnerUpsPrata: 0,
      runnerUpsBronze: 0,
      runnerUpsAvaliacao: 0,
      isInactive: false,
      inactive: false,
      inactiveYearsCount: 0,
      honors: {
        historicalEspecialTitles: 0,
        historicalEspecialYears: [],
        historicalEspecialRunnerUps: 0,
        historicalEspecialRunnerUpYears: [],
        historicalOuroTitles: 0,
        historicalOuroYears: [],
        historicalOuroRunnerUps: 0,
        inGameAchievements: []
      },
      attributes,
      staff,
      rehearsalLevel: 65,
      barracaoProgress: 60,
      technicalParadeDone: false
    };

    // Se o jogador criou um enredo autoral, inicia em "definido_nao_anunciado" para ele decidir quando anunciar;
    // caso contrário, inicia sem enredo definido, seguindo o ciclo padrão da temporada.
    const completeCustomSchool: School = {
      ...dummySchool,
      federation: 'SUPERLIGA',
      isBlocoCarnavalesco: false,
      suspensionReason: undefined,
      inactiveReason: undefined,
      pastEnredoTitles: [],
      enredoHistory: [],
      currentEnredo: customEnredo || undefined,
      enredoLifecycle: customEnredo
        ? {
            seasonYear: currentYear,
            stage: 'definido_nao_anunciado',
            schedule: createStaggeredScheduleForSchool(dummySchool.id, currentYear),
            synopsisApproved: true,
            announcementNewsPublished: false
          }
        : {
            seasonYear: currentYear,
            stage: 'sem_enredo',
            schedule: createStaggeredScheduleForSchool(dummySchool.id, currentYear),
            synopsisApproved: false,
            announcementNewsPublished: false
          },
      ...(customEnredo
        ? {
            enredo: customEnredo.title,
            tituloEnredo: customEnredo.title,
            temaEnredo: customEnredo.themeType,
            sinopseEnredo: customEnredo.synopsis,
            complexidadeEnredo: (customEnredo as any).complexity || 'Média'
          }
        : {}),
      ...(hasCustomUploadedPavilhao
        ? {
            customPavilhaoOriginal:
              pavilhaoOriginalPreview || pavilhaoSourceImage || pavilhaoEmbroideredPreview || undefined,
            customPavilhaoEmbroidered:
              pavilhaoEmbroideredPreview || pavilhaoOriginalPreview || undefined,
            customPavilhaoStyle: pavilhaoCraftStyle,
            customPavilhaoActiveView: pavilhaoActiveView,
            customPavilhaoUpdatedAt: new Date().toLocaleDateString('pt-BR')
          }
        : {}),
      customParadeScript: customParadeScript || undefined
    } as School;

    if (customParadeScript) {
      ParadeScriptService.registerCustomScript(completeCustomSchool.id, customParadeScript);
    }

    soundService.playLevelUp();
    onConfirmCreation(completeCustomSchool, managerName.trim() || 'Diretor Presidente');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fadeIn">
      {/* Banner de Boas-Vindas ao Modo Criar Escola */}
      <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-indigo-950/80 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />

        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Modo Carreira • Fundação de Agremiação</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {creationCategory === 'mirim'
              ? 'Crie uma Escola de Samba Mirim'
              : 'Crie sua Própria Escola de Samba'}
          </h2>

          <p className="text-sm text-slate-200 leading-relaxed">
            {creationCategory === 'mirim'
              ? 'Funde uma categoria de base para revelar novos talentos na Marquês de Sapucaí sob gestão da LIESA (desfiles festivos sem julgamento). Vincule sua escola mirim a uma escola-mãe ou atue como Projeto Social financiado pela LIESA.'
              : 'Dê asas à sua imaginação e funde sua própria agremiação com pavilhão estilizado, traçados geométricos, símbolos variados e sede sob medida! Sua escola inicia no Grupo de Avaliação da Superliga na Intendente Magalhães rumo ao Grupo Especial na Marquês de Sapucaí.'}
          </p>

          {/* Seletor de Categoria: Escola Adulta vs Escola Mirim */}
          {onConfirmMirimCreation && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreationCategory('adulta');
                  setDenomination('G.R.E.S.');
                  setFormValidationError(null);
                }}
                className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                  creationCategory === 'adulta'
                    ? 'bg-amber-500/20 border-amber-400 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-sm font-black">Escola de Samba (Grupo de Avaliação)</div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Carreira competitiva completa · Intendente Magalhães rumo à Sapucaí
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreationCategory('mirim');
                  setDenomination('G.R.C.E.S.M.');
                  setFormValidationError(null);
                }}
                className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                  creationCategory === 'mirim'
                    ? 'bg-emerald-500/20 border-emerald-400 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-sm font-black">Escola de Samba Mirim (Base · LIESA)</div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Formação de jovens talentos · Desfile na Sapucaí sem julgamento
                </div>
              </button>
            </div>
          )}

          {formValidationError && (
            <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-500/50 text-xs text-rose-200 font-semibold">
              {formValidationError}
            </div>
          )}
        </div>
      </div>

      {/* Grid Principal: Formulário + Painel de Pré-visualização Ao Vivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Coluna Esquerda: Formulário de Configuração (7 colunas) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Identidade e Denominação */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400">
                <Building2 className="w-5 h-5" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  1. Registro Estatutário & Denominação
                </h3>
              </div>
              <button
                type="button"
                onClick={handleRandomizeDesign}
                className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                title="Sortear cores, símbolos e traçados aleatórios"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Sortear Visual</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Denominação Estatutária / Prefixo:
                  </label>
                  <span className="text-[11px] text-amber-400 font-semibold">
                    {activeDenominations.find((d) => d.id === denomination)?.full}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activeDenominations.map((denom) => {
                    const isSelected = denomination === denom.id;
                    return (
                      <button
                        key={denom.id}
                        type="button"
                        onClick={() => setDenomination(denom.id)}
                        className={`p-2 rounded-xl text-left transition cursor-pointer border ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md ring-1 ring-amber-400'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <strong className="text-xs font-mono font-black">{denom.id}</strong>
                        </div>
                        <span
                          className={`text-[10px] block truncate mt-0.5 ${
                            isSelected ? 'text-slate-900 font-bold' : 'text-slate-400'
                          }`}
                        >
                          {denom.full.split(' ')[0]} {denom.full.split(' ')[1] || ''}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Vínculo exclusivo do modo Escola Mirim */}
                {creationCategory === 'mirim' && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-emerald-500/40 space-y-3">
                    <div className="text-xs font-bold text-emerald-300">
                      Vínculo Institucional & Financiamento da Escola Mirim
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setMirimIsSocialProject(true)}
                        className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer transition ${
                          mirimIsSocialProject
                            ? 'bg-emerald-500/20 border-emerald-400 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        Projeto Social Independente (Verba LIESA)
                      </button>
                      <button
                        type="button"
                        onClick={() => setMirimIsSocialProject(false)}
                        className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer transition ${
                          !mirimIsSocialProject
                            ? 'bg-amber-500/20 border-amber-400 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        Departamento Mirim de Escola-Mãe
                      </button>
                    </div>

                    {!mirimIsSocialProject && (
                      <div>
                        <label className="text-xs text-slate-300 font-semibold block mb-1">
                          Selecione a Escola-Mãe (apenas escolas sem mirim vinculada):
                        </label>
                        <select
                          value={mirimMotherSchoolId}
                          onChange={(e) => {
                            const id = e.target.value;
                            setMirimMotherSchoolId(id);
                            const found = allSchools.find((s) => s.id === id);
                            if (found) {
                              setPrimaryColor(found.colors?.primary || primaryColor);
                              setSecondaryColor(found.colors?.secondary || secondaryColor);
                              if (found.neighborhood) setRioNeighborhood(found.neighborhood);
                            }
                          }}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                        >
                          <option value="">Escolha a escola-mãe...</option>
                          {availableMotherSchools.map((s) => (
                            <option key={s.id} value={s.id}>
                              {cleanSchoolName(s.name)} ({s.division.toUpperCase()})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Sigla Oficial (Abreviação no Pavilhão):
                  </label>
                  <input
                    type="text"
                    maxLength={5}
                    value={abbreviation}
                    onChange={(e) => setAbbreviation(e.target.value.toUpperCase())}
                    placeholder="Ex: EDA, IMPS, ESB..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono font-bold uppercase outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Presidente / Diretor Geral:
                  </label>
                  <input
                    type="text"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="Seu nome ou cargo..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-sm text-white font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Nome Completo da Agremiação:
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!shortName || shortName === name) setShortName(e.target.value);
                    }}
                    placeholder="Ex: Estrela do Amanhã, Imperiais da Zona Sul, Samba de Raiz..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-4 py-2.5 text-base sm:text-sm text-white font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Nome Chamado / Nome Curto:
                  </label>
                  <input
                    type="text"
                    value={shortName}
                    onChange={(e) => setShortName(e.target.value)}
                    placeholder="Ex: Estrela, Imperiais..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-sm text-white font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Lema Oficial / Apelido Comunitário:
                  </label>
                  <input
                    type="text"
                    value={motto}
                    onChange={(e) => setMotto(e.target.value)}
                    placeholder="Ex: Comunidade, Raça e Coração..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-sm text-amber-200 italic outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Berço / Origem Territorial */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400">
                <MapPin className="w-5 h-5" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  2. Origem Territorial & Bairro/Cidade
                </h3>
              </div>
            </div>

            {/* Toggle Tipo de Origem */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => setOriginType('rio_bairro')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  originType === 'rio_bairro'
                    ? 'bg-amber-500 text-slate-950 font-black shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Bairro do Rio de Janeiro</span>
              </button>

              <button
                type="button"
                onClick={() => setOriginType('outra_cidade')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  originType === 'outra_cidade'
                    ? 'bg-amber-500 text-slate-950 font-black shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Outra Cidade / Estado</span>
              </button>
            </div>

            {originType === 'rio_bairro' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                  {Object.keys(RIO_NEIGHBORHOODS_BY_ZONE).map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setSelectedRioZone(zone)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition whitespace-nowrap cursor-pointer border ${
                        selectedRioZone === zone
                          ? 'bg-slate-800 text-amber-300 border-amber-500/50'
                          : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1.5">
                    Escolha o Bairro Carioca (Berço da Agremiação):
                  </label>
                  <select
                    value={rioNeighborhood}
                    onChange={(e) => setRioNeighborhood(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white font-semibold outline-none cursor-pointer"
                  >
                    {RIO_NEIGHBORHOODS_BY_ZONE[selectedRioZone].map((bairro) => (
                      <option key={bairro} value={bairro}>
                        {bairro} ({selectedRioZone})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Digite a Cidade e Estado de Origem:
                  </label>
                  <input
                    type="text"
                    value={customCityState}
                    onChange={(e) => setCustomCityState(e.target.value)}
                    placeholder="Ex: Niterói - RJ, Salvador - BA, Santos - SP..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white font-bold outline-none"
                  />
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                    Sugestões Rápidas:
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                    {SUGGESTED_EXTERNAL_CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setCustomCityState(city)}
                        className={`text-[10px] px-2.5 py-1 rounded-lg border transition cursor-pointer font-medium ${
                          customCityState === city
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card 3: Fundação & Quadra Social */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800 text-amber-400">
              <Calendar className="w-5 h-5" />
              <h3 className="text-base font-black text-white uppercase tracking-wider">
                3. Fundação & Quadra Social (Sede)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 block">
                  Data de Fundação da Escola:
                </label>

                {/* Seletor Completo: Dia, Mês e Ano */}
                <div className="grid grid-cols-12 gap-2">
                  {/* Dia */}
                  <div className="col-span-3">
                    <span className="text-[10px] text-slate-400 block mb-1">Dia:</span>
                    <input
                      type="number"
                      min={1}
                      max={31}
                      value={foundationDay}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 1;
                        setFoundationDay(Math.max(1, Math.min(31, val)));
                      }}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-2.5 py-2 text-sm text-center text-white font-mono font-bold outline-none"
                    />
                  </div>

                  {/* Mês */}
                  <div className="col-span-5">
                    <span className="text-[10px] text-slate-400 block mb-1">Mês:</span>
                    <select
                      value={foundationMonth}
                      onChange={(e) => setFoundationMonth(parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-2 py-2 text-xs text-white font-semibold outline-none cursor-pointer"
                    >
                      {MONTH_NAMES.map((m, idx) => (
                        <option key={m} value={idx + 1}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Ano */}
                  <div className="col-span-4">
                    <span className="text-[10px] text-slate-400 block mb-1">Ano:</span>
                    <input
                      type="number"
                      min={1900}
                      max={currentYear + 1}
                      value={foundationYear}
                      onChange={(e) => {
                        const yr = parseInt(e.target.value) || currentYear;
                        setFoundationYear(yr);
                      }}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-2.5 py-2 text-sm text-center text-white font-mono font-bold outline-none"
                    />
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Data Oficial:</span>
                  <span className="font-mono font-black text-amber-300">
                    {foundationDate}
                  </span>
                </div>

                {/* Anos de Referência Rápida */}
                <div>
                  <span className="text-[10px] text-slate-400 block mb-1">Anos Tradicionais / Rápidos:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[1923, 1948, 1954, 1970, 2000, currentYear].map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setFoundationYear(yr)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                          foundationYear === yr
                            ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {yr === currentYear ? `Ano Atual (${yr})` : yr}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Nome da Quadra Social (Sede Comunitária):
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 focus-within:border-amber-400 rounded-xl px-3 py-2">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <input
                    type="text"
                    value={quadraName}
                    onChange={(e) => setQuadraName(e.target.value)}
                    placeholder="Ex: Palácio do Samba e da Folia..."
                    className="w-full bg-transparent text-sm text-white font-semibold outline-none"
                  />
                </div>
                <span className="text-[10px] text-slate-400 block mt-1.5">
                  Local dos ensaios da bateria, rodas de samba e reformas de patrimônio.
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Cores Oficiais */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800 text-amber-400">
              <Palette className="w-5 h-5" />
              <h3 className="text-base font-black text-white uppercase tracking-wider">
                4. Cores Oficiais do Pavilhão
              </h3>
            </div>

            {/* Presets Rápidos */}
            <div>
              <span className="text-xs font-bold text-slate-300 block mb-2">
                Paletas Tradicionais do Carnaval:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-36 overflow-y-auto pr-1">
                {COLOR_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handlePresetSelect(preset, idx)}
                    className={`p-2 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                      selectedPresetIndex === idx
                        ? 'bg-slate-800 border-amber-400 ring-2 ring-amber-400/40'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex -space-x-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: preset.secondary }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-white truncate">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Pickers Customizados */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800">
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Cor Primária:</label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => {
                      setPrimaryColor(e.target.value);
                      setSelectedPresetIndex(-1);
                    }}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-white bg-transparent outline-none uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Cor Secundária:</label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => {
                      setSecondaryColor(e.target.value);
                      setSelectedPresetIndex(-1);
                    }}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <input
                    type="text"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-white bg-transparent outline-none uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Cor de Acento (Bordas & Ouro):</label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => {
                      setAccentColor(e.target.value);
                      setSelectedPresetIndex(-1);
                    }}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-white bg-transparent outline-none uppercase"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Descrição Textual das Cores:
                </label>
                <input
                  type="text"
                  value={colorsDescription}
                  onChange={(e) => setColorsDescription(e.target.value)}
                  placeholder="Ex: Azul Pavão e Ouro Velho..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-xs text-white font-semibold outline-none"
                />
              </div>
            </div>
          </div>

          {/* Card 5: Estilização do Pavilhão (Traçados Geométricos ou Envio de Imagem no Padrão do Jogo) */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800 text-amber-400">
              <div className="flex items-center gap-2">
                <Flag className="w-5 h-5" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  5. Pavilhão Oficial da Agremiação
                </h3>
              </div>
              <span className="text-[11px] text-amber-400/90 font-bold">
                {creationCategory === 'adulta'
                  ? pavilhaoMode === 'upload'
                    ? 'Padrão Bordado do Jogo'
                    : '14 Opções de Traçado'
                  : '14 Opções de Traçado'}
              </span>
            </div>

            {/* Alternância entre Traçado Geométrico e Envio de Imagem do Pavilhão (Escolas Adultas) */}
            {creationCategory === 'adulta' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-slate-950/90 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPavilhaoMode('geometric')}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-2 border ${
                    pavilhaoMode === 'geometric'
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-transparent text-slate-400 border-transparent hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Flag className="w-4 h-4 shrink-0" />
                  <span>Criar Traçado Geométrico</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPavilhaoMode('upload')}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-2 border ${
                    pavilhaoMode === 'upload'
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-transparent text-slate-300 border-transparent hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Scissors className="w-4 h-4 shrink-0" />
                  <span>Enviar Imagem do Pavilhão</span>
                  {pavilhaoEmbroideredPreview && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                        pavilhaoMode === 'upload'
                          ? 'bg-slate-950/20 text-slate-950'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      Pronto
                    </span>
                  )}
                </button>
              </div>
            )}

            {creationCategory === 'adulta' && pavilhaoMode === 'upload' ? (
              <div className="space-y-4">
                <input
                  ref={pavilhaoFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePavilhaoFileChange}
                  className="hidden"
                />

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-100 leading-relaxed">
                  <Scissors className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    Envie a imagem da bandeira/pavilhão da sua escola e o jogo{' '}
                    <strong className="text-amber-300">recria automaticamente no mesmo padrão bordado artesanal</strong>{' '}
                    usado nas demais escolas da competição (com franjas douradas, relevo de pontos e ondulação de tecido).
                  </div>
                </div>

                {pavilhaoError && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{pavilhaoError}</span>
                  </div>
                )}

                {!pavilhaoSourceImage ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingPavilhao(true);
                    }}
                    onDragLeave={() => setIsDraggingPavilhao(false)}
                    onDrop={handlePavilhaoDrop}
                    onClick={() => pavilhaoFileInputRef.current?.click()}
                    className={`rounded-2xl border-2 border-dashed p-7 sm:p-10 text-center transition cursor-pointer flex flex-col items-center justify-center gap-3 ${
                      isDraggingPavilhao
                        ? 'border-amber-400 bg-amber-500/10'
                        : 'border-slate-700 bg-slate-950/70 hover:border-amber-400/70 hover:bg-slate-950'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
                      <Upload className="w-7 h-7" />
                    </div>
                    <div className="space-y-1 max-w-md">
                      <div className="text-sm font-black text-white">
                        Arraste a imagem do pavilhão da sua escola aqui
                      </div>
                      <p className="text-xs text-slate-400">
                        Clique para selecionar do computador/celular ou cole diretamente com{' '}
                        <strong className="text-slate-200">Ctrl+V</strong>. O ateliê recria no padrão oficial 3:2 do jogo.
                      </p>
                    </div>
                    <span className="px-4 py-2 rounded-xl bg-slate-800 text-amber-300 border border-slate-700 text-xs font-bold inline-flex items-center gap-2">
                      <ImageIcon className="w-4 h-4" />
                      Selecionar Imagem (PNG, JPG, WebP, SVG)
                    </span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Comparativo: Versão Recriada no Padrão do Jogo + Original */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDraggingPavilhao(true);
                      }}
                      onDragLeave={() => setIsDraggingPavilhao(false)}
                      onDrop={handlePavilhaoDrop}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start rounded-2xl transition ${
                        isDraggingPavilhao ? 'ring-2 ring-amber-400 p-2 bg-amber-500/10' : ''
                      }`}
                    >
                      <div className="md:col-span-8 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            Recriado no Padrão do Jogo
                          </span>
                          {isCraftingPavilhao && (
                            <span className="text-[11px] text-amber-300 flex items-center gap-1 font-semibold">
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              Bordando...
                            </span>
                          )}
                        </div>
                        <div className="relative aspect-[3/2] w-full rounded-xl overflow-hidden border-2 border-amber-400/60 bg-slate-950 shadow-xl">
                          {pavilhaoEmbroideredPreview ? (
                            <img
                              src={pavilhaoEmbroideredPreview}
                              alt="Pavilhão recriado no padrão bordado do jogo"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-contain transition-opacity duration-200 ${
                                isCraftingPavilhao ? 'opacity-60' : 'opacity-100'
                              }`}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs gap-2">
                              <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                              <span>Recriando pavilhão no padrão...</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="md:col-span-4 space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5" />
                          Original Enviada
                        </span>
                        <div className="aspect-[3/2] w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                          <img
                            src={pavilhaoOriginalPreview || pavilhaoSourceImage}
                            alt="Imagem original enviada do pavilhão"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {/* Exibição ativa no jogo */}
                        <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                          <span className="text-[10px] font-bold uppercase text-slate-400 block">
                            Exibir no Jogo
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              onClick={() => setPavilhaoActiveView('embroidered')}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                                pavilhaoActiveView === 'embroidered'
                                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                              }`}
                            >
                              Bordado
                            </button>
                            <button
                              type="button"
                              onClick={() => setPavilhaoActiveView('original')}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                                pavilhaoActiveView === 'original'
                                  ? 'bg-blue-500/20 border-blue-400 text-blue-200'
                                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                              }`}
                            >
                              Original
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => pavilhaoFileInputRef.current?.click()}
                            className="flex-1 py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-200 flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5 text-amber-400" />
                            <span>Trocar</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveUploadedPavilhao}
                            className="py-1.5 px-2.5 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-[11px] font-bold text-rose-300 flex items-center justify-center gap-1 transition cursor-pointer"
                            title="Remover imagem enviada"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remover</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Seletor de Técnica de Bordado / Artesanato */}
                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <span className="text-xs font-bold text-slate-300 block">
                        Técnica de Bordado & Artesanato:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {PAVILHAO_CRAFT_STYLES.map((st) => {
                          const active = pavilhaoCraftStyle === st.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setPavilhaoCraftStyle(st.id)}
                              className={`p-2.5 rounded-xl border text-left transition cursor-pointer space-y-0.5 ${
                                active
                                  ? 'bg-amber-500/15 border-amber-400 ring-1 ring-amber-400/40'
                                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs font-black text-white">{st.name}</span>
                                {active && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                              </div>
                              <span className="text-[10px] font-bold text-amber-300 block">
                                {st.badge}
                              </span>
                              <p className="text-[10px] text-slate-400 leading-snug line-clamp-2">
                                {st.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Ajustes Finos do Ateliê */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Enquadramento (3:2)
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPavilhaoFitMode('contain')}
                            className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                              pavilhaoFitMode === 'contain'
                                ? 'bg-amber-500 text-slate-950 border-amber-400'
                                : 'bg-slate-900 text-slate-300 border-slate-700'
                            }`}
                          >
                            Inteira
                          </button>
                          <button
                            type="button"
                            onClick={() => setPavilhaoFitMode('cover')}
                            className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                              pavilhaoFitMode === 'cover'
                                ? 'bg-amber-500 text-slate-950 border-amber-400'
                                : 'bg-slate-900 text-slate-300 border-slate-700'
                            }`}
                          >
                            Preencher
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Relevo do Ponto
                        </span>
                        <div className="grid grid-cols-3 gap-1">
                          {[
                            { val: 1, label: 'Sutil' },
                            { val: 2, label: 'Clássico' },
                            { val: 3, label: 'Alto' }
                          ].map((lvl) => (
                            <button
                              key={lvl.val}
                              type="button"
                              onClick={() => setPavilhaoIntensity(lvl.val)}
                              className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                                pavilhaoIntensity === lvl.val
                                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                                  : 'bg-slate-900 text-slate-300 border-slate-700'
                              }`}
                            >
                              {lvl.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Acabamentos
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPavilhaoGoldFringe((v) => !v)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                              pavilhaoGoldFringe
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                : 'bg-slate-900 border-slate-700 text-slate-400'
                            }`}
                          >
                            Franjas
                          </button>
                          <button
                            type="button"
                            onClick={() => setPavilhaoClothWave((v) => !v)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                              pavilhaoClothWave
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                : 'bg-slate-900 border-slate-700 text-slate-400'
                            }`}
                          >
                            Ondas
                          </button>
                          <button
                            type="button"
                            onClick={() => setPavilhaoGoldOutline((v) => !v)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                              pavilhaoGoldOutline
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                : 'bg-slate-900 border-slate-700 text-slate-400'
                            }`}
                          >
                            Fio Ouro
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {creationCategory === 'adulta' && pavilhaoEmbroideredPreview && (
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 flex items-center justify-between gap-2 text-xs text-slate-300">
                    <span>
                      Você tem uma imagem de pavilhão carregada. Para usá-la na fundação, mantenha a aba{' '}
                      <strong className="text-amber-300">Enviar Imagem do Pavilhão</strong> selecionada.
                    </span>
                    <button
                      type="button"
                      onClick={() => setPavilhaoMode('upload')}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 font-bold text-[11px] shrink-0 cursor-pointer hover:bg-amber-500/30 transition"
                    >
                      Usar Imagem
                    </button>
                  </div>
                )}

                {/* Traçados Geométricos */}
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2">
                    Padrão Geométrico do Pavilhão (Traçado dos Raios e Faixas):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {FLAG_PATTERNS.map((pt) => {
                      const isSelected = flagPattern === pt.id;
                      return (
                        <button
                          key={pt.id}
                          type="button"
                          onClick={() => setFlagPattern(pt.id)}
                          className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/40 text-white'
                              : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-sm shrink-0">{pt.iconName}</span>
                            <strong className="text-xs font-bold truncate">{pt.label}</strong>
                          </div>
                          <span className="text-[10px] text-slate-400 line-clamp-2 leading-tight">
                            {pt.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Moldura do Brasão Central */}
                <div className="pt-2 border-t border-slate-800">
                  <label className="text-xs font-bold text-slate-300 block mb-2">
                    Moldura do Brasão Central:
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {EMBLEM_OPTIONS.map((emb) => {
                      const isSelected = flagEmblemStyle === emb.id;
                      return (
                        <button
                          key={emb.id}
                          type="button"
                          onClick={() => setFlagEmblemStyle(emb.id)}
                          className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500/20 border-amber-400 ring-1 ring-amber-400 text-white font-bold'
                              : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs'
                          }`}
                        >
                          <div className="text-lg mb-0.5">{emb.icon}</div>
                          <span className="text-[10px] block truncate">{emb.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Intensidade do Traçado */}
                <div className="pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-300">
                      Intensidade do Traçado:
                    </label>
                    <span className="text-xs font-mono text-amber-400 font-bold">
                      {Math.round(patternOpacity * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={1.0}
                    step={0.05}
                    value={patternOpacity}
                    onChange={(e) => setPatternOpacity(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </>
            )}
          </div>

          {/* Card 6: Símbolo Oficial do Brasão (Expandido e com Categorias) */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-amber-400">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  6. Símbolo Oficial do Brasão
                </h3>
              </div>
              <span className="text-[11px] text-amber-400 font-bold">
                {SYMBOL_PRESETS.length} Símbolos Temáticos
              </span>
            </div>

            {/* Abas de Categorias de Símbolos */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              {['Todos', 'Fauna', 'Soberania', 'Sagrado & Cultura', 'Música & Festa', 'Natureza & Mar', 'História & Cidade'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedSymbolCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition whitespace-nowrap cursor-pointer border ${
                    selectedSymbolCategory === cat
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid de Símbolos */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
              {filteredSymbols.map((sym) => {
                const isSelected = selectedSymbol.id === sym.id && !customSymbolText;
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => {
                      setSelectedSymbol(sym);
                      setCustomSymbolText('');
                      setCustomSymbolEmoji('');
                    }}
                    className={`p-2 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white ring-1 ring-amber-400'
                        : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xl shrink-0">{sym.emoji}</span>
                    <span className="text-[11px] font-bold truncate">{sym.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Entrada Customizada de Símbolo */}
            <div className="pt-2 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="sm:col-span-1">
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Emoji Personalizado:
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={customSymbolEmoji}
                  onChange={(e) => setCustomSymbolEmoji(e.target.value)}
                  placeholder="Ex: 🚂, ⚡, 🦅..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-sm text-center text-white outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Ou digite um Símbolo Livre por extenso:
                </label>
                <input
                  type="text"
                  value={customSymbolText}
                  onChange={(e) => setCustomSymbolText(e.target.value)}
                  placeholder="Ex: 🚂 Locomotiva de Aço, 🌹 Rosa Encantada..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2 text-xs text-white font-semibold outline-none"
                />
              </div>
            </div>
          </div>

          {/* Card 7: Vocação Técnica Inicial */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400">
                <Award className="w-5 h-5" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  7. Vocação Técnica Inicial (Quesitos)
                </h3>
              </div>
              <span
                className={`text-xs font-mono font-black px-2.5 py-0.5 rounded-full border ${
                  totalBonusUsed === maxBonusPoints
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}
              >
                Pontos Livres: {maxBonusPoints - totalBonusUsed} de {maxBonusPoints}
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Sua agremiação nasce com nota base de <strong>74 pontos</strong> nos 9 quesitos oficiais. Distribua até 5 pontos de vocação comunitária:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {[
                { key: 'bateria', label: 'Bateria' },
                { key: 'sambaEnredo', label: 'Samba-Enredo' },
                { key: 'comissaoDeFrente', label: 'Comissão de Frente' },
                { key: 'mestreSalaPortaBandeira', label: 'Mestre-Sala e Porta-Bandeira' },
                { key: 'harmonia', label: 'Harmonia' },
                { key: 'evolucao', label: 'Evolução' },
                { key: 'enredo', label: 'Enredo' },
                { key: 'fantasias', label: 'Fantasias' },
                { key: 'alegorias', label: 'Alegorias' }
              ].map((q) => {
                const bonus = bonusPoints[q.key] || 0;
                const score = 74 + bonus;
                return (
                  <div
                    key={q.key}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-slate-200 block truncate">{q.label}</span>
                      <span className="font-mono text-xs font-black text-amber-400">{score} pts</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleAdjustBonus(q.key, -1)}
                        disabled={bonus <= 0}
                        className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white font-bold flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-4 text-center font-mono font-bold text-xs text-white">
                        {bonus > 0 ? `+${bonus}` : '0'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdjustBonus(q.key, 1)}
                        disabled={totalBonusUsed >= maxBonusPoints}
                        className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white font-bold flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Seção 5: Enredo Inaugural & Projeto de Desfile (Pesquisa Integrada) */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">Enredo Inaugural & Projeto de Desfile</h3>
              </div>
              <span className="text-xs font-mono font-bold text-amber-400">
                Pesquisa Temática Integrada
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Toda grande história de carnaval começa na escolha do enredo! Você pode criar seu próprio enredo autoral
              indicando um tema de sua escolha (com pesquisa integrada e formação do roteiro) ou permitir que a diretoria
              elabore um enredo tradicional para a estreia.
            </p>

            {customEnredo ? (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-900 to-indigo-950/40 border-2 border-amber-500/50 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                    🎭 Enredo Autoral Exclusivo
                  </span>
                  <span className="text-xs text-amber-400 font-mono">
                    Vertente: <strong>{customEnredo.themeType}</strong>
                  </span>
                </div>

                <h4 className="text-base font-black text-white">
                  "{customEnredo.title}"
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {customEnredo.synopsis}
                </p>

                {customParadeScript && (
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex flex-wrap items-center gap-3">
                    <span><strong>Setores:</strong> {customParadeScript.setores.length}</span>
                    <span>•</span>
                    <span><strong>Comissão:</strong> {customParadeScript.obrigatoriedades.comissaoDeFrenteCount} comp.</span>
                    <span>•</span>
                    <span><strong>Alegorias:</strong> {customParadeScript.obrigatoriedades.totalAlegorias}</span>
                    <span>•</span>
                    <span><strong>Bateria:</strong> {customParadeScript.obrigatoriedades.ritmistasCount}</span>
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowEnredoCreatorModal(true)}
                    className="text-xs text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer"
                  >
                    Alterar Enredo / Realizar Nova Pesquisa
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomEnredo(null);
                      setCustomParadeScript(null);
                    }}
                    className="text-xs text-rose-400 hover:text-rose-300 font-medium cursor-pointer"
                  >
                    Remover Enredo Customizado
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Nenhum enredo autoral criado ainda</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Se preferir, crie o seu enredo agora! O jogo pesquisará o tema e montará todo o seu roteiro de desfile.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowEnredoCreatorModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Criar Enredo Próprio</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Coluna Direita: Pré-visualização Ao Vivo da Escola (5 colunas) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-slate-900/95 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Flag className="w-4 h-4" />
                <span>Pavilhão Sagrado & Ficha Viva</span>
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-600/30 text-purple-300 border border-purple-500/40 uppercase">
                Grupo de Avaliação
              </span>
            </div>

            {/* Pavilhão Renderizado (Imagem Recriada no Padrão do Jogo ou Traçado Geométrico) */}
            <div className="space-y-2">
              {activeCustomPavilhaoPreview ? (
                <>
                  <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border-2 border-amber-400/60 bg-slate-950 shadow-2xl shadow-amber-500/15">
                    <img
                      src={activeCustomPavilhaoPreview}
                      alt={`Pavilhão de ${name || 'Sua Escola'}`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-contain block transition-opacity duration-200 ${
                        isCraftingPavilhao ? 'opacity-60' : 'opacity-100'
                      }`}
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-[10px] font-black uppercase tracking-wider text-amber-300 border border-amber-400/40 backdrop-blur-sm">
                      {pavilhaoActiveView === 'original' ? 'Original' : 'Bordado • Padrão do Jogo'}
                    </span>
                    {isCraftingPavilhao && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[1px]">
                        <span className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Recriando pavilhão...
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                    <span>
                      Acabamento:{' '}
                      <strong className="text-amber-300">
                        {PAVILHAO_CRAFT_STYLES.find((s) => s.id === pavilhaoCraftStyle)?.name}
                      </strong>
                    </span>
                    <span>
                      Exibição:{' '}
                      <strong className="text-white">
                        {pavilhaoActiveView === 'original' ? 'Original' : 'Bordado'}
                      </strong>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <SchoolFlag
                    config={{
                      primaryColor,
                      secondaryColor,
                      accentColor,
                      pattern: flagPattern,
                      emblemStyle: flagEmblemStyle,
                      symbolEmoji: effectiveEmoji,
                      symbolLabel: selectedSymbol.label,
                      abbreviation: abbreviation || 'SAMBA',
                      foundationYear,
                      schoolName: name || 'Sua Escola',
                      denomination,
                      showBanner: true,
                      patternOpacity
                    }}
                  />
                  <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                    <span>Traçado: <strong>{FLAG_PATTERNS.find((p) => p.id === flagPattern)?.label}</strong></span>
                    <span>Moldura: <strong>{EMBLEM_OPTIONS.find((e) => e.id === flagEmblemStyle)?.label}</strong></span>
                  </div>
                </>
              )}
            </div>

            {/* Informações Resumidas do Perfil */}
            <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Denominação & Nome:</span>
                <strong className="text-white font-mono">{denomination} {name}</strong>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Data de Fundação:</span>
                <strong className="text-amber-400 font-mono font-black">{foundationDate}</strong>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Berço Comunitário:</span>
                <strong className="text-amber-300 font-bold">{effectiveNeighborhood}</strong>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Cores Oficiais:</span>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-3.5 h-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div
                    className="w-3.5 h-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: secondaryColor }}
                  />
                  <span className="text-white font-semibold text-[11px]">{colorsDescription}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Símbolo Oficial:</span>
                <strong className="text-white">{effectiveSymbol}</strong>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Sede Social / Quadra:</span>
                <strong className="text-slate-200">{quadraName} (Nível 1)</strong>
              </div>

              <div className="flex flex-col pb-2 border-b border-slate-800 space-y-0.5">
                <span className="text-slate-400">Enredo de Estreia:</span>
                <strong className="text-amber-300 font-bold text-[11px] truncate">
                  {customEnredo ? `"${customEnredo.title}"` : 'Enredo Inédito da Comunidade'}
                </strong>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Orçamento em Caixa:</span>
                <strong className="text-emerald-400 font-mono text-sm font-black">
                  R$ 220.000
                </strong>
              </div>
            </div>

            {/* Botão de Criação Oficial */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={isCraftingPavilhao}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 disabled:opacity-60 disabled:cursor-wait text-slate-950 font-black text-sm sm:text-base transition shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                {isCraftingPavilhao ? (
                  <>
                    <RefreshCw className="w-5 h-5 text-slate-950 animate-spin" />
                    <span>Recriando Pavilhão no Padrão...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-slate-950" />
                    <span>
                      {creationCategory === 'mirim'
                        ? `Oficializar Escola Mirim na LIESA (${currentYear})`
                        : `Fundar Escola e Iniciar Carnaval ${currentYear}`}
                    </span>
                    <ChevronRight className="w-5 h-5 text-slate-950" />
                  </>
                )}
              </button>

              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full py-2.5 text-xs text-slate-400 hover:text-white font-bold transition text-center cursor-pointer"
                >
                  Voltar à Seleção de Modos
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Criação de Enredo e Formação de Roteiro */}
      {showEnredoCreatorModal && (
        <EnredoCreatorModal
          school={{
            id: 'custom_new_school',
            name: name || 'Sua Nova Escola de Samba',
            shortName: name || 'Nova Escola',
            division: 'avaliacao',
            colors: {
              primary: primaryColor,
              secondary: secondaryColor,
              accent: accentColor,
              text: '#ffffff',
              border: primaryColor
            },
            attributes: {
              bateria: 74 + (bonusPoints.bateria || 0),
              comissaoDeFrente: 74 + (bonusPoints.comissaoDeFrente || 0),
              evolucao: 74 + (bonusPoints.evolucao || 0),
              harmonia: 74 + (bonusPoints.harmonia || 0),
              enredo: 74 + (bonusPoints.enredo || 0),
              fantasias: 74 + (bonusPoints.fantasias || 0),
              alegorias: 74 + (bonusPoints.alegorias || 0),
              sambaEnredo: 74 + (bonusPoints.sambaEnredo || 0),
              mestreSalaPortaBandeira: 74 + (bonusPoints.mestreSalaPortaBandeira || 0)
            }
          } as School}
          division="avaliacao"
          initialTheme={customEnredo?.title || ''}
          initialNotes={customEnredo?.synopsis || ''}
          onSaveEnredo={(enr, script) => {
            setCustomEnredo(enr);
            setCustomParadeScript(script);
            soundService.playSuccess();
          }}
          onClose={() => setShowEnredoCreatorModal(false)}
        />
      )}
    </form>
  );
};
