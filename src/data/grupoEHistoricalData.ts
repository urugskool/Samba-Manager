/**
 * REGISTRO HISTÓRICO OFICIAL DO GRUPO E (SEXTA DIVISÃO — INATIVO DESDE 2019)
 *
 * Fonte da verdade para resultados históricos oficiais, colocações, enredos
 * e movimentações de acesso do extinto Grupo E (6ª divisão) do Carnaval Carioca
 * (disputado oficialmente entre 1996 e 2019, com hiato em 2013 e 2014).
 */

export interface GrupoEStandingRecord {
  rank: number;
  nightRank?: number;
  night?: string;
  league?: string;
  schoolId: string;
  schoolName: string;
  totalScore?: number;
  enredo?: string;
  promoted?: boolean; // Subiu para a 5ª divisão (ou 4ª divisão em reorganizações)
  promotedToDivision?: 'bronze' | 'avaliacao';
  relegated?: boolean; // Afastada / Suspensa / Rebaixada
  suspended?: boolean;
  isHorsConcours?: boolean; // Hors concours / Não desfilou / Desclassificada
  statusDescription?: string;
}

export interface GrupoEHistoricalCarnaval {
  year: number;
  standings: GrupoEStandingRecord[];
  notes?: string;
  championNames: string[];
  viceChampionNames: string[];
  promotedNames: string[];
  relegatedNames: string[];
  totalSchools: number;
  isNoCarnaval?: boolean;
}

/**
 * Resultados Oficiais do Grupo E (6ª divisão) catalogados por ano
 */
export const OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS: Record<number, GrupoEStandingRecord[]> = {
  2019: [
    {
      rank: 1,
      schoolId: 'academicos_da_diversidade',
      schoolName: 'Acadêmicos da Diversidade',
      enredo: 'Vovó Catarina das Almas, Cura e Caridade. A História da Cura por Negros no Brasil',
      promoted: true,
      promotedToDivision: 'bronze',
      statusDescription: 'Campeã (Promovida à Série Bronze • 4ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Carnevale',
      promoted: true,
      promotedToDivision: 'bronze',
      statusDescription: 'Vice-Campeã (Promovida à Série Bronze • 4ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'imperadores_rubro_negros',
      schoolName: 'Imperadores Rubro-Negros',
      enredo: 'Paixão Pelo Clube, Amor Pelo Samba: Uma História de Futebol e Carnaval',
      promoted: true,
      promotedToDivision: 'bronze',
      statusDescription: '3º Lugar (Promovida à Série Bronze • 4ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'unidos_da_barra_da_tijuca',
      schoolName: 'Unidos da Barra da Tijuca',
      enredo: 'Eu Não Sei Se Você É, mas Eu Sei Que Eu Sou, Barra da Tijuca, Meu Amor!',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'feitico_carioca',
      schoolName: 'Feitiço Carioca',
      enredo: 'Do Sagrado ao Profano, Tem Batuque na Pedra do Sal',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '5º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 6,
      schoolId: 'arrastao_cascadura',
      schoolName: 'Arrastão de Cascadura',
      enredo: 'Casca d’Ouro',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '6º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 7,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Opará: Por Onde Passo Te Banho de Cultura!',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '7º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 8,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Quilombo dos Palmares, Um Paraíso Negro',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '8º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 9,
      schoolId: 'coroado_jacarepagua',
      schoolName: 'Coroado de Jacarepaguá',
      enredo: 'O Gigante Reino dos Pequenos',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '9º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 10,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Mburukujá - "…E Por Falar em Paixão!…"',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '10º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 11,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Delirando com as Lendas e Mistérios da Amazônia',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'uniao_de_campo_grande_2015',
      schoolName: 'União de Campo Grande (2015)',
      enredo: 'Uma Viagem com o Povo pelo Comércio e Indústria, que Fazem Desse Bairro um Exemplo',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'unidos_de_queimados',
      schoolName: 'Unidos de Queimados',
      enredo: 'Queimados - O Aroma do Progresso',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'guerreiros_de_jacarepagua',
      schoolName: 'Guerreiros de Jacarepaguá',
      enredo: 'Cid Carvalho: Guerreiro Que É Guerreiro Não Foge à Luta',
      statusDescription: '14º Lugar'
    }
  ],
  2018: [
    {
      rank: 1,
      schoolId: 'independentes_olaria',
      schoolName: 'Independentes de Olaria',
      enredo: 'Janaína, a índia que virou sereia do mar',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'O ciclo da vida',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'Heranças da Mãe África',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'embalo_do_engenho_novo',
      schoolName: 'Embalo do Engenho Novo',
      enredo: '33, destino D. Pedro II',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'feitico_carioca',
      schoolName: 'Feitiço Carioca',
      enredo: 'Peça é gente no tabuleiro da Intendente!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'uniao_de_campo_grande_2015',
      schoolName: 'União de Campo Grande (2015)',
      enredo: 'Campo Grande canta e encanta com o canto das três raças brasileiras',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Hoje a festa é do povo da floresta',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'mensageiros_da_paz',
      schoolName: 'Mensageiros da Paz',
      enredo: 'Com a bênção do meu Padim Padre Cícero, a Mensageiros da Paz vem exaltar a brava nação nordestina',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Feira de Caruaru',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Eu prefiro ser essa biblioteca ambulante!',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'colibri_de_mesquita',
      schoolName: 'Colibri de Mesquita',
      enredo: 'Ditado popular é o bicho!',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'nacao_insulana',
      schoolName: 'Nação Insulana',
      enredo: 'Nas páginas da memória, a Nação resgata essa história: Nilópolis no esplendor de sua glória!',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Os Saltimbancos - Uma aventura em busca da felicidade',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Mulher, mulher, mulher',
      statusDescription: '14º Lugar'
    }
  ],
  2017: [
    {
      rank: 1,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'La Ultima Noche de Carnaval',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'academicos_de_madureira',
      schoolName: 'Acadêmicos de Madureira',
      enredo: 'Se é feriado aqui, eu pulo pro lado de lá. Região dos Lagos, melhor lugar não há',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'Nas histórias de antigos carnavais da vovó, vista a sua fantasia e caia na folia!',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'academicos_do_jardim_bangu',
      schoolName: 'Acadêmicos do Jardim Bangu',
      enredo: 'No Jardim das Quatro Luas, Reluz o Machado de Xangô',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'A opereta de um boi em festa!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A gosto de todos os gostos e crenças',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'feitico_carioca',
      schoolName: 'Feitiço Carioca',
      enredo: 'É um barato o feitiço do Chacrinha',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'colibri_de_mesquita',
      schoolName: 'Colibri de Mesquita',
      enredo: 'A cachaça, fonte de inspiração, poesia, samba, alegria e encanto… Colibri convida para a viagem nesse universo de sonhos!!!',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Tanto riso, oh, quanta alegria… São 50 anos de Máscara Negra!',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'embalo_do_engenho_novo',
      schoolName: 'Embalo do Engenho Novo',
      enredo: 'Império Serrano, 70 anos de glória!',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Delirando com saudades dos antigos carnavais',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'chora_na_rampa',
      schoolName: 'Chora na Rampa',
      enredo: 'Nordeste, encanto de um povo festeiro',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Somos todos Aparecida... simbologia, devoção e fé',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'salgueiro_de_sao_goncalo',
      schoolName: 'Salgueiro de São Gonçalo',
      statusDescription: '14º Lugar'
    },
    {
      rank: 15,
      schoolId: 'academicos_de_pilares',
      schoolName: 'Acadêmicos de Pilares',
      enredo: 'Vamos falar de Jorginho Moreira',
      statusDescription: '15º Lugar'
    }
  ],
  2016: [
    {
      rank: 1,
      schoolId: 'nacao_insulana',
      schoolName: 'Nação Insulana',
      enredo: 'Na reação surge uma grande nação',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Tânia Índio do Brasil, destaque da vida e do carnaval',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'imperio_ricardense',
      schoolName: 'Império Ricardense',
      enredo: 'Meu lugar...',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'academicos_de_madureira',
      schoolName: 'Acadêmicos de Madureira',
      enredo: 'Viva eu sim, para alegria de vocês... pra ser Cubango não se conta até três',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'embalo_do_engenho_novo',
      schoolName: 'Embalo do Engenho Novo',
      enredo: 'Sandra de Sá, retratos e canções',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'A guardiã dos amantes',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Vento que venta cá, venta lá...',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'bohemios_da_cinelandia',
      schoolName: 'Bohêmios da Cinelândia',
      enredo: 'Negro, a cor da vida',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'unidos_de_tres_coracoes',
      schoolName: 'Unidos de Três Corações',
      enredo: 'Sonho e Liberdade, Emoção em Duas Rodas',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'colibri_de_mesquita',
      schoolName: 'Colibri de Mesquita',
      enredo: 'Paralimpíadas - espírito em movimento',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'boi_da_ilha',
      schoolName: 'Boi da Ilha do Governador',
      enredo: 'Fúnlèfólorum - o grito de liberdade ecoou',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Paz, amor e esperança, o nosso carnaval faz a alegria das crianças',
      statusDescription: '12º Lugar'
    },
    {
      rank: 13,
      schoolId: 'chora_na_rampa',
      schoolName: 'Chora na Rampa',
      enredo: 'Danças, ritmos e festas das regiões do meu Brasil',
      statusDescription: '13º Lugar'
    },
    {
      rank: 14,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'A Nobreza de uma Raça! Raiz, Coração e Alma',
      statusDescription: '14º Lugar'
    }
  ],
  2015: [
    {
      rank: 1,
      schoolId: 'imperio_da_uva',
      schoolName: 'Império da Uva',
      enredo: 'Sou Trabalhador, Sou Guerreiro, Minha Alma É Feita de Sonhos',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'alegria_do_vilar',
      schoolName: 'Alegria do Vilar',
      enredo: 'Os Quatro Filhos de Numiá',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo de Avaliação • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'colibri_de_mesquita',
      schoolName: 'Colibri de Mesquita',
      enredo: 'Tá na Mesa, que Beleza a Culinária Brasileira!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'chora_na_rampa',
      schoolName: 'Chora na Rampa',
      enredo: 'Soberania Africana',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'A Fantástica Fábrica dos Sonhos. Um Delírio da Zona Oeste',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      enredo: 'Mistérios das Matas com Ossam, Ossanha e Oxóssi',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'O Grande Vencedor Se Ergue Além da Dor...',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'academicos_de_madureira',
      schoolName: 'Acadêmicos de Madureira',
      enredo: 'Vou Comprar, Vou Sambar, Saravá! Do Jongo à Capoeira, chegou Madureira!',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'samba_e_nosso',
      schoolName: 'Samba é Nosso',
      enredo: 'Samba é Nosso Conta a Diáspora no Brasil - A Criação do Candomblé',
      statusDescription: '9º Lugar'
    }
  ],
  2012: [
    {
      rank: 1,
      schoolId: 'siri_de_ramos',
      schoolName: 'Boca de Siri (Siri de Ramos)',
      enredo: 'Personalidade Mulher',
      promoted: true,
      promotedToDivision: 'bronze',
      statusDescription: 'Campeã (Promovida ao Grupo C • 4ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Seja Lenda ou Seja História, se Você Contar Eu Acredito',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'santa_marta',
      schoolName: 'Mocidade Unida do Santa Marta',
      enredo: 'A Arte de se Expressar Através da Arte',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Cor É Luz! Cor É Magia! Cor que Ilumina a Vida',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Com Prazer... Hiram Araújo!',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '5º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 6,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'O Filho do Imperador, Jorginho de Todos os Sambas',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '6º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Não Há Luar como Este do Sertão',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Da Coroa da Criação À Um Grito de Liberdade!',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'De Fato Nilopolitana',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Zona Oeste no Delírio das Lendas e Mitos da Mágica Amazônia',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Sou da Terra, Sou do Reino, Sou Canários de Laranjeiras!',
      statusDescription: '11º Lugar'
    }
  ],
  2011: [
    {
      rank: 1,
      schoolId: 'unidos_de_lucas',
      schoolName: 'Unidos de Lucas',
      enredo: 'Um Amor de Carnaval!',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'matriz_de_sao_joao',
      schoolName: 'Matriz de São João de Meriti',
      enredo: 'Brincar é Legal! Até Virou Carnaval!',
      statusDescription: 'Vice-Campeã'
    },
    {
      rank: 3,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Cabral - 58 Anos de Praia!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Yabás, Senhoras do Tempo, Deusas da Natureza, Mães dos Nossos Destinos',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'chatuba',
      schoolName: 'Chatuba de Mesquita',
      enredo: 'Pro Calor do Carnaval, a Chatuba Traz Uma Delícia Glacial!',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'O Arame é Fogo!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Alvorada da Silva, Um Carioca Maneiro Passeando no Paraíso',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Lugar de Mulher é na História',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Vem Quente que Estou Fervendo. A Boêmios de Inhaúma é Fogo!',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Uirapuru, o Rei da Sorte e do Amor',
      statusDescription: '10º Lugar'
    },
    {
      rank: 11,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Eu Conto Um Conto e Mostro Um Ponto. Com Pó de Pirlimpimpim a Fantasia Chegou. Monteiro Lobato, Sua História é sem Fim',
      statusDescription: '11º Lugar'
    },
    {
      rank: 12,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Que Rei Sou Eu? Que Rei é Você?',
      statusDescription: '12º Lugar'
    }
  ],
  2010: [
    {
      rank: 1,
      schoolId: 'leao_de_nova_iguacu',
      schoolName: 'Leão de Nova Iguaçu',
      enredo: 'De Neguinho da Vala, a Neguinho da Beija-Flor. Um Príncipe Negro na Corte do Leão',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo Rio de Janeiro 3 • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'imperio_da_praca_seca',
      schoolName: 'Império da Praça Seca',
      enredo: 'A Vinda da Corte Cultural Africana para o País do Samba',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo Rio de Janeiro 3 • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Respeitável Público!!! Abram as Cortinas, e com Vocês, o Espetáculo do Nosso Grande Circo Paraíso da Alvorada',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Música, Amor e Dor. Lado a Lado, Noel Rosa',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Anastácia, a Escrava Santa do Brasil',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'Bahia de Todos os Deuses, Templo de Tradição e Fé!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Orgulho de Ser Afro Brasileiro',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Uraiti, Contando e Cantando',
      statusDescription: '8º Lugar'
    }
  ],
  2009: [
    {
      rank: 1,
      schoolId: 'favo_de_acari',
      schoolName: 'Favo de Acari',
      enredo: 'Uma viagem a um lugar onde a magia se transforma em fantasia',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo Rio de Janeiro 3 • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'villa_rica',
      schoolName: 'Unidos da Villa Rica',
      enredo: 'Villa Rica de janeiro a janeiro festeja o calendário brasileiro',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo Rio de Janeiro 3 • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Ao cair da noite, a Vaz Lobo traz trabalho',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo Rio de Janeiro 3 • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Os verdadeiros donos da terra chamada Brasil e seus descobridores',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Nilópolis, a saga dos imigrantes',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Samba, praia e futebol. Sorria você está no Rio de Janeiro!',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Ginga, a rainha quilombola',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Lendas e segredos do menino príncipe dos rios e matas - Logun Edé',
      statusDescription: '8º Lugar'
    }
  ],
  2008: [
    {
      rank: 1,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'A viagem fantástica de Ogum Guerreiro ao inebriante universo da cerveja',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Cartola, 100 anos de história',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Yeye Omon Ejá e a fé que deságua no mar',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'unidos_do_sacramento',
      schoolName: 'Unidos do Sacramento',
      enredo: 'Por ser um dia de sábado',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Exaltação - Vida e glória de Xangô da Mangueira',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Só deixo o meu Cariri, no último pau-de-arara - Luiz Gonzaga',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Mãe Terra - O índio, o branco e o negro. A saga em busca do pote de ouro. Primaverou!',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'canarios_laranjeiras',
      schoolName: 'Canários das Laranjeiras',
      enredo: 'O Negro na História do Brasil',
      statusDescription: '8º Lugar'
    }
  ],
  2007: [
    {
      rank: 1,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'A Negritude Está em Festa! Um Rei Negro É Coroado no Quilombo da Mocidade',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: '50 Anos de Glórias, a Vila Canta e Conta a Sua História',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Êta Cafezinho Bom!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Estácio de Sá - Da Fundação da Cidade à Universidade do Samba, Formando a Comunidade',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'A Delírio Canta e Encanta com o Canto das Três Raças Brasileiras',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Reis dos Reis',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Alô Doçura! Imperial Conta e Canta e Brinca Primeiro Aniversário',
      statusDescription: '7º Lugar'
    }
  ],
  2006: [
    {
      rank: 1,
      schoolId: 'rosa_de_ouro',
      schoolName: 'Rosa de Ouro',
      enredo: 'Rosa de Ouro é comércio, festa e arte na Feira de Caruaru',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'amarelinho',
      schoolName: 'Corações Unidos do Amarelinho',
      enredo: 'De Pinóquio ao vídeo game. O Amarelinho conta a irreverência dos brinquedos',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Que comédia é essa?',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Zé Ketti, a voz do morro sou eu mesmo sim senhor',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'A Delírio neste universo de fantasia, encanta a passarela com mistério e magia',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'O bailado do mestre-sala e porta-bandeira, Manoel Dionísio, nossa bandeira',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'As águas vão rolar para a Mocidade ver o que vai dar',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Se ficar o bicho pega, sacode a poeira Boêmios, vai passar na Avenida um samba popular',
      statusDescription: '8º Lugar'
    }
  ],
  2005: [
    {
      rank: 1,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Rildo Menezes, Um Amigo do Rei. Do País do Futebol para o Mundo',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'O Arame Arma a Lona da Alegria. Respeitável Público - Assim Anuncia o Apresentador do Espetáculo...',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Da Escravidão à Ascensão, o Negro que Deu Certo',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'A Lenda da Vitória-régia',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Max Lopes, na Magia da Criação',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'imperial_de_nova_iguacu',
      schoolName: 'Imperial de Nova Iguaçu',
      enredo: 'Uma Viagem Imperial de Queluz à Madureira, Rumo ao Centenário de Natal',
      statusDescription: '6º Lugar'
    }
  ],
  2004: [
    {
      rank: 1,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'Olodumaré, o senhor do destino',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Bangu, glória em séculos de história',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'paraiso_da_alvorada',
      schoolName: 'Paraíso da Alvorada',
      enredo: 'Da floresta amazônica à região banhada por igarapés',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Delirando com saudades dos antigos carnavais',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Portela... Vida, arte e glória - 80 anos de história',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'vila_santa_tereza',
      schoolName: 'Unidos da Vila Santa Tereza',
      enredo: 'Na ginga do samba, 70 anos de glórias da Associação das Escolas de Samba',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Lafond, sua vida, suas glórias... Hoje o Arame conta sua história',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Abram alas para a folia, aí vem a Uraiti',
      statusDescription: '8º Lugar'
    },
    {
      rank: 9,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Sorria, você está em Piedade, lugar de sambistas de verdade',
      statusDescription: '9º Lugar'
    },
    {
      rank: 10,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Não há mal que sempre dure e que uma fezinha na sorte não cure',
      statusDescription: '10º Lugar'
    }
  ],
  2003: [
    {
      rank: 1,
      schoolId: 'flor_da_mina',
      schoolName: 'Flor da Mina do Andaraí',
      enredo: 'São Gonçalo visita São Sebastião e conta sua história',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'unidos_de_cosmos',
      schoolName: 'Unidos de Cosmos',
      enredo: 'Cosmos 5.5 reverencia Heitor dos Prazeres',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'mocidade_cidade_de_deus',
      schoolName: 'Mocidade Unida da Cidade de Deus',
      enredo: 'E a minha infância aonde andará?',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'O folclore dos primeiros imigrantes em Terras Brasilis',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Se o lixo é o luxo, para quê a Arame quer o lixo?',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_padre_miguel',
      schoolName: 'Unidos de Padre Miguel',
      enredo: 'Unidos pela preservação, somos mensageiros da floresta',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Um, dois, três, com a Uraiti sou criança outra vez',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Sacode, mexe-mexe, vamos ver o que vai dar. Na era do zodíaco cada um tem seu lugar',
      statusDescription: '8º Lugar'
    }
  ],
  2002: [
    {
      rank: 1,
      schoolId: 'praca_da_bandeira',
      schoolName: 'Independente da Praça da Bandeira',
      enredo: 'No Movimento das Águas, Sou Fonte de Vida e Luta em Defesa da Preservação',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Título Dividido • Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 1,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Mitos, Ritos e Danças... Bahia Terra da Esperança',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Título Dividido • Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'A Seropédica Legal É o Delírio Neste Carnaval',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'E o Bicho Virou Homem',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Luz - Do Início da Vida ao Novo Milênio',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Brilha a Luz, Reluz o Ouro, Salve Oxum e Seus Tesouros',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Velhas Guardas, Antigas Sentinelas do Samba',
      statusDescription: '7º Lugar'
    }
  ],
  2001: [
    {
      rank: 1,
      schoolId: 'academicos_do_dende',
      schoolName: 'Acadêmicos do Dendê',
      enredo: 'Kid Morengueira, o Malandro no Dendê',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Ilha Grande, a Pérola da Costa Verde',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'arame_de_ricardo',
      schoolName: 'Arame de Ricardo',
      enredo: 'Fernando Moreno, Sem Medo de Ser Feliz!',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Atlântica, a Lenda do Paraíso Perdido',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Meu Querido Vaz Lobo... É Bairro, É Raça, É Samba, É União',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Viajando para o Espaço Sideral, Encantado com o Universo, Vou Brincar o Carnaval',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'O Tempo da Criação... E Se Fez o Mundo',
      statusDescription: '7º Lugar'
    }
  ],
  2000: [
    {
      rank: 1,
      schoolId: 'academicos_da_barra_da_tijuca',
      schoolName: 'Acadêmicos da Barra da Tijuca',
      enredo: 'Da Barra da Tijuca para o Brasil 2000',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'abolicao',
      schoolName: 'Acadêmicos da Abolição',
      enredo: 'Brasil Te Amo Ainda Mais',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'vicente_de_carvalho',
      schoolName: 'Mocidade de Vicente de Carvalho',
      enredo: 'Brasil, 500 Anos de Cultura Folclórica',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Fui Inconfidente, Sou Brasil, Quero Ser Independente',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'delirio_da_zona_oeste',
      schoolName: 'Delírio da Zona Oeste',
      enredo: 'Ser Brasileiro, Anseio de Muitos, Privilégio de Poucos',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'gato_de_bonsucesso',
      schoolName: 'Gato de Bonsucesso',
      enredo: 'Maria Helena, a Imperatriz do Samba',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Quinhentos Anos de Danças no Brasil',
      statusDescription: '7º Lugar'
    },
    {
      rank: 8,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Santos Ferreira na Ginga do Samba',
      statusDescription: '8º Lugar'
    }
  ],
  1999: [
    {
      rank: 1,
      schoolId: 'curicica',
      schoolName: 'União do Parque Curicica',
      enredo: 'Brasil, quá quá quá no Ano 2000',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'sereno_campo_grande',
      schoolName: 'Sereno de Campo Grande',
      enredo: 'Elza Soares, Nega Mil para o Ano 2000',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'unidos_do_cabral',
      schoolName: 'Unidos do Cabral',
      enredo: 'Diana, a Princesa que Encantou o Mundo',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'infantes_da_piedade',
      schoolName: 'Infantes da Piedade',
      enredo: 'Donana, Assombração na Ilha do Maranhão',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'Uraiti não Se Aquieta e Oferece Uma Feijoada Completa',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'imperio_do_maranga',
      schoolName: 'Império do Marangá',
      enredo: 'Ceará, Terra do Sol',
      statusDescription: '6º Lugar'
    }
  ],
  1998: [
    {
      rank: 1,
      schoolId: 'boemios_de_inhauma',
      schoolName: 'Boêmios de Inhaúma',
      enredo: 'Cosy Ewê, Salve as Folhas',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'uniao_vaz_lobo',
      schoolName: 'União de Vaz Lobo',
      enredo: 'Samba Nosso de Cada Dia',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'tupy_bras_de_pina',
      schoolName: 'Tupy de Brás de Pina',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'Virgulino Ferreira, o Lampião',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'História da História de Um Carnaval que Era do Povo, e Será?',
      statusDescription: '5º Lugar'
    }
  ],
  1997: [
    {
      rank: 1,
      schoolId: 'academicos_do_cachambi',
      schoolName: 'Acadêmicos do Cachambi',
      enredo: 'Carnaval dos Carnavais',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Título Dividido • Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 1,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Sonhar É Viver',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã (Título Dividido • Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'E Foi Assim que Tudo Começou',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '3º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 4,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Esse Rio É Meu! Rio 2004 Eu Também Quero',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: '4º Lugar (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 5,
      schoolId: 'unidos_do_uraiti',
      schoolName: 'Unidos do Uraiti',
      enredo: 'África Brasil, a Arte É Cultura de Uma Raça',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Mocidade Independente, Uma Estrela do Céu para Brilhar em Padre Miguel',
      statusDescription: '6º Lugar'
    },
    {
      rank: 7,
      schoolId: 'unidos_de_manguinhos',
      schoolName: 'Unidos de Manguinhos',
      enredo: 'O Encanto das Águas, Mistérios das Profundezas',
      statusDescription: '7º Lugar'
    }
  ],
  1996: [
    {
      rank: 1,
      schoolId: 'alegria_da_zona_sul',
      schoolName: 'Alegria da Zona Sul',
      enredo: 'Olha que Coisa Mais Linda Mais Cheia de Graça',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Campeã Inaugural (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 2,
      schoolId: 'academicos_do_sossego',
      schoolName: 'Acadêmicos do Sossego',
      enredo: 'E o Cinema Virou Samba, Tem Pipoca no Ar',
      promoted: true,
      promotedToDivision: 'avaliacao',
      statusDescription: 'Vice-Campeã (Promovida ao Grupo D • 5ª Divisão)'
    },
    {
      rank: 3,
      schoolId: 'uniao_de_guaratiba',
      schoolName: 'União de Guaratiba',
      enredo: 'Oh! Divina Luz que Me Seduz',
      statusDescription: '3º Lugar'
    },
    {
      rank: 4,
      schoolId: 'arrastao_de_sao_joao',
      schoolName: 'Arrastão de São João',
      enredo: 'De Traíra Ponga a Meriti',
      statusDescription: '4º Lugar'
    },
    {
      rank: 5,
      schoolId: 'mocidade_de_inhauma',
      schoolName: 'Mocidade Independente de Inhaúma',
      enredo: 'Na Raiz da Criação Nasce Uma Escola',
      statusDescription: '5º Lugar'
    },
    {
      rank: 6,
      schoolId: 'unidos_de_bangu',
      schoolName: 'Unidos de Bangu',
      enredo: 'Oh! Que Saudade Eu Tenho',
      statusDescription: '6º Lugar'
    }
  ]
};

/**
 * Notas históricas oficiais do Grupo E (6ª divisão)
 */
export const OFFICIAL_GRUPO_E_NOTES_BY_YEAR: Record<number, string> = {
  2026: 'Carnaval de 2026: O Grupo E (Sexta Divisão) está inativo desde 2019, quando foi realizada sua última edição oficial antes da extinção da sexta divisão.',
  2025: 'Carnaval de 2025: O Grupo E (Sexta Divisão) está inativo desde 2019, quando foi realizada sua última edição oficial antes da extinção da sexta divisão.',
  2024: 'Carnaval de 2024: O Grupo E (Sexta Divisão) está inativo desde 2019, quando foi realizada sua última edição oficial antes da extinção da sexta divisão.',
  2023: 'Carnaval de 2023: O Grupo E (Sexta Divisão) está inativo desde 2019, quando foi realizada sua última edição oficial antes da extinção da sexta divisão.',
  2022: 'Carnaval de 2022: O Grupo E (Sexta Divisão) está inativo desde 2019, quando foi realizada sua última edição oficial antes da extinção da sexta divisão.',
  2021: 'Carnaval de 2021: O Grupo E (Sexta Divisão) já se encontrava inativo desde 2019 (além do cancelamento geral dos desfiles em 2021 pela pandemia de COVID-19).',
  2020: 'Carnaval de 2020: O Grupo E (Sexta Divisão) foi desativado/extinto após o Carnaval de 2019 em razão da reorganização dos grupos de acesso.',
  2019: 'Grupo E 2019 (Sexta Divisão • Última Edição Histórica): 14 escolas desfilaram na Intendente Magalhães. Devido à reorganização dos grupos de acesso para o carnaval de 2020, as três primeiras colocadas — Acadêmicos da Diversidade (campeã), Unidos de Manguinhos (vice) e Imperadores Rubro-Negros (3ª) — foram promovidas à quarta divisão (Série Bronze), enquanto as sete escolas seguintes (4ª à 10ª) foram promovidas à quinta divisão (Grupo de Avaliação). A partir de 2020, o Grupo E tornou-se inativo.',
  2018: 'Grupo E 2018 (Sexta Divisão): 14 escolas desfilaram na Intendente Magalhães. Independentes de Olaria (campeã), Mocidade de Vicente de Carvalho (vice-campeã) e Independente da Praça da Bandeira (3ª colocada) conquistaram o acesso à quinta divisão (Grupo de Avaliação).',
  2017: 'Grupo E 2017 (Sexta Divisão): 15 escolas participaram na Intendente Magalhães. Império Ricardense (campeã), Acadêmicos de Madureira (vice-campeã) e Corações Unidos do Amarelinho (3ª colocada) conquistaram o acesso à quinta divisão (Grupo de Avaliação).',
  2016: 'Grupo E 2016 (Sexta Divisão): 14 escolas desfilaram na Intendente Magalhães. Nação Insulana (campeã) e Tupy de Brás de Pina (vice-campeã) conquistaram o acesso à quinta divisão (Grupo de Avaliação).',
  2015: 'Grupo E 2015 (Sexta Divisão • Retorno após hiato em 2013–2014): 9 escolas desfilaram na Intendente Magalhães. Império da Uva (campeã) e Alegria do Vilar (vice-campeã) conquistaram o acesso à quinta divisão (Grupo de Avaliação).',
  2014: 'Carnaval de 2014: Não houve desfiles do Grupo E (Sexta Divisão) em 2013 e 2014. A divisão ficou sem disputa nesse biênio e retornou oficialmente no Carnaval de 2015.',
  2013: 'Carnaval de 2013: Não houve desfiles do Grupo E (Sexta Divisão) em 2013 e 2014. A divisão ficou sem disputa nesse biênio e retornou oficialmente no Carnaval de 2015.',
  2012: 'Grupo E 2012 (Sexta Divisão): 11 escolas desfilaram na Intendente Magalhães. Devido à reorganização dos grupos de acesso, a campeã Boca de Siri (atual Siri de Ramos) foi promovida diretamente ao Grupo C (4ª Divisão), enquanto as escolas classificadas do 2º ao 6º lugar — Chatuba de Mesquita, Mocidade Unida do Santa Marta, Matriz de São João de Meriti, Arame de Ricardo e Mocidade Independente de Inhaúma — foram promovidas ao Grupo D (5ª Divisão).',
  2011: 'Grupo E 2011 (Sexta Divisão): 12 escolas desfilaram na Intendente Magalhães. A campeã Unidos de Lucas conquistou o acesso à quinta divisão (Grupo D), enquanto a Matriz de São João de Meriti ficou com o vice-campeonato.',
  2010: 'Grupo E 2010 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Leão de Nova Iguaçu (campeã) e Império da Praça Seca (vice-campeã) conquistaram o acesso à quinta divisão.',
  2009: 'Grupo E 2009 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Favo de Acari (campeã), Unidos da Villa Rica (vice-campeã) e União de Vaz Lobo (3ª colocada) conquistaram o acesso à quinta divisão.',
  2008: 'Grupo E 2008 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Imperial de Nova Iguaçu (campeã), Mocidade Unida da Cidade de Deus (vice-campeã), Delírio da Zona Oeste (3ª) e Unidos do Sacramento (4ª) conquistaram o acesso à quinta divisão.',
  2007: 'Grupo E 2007 (Sexta Divisão): 7 escolas desfilaram na Intendente Magalhães. Mocidade Independente de Inhaúma (campeã — bicampeã da divisão) e Unidos da Vila Santa Tereza (vice-campeã) conquistaram o acesso à quinta divisão (Grupo D).',
  2006: 'Grupo E 2006 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Rosa de Ouro (campeã) e Corações Unidos do Amarelinho (vice-campeã) conquistaram o acesso à quinta divisão (Grupo D).',
  2005: 'Grupo E 2005 (Sexta Divisão): 6 escolas desfilaram na Intendente Magalhães. Unidos do Uraiti (campeã), Arame de Ricardo (vice-campeã) e União de Vaz Lobo (3ª colocada) conquistaram o acesso à quinta divisão (Grupo D).',
  2004: 'Grupo E 2004 (Sexta Divisão): 10 escolas desfilaram na Intendente Magalhães. Mocidade Unida da Cidade de Deus (campeã), Unidos de Padre Miguel (vice-campeã), Paraíso da Alvorada (3ª) e Delírio da Zona Oeste (4ª) conquistaram o acesso à quinta divisão (Grupo D).',
  2003: 'Grupo E 2003 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Flor da Mina do Andaraí (campeã) e Unidos de Cosmos (vice-campeã) conquistaram o acesso à quinta divisão (Grupo D).',
  2002: 'Grupo E 2002 (Sexta Divisão): 7 escolas desfilaram na Intendente Magalhães. Independente da Praça da Bandeira e Sereno de Campo Grande empataram em 1º lugar, dividindo o título da divisão, e conquistaram o acesso à quinta divisão (Grupo D) junto com a 3ª colocada Delírio da Zona Oeste.',
  2001: 'Grupo E 2001 (Sexta Divisão): 7 escolas desfilaram na Intendente Magalhães. Acadêmicos do Dendê (campeã) e Gato de Bonsucesso (vice-campeã) conquistaram o acesso à quinta divisão (Grupo D).',
  2000: 'Grupo E 2000 (Sexta Divisão): 8 escolas desfilaram na Intendente Magalhães. Acadêmicos da Barra da Tijuca (campeã), Acadêmicos da Abolição (vice-campeã), Mocidade de Vicente de Carvalho (3ª) e Unidos de Manguinhos (4ª) conquistaram o acesso à quinta divisão (Grupo D).',
  1999: 'Grupo E 1999 (Sexta Divisão): 6 escolas desfilaram. União do Parque Curicica (campeã), Sereno de Campo Grande (vice-campeã), Unidos do Cabral (3ª) e Infantes da Piedade (4ª) conquistaram o acesso à quinta divisão (Grupo D).',
  1998: 'Grupo E 1998 (Sexta Divisão): 5 escolas desfilaram. Boêmios de Inhaúma (campeã) e União de Vaz Lobo (vice-campeã) conquistaram o acesso à quinta divisão (Grupo D).',
  1997: 'Grupo E 1997 (Sexta Divisão): 7 escolas desfilaram. Acadêmicos do Cachambi e Mocidade Independente de Inhaúma empataram em 1º lugar, dividindo o título da divisão, e conquistaram o acesso à quinta divisão (Grupo D) junto com Arrastão de São João (3ª) e União de Guaratiba (4ª).',
  1996: 'Grupo E 1996 (Sexta Divisão • Primeira Edição Histórica): Estreia oficial da Sexta Divisão do Carnaval Carioca com 6 escolas participantes. Alegria da Zona Sul foi a campeã inaugural e conquistou o acesso à quinta divisão (Grupo D) ao lado da vice-campeã Acadêmicos do Sossego.'
};

/**
 * Retorna a nota contextual do Grupo E para qualquer ano (inclusive anos futuros do save >= 2020 ou anteriores a 1996)
 */
export function getGrupoEYearNote(year: number): string {
  if (OFFICIAL_GRUPO_E_NOTES_BY_YEAR[year]) {
    return OFFICIAL_GRUPO_E_NOTES_BY_YEAR[year];
  }
  if (year >= 2020) {
    return `Carnaval de ${year}: O Grupo E (Sexta Divisão) está inativo desde o término do Carnaval de 2019, quando realizou sua última edição oficial.`;
  }
  if (year < 1996) {
    return `Carnaval de ${year} (1932–1995): O Grupo E (Sexta Divisão) ainda não havia sido criado. Sua primeira edição oficial aconteceu apenas no Carnaval de 1996.`;
  }
  return `Os resultados e enredos do Grupo E (Sexta Divisão) para o Carnaval de ${year} ainda estão sendo catalogados.`;
}

/**
 * Retorna lista de carnavais históricos do Grupo E catalogados em ordem decrescente
 */
export function getHistoricalGrupoECarnavalsList(): GrupoEHistoricalCarnaval[] {
  const result: GrupoEHistoricalCarnaval[] = [];

  const catalogedYears = Object.keys(OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS)
    .map(Number)
    .sort((a, b) => b - a);

  catalogedYears.forEach((yr) => {
    const stands = OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS[yr] || [];
    const champs = stands
      .filter((s) => s.rank === 1 && !s.isHorsConcours)
      .map((s) => (s.league === 'LIVRES' ? `${s.schoolName} (LIVRES)` : s.schoolName));
    const explicitVices = stands.filter((s) => s.rank === 2 && !s.isHorsConcours);
    const viceRecords =
      explicitVices.length > 0
        ? explicitVices
        : champs.length > 1
        ? stands.filter((s) => s.rank === champs.length + 1 && !s.isHorsConcours)
        : [];
    const vices = viceRecords.map((s) =>
      s.league === 'LIVRES' ? `${s.schoolName} (LIVRES)` : s.schoolName
    );
    const promoted = stands.filter((s) => s.promoted).map((s) => s.schoolName);
    const relegated = stands.filter((s) => s.relegated || s.suspended).map((s) => s.schoolName);

    result.push({
      year: yr,
      standings: stands,
      notes: getGrupoEYearNote(yr),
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
