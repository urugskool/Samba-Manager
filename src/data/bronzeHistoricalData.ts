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
    superliga?: BronzeStandingRecord[];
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
  ],
  2024: [
    // Campeã Geral (1ª da 2ª Noite) e Vice-Campeã Geral (1ª da 1ª Noite)
    {
      rank: 1,
      nightRank: 1,
      night: '2ª Noite',
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Boi, bonito e barato',
      promoted: true,
      statusDescription: 'Campeã Geral (1ª da 2ª Noite) • Subiu para a Série Prata'
    },
    {
      rank: 2,
      nightRank: 1,
      night: '1ª Noite',
      schoolId: 'imperio_nova_iguacu',
      schoolName: 'Império de Nova Iguaçu',
      enredo: 'O tigre da a sorte grande. Aposta!',
      promoted: true,
      statusDescription: 'Vice-Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
    },
    // Segundas colocadas promovidas de cada noite
    {
      rank: 0,
      nightRank: 2,
      night: '1ª Noite',
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Para Sempre Jorge Lafond',
      promoted: true,
      statusDescription: '2ª da 1ª Noite • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 2,
      night: '2ª Noite',
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Estava a toa na vida, minha Chatuba chamou! Para ver o circo passar cantando coisas de amor...',
      promoted: true,
      statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
    },
    // Demais colocações por noite (3ª a 12ª)
    {
      rank: 0,
      nightRank: 3,
      night: '1ª Noite',
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'A revolução da bicharada',
      statusDescription: '3ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 3,
      night: '2ª Noite',
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Lendas, mistérios e magias! Não creio, mas... sei lá né?',
      statusDescription: '3ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '1ª Noite',
      schoolId: 'bangay',
      schoolName: 'Bangay',
      enredo: 'A lendária ilha e o reino perdido',
      statusDescription: '4ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '2ª Noite',
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Morena, menina danada, minha mulata apaixonada!',
      statusDescription: '4ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '1ª Noite',
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Oxi - Patativa do Assaré: um poema de amor ao Nordeste',
      statusDescription: '5ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '2ª Noite',
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Será que sempre deu camelo na cabeça?',
      statusDescription: '5ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '1ª Noite',
      schoolId: 'raca_rubro_negra',
      schoolName: 'Raça Rubro-Negra',
      enredo: 'Kizomba, Festa da Raça',
      statusDescription: '6ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '2ª Noite',
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'É lixo, é resto, é trapo, resíduo, mulambo, farrapo: reciclar é a magia de renascer!',
      statusDescription: '6ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '1ª Noite',
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Mulheres do Brasil!',
      statusDescription: '7ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '2ª Noite',
      schoolId: 'academicos_do_peixe',
      schoolName: 'Acadêmicos do Peixe',
      enredo: 'Não me leva mal, hoje é carnaval!',
      statusDescription: '7ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '1ª Noite',
      schoolId: 'imperio_bras_de_pina',
      schoolName: 'Império de Brás de Pina',
      enredo: 'No olhar de um menino, o esplendor dos Rouxinóis',
      statusDescription: '8ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '2ª Noite',
      schoolId: 'siri_de_ramos',
      schoolName: 'Siri de Ramos',
      enredo: 'Doce infância',
      statusDescription: '8ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '1ª Noite',
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Abre-te, Sésamo!',
      statusDescription: '9ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '2ª Noite',
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Acadêmicos do Jardim Bangu',
      enredo: 'Flores, um culto aos deuses!',
      statusDescription: '9ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '1ª Noite',
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Bahia! E povo na rua cantando... É feito uma reza, uma ritual',
      relegated: true,
      statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '2ª Noite',
      schoolId: 'guerreiros_tricolores',
      schoolName: 'Guerreiros Tricolores',
      enredo: 'Guerreiros do destino. A história de um ideal além dos tempos',
      relegated: true,
      statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 11,
      night: '1ª Noite',
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Sou Mocidade, sou romeiro. Meu padroeiro é santo casamenteiro!',
      relegated: true,
      statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 11,
      night: '2ª Noite',
      schoolId: 'tpm_madureira',
      schoolName: 'Turma da Paz de Madureira',
      enredo: 'Lugar de mulher é onde ela quiser!',
      relegated: true,
      statusDescription: '11ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 12,
      night: '1ª Noite',
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'A grande estrela, o Sol',
      relegated: true,
      statusDescription: '12ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      night: '2ª Noite',
      schoolId: 'sao_cristovao',
      schoolName: 'Unidos de São Cristóvão',
      isHorsConcours: true,
      relegated: true,
      statusDescription: 'Não desfilou (2ª Noite) • Rebaixada para o Grupo de Avaliação'
    }
  ],
  2023: [
    {
      rank: 1,
      nightRank: 1,
      night: '2ª Noite',
      schoolId: 'fla_manguaca',
      schoolName: 'Fla Manguaça',
      enredo: 'Os Orixás Te Recebem em Festa... Rogai Por Nós, São Judas Tadeu',
      promoted: true,
      statusDescription: 'Campeã Geral (1ª da 2ª Noite) • Subiu para a Série Prata'
    },
    {
      rank: 2,
      nightRank: 1,
      night: '1ª Noite',
      schoolId: 'tubarao_mesquita',
      schoolName: 'Tubarão de Mesquita',
      enredo: 'Levanta Baixada! Samba Sua Arte!',
      promoted: true,
      statusDescription: 'Vice-Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 2,
      night: '1ª Noite',
      schoolId: 'unidos_da_barra_da_tijuca',
      schoolName: 'Unidos da Barra da Tijuca',
      enredo: 'Icamiabas',
      promoted: true,
      statusDescription: '2ª da 1ª Noite • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 2,
      night: '2ª Noite',
      schoolId: 'concentra_imperial',
      schoolName: 'Concentra Imperial',
      enredo: 'Çape-Tyba',
      promoted: true,
      statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 3,
      night: '1ª Noite',
      schoolId: 'feitico_carioca',
      schoolName: 'Feitiço Carioca',
      enredo: 'Xoroquê',
      promoted: true,
      statusDescription: '3ª da 1ª Noite (melhor 3ª) • Subiu para a Série Prata'
    },
    {
      rank: 0,
      nightRank: 3,
      night: '2ª Noite',
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Ouro Negro',
      statusDescription: '3ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '1ª Noite',
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'Nunes, o Rei das Grandes Decisões',
      statusDescription: '4ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 4,
      night: '2ª Noite',
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Acadêmicos do Jardim Bangu',
      enredo: 'Dandara - O Preço da Liberdade',
      statusDescription: '4ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '1ª Noite',
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Brasil - Meu País Tropical',
      statusDescription: '5ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 5,
      night: '2ª Noite',
      schoolId: 'bangay',
      schoolName: 'Bangay',
      enredo: 'Yabás - Grandes Rainhas Afro-Brasileiras',
      statusDescription: '5ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '1ª Noite',
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Das Lavouras da África Ancestral à Economia Informal do Brasil Imperial - "Trabáiaaa, Trabáiaaa, Negôôô..."',
      statusDescription: '6ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 6,
      night: '2ª Noite',
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Kianga - O Eterno Pôr do Sol',
      statusDescription: '6ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '1ª Noite',
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Noca da Portela e Todos os Sambas de Leopoldina à Sapucaí',
      statusDescription: '7ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 7,
      night: '2ª Noite',
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Eis o Malandro Dicró pela Lapa Outra Vez...',
      statusDescription: '7ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '1ª Noite',
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Fé - Move a Maré do Meu Destino',
      statusDescription: '8ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 8,
      night: '2ª Noite',
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Escrava Anastácia',
      statusDescription: '8ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '1ª Noite',
      schoolId: 'guerreiros_tricolores',
      schoolName: 'Guerreiros Tricolores',
      enredo: 'Herdeiros de Chico Guanabara',
      statusDescription: '9ª da 1ª Noite'
    },
    {
      rank: 0,
      nightRank: 9,
      night: '2ª Noite',
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Eu Tenho Um Segredo: O Olhar É a Chave do Meu Mundo',
      statusDescription: '9ª da 2ª Noite'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '1ª Noite',
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Que Rei Sou Eu? Que Rei É você? Na Terra da Folia, Quem Manda É a Alegria',
      relegated: true,
      statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 10,
      night: '2ª Noite',
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Doçura, Firmeza e Bravura... 70 Anos de Um Cabral Cheio de Histórias pra Contar!',
      relegated: true,
      statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      nightRank: 11,
      night: '1ª Noite',
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Ìràwò Quilombo Manguinhos: Aqui Brilham Nossas Estrelas',
      relegated: true,
      statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
    },
    {
      rank: 0,
      night: '2ª Noite',
      schoolId: 'imperio_petropolis',
      schoolName: 'Império de Petrópolis',
      isHorsConcours: true,
      relegated: true,
      statusDescription: 'Não desfilou (2ª Noite) • Rebaixada para o Grupo de Avaliação'
    }
  ],
  2022: [
    // Série Bronze — Superliga
    {
      rank: 1,
      league: 'Superliga',
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Frevança',
      promoted: true,
      statusDescription: 'Campeã (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 2,
      league: 'Superliga',
      schoolId: 'uniao_cruzmaltina',
      schoolName: 'União Cruzmaltina',
      enredo: 'O Meu Coração É a Tua Morada',
      promoted: true,
      statusDescription: 'Vice-Campeã (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 3,
      league: 'Superliga',
      schoolId: 'academicos_do_peixe',
      schoolName: 'Acadêmicos do Peixe',
      enredo: 'Nós Vamos Invadir Sua Praia',
      promoted: true,
      statusDescription: '3ª (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 4,
      league: 'Superliga',
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Furacão... do Meu Samba, Inspiração!',
      promoted: true,
      statusDescription: '4ª (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 5,
      league: 'Superliga',
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Uma Viagem Encantada ao Imaginário Infantil',
      promoted: true,
      statusDescription: '5ª (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 6,
      league: 'Superliga',
      schoolId: 'academicos_de_jacarepagua',
      schoolName: 'Acadêmicos de Jacarepaguá',
      enredo: 'Okê Caboclo! Salve as Matas do Meu Brasil',
      promoted: true,
      statusDescription: '6ª (Série Bronze • Superliga) • Subiu para a Série Prata'
    },
    {
      rank: 7,
      league: 'Superliga',
      schoolId: 'guerreiros_tricolores',
      schoolName: 'Guerreiros Tricolores',
      enredo: 'Forjados nas Cores do Guerreiro, Nosso Lema É Vencer ou Vencer!',
      statusDescription: '7ª (Série Bronze • Superliga)'
    },
    {
      rank: 8,
      league: 'Superliga',
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Lunda Semba - A Voz do Morro Agoniza mas não Morre',
      statusDescription: '8ª (Série Bronze • Superliga)'
    },
    {
      rank: 9,
      league: 'Superliga',
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Acadêmicos do Jardim Bangu',
      enredo: 'Entre Lendas, Culturas e Mistérios, Jardim Bangu Desagua Num Rio-mar de Amor',
      statusDescription: '9ª (Série Bronze • Superliga)'
    },
    {
      rank: 10,
      league: 'Superliga',
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Ticuna - As Encatarias do Povo Pescado por Yoi nas Sagradas Águas Vermelhas do Igarapé Eware',
      statusDescription: '10ª (Série Bronze • Superliga)'
    },
    {
      rank: 11,
      league: 'Superliga',
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Maria Helena - A Imperatriz da Passarela',
      statusDescription: '11ª (Série Bronze • Superliga)'
    },
    // Grupo C — LIVRES
    {
      rank: 1,
      league: 'LIVRES',
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Ito... nas Asas do Amor, Faz da Vida Melodia',
      statusDescription: 'Campeã do Grupo C (LIVRES)'
    },
    {
      rank: 2,
      league: 'LIVRES',
      schoolId: 'mocidade_do_porto',
      schoolName: 'Mocidade do Porto',
      enredo: 'Quiva e Laiá, Itaguaí! Memórias de Uma Cidade Indígena',
      statusDescription: 'Vice-Campeã do Grupo C (LIVRES)'
    },
    {
      rank: 3,
      league: 'LIVRES',
      schoolId: 'uniao_do_vilar_carioca',
      schoolName: 'União do Vilar Carioca',
      enredo: 'Da Magia de Um Olhar Surge o Circo no Vilar',
      statusDescription: '3ª colocada do Grupo C (LIVRES)'
    }
  ],
  2021: [],
  2020: [
    {
      rank: 1,
      schoolId: 'caprichosos_de_pilares',
      schoolName: 'Caprichosos de Pilares',
      enredo: 'Urucumirim - Paraíso Tupinambá',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Madonas, negras do Brasil!',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'academicos_da_diversidade',
      schoolName: 'Acadêmicos da Diversidade',
      enredo: 'De porto em porto, de cais em cais, uma viagem pelo mundo em busca de descobertas, conquistas e felicidades, almejando um porto seguro',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Encantos da fé'
    },
    {
      rank: 5,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Dos primeiros nordestinos, que deixaram seu torrão, Abolição exalta a Feira de São Cristóvão: o coração do Nordeste no Rio',
      promoted: true,
      statusDescription: '5ª • Subiu para a Série Prata'
    },
    {
      rank: 6,
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'Bate na Madeira três vezes, me dê meu patuá pra fazer meu amuleto',
      promoted: true,
      statusDescription: '6ª • Subiu para a Série Prata'
    },
    {
      rank: 7,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Nilce Fran, a filha de Iansã',
      promoted: true,
      statusDescription: '7ª • Subiu para a Série Prata'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Axé - Expressão de uma raça!'
    },
    {
      rank: 9,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'De Carlota Joaquina a Bacurau, nosso cinema deu show e virou Carnaval!'
    },
    {
      rank: 10,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Eu quero é botar meus blocos na rua e ginga para dar e vender'
    },
    {
      rank: 11,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'A Cabuçu canta pra subir no Centenário de Bangbalá'
    },
    {
      rank: 12,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Um canto de fé contra a intolerância!',
      relegated: true,
      statusDescription: '12ª • Rebaixada para o Grupo de Avaliação'
    }
  ],
  2019: [
    {
      rank: 1,
      schoolId: 'imperio_da_uva',
      schoolName: 'Império da Uva',
      enredo: 'Rainha Nzinga, símbolo de resistência africana',
      promoted: true,
      statusDescription: 'Campeã • Promovida à terceira divisão'
    },
    {
      rank: 2,
      schoolId: 'parque_acari',
      schoolName: 'União do Parque Acari',
      enredo: 'Linear histórico na africanidade meritiense',
      promoted: true,
      statusDescription: 'Vice-Campeã • Promovida à terceira divisão'
    },
    {
      rank: 3,
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Acadêmicos do Jardim Bangu',
      enredo: 'De sol a sol vou levando meu Sertão',
      promoted: true,
      statusDescription: '3ª • Promovida à terceira divisão'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Sob um olhar negro: Valongo, a história de um cais',
      promoted: true,
      statusDescription: '4ª • Promovida à terceira divisão'
    },
    {
      rank: 5,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'África Brasil: sangue, suor e lágrimas. A herança que nos uniu',
      promoted: true,
      statusDescription: '5ª • Promovida à terceira divisão'
    },
    {
      rank: 6,
      schoolId: 'passa_regua',
      schoolName: 'Passa Régua',
      enredo: 'O Passa Régua Traz o Poder e a Justiça de Xangô',
      promoted: true,
      statusDescription: '6ª • Promovida à terceira divisão'
    },
    {
      rank: 7,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Theatron, a Difícil entra em cena e faz da Intendente Magalhães o seu palco iluminado',
      promoted: true,
      statusDescription: '7ª • Promovida à terceira divisão'
    },
    {
      rank: 8,
      schoolId: 'arranco',
      schoolName: 'Arranco',
      enredo: 'Arlindo Cruz, o partideiro imperiano',
      promoted: true,
      statusDescription: '8ª • Promovida à terceira divisão'
    },
    {
      rank: 9,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'Nzungu, quilombo negro de resistência. Vamos fazer barulho de preto na Avenida',
      promoted: true,
      statusDescription: '9ª • Promovida à terceira divisão'
    },
    {
      rank: 10,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Ser ou não ser, não é a questão! Sereno é loucura, amor e paixão!',
      promoted: true,
      statusDescription: '10ª • Promovida à terceira divisão'
    },
    {
      rank: 11,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Floresta da Tijuca - Onde se viu nascer a minha Flor',
      promoted: true,
      statusDescription: '11ª • Promovida à terceira divisão'
    },
    {
      rank: 12,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A evolução não para! Vamos comunicar!',
      promoted: true,
      statusDescription: '12ª • Promovida à terceira divisão'
    },
    {
      rank: 13,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Tra-la-lá nas ondas do rádio',
      statusDescription: '13ª • Mantida na quarta divisão'
    }
  ],
  2018: [
    {
      rank: 1,
      schoolId: 'marica',
      schoolName: 'União de Maricá',
      enredo: '100sasional! Um maxixético e rebolativo baile!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Vamos falar de índios',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'O Galo arretado canta o Nordeste, o Xodó do Brasil!',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'imperio_da_uva',
      schoolName: 'Império da Uva',
      enredo: 'Dos trilhos da História, Queimados na estação do futuro!'
    },
    {
      rank: 5,
      schoolId: 'arranco',
      schoolName: 'Arranco',
      enredo: 'Por uma ponte ao som mar, Cidade Sorriso vamos navegar'
    },
    {
      rank: 6,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Vale a pena verde novo, salvem a natureza!'
    },
    {
      rank: 7,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Eita Boi Danado!'
    },
    {
      rank: 8,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Ojuobá - O senhor da Justiça e da Igualdade'
    },
    {
      rank: 9,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Baobá, a árvore da vida!'
    },
    {
      rank: 10,
      schoolId: 'favo_de_acari',
      schoolName: 'Favo de Acari',
      enredo: 'A história de vida de Pedro Fernandes. O Favo de Acari exalta o filho nordestino que deixou saudades.'
    },
    {
      rank: 11,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Com vaidade à flor da pele, o Leão exalta a divina beleza humana!',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'A alegria de ser carioca',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Tributo à vaidade',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    }
  ],
  2017: [
    {
      rank: 1,
      schoolId: 'unidos_das_vargens',
      schoolName: 'Unidos das Vargens',
      enredo: 'Terra, fogo, água e ar - Uma explosão de vida!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'O Monarca do Samba',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Conto do Vigário: Nasce um trouxa a cada minuto',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Uma viagem ao coração do Rio!'
    },
    {
      rank: 5,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Brincar carnaval é …'
    },
    {
      rank: 6,
      schoolId: 'arranco',
      schoolName: 'Arranco',
      enredo: 'Regina Celi e Salgueiro - Uma história de amor sem ponto final'
    },
    {
      rank: 7,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Com muito calor humano, o Sereno é suburbano!'
    },
    {
      rank: 8,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Abracadabra'
    },
    {
      rank: 9,
      schoolId: 'marica',
      schoolName: 'União de Maricá',
      enredo: 'Mistérios da meia-noite!'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A Vila Kennedy canta Ilú Ayé ao Brasil da liberdade'
    },
    {
      rank: 11,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'Os Retornantes',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'África: religiões de lá pra cá!',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: '#Guerreiros',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Mães do Brasil... histórias de luta, esperança e amor ...Na passarela do carnaval a vocês... uma Flor!',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2016: [
    {
      rank: 1,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Assim caminha a Humanidade!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'O Coroado canta e se encanta no faz de conta do Sítio do Picapau Amarelo!'
    },
    {
      rank: 3,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'O Arrastão anuncia: todo dia é dia de Cacique de Ramos!'
    },
    {
      rank: 4,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Do Reino das Yabás... As Candaces e as riqueza cultural do Brasil!'
    },
    {
      rank: 5,
      schoolId: 'marica',
      schoolName: 'União de Maricá',
      enredo: 'Evolução da vida através da visão de Darwin'
    },
    {
      rank: 6,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'É fofoca, é fuxico: a Coruja abre o bico!'
    },
    {
      rank: 7,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Tudo isso é Brasil!'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A Vila Kennedy na feira dessa gente festeira, afinal são 70 anos de Tradições Nordestinas!'
    },
    {
      rank: 9,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Podem aplaudir, a Vila vai passar... São 60 anos de história para contar!'
    },
    {
      rank: 10,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'E o maior barato! 50 anos da nossa própria história!',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Wandyr Trindade, sua estrela vira um sonho na Avenida!',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'No encanto das águas, a Abolição lava a alma!',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Abaçaí - Prontos para a guerra!',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    }
  ],
  2015: [
    {
      rank: 1,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Da força de Zumbi à raça de Mandela!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_das_vargens',
      schoolName: 'Unidos das Vargens',
      enredo: 'Sertão carioca. O Rio para além do redentor!',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Do Brasil para o mundo, Nosso Axé: Erva Guiné!!!'
    },
    {
      rank: 4,
      schoolId: 'imperio_rubro_negro',
      schoolName: 'Império Rubro-Negro',
      enredo: 'Sou Praça Seca, sou feliz!'
    },
    {
      rank: 5,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Arrastando as alegrias, mostrando as máscaras na folia!'
    },
    {
      rank: 6,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'A ginga da Rainha'
    },
    {
      rank: 7,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Cidade de Deus conta e canta a lenda da noite!'
    },
    {
      rank: 8,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Da praia de Maria Angu ao Piscinão de Ramos!'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'A festa do negro soberano!',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Difícil é o Nome entrou na roda para brincar!',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Sou criança outra vez',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Karajás, o povo das águas claras!',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2014: [
    {
      rank: 1,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Na hora em que o sol se esconde',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: "Let's Go Arame! ... Uma viagem pelos anos 80",
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Gosto de não gostar: conflito em confrontos',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Brilhando com toda raça, Abolição aos povos abraça! A origem das raças - A lenda colombiana'
    },
    {
      rank: 5,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'O orgulho negro de Luiza Mahin e seus tambores de crioula'
    },
    {
      rank: 6,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Folia para pular brasileira'
    },
    {
      rank: 7,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Raio de Luz para os negros – os tambores africanos clamam os orixás a liberdade'
    },
    {
      rank: 8,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Quero ver quem não vai se embalar... Babi Cruz, a verdadeira majestade da passarela!'
    },
    {
      rank: 9,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Tem futebol no país do Carnaval!'
    },
    {
      rank: 10,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Façam suas apostas: esse jogo vai mudar seu destino!',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Nosso samba tem história, nossa escola é de samba!',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Um pierrot apaixonado, deixa essa paixão preencher seu coração',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2013: [
    {
      rank: 1,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'O mestre-sala dos mares',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Nas lembranças da infância, um carnaval de esperança',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Do rei do black music... A rainha da massa funkeira... Verônica Costa, sofrida mas guerreira',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Assombrações dos sete mares - O navio fantasma'
    },
    {
      rank: 5,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Pode chegar freguesa! O Dendê mostra a cultura e alegria da feira!'
    },
    {
      rank: 6,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Brasil, território Xingu'
    },
    {
      rank: 7,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Sou negro, sou raça, sou vida... Sou Abolição'
    },
    {
      rank: 8,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Vigário te convida a ser criança novamente. Vem brincar com a gente na Intendente!',
      relegated: true,
      statusDescription: '8ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 9,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'E com vocês: o palhaço a desfilar',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Por um lugar ao sol',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Gato malandro sonha mas não engole mosca',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Caramuru',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2012: [
    {
      rank: 1,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'O samba agoniza mas não morre. Nelson Sargento da Mangueira e também do Jacaré!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Ouro'
    },
    {
      rank: 2,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Do reino do Sol ao bairro imperial - Feira de São Cristóvão: o Nordeste é aqui!',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Vila Kennedy conta e canta os mistérios e lendas do arco–íris',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Simplesmente... Amor',
      promoted: true,
      statusDescription: '4ª • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'imperio_da_praca_seca',
      schoolName: 'Império da Praça Seca',
      enredo: 'Os grandes Impérios!',
      promoted: true,
      statusDescription: '5ª • Subiu para a Série Prata'
    },
    {
      rank: 6,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Tupã, o soberano Guarani e a encantadora floresta da magia',
      promoted: true,
      statusDescription: '6ª • Subiu para a Série Prata'
    },
    {
      rank: 7,
      schoolId: 'favo_de_acari',
      schoolName: 'Favo de Acari',
      enredo: 'A criação do mundo, através dos deuses da mitologia grega',
      promoted: true,
      statusDescription: '7ª • Subiu para a Série Prata'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'Vida que te Quero Viva',
      promoted: true,
      statusDescription: '8ª • Subiu para a Série Prata'
    },
    {
      rank: 9,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Itatiaia - Paraíso turístico e cultural',
      promoted: true,
      statusDescription: '9ª • Subiu para a Série Prata'
    },
    {
      rank: 10,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Fim - Recomeço divino. Até quando?',
      promoted: true,
      statusDescription: '10ª • Subiu para a Série Prata'
    },
    {
      rank: 11,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Patrícia Amorim: a majestade rubro-negra!'
    },
    {
      rank: 12,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Cabuçu, dá a Elza na Avenida!'
    },
    {
      rank: 13,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'De acompanhante à prato principal, a Abolição vem mostrar o arroz no Carnaval!'
    },
    {
      rank: 14,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Somos parte da Terra... Assim como ela faz parte de nós'
    }
  ],
  2011: [
    {
      rank: 1,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Amazônia – Memórias da floresta de coração verde',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'favo_de_acari',
      schoolName: 'Favo de Acari',
      enredo: 'Alegria, alegria! Favo conta a história da folia, para tudo terminar na quarta-feira'
    },
    {
      rank: 3,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Qual é o seu sonho?'
    },
    {
      rank: 4,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'A chave do mistério'
    },
    {
      rank: 5,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'É Carnaval... Abram alas para a folia'
    },
    {
      rank: 6,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'Encantados'
    },
    {
      rank: 7,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'A Cabuçu mexe e remexe através dos tempos'
    },
    {
      rank: 8,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Uaraná cé cé! Força da vida'
    },
    {
      rank: 9,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Brasil sem fronteiras'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Itaguaí: a cidade do porto'
    },
    {
      rank: 11,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'Orixás'
    },
    {
      rank: 12,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Mãe Bahia, terra de encanto, crenças e magias...'
    },
    {
      rank: 13,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'De Paulo da Portela à Nilo Figueiredo... Essa é a história da escola de samba mais brasileira, fazendo o voo com a Águia Altaneira!',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'A vida é um jogo. E no jogo da vida eu sou o Rei!',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 15,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Brasil coração de todos. Viva o povo brasileiro!',
      relegated: true,
      statusDescription: '15ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 16,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Vizinha Faladeira dá as cartas',
      relegated: true,
      statusDescription: '16ª • Rebaixada para a quinta divisão'
    }
  ],
  2010: [
    {
      rank: 1,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Da chibata à gravata, São João canta a africanidade',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'No domingo de folia, o parque de diversões é a nossa fantasia',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Dos ciclos da borracha, às rodas da vida, a Vila Kennedy te convida'
    },
    {
      rank: 4,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Estácio é o Rio, Estácio é o Berço do Samba'
    },
    {
      rank: 5,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Uma fantástica viagem no mundo do pirlimpimpim'
    },
    {
      rank: 6,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Naveguei, naveguei, um paraíso encontrei!'
    },
    {
      rank: 7,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'O Rei de Irê'
    },
    {
      rank: 8,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Que rei sou eu? Do castelo real à corte do carnaval'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'Através das lentes de Augusto Malta, vejo a modernidade: Retratos do Rio'
    },
    {
      rank: 10,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Fernando Ribeiro, grande brasileiro irreverente e brincalhão, que faz o povo sorrir. Vocês viram o Cabeção por aí?'
    },
    {
      rank: 11,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Na calada da noite'
    },
    {
      rank: 12,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'De pé no chão também se aprende a ler, Cosmo conta essa história popular',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'O nascimento de uma estrela. De Niterói para a história, de Deixa Falar a Estácio de Sá, Ismael Silva, sua vida o Dendê contará!',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Manguinhos, sagrado e profano Unidos no folclore brasileiro',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2009: [
    {
      rank: 1,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Sorria, você está numa cidade com muito sorriso, suor e Sossego',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Eu era feliz e não sabia...',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Pelas ruas da cidade, abram alas para a Mocidade',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Rio São Francisco, um tanto pai, um tanto mestre, um tanto santo'
    },
    {
      rank: 5,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'Circo, alegria do povão'
    },
    {
      rank: 6,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'A luz da vida jamais se extinguirá'
    },
    {
      rank: 7,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Experiência mística'
    },
    {
      rank: 8,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: '100 anos de glórias do Theatro Municipal'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Tem prefeito no samba, é o Dr. Pedro Ernesto nos braços do povo'
    },
    {
      rank: 10,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Pode preparar o seu confete que esse ano na avenida tem Manchete'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'O poeta de todos os lugares... Arlindo Cruz: e o samba se fez poesia!'
    },
    {
      rank: 12,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Men sana in corpore sano - Reciclando a consciência para um mundo melhor',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'É o fim da picada, uma questão nacional',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Água, fonte de vida. Um grito de alerta ao patrimônio da Terra',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2008: [
    {
      rank: 1,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'A visita do Jacarezinho ao reino encantado de Maria Clara Machado',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Paço de São Cristovão: Palácio Real ao Museu Nacional, 200 anos de história',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Olumarê: das profundezas da terra ao sopro da vida',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'O sonho não vai sucumbir, sou Costa do Sol, herança de Zumbi!'
    },
    {
      rank: 5,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Os cantos e encantos da Terra - Mãe de todas as coisas!'
    },
    {
      rank: 6,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Lendas à brasileira, com sabor de manga e cheiro de jasmim'
    },
    {
      rank: 7,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Do papiro ao e-mail, a Abolição mostra o seu papel na Avenida!'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'República de Angola, seu povo, seus costumes e suas tradições'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'Sou narcisista, eu sou! Quem não é?'
    },
    {
      rank: 10,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Lendas e costumes, o tesouro folclórico de suas regiões'
    },
    {
      rank: 11,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Itam - A saga dos guerreiros da terra'
    },
    {
      rank: 12,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Entre pulgas e piolhos... Assim levaram nossos tesouros',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'O que é que a Ciata tem',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: '200 anos - A chegada da Família Real Portuguesa no Rio virou Carnaval',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2007: [
    {
      rank: 1,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Sorria, o Circo Chegou!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Licença vamos pedir, pra nossa folia brincar, quem quiser entre na dança, se assim lhe agradar!'
    },
    {
      rank: 3,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'De Estácio de Sá ao Pão de Açúcar, o Rio nasceu na Urca'
    },
    {
      rank: 4,
      schoolId: 'unidos_da_ponte',
      schoolName: 'Unidos da Ponte',
      enredo: 'No arraial da folia o meu balão é só alegria... Viva São João!'
    },
    {
      rank: 5,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Os Tambores do Brasil'
    },
    {
      rank: 6,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Sou Abolição, sou forte e hoje estou com a sorte'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Tereza Santos, Quizomba, consciência e liberdade'
    },
    {
      rank: 8,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Da existência dos Pretos Forros, ao desenvolvimento do Méier'
    },
    {
      rank: 9,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'Taí... Jacarezinho de turbante traz a herança da Pequena Notável fascinante'
    },
    {
      rank: 10,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Bairro Escola, a luz da esperança para uma Nova Iguaçu'
    },
    {
      rank: 11,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Signos, sonhos do imaginário? Ou conto do Vigário?'
    },
    {
      rank: 12,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Ganga-Zumba, Raiz da Liberdade',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Carukango',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'No milagre do povo brasileiro, a esperança é a última que morre',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2006: [
    {
      rank: 1,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Das Lágrimas do Tupã, Nasce o Fruto Divino: O Guaraná',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Do Oiapoque ao Chuí, o Sereno é Todo Brasil',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'Jacarezinho Guerreiro, Mostra Que a África é Aqui'
    },
    {
      rank: 4,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Do Berço Humilde aos Braços do Povo - Benedita da Silva, a História de uma Vida'
    },
    {
      rank: 5,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Água, Terra, Fogo e Ar; Os Espíritos da Natureza Clamam Pela Vida'
    },
    {
      rank: 6,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'A Mão Que Varre Este Chão, Segura Com Firmeza Essa Nação'
    },
    {
      rank: 7,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Cantos e Encantos, Um Acalanto Para Uiara'
    },
    {
      rank: 8,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Malandragem, Adeus: Com Exceção do Zé o Resto é Mané'
    },
    {
      rank: 9,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Quem Acredita Sempre Alcança'
    },
    {
      rank: 10,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'A Sucata no Engenho é Luxo na Terra do Samba'
    },
    {
      rank: 11,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'África, Alma Gêmea Brasileira'
    },
    {
      rank: 12,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'No Esplendor de uma Noite fez-se a Magia de um ser Milenar: Gato, do Egito ao Imaginário Popular'
    },
    {
      rank: 13,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Dudu Alabukun do Arrastão Visita a Terra dos Yorubás'
    },
    {
      rank: 14,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Bahia de Caribé',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2005: [
    {
      rank: 1,
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Bahia de São Salvador, o Porto Seguro do Brasil',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Andira-Y - Uma celebridade adocicada com 440 anos de história',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Retiro dos Artistas, proteção e gratidão a todos os artistas do Brasil',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Rosa vermelha, rosa amarela, rosa branca, rosa chá... Até Rosa barroca o carnaval dá'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Amir Haddad, da Lapa ao Cabral... Carnavalizando o teatro, teatralizando o carnaval'
    },
    {
      rank: 6,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Rio, a mais maravilhosa das cidades'
    },
    {
      rank: 7,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'O Rio em ação é Pan no carnaval do Arrastão'
    },
    {
      rank: 8,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Em sua viagem ambiental, Villa Rica recicla o carnaval'
    },
    {
      rank: 9,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'O Brasil põem na mesa o banquete do povo para acabar com a fome'
    },
    {
      rank: 10,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Neste carnaval, a Acadêmicos da Abolição é surreal'
    },
    {
      rank: 11,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Pindorama, paraíso de belezas naturais, hoje terra de todos, depois só Brasil'
    },
    {
      rank: 12,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Vila Isabel, berço do samba',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 13,
      schoolId: 'academicos_da_barra_da_tijuca',
      schoolName: 'Acadêmicos da Barra da Tijuca',
      enredo: 'A revolta de Netuno contra a poluição das águas',
      relegated: true,
      statusDescription: '13ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 14,
      schoolId: 'unidos_do_sacramento',
      schoolName: 'Unidos do Sacramento',
      enredo: 'Do barro ao jarro, uma história feita à mão',
      relegated: true,
      statusDescription: '14ª • Rebaixada para a quinta divisão'
    }
  ],
  2004: [
    {
      rank: 1,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Oswaldo Cruz, o médico do Brasil no Palácio da Saúde',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Brasil, flor amorosa de três raças',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'São amados os Jorges brasileiros'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Brasil, Rico por Natureza e Grande pela Pobreza'
    },
    {
      rank: 5,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Bahia com H'
    },
    {
      rank: 6,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Vinte anos de glória da Liesa'
    },
    {
      rank: 7,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Quem tem padrinho desfila com emoção nos 30 anos do Arrastão'
    },
    {
      rank: 8,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Glória Perez, a mensageira da paz!'
    },
    {
      rank: 9,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Do sonho à realidade, o que será de nossas crianças',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Que rei sou eu?',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Hoje é Dia de Feijão',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Uai, nós somos brasileiros',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2003: [
    {
      rank: 1,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Bernard do vôlei, uma Jornada de Sucesso',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'cabucu',
      schoolName: 'Unidos do Cabuçu',
      enredo: 'Cores, brilhos e fantasias, abram alas para a folia',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'O Notável Stepan Nercessian - de Cristalina para o sucesso'
    },
    {
      rank: 4,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Das trevas para a luz, a eterna luta do bem contra o mal'
    },
    {
      rank: 5,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Guaiá, Guapi, Guarim, Guapimirim - A Nascente do Amor'
    },
    {
      rank: 6,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Santos Dumont, o Pai da Aviação'
    },
    {
      rank: 7,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'A Criação da Luz nas Noites Carajás'
    },
    {
      rank: 8,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'A necessidade é a mãe da criatividade, e quem não tem cão caça com gato'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Num mundo de informática, a Vila Kennedy processa os dados da folia'
    },
    {
      rank: 10,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Santa Marta samba e canta com Carlinho de Jesus'
    },
    {
      rank: 11,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Elza Soares - Zumbi do morro e do samba',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Ilê Saim à nação malê',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2002: [
    {
      rank: 1,
      schoolId: 'academicos_da_barra_da_tijuca',
      schoolName: 'Acadêmicos da Barra da Tijuca',
      enredo: 'Tijuca - Da magia imperial ao atual cenário republicano, pode me chamar de tijucano!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Sou índio, sou branco, sou negro, sou Brasil, sou brasileiro, Eu nasci para bailar',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Centenário de Paulo da Portela'
    },
    {
      rank: 4,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Sonho de criança, um mundo colorido do faz-de-conta'
    },
    {
      rank: 5,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Central do Brasil, Orgulho de uma Nação'
    },
    {
      rank: 6,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Hoje tem Alegria: Holimech, Piolim e Anélia... Tá certo ou não Tá?'
    },
    {
      rank: 7,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Eu sou o Rio. Eu sou Boêmio. Eu sou a Lapa.'
    },
    {
      rank: 8,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'O rei da alegria'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Sou Negra, sou Raça, sou Brasil, sou Zezé Mota'
    },
    {
      rank: 10,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'E por que não Falar em Flores?'
    },
    {
      rank: 11,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Quem sou eu? Sou índio, sou branco, sou negro, sou miscigenação!',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Sonhar, criar e conquistar',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2001: [
    {
      rank: 1,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Um País de Todas as Raças',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Nação Guaykuru, um Império no Rio Paraguai',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Agnaldo Timóteo, o Filho de Dona Catarina'
    },
    {
      rank: 4,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'O Rei da Alegria'
    },
    {
      rank: 5,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Anil da Cor do Mar, um Ato de Amor'
    },
    {
      rank: 6,
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Rio 2001, uma Virada Carioca'
    },
    {
      rank: 7,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Engenho da Rainha, 51 anos: uma boa idéia'
    },
    {
      rank: 8,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'A saga de Ologum-Etê, o príncipe encantado das águas e das matas'
    },
    {
      rank: 9,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Brasil, Lugar de Toda Pobreza, Educação é a Solução'
    },
    {
      rank: 10,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Radialismo esportivo: de Luiz Mendes à José Carlos Araújo, 60 anos de glórias'
    },
    {
      rank: 11,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Brasil, mostra a sua cara',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Trinca de Ouro - Mocidade e seus tesouros',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  2000: [
    {
      rank: 1,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Criança Brasil: Um Sonho, Uma Esperança...',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'O Início da História com Certidões e Vitórias',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Nos 500 Anos de Brasil, o Meu Rio Continua Lindo!!!',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Mata Atlântica, SOS nos 500 Anos do Brasil',
      promoted: true,
      statusDescription: '4ª • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Bahia de Todos os Negros'
    },
    {
      rank: 6,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Canários em Louvação'
    },
    {
      rank: 7,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Jamaica, Bahia, Rio e Afro Pop'
    },
    {
      rank: 8,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Canta Brasil, Dança Mocidade, 500 Anos de Felicidade'
    },
    {
      rank: 9,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Abram-alas à Comissão de Frente e a Porta-bandeira da Imperatriz',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A Borboleta da Imaginação Pousa em Sua Flor Maior...',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'Brasileiros, Quem Somos Nós???',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Nessa Terra Brasil',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  1999: [
    {
      rank: 1,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'O Leão ruge forte em Nova Iguaçu',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'A vida é uma festa',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Valeu Valença, Valeu Osmar',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Zezé Macedo, a Estrela Filha de Silva Jardim',
      promoted: true,
      statusDescription: '4ª • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Jacques Cousteau, o Bandeirante do Mar'
    },
    {
      rank: 6,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Viagem Encantada nas Águas da Fantasia'
    },
    {
      rank: 7,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'A Rainha Ximba e o Amuleto de Quiximbi'
    },
    {
      rank: 8,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Etnia do Samba, Patrimônio de Ouro, uma História de Amor'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Mangueira, Epopéia do Samba'
    },
    {
      rank: 10,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Rio, História de Folias',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Alegria de seu Signo no Zodíaco',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 0,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Escola não se apresentou para o Desfile',
      isHorsConcours: true,
      relegated: true,
      statusDescription: 'Não desfilou • Rebaixada para a quinta divisão'
    }
  ],
  1998: [
    {
      rank: 1,
      schoolId: 'inocentes',
      schoolName: 'Inocentes de Belford Roxo',
      enredo: 'Candonga, Um Adeus às Baterias',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Círio de Nazaré',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Em Busca do Destino',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Manhas, Modas e Manias Cariocas'
    },
    {
      rank: 5,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'São Amados Jorges Guerreiros'
    },
    {
      rank: 6,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Alegria, Alegria, o Circo Chegou'
    },
    {
      rank: 7,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Mulher Negra é Cultura Mundial'
    },
    {
      rank: 8,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'A Força da Fé'
    },
    {
      rank: 9,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Ontem, Hoje e Sempre Um Bravo Brasileiro, Darcy Ribeiro'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A Vila Kennedy é Fogo'
    },
    {
      rank: 11,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Tambores de Guerra, Malês e Mandelas',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Dê ao Rio o que É do Rio, porquê Eu Tô Maluco',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  1997: [
    {
      rank: 1,
      schoolId: 'tuiuti',
      schoolName: 'Paraíso do Tuiuti',
      enredo: 'Um príncipe negro nas ruas do Rio',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Acorda Brasil... É o ano 2000',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Cabral Descobriu o Brasil ... Alguém Viu ?'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Vindo de além-mar, a tradição de um povo'
    },
    {
      rank: 5,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'O som nosso de cada dia'
    },
    {
      rank: 6,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Pizza nossa de cada dia'
    },
    {
      rank: 7,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Rio moleque'
    },
    {
      rank: 8,
      schoolId: 'inocentes',
      schoolName: 'Inocentes de Belford Roxo',
      enredo: 'Dandara, o sol da liberdade'
    },
    {
      rank: 9,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Imperial Cine Show apresenta: os filmes inesquecíveis',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'independentes_cordovil',
      schoolName: 'Independentes de Cordovil',
      enredo: 'Pega na mentira',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 0,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      isHorsConcours: true,
      relegated: true,
      statusDescription: 'Não desfilou • Rebaixada para a quinta divisão'
    }
  ],
  1996: [
    {
      rank: 1,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Rio de Janeiro, Paraíba Sim Senhor',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'As Duas Faces do Carnaval',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'tuiuti',
      schoolName: 'Paraíso do Tuiuti',
      enredo: 'A Raça em Movimento'
    },
    {
      rank: 4,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Uma Fantástica Viagem ao Fundo do Mar'
    },
    {
      rank: 5,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Viagem ao Mundo das Cores'
    },
    {
      rank: 6,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Jorginho do Império, um Condor Guerreiro'
    },
    {
      rank: 7,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'De Baco para os Homens, o Vinho Nosso de Cada Dia'
    },
    {
      rank: 8,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Brasil, Mostre Suas Artes Marciais'
    },
    {
      rank: 9,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Axé',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Bornay, a Lenda Viva do Carnaval',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Uma Festa Caipira no Mês de Fevereiro',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Caboclo bronze de nossa raiz',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  1995: [
    {
      rank: 1,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Verde e Rosa, por que não?',
      statusDescription: 'Campeã • Mantida na quarta divisão'
    },
    {
      rank: 2,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'O Poder das Mãos',
      statusDescription: 'Vice-Campeã • Mantida na quarta divisão'
    },
    {
      rank: 3,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Eu Era Feliz e não Sabia'
    },
    {
      rank: 4,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'De Volta ao Passado'
    },
    {
      rank: 5,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Sou Brasileiro, Privilégio de Poucos Boêmios, Anseio de Muitos'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Rosa, Uma Flor Mulher',
      relegated: true,
      statusDescription: '6ª • Rebaixada para o Grupo E (sexta divisão)'
    },
    {
      rank: 7,
      schoolId: 'mocidade_de_vasconcelos',
      schoolName: 'Mocidade de Vasconcelos',
      enredo: 'Primeiro de Abril',
      relegated: true,
      statusDescription: '7ª • Rebaixada para a quinta divisão (Grupo D / Avaliação)'
    }
  ],
  1994: [
    {
      rank: 1,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Ser Chic na Avenida Chic',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Um Passeio pelos Pampas',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'balanco_de_lucas',
      schoolName: 'Balanço de Lucas',
      enredo: 'Vida, Arte e Glória de Mário Lago'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Sete Dias e Sete Noites no Palácio de Palha na Festa do Tijuco',
      promoted: true,
      statusDescription: '4ª • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Bobeou, Brasil, Dançou'
    },
    {
      rank: 6,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Parabéns pra Você'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Correio Nacional Através dos Tempos'
    },
    {
      rank: 8,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Paraná que Gente É Essa, Paraná que Gente Má',
      promoted: true,
      statusDescription: '8ª • Subiu para a Série Prata'
    },
    {
      rank: 9,
      schoolId: 'mocidade_de_vasconcelos',
      schoolName: 'Mocidade de Vasconcelos',
      enredo: 'Do Fogo e Trovão de Alafim de Oyó'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'No Reino Encantado da Folia Caipira',
      promoted: true,
      statusDescription: '10ª • Subiu para a Série Prata'
    },
    {
      rank: 11,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Águas de Meninos',
      promoted: true,
      statusDescription: '11ª • Subiu para a Série Prata'
    },
    {
      rank: 12,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'O Coração do Mundo do Samba',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  1993: [
    {
      rank: 1,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'O Boi mostra e faz as suas festas',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Respeitável público, o circo chegou',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A loura que embriaga',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Nem melhor, nem pior, apenas diferente - Salgueiro'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Alerta, vamos sambar, aí vem a Emilinha'
    },
    {
      rank: 6,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Brasil canta e dança'
    },
    {
      rank: 7,
      schoolId: 'mocidade_de_vasconcelos',
      schoolName: 'Mocidade de Vasconcelos',
      enredo: 'Flor, alegria dos homens e das mulheres'
    },
    {
      rank: 8,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Festa na cidade, o circo chegou'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Feitiço da Vila, rumo à terra prometida'
    },
    {
      rank: 10,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Axé Palmares',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 11,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Jogar não é melhor nem pior; a sorte é que decide',
      relegated: true,
      statusDescription: '11ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 12,
      schoolId: 'unidos_da_matriz',
      schoolName: 'Unidos da Matriz',
      enredo: 'Duelo de amor',
      relegated: true,
      statusDescription: '12ª • Rebaixada para a quinta divisão'
    }
  ],
  1992: [
    {
      rank: 1,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Quem é do Mar não Enjoa',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Do Negro ao Branco à Raiz da Cultura',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Quem Arrisca não Petisca',
      promoted: true,
      statusDescription: '3ª • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Troque a Pilha e Aumente o Volume'
    },
    {
      rank: 5,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Sua Majestade, o Rei Nagô'
    },
    {
      rank: 6,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Cinderela Brasileira'
    },
    {
      rank: 7,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'O que é que Tem Este Brasil Lindo e Trigueiro'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_matriz',
      schoolName: 'Unidos da Matriz',
      enredo: 'Coração de Ganga Zumba'
    },
    {
      rank: 9,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'O Reino Que Ossanha Encantou',
      relegated: true,
      statusDescription: '9ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 10,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Negro Brasil, das Raízes Africanas ao Delírio Barroco',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    }
  ],
  1991: [
    {
      rank: 1,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Lugar de Mulher é na História',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A Corte de Maurício de Nassau',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'A Divina Elizeth'
    },
    {
      rank: 4,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Eu Sou o Samba'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Ginga, Palmares e Liberdade'
    },
    {
      rank: 6,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'África, Palmares em Festa'
    },
    {
      rank: 7,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Do Congo à Coroação de Rei'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_nilopolis',
      schoolName: 'Unidos de Nilópolis',
      enredo: 'Aconteceu, Virou Manchete'
    },
    {
      rank: 9,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Rubem Gerardi, Um Homem Chamado Samba'
    },
    {
      rank: 10,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Desperta Brasil',
      relegated: true,
      statusDescription: '10ª • Rebaixada para a quinta divisão'
    }
  ],
  1990: [
    {
      rank: 1,
      schoolId: 'rocinha',
      schoolName: 'Acadêmicos da Rocinha',
      enredo: 'Um coração chamado Brasil',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_do_campinho',
      schoolName: 'Unidos do Campinho',
      enredo: 'Histórias do arco da velha',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Tua glória é lutar, Flamengo, Flamengo'
    },
    {
      rank: 4,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Clementina, uma rainha negra'
    },
    {
      rank: 5,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Beth Carvalho, a alma do Brasil'
    },
    {
      rank: 6,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'A volta por cima'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'O encanto da vida é recordar'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_nilopolis',
      schoolName: 'Unidos de Nilópolis',
      enredo: 'Com que roupa eu vou'
    },
    {
      rank: 9,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Coisas do Rio'
    }
  ],
  1989: [
    {
      rank: 1,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Arlindo Rodrigues, Arlequim do Carnaval',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'De Um País Tropical, a Vila Vem de Jorge Ben',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Da Lua Cheia ao Canto da Sereia'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Canta Brasil',
      promoted: true,
      statusDescription: '4ª • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Deu a Louca na Mitologia'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Arigatô 80 Anos, Brasil',
      relegated: true,
      statusDescription: '6ª • Rebaixada para a quinta divisão'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Carnaval é Isto',
      relegated: true,
      statusDescription: '7ª • Rebaixada para a quinta divisão'
    }
  ],
  1988: [
    {
      rank: 1,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'A Coroação de Ganga Zumba',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'viradouro',
      schoolName: 'Unidos do Viradouro',
      enredo: 'A Contribuição do Negro ao Folclore Brasileiro',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Um Século e daí ou A Sombra da Ilusão de Uma Raça'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Brasileiríssimo Villa-Lobos'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Na Alegria e na Sorte Sorria'
    },
    {
      rank: 6,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'O Mundo Maravilhoso da Criança'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Raiz de Uma Raça'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: '50 Anos da Vida Artística de Nelson Gonçalves'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'No Limiar da Glória, aí Vem Chico Rei'
    }
  ],
  1987: [
    {
      rank: 1,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Cartola, Uma Estrela no Céu',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'cubango',
      schoolName: 'Acadêmicos do Cubango',
      enredo: 'O Encantamento de Soboadan',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Oba, oba, Ziriguidum Skindô'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Natal, Vulto de Notável Mérito'
    },
    {
      rank: 5,
      schoolId: 'viradouro',
      schoolName: 'Unidos do Viradouro',
      enredo: 'Na Boca e na Ponta da Língua... É Carnaval'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Apesar de Você'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Este Rio que Eu Amo'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Samba, Sinfonia de Uma Raça'
    },
    {
      rank: 9,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Bahia, Terra Mágica dos Batuques e Orixás'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Kid Morengueira, o Moreira da Silva'
    }
  ],
  1986: [
    {
      rank: 1,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Bom Cabrito não Berra',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'grande_rio_duque_de_caxias',
      schoolName: 'GRES Grande Rio',
      enredo: 'Ui, que medo. Crenças e crendices brasileiras através dos tempos',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_nilopolis',
      schoolName: 'Unidos de Nilópolis',
      enredo: 'No Salão 86, Lira do Amor'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Guerreiro verde'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'O mundo mágico das cores'
    },
    {
      rank: 6,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Negras raízes'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'A Lavagem do Bonfim'
    },
    {
      rank: 8,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Uma festa para seis'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Reviver é acordar, de Cabral à nova república'
    }
  ],
  1985: [
    {
      rank: 1,
      schoolId: 'tradicao',
      schoolName: 'Tradição',
      enredo: 'Pássaro guerreiro, Xingu',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Taí, Carmem Miranda',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'grande_rio_duque_de_caxias',
      schoolName: 'GRES Grande Rio',
      enredo: 'Brasil, onde o verde é mais verde e o azul é mais azul'
    },
    {
      rank: 4,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Jô-runa - Oh! Roupa suja não se lava em casa'
    },
    {
      rank: 5,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Um domingo de sol na Quinta da Boa Vista'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Chegou o General da Banda'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Os africanos no Brasil'
    }
  ],
  1984: [
    {
      rank: 1,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Adoiá',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Axé dos Orixás',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'De D. João VI a Joãozinho Trinta'
    },
    {
      rank: 4,
      schoolId: 'grande_rio_duque_de_caxias',
      schoolName: 'GRES Grande Rio',
      enredo: 'De Roma Pagã ao Esplendor da Cidade Maravilhosa'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Carnaval do Passado'
    },
    {
      rank: 6,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Décimo Aniversário, Parabéns Zona Sul'
    }
  ],
  1983: [
    {
      rank: 1,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Profecia de Ifá, uma história de amor',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: "Festa da mãe-d'água",
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Metamorfose'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Festa das bandeiras'
    },
    {
      rank: 5,
      schoolId: 'imperio_de_campo_grande',
      schoolName: 'Império de Campo Grande',
      enredo: 'O palhaço que é'
    },
    {
      rank: 6,
      schoolId: 'grande_rio_duque_de_caxias',
      schoolName: 'GRES Grande Rio',
      enredo: 'Alegria, tristeza, alegria, lágrimas'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Como era bom, homenagem a Ataulfo Alves'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Meia-noite'
    }
  ],
  1982: [
    {
      rank: 1,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Ataulfo Alves, não acadêmico, mas imortal',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Da magia à alegria. Quatro tempos de dança no Brasil',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: "N'Gola D'Janga Palmares"
    },
    {
      rank: 4,
      schoolId: 'imperio_de_campo_grande',
      schoolName: 'Império de Campo Grande',
      enredo: 'Mestres da música popular brasileira ou de Lalá a Candeia'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Numa noite, um dia no Rio'
    },
    {
      rank: 6,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'A festa do Bonfim'
    },
    {
      rank: 7,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Ari Barroso, o gênio imortal'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Só presta assim. O mundo da ilusão'
    }
  ],
  1981: [
    {
      rank: 1,
      schoolId: 'unidos_de_nilopolis',
      schoolName: 'Unidos de Nilópolis',
      enredo: 'Devaneios de Um Pierrô',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'jacarezinho',
      schoolName: 'Unidos do Jacarezinho',
      enredo: 'Paulo da Portela, Majestade do Samba',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Aí Vem Dezembro'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Enfim a Felicidade'
    },
    {
      rank: 5,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Vinícius de Moraes, o Poeta do Povo'
    },
    {
      rank: 6,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Renascendo das Cinzas'
    },
    {
      rank: 7,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'O Samba Tem Alma, Poesia e Amor'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Vamos Brincar de Ser Criança'
    },
    {
      rank: 9,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Papai, Mamãe e Vovó'
    },
    {
      rank: 10,
      schoolId: 'imperio_de_campo_grande',
      schoolName: 'Império de Campo Grande',
      enredo: 'O Maravilhoso Mundo de Mestre Vitalino'
    }
  ],
  1980: [
    {
      rank: 1,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Engenhos do Rio Antigo',
      promoted: true,
      statusDescription: 'Campeã (empatada) • Subiu para a Série Prata'
    },
    {
      rank: 1,
      schoolId: 'tuiuti',
      schoolName: 'Paraíso do Tuiuti',
      enredo: 'É a Sorte',
      promoted: true,
      statusDescription: 'Campeã (empatada) • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Festanças da Pindorama',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Rio, Samba e Flores'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Congregação dos Sambistas'
    },
    {
      rank: 5,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'As Riquezas de Minas Gerais'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'O Brasil Também É Criança'
    },
    {
      rank: 7,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Rio, Seis Anos de Fusão'
    },
    {
      rank: 8,
      schoolId: 'imperio_de_campo_grande',
      schoolName: 'Império de Campo Grande',
      enredo: 'Uma Preta Velha Me Contou'
    },
    {
      rank: 9,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Cana Caiana, Baiana Bacana'
    }
  ],
  1979: [
    {
      rank: 1,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Ceia aos Orixás',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Prata'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_nilopolis',
      schoolName: 'Unidos de Nilópolis',
      enredo: 'Debret e os Vendedores Ambulantes',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Prata'
    },
    {
      rank: 3,
      schoolId: 'grande_rio_duque_de_caxias',
      schoolName: 'GRES Grande Rio',
      enredo: 'Imagens do Nordeste Místico',
      promoted: true,
      statusDescription: '3ª Colocada • Subiu para a Série Prata'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Desfile das Flores',
      promoted: true,
      statusDescription: '4ª Colocada • Subiu para a Série Prata'
    },
    {
      rank: 5,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Rio, Cartão-postal do Brasil'
    },
    {
      rank: 6,
      schoolId: 'tuiuti',
      schoolName: 'Paraíso do Tuiuti',
      enredo: 'Orlando Silva'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Bahia, Terra de Caymmi'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Reino do Ceará'
    },
    {
      rank: 9,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Orlando Silva'
    },
    {
      rank: 10,
      schoolId: 'unidos_da_zona_sul',
      schoolName: 'Unidos da Zona Sul',
      enredo: 'Além da Imaginação'
    },
    {
      rank: 11,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Os Índios e Seus Deuses'
    },
    {
      rank: 12,
      schoolId: 'imperio_de_campo_grande',
      schoolName: 'Império de Campo Grande',
      enredo: 'Passarela de Estrelas Coloridas'
    },
    {
      rank: 13,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Campos, Cidade Luz'
    },
    {
      rank: 14,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Vinha Brasileira'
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
  },
  2024: {
    noite1: [
      {
        rank: 1,
        night: '1ª Noite',
        schoolId: 'imperio_nova_iguacu',
        schoolName: 'Império de Nova Iguaçu',
        enredo: 'O tigre da a sorte grande. Aposta!',
        promoted: true,
        statusDescription: 'Vice-Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '1ª Noite',
        schoolId: 'alegria_do_vilar',
        schoolName: 'Alegria do Vilar',
        enredo: 'Para Sempre Jorge Lafond',
        promoted: true,
        statusDescription: '2ª da 1ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '1ª Noite',
        schoolId: 'unidos_de_cosmos',
        schoolName: 'Unidos de Cosmos',
        enredo: 'A revolução da bicharada',
        statusDescription: '3ª da 1ª Noite'
      },
      {
        rank: 4,
        night: '1ª Noite',
        schoolId: 'bangay',
        schoolName: 'Bangay',
        enredo: 'A lendária ilha e o reino perdido',
        statusDescription: '4ª da 1ª Noite'
      },
      {
        rank: 5,
        night: '1ª Noite',
        schoolId: 'imperio_ricardense',
        schoolName: 'Império Ricardense',
        enredo: 'Oxi - Patativa do Assaré: um poema de amor ao Nordeste',
        statusDescription: '5ª da 1ª Noite'
      },
      {
        rank: 6,
        night: '1ª Noite',
        schoolId: 'raca_rubro_negra',
        schoolName: 'Raça Rubro-Negra',
        enredo: 'Kizomba, Festa da Raça',
        statusDescription: '6ª da 1ª Noite'
      },
      {
        rank: 7,
        night: '1ª Noite',
        schoolId: 'villa_rica',
        schoolName: 'Unidos da Villa Rica',
        enredo: 'Mulheres do Brasil!',
        statusDescription: '7ª da 1ª Noite'
      },
      {
        rank: 8,
        night: '1ª Noite',
        schoolId: 'imperio_bras_de_pina',
        schoolName: 'Império de Brás de Pina',
        enredo: 'No olhar de um menino, o esplendor dos Rouxinóis',
        statusDescription: '8ª da 1ª Noite'
      },
      {
        rank: 9,
        night: '1ª Noite',
        schoolId: 'gato_de_bonsucesso',
        schoolName: 'Gato de Bonsucesso',
        enredo: 'Abre-te, Sésamo!',
        statusDescription: '9ª da 1ª Noite'
      },
      {
        rank: 10,
        night: '1ª Noite',
        schoolId: 'rosa_de_ouro',
        schoolName: 'Rosa de Ouro',
        enredo: 'Bahia! E povo na rua cantando... É feito uma reza, uma ritual',
        relegated: true,
        statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 11,
        night: '1ª Noite',
        schoolId: 'mocidade_cidade_de_deus',
        schoolName: 'Mocidade Unida da Cidade de Deus',
        enredo: 'Sou Mocidade, sou romeiro. Meu padroeiro é santo casamenteiro!',
        relegated: true,
        statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 12,
        night: '1ª Noite',
        schoolId: 'dificil_e_o_nome',
        schoolName: 'Difícil é o Nome',
        enredo: 'A grande estrela, o Sol',
        relegated: true,
        statusDescription: '12ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      }
    ],
    noite2: [
      {
        rank: 1,
        night: '2ª Noite',
        schoolId: 'boi_da_ilha',
        schoolName: 'Boi da Ilha do Governador',
        enredo: 'Boi, bonito e barato',
        promoted: true,
        statusDescription: 'Campeã Geral (1ª da 2ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '2ª Noite',
        schoolId: 'chatuba',
        schoolName: 'Chatuba de Mesquita',
        enredo: 'Estava a toa na vida, minha Chatuba chamou! Para ver o circo passar cantando coisas de amor...',
        promoted: true,
        statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '2ª Noite',
        schoolId: 'curicica',
        schoolName: 'União do Parque Curicica',
        enredo: 'Lendas, mistérios e magias! Não creio, mas... sei lá né?',
        statusDescription: '3ª da 2ª Noite'
      },
      {
        rank: 4,
        night: '2ª Noite',
        schoolId: 'vicente_de_carvalho',
        schoolName: 'Mocidade de Vicente de Carvalho',
        enredo: 'Morena, menina danada, minha mulata apaixonada!',
        statusDescription: '4ª da 2ª Noite'
      },
      {
        rank: 5,
        night: '2ª Noite',
        schoolId: 'cabucu',
        schoolName: 'Unidos do Cabuçu',
        enredo: 'Será que sempre deu camelo na cabeça?',
        statusDescription: '5ª da 2ª Noite'
      },
      {
        rank: 6,
        night: '2ª Noite',
        schoolId: 'imperadores_rubro_negros',
        schoolName: 'Imperadores Rubro-Negros',
        enredo: 'É lixo, é resto, é trapo, resíduo, mulambo, farrapo: reciclar é a magia de renascer!',
        statusDescription: '6ª da 2ª Noite'
      },
      {
        rank: 7,
        night: '2ª Noite',
        schoolId: 'academicos_do_peixe',
        schoolName: 'Acadêmicos do Peixe',
        enredo: 'Não me leva mal, hoje é carnaval!',
        statusDescription: '7ª da 2ª Noite'
      },
      {
        rank: 8,
        night: '2ª Noite',
        schoolId: 'siri_de_ramos',
        schoolName: 'Siri de Ramos',
        enredo: 'Doce infância',
        statusDescription: '8ª da 2ª Noite'
      },
      {
        rank: 9,
        night: '2ª Noite',
        schoolId: 'academicos_do_jardim_bangu',
        schoolName: 'Acadêmicos do Jardim Bangu',
        enredo: 'Flores, um culto aos deuses!',
        statusDescription: '9ª da 2ª Noite'
      },
      {
        rank: 10,
        night: '2ª Noite',
        schoolId: 'guerreiros_tricolores',
        schoolName: 'Guerreiros Tricolores',
        enredo: 'Guerreiros do destino. A história de um ideal além dos tempos',
        relegated: true,
        statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 11,
        night: '2ª Noite',
        schoolId: 'tpm_madureira',
        schoolName: 'Turma da Paz de Madureira',
        enredo: 'Lugar de mulher é onde ela quiser!',
        relegated: true,
        statusDescription: '11ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 0,
        night: '2ª Noite',
        schoolId: 'sao_cristovao',
        schoolName: 'Unidos de São Cristóvão',
        isHorsConcours: true,
        relegated: true,
        statusDescription: 'Não desfilou (2ª Noite) • Rebaixada para o Grupo de Avaliação'
      }
    ]
  },
  2023: {
    noite1: [
      {
        rank: 1,
        night: '1ª Noite',
        schoolId: 'tubarao_mesquita',
        schoolName: 'Tubarão de Mesquita',
        enredo: 'Levanta Baixada! Samba Sua Arte!',
        promoted: true,
        statusDescription: 'Vice-Campeã Geral (1ª da 1ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '1ª Noite',
        schoolId: 'unidos_da_barra_da_tijuca',
        schoolName: 'Unidos da Barra da Tijuca',
        enredo: 'Icamiabas',
        promoted: true,
        statusDescription: '2ª da 1ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '1ª Noite',
        schoolId: 'feitico_carioca',
        schoolName: 'Feitiço Carioca',
        enredo: 'Xoroquê',
        promoted: true,
        statusDescription: '3ª da 1ª Noite (melhor 3ª) • Subiu para a Série Prata'
      },
      {
        rank: 4,
        night: '1ª Noite',
        schoolId: 'imperadores_rubro_negros',
        schoolName: 'Imperadores Rubro-Negros',
        enredo: 'Nunes, o Rei das Grandes Decisões',
        statusDescription: '4ª da 1ª Noite'
      },
      {
        rank: 5,
        night: '1ª Noite',
        schoolId: 'vicente_de_carvalho',
        schoolName: 'Mocidade de Vicente de Carvalho',
        enredo: 'Brasil - Meu País Tropical',
        statusDescription: '5ª da 1ª Noite'
      },
      {
        rank: 6,
        night: '1ª Noite',
        schoolId: 'mocidade_cidade_de_deus',
        schoolName: 'Mocidade Unida da Cidade de Deus',
        enredo: 'Das Lavouras da África Ancestral à Economia Informal do Brasil Imperial - "Trabáiaaa, Trabáiaaa, Negôôô..."',
        statusDescription: '6ª da 1ª Noite'
      },
      {
        rank: 7,
        night: '1ª Noite',
        schoolId: 'cabucu',
        schoolName: 'Unidos do Cabuçu',
        enredo: 'Noca da Portela e Todos os Sambas de Leopoldina à Sapucaí',
        statusDescription: '7ª da 1ª Noite'
      },
      {
        rank: 8,
        night: '1ª Noite',
        schoolId: 'gato_de_bonsucesso',
        schoolName: 'Gato de Bonsucesso',
        enredo: 'Fé - Move a Maré do Meu Destino',
        statusDescription: '8ª da 1ª Noite'
      },
      {
        rank: 9,
        night: '1ª Noite',
        schoolId: 'guerreiros_tricolores',
        schoolName: 'Guerreiros Tricolores',
        enredo: 'Herdeiros de Chico Guanabara',
        statusDescription: '9ª da 1ª Noite'
      },
      {
        rank: 10,
        night: '1ª Noite',
        schoolId: 'unidos_da_vila_kennedy',
        schoolName: 'Unidos da Vila Kennedy',
        enredo: 'Que Rei Sou Eu? Que Rei É você? Na Terra da Folia, Quem Manda É a Alegria',
        relegated: true,
        statusDescription: '10ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 11,
        night: '1ª Noite',
        schoolId: 'unidos_de_manguinhos',
        schoolName: 'Unidos de Manguinhos',
        enredo: 'Ìràwò Quilombo Manguinhos: Aqui Brilham Nossas Estrelas',
        relegated: true,
        statusDescription: '11ª da 1ª Noite • Rebaixada para o Grupo de Avaliação'
      }
    ],
    noite2: [
      {
        rank: 1,
        night: '2ª Noite',
        schoolId: 'fla_manguaca',
        schoolName: 'Fla Manguaça',
        enredo: 'Os Orixás Te Recebem em Festa... Rogai Por Nós, São Judas Tadeu',
        promoted: true,
        statusDescription: 'Campeã Geral (1ª da 2ª Noite) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        night: '2ª Noite',
        schoolId: 'concentra_imperial',
        schoolName: 'Concentra Imperial',
        enredo: 'Çape-Tyba',
        promoted: true,
        statusDescription: '2ª da 2ª Noite • Subiu para a Série Prata'
      },
      {
        rank: 3,
        night: '2ª Noite',
        schoolId: 'villa_rica',
        schoolName: 'Unidos da Villa Rica',
        enredo: 'Ouro Negro',
        statusDescription: '3ª da 2ª Noite'
      },
      {
        rank: 4,
        night: '2ª Noite',
        schoolId: 'academicos_do_jardim_bangu',
        schoolName: 'Acadêmicos do Jardim Bangu',
        enredo: 'Dandara - O Preço da Liberdade',
        statusDescription: '4ª da 2ª Noite'
      },
      {
        rank: 5,
        night: '2ª Noite',
        schoolId: 'bangay',
        schoolName: 'Bangay',
        enredo: 'Yabás - Grandes Rainhas Afro-Brasileiras',
        statusDescription: '5ª da 2ª Noite'
      },
      {
        rank: 6,
        night: '2ª Noite',
        schoolId: 'imperio_ricardense',
        schoolName: 'Império Ricardense',
        enredo: 'Kianga - O Eterno Pôr do Sol',
        statusDescription: '6ª da 2ª Noite'
      },
      {
        rank: 7,
        night: '2ª Noite',
        schoolId: 'chatuba',
        schoolName: 'Chatuba de Mesquita',
        enredo: 'Eis o Malandro Dicró pela Lapa Outra Vez...',
        statusDescription: '7ª da 2ª Noite'
      },
      {
        rank: 8,
        night: '2ª Noite',
        schoolId: 'dificil_e_o_nome',
        schoolName: 'Difícil é o Nome',
        enredo: 'Escrava Anastácia',
        statusDescription: '8ª da 2ª Noite'
      },
      {
        rank: 9,
        night: '2ª Noite',
        schoolId: 'boi_da_ilha',
        schoolName: 'Boi da Ilha do Governador',
        enredo: 'Eu Tenho Um Segredo: O Olhar É a Chave do Meu Mundo',
        statusDescription: '9ª da 2ª Noite'
      },
      {
        rank: 10,
        night: '2ª Noite',
        schoolId: 'unidos_do_cabral',
        schoolName: 'Unidos do Cabral',
        enredo: 'Doçura, Firmeza e Bravura... 70 Anos de Um Cabral Cheio de Histórias pra Contar!',
        relegated: true,
        statusDescription: '10ª da 2ª Noite • Rebaixada para o Grupo de Avaliação'
      },
      {
        rank: 0,
        night: '2ª Noite',
        schoolId: 'imperio_petropolis',
        schoolName: 'Império de Petrópolis',
        isHorsConcours: true,
        relegated: true,
        statusDescription: 'Não desfilou (2ª Noite) • Rebaixada para o Grupo de Avaliação'
      }
    ]
  },
  2022: {
    superliga: [
      {
        rank: 1,
        league: 'Superliga',
        schoolId: 'arrastao_cascadura',
        schoolName: 'Arrastão de Cascadura',
        enredo: 'Frevança',
        promoted: true,
        statusDescription: 'Campeã (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 2,
        league: 'Superliga',
        schoolId: 'uniao_cruzmaltina',
        schoolName: 'União Cruzmaltina',
        enredo: 'O Meu Coração É a Tua Morada',
        promoted: true,
        statusDescription: 'Vice-Campeã (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 3,
        league: 'Superliga',
        schoolId: 'academicos_do_peixe',
        schoolName: 'Acadêmicos do Peixe',
        enredo: 'Nós Vamos Invadir Sua Praia',
        promoted: true,
        statusDescription: '3ª (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 4,
        league: 'Superliga',
        schoolId: 'santa_marta',
        schoolName: 'Mocidade Unida do Santa Marta',
        enredo: 'Furacão... do Meu Samba, Inspiração!',
        promoted: true,
        statusDescription: '4ª (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 5,
        league: 'Superliga',
        schoolId: 'academicos_do_dende',
        schoolName: 'Acadêmicos do Dendê',
        enredo: 'Uma Viagem Encantada ao Imaginário Infantil',
        promoted: true,
        statusDescription: '5ª (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 6,
        league: 'Superliga',
        schoolId: 'academicos_de_jacarepagua',
        schoolName: 'Acadêmicos de Jacarepaguá',
        enredo: 'Okê Caboclo! Salve as Matas do Meu Brasil',
        promoted: true,
        statusDescription: '6ª (Série Bronze • Superliga) • Subiu para a Série Prata'
      },
      {
        rank: 7,
        league: 'Superliga',
        schoolId: 'guerreiros_tricolores',
        schoolName: 'Guerreiros Tricolores',
        enredo: 'Forjados nas Cores do Guerreiro, Nosso Lema É Vencer ou Vencer!',
        statusDescription: '7ª (Série Bronze • Superliga)'
      },
      {
        rank: 8,
        league: 'Superliga',
        schoolId: 'vicente_de_carvalho',
        schoolName: 'Mocidade de Vicente de Carvalho',
        enredo: 'Lunda Semba - A Voz do Morro Agoniza mas não Morre',
        statusDescription: '8ª (Série Bronze • Superliga)'
      },
      {
        rank: 9,
        league: 'Superliga',
        schoolId: 'academicos_do_jardim_bangu',
        schoolName: 'Acadêmicos do Jardim Bangu',
        enredo: 'Entre Lendas, Culturas e Mistérios, Jardim Bangu Desagua Num Rio-mar de Amor',
        statusDescription: '9ª (Série Bronze • Superliga)'
      },
      {
        rank: 10,
        league: 'Superliga',
        schoolId: 'imperio_ricardense',
        schoolName: 'Império Ricardense',
        enredo: 'Ticuna - As Encatarias do Povo Pescado por Yoi nas Sagradas Águas Vermelhas do Igarapé Eware',
        statusDescription: '10ª (Série Bronze • Superliga)'
      },
      {
        rank: 11,
        league: 'Superliga',
        schoolId: 'unidos_de_manguinhos',
        schoolName: 'Unidos de Manguinhos',
        enredo: 'Maria Helena - A Imperatriz da Passarela',
        statusDescription: '11ª (Série Bronze • Superliga)'
      }
    ],
    livres: [
      {
        rank: 1,
        league: 'LIVRES',
        schoolId: 'boi_da_ilha',
        schoolName: 'Boi da Ilha do Governador',
        enredo: 'Ito... nas Asas do Amor, Faz da Vida Melodia',
        statusDescription: 'Campeã do Grupo C (LIVRES)'
      },
      {
        rank: 2,
        league: 'LIVRES',
        schoolId: 'mocidade_do_porto',
        schoolName: 'Mocidade do Porto',
        enredo: 'Quiva e Laiá, Itaguaí! Memórias de Uma Cidade Indígena',
        statusDescription: 'Vice-Campeã do Grupo C (LIVRES)'
      },
      {
        rank: 3,
        league: 'LIVRES',
        schoolId: 'uniao_do_vilar_carioca',
        schoolName: 'União do Vilar Carioca',
        enredo: 'Da Magia de Um Olhar Surge o Circo no Vilar',
        statusDescription: '3ª colocada do Grupo C (LIVRES)'
      }
    ]
  }
};

/**
 * Notas históricas oficiais por ano da Série Bronze
 */
export const OFFICIAL_BRONZE_NOTES_BY_YEAR: Record<number, string> = {
  2026: 'Carnaval de 2026: O desfile ocorreu em duas noites e as 3 últimas colocadas de cada noite foram rebaixadas para o Grupo de Avaliação (motivo pelo qual a 14ª colocada Flor da Mina do Andaraí foi rebaixada enquanto a 15ª colocada Unidos da Villa Rica permaneceu). As 5 primeiras colocadas subiram para a Série Prata.',
  2025: 'Carnaval de 2025: O desfile ocorreu em duas noites, com União do Parque Curicica campeã geral e Lins Imperial vice-campeã geral. As 2 melhores colocadas de cada noite subiram para a Série Prata (União do Parque Curicica, Lins Imperial, Acadêmicos do Dendê e Siri de Ramos) e as 3 piores de cada noite foram rebaixadas para o Grupo de Avaliação.',
  2024: 'Carnaval de 2024: As 2 primeiras colocadas de cada noite subiram para a Série Prata — Boi da Ilha do Governador (campeã geral), Império de Nova Iguaçu (vice-campeã geral), Alegria do Vilar e Chatuba de Mesquita. As 3 últimas de cada noite foram rebaixadas para o Grupo de Avaliação (incluindo Unidos de São Cristóvão, que não desfilou).',
  2023: 'Carnaval de 2023: O desfile ocorreu em duas noites, com Fla Manguaça campeã geral e Tubarão de Mesquita vice-campeã geral. As 2 primeiras colocadas de cada noite e a terceira melhor colocada subiram para a Série Prata (Fla Manguaça, Tubarão de Mesquita, Unidos da Barra da Tijuca, Concentra Imperial e Feitiço Carioca). As 2 últimas colocadas de cada noite foram rebaixadas para o Grupo de Avaliação (incluindo Império de Petrópolis, que não desfilou).',
  2022: 'Carnaval de 2022: Houve dois desfiles na Quarta Divisão — o primeiro organizado pela Superliga (Série Bronze), onde as 6 primeiras colocadas subiram para a Série Prata (Arrastão de Cascadura, União Cruzmaltina, Acadêmicos do Peixe, Mocidade Unida do Santa Marta, Acadêmicos do Dendê e Acadêmicos de Jacarepaguá), e o segundo chamado de Grupo C, organizado pela LIVRES, com 3 escolas participantes (vencido pelo Boi da Ilha do Governador). Não houve rebaixamento nesse ano.',
  2021: 'Carnaval de 2021: Não houve desfiles da Quarta Divisão na Estrada Intendente Magalhães em virtude da pandemia de COVID-19.',
  2020: 'Carnaval de 2020: Desfile oficial da quarta divisão (Grupo de Acesso da Intendente Magalhães / Série Bronze), vencido pela Caprichosos de Pilares. Seis escolas subiram para a terceira divisão (Caprichosos de Pilares, Leão de Nova Iguaçu, Acadêmicos da Diversidade, Acadêmicos da Abolição, Imperadores Rubro-Negros e Rosa de Ouro) e a Unidos de Cosmos foi rebaixada.',
  2019: 'Carnaval de 2019: Devido à reorganização dos grupos de acesso para o ano seguinte, as doze primeiras colocadas foram promovidas à terceira divisão (com Império da Uva campeã e União do Parque Acari vice). Apenas a Unidos do Cabuçu (13ª colocada) foi mantida no grupo para o ano seguinte.',
  2018: 'Carnaval de 2018: União de Maricá foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Boca de Siri (Siri de Ramos) e da 3ª colocada Unidos de Lucas. Leão de Nova Iguaçu, Mocidade Unida do Santa Marta e Rosa de Ouro foram rebaixadas.',
  2017: 'Carnaval de 2017: Unidos das Vargens foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Lins Imperial e da 3ª colocada Acadêmicos de Vigário Geral. União de Jacarepaguá, Coroado de Jacarepaguá, Arrastão de Cascadura e Flor da Mina do Andaraí foram rebaixadas.',
  2016: 'Carnaval de 2016: Vizinha Faladeira foi a campeã da quarta divisão e garantiu a única vaga de acesso à terceira divisão, com Coroado de Jacarepaguá como vice-campeã. Mocidade Unida da Cidade de Deus, Acadêmicos do Dendê, Acadêmicos da Abolição e Rosa de Ouro foram rebaixadas.',
  2015: 'Carnaval de 2015: Leão de Nova Iguaçu foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos das Vargens. Unidos de Manguinhos, Difícil é o Nome, Unidos da Villa Rica e Mocidade de Vicente de Carvalho foram rebaixadas.',
  2014: 'Carnaval de 2014: Mocidade Unida do Santa Marta foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Arame de Ricardo e da 3ª colocada Rosa de Ouro. Mocidade Unida da Cidade de Deus, Acadêmicos do Dendê e Boi da Ilha do Governador foram rebaixadas.',
  2013: 'Carnaval de 2013: Unidos do Cabuçu foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos de Bangu e da 3ª colocada Acadêmicos do Engenho da Rainha. Acadêmicos de Vigário Geral, Arrastão de Cascadura, Lins Imperial, Gato de Bonsucesso e Corações Unidos do Amarelinho foram rebaixadas.',
  2012: 'Carnaval de 2012: Devido à criação da Série A (Série Ouro) em 2013, a campeã Unidos do Jacarezinho subiu diretamente para a Série Ouro em 2013. As escolas classificadas entre o 2º e o 10º lugar (Unidos da Villa Rica, Unidos da Vila Kennedy, Em Cima da Hora, Império da Praça Seca, Acadêmicos do Sossego, Favo de Acari, Unidos da Ponte, Rosa de Ouro e Boi da Ilha do Governador) foram promovidas ao Grupo B (Série Prata). Não houve rebaixamento.',
  2011: 'Carnaval de 2011: Unidos da Vila Santa Tereza foi a campeã da quarta divisão e garantiu a única vaga de acesso à terceira divisão, com Favo de Acari como vice-campeã. Acadêmicos do Engenho da Rainha, Corações Unidos do Amarelinho, Flor da Mina do Andaraí e Vizinha Faladeira foram rebaixadas.',
  2010: 'Carnaval de 2010: Independente da Praça da Bandeira foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Difícil é o Nome. Unidos de Cosmos, Acadêmicos do Dendê e Unidos de Manguinhos foram rebaixadas.',
  2009: 'Carnaval de 2009: Acadêmicos do Sossego foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Flor da Mina do Andaraí e da 3ª colocada Mocidade de Vicente de Carvalho. Unidos de Lucas, Unidos do Cabral e Acadêmicos de Vigário Geral foram rebaixadas.',
  2008: 'Carnaval de 2008: Unidos do Jacarezinho foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Arrastão de Cascadura e da 3ª colocada Corações Unidos do Amarelinho. Em Cima da Hora, Leão de Nova Iguaçu e Unidos do Anil foram rebaixadas.',
  2007: 'Carnaval de 2007: Mocidade de Vicente de Carvalho foi a campeã da quarta divisão e garantiu a única vaga de acesso à terceira divisão, com Acadêmicos do Dendê como vice-campeã. Acadêmicos do Engenho da Rainha, Unidos da Villa Rica e Gato de Bonsucesso foram rebaixadas.',
  2006: 'Carnaval de 2006: Unidos de Padre Miguel foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Sereno de Campo Grande. Canários das Laranjeiras foi rebaixada.',
  2005: 'Carnaval de 2005: União do Parque Curicica foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Flor da Mina do Andaraí e da 3ª colocada Difícil é o Nome. Unidos do Anil, Acadêmicos da Barra da Tijuca e Unidos do Sacramento foram rebaixadas.',
  2004: 'Carnaval de 2004: Independente da Praça da Bandeira foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Mocidade de Vicente de Carvalho. Mocidade Unida do Santa Marta, Unidos da Vila Kennedy, Acadêmicos do Sossego e Em Cima da Hora foram rebaixadas.',
  2003: 'Carnaval de 2003: Unidos de Lucas foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos do Cabuçu. Foliões de Botafogo e Mocidade Independente de Inhaúma foram rebaixadas.',
  2002: 'Carnaval de 2002: Acadêmicos da Barra da Tijuca foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice União do Parque Curicica. Boêmios de Inhaúma e Imperial de Nova Iguaçu foram rebaixadas.',
  2001: 'Carnaval de 2001: Alegria da Zona Sul foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Acadêmicos do Sossego. Arrastão de Cascadura e Unidos de Padre Miguel foram rebaixadas.',
  2000: 'Carnaval de 2000: Unidos da Vila Kennedy foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado de Renascer de Jacarepaguá (vice), Difícil é o Nome (3ª) e Vizinha Faladeira (4ª). Mocidade Unida da Cidade de Deus, Boêmios de Inhaúma, Arrastão de São João e Acadêmicos de Vigário Geral foram rebaixadas.',
  1999: 'Carnaval de 1999: Leão de Nova Iguaçu foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado de União de Jacarepaguá (vice), Unidos de Lucas (3ª) e Foliões de Botafogo (4ª). Unidos do Anil, Alegria da Zona Sul e Acadêmicos do Dendê (que não se apresentou para o desfile) foram rebaixadas.',
  1998: 'Carnaval de 1998: Inocentes de Belford Roxo foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado de Boi da Ilha do Governador (vice) e Acadêmicos do Sossego (3ª). Mocidade de Vicente de Carvalho e Acadêmicos da Abolição foram rebaixadas.',
  1997: 'Carnaval de 1997: Paraíso do Tuiuti foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Mocidade Unida do Santa Marta. Imperial de Nova Iguaçu, Independentes de Cordovil e Flor da Mina do Andaraí (que não desfilou) foram rebaixadas.',
  1996: 'Carnaval de 1996: Boi da Ilha do Governador foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Mocidade de Vicente de Carvalho. Boêmios de Inhaúma, Tupy de Brás de Pina, Unidos de Padre Miguel e União de Vaz Lobo foram rebaixadas.',
  1995: 'Carnaval de 1995: Flor da Mina do Andaraí foi a campeã da quarta divisão, com Mocidade de Vicente de Carvalho como vice-campeã. Não houve acesso devido à reorganização dos grupos de acesso para o carnaval de 1996, mantendo as cinco mais bem classificadas no mesmo grupo. Penúltima colocada, a Unidos de Bangu foi rebaixada para o Grupo E (sexta divisão), criado em 1996; última colocada, a Mocidade de Vasconcelos foi rebaixada para o Grupo 2, renomeado para Grupo D em 1996 (quinta divisão).',
  1994: 'Carnaval de 1994: Acadêmicos do Dendê foi a campeã da quarta divisão, com Mocidade Unida do Santa Marta como vice-campeã. Para o Carnaval de 1995, a LIESGA — nova liga criada para administrar os grupos A e B em 1995 — promoveu uma reorganização nas divisões de acesso; com isso, além da campeã Acadêmicos do Dendê, outras cinco escolas que se filiaram à LIESGA (Mocidade Unida do Santa Marta, Acadêmicos da Abolição, Foliões de Botafogo, Unidos da Vila Kennedy e Império do Marangá) foram promovidas à terceira divisão. Unidos da Vila Santa Tereza foi rebaixada.',
  1993: 'Carnaval de 1993: Boi da Ilha do Governador foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Acadêmicos de Vigário Geral e da 3ª colocada Boêmios de Inhaúma. União de Vaz Lobo, Imperial de Nova Iguaçu e Unidos da Matriz (que seria sucedida pela Inocentes de Belford Roxo) foram rebaixadas.',
  1992: 'Carnaval de 1992: Vizinha Faladeira foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos da Villa Rica e da 3ª colocada Difícil é o Nome. Unidos do Uraiti e União de Rocha Miranda foram rebaixadas.',
  1991: 'Carnaval de 1991: Canários das Laranjeiras foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos da Vila Kennedy. Boêmios de Inhaúma foi rebaixada.',
  1990: 'Carnaval de 1990: Acadêmicos da Rocinha foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos do Campinho. Não houve rebaixamento nesse ano.',
  1989: 'Carnaval de 1989: União de Rocha Miranda foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos da Vila Santa Tereza e da 4ª colocada Unidos de Manguinhos. Unidos de Cosmos e Acadêmicos do Cachambi foram rebaixadas.',
  1988: 'Carnaval de 1988: Leão de Nova Iguaçu foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos do Viradouro. Não houve rebaixamento, pois a quinta divisão só seria criada no ano seguinte.',
  1987: 'Carnaval de 1987: Mocidade Unida da Cidade de Deus foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Acadêmicos do Cubango. Não houve rebaixamento.',
  1986: 'Carnaval de 1986: Império do Marangá foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice GRES Grande Rio (antiga agremiação de Duque de Caxias). Não houve rebaixamento.',
  1985: 'Carnaval de 1985: Tradição foi a campeã da quarta divisão em seu ano de estreia, garantindo o acesso à terceira divisão ao lado da vice União de Rocha Miranda. Não houve rebaixamento.',
  1984: 'Carnaval de 1984: União de Vaz Lobo foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Sereno de Campo Grande. Não houve rebaixamento.',
  1983: 'Carnaval de 1983: Mocidade Unida da Cidade de Deus foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos de Padre Miguel. Não houve rebaixamento.',
  1982: 'Carnaval de 1982: Unidos da Vila Santa Tereza foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Acadêmicos do Cachambi. Não houve rebaixamento.',
  1981: 'Carnaval de 1981: Unidos de Nilópolis foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Unidos do Jacarezinho. Não houve rebaixamento.',
  1980: 'Carnaval de 1980: Mocidade Unida da Cidade de Deus e Paraíso do Tuiuti empataram em 1º lugar e dividiram o título da quarta divisão, garantindo o acesso à terceira divisão ao lado da 2ª colocada Unidos de Manguinhos. Não houve rebaixamento.',
  1979: 'Carnaval de 1979: Primeira realização da quarta divisão (atual Série Bronze) na história do Carnaval Carioca. Foliões de Botafogo foi a campeã inaugural, garantindo o acesso à terceira divisão ao lado de Unidos de Nilópolis (vice), GRES Grande Rio (3ª) e União de Rocha Miranda (4ª). Não houve rebaixamento.',
  1978: 'Carnaval de 1978: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1977: 'Carnaval de 1977: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1976: 'Carnaval de 1976: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1975: 'Carnaval de 1975: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1974: 'Carnaval de 1974: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1973: 'Carnaval de 1973: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1972: 'Carnaval de 1972: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1971: 'Carnaval de 1971: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1970: 'Carnaval de 1970: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1969: 'Carnaval de 1969: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1968: 'Carnaval de 1968: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1967: 'Carnaval de 1967: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1966: 'Carnaval de 1966: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1965: 'Carnaval de 1965: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1964: 'Carnaval de 1964: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1963: 'Carnaval de 1963: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1962: 'Carnaval de 1962: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1961: 'Carnaval de 1961: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1960: 'Carnaval de 1960: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1959: 'Carnaval de 1959: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1958: 'Carnaval de 1958: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1957: 'Carnaval de 1957: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1956: 'Carnaval de 1956: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1955: 'Carnaval de 1955: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1954: 'Carnaval de 1954: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1953: 'Carnaval de 1953: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1952: 'Carnaval de 1952: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1951: 'Carnaval de 1951: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1950: 'Carnaval de 1950: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1949: 'Carnaval de 1949: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1948: 'Carnaval de 1948: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1947: 'Carnaval de 1947: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1946: 'Carnaval de 1946: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1945: 'Carnaval de 1945: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1944: 'Carnaval de 1944: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1943: 'Carnaval de 1943: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1942: 'Carnaval de 1942: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1941: 'Carnaval de 1941: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1940: 'Carnaval de 1940: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1939: 'Carnaval de 1939: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1938: 'Carnaval de 1938: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1937: 'Carnaval de 1937: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1936: 'Carnaval de 1936: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1935: 'Carnaval de 1935: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1934: 'Carnaval de 1934: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1933: 'Carnaval de 1933: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.',
  1932: 'Carnaval de 1932: A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.'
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
