/**
 * REGISTRO HISTÓRICO OFICIAL DA SÉRIE BRONZE (SUPERLIGA CARNAVALESCA / QUARTA DIVISÃO)
 *
 * Fonte da verdade para resultados históricos oficiais, colocações, enredos
 * e movimentações de acesso e rebaixamento da Série Bronze do Carnaval Carioca.
 */

import type { YearHistory } from '../types/carnaval';

export interface BronzeStandingRecord {
  rank: number;
  nightRank?: number;
  night?: string;
  league?: string;
  schoolId: string;
  schoolName: string;
  totalScore?: number;
  enredo?: string;
  promoted?: boolean; // Subiu para a Série Prata
  relegated?: boolean; // Rebaixada para o Grupo de Avaliação
  isHorsConcours?: boolean; // Desfilou sem julgamento / Não desfilou / Desclassificada
  statusDescription?: string;
}

export interface BronzeHistoricalCarnaval {
  year: number;
  standings: BronzeStandingRecord[];
  subgroups?: {
    noite1?: BronzeStandingRecord[];
    noite2?: BronzeStandingRecord[];
    liesb?: BronzeStandingRecord[];
    livres?: BronzeStandingRecord[];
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
 * Resultados Oficiais da Série Bronze catalogados por ano
 */
export const OFFICIAL_BRONZE_HISTORICAL_STANDINGS: Record<number, BronzeStandingRecord[]> = {
  2026: [
    {
      rank: 1,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Com olhar da coruja, enxergamos além da escuridão',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'leao_zona_oeste',
      schoolName: 'Leão de Quintino (Leão da Zona Oeste)',
      enredo: 'O Rei Que O Samba Sonhou!',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Deixe-me ir: Rosa de Ouro canta Candeia: A Luz que Iluminou o Samba!',
      promoted: true,
      statusDescription: '3º Lugar • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Ahama: É Preciso Resgatar Para Resistir',
      promoted: true,
      statusDescription: '4º Lugar • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Orun-Ayê – O Reencontro',
      promoted: true,
      statusDescription: '5º Lugar • Subiu para a Série Prata'
    },
    {
      rank: 6,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'A Saga dos Tupinambás a Guaranis - No Olhar do Tempo, Escute o Cheiro da Chuva na Aldeia Maricá Cabuçu',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Anavantur, Anarriê! Vem com a Mocidade dançar quadrilha, que o samba hoje é balancê!',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'academicos_do_recreio',
      schoolName: 'Acadêmicos do Recreio',
      enredo: 'Nosso Lar Aiyê dos Orixás',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'alegria_de_copacabana',
      schoolName: 'Alegria de Copacabana',
      enredo: 'Tranca-Rua',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'Nigredo e Rubedo: Alquimia em preto e vermelho',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'novo_imperio',
      schoolName: 'Novo Império',
      enredo: 'No canto sagrado dos pajés e curandeiros: A cura que brota da floresta',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'uniao_cruzmaltina',
      schoolName: 'União Cruzmaltina',
      enredo: 'A parábola de Miguel: O homem da Camisa Preta',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'caprichosos_de_pilares',
      schoolName: 'Caprichosos de Pilares',
      enredo: 'Que Valha a Nossa Voz',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Tereza de Benguela – A escrava que virou rainha',
      relegated: true,
      statusDescription: '14º Lugar (entre as 3 últimas da sua noite) • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 15,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'O Poeta do Sertão',
      statusDescription: '15º Lugar • Permaneceu na Série Bronze'
    },
    {
      rank: 16,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'O grito da Favela, o Brasil que deu certo',
      relegated: true,
      statusDescription: '16º Lugar • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 17,
      schoolId: 'unidos_da_barra_da_tijuca',
      schoolName: 'Unidos da Barra da Tijuca',
      enredo: 'Enquanto Houver Sonho Há Esperança',
      relegated: true,
      statusDescription: '17º Lugar • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 18,
      schoolId: 'concentra_imperial',
      schoolName: 'Concentra Imperial',
      enredo: 'Nem Toda Rosa é Vermelha, das Espécies Surge a Magalhães',
      relegated: true,
      statusDescription: '18º Lugar • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 19,
      schoolId: 'imperio_bras_de_pina',
      schoolName: 'Império de Brás de Pina',
      enredo: 'Nas Asas do Gavião, o Violão – Alma Musical do Brasil',
      relegated: true,
      statusDescription: '19º Lugar • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 20,
      schoolId: 'academicos_do_peixe',
      schoolName: 'Acadêmicos do Peixe',
      enredo: 'O que que o meu samba tem…',
      relegated: true,
      statusDescription: '20º Lugar • Rebaixada para o Grupo de Avaliação'
    }
  ],
  2025: [
    // Campeã Geral (1ª da 1ª Noite) e Vice-Campeã Geral (2ª da 1ª Noite)
    {
      rank: 1,
      nightRank: 1,
      night: '1ª Noite',
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'A Curicica Festeja a Cultura Brasileira',
      promoted: true,
      statusDescription: 'Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
    },
    {
      rank: 2,
      nightRank: 2,
      night: '1ª Noite',
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Galanga Muzinga – A Saga de Chico Rei',
      promoted: true,
      statusDescription: 'Vice-Campeã Geral (2ª da 1ª Noite) • Subiu para a Série Prata'
    },
    // Promovidas da 2ª Noite
    {
      rank: 0,
      nightRank: 1,
      night: '2ª Noite',
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'David Miranda – Um Legado de Resistência',
      promoted: true,
      statusDescription: '1ª da 2ª Noite • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 2,
      night: '2ª Noite',
      schoolId: 'siri_de_ramos',
      schoolName: 'Siri de Ramos',
      enredo: 'Sons e Ritmos da Capital da Encantaria',
      promoted: true,
      statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
    },
    // Demais colocações por noite (3ª a 11ª)
    {
      rank: 0,
      nightRank: 3,
      night: '1ª Noite',
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Eu Quero!',
      statusDescription: '3ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 3,
      night: '2ª Noite',
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Tony Garrido, o Nosso Orfeu Negro',
      statusDescription: '3ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '1ª Noite',
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Façam Suas Apostas, a Sorte Foi Lançada!',
      statusDescription: '4ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '2ª Noite',
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Há Quem Passe Pela África, Veja Quem é Você?',
      statusDescription: '4ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '1ª Noite',
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'Mãe Edelzuita de Oxaguian, a Guardiã da Fé. Início, Meio e a Continuidade',
      statusDescription: '5ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '2ª Noite',
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Olê Muié Rendeira. Olê Muié Rendá. Tu Me Ensina a Fazê Renda Que Eu Te Ensino a Sambá',
      statusDescription: '5ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '1ª Noite',
      schoolId: 'academicos_do_recreio',
      schoolName: 'Acadêmicos do Recreio',
      enredo: 'Toda Ação Tem Uma Reação em Nosso Ambiente',
      statusDescription: '6ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '2ª Noite',
      schoolId: 'academicos_do_peixe',
      schoolName: 'Acadêmicos do Peixe',
      enredo: 'Nem tudo que cai na rede é Peixe!',
      statusDescription: '6ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '1ª Noite',
      schoolId: 'leao_zona_oeste',
      schoolName: 'Leão de Quintino',
      enredo: 'Caminhos do Bem: Tião Casemiro, a Voz de Ouro da Umbanda, Canta para o Leão',
      statusDescription: '7ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '2ª Noite',
      schoolId: 'caprichosos_de_pilares',
      schoolName: 'Caprichosos de Pilares',
      enredo: 'Jackson Martins, a Estrela Que Não se Apagou!',
      statusDescription: '7ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '1ª Noite',
      schoolId: 'imperio_bras_de_pina',
      schoolName: 'Império de Brás de Pina',
      enredo: 'Numa Folha Qualquer',
      statusDescription: '8ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '2ª Noite',
      schoolId: 'uniao_cruzmaltina',
      schoolName: 'Força Jovem (União Cruzmaltina)',
      enredo: 'De Um Mundo Sem Cor, a Força Jovem Faz de uma Folha em Branco, Nascer uma Nova História',
      statusDescription: '8ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '1ª Noite',
      schoolId: 'raca_rubro_negra',
      schoolName: 'Raça Rubro-Negra',
      enredo: 'Negro Sim, de Sangue Rubro, Sou Raça! Na Luta por Anastácias sem Mordaça!',
      relegated: true,
      statusDescription: '9ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '2ª Noite',
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Era Uma Vez… Lendas e Folclore de uma Terra Chamada Brasil',
      relegated: true,
      statusDescription: '9ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '1ª Noite',
      schoolId: 'bangay',
      schoolName: 'Bangay',
      enredo: 'Nordestino é Sinônimo de Luta, Cultura e Tradição',
      relegated: true,
      statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '2ª Noite',
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Histórias de Gatos – Lendas e Curiosidades de um Felino Amado',
      relegated: true,
      statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 11,
      night: '1ª Noite',
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'A Dama do Paço e o Arame Anunciam: Balança Sambada, Vem Aí o Cortejo da Coroação',
      relegated: true,
      statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 11,
      night: '2ª Noite',
      schoolId: 'academicos_de_jacarepagua',
      schoolName: 'Acadêmicos de Jacarepaguá',
      enredo: 'Caminhos Abertos Para a Boa Sorte',
      relegated: true,
      statusDescription: '11ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    }
  ]
};

/**
 * Subgrupos (noites ou ligas paralelas) da Série Bronze para anos específicos
 */
export const OFFICIAL_BRONZE_HISTORICAL_SUBGROUPS: Record<
  number,
  BronzeHistoricalCarnaval['subgroups']
> = {
  2025: {
    noite1: [
      {
        rank: 1,
        night: '1ª Noite',
        schoolId: 'curicica',
        schoolName: 'União do Parque Curicica',
        enredo: 'A Curicica Festeja a Cultura Brasileira',
        promoted: true,
        statusDescription: 'Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '1ª Noite',
        schoolId: 'lins_imperial',
        schoolName: 'Lins Imperial',
        enredo: 'Galanga Muzinga – A Saga de Chico Rei',
        promoted: true,
        statusDescription: 'Vice-Campeã Geral (2ª da 1ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '1ª Noite',
        schoolId: 'unidos_de_cosmos',
        schoolName: 'Unidos de Cosmos',
        enredo: 'Eu Quero!',
        statusDescription: '3ª da 1ª Noite'
      },
      {
        rank: 4,
        night: '1ª Noite',
        schoolId: 'villa_rica',
        schoolName: 'Unidos da Villa Rica',
        enredo: 'Façam Suas Apostas, a Sorte Foi Lançada!',
        statusDescription: '4ª da 1ª Noite'
      },
      {
        rank: 5,
        night: '1ª Noite',
        schoolId: 'imperadores_rubro_negros',
        schoolName: 'Imperadores Rubro-Negros',
        enredo: 'Mãe Edelzuita de Oxaguian, a Guardiã da Fé. Início, Meio e a Continuidade',
        statusDescription: '5ª da 1ª Noite'
      },
      {
        rank: 6,
        night: '1ª Noite',
        schoolId: 'academicos_do_recreio',
        schoolName: 'Acadêmicos do Recreio',
        enredo: 'Toda Ação Tem Uma Reação em Nosso Ambiente',
        statusDescription: '6ª da 1ª Noite'
      },
      {
        rank: 7,
        night: '1ª Noite',
        schoolId: 'leao_zona_oeste',
        schoolName: 'Leão de Quintino',
        enredo: 'Caminhos do Bem: Tião Casemiro, a Voz de Ouro da Umbanda, Canta para o Leão',
        statusDescription: '7ª da 1ª Noite'
      },
      {
        rank: 8,
        night: '1ª Noite',
        schoolId: 'imperio_bras_de_pina',
        schoolName: 'Império de Brás de Pina',
        enredo: 'Numa Folha Qualquer',
        statusDescription: '8ª da 1ª Noite'
      },
      {
        rank: 9,
        night: '1ª Noite',
        schoolId: 'raca_rubro_negra',
        schoolName: 'Raça Rubro-Negra',
        enredo: 'Negro Sim, de Sangue Rubro, Sou Raça! Na Luta por Anastácias sem Mordaça!',
        relegated: true,
        statusDescription: '9ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 10,
        night: '1ª Noite',
        schoolId: 'bangay',
        schoolName: 'Bangay',
        enredo: 'Nordestino é Sinônimo de Luta, Cultura e Tradição',
        relegated: true,
        statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 11,
        night: '1ª Noite',
        schoolId: 'arame_de_ricardo',
        schoolName: 'Arame de Ricardo',
        enredo: 'A Dama do Paço e o Arame Anunciam: Balança Sambada, Vem Aí o Cortejo da Coroação',
        relegated: true,
        statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      }
    ],
    noite2: [
      {
        rank: 1,
        night: '2ª Noite',
        schoolId: 'academicos_do_dende',
        schoolName: 'Acadêmicos do Dendê',
        enredo: 'David Miranda – Um Legado de Resistência',
        promoted: true,
        statusDescription: '1ª da 2ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '2ª Noite',
        schoolId: 'siri_de_ramos',
        schoolName: 'Siri de Ramos',
        enredo: 'Sons e Ritmos da Capital da Encantaria',
        promoted: true,
        statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '2ª Noite',
        schoolId: 'unidos_da_vila_kennedy',
        schoolName: 'Unidos da Vila Kennedy',
        enredo: 'Tony Garrido, o Nosso Orfeu Negro',
        statusDescription: '3ª da 2ª Noite'
      },
      {
        rank: 4,
        night: '2ª Noite',
        schoolId: 'cabucu',
        schoolName: 'Unidos do Cabuçu',
        enredo: 'Há Quem Passe Pela África, Veja Quem é Você?',
        statusDescription: '4ª da 2ª Noite'
      },
      {
        rank: 5,
        night: '2ª Noite',
        schoolId: 'vicente_de_carvalho',
        schoolName: 'Mocidade de Vicente de Carvalho',
        enredo: 'Olê Muié Rendeira. Olê Muié Rendá. Tu Me Ensina a Fazê Renda Que Eu Te Ensino a Sambá',
        statusDescription: '5ª da 2ª Noite'
      },
      {
        rank: 6,
        night: '2ª Noite',
        schoolId: 'academicos_do_peixe',
        schoolName: 'Acadêmicos do Peixe',
        enredo: 'Nem tudo que cai na rede é Peixe!',
        statusDescription: '6ª da 2ª Noite'
      },
      {
        rank: 7,
        night: '2ª Noite',
        schoolId: 'caprichosos_de_pilares',
        schoolName: 'Caprichosos de Pilares',
        enredo: 'Jackson Martins, a Estrela Que Não se Apagou!',
        statusDescription: '7ª da 2ª Noite'
      },
      {
        rank: 8,
        night: '2ª Noite',
        schoolId: 'uniao_cruzmaltina',
        schoolName: 'Força Jovem (União Cruzmaltina)',
        enredo: 'De Um Mundo Sem Cor, a Força Jovem Faz de uma Folha em Branco, Nascer uma Nova História',
        statusDescription: '8ª da 2ª Noite'
      },
      {
        rank: 9,
        night: '2ª Noite',
        schoolId: 'imperio_ricardense',
        schoolName: 'Império Ricardense',
        enredo: 'Era Uma Vez… Lendas e Folclore de uma Terra Chamada Brasil',
        relegated: true,
        statusDescription: '9ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 10,
        night: '2ª Noite',
        schoolId: 'gato_de_bonsucesso',
        schoolName: 'Gato de Bonsucesso',
        enredo: 'Histórias de Gatos – Lendas e Curiosidades de um Felino Amado',
        relegated: true,
        statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 11,
        night: '2ª Noite',
        schoolId: 'academicos_de_jacarepagua',
        schoolName: 'Acadêmicos de Jacarepaguá',
        enredo: 'Caminhos Abertos Para a Boa Sorte',
        relegated: true,
        statusDescription: '11ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      }
    ]
  }
};

/**
 * Notas históricas oficiais por ano da Série Bronze
 */
export const OFFICIAL_BRONZE_NOTES_BY_YEAR: Record<number, string> = {
  2026: 'Carnaval de 2026: O desfile ocorreu em duas noites e as 3 últimas colocadas de cada noite foram rebaixadas para o Grupo de Avaliação (motivo pelo qual a 14ª colocada Flor da Mina do Andaraí foi rebaixada enquanto a 15ª colocada Unidos da Villa Rica permaneceu). As 5 primeiras colocadas subiram para a Série Prata.',
  2025: 'Carnaval de 2025: O desfile ocorreu em duas noites, com União do Parque Curicica campeã geral e Lins Imperial vice-campeã geral. As 2 melhores colocadas de cada noite subiram para a Série Prata (União do Parque Curicica, Lins Imperial, Acadêmicos do Dendê e Siri de Ramos) e as 3 piores de cada noite foram rebaixadas para o Grupo de Avaliação.'
};

/**
 * Retorna lista de carnavais históricos da Série Bronze catalogados somados aos simulados no save
 */
export function getHistoricalBronzeCarnavalsList(
  inGameHistory: YearHistory[] = []
): BronzeHistoricalCarnaval[] {
  const result: BronzeHistoricalCarnaval[] = [];

  // Anos simulados in-game (> 2026)
  const inGameYears = inGameHistory
    .filter((h) => h.year > 2026 && h.bronzeStandings && h.bronzeStandings.length > 0)
    .sort((a, b) => b.year - a.year);

  inGameYears.forEach((h) => {
    const stands = h.bronzeStandings || [];
    const champs = stands.filter((s) => s.rank === 1).map((s) => s.schoolName);
    const vices = stands.filter((s) => s.rank === 2).map((s) => s.schoolName);
    const promoted =
      h.bronzePromoted && h.bronzePromoted.length > 0
        ? h.bronzePromoted
        : h.bronzeChampion
        ? [h.bronzeChampion]
        : champs;
    const relegated = h.bronzeRelegated || [];

    result.push({
      year: h.year,
      standings: stands.map((s) => {
        const isPromoted =
          promoted.includes(s.schoolName) ||
          (s.schoolId ? promoted.includes(s.schoolId) : false) ||
          s.rank === 1;
        const isRelegated =
          relegated.includes(s.schoolName) ||
          (s.schoolId ? relegated.includes(s.schoolId) : false);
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
          relegated: isRelegated,
          statusDescription:
            s.rank === 1
              ? 'Campeã • Subiu para a Série Prata'
              : isPromoted
              ? 'Subiu para a Série Prata'
              : isRelegated
              ? 'Rebaixada para o Grupo de Avaliação'
              : undefined
        };
      }),
      notes: `Série Bronze simulada durante o save (Ano ${h.year}).`,
      championNames: champs,
      viceChampionNames: vices,
      promotedNames: promoted,
      relegatedNames: relegated,
      totalSchools: stands.length,
      isNoCarnaval: false
    });
  });

  // Anos oficiais catalogados (em ordem decrescente)
  const catalogedYears = Object.keys(OFFICIAL_BRONZE_HISTORICAL_STANDINGS)
    .map(Number)
    .sort((a, b) => b - a);

  catalogedYears.forEach((yr) => {
    const stands = OFFICIAL_BRONZE_HISTORICAL_STANDINGS[yr] || [];

    if (yr === 2021) {
      result.push({
        year: 2021,
        standings: [],
        notes: OFFICIAL_BRONZE_NOTES_BY_YEAR[2021] || 'Carnaval de 2021: Não houve desfiles em 2021.',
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
    const relegated = stands.filter((s) => s.relegated).map((s) => s.schoolName);

    result.push({
      year: yr,
      standings: stands,
      subgroups: OFFICIAL_BRONZE_HISTORICAL_SUBGROUPS[yr],
      notes: OFFICIAL_BRONZE_NOTES_BY_YEAR[yr] || `Desfile Oficial da Série Bronze de ${yr}`,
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
