/**
 * REGISTRO HISTÓRICO OFICIAL DO GRUPO DE AVALIAÇÃO (SUPERLIGA CARNAVALESCA / QUINTA DIVISÃO)
 *
 * Fonte da verdade para resultados históricos oficiais, colocações, enredos
 * e movimentações de acesso e afastamento/rebaixamento do Grupo de Avaliação (5ª divisão)
 * do Carnaval Carioca.
 */

import type { YearHistory } from '../types/carnaval';

export interface AvaliacaoStandingRecord {
  rank: number;
  nightRank?: number;
  night?: string;
  league?: string;
  schoolId: string;
  schoolName: string;
  totalScore?: number;
  enredo?: string;
  promoted?: boolean; // Subiu para a Série Bronze (4ª divisão)
  relegated?: boolean; // Rebaixada / Afastada (suspensa)
  suspended?: boolean; // Afastada / Suspensa por no mínimo 1 ano
  isHorsConcours?: boolean; // Desfilou sem julgamento / Não desfilou / Desclassificada
  statusDescription?: string;
}

export interface AvaliacaoHistoricalCarnaval {
  year: number;
  standings: AvaliacaoStandingRecord[];
  subgroups?: {
    noite1?: AvaliacaoStandingRecord[];
    noite2?: AvaliacaoStandingRecord[];
    superliga?: AvaliacaoStandingRecord[];
    liesb?: AvaliacaoStandingRecord[];
    livres?: AvaliacaoStandingRecord[];
  };
  notes?: string;
  championNames: string[];
  viceChampionNames: string[];
  promotedNames: string[];
  relegatedNames: string[];
  totalSchools: number;
  isNoCarnaval?: boolean;
}

/**
 * Resultados Oficiais do Grupo de Avaliação (5ª divisão) catalogados por ano
 */
export const OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS: Record<number, AvaliacaoStandingRecord[]> = {
  2026: [
    {
      rank: 1,
      schoolId: 'casa_de_malandro',
      schoolName: 'Casa de Malandro',
      enredo: 'Quem Bebe Marafo, Não Pega Feitiço',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 2,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil É o Nome',
      enredo: 'Lendária Criação Karajás',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 3,
      schoolId: 'academicos_de_madureira',
      schoolName: 'Acadêmicos de Madureira',
      enredo: 'Aquarela Brasileira',
      promoted: true,
      statusDescription: '3º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 4,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'O Rugido da Liberdade: O Arame Risca o Chão da História',
      promoted: true,
      statusDescription: '4º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 5,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'Um Folclore Aquarelado e um Jacarepaguá Coroado',
      promoted: true,
      statusDescription: '5º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 6,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Bois do Meu Brasil: Um Encontro de Encantarias',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'academicos_da_pedra_branca',
      schoolName: 'Acadêmicos da Pedra Branca',
      enredo: 'CAPS, de Médico ao Louco Todo Mundo Tem um Pouco no Carnaval das Loucuras',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'No Enigmático 7, o Império Ricardense Desvenda as Sete Chaves da Mística do Universo',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Eu Só Quero É Ser Feliz',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'imperio_da_resistencia',
      schoolName: 'Império da Resistência',
      enredo: 'Machado de Guerra, Meu Thor é Negão',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'raca_rubro_negra',
      schoolName: 'Raça Rubro-Negra',
      enredo: 'Xirê da Superação – O Chamado dos Orixás para Seguir em Frente',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'A Terra do Pau-Brasil, Cabral Disse Que Descobriu… Alguém Viu??',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Do Berço à Maior Idade: Crescer com Proteção e Amor... ECA 35 Anos de Dignidade',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'renascer_de_nova_iguacu',
      schoolName: 'Renascer de Nova Iguaçu',
      enredo: 'A Renascer é Fogo',
      statusDescription: '14º Lugar'
    }
  ],
  2025: [
    {
      rank: 1,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Anastácia',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 2,
      schoolId: 'novo_imperio',
      schoolName: 'Novo Império',
      enredo: 'Sincretismo e Magia: As Bênçãos de Xangô e Nossa Senhora no Carnaval da Novo Império',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 3,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'Chico Mendes Coroado',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Sob o Céu Iluminado, Cidade de Deus Anuncia: Chegou o Circo – Salve o Povo Cigano, Andarilhos da Alegria',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'imperio_da_resistencia',
      schoolName: 'Império da Resistência',
      enredo: 'Malandros e Malandras Cariocas',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_do_valqueire',
      schoolName: 'Unidos do Valqueire',
      enredo: 'Festas Suburbanas',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Bem Aventuradas São as Mulheres Negras do Brasil',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil É o Nome',
      enredo: 'China – Legado Milenar',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Na Raiz da Paixão, Renasce uma Escola',
      statusDescription: '9º Lugar'
    }
  ],
  2024: [
    {
      rank: 1,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Criança Brasil: Um Sonho, Uma Esperança...',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_recreio',
      schoolName: 'Acadêmicos do Recreio',
      enredo: 'Do Plano ao Vertical, o Mar, o Verde e a Terra… Esse É Meu Lugar – Recreio, Vim Pra Ficar',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Vestido de Alegria ou Embalado na Fé, Sou Brasileiro e Vou Festejar o Ano Inteiro',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'novo_imperio',
      schoolName: 'Novo Império',
      enredo: 'Se Avexe Não!!! Tem Xote, Xaxado e Baião no Arraiá da Novo Império',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'imperio_da_resistencia',
      schoolName: 'Império da Resistência',
      enredo: 'Dê Licença, Somos Resistência, ou, Pedrinhas Miudinhas de Luanda aê!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'Regido pela Sorte da Magia Cigana',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'renascer_de_nova_iguacu',
      schoolName: 'Renascer de Nova Iguaçu',
      enredo: 'Na Corda Bamba, ou no Picadeiro, Somos Artistas Brasileiros',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperio_do_vale',
      schoolName: 'Império do Vale',
      enredo: 'Quelé, a Rainha do Vale',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Sou Brasileiro, Privilégio de Poucos, Anseio de Muitos',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'america_samba_e_paixao',
      schoolName: 'América Samba e Paixão',
      enredo: 'Rubem Confete: o Griô do América, do Samba e da Paixão',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Amir Haddad, da Lapa ao Cabral… Carnavalizando o Teatro, Teatralizando o Carnaval',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'uniao_do_vilar_carioca',
      schoolName: 'União do Vilar Carioca',
      enredo: 'A Dona dos Ventos, Senhora das Tempestades, a Força Bárbara de Toda Mulher Brasileira',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'academicos_da_pedra_branca',
      schoolName: 'Acadêmicos da Pedra Branca',
      enredo: 'Coleções, Um Paraíso de Preciosas Raridades!',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'academicos_do_anil',
      schoolName: 'Acadêmicos do Anil',
      enredo: 'Vila Mimosa, Uma História de Luta, Resistência e Dor',
      statusDescription: '14º Lugar'
    }
  ]
};

/**
 * Subgrupos / noites ou ligas por ano no Grupo de Avaliação (quando houver)
 */
export const OFFICIAL_AVALIACAO_HISTORICAL_SUBGROUPS: Record<
  number,
  AvaliacaoHistoricalCarnaval['subgroups']
> = {};

/**
 * Notas históricas oficiais do Grupo de Avaliação (5ª divisão)
 */
export const OFFICIAL_AVALIACAO_NOTES_BY_YEAR: Record<number, string> = {
  2026: 'Grupo de Avaliação 2026 (Superliga Carnavalesca / Quinta Divisão): 14 escolas desfilaram na Intendente Magalhães. Casa de Malandro (campeã), Difícil É o Nome (vice), Acadêmicos de Madureira (3ª), Arame de Ricardo (4ª) e Coroado de Jacarepaguá (5ª) conquistaram o acesso à Série Bronze de 2027.',
  2025: 'Grupo de Avaliação 2025 (Superliga Carnavalesca / Quinta Divisão): 9 escolas desfilaram na Intendente Magalhães. Rosa de Ouro (campeã) e Novo Império (vice-campeã) conquistaram o acesso à Série Bronze de 2026.',
  2024: 'Grupo de Avaliação 2024 (Superliga Carnavalesca / Quinta Divisão): 14 escolas desfilaram na Intendente Magalhães. Unidos da Vila Kennedy (campeã) e Acadêmicos do Recreio (vice-campeã) conquistaram o acesso à Série Bronze de 2025.'
};

/**
 * Retorna lista de carnavais históricos do Grupo de Avaliação catalogados somados aos simulados no save
 */
export function getHistoricalAvaliacaoCarnavalsList(
  inGameHistory: YearHistory[] = []
): AvaliacaoHistoricalCarnaval[] {
  const result: AvaliacaoHistoricalCarnaval[] = [];

  // Anos simulados in-game (> 2026)
  const inGameYears = inGameHistory
    .filter((h) => h.year > 2026 && h.avaliacaoStandings && h.avaliacaoStandings.length > 0)
    .sort((a, b) => b.year - a.year);

  inGameYears.forEach((h) => {
    const stands = h.avaliacaoStandings || [];
    const champs = stands.filter((s) => s.rank === 1).map((s) => s.schoolName);
    const vices = stands.filter((s) => s.rank === 2).map((s) => s.schoolName);
    const promoted =
      h.avaliacaoPromoted && h.avaliacaoPromoted.length > 0
        ? h.avaliacaoPromoted
        : h.avaliacaoChampion
        ? [h.avaliacaoChampion]
        : champs;
    const suspended = h.avaliacaoSuspended || [];

    result.push({
      year: h.year,
      standings: stands.map((s) => {
        const isPromoted =
          promoted.includes(s.schoolName) ||
          (s.schoolId ? promoted.includes(s.schoolId) : false) ||
          s.rank === 1;
        const isSuspended =
          suspended.includes(s.schoolName) ||
          (s.schoolId ? suspended.includes(s.schoolId) : false);
        return {
          rank: s.rank,
          schoolId: s.schoolId || '',
          schoolName: s.schoolName,
          enredo:
            s.enredo ||
            (s.schoolId ? h.schoolEnredos?.[s.schoolId] : undefined) ||
            h.schoolEnredos?.[s.schoolName],
          totalScore: s.totalScore,
          promoted: isPromoted,
          relegated: isSuspended,
          suspended: isSuspended,
          statusDescription:
            s.rank === 1
              ? 'Campeã • Subiu para a Série Bronze'
              : isPromoted
              ? 'Subiu para a Série Bronze'
              : isSuspended
              ? 'Afastada (Mín. 1 ano fora)'
              : undefined
        };
      }),
      notes: `Grupo de Avaliação simulado durante o save (Ano ${h.year}).`,
      championNames: champs,
      viceChampionNames: vices,
      promotedNames: promoted,
      relegatedNames: suspended,
      totalSchools: stands.length,
      isNoCarnaval: false
    });
  });

  // Anos oficiais catalogados (em ordem decrescente)
  const catalogedYears = Object.keys(OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS)
    .map(Number)
    .sort((a, b) => b - a);

  catalogedYears.forEach((yr) => {
    const stands = OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS[yr] || [];

    if (yr === 2021) {
      result.push({
        year: 2021,
        standings: [],
        notes:
          OFFICIAL_AVALIACAO_NOTES_BY_YEAR[2021] ||
          'Carnaval de 2021: Não houve desfiles em 2021 devido à pandemia de COVID-19.',
        championNames: [],
        viceChampionNames: [],
        promotedNames: [],
        relegatedNames: [],
        totalSchools: 0,
        isNoCarnaval: true
      });
      return;
    }

    const champs = stands
      .filter((s) => s.rank === 1 && !s.isHorsConcours)
      .map((s) => (s.league === 'LIVRES' ? `${s.schoolName} (LIVRES)` : s.schoolName));
    const vices = stands
      .filter((s) => s.rank === 2 && !s.isHorsConcours)
      .map((s) => (s.league === 'LIVRES' ? `${s.schoolName} (LIVRES)` : s.schoolName));
    const promoted = stands.filter((s) => s.promoted).map((s) => s.schoolName);
    const relegated = stands.filter((s) => s.relegated || s.suspended).map((s) => s.schoolName);

    result.push({
      year: yr,
      standings: stands,
      subgroups: OFFICIAL_AVALIACAO_HISTORICAL_SUBGROUPS[yr],
      notes:
        OFFICIAL_AVALIACAO_NOTES_BY_YEAR[yr] ||
        `Desfile Oficial do Grupo de Avaliação de ${yr}`,
      championNames: champs,
      viceChampionNames: vices,
      promotedNames: promoted,
      relegatedNames: relegated,
      totalSchools: stands.length,
      isNoCarnaval: false
    });
  });

  return result;
}
