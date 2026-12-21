import {
  BarracaoNegotiationStanceId,
  BarracaoSponsorCategory,
  BarracaoSponsorQuotaContract,
  BarracaoSponsorTargetArea,
  DivisionId,
  School
} from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export const MAX_EXTRA_QUOTAS_PER_SEASON = 3;

export interface BarracaoSponsorProposal {
  id: string;
  sponsorName: string;
  category: BarracaoSponsorCategory;
  sector: string;
  quotaTitle: string;
  targetArea: BarracaoSponsorTargetArea;
  description: string;
  deliverablesBase: string;
  deliverablesPremium: string;
  baseAmount: number;
  synergyBonusPercent: number;
  synergyReason?: string;
  baseBarracaoBonus: number;
  premiumBarracaoBonus: number;
  premiumAttributeField?: 'alegorias' | 'fantasias';
  premiumMoraleDelta: number;
  premiumEnredoPenalty: number;
  premiumQualityBonus: number;
  status: 'disponivel' | 'fechada' | 'retirada';
  signedContract?: BarracaoSponsorQuotaContract;
}

export interface QuotaNegotiationOption {
  stance: BarracaoNegotiationStanceId;
  label: string;
  subtitle: string;
  proposedAmount: number;
  deltaPercent: number;
  acceptanceChance: number; // 0-100
  barracaoProgressBonus: number;
  attributeBonus?: {
    field: 'alegorias' | 'fantasias';
    amount: number;
  };
  moraleDelta: number;
  enredoCommercialPenalty: number;
  barracaoQualityBonus: number;
  deliverables: string;
  riskSummary: string;
}

export interface BarracaoNegotiationOutcome {
  accepted: boolean;
  proposal: BarracaoSponsorProposal;
  option: QuotaNegotiationOption;
  updatedSchool: School;
  contract?: BarracaoSponsorQuotaContract;
  headline: string;
  summary: string;
  cashCredited: number;
  newBudget: number;
  remainingQuotaSlots: number;
}

export interface SeasonBarracaoSponsorSummary {
  year: number;
  contracts: BarracaoSponsorQuotaContract[];
  closedCount: number;
  maxQuotas: number;
  remainingSlots: number;
  totalExtraBudget: number;
  totalMarcasBudget: number;
  totalTurismoBudget: number;
  totalBarracaoProgressBonus: number;
  totalEnredoCommercialPenalty: number;
  alegoriasQualityBonus: number;
  fantasiasQualityBonus: number;
}

interface SponsorTemplate {
  id: string;
  sponsorName: string;
  category: BarracaoSponsorCategory;
  sector: string;
  quotaTitle: string;
  targetArea: BarracaoSponsorTargetArea;
  description: string;
  deliverablesBase: string;
  deliverablesPremium: string;
  multiplier: number; // relative to division base quota
  baseBarracaoBonus: number;
  premiumBarracaoBonus: number;
  premiumAttributeField?: 'alegorias' | 'fantasias';
  premiumMoraleDelta: number;
  premiumEnredoPenalty: number;
  premiumQualityBonus: number;
  synergyThemes: string[];
  synergyKeywords: string[];
  synergyLabel: string;
}

const DIVISION_BASE_QUOTA: Record<DivisionId, number> = {
  especial: 460_000,
  ouro: 155_000,
  prata: 52_000,
  bronze: 26_000,
  avaliacao: 16_000
};

const MARCA_TEMPLATES: SponsorTemplate[] = [
  {
    id: 'marca-tintas-imperial',
    sponsorName: 'Tintas & Vernizes Guanabara',
    category: 'marca',
    sector: 'Acabamento & Estruturas',
    quotaTitle: 'Cota de Pintura & Escultura do Barracão',
    targetArea: 'alegorias',
    description:
      'Fornecimento de pigmentos metálicos, resinas de fibra e verba direta para o setor de escultura e acabamento de carros alegóricos.',
    deliverablesBase: 'Crédito técnico no livro abre-alas e placa oficial no barracão.',
    deliverablesPremium: 'Exclusividade de marca no setor de escultura + ativação comercial na concentração.',
    multiplier: 1.05,
    baseBarracaoBonus: 4,
    premiumBarracaoBonus: 8,
    premiumAttributeField: 'alegorias',
    premiumMoraleDelta: -1,
    premiumEnredoPenalty: -0.15,
    premiumQualityBonus: 0.25,
    synergyThemes: ['Carnavalesco', 'Artístico', 'Histórico', 'Cultural'],
    synergyKeywords: ['arte', 'cor', 'pintura', 'escultura', 'barroco', 'ouro', 'festa', 'barracão'],
    synergyLabel: 'Sinergia plástica com a estética do enredo'
  },
  {
    id: 'marca-cervejaria-cadencia',
    sponsorName: 'Cervejaria Cadência Carioca',
    category: 'marca',
    sector: 'Bebidas & Entretenimento',
    quotaTitle: 'Cota Extra de Caixa & Camarote da Quadra',
    targetArea: 'orcamento_geral',
    description:
      'Injeção rápida de capital para reforçar o fluxo de caixa do barracão, cobrir folha de fornecedores e bancar horas extras na reta final.',
    deliverablesBase: 'Exclusividade de venda nos ensaios de quadra e menção nas redes oficiais.',
    deliverablesPremium: 'Assinatura de marca no esquenta da concentração e ativações comerciais intensas.',
    multiplier: 1.18,
    baseBarracaoBonus: 2,
    premiumBarracaoBonus: 5,
    premiumMoraleDelta: -3,
    premiumEnredoPenalty: -0.25,
    premiumQualityBonus: 0.1,
    synergyThemes: ['Carnavalesco', 'Musical', 'Popular', 'Cultural'],
    synergyKeywords: ['samba', 'boemia', 'lapa', 'botequim', 'festa', 'carnaval', 'alegria', 'roda'],
    synergyLabel: 'Alto apelo popular junto à comunidade e ensaios'
  },
  {
    id: 'marca-textil-atelier',
    sponsorName: 'Tecidos & Plumas Atlântico Sul',
    category: 'marca',
    sector: 'Têxtil & Adereços',
    quotaTitle: 'Cota de Tecidos Nobres para o Ateliê de Fantasias',
    targetArea: 'fantasias',
    description:
      'Aporte financeiro somado ao fornecimento prioritário de paetês, acetatos, plumas sintéticas e aviamentos para as alas comerciais e da comunidade.',
    deliverablesBase: 'Selo de fornecedora oficial do ateliê de fantasias da temporada.',
    deliverablesPremium: 'Desfile de coleção cápsula na quadra e destaque comercial nas fichas técnicas das alas.',
    multiplier: 1.0,
    baseBarracaoBonus: 4,
    premiumBarracaoBonus: 8,
    premiumAttributeField: 'fantasias',
    premiumMoraleDelta: -1,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.25,
    synergyThemes: ['Artístico', 'Cultural', 'Homenagem', 'Afro-brasileiro'],
    synergyKeywords: ['moda', 'tecido', 'renda', 'bordado', 'seda', 'ouro', 'fantasia', 'realeza'],
    synergyLabel: 'Afinidade direta com a riqueza indumentária do tema'
  },
  {
    id: 'marca-banco-praca-onze',
    sponsorName: 'Banco Digital Praça Onze',
    category: 'marca',
    sector: 'Serviços Financeiros',
    quotaTitle: 'Cota de Fomento Orçamentário & Antecipação',
    targetArea: 'orcamento_geral',
    description:
      'Patrocínio corporativo de liquidez imediata voltado a escolas com boa gestão e visibilidade de mídia na temporada.',
    deliverablesBase: 'Logomarca nos uniformes de diretoria e relatórios de prestação de contas.',
    deliverablesPremium: 'Naming rights da temporada de ensaios técnicos e ação corporativa no setor de harmonia.',
    multiplier: 1.15,
    baseBarracaoBonus: 3,
    premiumBarracaoBonus: 6,
    premiumMoraleDelta: -2,
    premiumEnredoPenalty: -0.2,
    premiumQualityBonus: 0.15,
    synergyThemes: ['Social', 'Futurista', 'Tecnologia', 'Histórico'],
    synergyKeywords: ['futuro', 'trabalho', 'cidade', 'progresso', 'inovação', 'brasil', 'comércio'],
    synergyLabel: 'Alinhamento institucional com o posicionamento do enredo'
  },
  {
    id: 'marca-aco-guindastes',
    sponsorName: 'Metalúrgica & Guindastes Porto Maravilha',
    category: 'marca',
    sector: 'Engenharia & Estruturas Metálicas',
    quotaTitle: 'Cota de Chassis, Ferragens & Iluminação LED',
    targetArea: 'alegorias',
    description:
      'Aporte dedicado à serralheria, reforço estrutural de chassis e sistemas articulados de iluminação cênica para as alegorias principais.',
    deliverablesBase: 'Placa técnica nos galpões e crédito no manual de engenharia de pista.',
    deliverablesPremium: 'Exposição institucional da marca na saída da Cidade do Samba e vídeo técnico.',
    multiplier: 1.08,
    baseBarracaoBonus: 5,
    premiumBarracaoBonus: 9,
    premiumAttributeField: 'alegorias',
    premiumMoraleDelta: 0,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.3,
    synergyThemes: ['Futurista', 'Histórico', 'Regional', 'Ambiental'],
    synergyKeywords: ['ferro', 'porto', 'navio', 'máquina', 'luz', 'estrela', 'sol', 'fogo', 'cidade'],
    synergyLabel: 'Forte aderência técnica para grandes estruturas cênicas'
  },
  {
    id: 'marca-cosmeticos-raiz',
    sponsorName: 'Essência Brasil Cosméticos',
    category: 'marca',
    sector: 'Beleza & Bem-Estar',
    quotaTitle: 'Cota de Maquiagem Cênica & Alas Coreografadas',
    targetArea: 'fantasias',
    description:
      'Patrocínio para adereços de cabeça, pintura corporal artística e acabamento visual da comissão de frente e alas femininas.',
    deliverablesBase: 'Parceria de camarim nos ensaios de rua e menção nas plataformas digitais.',
    deliverablesPremium: 'Ativação de marca na maquiagem das musas e destaques com cobertura de imprensa.',
    multiplier: 0.96,
    baseBarracaoBonus: 3,
    premiumBarracaoBonus: 7,
    premiumAttributeField: 'fantasias',
    premiumMoraleDelta: 1,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.2,
    synergyThemes: ['Ambiental', 'Afro-brasileiro', 'Indígena', 'Homenagem'],
    synergyKeywords: ['floresta', 'erva', 'banho', 'cheiro', 'mulher', 'beleza', 'natureza', 'amazônia', 'bahia'],
    synergyLabel: 'Sinergia orgânica com a narrativa estética do enredo'
  }
];

const TURISMO_TEMPLATES: SponsorTemplate[] = [
  {
    id: 'turismo-rio-cultura',
    sponsorName: 'Secretaria de Turismo do Estado do Rio (TurisRio)',
    category: 'turismo',
    sector: 'Órgão Estadual de Turismo',
    quotaTitle: 'Fomento Turístico — Vitrine Cultural do Barracão',
    targetArea: 'orcamento_geral',
    description:
      'Convênio estadual de promoção turística que financia parte da montagem no barracão em troca de visitação guiada e divulgação do destino Rio.',
    deliverablesBase: 'Abertura controlada do barracão para roteiros turísticos e selo estadual no programa.',
    deliverablesPremium: 'Setor cenográfico dedicado às paisagens fluminenses + recepção oficial de imprensa internacional.',
    multiplier: 1.12,
    baseBarracaoBonus: 3,
    premiumBarracaoBonus: 6,
    premiumMoraleDelta: 2,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.2,
    synergyThemes: ['Histórico', 'Cultural', 'Carnavalesco', 'Regional'],
    synergyKeywords: ['rio', 'guanabara', 'carioca', 'subúrbio', 'serra', 'mar', 'baía', 'copacabana', 'madureira'],
    synergyLabel: 'Bônus de destino fluminense (+20% pelo enredo)'
  },
  {
    id: 'turismo-bahia-destino',
    sponsorName: 'Superintendência de Fomento ao Turismo da Bahia',
    category: 'turismo',
    sector: 'Órgão Estadual de Turismo',
    quotaTitle: 'Cota Cultural — Rota de Todos os Santos',
    targetArea: 'fantasias',
    description:
      'Fomento voltado à preservação de matrizes culturais, indumentária tradicional e baianas, reforçando o orçamento do ateliê e do barracão.',
    deliverablesBase: 'Destaque à tradição das baianas e material promocional na semana pré-desfile.',
    deliverablesPremium: 'Ala coreografada celebrando o patrimônio baiano com chancela oficial de turismo cultural.',
    multiplier: 1.16,
    baseBarracaoBonus: 4,
    premiumBarracaoBonus: 7,
    premiumAttributeField: 'fantasias',
    premiumMoraleDelta: 2,
    premiumEnredoPenalty: -0.05,
    premiumQualityBonus: 0.25,
    synergyThemes: ['Afro-brasileiro', 'Religioso', 'Regional', 'Cultural'],
    synergyKeywords: ['bahia', 'salvador', 'axé', 'orixá', 'baiana', 'pelourinho', 'recôncavo', 'dendê', 'candomblé'],
    synergyLabel: 'Forte convergência cultural com o enredo'
  },
  {
    id: 'turismo-amazonia-viva',
    sponsorName: 'Consórcio Visite Amazônia & Ecoturismo',
    category: 'turismo',
    sector: 'Órgão Regional de Ecoturismo',
    quotaTitle: 'Cota Floresta Viva — Alegorias Sustentáveis',
    targetArea: 'alegorias',
    description:
      'Repasse de órgão interestadual de ecoturismo para financiar carros alegóricos com materiais reaproveitados, iluminação verde e impacto visual.',
    deliverablesBase: 'Selo de barracão sustentável e campanha de turismo ecológico nas redes da escola.',
    deliverablesPremium: 'Alegoria-vitrine com selo oficial de biodiversidade amazônica e delegação institucional na avenida.',
    multiplier: 1.2,
    baseBarracaoBonus: 4,
    premiumBarracaoBonus: 8,
    premiumAttributeField: 'alegorias',
    premiumMoraleDelta: 1,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.25,
    synergyThemes: ['Ambiental', 'Indígena', 'Regional', 'Mitológico'],
    synergyKeywords: ['amazônia', 'floresta', 'rio', 'indígena', 'folha', 'água', 'fauna', 'natureza', 'parintins', 'pará'],
    synergyLabel: 'Convergência ambiental e regional máxima'
  },
  {
    id: 'turismo-minas-historica',
    sponsorName: 'Circuito Cidades Históricas de Minas Gerais',
    category: 'turismo',
    sector: 'Órgão de Turismo Patrimonial',
    quotaTitle: 'Cota Patrimônio Barroco — Escultura & Memória',
    targetArea: 'alegorias',
    description:
      'Aporte de fomento turístico focado na valorização histórica, escultura artística e pesquisa iconográfica do enredo no barracão.',
    deliverablesBase: 'Exposição de croquis do enredo em circuito cultural e menção institucional.',
    deliverablesPremium: 'Painel escultórico temático em destaque no barracão com caravana cultural de prefeituras mineiras.',
    multiplier: 1.1,
    baseBarracaoBonus: 4,
    premiumBarracaoBonus: 7,
    premiumAttributeField: 'alegorias',
    premiumMoraleDelta: 1,
    premiumEnredoPenalty: -0.05,
    premiumQualityBonus: 0.25,
    synergyThemes: ['Histórico', 'Artístico', 'Religioso', 'Regional'],
    synergyKeywords: ['minas', 'ouro', 'barroco', 'aleijadinho', 'história', 'império', 'serra', 'patrimônio', 'igreja'],
    synergyLabel: 'Alinhamento patrimonial com a pesquisa histórica'
  },
  {
    id: 'turismo-nordeste-rota-sol',
    sponsorName: 'Agência Integrada Rota do Sol Nordeste',
    category: 'turismo',
    sector: 'Consórcio Turístico Regional',
    quotaTitle: 'Cota Cultura Popular & Grandes Festas',
    targetArea: 'fantasias',
    description:
      'Incentivo regional que amplia o orçamento de fantasias e adereços em troca de visibilidade para as rotas culturais e festivas do Nordeste.',
    deliverablesBase: 'Presença de estandarte turístico na feijoada oficial e divulgação digital.',
    deliverablesPremium: 'Tripé cultural promocional na concentração e parceria com artesãos nordestinos no ateliê.',
    multiplier: 1.14,
    baseBarracaoBonus: 3,
    premiumBarracaoBonus: 7,
    premiumAttributeField: 'fantasias',
    premiumMoraleDelta: 2,
    premiumEnredoPenalty: -0.1,
    premiumQualityBonus: 0.2,
    synergyThemes: ['Regional', 'Cultural', 'Literário', 'Musical'],
    synergyKeywords: ['nordeste', 'sertão', 'cordel', 'frevo', 'maracatu', 'pernambuco', 'ceará', 'maranhão', 'sol', 'forró'],
    synergyLabel: 'Sinergia direta com raízes culturais nordestinas'
  },
  {
    id: 'turismo-embratur-brasil',
    sponsorName: 'Agência Nacional de Promoção do Turismo Cultural',
    category: 'turismo',
    sector: 'Órgão Nacional de Turismo',
    quotaTitle: 'Cota Vitrine Internacional do Carnaval Brasileiro',
    targetArea: 'orcamento_geral',
    description:
      'Verba federal de difusão internacional do Carnaval destinada a ampliar o orçamento de barracão e elevar o padrão de espetáculo na avenida.',
    deliverablesBase: 'Cessão de imagens de bastidores do barracão para campanhas no exterior.',
    deliverablesPremium: 'Comitiva de jornalistas estrangeiros no barracão + exigência de alto rigor cenográfico.',
    multiplier: 1.24,
    baseBarracaoBonus: 3,
    premiumBarracaoBonus: 6,
    premiumMoraleDelta: 1,
    premiumEnredoPenalty: -0.05,
    premiumQualityBonus: 0.2,
    synergyThemes: ['Histórico', 'Cultural', 'Afro-brasileiro', 'Ambiental', 'Homenagem'],
    synergyKeywords: ['brasil', 'povo', 'nação', 'mundo', 'terra', 'cultura', 'identidade', 'carnaval'],
    synergyLabel: 'Destaque nacional para difusão turística internacional'
  }
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function roundToThousand(value: number): number {
  if (value >= 100_000) return Math.round(value / 5_000) * 5_000;
  if (value >= 30_000) return Math.round(value / 1_000) * 1_000;
  return Math.round(value / 500) * 500;
}

function getSchoolTotalTitles(school: School): number {
  const historical =
    (school.honors?.historicalEspecialTitles || 0) +
    (school.honors?.historicalOuroTitles || 0) * 0.5;
  const inGame = (school.honors?.inGameAchievements || []).filter((a) =>
    a.badgeType.startsWith('champion_')
  ).length;
  return historical + inGame;
}

function getEnredoSearchCorpus(school: School): { theme: string; corpus: string } {
  const enredo = school.currentEnredo;
  if (!enredo) return { theme: '', corpus: '' };
  const theme = `${enredo.themeType || ''} ${enredo.labClassification?.primaryCategory || ''} ${enredo.labClassification?.secondaryCategory || ''}`.toLowerCase();
  const corpus = [
    enredo.title,
    enredo.synopsis || '',
    enredo.themeType || '',
    enredo.labClassification?.primaryCategory || '',
    enredo.labClassification?.secondaryCategory || '',
    ...(enredo.labClassification?.detectedSignals || [])
  ]
    .join(' ')
    .toLowerCase();
  return { theme, corpus };
}

function computeSynergy(school: School, template: SponsorTemplate): { bonusPercent: number; reason?: string } {
  const { theme, corpus } = getEnredoSearchCorpus(school);
  if (!corpus) return { bonusPercent: 0 };

  const keywordHit = template.synergyKeywords.some((kw) => corpus.includes(kw));
  const themeHit = template.synergyThemes.some((t) => theme.includes(t.toLowerCase()));

  if (keywordHit && themeHit) {
    return {
      bonusPercent: template.category === 'turismo' ? 24 : 18,
      reason: template.synergyLabel
    };
  }
  if (keywordHit || themeHit) {
    return {
      bonusPercent: template.category === 'turismo' ? 15 : 10,
      reason: template.synergyLabel
    };
  }
  return { bonusPercent: 0 };
}

function pickSeasonTemplates(
  templates: SponsorTemplate[],
  school: School,
  currentYear: number,
  count: number
): SponsorTemplate[] {
  // Always prioritize templates with active enredo synergy, then fill deterministically for the season
  const scored = templates.map((tpl) => {
    const syn = computeSynergy(school, tpl);
    const seed = hashString(`${school.id}-${currentYear}-${tpl.id}`) % 1000;
    return { tpl, score: syn.bonusPercent * 100 + seed };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((item) => item.tpl);
}

export class BarracaoSponsorService {
  /**
   * Generates the curated seasonal proposals (3 Commercial Brands + 3 Tourism Organs)
   * tailored to division, prestige, morale, and current Enredo synergy.
   */
  public static getSeasonProposals(school: School, currentYear: number): BarracaoSponsorProposal[] {
    const divisionBase = DIVISION_BASE_QUOTA[school.division] || 40_000;
    const prestigeFactor =
      1 +
      Math.min(0.28, getSchoolTotalTitles(school) * 0.015) +
      Math.max(-0.08, ((school.fanBaseMorale ?? 75) - 70) * 0.003);

    const activeContracts = (school.barracaoSponsorQuotas || []).filter((c) => c.year === currentYear);
    const rejectedIds = new Set(
      (school.rejectedBarracaoSponsorIds || [])
        .filter((r) => r.year === currentYear)
        .map((r) => r.proposalId)
    );

    const selectedMarcas = pickSeasonTemplates(MARCA_TEMPLATES, school, currentYear, 3);
    const selectedTurismo = pickSeasonTemplates(TURISMO_TEMPLATES, school, currentYear, 3);

    // Ensure any already-signed or rejected proposal from this season remains visible in the list
    const allTemplatesById = new Map<string, SponsorTemplate>(
      [...MARCA_TEMPLATES, ...TURISMO_TEMPLATES].map((t) => [t.id, t])
    );

    const chosenIds = new Set<string>([...selectedMarcas, ...selectedTurismo].map((t) => t.id));
    for (const contract of activeContracts) {
      if (!chosenIds.has(contract.proposalId) && allTemplatesById.has(contract.proposalId)) {
        const tpl = allTemplatesById.get(contract.proposalId)!;
        if (tpl.category === 'marca') selectedMarcas[selectedMarcas.length - 1] = tpl;
        else selectedTurismo[selectedTurismo.length - 1] = tpl;
        chosenIds.add(tpl.id);
      }
    }

    const combined = [...selectedMarcas, ...selectedTurismo];

    return combined.map((tpl) => {
      const synergy = computeSynergy(school, tpl);
      const rawBase = divisionBase * tpl.multiplier * prestigeFactor * (1 + synergy.bonusPercent / 100);
      const baseAmount = roundToThousand(rawBase);

      const signedContract = activeContracts.find((c) => c.proposalId === tpl.id);
      const isRejected = rejectedIds.has(tpl.id);

      return {
        id: tpl.id,
        sponsorName: tpl.sponsorName,
        category: tpl.category,
        sector: tpl.sector,
        quotaTitle: tpl.quotaTitle,
        targetArea: tpl.targetArea,
        description: tpl.description,
        deliverablesBase: tpl.deliverablesBase,
        deliverablesPremium: tpl.deliverablesPremium,
        baseAmount,
        synergyBonusPercent: synergy.bonusPercent,
        synergyReason: synergy.reason,
        baseBarracaoBonus: tpl.baseBarracaoBonus,
        premiumBarracaoBonus: tpl.premiumBarracaoBonus,
        premiumAttributeField: tpl.premiumAttributeField,
        premiumMoraleDelta: tpl.premiumMoraleDelta,
        premiumEnredoPenalty: tpl.premiumEnredoPenalty,
        premiumQualityBonus: tpl.premiumQualityBonus,
        status: signedContract ? 'fechada' : isRejected ? 'retirada' : 'disponivel',
        signedContract
      };
    });
  }

  /**
   * Builds 3 fast, transparent negotiation postures for a given proposal.
   */
  public static buildQuotaNegotiationOptions(
    school: School,
    proposal: BarracaoSponsorProposal
  ): QuotaNegotiationOption[] {
    const prestigeBonus = Math.min(10, Math.round(getSchoolTotalTitles(school) * 0.6));
    const moraleBonus = Math.round(((school.fanBaseMorale ?? 75) - 70) * 0.2);
    const synergyChanceBonus = proposal.synergyBonusPercent > 0 ? 7 : 0;
    const divisionBonus =
      school.division === 'especial' ? 6 : school.division === 'ouro' ? 3 : 0;

    const counterChance = Math.max(
      58,
      Math.min(86, 68 + prestigeBonus + moraleBonus + synergyChanceBonus + divisionBonus)
    );
    const premiumChance = Math.max(
      46,
      Math.min(76, 54 + prestigeBonus + moraleBonus + synergyChanceBonus + divisionBonus)
    );

    const counterAmount = roundToThousand(proposal.baseAmount * 1.22);
    const premiumAmount = roundToThousand(proposal.baseAmount * 1.4);

    const attrBonus = proposal.premiumAttributeField
      ? { field: proposal.premiumAttributeField, amount: 1 }
      : undefined;

    const tradeOffParts: string[] = [];
    if (proposal.premiumMoraleDelta < 0) {
      tradeOffParts.push(`${proposal.premiumMoraleDelta} moral da comunidade`);
    } else if (proposal.premiumMoraleDelta > 0) {
      tradeOffParts.push(`+${proposal.premiumMoraleDelta} moral da comunidade`);
    }
    if (proposal.premiumEnredoPenalty < 0) {
      tradeOffParts.push(`${proposal.premiumEnredoPenalty.toFixed(2)} pts de pressão comercial em Enredo`);
    }

    return [
      {
        stance: 'aceitar_base',
        label: 'Aceitar Proposta Original',
        subtitle: 'Assinatura imediata sem desgaste político ou risco de desistência.',
        proposedAmount: proposal.baseAmount,
        deltaPercent: 0,
        acceptanceChance: 100,
        barracaoProgressBonus: proposal.baseBarracaoBonus,
        moraleDelta: proposal.category === 'turismo' ? 1 : 0,
        enredoCommercialPenalty: 0,
        barracaoQualityBonus: Math.round(proposal.premiumQualityBonus * 0.5 * 100) / 100,
        deliverables: proposal.deliverablesBase,
        riskSummary: 'Fechamento garantido · Zero desgaste artístico'
      },
      {
        stance: 'contraproposta',
        label: 'Pedir Contraproposta (+22%)',
        subtitle: 'Pressiona a diretoria comercial por uma fatia maior para o barracão.',
        proposedAmount: counterAmount,
        deltaPercent: 22,
        acceptanceChance: counterChance,
        barracaoProgressBonus: proposal.baseBarracaoBonus + 1,
        moraleDelta: proposal.category === 'turismo' ? 1 : 0,
        enredoCommercialPenalty: 0,
        barracaoQualityBonus: Math.round(proposal.premiumQualityBonus * 0.7 * 100) / 100,
        deliverables: proposal.deliverablesBase,
        riskSummary: `${100 - counterChance}% de chance de retirada da mesa nesta temporada`
      },
      {
        stance: 'cota_premium',
        label: 'Negociar Cota Premium (+40%)',
        subtitle: 'Aporte máximo + reforço de acabamento no barracão em troca de contrapartida ampliada.',
        proposedAmount: premiumAmount,
        deltaPercent: 40,
        acceptanceChance: premiumChance,
        barracaoProgressBonus: proposal.premiumBarracaoBonus,
        attributeBonus: attrBonus,
        moraleDelta: proposal.premiumMoraleDelta,
        enredoCommercialPenalty: proposal.premiumEnredoPenalty,
        barracaoQualityBonus: proposal.premiumQualityBonus,
        deliverables: proposal.deliverablesPremium,
        riskSummary:
          tradeOffParts.length > 0
            ? `${100 - premiumChance}% risco de recusa · ${tradeOffParts.join(' · ')}`
            : `${100 - premiumChance}% risco de recusa na mesa`
      }
    ];
  }

  /**
   * Executes the negotiation and returns the updated school + post-negotiation report.
   */
  public static resolveQuotaNegotiation(
    school: School,
    proposal: BarracaoSponsorProposal,
    stance: BarracaoNegotiationStanceId,
    currentYear: number
  ): BarracaoNegotiationOutcome {
    const summaryBefore = this.getSeasonSummary(school, currentYear);
    const options = this.buildQuotaNegotiationOptions(school, proposal);
    const chosen = options.find((o) => o.stance === stance) || options[0];

    if (summaryBefore.remainingSlots <= 0) {
      return {
        accepted: false,
        proposal,
        option: chosen,
        updatedSchool: school,
        headline: 'Limite de cotas extras atingido na temporada',
        summary: `A ${cleanSchoolName(school)} já fechou todas as ${MAX_EXTRA_QUOTAS_PER_SEASON} cotas extras de barracão permitidas para ${currentYear}.`,
        cashCredited: 0,
        newBudget: school.budget,
        remainingQuotaSlots: 0
      };
    }

    const roll = Math.random() * 100;
    const accepted = chosen.acceptanceChance >= 100 || roll <= chosen.acceptanceChance;

    if (!accepted) {
      const updatedSchool: School = {
        ...school,
        rejectedBarracaoSponsorIds: [
          ...(school.rejectedBarracaoSponsorIds || []),
          {
            year: currentYear,
            proposalId: proposal.id,
            sponsorName: proposal.sponsorName,
            stance
          }
        ]
      };

      return {
        accepted: false,
        proposal: { ...proposal, status: 'retirada' },
        option: chosen,
        updatedSchool,
        headline: `${proposal.sponsorName} encerrou as negociações`,
        summary: `A pedida de R$ ${chosen.proposedAmount.toLocaleString('pt-BR')} (+${chosen.deltaPercent}%) ficou acima do teto aprovado pelo comitê da ${proposal.sponsorName}, que retirou a proposta para ${currentYear}.`,
        cashCredited: 0,
        newBudget: school.budget,
        remainingQuotaSlots: summaryBefore.remainingSlots
      };
    }

    const contract: BarracaoSponsorQuotaContract = {
      id: `bquota-${currentYear}-${proposal.id}-${Date.now()}`,
      proposalId: proposal.id,
      sponsorName: proposal.sponsorName,
      category: proposal.category,
      sector: proposal.sector,
      quotaTitle: proposal.quotaTitle,
      targetArea: proposal.targetArea,
      baseAmount: proposal.baseAmount,
      negotiatedAmount: chosen.proposedAmount,
      stance,
      barracaoProgressBonus: chosen.barracaoProgressBonus,
      attributeBonus: chosen.attributeBonus,
      moraleDelta: chosen.moraleDelta,
      enredoCommercialPenalty: chosen.enredoCommercialPenalty,
      barracaoQualityBonus: chosen.barracaoQualityBonus,
      deliverables: chosen.deliverables,
      synergyNote: proposal.synergyReason,
      year: currentYear,
      signedAt: new Date().toISOString()
    };

    const newBudget = school.budget + chosen.proposedAmount;
    const newProgress = Math.min(100, (school.barracaoProgress || 0) + chosen.barracaoProgressBonus);
    const newMorale = Math.max(
      10,
      Math.min(100, (school.fanBaseMorale ?? 75) + chosen.moraleDelta)
    );

    const updatedAttributes = { ...school.attributes };
    if (chosen.attributeBonus) {
      const field = chosen.attributeBonus.field;
      updatedAttributes[field] = Math.min(99, (updatedAttributes[field] || 80) + chosen.attributeBonus.amount);
    }

    const updatedSchool: School = {
      ...school,
      budget: newBudget,
      barracaoProgress: newProgress,
      fanBaseMorale: newMorale,
      attributes: updatedAttributes,
      barracaoSponsorQuotas: [...(school.barracaoSponsorQuotas || []), contract],
      financas: school.financas
        ? {
            ...school.financas,
            saldoCaixa: school.financas.saldoCaixa + chosen.proposedAmount
          }
        : school.financas
    };

    const remainingAfter = Math.max(0, MAX_EXTRA_QUOTAS_PER_SEASON - (summaryBefore.closedCount + 1));

    return {
      accepted: true,
      proposal: { ...proposal, status: 'fechada', signedContract: contract },
      option: chosen,
      updatedSchool,
      contract,
      headline: `Cota fechada com ${proposal.sponsorName}`,
      summary: `R$ ${chosen.proposedAmount.toLocaleString('pt-BR')} creditados imediatamente no orçamento da escola, com +${chosen.barracaoProgressBonus}% de avanço no barracão.`,
      cashCredited: chosen.proposedAmount,
      newBudget,
      remainingQuotaSlots: remainingAfter
    };
  }

  /**
   * Aggregates active extra Barracão sponsorship quotas for the current season.
   * When `currentYear` is omitted (e.g. inside parade scoring), uses the latest active contract year on the school.
   */
  public static getSeasonSummary(school: School, currentYear?: number): SeasonBarracaoSponsorSummary {
    const allContracts = school.barracaoSponsorQuotas || [];
    const resolvedYear =
      currentYear ??
      (allContracts.length > 0
        ? Math.max(...allContracts.map((c) => c.year))
        : new Date().getFullYear());

    const contracts = allContracts.filter((c) => c.year === resolvedYear);

    const totalExtraBudget = contracts.reduce((acc, c) => acc + c.negotiatedAmount, 0);
    const totalMarcasBudget = contracts
      .filter((c) => c.category === 'marca')
      .reduce((acc, c) => acc + c.negotiatedAmount, 0);
    const totalTurismoBudget = contracts
      .filter((c) => c.category === 'turismo')
      .reduce((acc, c) => acc + c.negotiatedAmount, 0);
    const totalBarracaoProgressBonus = contracts.reduce((acc, c) => acc + c.barracaoProgressBonus, 0);
    const totalEnredoCommercialPenalty = Math.round(
      contracts.reduce((acc, c) => acc + (c.enredoCommercialPenalty || 0), 0) * 100
    ) / 100;

    const alegoriasQualityBonus = Math.round(
      contracts
        .filter((c) => c.targetArea === 'alegorias' || c.targetArea === 'orcamento_geral')
        .reduce((acc, c) => acc + (c.barracaoQualityBonus || 0), 0) * 100
    ) / 100;

    const fantasiasQualityBonus = Math.round(
      contracts
        .filter((c) => c.targetArea === 'fantasias' || c.targetArea === 'orcamento_geral')
        .reduce((acc, c) => acc + (c.barracaoQualityBonus || 0), 0) * 100
    ) / 100;

    return {
      year: resolvedYear,
      contracts,
      closedCount: contracts.length,
      maxQuotas: MAX_EXTRA_QUOTAS_PER_SEASON,
      remainingSlots: Math.max(0, MAX_EXTRA_QUOTAS_PER_SEASON - contracts.length),
      totalExtraBudget,
      totalMarcasBudget,
      totalTurismoBudget,
      totalBarracaoProgressBonus,
      totalEnredoCommercialPenalty,
      alegoriasQualityBonus,
      fantasiasQualityBonus
    };
  }

  public static getTargetAreaLabel(area: BarracaoSponsorTargetArea): string {
    if (area === 'alegorias') return 'Alegorias & Escultura';
    if (area === 'fantasias') return 'Fantasias & Ateliê';
    return 'Orçamento Geral do Barracão';
  }
}
