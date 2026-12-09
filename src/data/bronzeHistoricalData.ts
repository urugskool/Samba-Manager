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
  2018: 'Carnaval de 2018: União de Maricá foi a campeã da quarta divisão, garantindo o acesso à terceira divisão ao lado da vice Boca de Siri (Siri de Ramos) e da 3ª colocada Unidos de Lucas. Leão de Nova Iguaçu, Mocidade Unida do Santa Marta e Rosa de Ouro foram rebaixadas.'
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
