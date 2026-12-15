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
  ],
  2023: [
    {
      rank: 1,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'A história de um griô, que pela suntuosa África se encantou',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 2,
      schoolId: 'imperio_bras_de_pina',
      schoolName: 'Império de Brás de Pina',
      enredo: 'Cine Bras de Pina apresente: Carlota Joaquina, uma chanchada real no país do carnaval',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 3,
      schoolId: 'tpm_madureira',
      schoolName: 'Turma da Paz de Madureira',
      enredo: 'Oyá senhora dos ventos e o mistério das águas',
      promoted: true,
      statusDescription: '3º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 4,
      schoolId: 'imperio_nova_iguacu',
      schoolName: 'Império de Nova Iguaçu',
      enredo: 'Ewe Oró, a proteção mística da Jurema',
      promoted: true,
      statusDescription: '4º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Aku Odun Tuntun, a beira-mar',
      promoted: true,
      statusDescription: '5º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 6,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'Na mira da flecha',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'balanco_do_iraja',
      schoolName: 'Balanço do Irajá',
      enredo: 'Irajá! Terra de sonhos e encantos. Lugar que brota mel',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_campo_grande_2015',
      schoolName: 'União de Campo Grande (2015)',
      enredo: 'Unidos pelo samba – Geisa Ketti e Onésio Meirelles – Um amor que transcende de um mangueirense e uma portelense',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'renascer_de_nova_iguacu',
      schoolName: 'Renascer de Nova Iguaçu',
      enredo: 'Amazônia – Do eldorado se faz carnaval',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'uniao_do_vilar_carioca',
      schoolName: 'União do Vilar Carioca',
      enredo: 'Sou Auá desse Brasil, de cara pintada e pele embrasada',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'mocidade_do_porto',
      schoolName: 'Mocidade do Porto',
      enredo: 'África – Ventre do mundo',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'colibri_de_mesquita',
      schoolName: 'Colibri de Mesquita',
      enredo: 'As tias do samba nas asas do Colibri',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'academicos_do_anil',
      schoolName: 'Acadêmicos do Anil',
      enredo: 'Alexandre Louzada, o pequeno príncipe do carnaval',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'imperio_da_rainha',
      schoolName: 'Império da Rainha',
      enredo: 'Nzinga - A divina mulher',
      statusDescription: '14º Lugar'
    },
    {
      rank: 15,
      schoolId: 'flor_do_jardim_primavera',
      schoolName: 'Flor do Jardim Primavera',
      enredo: 'Viagem ao meio mundo – Povos e lugares que ocupam a linha do Equador',
      statusDescription: '15º Lugar'
    },
    {
      rank: 16,
      schoolId: 'guardioes_da_capadocia',
      schoolName: 'Guardiões da Capadócia',
      enredo: 'Em briga de marido e mulher, a Guardiões da Capadócia mete a colher',
      statusDescription: '16º Lugar'
    }
  ],
  2022: [
    {
      rank: 1,
      schoolId: 'fla_manguaca',
      schoolName: 'Fla Manguaça',
      enredo: 'Sou Resistência! Sou da Pele Preta! Sou Voz da Favela que não se Cala! Muito prazer, sou Fla Manguaça!',
      promoted: true,
      statusDescription: 'Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 2,
      schoolId: 'tubarao_mesquita',
      schoolName: 'Tubarão de Mesquita',
      enredo: 'Mesquita Futebol Clube – De Barão à Tubarão',
      promoted: true,
      statusDescription: 'Vice-Campeã • Subiu para a Série Bronze'
    },
    {
      rank: 3,
      schoolId: 'concentra_imperial',
      schoolName: 'Concentra Imperial',
      enredo: 'Pimenta nos Olhos dos Outros é... Concentra',
      promoted: true,
      statusDescription: '3º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 4,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Mitos, Lendas, Devoção, Adoração - Mocidade Unida canta o Sol, a Divina Criação',
      promoted: true,
      statusDescription: '4º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 5,
      schoolId: 'bangay',
      schoolName: 'Bangay',
      enredo: 'Os Segredos e os Mistérios do 7',
      promoted: true,
      statusDescription: '5º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 6,
      schoolId: 'unidos_da_barra_da_tijuca',
      schoolName: 'Unidos da Barra da Tijuca',
      enredo: 'A Arte de Sorrir cada vez que o Mundo diz não!',
      promoted: true,
      statusDescription: '6º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 7,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Respeito é Bom e eu Gosto!',
      promoted: true,
      statusDescription: '7º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Movimento',
      promoted: true,
      statusDescription: '8º Lugar • Subiu para a Série Bronze'
    },
    {
      rank: 9,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'A esperança... De que dias melhores virão',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'imperio_da_zona_norte',
      schoolName: 'Império da Zona Norte',
      enredo: 'Negritude - Heranças do Solo Africano',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Pedro Paulo "nos Braços do Povo"',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'No Cortejo da Folia, sou Coroado na Avenida',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'imperio_nova_iguacu',
      schoolName: 'Império de Nova Iguaçu',
      enredo: 'De Neguinho da Vala a Neguinho da Beija-Flor, nasce o Império, raiz da voz que não cala!',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'imperio_da_rainha',
      schoolName: 'Coroa Imperial (Império da Rainha)',
      enredo: 'Umbanda - Raízes Fortes da Espiritualidade Brasileira',
      statusDescription: '14º Lugar'
    },
    {
      rank: 15,
      schoolId: 'imperio_bras_de_pina',
      schoolName: 'Império de Brás de Pina',
      enredo: 'Entre Fadas e Bruxas, uma Visão Infantil, entre o Sonho e a Realidade',
      statusDescription: '15º Lugar'
    },
    {
      rank: 16,
      schoolId: 'camisa_10',
      schoolName: 'Camisa 10',
      enredo: 'Michael Sullivan, My Life. Uma História de Sucesso em Retratos e Canções',
      statusDescription: '16º Lugar'
    },
    {
      rank: 17,
      schoolId: 'flor_do_jardim_primavera',
      schoolName: 'Flor do Jardim Primavera',
      enredo: 'Prazer',
      statusDescription: '17º Lugar'
    }
  ],
  2021: [],
  2020: [
    {
      rank: 1,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Orumilá - Os Encantos da Terra ao Destino da Vida',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Festa dos Santos Reis',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'novo_imperio',
      schoolName: 'Novo Império',
      enredo: 'Quilombo Força e Resistência',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Reciclando Carnavais',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'guerreiros_tricolores',
      schoolName: 'Guerreiros Tricolores',
      enredo: 'Nós Somos a História',
      promoted: true,
      statusDescription: '5º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 6,
      schoolId: 'imperio_petropolis',
      schoolName: 'Império de Petrópolis',
      enredo: 'Cerveja - De Pão Líquido à Paixão Nacional',
      promoted: true,
      statusDescription: '6º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 7,
      schoolId: 'uniao_cruzmaltina',
      schoolName: 'União Cruzmaltina',
      enredo: 'Camisas Negras – Uma História de Respeito, Igualdade e Justiça',
      promoted: true,
      statusDescription: '7º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 8,
      schoolId: 'academicos_de_jacarepagua',
      schoolName: 'Acadêmicos de Jacarepaguá',
      enredo: 'Rainha Divina, a Deusa Encantada',
      promoted: true,
      statusDescription: '8º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_peixe',
      schoolName: 'Acadêmicos do Peixe',
      enredo: 'Mesmo que todos os Sonhos não possam se Realizar, Você não Perde nada em Acreditar',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'feitico_carioca',
      schoolName: 'Feitiço Carioca',
      enredo: 'E Agora? Quem poderá nos defender?',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'flor_do_jardim_primavera',
      schoolName: 'Flor do Jardim Primavera',
      enredo: 'Iracema',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Amazônia - Jacutingas a Inspiração, da minha Aldeia ecoa o Grito pela Preservação',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'uniao_rio_minas',
      schoolName: 'União Rio Minas',
      enredo: '300 anos do Estado de Minas Gerais',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'unidos_da_barra_da_tijuca',
      schoolName: 'Unidos da Barra da Tijuca',
      enredo: 'Obrigado, meu Deus! Aluísio Machado, a Vida e a Arte de um Baluarte',
      statusDescription: '14º Lugar'
    },
    {
      rank: 15,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'O Caviar do Samba no Quintal do Pagodinho... O Cabral Homenageia Barbeirinho do Jacarezinho',
      statusDescription: '15º Lugar'
    },
    {
      rank: 16,
      schoolId: 'imperio_da_rainha',
      schoolName: 'Coroa Imperial (Império da Rainha)',
      enredo: 'Na Batucada de Bamba, sou Cacique, sou Raiz',
      statusDescription: '16º Lugar'
    }
  ],
  2019: [
    {
      rank: 1,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'Africanidade',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Prata)'
    },
    {
      rank: 2,
      schoolId: 'botafogo_samba_clube',
      schoolName: 'Botafogo Samba Clube',
      enredo: 'Túlio, o Glorioso',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Prata)'
    },
    {
      rank: 3,
      schoolId: 'independentes_olaria',
      schoolName: 'Independentes de Olaria',
      enredo: 'De canto em canto, te conto um conto',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Prata)'
    },
    {
      rank: 4,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Conceição Evaristo - a "escrevivência" abolicionista em versos, poemas e contos',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Alma Cabloca, magia, fascínio e preservação no coração da Amazônia!',
      promoted: true,
      statusDescription: '5º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 6,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Jamandu e Jaci, o sopro da criação',
      promoted: true,
      statusDescription: '6º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 7,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Linear histórico na africanidade meritiense',
      promoted: true,
      statusDescription: '7º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 8,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'A Vicente de Carvalho traz a cura e a fé de uma nação',
      promoted: true,
      statusDescription: '8º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 9,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Ama, o brado das Amazonas',
      promoted: true,
      statusDescription: '9º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 10,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'O Nordeste que ninguém viu! Do gelo emergiu o tesouro do Brasil!',
      promoted: true,
      statusDescription: '10º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 11,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'A mística magia dos contos infantis',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Dona Marta é superstar no país onde a carne mais barata do mercado é a carne negra',
      statusDescription: '12º Lugar'
    }
  ],
  2018: [
    {
      rank: 1,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Rio de Janeiro - Pedaço do meu Brasil, terra de encantos mil!',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'academicos_de_madureira',
      schoolName: 'Acadêmicos de Madureira',
      enredo: 'Berço do Samba, do Jongo a Capoeira… Chegou Madureira!',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Corações Unidos do Jardim Bangu (Acadêmicos do Jardim Bangu)',
      enredo: 'Etnia Terena, a tribo que o Corações Unidos se encantou e hoje vem contar sua trajetória e seus progressos!',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'Caruaru: Capital do forró e do São João mais arretado do Brasil!',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'É preciso preservar!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Beija Flor, a Deusa da Passarela - 70 anos de glória',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Império da Tijuca - Na côrte do samba, és o primeiro',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Awrè Bambá Lázaro: O mensageiro do Oriki de Olodun',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Meu Brasil Guerreiro: salve o povo devoto e festeiro',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Chico Frota... Na frequência desse som',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Hoje tem doce! Tem Cosme! Hoje tem alegria! Tem Damião! É dia de festa e fé no Andaraí!',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Velho Tronco - Baobá, olhar sobre à África!',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Uma sublime visão nas lendas, contos e assombrações do Rio São Francisco - Opará',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2017: [
    {
      rank: 1,
      schoolId: 'imperio_da_uva',
      schoolName: 'Império da Uva',
      enredo: 'Brasil Africano: O Canto dos Silenciados',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Uma Grande Viagem ao Reino Encantado da Imaginação',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Difícil é não Amar! Quadrilha do Sampaio - 60 Anos de História na Cultura Popular',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'O Bobo na Corte do Carnaval',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Conto de Fadas',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Sinfonia Poética Daqueles que não Se Deixaram Escravizar (Confederação dos Tamoios)',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Ao Mestre com Carinho',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'O Dom de Wilson das Neves',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Amazônia, o Coração do Brasil',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Oxóssi, o Caçador',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'GRES Unidos de Manguinhos Apresenta… No Só Para Quem Pode, Boêmios e Periquitos da Mangueira',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Viagem Fantástica na Arca do Poetinha',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'nacao_insulana',
      schoolName: 'Nação Insulana',
      enredo: 'Nas Asas da Águia, o Orgulho de uma Nação',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Da Avenida Central à Rio Branco do Carnaval',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2016: [
    {
      rank: 1,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Se Veste nas Sete Cores do Arco-íris para Oxumarê Passar...',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Maracanã-Guaçu e o Ninho dos Deuses!',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'imperio_da_uva',
      schoolName: 'Império da Uva',
      enredo: 'Nova Iguaçu, porque Te Amo',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'A Saga de um Guerreiro, cujo Peito É Incrustado de Aço!',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Optcha! Povo das Estrelas!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'IdeAlice - O Maravilhoso Mundo dos Sonhos!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Sob o Brilho da Estrela, a Glória do Compositor!',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Bahia: Canto, Encanto e Magias!',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Baixada Canta e Encanta, as Danças que a África nos Ensinou',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Fluxo e Refluxo - A Diáspora Africana pelos Olhos de um Mensageiro entre Dois Mundos',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Bebeto, o Rei do Suingue!',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'imperio_da_zona_oeste',
      schoolName: 'Império da Zona Oeste',
      enredo: 'Esquenta, Junto e Misturado: Xô Preconceito',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Catcherê-Dominã - Lendas e Festas de Mãdubi',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'A Negritude que Implorou Liberdade Hoje dita Moda',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2015: [
    {
      rank: 1,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Aqui onde nada tinha - Quem a esse Porto vinha dava de cara com a Vizinha - Agora no Novo Porto!',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'Do sonho à realidade. O circo Coroado chegou!',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Sou negro, sou raiz, sou raça, sou Matriz!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Cosmos no meu coração!',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Gentileza: profeta, poeta, gênio e louco todo mundo tem um pouco!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: '450 anos do Rio de Janeiro',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Aos olhos do Redentor a delícia de ser Carioca!',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Vem brincar de boi!',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'A Chatuba canta, dança e se encanta na cultura nordestina!',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Os Bandeirantes e as pedras verdes',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'De noite ou de dia, 450 anos de alegria',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Pedimos licença para apresentar 50 anos do Boi da poesia!',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2014: [
    {
      rank: 1,
      schoolId: 'unidos_das_vargens',
      schoolName: 'Unidos das Vargens',
      enredo: 'Mar: Horizonte de Todos, Poema da Vida',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'lins_imperial',
      schoolName: 'Lins Imperial',
      enredo: 'Tenha Fé!',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Unidos da Tijuca... Não é Segredo Eu Amar Você!',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'As Rainhas do Rádio Dão a Voz na Intendente',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Em Mangaratiba Tem Madeira de Lei, Um Compromisso com Todos',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Índios, Brancos e Negros - Miscigenação Raça Brasil!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Irajá de Cabo a Rabo',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'A Mais Doce Maravilha do Rio: Pão de Açúcar',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Sou o Carnaval de Outrora! Sou Folião! Sou Confete e Serpentina! Sou Matriz de São João!',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Chatuba Apresenta: As Marchinhas que Encantaram a Guanabara',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'O Gato de Bonsucesso Pinta na Intendente com as Cores de Caribé!',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'De Mucama à Sinhá. Taí Essa Nega Fulô',
      statusDescription: '12º Lugar'
    }
  ],
  2013: [
    {
      rank: 1,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Dona Marta Mexe o Caldeirão da Pantera',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Filho de Mestre... Mestre Andrezinho É a Eterna Estrela do Samba',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Do Meu Nordeste ao seu Agreste, Hoje Sou Cabra da Peste!',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Rosele Nicolau Brilha no Cosmos: A Eterna Estrela da Zona Oeste!',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Corcovado, Matriz Embarca Neste Trem!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: "De 'Repente' Manguinhos",
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Tem Gente Bamba... Na Casa do Samba',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Cabaret Chatuba',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Lembranças da Cinematografia Infantil. Inhaúma o Filme!',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'O Brasil Está em Festa. A Visão da Pioneira!',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Flor da Mina, Cinco Décadas de Histórias Numa Trajetória Cheia de Glórias...',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'tradicao_barreirense',
      schoolName: 'Tradição Barreirense de Mesquita',
      enredo: 'Sertão Carioca, Sua História, Comércio e Cultura',
      statusDescription: '12º Lugar'
    }
  ],
  2012: [
    {
      rank: 1,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Hoje Tem Alegria? Tem sim Senhor... Um Mundo Circense, Uma História Alegre na Intendente...',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Prata)'
    },
    {
      rank: 2,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Xangô, Rei de Oyó - O Orixá da Justiça',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Abdias Nascimento: Uma Vida de Lutas',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Loucos pela Ilha',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Minha Alma Canta... O Engenho da Rainha Mostra. O Orgulho de Ser Carioca!',
      promoted: true,
      statusDescription: '5º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 6,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'A Força da Nossa União',
      promoted: true,
      statusDescription: '6º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 7,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Cabo Frio - Terra da Costa do Sol. Santuário Cristalino',
      promoted: true,
      statusDescription: '7º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Yuri Gagarin Volta ao Cosmos',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'De Maxambomba à Nova Iguaçu... Um Caminho de Glórias Rumo ao Futuro',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'O Poder do Guaraná',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Manguinhos Canta: Mulheres Mangueirenses, Orgulho da Comunidade, Orgulho da Nação...',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'A Essência da Vida...O Progresso Social Sob a Liberdade e a Igualdade',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Eternamente, Tia Zica da Mangueira',
      statusDescription: '13º Lugar'
    }
  ],
  2011: [
    {
      rank: 1,
      schoolId: 'imperio_da_praca_seca',
      schoolName: 'Império da Praça Seca',
      enredo: 'A benção minha madrinha: Império Serrano',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'África Carioca, o samba, a favela e o cotidiano',
      statusDescription: 'Vice-Campeã'
    },
    {
      rank: 3,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Saideira, uma paixão nacional',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Carnaval, folia, Manguinhos, eterna magia',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Amor, um sentimento universal',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Nas garras do Leão? Os sentidos da emoção',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'No Reino das Águas de Monteiro Lobato brota o ouro negro do pré-sal, Cosmos desvenda a história do petróleo nacional',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Sonhos',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Desejos',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Viajando na cidade de Nilópolis, delirando com a Beija-Flor. Um tributo à família David',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'América, paraíso abençoado por Deus e cobiçada por todos',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Nem só de prata, nem só de ouro. Inhaúma revela seu tesouro',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Botafogo na folia, Santa Marta mais um ano de alegria!',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2010: [
    {
      rank: 1,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: '50 anos de história, assim conta minha senhora, Em Cima da Hora',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'As grandes conquistas da humanidade',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'favo_de_acari',
      schoolName: 'Favo de Acari',
      enredo: 'Em verde, rosa e ouro dou um grito: sou negro, sou raça e sou raiz!',
      promoted: true,
      statusDescription: '3º Lugar (Empatada • Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Da ousadia dos migrantes à construção de um sonho. Feira de São Cristóvão, o Nordeste carioca!',
      promoted: true,
      statusDescription: '3º Lugar (Empatada • Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Bendita Baderna',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Axé das águas',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Chiquinho da Mangueira – Da Vila Olímpica ao Maracanã, uma trajetória de esporte e cidadania',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Com orgulho e muito amor, sou da Silva e sou Delírio sim senhor',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Ciganos e magia, a Imperial te contagia',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'O esplendor do Egito na formação do povo negro',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Mitos, mistérios e magias do oculto e do sagrado',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Dos cantos que encantam ao voo para um lugar mágico',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Samba, suor e cerveja',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Em seus 80 anos, a União de Vaz Lobo se faz raiz, nesta terra que eu consumo para a terra que há de me consumir',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 15,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Eu quero é botar meu bloco na rua...',
      relegated: true,
      statusDescription: '15º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2009: [
    {
      rank: 1,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'Doces lembranças',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Ontem, hoje e amanhã... Brincando de médico e boneca de trança levam as crianças do futuro a esperança do nosso planeta',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Dos Cucumbis à pequena África ao esplendor do Ziriguidum',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Não há limite para o sonho. Quem ousa vence',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Sob as barbas de Noé, colori de azul e branco a Arca de Vinícius',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Chico Total! Sou Anil e faço carnaval',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Encantos e bruxarias na corte do Rei-Sol',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Usina de samba – praia e carnaval',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Gritos de liberdade',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Do templo da sabedoria ao fórum mundial da educação. A UNIG é a boa semente que germinou neste chão',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'E agora garçom, pode trazer a saideira...',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Amazonas, suas lendas, crenças e festejos',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'Da pré-história ao Carnaval, o Leão conta a sua história',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Imperador sal, tempera e salva nossas vidas',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 15,
      schoolId: 'unidos_do_sacramento',
      schoolName: 'Unidos do Sacramento',
      enredo: 'Se todos fossem iguais a você. Maysa... eternamente, Maysa!',
      relegated: true,
      statusDescription: '15º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2008: [
    {
      rank: 1,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'A corte do samba e a corte real apresentam o Brasil Colonia',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'A brasilidade rítmica de Ivo Meirelles a encantar o samba de Manguinhos',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'O sertão carioca está em festa, parabéns Cosmos, 60 anos de samba!',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'O Astro Rei, o Sol que ilumina o meu Carnaval',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A corte de Uiara, deusa das águas, vem avisar que o ouro azul pode acabar',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'engenho_da_rainha',
      schoolName: 'Acadêmicos do Engenho da Rainha',
      enredo: 'De braços abertos, o Engenho embala a África em berço esplendido',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Domingo de sol na Quinta da Boa Vista',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Delírios e devaneios de sua alteza real D. Maria vai com as outras',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Os suburbanistas',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Pique Novo nos braços do povo',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'As sete vertentes do bem e do mal',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Entre armas e flores, Vandré, o anjo da canção',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Ó abre-alas que o Vaz Lobo vai passar!',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Terra Santa, registros da minha gente',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2007: [
    {
      rank: 1,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Isto aqui, ô ô... É um pouquinho do Brasil, iá iá...',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'África - berço de civilizações',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'A noite dos tambores silenciosos, a explosão de uma raça',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Levando a vida no Arame',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Campanhia Docas, o Cais do Porto através dos tempos',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'A nação azul e branca de Parintins',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Diz no pé, toda a criação da humanidade',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Pré-história de uma festa americana',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Tradições nordestinas - Tem samba na feira',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Uraiti brinda a folia! É carnaval dos carnavais',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Sou Cosmos 100% negro, da Abolição aos dias atuais',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Da floresta amazônica a região banhada por igarapés',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'www.canariosdaslaranjeiras.com.br',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'unidos_do_sacramento',
      schoolName: 'Unidos do Sacramento',
      enredo: 'Sacramento exalta o lendário Mano Décio da Viola',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2006: [
    {
      rank: 1,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Festa dos deuses afro-brasileiros',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Com trabalho e cultura os afros-descendentes constroem o Brasil',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'O esplendor das maravilhas, Brasil de tudo dá',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Tia Alice e o seu país das maravilhas',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Me engana que eu gosto no circo da vida!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Cosmos faz a festa na Intendente',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Da Corte Real ao Pan. o Rio é Rei',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Santa Marta nas asas da imaginação',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Sou do Morro do Alemão, sou Paraíso de coração',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Portela, partícula do samba a brilhar com a Uraiti na Avenida',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Reflexos do Eldorado',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Madureira bom de samba, bom de bola, história e estória',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'unidos_do_sacramento',
      schoolName: 'Unidos do Sacramento',
      enredo: 'O prazer do cheiro',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'academicos_da_barra_da_tijuca',
      schoolName: 'Acadêmicos da Barra da Tijuca',
      enredo: 'Paz, um grito de liberdade e igualdade para todos',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2005: [
    {
      rank: 1,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Abram Alas que Eu Quero Passar. Sou Carnaval Carioca, Sou Unidos de Padre Miguel',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Uma Estrela Imortal - Clara Nunes',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Respeitável Público, o Circo Chegou',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'em_cima_da_hora',
      schoolName: 'Em Cima da Hora',
      enredo: 'Mãe Baiana, Signo da Africanidade Carioca',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Na História do Relógio, Tudo tem Hora Certa',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Com a Fina Flor da Malandragem, Cosmos Pede Passagem',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Todo Dia Era Dia de Índio',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Mata para que Te Quero...',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'A Vila Exalta Volta Redonda. Um Sonho Feito de Aço e Ousadia',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Realidade ou Ilusão? O Paraíso Conta a Abolição',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Viajando na Própria História, Manguinhos Revive... E Tá Danado de Bom',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'O Místico, o Sagrado e o Profano... Boêmios Exalta o Folclore Brasileiro',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 13,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Delírio, Previsões e Profecias, com Nostradamus na Folia',
      relegated: true,
      statusDescription: '13º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 14,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Brasil Feito a Mão',
      relegated: true,
      statusDescription: '14º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2004: [
    {
      rank: 1,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'O carnaval ganhou mais vida com a influência africana através do Salgueiro',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Tributo à Neguinho da Beija-Flor - 25 anos de fé e raiz',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'O Gato Conta e Encanta com a Estrela, Renato Lage',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'folioes_de_botafogo',
      schoolName: 'Foliões de Botafogo',
      enredo: 'Um conto Tapajó-Madeira, Foliões enfeitando a fauna brasileira',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A Sabedoria é a Justiça para ser feliz - Xangô',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Cosmos viaja nos sonhos de Ney Roriz sem medo de ser feliz',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Da cana-caiana à purinha...',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'De Zé Pereira ao Rei Momo atual, a Manguinhos reconta a história do carnaval',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'O cruzeiro que traz o real desembarca no carnaval',
      relegated: true,
      statusDescription: '9º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 10,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Arlênio Lívio, a Bandeira do Samba',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Sonhando, Brincando, sou Criança, sou o Samba',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Reciclar com criatividade, é construir com glória',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2003: [
    {
      rank: 1,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Bio-diversidade com Justiça Ambiental: O Ouro Verde Voltará a Brilhar',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Tem Jangada no Mar, Hoje Tem Arrastão',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Cabral e Salgueiro, Um Centenário de Samba e Alegria!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Do Iapoque ao Chuí, Yes Sou Mais Brasil!',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Ari Barroso, Mister Samba',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Carrum Novalis, Carnevale, Carnaval. Das Ruas aos Salões... Recordar É Viver!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'O Brasil e os Seres Fantásticos',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'No Sonho do Carnaval, o Mangue Virou Paraíso e Manguinhos Afirma: O Futuro É Aqui',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Alô, Alô, Carmen Miranda',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Tem Banana na Banda, Tem Gato na Tuba, Estou na Área, Se Me Derrubar É Pênalti',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'A Cor do Pecado',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Um Passeio pela Estação de Ramos, Encantada com a Nobre Imperatriz, Delirando com o Samba Leopoldinense, Um Mergulho no Piscinão',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2002: [
    {
      rank: 1,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Índio, o Nativo Brasileiro',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Nada Se Perde, Tudo Se Recicla',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'A Metamorfose da Vida',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Nas Asas da Ilusão, Deixei Viajar Meu Coração',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'O Gato em Alto Astral Mostra a Beleza Zodiacal',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Palácio Tiradentes, 75 Anos de História do Parlamento Brasileiro',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'De Azul e Branco o Dendê Canta a Bossa Nova, Chega de Saudades...',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Bola Preta - 84 Anos de Resistência e Glória. Quem não Chora, não Mama, a Infantes Vem Contar a Sua História',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Ab. Initio, Ab. Eterno, Fiat Lux... E Deus Criou o Homem',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'De Confete e Serpentina Vou Brincar o Carnaval',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Brincadeiras, Sonhos e Travessuras',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Brasil de Ouro, Cinco Séculos de Tesouro',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2001: [
    {
      rank: 1,
      schoolId: 'academicos_da_barra_da_tijuca',
      schoolName: 'Acadêmicos da Barra da Tijuca',
      enredo: 'A Barra da Tijuca faz sua viagem encantada com seu golfinho coroado',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Das trevas à luz - Oh! Mãe África Okê Arô',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Miscigenação, a Cara do Povo',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Palmares, a festa da liberdade',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Zeca Pagodinho e seu jeito moleque',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Guaraná - A Bateria Natural de Energia no Carnaval',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'A paz é possível',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'No Carnaval, o Rio de Janeiro dá o Tom da Folia',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Na Virada do Milênio, Manguinhos é a Festa do Folclore Brasileiro',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'África, Glória e Êxtase',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'Palmares, um Canto de Liberdade',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'O mundo mágico do circo',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  2000: [
    {
      rank: 1,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Negro, quem és',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Na Virada do Milênio, a Esperança de um Povo',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Chegou o ano 2000, Manoel Reis, personalidade iguaçuana fez história no Brasil',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Luxo e Nobreza, Sensualidade e Beleza, as Magias da Seda',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Adelino Moreira, um boêmio nos 500 anos do Brasil',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Riquezas Mil do Amado Brasil',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'A estrela Elke brilha na folia de Momo',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Oruam nas estações do mundo',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Dos Filhos deste Solo sou Mãe Gentil, Muito Prazer Pátria Brasil',
      relegated: true,
      statusDescription: '9º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 10,
      schoolId: 'unidos_do_valeria',
      schoolName: 'Unidos do Valéria',
      enredo: 'Valéria canta e samba o sucesso de Bonsucesso',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'De Pascoal a Cabral. Terra à vista! Brasil',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Parabéns prá Você',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  1999: [
    {
      rank: 1,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'A Saudade Mata a Gente, Morena',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Segura o Andor Boêmios que Vai Passar na Avenida Um Samba Popular',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'Gosto que Me Enrosco, Cem Anos de Heitor dos Prazeres',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Paixão Carioca',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_valeria',
      schoolName: 'Unidos do Valéria',
      enredo: 'Paraíso Verde é Um Sonho, a Realidade Depende de Nós',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Santa Tereza Voando nas Asas da Beija-Flor',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Abram Alas para a Paz',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'O Mundo Mágico das Cores',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Danças das Três Raças',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Ao Despertar do Relógio, que Sufoco... Vai Começar Tudo de Novo',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Ontem, Hoje e Sempre - o Circo',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Brincar de Ser Criança',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  1998: [
    {
      rank: 1,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'Emplumados da folia, chegou o nosso dia',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Noca, do Paraíso à Portela',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'unidos_anil',
      schoolName: 'Unidos do Anil',
      enredo: 'Esta Terra é Minha, Ninguém Tasca, eu Vi Primeiro',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Fogo, água, terra e ar, fontes da vida',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'À Noite, Todos os Gatos são Pardos',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Vila Santa Tereza nas terras do Maranhão',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Pelo seu vôo quero me guiar para a Amazônia',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Na Boca, no Corpo ou no Prato',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'Sol e Chuva, Casamento de Viúva',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'O Despertar do Candomblé',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'A lenda da lua',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Das Matas aos Anais da História ... Salve Araribóia',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  1997: [
    {
      rank: 1,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'Olha o Passarinho',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Capoeira, Um Balé à Brasileira',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'História de Uma Terra Preciosa',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'O Oráculo Sagrado de Atlântida',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'Alegria, Alegria, o Carnaval É Isso Aí!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Alô Brasil, Se Todos Se Dessem as Mãos, Seríamos Um dos Senhores do Amanhã',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'A Musa Negra do Carnaval',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Frutos do Mar',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Brava Gente Brasileira',
      relegated: true,
      statusDescription: '9º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 10,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A Criação do Mundo Segundo os Carajás',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'nacao_rubro_negra',
      schoolName: 'Nação Rubro-Negra',
      enredo: 'Sou Nação 2004, Um Rio de Integração',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Neide Coimbra, a Dama de Ferro do Carnaval',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  1996: [
    {
      rank: 1,
      schoolId: 'unidos_do_campinho',
      schoolName: 'Unidos do Campinho',
      enredo: 'Brasil, Despertar da Cultura Popular',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'inocentes',
      schoolName: 'Inocentes de Belford Roxo',
      enredo: 'Que Lourinha Gostosa',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'uniao_de_jacarepagua',
      schoolName: 'União de Jacarepaguá',
      enredo: 'Folias Brejeiras',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Lecy, Grito de Uma Raça',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Maria Augusta, É Mestra, É Sorte, É Carnaval',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'mocidade_de_vasconcelos',
      schoolName: 'Mocidade de Vasconcelos',
      enredo: 'Do Caminho do Egito à Rua Mais Carioca',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'Hoje Tem Marmelada! Hoje Tem Alegria! Hoje Tem Carequinha!',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Um Sonho de Liberdade',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'De Face em Face, a Unidos do Uraiti Mostra a Sua Arte',
      relegated: true,
      statusDescription: '9º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 10,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Os Discípulos de Zumbi',
      relegated: true,
      statusDescription: '10º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 11,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Araribóia, o Cobra da Tempestade',
      relegated: true,
      statusDescription: '11º Lugar (Rebaixada ao Grupo E)'
    },
    {
      rank: 12,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Século XVII, o Brasil Se Veste de Dourado',
      relegated: true,
      statusDescription: '12º Lugar (Rebaixada ao Grupo E)'
    }
  ],
  1995: [
    {
      rank: 1,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Banzo, Saudades da Terra',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Tahira-Can, o Homem Estrela',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'As Sete Cores do Arco-íris',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Sonhos dourados',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Fantasias, Confetes e Serpentinas',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Balança Rio',
      statusDescription: '6º Lugar'
    }
  ],
  1994: [
    {
      rank: 1,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Na Dança das Cores Preto não É Cor mas Negro É Raça',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'porto_da_pedra',
      schoolName: 'Unidos do Porto da Pedra',
      enredo: 'O Novo Sol do Amanhã',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Ouro via LIESGA)'
    },
    {
      rank: 3,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'Vamos Sambar que a Festa é Sua',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Prata via LIESGA)'
    },
    {
      rank: 4,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Taí o Que Te Embriaga',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'inocentes',
      schoolName: 'Inocentes de Belford Roxo',
      enredo: 'Alô, Alô, Carnaval, Taí Carmen Miranda',
      promoted: true,
      statusDescription: '5º Lugar (Promovida à Série Prata via LIESGA)'
    },
    {
      rank: 6,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Clara Guerreira',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Parabéns pra Quem? Vamos Comemorar o Quê?',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Rocha Miranda e Suas Pedras Preciosas',
      promoted: true,
      statusDescription: '8º Lugar (Promovida à Série Prata via LIESGA)'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Festival de Cores',
      statusDescription: '9º Lugar'
    }
  ],
  1993: [
    {
      rank: 1,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'Alô, Alô Seu Garcia, de Conversa em Conversa, Desce Outra, Garçom',
      promoted: true,
      statusDescription: 'Campeã (Título Dividido • Promovida à Série Bronze)'
    },
    {
      rank: 1,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'Os Africanos no Brasil',
      promoted: true,
      statusDescription: 'Campeã (Título Dividido • Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Tem Cupido no Samba',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Bons Ventos nos Trazem',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'balanco_de_lucas',
      schoolName: 'Balanço de Lucas',
      enredo: 'Bebeto, a Emoção do Gol',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Sou Mais Carioca',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'renascer_jacarepagua',
      schoolName: 'Renascer de Jacarepaguá',
      enredo: 'Vamos Falar de Maria',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Tirei da Mente o que não Tinha no Bolso',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_rocha_miranda',
      schoolName: 'União de Rocha Miranda',
      enredo: 'Zumbi, Rei dos Palmares',
      statusDescription: '8º Lugar'
    }
  ],
  1992: [
    {
      rank: 1,
      schoolId: 'vigario_geral',
      schoolName: 'Acadêmicos de Vigário Geral',
      enredo: 'Cem Anos nas Ondas de Copacabana',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'mocidade_de_vasconcelos',
      schoolName: 'Mocidade de Vasconcelos',
      enredo: 'Quem É Ele? Ele É Luiz de Ogum',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'O Nascimento dos Orixás',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Capoeira, Berimbau, Afoxé no Carnaval',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Rio, Glória e Tradição',
      promoted: true,
      statusDescription: '5º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 6,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Brasil Folclórico',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'A Lenda do Dragão Dourado',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_campo_grande',
      schoolName: 'União de Campo Grande',
      enredo: 'Sonhar com Brizolão É Sonhar com Educação',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Aonde o Samba Fala Mais Alto com Portas Abertas - Rubens Gerardi',
      statusDescription: '9º Lugar'
    }
  ],
  1991: [
    {
      rank: 1,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Três Raças e a Eterna Coroação de Momo',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Diz no Pé, Brasil',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Amazonas, a Maravilha do Mundo',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'A Lenda da Vitória Régia',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Vamos Dizer não à Destruição',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Samba, Suor e Cerveja, Tradições do Carnaval',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'uniao_de_campo_grande',
      schoolName: 'União de Campo Grande',
      enredo: 'Tributo às Nossas Raízes no Cinquentenário',
      statusDescription: '7º Lugar'
    }
  ],
  1990: [
    {
      rank: 1,
      schoolId: 'vizinha_faladeira',
      schoolName: 'Vizinha Faladeira',
      enredo: 'Clara Nunes, o Canto de Um Povo',
      promoted: true,
      statusDescription: 'Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Rua da Carioca',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Dê Asas à Imaginação',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Máscaras',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Obrigado Madrinha, Valeu Padrinho',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'uniao_de_campo_grande',
      schoolName: 'União de Campo Grande',
      enredo: 'Flor, Uma Festa de Amor',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Alegria, Alegria, Carnaval dos Carnavais',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Do Lendário Arco-Íris ao Oxumarê',
      statusDescription: '8º Lugar'
    }
  ],
  1989: [
    {
      rank: 1,
      schoolId: 'rocinha',
      schoolName: 'Acadêmicos da Rocinha',
      enredo: 'O Divino Esplendor dos Orixás',
      promoted: true,
      statusDescription: 'Campeã Inaugural (Promovida à Série Bronze)'
    },
    {
      rank: 2,
      schoolId: 'unidos_do_campinho',
      schoolName: 'Unidos do Campinho',
      enredo: 'Carioca da Gema',
      promoted: true,
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze)'
    },
    {
      rank: 3,
      schoolId: 'dificil_e_o_nome',
      schoolName: 'Difícil é o Nome',
      enredo: 'Seu Sorriso é a Nossa Alegria - Sílvio Santos',
      promoted: true,
      statusDescription: '3º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 4,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Roberto Dinamite, a Explosão do Gol',
      promoted: true,
      statusDescription: '4º Lugar (Promovida à Série Bronze)'
    },
    {
      rank: 5,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Mestre Vitalino',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Esplendor de Sedução',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Feitiço ou Bruxaria',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_da_vila_kennedy',
      schoolName: 'Unidos da Vila Kennedy',
      enredo: 'Vila que Te Quero Vila',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'uniao_de_campo_grande',
      schoolName: 'União de Campo Grande',
      enredo: 'Coisas e Mitos da Bahia',
      statusDescription: '9º Lugar'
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
  2024: 'Grupo de Avaliação 2024 (Superliga Carnavalesca / Quinta Divisão): 14 escolas desfilaram na Intendente Magalhães. Unidos da Vila Kennedy (campeã) e Acadêmicos do Recreio (vice-campeã) conquistaram o acesso à Série Bronze de 2025.',
  2023: 'Grupo de Avaliação 2023 (Superliga Carnavalesca / Quinta Divisão): 16 escolas desfilaram na Intendente Magalhães. Alegria do Vilar (campeã), Império de Brás de Pina (vice), Turma da Paz de Madureira (3ª), Império de Nova Iguaçu (4ª) e Unidos de Cosmos (5ª) conquistaram o acesso à Série Bronze de 2024.',
  2022: 'Grupo de Avaliação 2022 (Superliga Carnavalesca / Quinta Divisão): 17 escolas desfilaram na Intendente Magalhães. Fla Manguaça (campeã), Tubarão de Mesquita (vice), Concentra Imperial (3ª), Mocidade Unida da Cidade de Deus (4ª), Bangay (5ª), Unidos da Barra da Tijuca (6ª), Gato de Bonsucesso (7ª) e Unidos do Cabral (8ª) conquistaram o acesso à Série Bronze de 2023.',
  2021: 'Carnaval de 2021: Não houve desfiles do Grupo de Avaliação devido à pandemia de COVID-19.',
  2020: 'Grupo de Avaliação 2020 (LIESB / Quinta Divisão): 16 escolas desfilaram na Intendente Magalhães. Arrastão de Cascadura (campeã), Mocidade Unida do Santa Marta (vice), Novo Império (3ª), Acadêmicos do Dendê (4ª), Guerreiros Tricolores (5ª), Império de Petrópolis (6ª), União Cruzmaltina (7ª) e Acadêmicos de Jacarepaguá (8ª) conquistaram o acesso à Série Bronze.',
  2019: 'Grupo de Avaliação 2019 (Quinta Divisão): Devido à reorganização dos grupos de acesso para o carnaval de 2020, as três primeiras colocadas — União de Jacarepaguá (campeã), Botafogo Samba Clube (vice) e Independentes de Olaria (3ª) — foram promovidas à terceira divisão (Série Prata), enquanto as sete escolas seguintes (4ª à 10ª) foram promovidas à quarta divisão (Série Bronze). Chatuba de Mesquita (11ª) e Mocidade Unida do Santa Marta (12ª) permaneceram na quinta divisão.',
  2018: 'Grupo de Avaliação 2018 (Quinta Divisão): 13 escolas desfilaram na Intendente Magalhães. Unidos da Villa Rica (campeã), Acadêmicos de Madureira (vice) e Corações Unidos do Jardim Bangu (3ª) conquistaram o acesso à quarta divisão. Foi o último ano em que houve rebaixamento para o Grupo E (extinto em 2019), com Arrastão de Cascadura, Flor da Mina do Andaraí, Mocidade Independente de Inhaúma e Alegria do Vilar rebaixadas.',
  2017: 'Grupo de Avaliação 2017 (Quinta Divisão / Série D): 14 escolas desfilaram na Intendente Magalhães. Império da Uva (campeã), Rosa de Ouro (vice) e Difícil é o Nome (3ª) conquistaram o acesso à quarta divisão. Unidos de Manguinhos, Acadêmicos do Dendê, Nação Insulana e Mocidade Unida da Cidade de Deus foram rebaixadas ao Grupo E.',
  2016: 'Grupo de Avaliação 2016 (Quinta Divisão / Série D): 14 escolas desfilaram na Intendente Magalhães. Flor da Mina do Andaraí (campeã) e Acadêmicos de Vigário Geral (vice) conquistaram o acesso à quarta divisão. Império da Zona Oeste, Gato de Bonsucesso e Mocidade de Vicente de Carvalho foram rebaixadas ao Grupo E.',
  2015: 'Grupo de Avaliação 2015 (Quinta Divisão / Série D): 12 escolas desfilaram na Intendente Magalhães. Vizinha Faladeira (campeã) e Coroado de Jacarepaguá (vice) conquistaram o acesso à quarta divisão. Unidos do Anil e Boi da Ilha do Governador foram rebaixadas ao Grupo E.',
  2014: 'Grupo de Avaliação 2014 (Quinta Divisão / Série D): 12 escolas desfilaram na Intendente Magalhães. Unidos das Vargens (campeã), Lins Imperial (vice), Unidos de Manguinhos (3ª) e Arrastão de Cascadura (4ª) conquistaram o acesso à quarta divisão. Não houve rebaixamento.',
  2013: 'Grupo de Avaliação 2013 (Quinta Divisão / Série D): 12 escolas desfilaram na Intendente Magalhães. Mocidade Unida do Santa Marta (campeã), Leão de Nova Iguaçu (vice) e Arame de Ricardo (3ª) conquistaram o acesso à quarta divisão.',
  2012: 'Grupo de Avaliação 2012 (Quinta Divisão / Grupo D): Devido à reorganização dos grupos de acesso, a campeã Unidos de Lucas foi promovida à terceira divisão (Série Prata), de onde estava afastada desde 2008. As escolas classificadas entre o 2º e o 7º lugar — Mocidade Unida da Cidade de Deus, Acadêmicos de Vigário Geral, Acadêmicos do Dendê, Acadêmicos do Engenho da Rainha, Corações Unidos do Amarelinho e Gato de Bonsucesso — foram promovidas à quarta divisão.',
  2011: 'Grupo de Avaliação 2011 (Quinta Divisão / Grupo D): 13 escolas desfilaram na Intendente Magalhães. A campeã Império da Praça Seca conquistou o acesso à quarta divisão. Delírio da Zona Oeste, Imperial de Nova Iguaçu, Mocidade Independente de Inhaúma e Mocidade Unida do Santa Marta foram rebaixadas ao Grupo E.',
  2010: 'Grupo de Avaliação 2010 (Quinta Divisão / Grupo RJ-3): 15 escolas desfilaram na Intendente Magalhães. Em Cima da Hora (campeã), Unidos da Villa Rica (vice), Favo de Acari e Rosa de Ouro (empatadas em 3º lugar) conquistaram o acesso à quarta divisão. Unidos de Lucas, União de Vaz Lobo e Unidos do Cabral foram rebaixadas ao Grupo E.',
  2009: 'Grupo de Avaliação 2009 (Quinta Divisão / Grupo RJ-3): 15 escolas desfilaram na Intendente Magalhães. Acadêmicos do Engenho da Rainha (campeã), Unidos da Vila Santa Tereza (vice) e Unidos da Vila Kennedy (3ª) conquistaram o acesso à quarta divisão. Leão de Nova Iguaçu, Arame de Ricardo e Unidos do Sacramento foram rebaixadas ao Grupo E.',
  2008: 'Grupo de Avaliação 2008 (Quinta Divisão / Grupo D): 14 escolas desfilaram na Intendente Magalhães. Acadêmicos do Sossego (campeã), Unidos de Manguinhos (vice) e Unidos de Cosmos (3ª) conquistaram o acesso à quarta divisão. Unidos da Villa Rica, União de Vaz Lobo e Unidos do Uraiti foram rebaixadas ao Grupo E.',
  2007: 'Grupo de Avaliação 2007 (Quinta Divisão / Grupo D): 14 escolas desfilaram na Intendente Magalhães. Corações Unidos do Amarelinho (campeã) e Unidos do Anil (vice) conquistaram o acesso à quarta divisão. Paraíso da Alvorada, Canários das Laranjeiras e Unidos do Sacramento foram rebaixadas ao Grupo E.',
  2006: 'Grupo de Avaliação 2006 (Quinta Divisão / Grupo D): 14 escolas desfilaram na Intendente Magalhães. Em Cima da Hora (campeã) e Acadêmicos do Dendê (vice) conquistaram o acesso à quarta divisão. Acadêmicos da Barra da Tijuca foi rebaixada ao Grupo E.',
  2005: 'Grupo de Avaliação 2005 (Quinta Divisão / Grupo D): 14 escolas desfilaram na Intendente Magalhães. Unidos de Padre Miguel (campeã), Sereno de Campo Grande (vice) e Acadêmicos de Vigário Geral (3ª) conquistaram o acesso à quarta divisão. Boêmios de Inhaúma, Delírio da Zona Oeste e Mocidade Unida da Cidade de Deus foram rebaixadas ao Grupo E.',
  2004: 'Grupo de Avaliação 2004 (Quinta Divisão / Grupo D): 12 escolas desfilaram na Intendente Magalhães. Flor da Mina do Andaraí (campeã), Unidos do Cabral (vice), Gato de Bonsucesso (3ª) e Foliões de Botafogo (4ª) conquistaram o acesso à quarta divisão. Acadêmicos do Dendê, Acadêmicos de Vigário Geral, Mocidade Independente de Inhaúma e Imperial de Nova Iguaçu foram rebaixadas ao Grupo E.',
  2003: 'Grupo de Avaliação 2003 (Quinta Divisão / Grupo D): 12 escolas desfilaram na Intendente Magalhães. Independente da Praça da Bandeira (campeã) e Arrastão de Cascadura (vice-campeã) conquistaram o acesso à quarta divisão. Unidos da Vila Santa Tereza e Delírio da Zona Oeste foram rebaixadas ao Grupo E.',
  2002: 'Grupo de Avaliação 2002 (Quinta Divisão / Grupo D): 12 escolas desfilaram na Intendente Magalhães. Mocidade de Vicente de Carvalho (campeã) e Acadêmicos da Abolição (vice-campeã) conquistaram o acesso à quarta divisão. Mocidade Unida da Cidade de Deus e Unidos de Padre Miguel foram rebaixadas ao Grupo E.',
  2001: 'Grupo de Avaliação 2001 (Quinta Divisão / Grupo D): 12 escolas desfilaram na Intendente Magalhães. Acadêmicos da Barra da Tijuca (campeã) e Boêmios de Inhaúma (vice-campeã) conquistaram o acesso à quarta divisão. Arrastão de São João e Sereno de Campo Grande foram rebaixadas ao Grupo E.',
  2000: 'Grupo de Avaliação 2000 (Quinta Divisão / Grupo D): 12 escolas desfilaram na Intendente Magalhães. Alegria da Zona Sul (campeã), União do Parque Curicica (vice), Imperial de Nova Iguaçu (3ª) e Unidos do Anil (4ª) conquistaram o acesso à quarta divisão. Acadêmicos do Dendê, Unidos do Valéria, União de Guaratiba e Arame de Ricardo foram rebaixadas ao Grupo E.',
  1999: 'Grupo de Avaliação 1999 (Quinta Divisão / Grupo D): 12 escolas desfilaram. Renascer de Jacarepaguá (campeã), Boêmios de Inhaúma (vice), Arrastão de São João (3ª) e Unidos de Padre Miguel (4ª) conquistaram o acesso à quarta divisão. Acadêmicos da Abolição, União de Vaz Lobo e Mocidade de Vicente de Carvalho foram rebaixadas ao Grupo E.',
  1998: 'Grupo de Avaliação 1998 (Quinta Divisão / Grupo D): 12 escolas desfilaram. União de Jacarepaguá (campeã), Mocidade Independente de Inhaúma (vice) e Unidos do Anil (3ª) conquistaram o acesso à quarta divisão. Império do Marangá e Unidos do Uraiti foram rebaixadas ao Grupo E.',
  1997: 'Grupo de Avaliação 1997 (Quinta Divisão / Grupo D): 12 escolas desfilaram. Acadêmicos do Sossego (campeã) e Alegria da Zona Sul (vice-campeã) conquistaram o acesso à quarta divisão. Tupy de Brás de Pina, Boêmios de Inhaúma, Nação Rubro-Negra e União de Vaz Lobo foram rebaixadas ao Grupo E.',
  1996: 'Grupo de Avaliação 1996 (Quinta Divisão / Grupo D): 12 escolas desfilaram. Unidos do Campinho (campeã) e Inocentes de Belford Roxo (vice-campeã) conquistaram o acesso à quarta divisão. Unidos do Uraiti, Unidos de Manguinhos, Acadêmicos do Cachambi e União de Rocha Miranda foram rebaixadas ao Grupo E.',
  1995: 'Grupo de Avaliação 1995 (Quinta Divisão / Grupo de Acesso B): 6 escolas desfilaram. União de Vaz Lobo (campeã) e Unidos de Padre Miguel (vice-campeã) conquistaram o acesso à quarta divisão. Não houve rebaixamento.',
  1994: 'Grupo de Avaliação 1994 (Quinta Divisão / Grupo de Avaliação): 9 escolas desfilaram. Alegria da Zona Sul foi a campeã. Com a criação da nova liga (LIESGA), diversas alterações ocorreram nos grupos de acesso: as escolas filiadas à LIESGA foram promovidas à segunda e à terceira divisão — a vice-campeã Unidos do Porto da Pedra foi convidada para participar da segunda divisão (Série Ouro) de 1995, enquanto Renascer de Jacarepaguá (3ª), Inocentes de Belford Roxo (5ª) e União de Rocha Miranda (8ª) foram convidadas para integrar a terceira divisão (Série Prata).',
  1993: 'Grupo de Avaliação 1993 (Quinta Divisão / Grupo de Avaliação): 9 escolas desfilaram. Flor da Mina do Andaraí e Mocidade Unida do Santa Marta empataram em 1º lugar, dividindo o título de campeãs, e conquistaram o acesso à quarta divisão junto com Acadêmicos do Dendê (vice-campeã) e Acadêmicos da Abolição (3ª colocada).',
  1992: 'Grupo de Avaliação 1992 (Quinta Divisão / Grupo de Avaliação): 9 escolas desfilaram. Acadêmicos de Vigário Geral (campeã), Mocidade de Vasconcelos (vice-campeã), Boêmios de Inhaúma (3ª), Mocidade de Vicente de Carvalho (4ª) e Imperial de Nova Iguaçu (5ª) conquistaram o acesso à quarta divisão.',
  1991: 'Grupo de Avaliação 1991 (Quinta Divisão / Grupo de Avaliação): 7 escolas desfilaram. Unidos da Villa Rica (campeã) e Boi da Ilha do Governador (vice-campeã) conquistaram o acesso à quarta divisão.',
  1990: 'Grupo de Avaliação 1990 (Quinta Divisão / Grupo de Avaliação): 8 escolas desfilaram. Vizinha Faladeira (campeã) e Unidos da Vila Kennedy (vice-campeã) conquistaram o acesso à quarta divisão.',
  1989: 'Carnaval de 1989: Primeira realização da história da Quinta Divisão (atual Grupo de Avaliação). 9 escolas desfilaram. Acadêmicos da Rocinha foi a campeã inaugural, conquistando o acesso à quarta divisão junto com Unidos do Campinho (vice), Difícil é o Nome (3ª) e Boêmios de Inhaúma (4ª).',
  1988: 'Carnaval de 1988: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1987: 'Carnaval de 1987: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1986: 'Carnaval de 1986: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1985: 'Carnaval de 1985: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1984: 'Carnaval de 1984: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1983: 'Carnaval de 1983: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1982: 'Carnaval de 1982: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1981: 'Carnaval de 1981: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1980: 'Carnaval de 1980: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1979: 'Carnaval de 1979: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1978: 'Carnaval de 1978: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1977: 'Carnaval de 1977: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1976: 'Carnaval de 1976: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1975: 'Carnaval de 1975: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1974: 'Carnaval de 1974: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1973: 'Carnaval de 1973: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1972: 'Carnaval de 1972: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1971: 'Carnaval de 1971: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1970: 'Carnaval de 1970: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1969: 'Carnaval de 1969: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1968: 'Carnaval de 1968: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1967: 'Carnaval de 1967: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1966: 'Carnaval de 1966: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1965: 'Carnaval de 1965: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1964: 'Carnaval de 1964: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1963: 'Carnaval de 1963: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1962: 'Carnaval de 1962: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1961: 'Carnaval de 1961: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1960: 'Carnaval de 1960: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1959: 'Carnaval de 1959: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1958: 'Carnaval de 1958: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1957: 'Carnaval de 1957: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1956: 'Carnaval de 1956: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1955: 'Carnaval de 1955: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1954: 'Carnaval de 1954: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1953: 'Carnaval de 1953: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1952: 'Carnaval de 1952: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1951: 'Carnaval de 1951: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1950: 'Carnaval de 1950: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1949: 'Carnaval de 1949: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1948: 'Carnaval de 1948: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1947: 'Carnaval de 1947: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1946: 'Carnaval de 1946: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1945: 'Carnaval de 1945: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1944: 'Carnaval de 1944: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1943: 'Carnaval de 1943: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1942: 'Carnaval de 1942: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1941: 'Carnaval de 1941: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1940: 'Carnaval de 1940: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1939: 'Carnaval de 1939: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1938: 'Carnaval de 1938: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1937: 'Carnaval de 1937: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1936: 'Carnaval de 1936: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1935: 'Carnaval de 1935: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1934: 'Carnaval de 1934: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1933: 'Carnaval de 1933: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.',
  1932: 'Carnaval de 1932: O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.'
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
