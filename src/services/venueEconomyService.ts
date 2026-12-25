import { DivisionId, School } from '../types/carnaval';
import { PARADE_CONFIG, VenueId } from '../config/paradeConfig';

export interface VenueEconomyProfile {
  venueId: VenueId;
  shortName: string;
  fullName: string;
  location: string;
  governingLeague: string;
  divisionsSummary: string;
  capacityLabel: string;
  atmosphereSummary: string;
  architecturalLandmarks: string[];
  // Economia & Patrocínios
  sponsorshipMultiplier: number;
  sponsorAppealTitle: string;
  sponsorAppealDescription: string;
  baseParadeVisibilityPayout: number;
  // Moral da Comunidade & Quadra
  communityBondTitle: string;
  communityBondDescription: string;
  baseMoraleGainOnGoodParade: number;
  // Ensaio Técnico na Passarela
  technicalRehearsalTitle: string;
  technicalRehearsalButtonLabel: string;
  technicalRehearsalDoneLabel: string;
  technicalRehearsalDescription: string;
  technicalRehearsalCost: number;
  technicalRehearsalMoraleGain: number;
  // Imersão ao vivo (rótulos dos momentos interativos)
  liveCrowdActionLabel: string;
  liveCrowdActionSubtext: string;
  liveSponsorActionLabel: string;
  liveSponsorActionSubtext: string;
  // Narrativa de acesso/rebaixamento entre sambódromos
  promotionMilestoneNote: string;
}

export interface PostParadeVenueImpact {
  venueId: VenueId;
  venueShortName: string;
  venueFullName: string;
  crowdEnergy: number; // 0-100
  highlightedMoments: number;
  financialBonus: number;
  financialLabel: string;
  moraleDelta: number;
  sponsorValuationDeltaPercent: number;
  narrativeSummary: string;
}

export class VenueEconomyService {
  /**
   * Regra oficial do Carnaval Carioca:
   * - Grupo Especial e Série Ouro -> Sambódromo da Marquês de Sapucaí
   * - Série Prata, Série Bronze e Grupo de Avaliação -> Estrada Intendente Magalhães
   */
  public static getVenueForDivision(division: DivisionId): VenueId {
    return division === 'especial' || division === 'ouro' ? 'sapucai' : 'intendente';
  }

  public static getVenueShortName(division: DivisionId): string {
    return this.getVenueForDivision(division) === 'sapucai'
      ? 'Marquês de Sapucaí'
      : 'Intendente Magalhães';
  }

  public static getVenueFullName(division: DivisionId): string {
    return this.getVenueForDivision(division) === 'sapucai'
      ? 'Sambódromo da Marquês de Sapucaí'
      : 'Passarela Popular da Estrada Intendente Magalhães';
  }

  public static getVenueProfile(division: DivisionId): VenueEconomyProfile {
    const venueId = this.getVenueForDivision(division);
    const league = PARADE_CONFIG[division]?.leagueName || (venueId === 'sapucai' ? 'LIESA' : 'Superliga');

    if (venueId === 'sapucai') {
      const isEspecial = division === 'especial';
      return {
        venueId: 'sapucai',
        shortName: 'Marquês de Sapucaí',
        fullName: 'Sambódromo da Marquês de Sapucaí',
        location: 'Centro · Passarela Prof. Darcy Ribeiro',
        governingLeague: league,
        divisionsSummary: 'Grupo Especial e Série Ouro',
        capacityLabel: '72.000 lugares (Arquibancadas, Frisas & Camarotes)',
        atmosphereSummary: isEspecial
          ? 'Palco maior do Carnaval mundial: arquibancadas de concreto de Niemeyer, transmissão global e a apoteose sob o Arco.'
          : 'Noites eletrizantes na passarela do samba: vitrine nacional na Sapucaí valendo a vaga no Grupo Especial.',
        architecturalLandmarks: [
          'Setor 1 (Arquibancada Popular)',
          'Camarotes & Frisas de Concreto',
          'Recuo da Bateria',
          'Arco da Praça da Apoteose'
        ],
        sponsorshipMultiplier: isEspecial ? 1.35 : 1.05,
        sponsorAppealTitle: isEspecial
          ? 'Vitrine Global de TV & Grandes Marcas'
          : 'Exposição Nacional & Patrocínio de Acesso',
        sponsorAppealDescription: isEspecial
          ? 'Cotas de patrocínio valorizadas pela transmissão nacional, camarotes lotados e visibilidade máxima no Centro.'
          : 'Desfilar na Sapucaí eleva o interesse de marcas regionais e nacionais em comparação à Intendente Magalhães.',
        baseParadeVisibilityPayout: isEspecial ? 240000 : 120000,
        communityBondTitle: 'Chão da Quadra & Explosão no Setor 1',
        communityBondDescription:
          'A resposta das arquibancadas do Setor 1 e a chegada à Praça da Apoteose alimentam o orgulho da comunidade durante todo o ano.',
        baseMoraleGainOnGoodParade: isEspecial ? 6 : 7,
        technicalRehearsalTitle: 'Ensaio Técnico na Marquês de Sapucaí',
        technicalRehearsalButtonLabel: 'Realizar Ensaio Técnico na Sapucaí',
        technicalRehearsalDoneLabel: 'Ensaio na Sapucaí Concluído',
        technicalRehearsalDescription:
          'O teste oficial de fogo na passarela da Marquês de Sapucaí diante de 40 mil pessoas. Ajusta evolução, bateria no recuo e comissão de frente antes do desfile.',
        technicalRehearsalCost: isEspecial ? 80000 : 55000,
        technicalRehearsalMoraleGain: 6,
        liveCrowdActionLabel: 'Explodir Setor 1',
        liveCrowdActionSubtext: 'Levanta arquibancadas e moral da quadra',
        liveSponsorActionLabel: 'Holofote no Recuo',
        liveSponsorActionSubtext: 'Amplia exposição de TV e bônus de patrocínio',
        promotionMilestoneNote: isEspecial
          ? 'Elite absoluta na Marquês de Sapucaí sob administração da LIESA.'
          : 'Título da Série Ouro leva a escola às noites principais do Grupo Especial na Sapucaí.'
      };
    }

    const isPrata = division === 'prata';
    const isBronze = division === 'bronze';
    return {
      venueId: 'intendente',
      shortName: 'Intendente Magalhães',
      fullName: 'Passarela Popular da Estrada Intendente Magalhães',
      location: 'Campinho / Madureira · Zona Norte do Rio',
      governingLeague: league,
      divisionsSummary: 'Série Prata, Série Bronze e Grupo de Avaliação',
      capacityLabel: 'Passarela Popular de Rua (Acesso Gratuito)',
      atmosphereSummary:
        'O coração popular do Carnaval da Zona Norte: arquibancadas tubulares, pórtico da Superliga e o povo cantando colado na grade.',
      architecturalLandmarks: [
        'Concentração no Campinho',
        'Pórtico Luminoso da Superliga',
        'Arquibancadas Populares na Grade',
        'Dispersão rumo a Madureira'
      ],
      sponsorshipMultiplier: isPrata ? 0.78 : isBronze ? 0.62 : 0.5,
      sponsorAppealTitle: 'Fomento Cultural & Comércio da Zona Norte',
      sponsorAppealDescription:
        'Orçamento mais enxuto e logística econômica, sustentado por subvenções municipais, comércio local e parcerias comunitárias.',
      baseParadeVisibilityPayout: isPrata ? 65000 : isBronze ? 42000 : 28000,
      communityBondTitle: 'Festa Popular Colada na Grade',
      communityBondDescription:
        'Com entrada franca na Intendente Magalhães, a comunidade do bairro lota a avenida inteira e gera forte ganho de moral na quadra.',
      baseMoraleGainOnGoodParade: 9,
      technicalRehearsalTitle: 'Ensaio Técnico na Intendente Magalhães',
      technicalRehearsalButtonLabel: 'Realizar Ensaio na Intendente',
      technicalRehearsalDoneLabel: 'Ensaio na Intendente Concluído',
      technicalRehearsalDescription:
        'Reconhecimento oficial da pista na Estrada Intendente Magalhães (Campinho) com a comunidade colada na grade. Logística acessível e grande impulso de moral na quadra.',
      technicalRehearsalCost: isPrata ? 30000 : 20000,
      technicalRehearsalMoraleGain: 9,
      liveCrowdActionLabel: 'Inflamar a Grade',
      liveCrowdActionSubtext: 'Comunidade da Zona Norte canta em coro (+Moral)',
      liveSponsorActionLabel: 'Brilho no Pórtico',
      liveSponsorActionSubtext: 'Destaca o pavilhão no comércio local e fomento',
      promotionMilestoneNote: isPrata
        ? 'O título da Série Prata realiza o grande salto econômico e cultural: a estreia na Marquês de Sapucaí (Série Ouro)!'
        : 'Subir nas divisões da Intendente Magalhães aproxima a agremiação do sonho de desfilar na Marquês de Sapucaí.'
    };
  }

  /**
   * Calcula o impacto real de pós-desfile do sambódromo nas Finanças, Patrocínios e Moral da Quadra.
   */
  public static computePostParadeVenueImpact(
    school: School,
    options?: {
      crowdEnergy?: number;
      highlightedMoments?: number;
      timeStatus?: 'regular' | 'estouro' | 'abaixo';
      finishQuality?: number;
    }
  ): PostParadeVenueImpact {
    const profile = this.getVenueProfile(school.division);
    const finishQuality = options?.finishQuality ?? Math.round((school.barracaoProgress + school.attributes.alegorias) / 2);
    const baseEnergy = Math.min(96, Math.max(58, Math.round((school.fanBaseMorale * 0.45) + (school.attributes.harmonia * 0.35) + (finishQuality * 0.2))));
    const crowdEnergy = Math.min(100, Math.max(40, Math.round(options?.crowdEnergy ?? baseEnergy)));
    const highlightedMoments = Math.max(0, options?.highlightedMoments ?? 0);
    const timeStatus = options?.timeStatus ?? 'regular';

    const energyFactor = 0.72 + (crowdEnergy / 100) * 0.65; // ~0.98 to 1.37
    const highlightBonusFactor = 1 + Math.min(0.35, highlightedMoments * 0.08);
    const timePenaltyFactor = timeStatus === 'regular' ? 1.0 : 0.78;

    const financialBonus = Math.round(
      (profile.baseParadeVisibilityPayout * energyFactor * highlightBonusFactor * timePenaltyFactor) / 1000
    ) * 1000;

    let moraleDelta = Math.round(
      profile.baseMoraleGainOnGoodParade * (crowdEnergy / 82) + highlightedMoments * 1.2
    );
    if (timeStatus !== 'regular') {
      moraleDelta = Math.max(-4, moraleDelta - 5);
    }
    moraleDelta = Math.max(-4, Math.min(14, moraleDelta));

    const sponsorValuationDeltaPercent = Math.max(
      -5,
      Math.min(24, Math.round((crowdEnergy - 65) * 0.45 + highlightedMoments * 2.5 - (timeStatus !== 'regular' ? 6 : 0)))
    );

    const financialLabel =
      profile.venueId === 'sapucai'
        ? 'Bônus de Visibilidade, TV & Patrocínios (Sapucaí)'
        : 'Fomento Popular, Comércio Local & Patrocínio (Intendente)';

    const narrativeSummary =
      profile.venueId === 'sapucai'
        ? timeStatus !== 'regular'
          ? `A correria no fechamento da Praça da Apoteose reduziu o retorno de imagem na Sapucaí, mas a escola ainda garantiu R$ ${financialBonus.toLocaleString('pt-BR')} em visibilidade.`
          : crowdEnergy >= 85
          ? `Explosão nas arquibancadas da Marquês de Sapucaí! A repercussão na TV e nos camarotes rendeu R$ ${financialBonus.toLocaleString('pt-BR')} extras e elevou a moral da quadra em +${moraleDelta}%.`
          : `Apresentação sólida na Marquês de Sapucaí gerou R$ ${financialBonus.toLocaleString('pt-BR')} em exposição de marcas e reforçou o caixa e a moral da escola.`
        : timeStatus !== 'regular'
        ? `O deslize no cronômetro na Intendente Magalhães esfriou parte do comércio local, mas a comunidade na grade garantiu R$ ${financialBonus.toLocaleString('pt-BR')} em fomento popular.`
        : crowdEnergy >= 85
        ? `A Estrada Intendente Magalhães cantou em coro colada na grade! A festa popular da Zona Norte impulsionou a moral na quadra em +${moraleDelta}% e garantiu R$ ${financialBonus.toLocaleString('pt-BR')} em patrocínios locais.`
        : `Boa passagem pelo Pórtico da Intendente Magalhães fortaleceu o vínculo com a comunidade (+${moraleDelta}% moral) e trouxe R$ ${financialBonus.toLocaleString('pt-BR')} para a tesouraria.`;

    return {
      venueId: profile.venueId,
      venueShortName: profile.shortName,
      venueFullName: profile.fullName,
      crowdEnergy,
      highlightedMoments,
      financialBonus,
      financialLabel,
      moraleDelta,
      sponsorValuationDeltaPercent,
      narrativeSummary
    };
  }
}
