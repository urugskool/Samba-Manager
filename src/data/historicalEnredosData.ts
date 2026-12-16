import type { School, YearHistory } from '../types/carnaval';
import {
  CANONICAL_2026_ENREDOS,
  getCanonical2026Enredo,
  CANONICAL_2024_ENREDOS,
  getCanonical2024Enredo,
  CANONICAL_2023_ENREDOS,
  getCanonical2023Enredo,
  CANONICAL_2022_ENREDOS,
  getCanonical2022Enredo,
  CANONICAL_2020_ENREDOS,
  getCanonical2020Enredo,
  CANONICAL_2019_ENREDOS,
  getCanonical2019Enredo,
  CANONICAL_2018_ENREDOS,
  getCanonical2018Enredo,
  CANONICAL_2017_ENREDOS,
  getCanonical2017Enredo,
  CANONICAL_2016_ENREDOS,
  getCanonical2016Enredo,
  normalizeCanonicalSchoolId
} from './canonicalEnredosRegistry';

export {
  CANONICAL_2026_ENREDOS,
  getCanonical2026Enredo,
  CANONICAL_2024_ENREDOS,
  getCanonical2024Enredo,
  CANONICAL_2023_ENREDOS,
  getCanonical2023Enredo,
  CANONICAL_2022_ENREDOS,
  getCanonical2022Enredo,
  CANONICAL_2020_ENREDOS,
  getCanonical2020Enredo,
  CANONICAL_2019_ENREDOS,
  getCanonical2019Enredo,
  CANONICAL_2018_ENREDOS,
  getCanonical2018Enredo,
  CANONICAL_2017_ENREDOS,
  getCanonical2017Enredo,
  CANONICAL_2016_ENREDOS,
  getCanonical2016Enredo,
  normalizeCanonicalSchoolId
};

export const HISTORICAL_ENREDOS_BY_YEAR: Record<number, Record<string, string>> = {
  2026: {
    viradouro: 'Pra cima, Ciça!',
    beija_flor: 'Bembé',
    vila_isabel: 'Macumbembê, Samborembá - Sonhei que um sambista sonhou a África',
    salgueiro: 'A Delirante Jornada Carnavalesca da Professora que não tinha medo de Bruxa, de Bacalhau e nem do Pirata da Perna-de-Pau',
    imperatriz: 'Camaleônico',
    mangueira: 'Mestre Sacaca do Encanto Tucuju - O Guardião da Amazônia Negra',
    tijuca: 'Carolina Maria de Jesus',
    grande_rio: 'A Nação do Mangue',
    tuiuti: 'Lonã Ifá Lukumi',
    portela: 'O Mistério do Príncipe do Bará - A Oração do Negrinho e a Ressurreição de Sua Coroa sob o Céu Aberto do Rio Grande',
    mocidade: 'Rita Lee, a Padroeira da Liberdade',
    niteroi: 'Do alto do Mulungu surge a esperança: Lula, o operário do Brasil',
    marica: 'Berenguendéns & Balangandãs',
    imperio_serrano: 'Ponciá Evaristo, Flor do Mulungu',
    unidos_padre_miguel: 'Kunhã-Eté: O Sopro Sagrado da Jurema',
    padre_miguel: 'Kunhã-Eté: O Sopro Sagrado da Jurema',
    porto_da_pedra: 'Das Mais Antigas da Vida, o Doce e Amargo Beijo da Noite',
    uniao_da_ilha: 'Viva o hoje! O amanhã? Fica pra Depois',
    estacio_de_sa: 'Tata Tancredo - O Papa Negro no Terreiro do Estácio',
    em_cima_da_hora: 'Salve Todas as Marias – Laroyê, Pombagiras!',
    unidos_da_ponte: 'Tamborzão – O Rio é Baile! O Poder é Black!',
    unidos_de_bangu: 'As Coisas que Mamãe me Ensinou',
    arranco: 'A Gargalhada é o Xamego da Vida',
    arranco_do_engenho_de_dentro: 'A Gargalhada é o Xamego da Vida',
    botafogo_samba_clube: 'O Brasil que Floresce em Arte',
    parque_acari: 'Brasiliana',
    uniao_do_parque_acari: 'Brasiliana',
    inocentes: 'O Sonho de um Tal Pagode Russo nos Frevos do meu Pernambuco',
    santa_cruz: 'Brasil de Mil Faces em Um Só Coração',
    vigario_geral: 'Brasil Incógnito - O Que Os Seus Olhos Não Veem, A Minha Imaginação Reinventa',
    jacarezinho: 'O ar que se respira agora inspira novos tempos',
    sao_clemente: 'Na Tamarineira, é pagode, é carioca, é São Clemente',
    vila_santa_tereza: 'Vila Santa Tereza não marca bobeira e festeja os 65 anos do Cacique de Ramos',
    cubango: 'O Menino Sonhador do Sertão',
    imperio_da_uva: 'Nos Caminhos da Fé, o Meu Sonho Anunciou… Salve Nossa Senhora Aparecida, a Mãe Preta do Brasil!',
    renascer_jacarepagua: 'A Divina Comédia Brasileira',
    fla_manguaca: 'Ecos de Sortilégios',
    flamanguaca: 'Ecos de Sortilégios',
    unidos_de_lucas: 'O povo escreve sua história em um sublime pergaminho',
    abolicao: 'Chão é Gente. Cultivar, Cultuar e Colher Ancestralidade',
    feitico_carioca: 'Meu Malvado do Fundo do Coração',
    imperio_da_tijuca: 'O Intrépido Santo Guerreiro',
    tubarao_mesquita: 'Berta Ribeiro: Da Praça Onze ao Coração da Floresta',
    tradicao: 'A Menina do Sertão que virou Estrela de TV - Gardênia Cavalcanti',
    alegria_do_vilar: 'Regido e guiado pelas Lâminas do Rei da Justiça',
    santa_marta: 'Samba é minha Cachaça',
    independentes_olaria: 'O balanço do cabra que embolou o som e no compasso da mistura fez um Brasil pandeiro',
    rocinha: 'Alafiou! Caminhos Abertos para a Vitória!',
    lins_imperial: 'Macacu - No caminho das águas cristalinas, reflete a alma da criação',
    curicica: 'As Viagens de Arlindo - Minha Loucura é Ser Artista',
    engenho_da_rainha: 'Santa Rosa - Negro, Moderno, Plural',
    arrastao_cascadura: 'Cascadura se diverte nas culturas populares do Nordeste',
    imperio_nova_iguacu: 'Kupapa Unsaba - Morada Ancestral',
    uniao_de_jacarepagua: 'Quingombô - Entre Dois Mundos',
    siri_de_ramos: 'Jóias do Axé',
    academicos_do_dende: 'No Carnaval dos 7 Mares, vai dar Zebra!',
    praca_da_bandeira: 'Grande Sertão Negro',
    chatuba: 'BenEdita do povo',
    vizinha_faladeira: 'A Voz que vem do Mar é Ancestral',
    leao_de_nova_iguacu: 'Maria Felipa',
    sereno_campo_grande: 'Com olhar da coruja, enxergamos além da escuridão',
    leao_zona_oeste: 'O Rei Que O Samba Sonhou!',
    leao_de_quintino: 'O Rei Que O Samba Sonhou!',
    rosa_de_ouro: 'Deixe-me ir: Rosa de Ouro canta Candeia: A Luz que Iluminou o Samba!',
    unidos_de_cosmos: 'Ahama: É Preciso Resgatar Para Resistir',
    boi_da_ilha: 'Orun-Ayê – O Reencontro',
    cabucu: 'A Saga dos Tupinambás a Guaranis - No Olhar do Tempo, Escute o Cheiro da Chuva na Aldeia Maricá Cabuçu',
    vicente_de_carvalho: 'Anavantur, Anarriê! Vem com a Mocidade dançar quadrilha, que o samba hoje é balancê!',
    academicos_do_recreio: 'Nosso Lar Aiyê dos Orixás',
    alegria_de_copacabana: 'Tranca-Rua',
    imperadores_rubro_negros: 'Nigredo e Rubedo: Alquimia em preto e vermelho',
    novo_imperio: 'No canto sagrado dos pajés e curandeiros: A cura que brota da floresta',
    uniao_cruzmaltina: 'A parábola de Miguel: O homem da Camisa Preta',
    caprichosos_de_pilares: 'Que Valha a Nossa Voz',
    flor_da_mina: 'Tereza de Benguela – A escrava que virou rainha',
    villa_rica: 'O Poeta do Sertão',
    unidos_da_villa_rica: 'O Poeta do Sertão',
    unidos_da_vila_kennedy: 'O grito da Favela, o Brasil que deu certo',
    unidos_da_barra_da_tijuca: 'Enquanto Houver Sonho Há Esperança',
    concentra_imperial: 'Nem Toda Rosa é Vermelha, das Espécies Surge a Magalhães',
    imperio_bras_de_pina: 'Nas Asas do Gavião, o Violão – Alma Musical do Brasil',
    academicos_do_peixe: 'O que que o meu samba tem…',
    // Grupo de Avaliação (5ª divisão) 2026
    casa_de_malandro: 'Quem Bebe Marafo, Não Pega Feitiço',
    dificil_e_o_nome: 'Lendária Criação Karajás',
    academicos_de_madureira: 'Aquarela Brasileira',
    arame_de_ricardo: 'O Rugido da Liberdade: O Arame Risca o Chão da História',
    coroado_jacarepagua: 'Um Folclore Aquarelado e um Jacarepaguá Coroado',
    gato_de_bonsucesso: 'Bois do Meu Brasil: Um Encontro de Encantarias',
    academicos_da_pedra_branca: 'CAPS, de Médico ao Louco Todo Mundo Tem um Pouco no Carnaval das Loucuras',
    imperio_ricardense: 'No Enigmático 7, o Império Ricardense Desvenda as Sete Chaves da Mística do Universo',
    mocidade_cidade_de_deus: 'Eu Só Quero É Ser Feliz',
    imperio_da_resistencia: 'Machado de Guerra, Meu Thor é Negão',
    raca_rubro_negra: 'Xirê da Superação – O Chamado dos Orixás para Seguir em Frente',
    mocidade_de_inhauma: 'A Terra do Pau-Brasil, Cabral Disse Que Descobriu… Alguém Viu??',
    unidos_de_manguinhos: 'Do Berço à Maior Idade: Crescer com Proteção e Amor... ECA 35 Anos de Dignidade',
    renascer_de_nova_iguacu: 'A Renascer é Fogo'
  },
  2025: {
    beija_flor: 'Laíla de todos os Santos, Laíla de todos os Sambas',
    grande_rio: 'Pororocas Parawaras: As águas dos meus encantos nas contas dos curimbós',
    imperatriz: 'Ómi Tútú ao Olúfon - Água Fresca para o Senhor de Ifón',
    viradouro: 'Malunguinho - o Mensageiro de Três Mundos',
    portela: 'Cantar Será Buscar o caminho que vai dar no Sol - Uma homenagem a Milton Nascimento',
    mangueira: 'À Flor da Terra – No Rio da Negritude entre Dores e Paixões',
    salgueiro: 'Salgueiro de Corpo Fechado',
    vila_isabel: 'Quanto mais eu Rezo, mais Assombração aparece!',
    tijuca: 'Logun-Edé - Santo Menino que Velho Respeita',
    tuiuti: 'Quem tem medo de Xica Manicongo?',
    paraiso_do_tuiuti: 'Quem tem medo de Xica Manicongo?',
    mocidade: 'Voltando para o Futuro - Não há Limites pra Sonhar',
    mocidade_independente: 'Voltando para o Futuro - Não há Limites pra Sonhar',
    unidos_padre_miguel: 'Egbé Iyá Nassô',
    padre_miguel: 'Egbé Iyá Nassô',
    // Série Ouro 2025
    niteroi: 'Vixe Maria',
    academicos_de_niteroi: 'Vixe Maria',
    estacio_de_sa: 'O Leão se Engerou em Encantado Amazônico',
    estacio: 'O Leão se Engerou em Encantado Amazônico',
    porto_da_pedra: 'A História que a Borracha do Tempo não Apagou!',
    unidos_do_porto_da_pedra: 'A História que a Borracha do Tempo não Apagou!',
    uniao_da_ilha: 'BA-DER-NA! Maria do Povo',
    ilha: 'BA-DER-NA! Maria do Povo',
    marica: 'O Cavalo de Santíssimo e a Coroa do Seu 7',
    uniao_de_marica: 'O Cavalo de Santíssimo e a Coroa do Seu 7',
    vigario_geral: 'Ecos de um Vagalume',
    academicos_de_vigario_geral: 'Ecos de um Vagalume',
    arranco: 'Mães que Alimentam o Sagrado',
    arranco_do_engenho_de_dentro: 'Mães que Alimentam o Sagrado',
    parque_acari: 'Cordas de Prata, o Retrato Musical do Povo',
    uniao_do_parque_acari: 'Cordas de Prata, o Retrato Musical do Povo',
    em_cima_da_hora: 'Ópera dos Terreiros - O Canto do Encanto da Alma Brasileira',
    inocentes: 'Ewe, a Cura vem da Floresta',
    inocentes_de_belford_roxo: 'Ewe, a Cura vem da Floresta',
    botafogo_samba_clube: 'Uma Gloriosa História em Preto e Branco',
    botafogo: 'Uma Gloriosa História em Preto e Branco',
    sao_clemente: 'A São Clemente dá Voz a quem não tem',
    tradicao: 'Reza',
    // Hors concours 2025 (Série Ouro)
    imperio_serrano: 'O que Espanta Miséria é Festa',
    unidos_da_ponte: 'Antropoceno',
    ponte: 'Antropoceno',
    unidos_de_bangu: "Maraka' Anandê: Resistência Ancestral",
    bangu: "Maraka' Anandê: Resistência Ancestral",
    // Série Prata 2025
    jacarezinho: 'Eureka! E Fez-se a Luz!',
    imperio_da_uva: 'Abayomis. Boneca Preta do Brasil… Da Ancestral Referência à Resistência Atual!',
    abolicao: 'Os Reis da Rua',
    renascer_jacarepagua: 'Aqualtune, a Inspiração Forjada em Pele Preta',
    santa_cruz: 'Os Sagrados Altares Tupiniquins',
    unidos_de_lucas: 'As Lambanças de Dois Cabras da Peste, o Testamento, Alguns Tostões e o Livramento da Compadecida',
    uniao_de_jacarepagua: 'Asas: Sonho de Muitos, Privilégio de Poucos, Tecnologia de Todos',
    cubango: 'Àyàn, o Espírito dos Tambores',
    feitico_carioca: 'Griot: Memórias da Carne',
    imperio_da_tijuca: 'Ebó, Oferendas Para os Deuses',
    chatuba: 'Funk-se Quem Quiser',
    alegria_do_vilar: 'Zé Lourenço: do Caldeirão da Fé à Semeadura da Vida',
    fla_manguaca: 'Coletivo Gazela Negra – O Quilombo Contra o Racismo',
    flamanguaca: 'Coletivo Gazela Negra – O Quilombo Contra o Racismo',
    santa_marta: 'Ajeum - Alimento de Corpo e Alma',
    tubarao_mesquita: 'Repense, Reflita, Recicle. Vem na Onda da Sustentabilidade com a Tubarão de Mesquita',
    vila_santa_tereza: 'Salve Vovó Maria Joanna Rezadeira! Salve o Jongo da Serrinha! Saravá, Saravá, Saravá!',
    independentes_olaria: 'Vagalume',
    imperio_nova_iguacu: 'O Paraíso Noçokem',
    arrastao_cascadura: 'Teatro Experimental do Negro - Arte, Cultura e Resistência',
    vizinha_faladeira: 'Carnaval para Gringo Ver',
    concentra_imperial: 'Quem Me Guia!',
    praca_da_bandeira: 'Sinfonia Poética Daqueles que Não Se Deixaram Calar',
    boi_da_ilha: 'Arrepia Boi da Ilha',
    unidos_da_barra_da_tijuca: 'Sapucaí - Uma Viagem em Quatro Tempos',
    sereno_campo_grande: 'No Sertão, Se Onde Tem Sereno, Têm Corujas... Onde Existem Profetas... Têm Chuvas!!!',
    engenho_da_rainha: 'Ijexá',
    leao_de_nova_iguacu: 'O Grande Obá',
    flor_da_mina: 'Vento que Venta Lá, Venta Cá. Salve o Caboclo Ventania',
    alegria_de_copacabana: 'Carnaval, a Alegria de Copacabana',
    rocinha: 'O Menor Espetáculo da Terra',
    // Série Bronze 2025 (1ª Noite e 2ª Noite)
    curicica: 'A Curicica Festeja a Cultura Brasileira',
    uniao_do_parque_curicica: 'A Curicica Festeja a Cultura Brasileira',
    lins_imperial: 'Galanga Muzinga – A Saga de Chico Rei',
    unidos_de_cosmos: 'Eu Quero!',
    villa_rica: 'Façam Suas Apostas, a Sorte Foi Lançada!',
    unidos_da_villa_rica: 'Façam Suas Apostas, a Sorte Foi Lançada!',
    imperadores_rubro_negros: 'Mãe Edelzuita de Oxaguian, a Guardiã da Fé. Início, Meio e a Continuidade',
    academicos_do_recreio: 'Toda Ação Tem Uma Reação em Nosso Ambiente',
    leao_zona_oeste: 'Caminhos do Bem: Tião Casemiro, a Voz de Ouro da Umbanda, Canta para o Leão',
    leao_de_quintino: 'Caminhos do Bem: Tião Casemiro, a Voz de Ouro da Umbanda, Canta para o Leão',
    imperio_bras_de_pina: 'Numa Folha Qualquer',
    raca_rubro_negra: 'Negro Sim, de Sangue Rubro, Sou Raça! Na Luta por Anastácias sem Mordaça!',
    bangay: 'Nordestino é Sinônimo de Luta, Cultura e Tradição',
    arame_de_ricardo: 'A Dama do Paço e o Arame Anunciam: Balança Sambada, Vem Aí o Cortejo da Coroação',
    academicos_do_dende: 'David Miranda – Um Legado de Resistência',
    siri_de_ramos: 'Sons e Ritmos da Capital da Encantaria',
    unidos_da_vila_kennedy: 'Tony Garrido, o Nosso Orfeu Negro',
    cabucu: 'Há Quem Passe Pela África, Veja Quem é Você?',
    unidos_do_cabucu: 'Há Quem Passe Pela África, Veja Quem é Você?',
    vicente_de_carvalho: 'Olê Muié Rendeira. Olê Muié Rendá. Tu Me Ensina a Fazê Renda Que Eu Te Ensino a Sambá',
    academicos_do_peixe: 'Nem tudo que cai na rede é Peixe!',
    caprichosos_de_pilares: 'Jackson Martins, a Estrela Que Não se Apagou!',
    uniao_cruzmaltina: 'De Um Mundo Sem Cor, a Força Jovem Faz de uma Folha em Branco, Nascer uma Nova História',
    forca_jovem: 'De Um Mundo Sem Cor, a Força Jovem Faz de uma Folha em Branco, Nascer uma Nova História',
    imperio_ricardense: 'Era Uma Vez… Lendas e Folclore de uma Terra Chamada Brasil',
    gato_de_bonsucesso: 'Histórias de Gatos – Lendas e Curiosidades de um Felino Amado',
    academicos_de_jacarepagua: 'Caminhos Abertos Para a Boa Sorte',
    // Grupo de Avaliação (5ª divisão) 2025
    rosa_de_ouro: 'Anastácia',
    novo_imperio: 'Sincretismo e Magia: As Bênçãos de Xangô e Nossa Senhora no Carnaval da Novo Império',
    coroado_jacarepagua: 'Chico Mendes Coroado',
    mocidade_cidade_de_deus: 'Sob o Céu Iluminado, Cidade de Deus Anuncia: Chegou o Circo – Salve o Povo Cigano, Andarilhos da Alegria',
    imperio_da_resistencia: 'Malandros e Malandras Cariocas',
    unidos_do_valqueire: 'Festas Suburbanas',
    unidos_de_manguinhos: 'Bem Aventuradas São as Mulheres Negras do Brasil',
    dificil_e_o_nome: 'China – Legado Milenar',
    mocidade_de_inhauma: 'Na Raiz da Paixão, Renasce uma Escola'
  },
  2024: {
    viradouro: 'Arroboboi, Dangbé',
    unidos_do_viradouro: 'Arroboboi, Dangbé',
    imperatriz: 'Com a sorte virada pra lua segundo o testamento da cigana Esmeralda',
    imperatriz_leopoldinense: 'Com a sorte virada pra lua segundo o testamento da cigana Esmeralda',
    grande_rio: 'Nosso destino é ser onça!',
    academicos_do_grande_rio: 'Nosso destino é ser onça!',
    salgueiro: 'Hutukara',
    academicos_do_salgueiro: 'Hutukara',
    portela: 'Um defeito de cor',
    vila_isabel: 'Gbalá - Viagem ao templo da criação!',
    unidos_de_vila_isabel: 'Gbalá - Viagem ao templo da criação!',
    mangueira: 'A Negra Voz do Amanhã',
    estacao_primeira_de_mangueira: 'A Negra Voz do Amanhã',
    beija_flor: 'Um delírio de Carnaval na Maceió de Rás Gonguila',
    beija_flor_de_nilopolis: 'Um delírio de Carnaval na Maceió de Rás Gonguila',
    tuiuti: 'Glória ao Almirante Negro',
    paraiso_do_tuiuti: 'Glória ao Almirante Negro',
    mocidade: 'Pede caju que dou... Pé de caju que dá!',
    mocidade_independente: 'Pede caju que dou... Pé de caju que dá!',
    mocidade_independente_de_padre_miguel: 'Pede caju que dou... Pé de caju que dá!',
    tijuca: 'O conto de fados',
    unidos_da_tijuca: 'O conto de fados',
    porto_da_pedra: 'Lunário Perpétuo: A profética do saber popular',
    unidos_do_porto_da_pedra: 'Lunário Perpétuo: A profética do saber popular',
    // Série Ouro 2024
    unidos_padre_miguel: 'O Redentor do Sertão',
    padre_miguel: 'O Redentor do Sertão',
    imperio_serrano: 'Ilú-ọba Ọ̀yọ́: a gira dos ancestrais',
    estacio_de_sa: 'Chão de devoção: orgulho ancestral',
    estacio: 'Chão de devoção: orgulho ancestral',
    marica: 'O esperançar do poeta',
    uniao_de_marica: 'O esperançar do poeta',
    sao_clemente: 'Que grande destino reservam pra você!',
    inocentes: 'Debret pintou, camelô gritou: compre 2 leve 3! Tudo para agradar o freguês!',
    inocentes_de_belford_roxo: 'Debret pintou, camelô gritou: compre 2 leve 3! Tudo para agradar o freguês!',
    uniao_da_ilha: 'Doum e Amora: crianças para transformar o mundo!',
    ilha: 'Doum e Amora: crianças para transformar o mundo!',
    niteroi: 'Catopês – Um céu de fitas',
    academicos_de_niteroi: 'Catopês – Um céu de fitas',
    vigario_geral: 'Maracanaú: Bem-vindos ao maior São João do Planeta!',
    academicos_de_vigario_geral: 'Maracanaú: Bem-vindos ao maior São João do Planeta!',
    unidos_de_bangu: 'Jorge da Capadócia',
    bangu: 'Jorge da Capadócia',
    unidos_da_ponte: 'Tendendém - O axé do epô pupá',
    ponte: 'Tendendém - O axé do epô pupá',
    em_cima_da_hora: 'A nossa luta continua',
    parque_acari: 'Ilê Aiyê, 50 anos de luta e de resistência',
    uniao_do_parque_acari: 'Ilê Aiyê, 50 anos de luta e de resistência',
    arranco: 'Nise - Reimaginação da Loucura',
    arranco_do_engenho_de_dentro: 'Nise - Reimaginação da Loucura',
    imperio_da_tijuca: 'Sou Lia de Itamaracá cirandando a vida na beira do mar',
    sereno_campo_grande: '4 de dezembro',
    sereno: '4 de dezembro',
    // Série Prata 2024
    botafogo_samba_clube: 'Taina-Kan: A Estrela Solitária',
    fla_manguaca: 'Quer Apostar?',
    flamanguaca: 'Quer Apostar?',
    uniao_de_jacarepagua: 'A Criação Vodun e o Candomblé Jeje',
    unidos_de_lucas: 'A Floresta do Amazonas',
    arrastao_cascadura: 'Icamiabas',
    unidos_da_barra_da_tijuca: 'Encontro das Águas',
    feitico_carioca: 'Vai Dizer que Tá Com Medo do Meu Feitiço!?',
    santa_marta: 'Sextou #É Só Sucesso',
    santa_cruz: 'As Bruxas Estão Soltas!',
    vizinha_faladeira: 'Cais da Resistência',
    rocinha: 'Pra Não Dizer Que Não Falei das Flores',
    praca_da_bandeira: 'Da Brisa do Mar à Luz do Luar de Maricá',
    imperio_da_uva: 'Dos Trilhos do Passado a um Novo Tempo: Japeri!',
    caprichosos_de_pilares: 'A Cobra Vai Fumar!',
    academicos_de_jacarepagua: 'Quem Tem Sua Capa, Escapa!',
    arame_de_ricardo: 'Quando Crescer, Quero Ser Criança. O Arame Te Ensina Brincando!!!',
    tradicao: 'Trono Negro',
    renascer_jacarepagua: 'Ubuntu - Do Berço Ancestral, um Ideal Pra Mudar o Mundo',
    tubarao_mesquita: 'A Água de Nossos Rios Deságua Num Rio Maior!',
    vila_santa_tereza: 'Solange - Da minha, da sua e da nossa Morada do Samba',
    jacarezinho: 'Na Fé dos Padroeiros, o Rio Pede Paz!',
    independentes_olaria: 'Ao Som do Chorinho Vou Sorrir... Serei Feliz, Bem Feliz!',
    cubango: 'Os Pássaros da Noite e o Segredo das Criações',
    engenho_da_rainha: 'Rudá, a Criação do Mundo em um Conto de Amor',
    abolicao: 'Axé Ngoma! A Festa do Batuque Ancestral!',
    flor_da_mina: 'Renascença Clube - Quilombo Urbano da Resistência Negra',
    alegria_da_zona_sul: 'Festa no Quilombo',
    leao_de_nova_iguacu: 'Festa de Preto',
    concentra_imperial: 'Recreio... Sol, Mar e Folia',
    academicos_do_dende: 'Na Beleza das Flores e no Brilho das Cores, Mulheres Guerreiras do Nosso Brasil',
    lins_imperial: 'Jovelina, A Pérola Negra do Samba!',
    uniao_cruzmaltina: 'São Januário, a Força de um povo',
    forca_jovem: 'São Januário, a Força de um povo',
    // Série Bronze 2024 (1ª Noite e 2ª Noite)
    imperio_nova_iguacu: 'O tigre da a sorte grande. Aposta!',
    alegria_do_vilar: 'Para Sempre Jorge Lafond',
    unidos_de_cosmos: 'A revolução da bicharada',
    bangay: 'A lendária ilha e o reino perdido',
    imperio_ricardense: 'Oxi - Patativa do Assaré: um poema de amor ao Nordeste',
    raca_rubro_negra: 'Kizomba, Festa da Raça',
    villa_rica: 'Mulheres do Brasil!',
    unidos_da_villa_rica: 'Mulheres do Brasil!',
    imperio_bras_de_pina: 'No olhar de um menino, o esplendor dos Rouxinóis',
    gato_de_bonsucesso: 'Abre-te, Sésamo!',
    rosa_de_ouro: 'Bahia! E povo na rua cantando... É feito uma reza, uma ritual',
    mocidade_cidade_de_deus: 'Sou Mocidade, sou romeiro. Meu padroeiro é santo casamenteiro!',
    mocidade_unida_da_cidade_de_deus: 'Sou Mocidade, sou romeiro. Meu padroeiro é santo casamenteiro!',
    dificil_e_o_nome: 'A grande estrela, o Sol',
    boi_da_ilha: 'Boi, bonito e barato',
    chatuba: 'Estava a toa na vida, minha Chatuba chamou! Para ver o circo passar cantando coisas de amor...',
    chatuba_de_mesquita: 'Estava a toa na vida, minha Chatuba chamou! Para ver o circo passar cantando coisas de amor...',
    curicica: 'Lendas, mistérios e magias! Não creio, mas... sei lá né?',
    uniao_do_parque_curicica: 'Lendas, mistérios e magias! Não creio, mas... sei lá né?',
    vicente_de_carvalho: 'Morena, menina danada, minha mulata apaixonada!',
    cabucu: 'Será que sempre deu camelo na cabeça?',
    unidos_do_cabucu: 'Será que sempre deu camelo na cabeça?',
    imperadores_rubro_negros: 'É lixo, é resto, é trapo, resíduo, mulambo, farrapo: reciclar é a magia de renascer!',
    academicos_do_peixe: 'Não me leva mal, hoje é carnaval!',
    siri_de_ramos: 'Doce infância',
    academicos_do_jardim_bangu: 'Flores, um culto aos deuses!',
    guerreiros_tricolores: 'Guerreiros do destino. A história de um ideal além dos tempos',
    tpm_madureira: 'Lugar de mulher é onde ela quiser!',
    turma_da_paz_de_madureira: 'Lugar de mulher é onde ela quiser!',
    // Grupo de Avaliação (5ª divisão) 2024
    unidos_da_vila_kennedy: 'Criança Brasil: Um Sonho, Uma Esperança...',
    academicos_do_recreio: 'Do Plano ao Vertical, o Mar, o Verde e a Terra… Esse É Meu Lugar – Recreio, Vim Pra Ficar',
    unidos_de_manguinhos: 'Vestido de Alegria ou Embalado na Fé, Sou Brasileiro e Vou Festejar o Ano Inteiro',
    novo_imperio: 'Se Avexe Não!!! Tem Xote, Xaxado e Baião no Arraiá da Novo Império',
    imperio_da_resistencia: 'Dê Licença, Somos Resistência, ou, Pedrinhas Miudinhas de Luanda aê!',
    coroado_jacarepagua: 'Regido pela Sorte da Magia Cigana',
    renascer_de_nova_iguacu: 'Na Corda Bamba, ou no Picadeiro, Somos Artistas Brasileiros',
    imperio_do_vale: 'Quelé, a Rainha do Vale',
    delirio_da_zona_oeste: 'Sou Brasileiro, Privilégio de Poucos, Anseio de Muitos',
    america_samba_e_paixao: 'Rubem Confete: o Griô do América, do Samba e da Paixão',
    unidos_do_cabral: 'Amir Haddad, da Lapa ao Cabral… Carnavalizando o Teatro, Teatralizando o Carnaval',
    uniao_do_vilar_carioca: 'A Dona dos Ventos, Senhora das Tempestades, a Força Bárbara de Toda Mulher Brasileira',
    academicos_da_pedra_branca: 'Coleções, Um Paraíso de Preciosas Raridades!',
    academicos_do_anil: 'Vila Mimosa, Uma História de Luta, Resistência e Dor'
  },
  2023: {
    // Grupo Especial 2023
    imperatriz: 'O Aperreio do Cabra que o Excomungado Tratou com Má-Querença e o Santíssimo não Deu Guarida',
    imperatriz_leopoldinense: 'O Aperreio do Cabra que o Excomungado Tratou com Má-Querença e o Santíssimo não Deu Guarida',
    viradouro: 'Rosa Maria Egipcíaca',
    unidos_do_viradouro: 'Rosa Maria Egipcíaca',
    vila_isabel: 'Nessa Festa, Eu Levo Fé!',
    unidos_de_vila_isabel: 'Nessa Festa, Eu Levo Fé!',
    beija_flor: 'Brava Gente! O Grito dos Excluídos no Bicentenário da Independência',
    beija_flor_de_nilopolis: 'Brava Gente! O Grito dos Excluídos no Bicentenário da Independência',
    mangueira: 'As Áfricas que a Bahia Canta',
    estacao_primeira_de_mangueira: 'As Áfricas que a Bahia Canta',
    grande_rio: 'Ô Zeca, o Pagode Onde É que É? Andei Descalço, Carroça e Trem, Procurando por Xerém, Pra Te Ver, Pra Te Abraçar, Pra Beber e Batucar!',
    academicos_do_grande_rio: 'Ô Zeca, o Pagode Onde É que É? Andei Descalço, Carroça e Trem, Procurando por Xerém, Pra Te Ver, Pra Te Abraçar, Pra Beber e Batucar!',
    salgueiro: 'Delírios de Um Paraíso Vermelho',
    academicos_do_salgueiro: 'Delírios de Um Paraíso Vermelho',
    tuiuti: 'Mogangueiro da Cara Preta',
    paraiso_do_tuiuti: 'Mogangueiro da Cara Preta',
    tijuca: 'É Onda Que Vai... É Onda que Vem... Serei a Baía de Todos os Santos a Se Mirar no Samba da Minha Terra',
    unidos_da_tijuca: 'É Onda Que Vai... É Onda que Vem... Serei a Baía de Todos os Santos a Se Mirar no Samba da Minha Terra',
    portela: 'O Azul que Vem do Infinito',
    mocidade: 'Terra de Meu Céu, Estrelas de Meu Chão',
    mocidade_independente: 'Terra de Meu Céu, Estrelas de Meu Chão',
    mocidade_independente_de_padre_miguel: 'Terra de Meu Céu, Estrelas de Meu Chão',
    imperio_serrano: 'Lugares de Arlindo',

    // Série Ouro 2023
    porto_da_pedra: 'A Invenção da Amazônia',
    unidos_do_porto_da_pedra: 'A Invenção da Amazônia',
    unidos_padre_miguel: 'Baião de Mouros',
    padre_miguel: 'Baião de Mouros',
    inocentes: 'Mulheres de Barro',
    inocentes_de_belford_roxo: 'Mulheres de Barro',
    imperio_da_tijuca: 'Cores do Axé',
    niteroi: 'O Carnaval da Vitória',
    academicos_de_niteroi: 'O Carnaval da Vitória',
    uniao_da_ilha: 'O Encontro das Águias no Templo de Momo',
    ilha: 'O Encontro das Águias no Templo de Momo',
    sao_clemente: 'O Achamento do Velho Mundo',
    estacio_de_sa: 'São João, São Luís, Maranhão! Acende a Fogueira do Meu Coração!',
    estacio: 'São João, São Luís, Maranhão! Acende a Fogueira do Meu Coração!',
    unidos_de_bangu: 'Aganjú - A Visão do Fogo, A Voz do Trovão no Reino de Oyó',
    bangu: 'Aganjú - A Visão do Fogo, A Voz do Trovão no Reino de Oyó',
    vigario_geral: 'A Fantástica Fábrica da Alegria',
    academicos_de_vigario_geral: 'A Fantástica Fábrica da Alegria',
    unidos_da_ponte: 'Liberte Nosso Sagrado: O Legado Ancestral de Mãe Meninazinha de Oxum',
    ponte: 'Liberte Nosso Sagrado: O Legado Ancestral de Mãe Meninazinha de Oxum',
    arranco: 'Zé Espinguela - Chão do Meu Terreiro',
    arranco_do_engenho_de_dentro: 'Zé Espinguela - Chão do Meu Terreiro',
    em_cima_da_hora: 'Esperança, Presente!',
    lins_imperial: 'Madame Satã: Resistir Para Existir',
    lins: 'Madame Satã: Resistir Para Existir',
    uniao_de_jacarepagua: 'Manoel Congo, Mariana Crioula - Heróis da Liberdade no Vale do Café',
    jacarepagua: 'Manoel Congo, Mariana Crioula - Heróis da Liberdade no Vale do Café',

    // Série Prata 2023 (Superliga)
    marica: 'Eu sigo nordestino',
    uniao_de_marica: 'Eu sigo nordestino',
    parque_acari: 'Uma doce ilusão no mundo da imaginação',
    uniao_do_parque_acari: 'Uma doce ilusão no mundo da imaginação',
    rocinha: 'As borboletas encantadas da bela Oyá',
    leao_de_nova_iguacu: 'Orlando Orfei - O circo que vive em mim',
    santa_cruz: 'Santa é minha Cruz. É luz da preservação. O meu canto é flecha certeira, para findar o pranto da devastação!',
    engenho_da_rainha: 'O bem, Amado Jorge',
    unidos_de_lucas: 'É ela... a maravilhosa Rainha do Samba',
    jacarezinho: 'Alô alô, algodão doce pra vocês!',
    vila_santa_tereza: 'Santa Teresa, rogai por nós!',
    caprichosos_de_pilares: 'Gosto que me enrosco. Caprichosamente vamos reviver',
    praca_da_bandeira: 'Pindorama, da utopia das visões gerais do paraíso ao progresso da Terra Brasilis',
    abolicao: 'Bato tambor, logo existo". Luiz Antonio Simas - a essência e resistência da rua',
    academicos_de_jacarepagua: 'De Maria a Marias',
    academicos_do_peixe: 'Preto de berço, espoliação branca',
    rosa_de_ouro: 'Inhame, a raiz do fundamento que me faz feliz! Sou popo, sou ouro, sou Costa do Marfim no Carnaval do Rio',
    raca_rubro_negra: 'Raízes de uma raça',
    sereno_campo_grande: 'As três princesas turcas no Reino de Pindorama',
    renascer_jacarepagua: 'O Afro-Brasil reluzente de Nei Lopes',
    santa_marta: 'Cangaceiras - Mulé di resistência e coragem, nem o cangaço assutou, quando o sertão virou mar, o Morro da Santa sambou',
    botafogo_samba_clube: 'Pelos trilhos da história: Engenho de Dentro de lutas, batuques e glórias',
    independentes_olaria: 'Merìndílógún - A fala dos ancestrais',
    academicos_do_dende: 'Gosto que me enrosco!',
    imperio_da_uva: 'Laroyê, rainha das Marias',
    uniao_cruzmaltina: 'Rodeia, rodeia... rodeia, meu Pai Santana, rodeia',
    flor_da_mina: 'Obá Xirê',
    alegria_da_zona_sul: 'Dorival Caymmi, o mar e o tempo nas areias de Copacabana',
    arame_de_ricardo: 'Da Baixada para o Brasil, André Ceciliano! Nas estações do progresso pela união de um povo',
    arrastao_cascadura: 'Sou caipira peregrino pirapora',
    cubango: 'Fruto da África no Brasil de fé: Candomblé',
    academicos_da_diversidade: 'Umbanda - Diversidade é paz, amor e caridade!',
    curicica: 'Pedro Scooby - Amante desse mar de gente da Curicica!',
    sao_cristovao: 'Águas de Oxalá',
    unidos_de_sao_cristovao: 'Águas de Oxalá',

    // Série Prata 2023 (LIVRES - Grupo B)
    vizinha_faladeira: 'Um passeio na Pequena África - A herança do meu Rio de Janeiro',
    tradicao: 'Filho da Águia, pai do Condor. Nésio Nascimento, o eterno gato mestre da Passarela',
    novo_imperio: 'Cais do Valongo - De mar a mar, batalhas e glórias',
    academicos_da_pedra_branca: "Aldeia Maraka'Ná: a universidade que existe e resiste",
    siri_de_ramos: 'Personalidade mulher',
    mensageiros_da_paz: 'Contos e resistência de um povo',
    garras_do_tigre: 'Belém do Pará - Um show de brasilidade',
    academia_niteroi_de_samba: 'A alegria que renasce das cinzas',

    // Série Bronze 2023 (1ª e 2ª Noites)
    tubarao_mesquita: 'Levanta Baixada! Samba Sua Arte!',
    unidos_da_barra_da_tijuca: 'Icamiabas',
    feitico_carioca: 'Xoroquê',
    imperadores_rubro_negros: 'Nunes, o Rei das Grandes Decisões',
    vicente_de_carvalho: 'Brasil - Meu País Tropical',
    mocidade_de_vicente_de_carvalho: 'Brasil - Meu País Tropical',
    mocidade_cidade_de_deus: 'Das Lavouras da África Ancestral à Economia Informal do Brasil Imperial - "Trabáiaaa, Trabáiaaa, Negôôô..."',
    mocidade_unida_da_cidade_de_deus: 'Das Lavouras da África Ancestral à Economia Informal do Brasil Imperial - "Trabáiaaa, Trabáiaaa, Negôôô..."',
    cabucu: 'Noca da Portela e Todos os Sambas de Leopoldina à Sapucaí',
    unidos_do_cabucu: 'Noca da Portela e Todos os Sambas de Leopoldina à Sapucaí',
    gato_de_bonsucesso: 'Fé - Move a Maré do Meu Destino',
    guerreiros_tricolores: 'Herdeiros de Chico Guanabara',
    unidos_da_vila_kennedy: 'Que Rei Sou Eu? Que Rei É você? Na Terra da Folia, Quem Manda É a Alegria',
    unidos_de_manguinhos: 'Ìràwò Quilombo Manguinhos: Aqui Brilham Nossas Estrelas',
    fla_manguaca: 'Os Orixás Te Recebem em Festa... Rogai Por Nós, São Judas Tadeu',
    concentra_imperial: 'Çape-Tyba',
    villa_rica: 'Ouro Negro',
    unidos_da_villa_rica: 'Ouro Negro',
    academicos_do_jardim_bangu: 'Dandara - O Preço da Liberdade',
    bangay: 'Yabás - Grandes Rainhas Afro-Brasileiras',
    imperio_ricardense: 'Kianga - O Eterno Pôr do Sol',
    chatuba: 'Eis o Malandro Dicró pela Lapa Outra Vez...',
    chatuba_de_mesquita: 'Eis o Malandro Dicró pela Lapa Outra Vez...',
    dificil_e_o_nome: 'Escrava Anastácia',
    boi_da_ilha: 'Eu Tenho Um Segredo: O Olhar É a Chave do Meu Mundo',
    unidos_do_cabral: 'Doçura, Firmeza e Bravura... 70 Anos de Um Cabral Cheio de Histórias pra Contar!',
    // Grupo de Avaliação (5ª divisão) 2023
    alegria_do_vilar: 'A história de um griô, que pela suntuosa África se encantou',
    imperio_bras_de_pina: 'Cine Bras de Pina apresente: Carlota Joaquina, uma chanchada real no país do carnaval',
    tpm_madureira: 'Oyá senhora dos ventos e o mistério das águas',
    imperio_nova_iguacu: 'Ewe Oró, a proteção mística da Jurema',
    unidos_de_cosmos: 'Aku Odun Tuntun, a beira-mar',
    coroado_jacarepagua: 'Na mira da flecha',
    balanco_do_iraja: 'Irajá! Terra de sonhos e encantos. Lugar que brota mel',
    uniao_de_campo_grande_2015: 'Unidos pelo samba – Geisa Ketti e Onésio Meirelles – Um amor que transcende de um mangueirense e uma portelense',
    renascer_de_nova_iguacu: 'Amazônia – Do eldorado se faz carnaval',
    uniao_do_vilar_carioca: 'Sou Auá desse Brasil, de cara pintada e pele embrasada',
    mocidade_do_porto: 'África – Ventre do mundo',
    colibri_de_mesquita: 'As tias do samba nas asas do Colibri',
    academicos_do_anil: 'Alexandre Louzada, o pequeno príncipe do carnaval',
    imperio_da_rainha: 'Nzinga - A divina mulher',
    flor_do_jardim_primavera: 'Viagem ao meio mundo – Povos e lugares que ocupam a linha do Equador',
    guardioes_da_capadocia: 'Em briga de marido e mulher, a Guardiões da Capadócia mete a colher'
  },
  2022: {
    // Grupo Especial 2022
    grande_rio: 'Fala, Majeté! Sete Chaves de Exu',
    academicos_do_grande_rio: 'Fala, Majeté! Sete Chaves de Exu',
    beija_flor: 'Empretecer o Pensamento é Ouvir a Voz da Beija-Flor',
    beija_flor_de_nilopolis: 'Empretecer o Pensamento é Ouvir a Voz da Beija-Flor',
    viradouro: 'Não há Tristeza que possa Suportar tanta Alegria',
    unidos_do_viradouro: 'Não há Tristeza que possa Suportar tanta Alegria',
    vila_isabel: 'Canta, canta, minha gente! A Vila é de Martinho!',
    unidos_de_vila_isabel: 'Canta, canta, minha gente! A Vila é de Martinho!',
    portela: 'Igi Osè Baobá',
    salgueiro: 'Resistência',
    academicos_do_salgueiro: 'Resistência',
    mangueira: 'Angenor, José & Laurindo',
    estacao_primeira_de_mangueira: 'Angenor, José & Laurindo',
    mocidade: 'Batuque ao Caçador',
    mocidade_independente: 'Batuque ao Caçador',
    mocidade_independente_de_padre_miguel: 'Batuque ao Caçador',
    tijuca: 'Waranã - A Reexistência Vermelha',
    unidos_da_tijuca: 'Waranã - A Reexistência Vermelha',
    imperatriz: 'Meninos, eu vivi... Onde canta o sabiá, onde cantam Dalva e Lamartine',
    imperatriz_leopoldinense: 'Meninos, eu vivi... Onde canta o sabiá, onde cantam Dalva e Lamartine',
    tuiuti: 'Ka Ríba Tí Ye - Que Nossos Caminhos se Abram',
    paraiso_do_tuiuti: 'Ka Ríba Tí Ye - Que Nossos Caminhos se Abram',
    sao_clemente: 'Minha Vida é uma Peça',

    // Série Ouro 2022
    imperio_serrano: 'Mangangá',
    porto_da_pedra: 'O Caçador que traz Alegrias',
    unidos_do_porto_da_pedra: 'O Caçador que traz Alegrias',
    uniao_da_ilha: 'O Vendedor de Orações',
    ilha: 'O Vendedor de Orações',
    inocentes: 'A Meia-Noite dos Tambores Silenciosos',
    inocentes_de_belford_roxo: 'A Meia-Noite dos Tambores Silenciosos',
    unidos_padre_miguel: 'Iroko - É Tempo de Xirê',
    padre_miguel: 'Iroko - É Tempo de Xirê',
    academicos_do_sossego: 'Visões Xamânicas',
    sossego: 'Visões Xamânicas',
    unidos_de_bangu: 'Deu Castor na Cabeça',
    bangu: 'Deu Castor na Cabeça',
    estacio_de_sa: 'Cobra Coral, Papagaio-Vintém. #VESTIRUBRONEGRO não tem pra ninguém',
    estacio: 'Cobra Coral, Papagaio-Vintém. #VESTIRUBRONEGRO não tem pra ninguém',
    imperio_da_tijuca: 'Samba de Quilombo - A Resistência pela Raiz',
    vigario_geral: 'Pequena África: da Escravidão ao Pertencimento - Camadas de Memórias entre o Mar e o Morro',
    academicos_de_vigario_geral: 'Pequena África: da Escravidão ao Pertencimento - Camadas de Memórias entre o Mar e o Morro',
    unidos_da_ponte: 'Santa Dulce dos Pobres - O Anjo Bom da Bahia',
    ponte: 'Santa Dulce dos Pobres - O Anjo Bom da Bahia',
    lins_imperial: 'Mussum Pra Sempris - Traga o Mé que hoje com a Lins vai ter muito samba no pé!',
    lins: 'Mussum Pra Sempris - Traga o Mé que hoje com a Lins vai ter muito samba no pé!',
    em_cima_da_hora: '33 - Destino Dom Pedro II',
    santa_cruz: 'Axé! Milton Gonçalves no Catupé da Santa Cruz',
    academicos_de_santa_cruz: 'Axé! Milton Gonçalves no Catupé da Santa Cruz',
    cubango: 'O Amor Preto Cura: Chica Xavier, a Mãe Baiana do Brasil',
    academicos_do_cubango: 'O Amor Preto Cura: Chica Xavier, a Mãe Baiana do Brasil',

    // Série Prata 2022 — Superliga (1ª Noite)
    arranco: 'Arranco anuncia Alceu Valença - O Rei do Frevo e do Maracatu',
    arranco_do_engenho_de_dentro: 'Arranco anuncia Alceu Valença - O Rei do Frevo e do Maracatu',
    renascer_jacarepagua: 'Jacarepaguá - Fábrica dos Sonhos',
    renascer_de_jacarepagua: 'Jacarepaguá - Fábrica dos Sonhos',
    independentes_olaria: 'Batuque pra Penha',
    imperio_da_uva: 'Andar com Fé eu Vou',
    sereno_campo_grande: 'Se o Samba tem Mandinga, vem da África a nossa Ginga',
    praca_da_bandeira: 'Dos Encantos do Capibaribe a Frevança Atual… Pernambuco Respira Diversidade Cultural',
    arame_de_ricardo: 'Amor de Carnaval - O que passou, passou!',
    botafogo_samba_clube: 'João Saldanha - Um apaixonado pela verdade caminhando em tempos de ilusão',
    raca_rubro_negra: 'Aquarela Brasileira',
    academicos_da_diversidade: 'Os Guardiões Indígenas da Floresta Natural, Salve Oxóssi e a Preservação Ambiental',
    dificil_e_o_nome: 'Nobreza na Cor, Soberanas na Raça... Rainhas do Ventre da Humanidade',

    // Série Prata 2022 — Superliga (2ª Noite)
    uniao_de_jacarepagua: 'De Ventres Africanos, os Sonhos por Liberdade!',
    rocinha: 'Eu sou o Samba, a Voz do Morro sou eu mesmo sim senhor: Carnaval e Samba, a mais bela Expressão Cultural de uma Raça',
    marica: 'A Revolução pela Alegria... uma Ópera Popular',
    uniao_de_marica: 'A Revolução pela Alegria... uma Ópera Popular',
    jacarezinho: 'Ave, Ave Rainha Senhora da Berlinda',
    caprichosos_de_pilares: 'Circo Brazuca',
    curicica: 'Abayomis - O Encontro Precioso das Yas',
    vila_santa_tereza: 'Obinrin Agbara, a Saga das Guerreiras',
    rosa_de_ouro: 'Coroaci, a Terra do Sol',
    leao_de_nova_iguacu: 'Dedé da Portela - Fez da Vida Poesia e Cantou sua Alegria em Tempo de Carnaval',
    parque_acari: 'A Coroa Imperiana nos Braços da Nação Acariense',
    uniao_do_parque_acari: 'A Coroa Imperiana nos Braços da Nação Acariense',
    alegria_da_zona_sul: 'Até que Enfim... Aroldo Santos',
    abolicao: 'É Samba, é Popular. É Alex Escobar',
    villa_rica: 'Caboclo - Bradou na Mata. Hoje é dia de festa. Traz o Axé dos seus irmãos. Viva o Povo da Floresta',
    unidos_da_villa_rica: 'Caboclo - Bradou na Mata. Hoje é dia de festa. Traz o Axé dos seus irmãos. Viva o Povo da Floresta',
    unidos_da_vila_kennedy: 'I Have a Dream... e os Sonhos de Liberdade',

    // Série Prata 2022 — LIVRES (Grupo B)
    engenho_da_rainha: 'Punga, Crioula!',
    vizinha_faladeira: 'A Fórmula da Água',
    cabucu: 'Deu a Louca na História! E agora Stanislaw, como é que fica?',
    unidos_de_lucas: 'Festejando, eu mando a tristeza embora. A Unidos de Lucas é só alegria',
    sao_cristovao: 'Menino Silas',
    unidos_de_sao_cristovao: 'Menino Silas',
    flor_da_mina: 'Em Romaria a Juazeiro do Norte, a Flor da Mina do Andaraí vem pedir a benção a meu Padim Pade Ciço',
    imperadores_rubro_negros: 'Olelé, Olelé: uma Herança do Continente Africano',
    chatuba: 'Cortejo aos Reis do Congo',
    siri_de_ramos: 'Entre percussão, coração e a coroa que te rege, mestre Beto é nota 10!',
    feitico_carioca: 'O Circo do Zé Povão: o Picadeiro Brasileiro',

    // Série Bronze 2022 (Superliga)
    arrastao_cascadura: 'Frevança',
    uniao_cruzmaltina: 'O Meu Coração É a Tua Morada',
    academicos_do_peixe: 'Nós Vamos Invadir Sua Praia',
    santa_marta: 'Furacão... do Meu Samba, Inspiração!',
    mocidade_unida_do_santa_marta: 'Furacão... do Meu Samba, Inspiração!',
    academicos_do_dende: 'Uma Viagem Encantada ao Imaginário Infantil',
    academicos_de_jacarepagua: 'Okê Caboclo! Salve as Matas do Meu Brasil',
    guerreiros_tricolores: 'Forjados nas Cores do Guerreiro, Nosso Lema É Vencer ou Vencer!',
    vicente_de_carvalho: 'Lunda Semba - A Voz do Morro Agoniza mas não Morre',
    mocidade_de_vicente_de_carvalho: 'Lunda Semba - A Voz do Morro Agoniza mas não Morre',
    academicos_do_jardim_bangu: 'Entre Lendas, Culturas e Mistérios, Jardim Bangu Desagua Num Rio-mar de Amor',
    imperio_ricardense: 'Ticuna - As Encatarias do Povo Pescado por Yoi nas Sagradas Águas Vermelhas do Igarapé Eware',
    unidos_de_manguinhos: 'Maria Helena - A Imperatriz da Passarela',

    // Grupo C 2022 (LIVRES)
    boi_da_ilha: 'Ito... nas Asas do Amor, Faz da Vida Melodia',
    mocidade_do_porto: 'Quiva e Laiá, Itaguaí! Memórias de Uma Cidade Indígena',
    uniao_do_vilar_carioca: 'Da Magia de Um Olhar Surge o Circo no Vilar',

    // Grupo de Avaliação (5ª divisão) 2022
    fla_manguaca: 'Sou Resistência! Sou da Pele Preta! Sou Voz da Favela que não se Cala! Muito prazer, sou Fla Manguaça!',
    flamanguaca: 'Sou Resistência! Sou da Pele Preta! Sou Voz da Favela que não se Cala! Muito prazer, sou Fla Manguaça!',
    tubarao_mesquita: 'Mesquita Futebol Clube – De Barão à Tubarão',
    concentra_imperial: 'Pimenta nos Olhos dos Outros é... Concentra',
    mocidade_cidade_de_deus: 'Mitos, Lendas, Devoção, Adoração - Mocidade Unida canta o Sol, a Divina Criação',
    bangay: 'Os Segredos e os Mistérios do 7',
    unidos_da_barra_da_tijuca: 'A Arte de Sorrir cada vez que o Mundo diz não!',
    gato_de_bonsucesso: 'Respeito é Bom e eu Gosto!',
    unidos_do_cabral: 'Movimento',
    alegria_do_vilar: 'A esperança... De que dias melhores virão',
    imperio_da_zona_norte: 'Negritude - Heranças do Solo Africano',
    unidos_de_cosmos: 'Pedro Paulo "nos Braços do Povo"',
    coroado_jacarepagua: 'No Cortejo da Folia, sou Coroado na Avenida',
    imperio_nova_iguacu: 'De Neguinho da Vala a Neguinho da Beija-Flor, nasce o Império, raiz da voz que não cala!',
    imperio_da_rainha: 'Umbanda - Raízes Fortes da Espiritualidade Brasileira',
    imperio_bras_de_pina: 'Entre Fadas e Bruxas, uma Visão Infantil, entre o Sonho e a Realidade',
    camisa_10: 'Michael Sullivan, My Life. Uma História de Sucesso em Retratos e Canções',
    flor_do_jardim_primavera: 'Prazer'
  },
  2020: {
    // Grupo Especial 2020
    viradouro: 'Viradouro de Alma Lavada',
    unidos_do_viradouro: 'Viradouro de Alma Lavada',
    grande_rio: 'Tata Londirá: o Canto do Caboclo no Quilombo de Caxias',
    academicos_do_grande_rio: 'Tata Londirá: o Canto do Caboclo no Quilombo de Caxias',
    mocidade: 'Elza Deusa Soares',
    mocidade_independente: 'Elza Deusa Soares',
    mocidade_independente_de_padre_miguel: 'Elza Deusa Soares',
    beija_flor: 'Se Essa Rua Fosse Minha',
    beija_flor_de_nilopolis: 'Se Essa Rua Fosse Minha',
    salgueiro: 'O Rei Negro do Picadeiro',
    academicos_do_salgueiro: 'O Rei Negro do Picadeiro',
    mangueira: 'A Verdade vos fará Livre',
    estacao_primeira_de_mangueira: 'A Verdade vos fará Livre',
    portela: 'Guajupiá - Terra sem Males',
    vila_isabel: 'Gigante pela própria Natureza: Jaçanã e um Índio chamado Brasil',
    unidos_de_vila_isabel: 'Gigante pela própria Natureza: Jaçanã e um Índio chamado Brasil',
    tijuca: 'Onde Moram os Sonhos',
    unidos_da_tijuca: 'Onde Moram os Sonhos',
    sao_clemente: 'O Conto do Vigário',
    tuiuti: 'O Santo e o Rei: Encantarias de Sebastião',
    paraiso_do_tuiuti: 'O Santo e o Rei: Encantarias de Sebastião',
    estacio_de_sa: 'Pedra',
    estacio: 'Pedra',
    uniao_da_ilha: 'Nas Encruzilhadas da Vida, entre becos, ruas e vielas, a Sorte está Lançada: Salvem-se quem puder!',
    ilha: 'Nas Encruzilhadas da Vida, entre becos, ruas e vielas, a Sorte está Lançada: Salvem-se quem puder!',

    // Série Ouro 2020
    imperatriz: 'Só dá Lalá',
    imperatriz_leopoldinense: 'Só dá Lalá',
    unidos_padre_miguel: 'Ginga',
    padre_miguel: 'Ginga',
    porto_da_pedra: 'O que é que a Baiana tem? Do Bonfim à Sapucaí',
    unidos_do_porto_da_pedra: 'O que é que a Baiana tem? Do Bonfim à Sapucaí',
    inocentes: 'Marta do Brasil - Chorar no Começo para Sorrir no Fim',
    inocentes_de_belford_roxo: 'Marta do Brasil - Chorar no Começo para Sorrir no Fim',
    cubango: 'A Voz da Liberdade',
    academicos_do_cubango: 'A Voz da Liberdade',
    imperio_da_tijuca: 'Quimeras de um Eterno Aprendiz',
    santa_cruz: 'Santa Cruz de Barbalha - Um conto popular no Cariri Cearense',
    academicos_de_santa_cruz: 'Santa Cruz de Barbalha - Um conto popular no Cariri Cearense',
    academicos_do_sossego: 'Os Tambores de Olokun',
    sossego: 'Os Tambores de Olokun',
    imperio_serrano: 'Lugar de Mulher é onde ela Quiser!',
    unidos_de_bangu: 'Memórias de um Griô: a Diáspora Africana numa Idade nada Moderna e muito menos Contemporânea',
    bangu: 'Memórias de um Griô: a Diáspora Africana numa Idade nada Moderna e muito menos Contemporânea',
    vigario_geral: 'O Conto do Vigário',
    academicos_de_vigario_geral: 'O Conto do Vigário',
    unidos_da_ponte: 'Elos da Eternidade',
    ponte: 'Elos da Eternidade',
    renascer_jacarepagua: 'Eu que te Benzo, Deus que te Cura',
    renascer_de_jacarepagua: 'Eu que te Benzo, Deus que te Cura',
    renascer: 'Eu que te Benzo, Deus que te Cura',
    rocinha: 'A Guerreira Negra que Dominou Dois Mundos',
    academicos_da_rocinha: 'A Guerreira Negra que Dominou Dois Mundos',

    // Série Prata 2020 — LIESB
    lins_imperial: 'Pinah, a Soberana',
    em_cima_da_hora: 'Malandro - O Rei da Boêmia e o Barão da Ralé',
    curicica: 'Fulô de Maria',
    uniao_do_parque_curicica: 'Fulô de Maria',
    imperio_da_uva: 'Darcy Ribeiro - O Homem Muito Além do Seu Tempo',
    engenho_da_rainha: 'De Roliúde ao Sertão - Luz, Câmera, Ação!',
    uniao_de_jacarepagua: 'A Brasilidade Feita à Mão',
    arranco: 'Gueledés - O Retrato da Alma',
    arranco_do_engenho_de_dentro: 'Gueledés - O Retrato da Alma',
    vila_santa_tereza: 'No Saçarico da Intendente, a Vila Canta Rosa',
    parque_acari: 'No Início a Criação, o Céu, a Terra e o Mar, com Isso a Junção Cada Um com o Seu Par. Viva o Amor!',
    uniao_do_parque_acari: 'No Início a Criação, o Céu, a Terra e o Mar, com Isso a Junção Cada Um com o Seu Par. Viva o Amor!',
    botafogo_samba_clube: 'Seria Injusto não Falar de Você, Beth Carvalho. Esse É o Botafogo Que Eu Gosto!',
    unidos_da_vila_kennedy: 'Um Rei à Bangu',
    dificil_e_o_nome: 'As Vozes das Divindades na Proteção dos Ogãns',
    marica: 'Nos Tempos Idos',
    uniao_de_marica: 'Nos Tempos Idos',
    independentes_olaria: 'O Acólito do Rei - As Memórias do Padre Perereca',
    jacarezinho: 'Do Professor ao Sucessor - Brilha o Passado e o Presente Azul e Branco',
    flor_da_mina: 'O Clamor de Mandela',
    villa_rica: 'Muito Prazer, Eu Sou o Samba',
    unidos_da_villa_rica: 'Muito Prazer, Eu Sou o Samba',
    sereno_campo_grande: 'Essa Noite Eu Vou Te Deixar no... Sereno',
    passa_regua: 'Porque Sou Homem das Ruas, Filho da Noite Estrelada',
    academicos_do_jardim_bangu: 'Da Mãe África aos Filhos do Brasil, a Força Ancestral que Atravessa Gerações',

    // Série Prata 2020 — LIVRES (Série B)
    tradicao: 'Mãe Gentil, Seus Filhos Clamam Por Ti!',
    alegria_da_zona_sul: 'Ypanema',
    unidos_de_lucas: 'O Big Bang Tupiniquim Explode na Intendente!',
    siri_de_ramos: 'Ganga Zumba - A Dinastia de um Guerreiro',
    vizinha_faladeira: 'Aqui ou Acolá, Este É o Meu Lugar',
    arame_de_ricardo: 'Sou Eu Quem Faz Você Sambar',

    // Série Bronze 2020
    caprichosos_de_pilares: 'Urucumirim - Paraíso Tupinambá',
    leao_de_nova_iguacu: 'Madonas, negras do Brasil!',
    academicos_da_diversidade: 'De porto em porto, de cais em cais, uma viagem pelo mundo em busca de descobertas, conquistas e felicidades, almejando um porto seguro',
    praca_da_bandeira: 'Encantos da fé',
    independente_da_praca_da_bandeira: 'Encantos da fé',
    abolicao: 'Dos primeiros nordestinos, que deixaram seu torrão, Abolição exalta a Feira de São Cristóvão: o coração do Nordeste no Rio',
    academicos_da_abolicao: 'Dos primeiros nordestinos, que deixaram seu torrão, Abolição exalta a Feira de São Cristóvão: o coração do Nordeste no Rio',
    imperadores_rubro_negros: 'Bate na Madeira três vezes, me dê meu patuá pra fazer meu amuleto',
    rosa_de_ouro: 'Nilce Fran, a filha de Iansã',
    unidos_de_manguinhos: 'Axé - Expressão de uma raça!',
    imperio_ricardense: 'De Carlota Joaquina a Bacurau, nosso cinema deu show e virou Carnaval!',
    vicente_de_carvalho: 'Eu quero é botar meus blocos na rua e ginga para dar e vender',
    mocidade_de_vicente_de_carvalho: 'Eu quero é botar meus blocos na rua e ginga para dar e vender',
    cabucu: 'A Cabuçu canta pra subir no Centenário de Bangbalá',
    unidos_do_cabucu: 'A Cabuçu canta pra subir no Centenário de Bangbalá',
    unidos_de_cosmos: 'Um canto de fé contra a intolerância!',
    // Grupo de Avaliação (5ª divisão) 2020
    arrastao_cascadura: 'Orumilá - Os Encantos da Terra ao Destino da Vida',
    santa_marta: 'Festa dos Santos Reis',
    novo_imperio: 'Quilombo Força e Resistência',
    academicos_do_dende: 'Reciclando Carnavais',
    guerreiros_tricolores: 'Nós Somos a História',
    imperio_petropolis: 'Cerveja - De Pão Líquido à Paixão Nacional',
    uniao_cruzmaltina: 'Camisas Negras – Uma História de Respeito, Igualdade e Justiça',
    academicos_de_jacarepagua: 'Rainha Divina, a Deusa Encantada',
    academicos_do_peixe: 'Mesmo que todos os Sonhos não possam se Realizar, Você não Perde nada em Acreditar',
    feitico_carioca: 'E Agora? Quem poderá nos defender?',
    flor_do_jardim_primavera: 'Iracema',
    chatuba: 'Amazônia - Jacutingas a Inspiração, da minha Aldeia ecoa o Grito pela Preservação',
    uniao_rio_minas: '300 anos do Estado de Minas Gerais',
    unidos_da_barra_da_tijuca: 'Obrigado, meu Deus! Aluísio Machado, a Vida e a Arte de um Baluarte',
    unidos_do_cabral: 'O Caviar do Samba no Quintal do Pagodinho... O Cabral Homenageia Barbeirinho do Jacarezinho',
    imperio_da_rainha: 'Na Batucada de Bamba, sou Cacique, sou Raiz'
  },
  2019: {
    // Grupo Especial 2019
    mangueira: 'História pra Ninar Gente Grande',
    estacao_primeira_de_mangueira: 'História pra Ninar Gente Grande',
    viradouro: 'Viraviradouro!',
    unidos_do_viradouro: 'Viraviradouro!',
    vila_isabel: 'Em Nome do Pai, do Filho e dos Santos, a Vila canta a Cidade de Pedro',
    unidos_de_vila_isabel: 'Em Nome do Pai, do Filho e dos Santos, a Vila canta a Cidade de Pedro',
    portela: 'Na Madureira Moderníssima, Hei Sempre de Ouvir Cantar uma Sabiá',
    salgueiro: 'Xangô',
    academicos_do_salgueiro: 'Xangô',
    mocidade: 'Eu sou o Tempo. Tempo é Vida',
    mocidade_independente: 'Eu sou o Tempo. Tempo é Vida',
    mocidade_independente_de_padre_miguel: 'Eu sou o Tempo. Tempo é Vida',
    tijuca: 'Cada Macaco no seu Galho. Ó, meu Pai! Me dê o Pão que eu não Morro de Fome!',
    unidos_da_tijuca: 'Cada Macaco no seu Galho. Ó, meu Pai! Me dê o Pão que eu não Morro de Fome!',
    tuiuti: 'O Salvador da Pátria',
    paraiso_do_tuiuti: 'O Salvador da Pátria',
    grande_rio: 'Quem Nunca...? Que Atire a Primeira Pedra',
    academicos_do_grande_rio: 'Quem Nunca...? Que Atire a Primeira Pedra',
    uniao_da_ilha: 'A Peleja Poética entre Rachel e Alencar no Avarandado do Céu',
    ilha: 'A Peleja Poética entre Rachel e Alencar no Avarandado do Céu',
    beija_flor: 'Quem não viu, vai ver... As Fábulas do Beija-Flor',
    beija_flor_de_nilopolis: 'Quem não viu, vai ver... As Fábulas do Beija-Flor',
    sao_clemente: 'E o Samba Sambou...',
    imperatriz: 'Me dá um Dinheiro aí',
    imperatriz_leopoldinense: 'Me dá um Dinheiro aí',
    imperio_serrano: 'O que é, o que é?',

    // Série Ouro 2019
    estacio_de_sa: 'A Fé que Emerge das Águas',
    estacio: 'A Fé que Emerge das Águas',
    cubango: 'Igbá Cubango - A Alma das Coisas e a Arte dos Milagres',
    academicos_do_cubango: 'Igbá Cubango - A Alma das Coisas e a Arte dos Milagres',
    porto_da_pedra: 'Antônio Pitanga - Um Negro em Movimento',
    unidos_do_porto_da_pedra: 'Antônio Pitanga - Um Negro em Movimento',
    imperio_da_tijuca: 'Império do Café, o Vale da Esperança',
    santa_cruz: 'Ruth de Souza – Senhora Liberdade, Abre as Asas sobre Nós',
    academicos_de_santa_cruz: 'Ruth de Souza – Senhora Liberdade, Abre as Asas sobre Nós',
    unidos_padre_miguel: 'Qualquer Semelhança não terá sido mera Coincidência',
    padre_miguel: 'Qualquer Semelhança não terá sido mera Coincidência',
    renascer_jacarepagua: 'Dois de Fevereiro, no Rio Vermelho',
    renascer_de_jacarepagua: 'Dois de Fevereiro, no Rio Vermelho',
    renascer: 'Dois de Fevereiro, no Rio Vermelho',
    unidos_de_bangu: 'Do Ventre da Terra, Raízes para o Mundo',
    bangu: 'Do Ventre da Terra, Raízes para o Mundo',
    inocentes: 'O Frasco do Bandoleiro',
    inocentes_de_belford_roxo: 'O Frasco do Bandoleiro',
    unidos_da_ponte: 'Oferendas',
    ponte: 'Oferendas',
    rocinha: 'Bananas para o Preconceito',
    academicos_da_rocinha: 'Bananas para o Preconceito',
    academicos_do_sossego: 'Não se meta com minha fé, acredito em quem quiser',
    sossego: 'Não se meta com minha fé, acredito em quem quiser',
    alegria_da_zona_sul: 'Saravá, Umbanda!',
    alegria: 'Saravá, Umbanda!',

    // Série Prata 2019
    vigario_geral: 'Mwene Kongo: O Reino Europeu na África que se Tornou Folclore no Brasil',
    academicos_de_vigario_geral: 'Mwene Kongo: O Reino Europeu na África que se Tornou Folclore no Brasil',
    curicica: 'Eu Vi Deus, Ela É Negra!',
    uniao_do_parque_curicica: 'Eu Vi Deus, Ela É Negra!',
    tradicao: 'Gira, Baiana. Salve as Mães do Samba!',
    marica: 'Nelson Gonçalves - O Autorretrato do Rei do Rádio',
    uniao_de_marica: 'Nelson Gonçalves - O Autorretrato do Rei do Rádio',
    em_cima_da_hora: 'Orlando Baptista: o Menino e a Bola',
    lins_imperial: 'Malandro É Malandro, Bezerra É da Silva',
    engenho_da_rainha: 'Matamba, o Sonho de Uma Rainha',
    unidos_de_lucas: 'Do Galo de Barcelos ao Galo de Ouro, Lucas Conta Uma História de Fé e Justiça',
    siri_de_ramos: 'A Soberana Ordem dos Barões. Os Caminhos Te Conduzem à Leopoldina',
    arame_de_ricardo: 'O Primeiro Bailarino do Carnaval',
    vizinha_faladeira: 'De Catulo à Lampião, Bem-Vindos à Terra do Cão!',

    // Série Bronze 2019
    imperio_da_uva: 'Rainha Nzinga, símbolo de resistência africana',
    parque_acari: 'Linear histórico na africanidade meritiense',
    uniao_do_parque_acari: 'Linear histórico na africanidade meritiense',
    academicos_do_jardim_bangu: 'De sol a sol vou levando meu Sertão',
    vila_santa_tereza: 'Sob um olhar negro: Valongo, a história de um cais',
    unidos_da_vila_santa_tereza: 'Sob um olhar negro: Valongo, a história de um cais',
    villa_rica: 'África Brasil: sangue, suor e lágrimas. A herança que nos uniu',
    unidos_da_villa_rica: 'África Brasil: sangue, suor e lágrimas. A herança que nos uniu',
    passa_regua: 'O Passa Régua Traz o Poder e a Justiça de Xangô',
    dificil_e_o_nome: 'Theatron, a Difícil entra em cena e faz da Intendente Magalhães o seu palco iluminado',
    arranco: 'Arlindo Cruz, o partideiro imperiano',
    arranco_do_engenho_de_dentro: 'Arlindo Cruz, o partideiro imperiano',
    jacarezinho: 'Nzungu, quilombo negro de resistência. Vamos fazer barulho de preto na Avenida',
    unidos_do_jacarezinho: 'Nzungu, quilombo negro de resistência. Vamos fazer barulho de preto na Avenida',
    sereno_campo_grande: 'Ser ou não ser, não é a questão! Sereno é loucura, amor e paixão!',
    flor_da_mina: 'Floresta da Tijuca - Onde se viu nascer a minha Flor',
    unidos_da_vila_kennedy: 'A evolução não para! Vamos comunicar!',
    cabucu: 'Tra-la-lá nas ondas do rádio',
    unidos_do_cabucu: 'Tra-la-lá nas ondas do rádio',
    // Grupo de Avaliação (5ª divisão) 2019
    uniao_de_jacarepagua: 'Africanidade',
    botafogo_samba_clube: 'Túlio, o Glorioso',
    independentes_olaria: 'De canto em canto, te conto um conto',
    abolicao: 'Conceição Evaristo - a "escrevivência" abolicionista em versos, poemas e contos',
    academicos_da_abolicao: 'Conceição Evaristo - a "escrevivência" abolicionista em versos, poemas e contos',
    leao_de_nova_iguacu: 'Alma Cabloca, magia, fascínio e preservação no coração da Amazônia!',
    rosa_de_ouro: 'Jamandu e Jaci, o sopro da criação',
    praca_da_bandeira: 'Linear histórico na africanidade meritiense',
    vicente_de_carvalho: 'A Vicente de Carvalho traz a cura e a fé de uma nação',
    mocidade_de_vicente_de_carvalho: 'A Vicente de Carvalho traz a cura e a fé de uma nação',
    imperio_ricardense: 'Ama, o brado das Amazonas',
    unidos_de_cosmos: 'O Nordeste que ninguém viu! Do gelo emergiu o tesouro do Brasil!',
    chatuba: 'A mística magia dos contos infantis',
    santa_marta: 'Dona Marta é superstar no país onde a carne mais barata do mercado é a carne negra',
    // Grupo E (6ª divisão) 2019
    academicos_da_diversidade: 'Vovó Catarina das Almas, Cura e Caridade. A História da Cura por Negros no Brasil',
    diversidade: 'Vovó Catarina das Almas, Cura e Caridade. A História da Cura por Negros no Brasil',
    unidos_de_manguinhos: 'Carnevale',
    manguinhos: 'Carnevale',
    imperadores_rubro_negros: 'Paixão Pelo Clube, Amor Pelo Samba: Uma História de Futebol e Carnaval',
    unidos_da_barra_da_tijuca: 'Eu Não Sei Se Você É, mas Eu Sei Que Eu Sou, Barra da Tijuca, Meu Amor!',
    feitico_carioca: 'Do Sagrado ao Profano, Tem Batuque na Pedra do Sal',
    arrastao_cascadura: 'Casca d’Ouro',
    arrastao_de_cascadura: 'Casca d’Ouro',
    arrastao: 'Casca d’Ouro',
    alegria_do_vilar: 'Opará: Por Onde Passo Te Banho de Cultura!',
    mocidade_cidade_de_deus: 'Quilombo dos Palmares, Um Paraíso Negro',
    mocidade_unida_da_cidade_de_deus: 'Quilombo dos Palmares, Um Paraíso Negro',
    cidade_de_deus: 'Quilombo dos Palmares, Um Paraíso Negro',
    coroado_jacarepagua: 'O Gigante Reino dos Pequenos',
    coroado_de_jacarepagua: 'O Gigante Reino dos Pequenos',
    academicos_do_dende: 'Mburukujá - "…E Por Falar em Paixão!…"',
    dende: 'Mburukujá - "…E Por Falar em Paixão!…"',
    delirio_da_zona_oeste: 'Delirando com as Lendas e Mistérios da Amazônia',
    uniao_de_campo_grande_2015: 'Uma Viagem com o Povo pelo Comércio e Indústria, que Fazem Desse Bairro um Exemplo',
    unidos_de_queimados: 'Queimados - O Aroma do Progresso',
    guerreiros_de_jacarepagua: 'Cid Carvalho: Guerreiro Que É Guerreiro Não Foge à Luta'
  },
  2018: {
    // Grupo Especial 2018
    beija_flor: 'Monstro é Aquele que não sabe Amar. Os Filhos Abandonados da Pátria que os pariu',
    beija_flor_de_nilopolis: 'Monstro é Aquele que não sabe Amar. Os Filhos Abandonados da Pátria que os pariu',
    tuiuti: 'Meu Deus, meu Deus, está Extinta a Escravidão?',
    paraiso_do_tuiuti: 'Meu Deus, meu Deus, está Extinta a Escravidão?',
    salgueiro: 'Senhoras do Ventre do Mundo',
    academicos_do_salgueiro: 'Senhoras do Ventre do Mundo',
    portela: 'De Repente de Lá Pra Cá e Dirrepente de Cá Pra Lá',
    mangueira: 'Com Dinheiro ou sem Dinheiro, eu Brinco!',
    estacao_primeira_de_mangueira: 'Com Dinheiro ou sem Dinheiro, eu Brinco!',
    mocidade: 'Namastê: a Estrela que habita em mim saúda a que existe em você',
    mocidade_independente: 'Namastê: a Estrela que habita em mim saúda a que existe em você',
    mocidade_independente_de_padre_miguel: 'Namastê: a Estrela que habita em mim saúda a que existe em você',
    tijuca: 'Um Coração Urbano: Miguel, o Arcanjo das Artes, saúda o povo e pede passagem',
    unidos_da_tijuca: 'Um Coração Urbano: Miguel, o Arcanjo das Artes, saúda o povo e pede passagem',
    imperatriz: 'Uma Noite Real no Museu Nacional',
    imperatriz_leopoldinense: 'Uma Noite Real no Museu Nacional',
    vila_isabel: 'Corra que o Futuro vem aí!',
    unidos_de_vila_isabel: 'Corra que o Futuro vem aí!',
    uniao_da_ilha: 'Brasil Bom de Boca',
    ilha: 'Brasil Bom de Boca',
    sao_clemente: 'Academicamente Popular',
    grande_rio: 'Vai para o Trono ou não Vai?',
    academicos_do_grande_rio: 'Vai para o Trono ou não Vai?',
    imperio_serrano: 'O Império do Samba na Rota da China',

    // Série Ouro 2018
    viradouro: 'Vira a Cabeça, pira o Coração. Loucos Gênios da Criação',
    unidos_do_viradouro: 'Vira a Cabeça, pira o Coração. Loucos Gênios da Criação',
    unidos_padre_miguel: 'O Eldorado Submerso - Delírio Tupi-Parintintin',
    padre_miguel: 'O Eldorado Submerso - Delírio Tupi-Parintintin',
    porto_da_pedra: 'Rainhas do Rádio - Nas Ondas da Emoção, o Tigre Coroa as Divas da Canção!',
    unidos_do_porto_da_pedra: 'Rainhas do Rádio - Nas Ondas da Emoção, o Tigre Coroa as Divas da Canção!',
    inocentes: 'Mojú, Magé, Mojubá - Sinfonias e Batuques',
    inocentes_de_belford_roxo: 'Mojú, Magé, Mojubá - Sinfonias e Batuques',
    cubango: 'O Rei que Bordou o Mundo',
    academicos_do_cubango: 'O Rei que Bordou o Mundo',
    estacio_de_sa: 'No Pregão da Folia sou Comerciante da Alegria e com a Estácio Boto Banca na Avenida',
    estacio: 'No Pregão da Folia sou Comerciante da Alegria e com a Estácio Boto Banca na Avenida',
    imperio_da_tijuca: 'Olubajé – Um Banquete para o Rei',
    alegria_da_zona_sul: 'Bravos Malês! A Saga de Luiza Mahin',
    alegria: 'Bravos Malês! A Saga de Luiza Mahin',
    renascer_jacarepagua: 'Renascer de Flechas e de Lobos',
    renascer_de_jacarepagua: 'Renascer de Flechas e de Lobos',
    renascer: 'Renascer de Flechas e de Lobos',
    santa_cruz: 'No Vôo Mágico da Esperança, quem Acredita sempre Alcança',
    academicos_de_santa_cruz: 'No Vôo Mágico da Esperança, quem Acredita sempre Alcança',
    rocinha: 'Madeira Matriz',
    academicos_da_rocinha: 'Madeira Matriz',
    unidos_de_bangu: 'A Travessia da Calunga Grande e a Nobreza Negra no Brasil',
    bangu: 'A Travessia da Calunga Grande e a Nobreza Negra no Brasil',
    academicos_do_sossego: 'Ritualis',
    sossego: 'Ritualis',

    // Série Prata 2018
    unidos_da_ponte: 'Romance de Xangô: A Dança do Fogo',
    ponte: 'Romance de Xangô: A Dança do Fogo',
    curicica: 'O Reino Está Nú!',
    uniao_do_parque_curicica: 'O Reino Está Nú!',
    tradicao: 'Sabá - Soberana da Etiópia, Sedutora de Jerusalém',
    vizinha_faladeira: 'O Marquês Numa Viagem Pioneira, Vê Nascer Um Rei na Vizinha Faladeira - Paulo Barros, o DNA do Carnaval',
    engenho_da_rainha: 'Deixa Falar: O Que É Que Há? Academia do Samba, Hoje Sou Estácio de Sá',
    academicos_do_engenho_da_rainha: 'Deixa Falar: O Que É Que Há? Academia do Samba, Hoje Sou Estácio de Sá',
    lins_imperial: 'Zicartola',
    em_cima_da_hora: 'Uma Fantástica Viagem por Uma Cidade em Aquarela',
    arame_de_ricardo: 'Agbayê - Dos Orixás Renasce a Vida',
    vigario_geral: 'Dos Tambores Africanos ao Bandoneón - Tango, Um Sentimento Que Se Dança',
    academicos_de_vigario_geral: 'Dos Tambores Africanos ao Bandoneón - Tango, Um Sentimento Que Se Dança',
    cabucu: 'Um Reinado Preto Brasileiro',
    unidos_do_cabucu: 'Um Reinado Preto Brasileiro',
    unidos_das_vargens: 'Na Semente de Oxum e Odè… O Equilíbrio, a Paz e a Beleza do Amor',
    jacarezinho: 'O Cântico do Poeta pelo Amor de Euzébia',
    unidos_do_jacarezinho: 'O Cântico do Poeta pelo Amor de Euzébia',

    // Série Bronze 2018
    marica: '100sasional! Um maxixético e rebolativo baile!',
    uniao_de_marica: '100sasional! Um maxixético e rebolativo baile!',
    siri_de_ramos: 'Vamos falar de índios',
    boca_de_siri: 'Vamos falar de índios',
    unidos_de_lucas: 'O Galo arretado canta o Nordeste, o Xodó do Brasil!',
    imperio_da_uva: 'Dos trilhos da História, Queimados na estação do futuro!',
    arranco: 'Por uma ponte ao som mar, Cidade Sorriso vamos navegar',
    arranco_do_engenho_de_dentro: 'Por uma ponte ao som mar, Cidade Sorriso vamos navegar',
    sereno_campo_grande: 'Vale a pena verde novo, salvem a natureza!',
    unidos_da_vila_kennedy: 'Eita Boi Danado!',
    dificil_e_o_nome: 'Ojuobá - O senhor da Justiça e da Igualdade',
    vila_santa_tereza: 'Baobá, a árvore da vida!',
    unidos_da_vila_santa_tereza: 'Baobá, a árvore da vida!',
    favo_de_acari: 'A história de vida de Pedro Fernandes. O Favo de Acari exalta o filho nordestino que deixou saudades.',
    leao_de_nova_iguacu: 'Com vaidade à flor da pele, o Leão exalta a divina beleza humana!',
    santa_marta: 'A alegria de ser carioca',
    mocidade_unida_do_santa_marta: 'A alegria de ser carioca',
    rosa_de_ouro: 'Tributo à vaidade',
    // Grupo de Avaliação (5ª divisão) 2018
    villa_rica: 'Rio de Janeiro - Pedaço do meu Brasil, terra de encantos mil!',
    unidos_da_villa_rica: 'Rio de Janeiro - Pedaço do meu Brasil, terra de encantos mil!',
    academicos_de_madureira: 'Berço do Samba, do Jongo a Capoeira… Chegou Madureira!',
    academicos_do_jardim_bangu: 'Etnia Terena, a tribo que o Corações Unidos se encantou e hoje vem contar sua trajetória e seus progressos!',
    uniao_de_jacarepagua: 'Caruaru: Capital do forró e do São João mais arretado do Brasil!',
    abolicao: 'É preciso preservar!',
    academicos_da_abolicao: 'É preciso preservar!',
    chatuba: 'Beija Flor, a Deusa da Passarela - 70 anos de glória',
    tupy_bras_de_pina: 'Império da Tijuca - Na côrte do samba, és o primeiro',
    imperio_ricardense: 'Awrè Bambá Lázaro: O mensageiro do Oriki de Olodun',
    unidos_de_cosmos: 'Meu Brasil Guerreiro: salve o povo devoto e festeiro',
    arrastao_cascadura: 'Chico Frota... Na frequência desse som',
    flor_da_mina: 'Hoje tem doce! Tem Cosme! Hoje tem alegria! Tem Damião! É dia de festa e fé no Andaraí!',
    mocidade_de_inhauma: 'Velho Tronco - Baobá, olhar sobre à África!',
    alegria_do_vilar: 'Uma sublime visão nas lendas, contos e assombrações do Rio São Francisco - Opará',
    // Grupo E (6ª divisão) 2018
    independentes_olaria: 'Janaína, a índia que virou sereia do mar',
    independentes_de_olaria: 'Janaína, a índia que virou sereia do mar',
    vicente_de_carvalho: 'O ciclo da vida',
    mocidade_de_vicente_de_carvalho: 'O ciclo da vida',
    praca_da_bandeira: 'Heranças da Mãe África',
    independente_da_praca_da_bandeira: 'Heranças da Mãe África',
    embalo_do_engenho_novo: '33, destino D. Pedro II',
    feitico_carioca: 'Peça é gente no tabuleiro da Intendente!',
    uniao_de_campo_grande_2015: 'Campo Grande canta e encanta com o canto das três raças brasileiras',
    unidos_de_manguinhos: 'Hoje a festa é do povo da floresta',
    manguinhos: 'Hoje a festa é do povo da floresta',
    mensageiros_da_paz: 'Com a bênção do meu Padim Padre Cícero, a Mensageiros da Paz vem exaltar a brava nação nordestina',
    academicos_do_dende: 'Feira de Caruaru',
    dende: 'Feira de Caruaru',
    mocidade_cidade_de_deus: 'Eu prefiro ser essa biblioteca ambulante!',
    mocidade_unida_da_cidade_de_deus: 'Eu prefiro ser essa biblioteca ambulante!',
    cidade_de_deus: 'Eu prefiro ser essa biblioteca ambulante!',
    colibri_de_mesquita: 'Ditado popular é o bicho!',
    nacao_insulana: 'Nas páginas da memória, a Nação resgata essa história: Nilópolis no esplendor de sua glória!',
    boemios_de_inhauma: 'Os Saltimbancos - Uma aventura em busca da felicidade',
    gato_de_bonsucesso: 'Mulher, mulher, mulher'
  },
  2017: {
    // Grupo Especial 2017
    portela: 'Quem nunca sentiu o corpo arrepiar ao ver esse Rio passar...',
    mocidade: 'As mil e uma noites de uma ‘Mocidade’ prá lá de Marrakesh',
    mocidade_independente: 'As mil e uma noites de uma ‘Mocidade’ prá lá de Marrakesh',
    mocidade_independente_de_padre_miguel: 'As mil e uma noites de uma ‘Mocidade’ prá lá de Marrakesh',
    salgueiro: 'A Divina Comédia do Carnaval',
    academicos_do_salgueiro: 'A Divina Comédia do Carnaval',
    mangueira: 'Só com a Ajuda do Santo',
    estacao_primeira_de_mangueira: 'Só com a Ajuda do Santo',
    grande_rio: 'Ivete do rio ao Rio!',
    academicos_do_grande_rio: 'Ivete do rio ao Rio!',
    beija_flor: 'A Virgem dos Lábios de Mel - Iracema',
    beija_flor_de_nilopolis: 'A Virgem dos Lábios de Mel - Iracema',
    imperatriz: 'Xingu, o clamor que vem da floresta!',
    imperatriz_leopoldinense: 'Xingu, o clamor que vem da floresta!',
    uniao_da_ilha: 'Nzara Ndembu - Glória ao Senhor Tempo',
    ilha: 'Nzara Ndembu - Glória ao Senhor Tempo',
    sao_clemente: 'Onisuáquimalipanse (Envergonhe-se quem pensar mal disso)',
    vila_isabel: 'O Som da Cor',
    unidos_de_vila_isabel: 'O Som da Cor',
    tijuca: 'Música na alma, inspiração de uma nação',
    unidos_da_tijuca: 'Música na alma, inspiração de uma nação',
    tuiuti: 'Carnavaleidoscópio Tropifágico',
    paraiso_do_tuiuti: 'Carnavaleidoscópio Tropifágico',

    // Série Ouro 2017
    imperio_serrano: 'Meu quintal é maior do que o mundo',
    viradouro: 'E todo menino é um Rei',
    unidos_do_viradouro: 'E todo menino é um Rei',
    estacio_de_sa: 'É! O moleque desceu o São Carlos, pegou um sonho e partiu com a Estácio!',
    estacio: 'É! O moleque desceu o São Carlos, pegou um sonho e partiu com a Estácio!',
    unidos_padre_miguel: 'Ossaim: o poder da cura',
    padre_miguel: 'Ossaim: o poder da cura',
    porto_da_pedra: 'O Abre-alas que as Marchinhas vão passar! Porto da Pedra é quem vai ganhar... seu coração!',
    unidos_do_porto_da_pedra: 'O Abre-alas que as Marchinhas vão passar! Porto da Pedra é quem vai ganhar... seu coração!',
    rocinha: 'No saçarico do Marquês, tem mais um freguês. Viriato Ferreira',
    academicos_da_rocinha: 'No saçarico do Marquês, tem mais um freguês. Viriato Ferreira',
    imperio_da_tijuca: 'O Último dos Profetas',
    cubango: 'Versando Nogueira nos cem anos do ritmo que é nó na madeira!',
    academicos_do_cubango: 'Versando Nogueira nos cem anos do ritmo que é nó na madeira!',
    inocentes: 'Vilões - o verso do inverso',
    inocentes_de_belford_roxo: 'Vilões - o verso do inverso',
    renascer_jacarepagua: 'O Papel e o Mar',
    renascer_de_jacarepagua: 'O Papel e o Mar',
    renascer: 'O Papel e o Mar',
    academicos_do_sossego: 'Zezé Motta - A deusa de ébano!',
    sossego: 'Zezé Motta - A deusa de ébano!',
    santa_cruz: 'Vou levar somente o que couber no bolso e no coração... uma viagem de sabedoria além da imaginação',
    academicos_de_santa_cruz: 'Vou levar somente o que couber no bolso e no coração... uma viagem de sabedoria além da imaginação',
    alegria_da_zona_sul: 'Vou festejar com Beth Carvalho, a Madrinha do Samba',
    alegria: 'Vou festejar com Beth Carvalho, a Madrinha do Samba',
    curicica: 'O importante é ser feliz e mais nada!',
    parque_curicica: 'O importante é ser feliz e mais nada!',
    uniao_do_parque_curicica: 'O importante é ser feliz e mais nada!',

    // Série Prata 2017
    unidos_de_bangu: 'Onde Há Fumaça, Há Fogo!',
    bangu: 'Onde Há Fumaça, Há Fogo!',
    cabucu: 'Domingo Menino Dominguinhos',
    unidos_do_cabucu: 'Domingo Menino Dominguinhos',
    tradicao: 'O Lago dos Cisnes',
    arame_de_ricardo: 'Ora, Pois… Hoje o Banquete É Real',
    em_cima_da_hora: 'Maria, Nossa Mãe Aparecida: 300 Anos de Bençãos!',
    engenho_da_rainha: 'Zé Keti... A Voz do Morro Sou Eu Mesmo sim Senhor',
    academicos_do_engenho_da_rainha: 'Zé Keti... A Voz do Morro Sou Eu Mesmo sim Senhor',
    vizinha_faladeira: 'A Última do Português a Que nem Camões Contaria...',
    unidos_da_ponte: 'Roberto Ribeiro, o Menino Rei',
    ponte: 'Roberto Ribeiro, o Menino Rei',
    jacarezinho: 'O Dia em Que o Jacaré Comeu a Noite',
    unidos_do_jacarezinho: 'O Dia em Que o Jacaré Comeu a Noite',
    leao_de_nova_iguacu: 'llê Axé Opô Afonjá - O Rei Está na Terra',
    caprichosos_de_pilares: 'Não Deu pra Mudar o Começo, mas Vamos Mudar o Final',
    caprichosos: 'Não Deu pra Mudar o Começo, mas Vamos Mudar o Final',
    favo_de_acari: 'O Samba não Tem Fronteiras, o Favo de Acari Conta a História dos Bambas da Mangueira',
    santa_marta: 'Bip Bip, Um Bar a Serviço da Alegria. Lá Onde o Samba Está em Casa!',
    mocidade_unida_do_santa_marta: 'Bip Bip, Um Bar a Serviço da Alegria. Lá Onde o Samba Está em Casa!',

    // Série Bronze 2017
    unidos_das_vargens: 'Terra, fogo, água e ar - Uma explosão de vida!',
    lins_imperial: 'O Monarca do Samba',
    vigario_geral: 'Conto do Vigário: Nasce um trouxa a cada minuto',
    academicos_de_vigario_geral: 'Conto do Vigário: Nasce um trouxa a cada minuto',
    unidos_de_lucas: 'Uma viagem ao coração do Rio!',
    siri_de_ramos: 'Brincar carnaval é …',
    boca_de_siri: 'Brincar carnaval é …',
    arranco: 'Regina Celi e Salgueiro - Uma história de amor sem ponto final',
    arranco_do_engenho_de_dentro: 'Regina Celi e Salgueiro - Uma história de amor sem ponto final',
    sereno_campo_grande: 'Com muito calor humano, o Sereno é suburbano!',
    vila_santa_tereza: 'Abracadabra',
    unidos_da_vila_santa_tereza: 'Abracadabra',
    marica: 'Mistérios da meia-noite!',
    uniao_de_marica: 'Mistérios da meia-noite!',
    unidos_da_vila_kennedy: 'A Vila Kennedy canta Ilú Ayé ao Brasil da liberdade',
    uniao_de_jacarepagua: 'Os Retornantes',
    coroado_jacarepagua: 'África: religiões de lá pra cá!',
    arrastao_cascadura: '#Guerreiros',
    flor_da_mina: 'Mães do Brasil... histórias de luta, esperança e amor ...Na passarela do carnaval a vocês... uma Flor!',
    // Grupo de Avaliação (5ª divisão) 2017
    imperio_da_uva: 'Brasil Africano: O Canto dos Silenciados',
    rosa_de_ouro: 'Uma Grande Viagem ao Reino Encantado da Imaginação',
    dificil_e_o_nome: 'Difícil é não Amar! Quadrilha do Sampaio - 60 Anos de História na Cultura Popular',
    chatuba: 'O Bobo na Corte do Carnaval',
    mocidade_de_inhauma: 'Conto de Fadas',
    alegria_do_vilar: 'Sinfonia Poética Daqueles que não Se Deixaram Escravizar (Confederação dos Tamoios)',
    unidos_de_cosmos: 'Ao Mestre com Carinho',
    tupy_bras_de_pina: 'O Dom de Wilson das Neves',
    villa_rica: 'Amazônia, o Coração do Brasil',
    unidos_da_villa_rica: 'Amazônia, o Coração do Brasil',
    abolicao: 'Oxóssi, o Caçador',
    academicos_da_abolicao: 'Oxóssi, o Caçador',
    unidos_de_manguinhos: 'GRES Unidos de Manguinhos Apresenta… No Só Para Quem Pode, Boêmios e Periquitos da Mangueira',
    academicos_do_dende: 'Viagem Fantástica na Arca do Poetinha',
    nacao_insulana: 'Nas Asas da Águia, o Orgulho de uma Nação',
    mocidade_cidade_de_deus: 'Da Avenida Central à Rio Branco do Carnaval',
    // Grupo E (6ª divisão) 2017
    imperio_ricardense: 'La Ultima Noche de Carnaval',
    academicos_de_madureira: 'Se é feriado aqui, eu pulo pro lado de lá. Região dos Lagos, melhor lugar não há',
    amarelinho: 'Nas histórias de antigos carnavais da vovó, vista a sua fantasia e caia na folia!',
    coracoes_unidos_do_amarelinho: 'Nas histórias de antigos carnavais da vovó, vista a sua fantasia e caia na folia!',
    academicos_do_jardim_bangu: 'No Jardim das Quatro Luas, Reluz o Machado de Xangô',
    gato_de_bonsucesso: 'A opereta de um boi em festa!',
    boemios_de_inhauma: 'A gosto de todos os gostos e crenças',
    feitico_carioca: 'É um barato o feitiço do Chacrinha',
    colibri_de_mesquita: 'A cachaça, fonte de inspiração, poesia, samba, alegria e encanto… Colibri convida para a viagem nesse universo de sonhos!!!',
    boi_da_ilha: 'Tanto riso, oh, quanta alegria… São 50 anos de Máscara Negra!',
    boi_da_ilha_do_governador: 'Tanto riso, oh, quanta alegria… São 50 anos de Máscara Negra!',
    embalo_do_engenho_novo: 'Império Serrano, 70 anos de glória!',
    delirio_da_zona_oeste: 'Delirando com saudades dos antigos carnavais',
    chora_na_rampa: 'Nordeste, encanto de um povo festeiro',
    unidos_do_cabral: 'Somos todos Aparecida... simbologia, devoção e fé',
    academicos_de_pilares: 'Vamos falar de Jorginho Moreira'
  },
  2016: {
    // Grupo Especial 2016
    mangueira: 'Maria Bethânia: a menina dos olhos de Oyá',
    estacao_primeira_de_mangueira: 'Maria Bethânia: a menina dos olhos de Oyá',
    tijuca: 'Semeando sorriso, a Tijuca festeja o solo sagrado!',
    unidos_da_tijuca: 'Semeando sorriso, a Tijuca festeja o solo sagrado!',
    portela: 'No voo da Águia, uma viagem sem fim...',
    salgueiro: 'A Ópera dos Malandros',
    academicos_do_salgueiro: 'A Ópera dos Malandros',
    beija_flor: 'Mineirinho genial! Nova Lima - Cidade natal. Marquês de Sapucaí, o poeta imortal!',
    beija_flor_de_nilopolis: 'Mineirinho genial! Nova Lima - Cidade natal. Marquês de Sapucaí, o poeta imortal!',
    imperatriz: '"É o amor, que mexe com a minha cabeça e me deixa assim". Do sonho de um caipira, nascem os filhos do Brasil',
    imperatriz_leopoldinense: '"É o amor, que mexe com a minha cabeça e me deixa assim". Do sonho de um caipira, nascem os filhos do Brasil',
    grande_rio: 'Fui no Itororó beber água, não achei. Mas achei a bela Santos, e por ela me apaixonei...',
    academicos_do_grande_rio: 'Fui no Itororó beber água, não achei. Mas achei a bela Santos, e por ela me apaixonei...',
    vila_isabel: "Memórias do 'Pai Arraia' - um sonho pernambucano, um legado brasileiro!",
    unidos_de_vila_isabel: "Memórias do 'Pai Arraia' - um sonho pernambucano, um legado brasileiro!",
    sao_clemente: 'Mais de mil palhaços no salão!',
    mocidade: 'O Brasil de La Mancha: sou Miguel, Padre Miguel. Sou Cervantes, sou Quixote cavaleiro, Pixote brasileiro',
    mocidade_independente: 'O Brasil de La Mancha: sou Miguel, Padre Miguel. Sou Cervantes, sou Quixote cavaleiro, Pixote brasileiro',
    mocidade_independente_de_padre_miguel: 'O Brasil de La Mancha: sou Miguel, Padre Miguel. Sou Cervantes, sou Quixote cavaleiro, Pixote brasileiro',
    uniao_da_ilha: 'Olímpico por natureza, todo mundo se encontra no Rio!',
    ilha: 'Olímpico por natureza, todo mundo se encontra no Rio!',
    estacio_de_sa: 'Salve Jorge! O guerreiro na fé',
    estacio: 'Salve Jorge! O guerreiro na fé',

    // Série Ouro 2016
    tuiuti: 'A Farra do Boi',
    paraiso_do_tuiuti: 'A Farra do Boi',
    unidos_padre_miguel: 'O Quinto dos Infernos!',
    padre_miguel: 'O Quinto dos Infernos!',
    viradouro: 'O Alabê de Jerusalém, a saga de Ogundana!',
    unidos_do_viradouro: 'O Alabê de Jerusalém, a saga de Ogundana!',
    imperio_serrano: 'Silas canta Serrinha!',
    porto_da_pedra: 'Palhaço Carequinha, paixão e orgulho de São Gonçalo. Tá certo ou não tá?',
    unidos_do_porto_da_pedra: 'Palhaço Carequinha, paixão e orgulho de São Gonçalo. Tá certo ou não tá?',
    cubango: 'Um banho de mar à fantasia',
    academicos_do_cubango: 'Um banho de mar à fantasia',
    imperio_da_tijuca: 'O tempo ruge, A Sapucaí é grande e o Império aplaude o Felomenal!',
    renascer_jacarepagua: 'Ibejís - Nas brincadeiras de criança: os orixás que viraram santos no Brasil',
    renascer_de_jacarepagua: 'Ibejís - Nas brincadeiras de criança: os orixás que viraram santos no Brasil',
    renascer: 'Ibejís - Nas brincadeiras de criança: os orixás que viraram santos no Brasil',
    inocentes: 'Cacá Diegues - Retratos de um Brasil em cena!',
    inocentes_de_belford_roxo: 'Cacá Diegues - Retratos de um Brasil em cena!',
    alegria_da_zona_sul: 'Ogum',
    alegria: 'Ogum',
    curicica: 'Corações Mamulengos',
    parque_curicica: 'Corações Mamulengos',
    uniao_do_parque_curicica: 'Corações Mamulengos',
    santa_cruz: 'Diz mata! Digo verde. A natureza veste a incerteza. E o amanhã?',
    academicos_de_santa_cruz: 'Diz mata! Digo verde. A natureza veste a incerteza. E o amanhã?',
    rocinha: 'Nova Roma é Brasil, Brasil é Rocinha!',
    academicos_da_rocinha: 'Nova Roma é Brasil, Brasil é Rocinha!',
    caprichosos_de_pilares: 'Tem gringo no samba!',
    caprichosos: 'Tem gringo no samba!',

    // Série Prata 2016
    academicos_do_sossego: 'O Circo do Menino Passarinho',
    sossego: 'O Circo do Menino Passarinho',
    tradicao: 'Clementina, cade você?',
    leao_de_nova_iguacu: 'Pas de Dance. Hoje tem festa no arraia!',
    em_cima_da_hora: 'Na rota das especiarias: O leva e traz de cheiros, as surpresas da nova terra!',
    arame_de_ricardo: 'No sassarico das vedetes, do brotinho e da madame; Sassaricando no meu Rio, levo a vida no Arame!',
    unidos_de_bangu: '60 anos de glórias. A Estrela Guia Bangu rumo à vitória!',
    bangu: '60 anos de glórias. A Estrela Guia Bangu rumo à vitória!',
    santa_marta: 'Santa Marta conta historia encantada dos brinquedos!',
    mocidade_unida_do_santa_marta: 'Santa Marta conta historia encantada dos brinquedos!',
    jacarezinho: 'Aha, Uhu! É festa do Jacarezinho: 50 anos de cultura, arte e alegria de uma comunidade!',
    unidos_do_jacarezinho: 'Aha, Uhu! É festa do Jacarezinho: 50 anos de cultura, arte e alegria de uma comunidade!',
    unidos_da_ponte: 'Africanidades - Do continente negro à pequena África... Nossa identidade cultural!',
    ponte: 'Africanidades - Do continente negro à pequena África... Nossa identidade cultural!',
    favo_de_acari: 'Os Deuses do Olimpo rasgam o céu do Rio de Janeiro na festa do esporte para brincar no Carnaval',
    cabucu: 'A festa é nossa e ninguém tasca! São 70 anos de Xou da Cabuçu no mundo mágico do carnaval!',
    unidos_do_cabucu: 'A festa é nossa e ninguém tasca! São 70 anos de Xou da Cabuçu no mundo mágico do carnaval!',
    engenho_da_rainha: 'Salve, Rainha!',
    academicos_do_engenho_da_rainha: 'Salve, Rainha!',
    uniao_de_jacarepagua: 'De grão em grão a galinha enche o papo!',
    unidos_de_lucas: 'Unidos de Lucas, 50 anos de glórias... Parabéns aos bambas e a força do samba!',
    arranco: 'Pelo Engenho de Dentro, de amores eu me Arranco!',
    unidos_das_vargens: 'A fala da favela para o mundo',

    // Série Bronze 2016
    vizinha_faladeira: 'Assim caminha a Humanidade!',
    coroado_jacarepagua: 'O Coroado canta e se encanta no faz de conta do Sítio do Picapau Amarelo!',
    arrastao_cascadura: 'O Arrastão anuncia: todo dia é dia de Cacique de Ramos!',
    siri_de_ramos: 'Do Reino das Yabás... As Candaces e as riqueza cultural do Brasil!',
    boca_de_siri: 'Do Reino das Yabás... As Candaces e as riqueza cultural do Brasil!',
    marica: 'Evolução da vida através da visão de Darwin',
    uniao_de_marica: 'Evolução da vida através da visão de Darwin',
    sereno_campo_grande: 'É fofoca, é fuxico: a Coruja abre o bico!',
    lins_imperial: 'Tudo isso é Brasil!',
    unidos_da_vila_kennedy: 'A Vila Kennedy na feira dessa gente festeira, afinal são 70 anos de Tradições Nordestinas!',
    vila_santa_tereza: 'Podem aplaudir, a Vila vai passar... São 60 anos de história para contar!',
    unidos_da_vila_santa_tereza: 'Podem aplaudir, a Vila vai passar... São 60 anos de história para contar!',
    mocidade_cidade_de_deus: 'E o maior barato! 50 anos da nossa própria história!',
    mocidade_unida_da_cidade_de_deus: 'E o maior barato! 50 anos da nossa própria história!',
    academicos_do_dende: 'Wandyr Trindade, sua estrela vira um sonho na Avenida!',
    abolicao: 'No encanto das águas, a Abolição lava a alma!',
    academicos_da_abolicao: 'No encanto das águas, a Abolição lava a alma!',
    rosa_de_ouro: 'Abaçaí - Prontos para a guerra!',
    // Grupo de Avaliação (5ª divisão) 2016
    flor_da_mina: 'Se Veste nas Sete Cores do Arco-íris para Oxumarê Passar...',
    vigario_geral: 'Maracanã-Guaçu e o Ninho dos Deuses!',
    academicos_de_vigario_geral: 'Maracanã-Guaçu e o Ninho dos Deuses!',
    imperio_da_uva: 'Nova Iguaçu, porque Te Amo',
    chatuba: 'A Saga de um Guerreiro, cujo Peito É Incrustado de Aço!',
    mocidade_de_inhauma: 'Optcha! Povo das Estrelas!',
    dificil_e_o_nome: 'IdeAlice - O Maravilhoso Mundo dos Sonhos!',
    unidos_de_cosmos: 'Sob o Brilho da Estrela, a Glória do Compositor!',
    villa_rica: 'Bahia: Canto, Encanto e Magias!',
    unidos_da_villa_rica: 'Bahia: Canto, Encanto e Magias!',
    alegria_do_vilar: 'Baixada Canta e Encanta, as Danças que a África nos Ensinou',
    matriz_de_sao_joao: 'Fluxo e Refluxo - A Diáspora Africana pelos Olhos de um Mensageiro entre Dois Mundos',
    unidos_de_manguinhos: 'Bebeto, o Rei do Suingue!',
    imperio_da_zona_oeste: 'Esquenta, Junto e Misturado: Xô Preconceito',
    gato_de_bonsucesso: 'Catcherê-Dominã - Lendas e Festas de Mãdubi',
    vicente_de_carvalho: 'A Negritude que Implorou Liberdade Hoje dita Moda',
    mocidade_de_vicente_de_carvalho: 'A Negritude que Implorou Liberdade Hoje dita Moda',
    // Grupo E (6ª divisão) 2016
    nacao_insulana: 'Na reação surge uma grande nação',
    tupy_bras_de_pina: 'Tânia Índio do Brasil, destaque da vida e do carnaval',
    imperio_ricardense: 'Meu lugar...',
    academicos_de_madureira: 'Viva eu sim, para alegria de vocês... pra ser Cubango não se conta até três',
    embalo_do_engenho_novo: 'Sandra de Sá, retratos e canções',
    boemios_de_inhauma: 'A guardiã dos amantes',
    unidos_do_cabral: 'Vento que venta cá, venta lá...',
    bohemios_da_cinelandia: 'Negro, a cor da vida',
    unidos_de_tres_coracoes: 'Sonho e Liberdade, Emoção em Duas Rodas',
    colibri_de_mesquita: 'Paralimpíadas - espírito em movimento',
    boi_da_ilha: 'Fúnlèfólorum - o grito de liberdade ecoou',
    delirio_da_zona_oeste: 'Paz, amor e esperança, o nosso carnaval faz a alegria das crianças',
    chora_na_rampa: 'Danças, ritmos e festas das regiões do meu Brasil',
    uniao_vaz_lobo: 'A Nobreza de uma Raça! Raiz, Coração e Alma'
  },
  2015: {
    // Grupo Especial 2015
    beija_flor: 'Um Griô conta a história: um olhar sobre a África e o despontar da Guiné Equatorial. Caminhemos sobre a trilha de nossa felicidade',
    beija_flor_de_nilopolis: 'Um Griô conta a história: um olhar sobre a África e o despontar da Guiné Equatorial. Caminhemos sobre a trilha de nossa felicidade',
    salgueiro: 'Do fundo do quintal, sabores e saberes na Sapucaí',
    academicos_do_salgueiro: 'Do fundo do quintal, sabores e saberes na Sapucaí',
    grande_rio: 'A Grande Rio é do Baralho!',
    academicos_do_grande_rio: 'A Grande Rio é do Baralho!',
    tijuca: 'Um conto marcado no tempo - O olhar suíço de Clóvis Bornay',
    unidos_da_tijuca: 'Um conto marcado no tempo - O olhar suíço de Clóvis Bornay',
    portela: 'ImaginaRio, 450 janeiros de uma cidade surreal',
    imperatriz: 'Axé Nkenda – Um ritual de liberdade – E que voz da liberdade seja sempre a nossa voz',
    imperatriz_leopoldinense: 'Axé Nkenda – Um ritual de liberdade – E que voz da liberdade seja sempre a nossa voz',
    mocidade: 'Se o mundo fosse acabar, me diz o que você faria se só lhe restasse um dia?',
    mocidade_independente: 'Se o mundo fosse acabar, me diz o que você faria se só lhe restasse um dia?',
    mocidade_independente_de_padre_miguel: 'Se o mundo fosse acabar, me diz o que você faria se só lhe restasse um dia?',
    sao_clemente: 'A incrível história do homem que só tinha medo da Matinta Pereira, da Tocandira e da Onça Pé de Boi!',
    uniao_da_ilha: 'Beleza pura?',
    ilha: 'Beleza pura?',
    mangueira: 'Agora chegou a vez vou cantar: mulher de Mangueira, mulher brasileira em primeiro lugar!',
    estacao_primeira_de_mangueira: 'Agora chegou a vez vou cantar: mulher de Mangueira, mulher brasileira em primeiro lugar!',
    vila_isabel: 'O maestro brasileiro está na terra de Noel, a partitura é azul e branco, da nossa Vila Isabel',
    unidos_de_vila_isabel: 'O maestro brasileiro está na terra de Noel, a partitura é azul e branco, da nossa Vila Isabel',
    viradouro: 'Nas veias do Brasil, é a Viradouro em um dia de graça!',
    unidos_do_viradouro: 'Nas veias do Brasil, é a Viradouro em um dia de graça!',

    // Série Ouro 2015
    estacio_de_sa: 'De braços abertos, de janeiro à janeiro. Sorrio, sou Rio, sou Estácio de Sá!',
    estacio: 'De braços abertos, de janeiro à janeiro. Sorrio, sou Rio, sou Estácio de Sá!',
    unidos_padre_miguel: 'O cavaleiro armorial mandacariza o Carnaval',
    padre_miguel: 'O cavaleiro armorial mandacariza o Carnaval',
    imperio_serrano: 'Poema aos peregrinos da fé!',
    cubango: 'Cubango, a realeza africana de Niterói!',
    academicos_do_cubango: 'Cubango, a realeza africana de Niterói!',
    tuiuti: 'Curumim chama Cunhantã que eu vou contar...',
    paraiso_do_tuiuti: 'Curumim chama Cunhantã que eu vou contar...',
    imperio_da_tijuca: 'O Império nas águas doces de Oxum',
    caprichosos_de_pilares: 'Na minha mão é mais barato!',
    caprichosos: 'Na minha mão é mais barato!',
    inocentes: 'Nelson Sargento - Samba, inocente pé no chão!',
    inocentes_de_belford_roxo: 'Nelson Sargento - Samba, inocente pé no chão!',
    renascer_jacarepagua: 'Candeia! Manifesto ao povo em forma de arte!',
    renascer_de_jacarepagua: 'Candeia! Manifesto ao povo em forma de arte!',
    renascer: 'Candeia! Manifesto ao povo em forma de arte!',
    santa_cruz: 'Um pequeno menino se tonou um Grande Otelo!',
    academicos_de_santa_cruz: 'Um pequeno menino se tonou um Grande Otelo!',
    porto_da_pedra: 'Há uma luz que nunca se apaga!',
    unidos_do_porto_da_pedra: 'Há uma luz que nunca se apaga!',
    curicica: 'Os três tenores... do samba!',
    parque_curicica: 'Os três tenores... do samba!',
    uniao_do_parque_curicica: 'Os três tenores... do samba!',
    alegria_da_zona_sul: 'Kari’Oka',
    alegria: 'Kari’Oka',
    unidos_de_bangu: 'Imperium',
    bangu: 'Imperium',
    em_cima_da_hora: 'No coração da cidade, uma história das Mil e Uma Noites: O Rio das Arábias',

    // Série Prata 2015
    rocinha: 'Borboleteando nos destinos da vida! O que te desafia te transforma!',
    academicos_da_rocinha: 'Borboleteando nos destinos da vida! O que te desafia te transforma!',
    jacarezinho: 'Pirilampos – Uma lenda Curumim!',
    unidos_do_jacarezinho: 'Pirilampos – Uma lenda Curumim!',
    uniao_de_jacarepagua: 'Da Corte de Obatalá à terra dos Tupinambas!',
    tradicao: 'Nhá Chica: a beata negra e guerreira do Brasil!',
    santa_marta: 'O dia que o povo tomar a rua será carnaval!',
    mocidade_unida_do_santa_marta: 'O dia que o povo tomar a rua será carnaval!',
    arranco: 'Oh! Que saudades que eu tenho!',
    unidos_de_lucas: 'Em busca do destino!',
    arame_de_ricardo: 'Tá de brincadeira?',
    academicos_do_sossego: 'Banananás - O encontro da Rainha Mariola Banana Pacova do Congo e d’Angola com o Rei Amazônico Ananás Ibá-Cachi, da Corte dos Abacaxis de Serpa',
    sossego: 'Banananás - O encontro da Rainha Mariola Banana Pacova do Congo e d’Angola com o Rei Amazônico Ananás Ibá-Cachi, da Corte dos Abacaxis de Serpa',
    engenho_da_rainha: 'Ojuobá: O vencedor se ergue além da dor!',
    academicos_do_engenho_da_rainha: 'Ojuobá: O vencedor se ergue além da dor!',
    unidos_da_ponte: 'O rei da mata pede passagem - São Sebastião, nosso padroeiro. Da Ponte e do Rio de Janeiro',
    ponte: 'O rei da mata pede passagem - São Sebastião, nosso padroeiro. Da Ponte e do Rio de Janeiro',
    cabucu: 'Nossa senhora Aparecida – O Milagre!',
    unidos_do_cabucu: 'Nossa senhora Aparecida – O Milagre!',
    favo_de_acari: 'Favo de Acari apresenta: Ceasa, 40 anos de história a serviço do povo!',
    sereno_campo_grande: 'De azul e branco a Coruja pinta o sete na Avenida!',
    vila_santa_tereza: 'Aquarela negra de Debret',
    rosa_de_ouro: 'Maquiagem: A arte da transformação!',
    unidos_da_vila_kennedy: 'Saçaricando por aí a Vedete escolheu seu paraíso: Piraí',
    abolicao: 'E assim se descobriu o Rio de Janeiro do Brasil!',

    // Série Bronze 2015
    leao_de_nova_iguacu: 'Da força de Zumbi à raça de Mandela!',
    unidos_das_vargens: 'Sertão carioca. O Rio para além do redentor!',
    lins_imperial: 'Do Brasil para o mundo, Nosso Axé: Erva Guiné!!!',
    imperio_rubro_negro: 'Sou Praça Seca, sou feliz!',
    arrastao_cascadura: 'Arrastando as alegrias, mostrando as máscaras na folia!',
    academicos_do_dende: 'A ginga da Rainha',
    mocidade_cidade_de_deus: 'Cidade de Deus conta e canta a lenda da noite!',
    mocidade_unida_da_cidade_de_deus: 'Cidade de Deus conta e canta a lenda da noite!',
    siri_de_ramos: 'Da praia de Maria Angu ao Piscinão de Ramos!',
    boca_de_siri: 'Da praia de Maria Angu ao Piscinão de Ramos!',
    unidos_de_manguinhos: 'A festa do negro soberano!',
    dificil_e_o_nome: 'Difícil é o Nome entrou na roda para brincar!',
    villa_rica: 'Sou criança outra vez',
    unidos_da_villa_rica: 'Sou criança outra vez',
    vicente_de_carvalho: 'Karajás, o povo das águas claras!',
    mocidade_de_vicente_de_carvalho: 'Karajás, o povo das águas claras!',
    // Grupo de Avaliação (5ª divisão) 2015
    vizinha_faladeira: 'Aqui onde nada tinha - Quem a esse Porto vinha dava de cara com a Vizinha - Agora no Novo Porto!',
    coroado_jacarepagua: 'Do sonho à realidade. O circo Coroado chegou!',
    matriz_de_sao_joao: 'Sou negro, sou raiz, sou raça, sou Matriz!',
    unidos_de_cosmos: 'Cosmos no meu coração!',
    amarelinho: 'Gentileza: profeta, poeta, gênio e louco todo mundo tem um pouco!',
    gato_de_bonsucesso: '450 anos do Rio de Janeiro',
    vigario_geral: 'Aos olhos do Redentor a delícia de ser Carioca!',
    academicos_de_vigario_geral: 'Aos olhos do Redentor a delícia de ser Carioca!',
    mocidade_de_inhauma: 'Vem brincar de boi!',
    chatuba: 'A Chatuba canta, dança e se encanta na cultura nordestina!',
    flor_da_mina: 'Os Bandeirantes e as pedras verdes',
    unidos_anil: 'De noite ou de dia, 450 anos de alegria',
    boi_da_ilha: 'Pedimos licença para apresentar 50 anos do Boi da poesia!',
    // Grupo E (6ª divisão) 2015
    imperio_da_uva: 'Sou Trabalhador, Sou Guerreiro, Minha Alma É Feita de Sonhos',
    alegria_do_vilar: 'Os Quatro Filhos de Numiá',
    colibri_de_mesquita: 'Tá na Mesa, que Beleza a Culinária Brasileira!',
    chora_na_rampa: 'Soberania Africana',
    delirio_da_zona_oeste: 'A Fantástica Fábrica dos Sonhos. Um Delírio da Zona Oeste',
    tupy_bras_de_pina: 'Mistérios das Matas com Ossam, Ossanha e Oxóssi',
    unidos_do_cabral: 'O Grande Vencedor Se Ergue Além da Dor...',
    academicos_de_madureira: 'Vou Comprar, Vou Sambar, Saravá! Do Jongo à Capoeira, chegou Madureira!',
    samba_e_nosso: 'Samba é Nosso Conta a Diáspora no Brasil - A Criação do Candomblé'
  },
  2014: {
    // Grupo Especial 2014
    tijuca: 'Acelera, Tijuca',
    unidos_da_tijuca: 'Acelera, Tijuca',
    salgueiro: 'Gaia - A vida em nossas mãos',
    academicos_do_salgueiro: 'Gaia - A vida em nossas mãos',
    portela: 'Um Rio de mar a mar: do Valongo à Glória de São Sebastião',
    uniao_da_ilha: 'É brinquedo, é brincadeira: a Ilha vai levantar poeira!',
    ilha: 'É brinquedo, é brincadeira: a Ilha vai levantar poeira!',
    imperatriz: 'Arthur X - O reino do Galinho de Ouro na corte da Imperatriz',
    imperatriz_leopoldinense: 'Arthur X - O reino do Galinho de Ouro na corte da Imperatriz',
    grande_rio: 'Verdes olhos de Maysa sobre o mar, no caminho: Maricá',
    academicos_do_grande_rio: 'Verdes olhos de Maysa sobre o mar, no caminho: Maricá',
    beija_flor: 'O astro iluminado da comunicação brasileira',
    beija_flor_de_nilopolis: 'O astro iluminado da comunicação brasileira',
    mangueira: 'A festança brasileira cai no samba da Mangueira',
    estacao_primeira_de_mangueira: 'A festança brasileira cai no samba da Mangueira',
    mocidade: 'Pernambucópolis',
    mocidade_independente: 'Pernambucópolis',
    mocidade_independente_de_padre_miguel: 'Pernambucópolis',
    vila_isabel: 'Retratos de um Brasil plural',
    unidos_de_vila_isabel: 'Retratos de um Brasil plural',
    sao_clemente: 'Favela',
    imperio_da_tijuca: 'Batuk',

    // Série Ouro 2014
    viradouro: 'Sou a terra de Ismael. Guanabaran vou cruzar, para você tiro o chapéu, Rio eu vim te abraçar',
    unidos_do_viradouro: 'Sou a terra de Ismael. Guanabaran vou cruzar, para você tiro o chapéu, Rio eu vim te abraçar',
    estacio_de_sa: 'Um Rio à beira-mar: ventos do passado em direção ao futuro!',
    estacio: 'Um Rio à beira-mar: ventos do passado em direção ao futuro!',
    unidos_padre_miguel: 'Decifra-me ou te devoro: enigmas da vida!',
    padre_miguel: 'Decifra-me ou te devoro: enigmas da vida!',
    porto_da_pedra: 'Majestades do Samba: os defensores do meu pavilhão!',
    unidos_do_porto_da_pedra: 'Majestades do Samba: os defensores do meu pavilhão!',
    cubango: 'Continente Negro - uma epopeia africana',
    academicos_do_cubango: 'Continente Negro - uma epopeia africana',
    imperio_serrano: 'Angra com os Reis',
    curicica: 'Na garrafa, no barril, salve a cachaça, patrimônio cultural do Brasil',
    parque_curicica: 'Na garrafa, no barril, salve a cachaça, patrimônio cultural do Brasil',
    uniao_do_parque_curicica: 'Na garrafa, no barril, salve a cachaça, patrimônio cultural do Brasil',
    tuiuti: 'Kizomba - A festa da raça',
    paraiso_do_tuiuti: 'Kizomba - A festa da raça',
    caprichosos_de_pilares: 'Dos malandros e das madames: Lapa, a estrela da noite carioca',
    caprichosos: 'Dos malandros e das madames: Lapa, a estrela da noite carioca',
    inocentes: 'O triunfo da América - o canto lírico de Joaquina Lapinha',
    inocentes_de_belford_roxo: 'O triunfo da América - o canto lírico de Joaquina Lapinha',
    renascer_jacarepagua: 'Olhar caricato. Simplesmente, Lan!',
    renascer_de_jacarepagua: 'Olhar caricato. Simplesmente, Lan!',
    renascer: 'Olhar caricato. Simplesmente, Lan!',
    santa_cruz: 'Do toque do criador à cidade saudável do Brasil – Jundiaí, uma referência nacional',
    academicos_de_santa_cruz: 'Do toque do criador à cidade saudável do Brasil – Jundiaí, uma referência nacional',
    em_cima_da_hora: 'Os Sertões',
    alegria_da_zona_sul: 'Sacopenapã',
    alegria: 'Sacopenapã',
    uniao_de_jacarepagua: 'Os Iorubás - A história do povo nagô',
    jacarepagua: 'Os Iorubás - A história do povo nagô',
    rocinha: 'Do paraíso sonhado um sonho realizado...',
    academicos_da_rocinha: 'Do paraíso sonhado um sonho realizado...',
    tradicao: 'Sonhar com Rei dá Leão!',

    // Série Prata 2014
    unidos_de_bangu: 'Eternamente Bangu',
    bangu: 'Eternamente Bangu',
    cabucu: 'Tire Sua Mordaça do Caminho... Que Eu Quero Gritar a Minha Cor...',
    unidos_do_cabucu: 'Tire Sua Mordaça do Caminho... Que Eu Quero Gritar a Minha Cor...',
    favo_de_acari: 'Amebras, 15 Anos Transformando Vidas Através da Qualificação no Carnaval',
    engenho_da_rainha: 'Do Velho Brejo, a Cidade do Amor... Belford Roxo, Rumo a Um Futuro Promissor!',
    academicos_do_engenho_da_rainha: 'Do Velho Brejo, a Cidade do Amor... Belford Roxo, Rumo a Um Futuro Promissor!',
    academicos_do_sossego: 'Pernambucando',
    sossego: 'Pernambucando',
    sereno_campo_grande: 'Bahia - Negra Alquimia do Brasil',
    arranco: 'Aqua Vitae, Ignis Dei! Água da Vida, Fogo de Deus....São Lourenço Nosso Guia!',
    jacarezinho: 'Africanidades',
    unidos_do_jacarezinho: 'Africanidades',
    vila_santa_tereza: 'Ururaí',
    unidos_da_ponte: 'Minha História É Você, Nossa Paixão É Por Ti: São João de Meriti',
    ponte: 'Minha História É Você, Nossa Paixão É Por Ti: São João de Meriti',
    unidos_de_lucas: 'Missicofe, Missicofe, Dari, Dari...',
    unidos_da_vila_kennedy: 'Sob a Luz de Tupã, o Raiar da Criação',
    imperio_rubro_negro: 'As Vozes da Nação',

    // Série Bronze 2014
    santa_marta: 'Na hora em que o sol se esconde',
    mocidade_unida_do_santa_marta: 'Na hora em que o sol se esconde',
    arame_de_ricardo: "Let's Go Arame! ... Uma viagem pelos anos 80",
    rosa_de_ouro: 'Gosto de não gostar: conflito em confrontos',
    abolicao: 'Brilhando com toda raça, Abolição aos povos abraça! A origem das raças - A lenda colombiana',
    academicos_da_abolicao: 'Brilhando com toda raça, Abolição aos povos abraça! A origem das raças - A lenda colombiana',
    vicente_de_carvalho: 'O orgulho negro de Luiza Mahin e seus tambores de crioula',
    mocidade_de_vicente_de_carvalho: 'O orgulho negro de Luiza Mahin e seus tambores de crioula',
    villa_rica: 'Folia para pular brasileira',
    unidos_da_villa_rica: 'Folia para pular brasileira',
    dificil_e_o_nome: 'Raio de Luz para os negros – os tambores africanos clamam os orixás a liberdade',
    leao_de_nova_iguacu: 'Quero ver quem não vai se embalar... Babi Cruz, a verdadeira majestade da passarela!',
    siri_de_ramos: 'Tem futebol no país do Carnaval!',
    boca_de_siri: 'Tem futebol no país do Carnaval!',
    mocidade_cidade_de_deus: 'Façam suas apostas: esse jogo vai mudar seu destino!',
    mocidade_unida_da_cidade_de_deus: 'Façam suas apostas: esse jogo vai mudar seu destino!',
    academicos_do_dende: 'Nosso samba tem história, nossa escola é de samba!',
    boi_da_ilha: 'Um pierrot apaixonado, deixa essa paixão preencher seu coração',
    // Grupo de Avaliação (5ª divisão) 2014
    unidos_das_vargens: 'Mar: Horizonte de Todos, Poema da Vida',
    lins_imperial: 'Tenha Fé!',
    unidos_de_manguinhos: 'Unidos da Tijuca... Não é Segredo Eu Amar Você!',
    arrastao_cascadura: 'As Rainhas do Rádio Dão a Voz na Intendente',
    unidos_de_cosmos: 'Em Mangaratiba Tem Madeira de Lei, Um Compromisso com Todos',
    unidos_anil: 'Índios, Brancos e Negros - Miscigenação Raça Brasil!',
    amarelinho: 'Irajá de Cabo a Rabo',
    vigario_geral: 'A Mais Doce Maravilha do Rio: Pão de Açúcar',
    academicos_de_vigario_geral: 'A Mais Doce Maravilha do Rio: Pão de Açúcar',
    matriz_de_sao_joao: 'Sou o Carnaval de Outrora! Sou Folião! Sou Confete e Serpentina! Sou Matriz de São João!',
    chatuba: 'Chatuba Apresenta: As Marchinhas que Encantaram a Guanabara',
    gato_de_bonsucesso: 'O Gato de Bonsucesso Pinta na Intendente com as Cores de Caribé!',
    mocidade_de_inhauma: 'De Mucama à Sinhá. Taí Essa Nega Fulô'
  },
  2013: {
    // Grupo Especial 2013
    vila_isabel: 'A Vila canta o Brasil celeiro do mundo - Água no feijão que chegou mais um...',
    unidos_de_vila_isabel: 'A Vila canta o Brasil celeiro do mundo - Água no feijão que chegou mais um...',
    beija_flor: 'Amigo fiel - Do cavalo do amanhecer ao Mangalarga Marchador',
    beija_flor_de_nilopolis: 'Amigo fiel - Do cavalo do amanhecer ao Mangalarga Marchador',
    tijuca: 'Desceu num raio, é trovoada! O Deus Thor pede passagem pra mostrar nessa viagem a Alemanha encantada',
    unidos_da_tijuca: 'Desceu num raio, é trovoada! O Deus Thor pede passagem pra mostrar nessa viagem a Alemanha encantada',
    imperatriz: 'Pará - O Muiraquitã do Brasil - Sob a nudez forte da verdade, o manto diáfano da fantasia',
    imperatriz_leopoldinense: 'Pará - O Muiraquitã do Brasil - Sob a nudez forte da verdade, o manto diáfano da fantasia',
    salgueiro: 'Fama',
    academicos_do_salgueiro: 'Fama',
    grande_rio: 'Amo o Rio e vou à luta... Ouro negro sem disputa!',
    academicos_do_grande_rio: 'Amo o Rio e vou à luta... Ouro negro sem disputa!',
    portela: 'Madureira... Onde o meu coração se deixou levar',
    mangueira: 'Cuiabá: Um paraíso no centro da América',
    estacao_primeira_de_mangueira: 'Cuiabá: Um paraíso no centro da América',
    uniao_da_ilha: 'Vinicius, no plural. Paixão, poesia e carnaval',
    ilha: 'Vinicius, no plural. Paixão, poesia e carnaval',
    sao_clemente: 'Horário nobre (das 8 ou das 9, é sempre 10!)',
    mocidade: 'Eu vou de Mocidade com samba e Rock in Rio - Por um mundo melhor',
    mocidade_independente: 'Eu vou de Mocidade com samba e Rock in Rio - Por um mundo melhor',
    mocidade_independente_de_padre_miguel: 'Eu vou de Mocidade com samba e Rock in Rio - Por um mundo melhor',
    inocentes: 'As sete confluências do Rio Han - 50 anos de imigração da Coreia do Sul no Brasil',
    inocentes_de_belford_roxo: 'As sete confluências do Rio Han - 50 anos de imigração da Coreia do Sul no Brasil',

    // Série Ouro 2013
    imperio_da_tijuca: 'Negra, pérola mulher',
    viradouro: 'Nem melhor nem pior, que não sai da minha mente. Inspiração para o meu samba, eu também sou diferente!',
    unidos_do_viradouro: 'Nem melhor nem pior, que não sai da minha mente. Inspiração para o meu samba, eu também sou diferente!',
    imperio_serrano: 'Caxambu - O milagre das águas na fonte do samba',
    estacio_de_sa: 'Rildo Hora: A ópera de um menino... O toque do realejo rege o seu destino!',
    estacio: 'Rildo Hora: A ópera de um menino... O toque do realejo rege o seu destino!',
    rocinha: 'Mistura de sabores e raças: uma feijoada à brasileira',
    academicos_da_rocinha: 'Mistura de sabores e raças: uma feijoada à brasileira',
    caprichosos_de_pilares: 'Fanatismo... Enigma da mente humana',
    caprichosos: 'Fanatismo... Enigma da mente humana',
    unidos_padre_miguel: 'O reencontro entre o céu e a terra no reino de Aláàfin Óyo',
    padre_miguel: 'O reencontro entre o céu e a terra no reino de Aláàfin Óyo',
    renascer_jacarepagua: 'Rio, uma viagem alucinante',
    renascer_de_jacarepagua: 'Rio, uma viagem alucinante',
    renascer: 'Rio, uma viagem alucinante',
    porto_da_pedra: 'Me digas o que calças e eu te direis quem és!',
    unidos_do_porto_da_pedra: 'Me digas o que calças e eu te direis quem és!',
    santa_cruz: 'O dragão do mar e a lenda do Ceará',
    academicos_de_santa_cruz: 'O dragão do mar e a lenda do Ceará',
    cubango: 'Teimosias da imaginação',
    academicos_do_cubango: 'Teimosias da imaginação',
    curicica: 'Quando o samba era samba',
    parque_curicica: 'Quando o samba era samba',
    uniao_do_parque_curicica: 'Quando o samba era samba',
    tuiuti: 'Ao mestre do riso com carinho: as caras do Brasil',
    paraiso_do_tuiuti: 'Ao mestre do riso com carinho: as caras do Brasil',
    alegria_da_zona_sul: 'Quem não chora, não mama...',
    alegria: 'Quem não chora, não mama...',
    uniao_de_jacarepagua: 'Dos Barões do café à cidade universitária. Vassouras, ouro verde do Brasil!',
    jacarepagua: 'Dos Barões do café à cidade universitária. Vassouras, ouro verde do Brasil!',
    tradicao: 'Das maravilhas do mar, fez-se o esplendor de uma noite',
    sereno_campo_grande: 'Na busca da paz, equilíbrio e harmonia. Bem aventurados sejam os que ouvem a voz de Deus!',
    sereno_de_campo_grande: 'Na busca da paz, equilíbrio e harmonia. Bem aventurados sejam os que ouvem a voz de Deus!',
    sereno: 'Na busca da paz, equilíbrio e harmonia. Bem aventurados sejam os que ouvem a voz de Deus!',
    jacarezinho: 'Puxador, não. Intérprete! Por Mestre Jamelão!',
    unidos_do_jacarezinho: 'Puxador, não. Intérprete! Por Mestre Jamelão!',
    vila_santa_tereza: 'Axé - No caminho das águas sagradas',
    unidos_da_vila_santa_tereza: 'Axé - No caminho das águas sagradas',

    // Série Prata 2013
    em_cima_da_hora: 'Além do Espelho, João Nogueira de Todos os Sambas',
    arranco: 'Boca de Cena',
    arranco_do_engenho_de_dentro: 'Boca de Cena',
    imperio_da_praca_seca: 'Valei-me Jorge!',
    praca_seca: 'Valei-me Jorge!',
    favo_de_acari: 'Muito Prazer! Sou Acari em Verde, Rosa e Ouro. E a Favo Faz a Festa na Intendente!',
    coracoes_unidos_do_favo_de_acari: 'Muito Prazer! Sou Acari em Verde, Rosa e Ouro. E a Favo Faz a Festa na Intendente!',
    academicos_do_sossego: 'De Luiza D’Oyá a Carmem Miranda. O que é que a Baiana Tem?',
    sossego: 'De Luiza D’Oyá a Carmem Miranda. O que é que a Baiana Tem?',
    unidos_de_lucas: 'Livros de História Infantil - Páginas Recheadas de Fantasias, Sonhos e Imaginações. Uma Viagem na Intendente Magalhães',
    unidos_da_vila_kennedy: 'Brincadeiras de Criança',
    vila_kennedy: 'Brincadeiras de Criança',
    unidos_da_ponte: 'É Carnaval!',
    ponte: 'É Carnaval!',
    villa_rica: 'Em Busca da Felicidade',
    unidos_da_villa_rica: 'Em Busca da Felicidade',
    dificil_e_o_nome: 'Rio de Janeiro, o Filme',
    rosa_de_ouro: 'Sou Rosa, Sou de Ouro!',
    boi_da_ilha: 'África, o Esplendor das Máscaras. Magia, Encanto e Sedução na Festa da Folia!',
    boi_da_ilha_do_governador: 'África, o Esplendor das Máscaras. Magia, Encanto e Sedução na Festa da Folia!',
    vicente_de_carvalho: 'Cora, Coração, Coralina',
    mocidade_de_vicente_de_carvalho: 'Cora, Coração, Coralina',
    // Série Bronze 2013
    cabucu: 'O mestre-sala dos mares',
    unidos_do_cabucu: 'O mestre-sala dos mares',
    unidos_de_bangu: 'Nas lembranças da infância, um carnaval de esperança',
    bangu: 'Nas lembranças da infância, um carnaval de esperança',
    engenho_da_rainha: 'Do rei do black music... A rainha da massa funkeira... Verônica Costa, sofrida mas guerreira',
    academicos_do_engenho_da_rainha: 'Do rei do black music... A rainha da massa funkeira... Verônica Costa, sofrida mas guerreira',
    mocidade_cidade_de_deus: 'Assombrações dos sete mares - O navio fantasma',
    mocidade_unida_da_cidade_de_deus: 'Assombrações dos sete mares - O navio fantasma',
    academicos_do_dende: 'Pode chegar freguesa! O Dendê mostra a cultura e alegria da feira!',
    siri_de_ramos: 'Brasil, território Xingu',
    boca_de_siri: 'Brasil, território Xingu',
    abolicao: 'Sou negro, sou raça, sou vida... Sou Abolição',
    academicos_da_abolicao: 'Sou negro, sou raça, sou vida... Sou Abolição',
    vigario_geral: 'Vigário te convida a ser criança novamente. Vem brincar com a gente na Intendente!',
    academicos_de_vigario_geral: 'Vigário te convida a ser criança novamente. Vem brincar com a gente na Intendente!',
    arrastao_cascadura: 'E com vocês: o palhaço a desfilar',
    arrastao_de_cascadura: 'E com vocês: o palhaço a desfilar',
    lins_imperial: 'Por um lugar ao sol',
    gato_de_bonsucesso: 'Gato malandro sonha mas não engole mosca',
    amarelinho: 'Caramuru',
    coracoes_unidos_do_amarelinho: 'Caramuru',
    // Grupo de Avaliação (5ª divisão) 2013
    santa_marta: 'Dona Marta Mexe o Caldeirão da Pantera',
    mocidade_unida_do_santa_marta: 'Dona Marta Mexe o Caldeirão da Pantera',
    leao_de_nova_iguacu: 'Filho de Mestre... Mestre Andrezinho É a Eterna Estrela do Samba',
    arame_de_ricardo: 'Do Meu Nordeste ao seu Agreste, Hoje Sou Cabra da Peste!',
    unidos_de_cosmos: 'Rosele Nicolau Brilha no Cosmos: A Eterna Estrela da Zona Oeste!',
    matriz_de_sao_joao: 'Corcovado, Matriz Embarca Neste Trem!',
    unidos_de_manguinhos: "De 'Repente' Manguinhos",
    unidos_anil: 'Tem Gente Bamba... Na Casa do Samba',
    chatuba: 'Cabaret Chatuba',
    mocidade_de_inhauma: 'Lembranças da Cinematografia Infantil. Inhaúma o Filme!',
    vizinha_faladeira: 'O Brasil Está em Festa. A Visão da Pioneira!',
    flor_da_mina: 'Flor da Mina, Cinco Décadas de Histórias Numa Trajetória Cheia de Glórias...',
    tradicao_barreirense: 'Sertão Carioca, Sua História, Comércio e Cultura'
  },
  2012: {
    // Grupo Especial 2012
    tijuca: 'O dia em que toda a realeza desembarcou na Avenida para coroar o Rei Luiz do Sertão',
    unidos_da_tijuca: 'O dia em que toda a realeza desembarcou na Avenida para coroar o Rei Luiz do Sertão',
    salgueiro: 'Cordel branco e encarnado',
    academicos_do_salgueiro: 'Cordel branco e encarnado',
    vila_isabel: 'Você semba lá... Que eu sambo cá! O canto livre de Angola',
    unidos_de_vila_isabel: 'Você semba lá... Que eu sambo cá! O canto livre de Angola',
    beija_flor: 'São Luís - o poema encantado do Maranhão',
    beija_flor_de_nilopolis: 'São Luís - o poema encantado do Maranhão',
    grande_rio: 'Eu acredito em você. E você? - Histórias de superação',
    academicos_do_grande_rio: 'Eu acredito em você. E você? - Histórias de superação',
    portela: '...E o povo na rua cantando. É feito uma reza, um ritual...',
    mangueira: 'Vou festejar! Sou Cacique, sou Mangueira!',
    estacao_primeira_de_mangueira: 'Vou festejar! Sou Cacique, sou Mangueira!',
    uniao_da_ilha: 'De Londres ao Rio: Era uma vez... uma Ilha...',
    ilha: 'De Londres ao Rio: Era uma vez... uma Ilha...',
    mocidade: 'Por ti, Portinari, rompendo a tela, a realidade',
    mocidade_independente: 'Por ti, Portinari, rompendo a tela, a realidade',
    mocidade_independente_de_padre_miguel: 'Por ti, Portinari, rompendo a tela, a realidade',
    imperatriz: 'Jorge, Amado Jorge',
    imperatriz_leopoldinense: 'Jorge, Amado Jorge',
    sao_clemente: 'Uma aventura musical na Sapucaí',
    porto_da_pedra: 'Da seiva materna ao equilíbrio da vida',
    unidos_do_porto_da_pedra: 'Da seiva materna ao equilíbrio da vida',
    renascer_jacarepagua: 'Romero Britto, o artista da alegria dá o tom na folia',
    renascer_de_jacarepagua: 'Romero Britto, o artista da alegria dá o tom na folia',
    renascer: 'Romero Britto, o artista da alegria dá o tom na folia',

    // Série Ouro 2012
    inocentes: 'Corumbá – Ópera Tupi Guaikuru',
    inocentes_de_belford_roxo: 'Corumbá – Ópera Tupi Guaikuru',
    imperio_serrano: 'Dona Ivone Lara: O enredo do meu samba',
    imperio_da_tijuca: 'Utopias - viagens aos confins da imaginação',
    cubango: 'Barão de Mauá — Sonho de um Brasil moderno',
    academicos_do_cubango: 'Barão de Mauá — Sonho de um Brasil moderno',
    viradouro: 'A vida como ela é, bonitinha, mas ordinária... Assim falou Nelson Rodrigues',
    unidos_do_viradouro: 'A vida como ela é, bonitinha, mas ordinária... Assim falou Nelson Rodrigues',
    santa_cruz: 'Nas ondas do rádio... Acorda Brasil para escutar! O show do Antônio Carlos está no ar!',
    academicos_de_santa_cruz: 'Nas ondas do rádio... Acorda Brasil para escutar! O show do Antônio Carlos está no ar!',
    estacio_de_sa: 'Luma de Oliveira: coração de um país em festa!',
    estacio: 'Luma de Oliveira: coração de um país em festa!',
    rocinha: 'Vou colocar teu nome na praça',
    academicos_da_rocinha: 'Vou colocar teu nome na praça',
    tuiuti: 'Clara Nunes - A tal mineira',
    paraiso_do_tuiuti: 'Clara Nunes - A tal mineira',

    // Série Prata 2012
    caprichosos_de_pilares: 'A Caprichosos Faz o Seu Papel... Levanta, Sacode a Poeira e Dá a Volta por Cima!',
    caprichosos: 'A Caprichosos Faz o Seu Papel... Levanta, Sacode a Poeira e Dá a Volta por Cima!',
    alegria_da_zona_sul: 'Os Saltimbancos',
    alegria: 'Os Saltimbancos',
    unidos_padre_miguel: 'Arte - Um Universo Fascinante',
    padre_miguel: 'Arte - Um Universo Fascinante',
    sereno_campo_grande: 'Mistérios e Magia no Sereno da Noite',
    sereno_de_campo_grande: 'Mistérios e Magia no Sereno da Noite',
    sereno: 'Mistérios e Magia no Sereno da Noite',
    tradicao: 'Ziraldo: Páginas da Vida de Um Maluco Genial!',
    curicica: 'As Cartas não Mentem Jamais!',
    parque_curicica: 'As Cartas não Mentem Jamais!',
    uniao_do_parque_curicica: 'As Cartas não Mentem Jamais!',
    vila_santa_tereza: 'A Vila na Magia dos Brinquedos',
    unidos_da_vila_santa_tereza: 'A Vila na Magia dos Brinquedos',
    uniao_de_jacarepagua: 'O Pequeno Grande Rei',
    jacarepagua: 'O Pequeno Grande Rei',
    vicente_de_carvalho: 'Caruarú, a Princesinha do Nordeste!',
    mocidade_de_vicente_de_carvalho: 'Caruarú, a Princesinha do Nordeste!',
    dificil_e_o_nome: 'Flor de Lis - Símbolo Universal! Hoje se Faz Presente no Nosso Carnaval!',
    arranco: 'Nasceu, Balançou, Dançou!',
    arranco_do_engenho_de_dentro: 'Nasceu, Balançou, Dançou!',

    // Série Bronze 2012
    jacarezinho: 'O samba agoniza mas não morre. Nelson Sargento da Mangueira e também do Jacaré!',
    unidos_do_jacarezinho: 'O samba agoniza mas não morre. Nelson Sargento da Mangueira e também do Jacaré!',
    villa_rica: 'Do reino do Sol ao bairro imperial - Feira de São Cristóvão: o Nordeste é aqui!',
    unidos_da_villa_rica: 'Do reino do Sol ao bairro imperial - Feira de São Cristóvão: o Nordeste é aqui!',
    unidos_da_vila_kennedy: 'Vila Kennedy conta e canta os mistérios e lendas do arco–íris',
    vila_kennedy: 'Vila Kennedy conta e canta os mistérios e lendas do arco–íris',
    em_cima_da_hora: 'Simplesmente... Amor',
    imperio_da_praca_seca: 'Os grandes Impérios!',
    praca_seca: 'Os grandes Impérios!',
    academicos_do_sossego: 'Tupã, o soberano Guarani e a encantadora floresta da magia',
    sossego: 'Tupã, o soberano Guarani e a encantadora floresta da magia',
    favo_de_acari: 'A criação do mundo, através dos deuses da mitologia grega',
    coracoes_unidos_do_favo_de_acari: 'A criação do mundo, através dos deuses da mitologia grega',
    unidos_da_ponte: 'Vida que te Quero Viva',
    ponte: 'Vida que te Quero Viva',
    rosa_de_ouro: 'Itatiaia - Paraíso turístico e cultural',
    boi_da_ilha: 'Fim - Recomeço divino. Até quando?',
    boi_da_ilha_do_governador: 'Fim - Recomeço divino. Até quando?',
    arrastao_cascadura: 'Patrícia Amorim: a majestade rubro-negra!',
    arrastao_de_cascadura: 'Patrícia Amorim: a majestade rubro-negra!',
    cabucu: 'Cabuçu, dá a Elza na Avenida!',
    unidos_do_cabucu: 'Cabuçu, dá a Elza na Avenida!',
    abolicao: 'De acompanhante à prato principal, a Abolição vem mostrar o arroz no Carnaval!',
    academicos_da_abolicao: 'De acompanhante à prato principal, a Abolição vem mostrar o arroz no Carnaval!',
    lins_imperial: 'Somos parte da Terra... Assim como ela faz parte de nós',
    // Grupo de Avaliação (5ª divisão) 2012
    unidos_de_lucas: 'Hoje Tem Alegria? Tem sim Senhor... Um Mundo Circense, Uma História Alegre na Intendente...',
    mocidade_cidade_de_deus: 'Xangô, Rei de Oyó - O Orixá da Justiça',
    mocidade_unida_da_cidade_de_deus: 'Xangô, Rei de Oyó - O Orixá da Justiça',
    vigario_geral: 'Abdias Nascimento: Uma Vida de Lutas',
    academicos_de_vigario_geral: 'Abdias Nascimento: Uma Vida de Lutas',
    academicos_do_dende: 'Loucos pela Ilha',
    engenho_da_rainha: 'Minha Alma Canta... O Engenho da Rainha Mostra. O Orgulho de Ser Carioca!',
    academicos_do_engenho_da_rainha: 'Minha Alma Canta... O Engenho da Rainha Mostra. O Orgulho de Ser Carioca!',
    amarelinho: 'A Força da Nossa União',
    coracoes_unidos_do_amarelinho: 'A Força da Nossa União',
    gato_de_bonsucesso: 'Cabo Frio - Terra da Costa do Sol. Santuário Cristalino',
    unidos_de_cosmos: 'Yuri Gagarin Volta ao Cosmos',
    leao_de_nova_iguacu: 'De Maxambomba à Nova Iguaçu... Um Caminho de Glórias Rumo ao Futuro',
    unidos_anil: 'O Poder do Guaraná',
    unidos_de_manguinhos: 'Manguinhos Canta: Mulheres Mangueirenses, Orgulho da Comunidade, Orgulho da Nação...',
    vizinha_faladeira: 'A Essência da Vida...O Progresso Social Sob a Liberdade e a Igualdade',
    flor_da_mina: 'Eternamente, Tia Zica da Mangueira',
    // Grupo E (6ª divisão) 2012
    siri_de_ramos: 'Personalidade Mulher',
    boca_de_siri: 'Personalidade Mulher',
    chatuba: 'Seja Lenda ou Seja História, se Você Contar Eu Acredito',
    chatuba_de_mesquita: 'Seja Lenda ou Seja História, se Você Contar Eu Acredito',
    santa_marta: 'A Arte de se Expressar Através da Arte',
    mocidade_unida_do_santa_marta: 'A Arte de se Expressar Através da Arte',
    matriz_de_sao_joao: 'Cor É Luz! Cor É Magia! Cor que Ilumina a Vida',
    matriz_de_sao_joao_de_meriti: 'Cor É Luz! Cor É Magia! Cor que Ilumina a Vida',
    arame_de_ricardo: 'Com Prazer... Hiram Araújo!',
    mocidade_de_inhauma: 'O Filho do Imperador, Jorginho de Todos os Sambas',
    mocidade_independente_de_inhauma: 'O Filho do Imperador, Jorginho de Todos os Sambas',
    unidos_do_cabral: 'Não Há Luar como Este do Sertão',
    imperial_de_nova_iguacu: 'Da Coroa da Criação À Um Grito de Liberdade!',
    uniao_vaz_lobo: 'De Fato Nilopolitana',
    delirio_da_zona_oeste: 'Zona Oeste no Delírio das Lendas e Mitos da Mágica Amazônia',
    canarios_laranjeiras: 'Sou da Terra, Sou do Reino, Sou Canários de Laranjeiras!',
    canarios_das_laranjeiras: 'Sou da Terra, Sou do Reino, Sou Canários de Laranjeiras!'
  },
  2011: {
    // Grupo Especial 2011
    beija_flor: 'Roberto Carlos: a Simplicidade do Rei',
    beija_flor_de_nilopolis: 'Roberto Carlos: a Simplicidade do Rei',
    tijuca: 'Esta Noite Levarei sua Alma',
    unidos_da_tijuca: 'Esta Noite Levarei sua Alma',
    mangueira: 'O Filho Fiel, sempre Mangueira',
    estacao_primeira_de_mangueira: 'O Filho Fiel, sempre Mangueira',
    vila_isabel: 'Mitos e histórias entrelaçadas pelos fios de cabelo',
    unidos_de_vila_isabel: 'Mitos e histórias entrelaçadas pelos fios de cabelo',
    salgueiro: 'Salgueiro Apresenta: o Rio no Cinema',
    academicos_do_salgueiro: 'Salgueiro Apresenta: o Rio no Cinema',
    imperatriz: 'Imperatriz adverte: sambar faz bem à saúde!',
    imperatriz_leopoldinense: 'Imperatriz adverte: sambar faz bem à saúde!',
    mocidade: 'Parábola dos Divinos Semeadores',
    mocidade_independente: 'Parábola dos Divinos Semeadores',
    mocidade_independente_de_padre_miguel: 'Parábola dos Divinos Semeadores',
    porto_da_pedra: 'O sonho sempre vem pra quem sonhar...',
    unidos_do_porto_da_pedra: 'O sonho sempre vem pra quem sonhar...',
    sao_clemente: 'O seu, o meu, o nosso Rio, abençoado por Deus e bonito por natureza!',
    grande_rio: 'Y-Jurerê Mirim - A Encantadora Ilha das Bruxas (Um conto de Cascaes)',
    academicos_do_grande_rio: 'Y-Jurerê Mirim - A Encantadora Ilha das Bruxas (Um conto de Cascaes)',
    portela: 'Rio, Azul da Cor do Mar',
    uniao_da_ilha: 'O Mistério da Vida',
    ilha: 'O Mistério da Vida',

    // Série Ouro 2011
    renascer_jacarepagua: 'Águas de Março',
    renascer_de_jacarepagua: 'Águas de Março',
    renascer: 'Águas de Março',
    viradouro: 'Quem sou eu sem você?',
    unidos_do_viradouro: 'Quem sou eu sem você?',
    estacio_de_sa: 'Rosas',
    estacio: 'Rosas',
    cubango: 'A emoção está no ar!',
    academicos_do_cubango: 'A emoção está no ar!',
    santa_cruz: 'Paz e amor, o sonho não acabou...',
    academicos_de_santa_cruz: 'Paz e amor, o sonho não acabou...',
    imperio_serrano: 'A Benção, Vinícius',
    imperio_da_tijuca: 'O Mundo em Carnaval - Um olhar sobre a cultura dos povos',
    inocentes: 'De Guarulhos para o palco da folia, sonhos, irreverência e alegria. Mamonas para sempre!',
    inocentes_de_belford_roxo: 'De Guarulhos para o palco da folia, sonhos, irreverência e alegria. Mamonas para sempre!',
    rocinha: 'Rocinha! Estou Vidrado em Você',
    academicos_da_rocinha: 'Rocinha! Estou Vidrado em Você',
    caprichosos_de_pilares: 'Gente Humilde',
    caprichosos: 'Gente Humilde',
    alegria_da_zona_sul: 'Os Doze Obás de Xangô',
    alegria: 'Os Doze Obás de Xangô',

    // Série Prata 2011
    tuiuti: 'O Mais Doce Bárbaro - Caetano Veloso',
    paraiso_do_tuiuti: 'O Mais Doce Bárbaro - Caetano Veloso',
    curicica: 'Eu Sou o Samba, a Voz de Um Povo Brasileiro!',
    parque_curicica: 'Eu Sou o Samba, a Voz de Um Povo Brasileiro!',
    uniao_do_parque_curicica: 'Eu Sou o Samba, a Voz de Um Povo Brasileiro!',
    unidos_padre_miguel: 'Hilária Batista de Almeida',
    padre_miguel: 'Hilária Batista de Almeida',
    arranco: 'Arranco Aplausos para Exaltar a Mulher Brasileira em Primeiro Lugar',
    arranco_do_engenho_de_dentro: 'Arranco Aplausos para Exaltar a Mulher Brasileira em Primeiro Lugar',
    sereno_campo_grande: 'Sereno... A Essência do Carnaval',
    sereno_de_campo_grande: 'Sereno... A Essência do Carnaval',
    sereno: 'Sereno... A Essência do Carnaval',
    uniao_de_jacarepagua: 'Feijoada - Mistura e Tempero, da Cor do Samba, Sabor Brasileiro',
    jacarepagua: 'Feijoada - Mistura e Tempero, da Cor do Samba, Sabor Brasileiro',
    tradicao: 'Juazeiro do Norte, Terra de Oração e Trabalho. Cem Anos de Fé, Poder e Tradição',
    dificil_e_o_nome: 'Aniversarius! Dies Sollemnis Natalis',
    vicente_de_carvalho: 'Uma Viagem ao Universo dos Cabelos',
    mocidade_de_vicente_de_carvalho: 'Uma Viagem ao Universo dos Cabelos',
    academicos_do_sossego: 'Sua Majestade, o Rei Sol',
    sossego: 'Sua Majestade, o Rei Sol',
    praca_da_bandeira: 'Refavela',
    independente_da_praca_da_bandeira: 'Refavela',
    independente_de_sao_joao_de_meriti: 'Refavela',
    lins_imperial: 'Um Lugar Chamado Favela',

    // Série Bronze 2011
    vila_santa_tereza: 'Amazônia – Memórias da floresta de coração verde',
    unidos_da_vila_santa_tereza: 'Amazônia – Memórias da floresta de coração verde',
    favo_de_acari: 'Alegria, alegria! Favo conta a história da folia, para tudo terminar na quarta-feira',
    coracoes_unidos_do_favo_de_acari: 'Alegria, alegria! Favo conta a história da folia, para tudo terminar na quarta-feira',
    arrastao_cascadura: 'Qual é o seu sonho?',
    arrastao_de_cascadura: 'Qual é o seu sonho?',
    rosa_de_ouro: 'A chave do mistério',
    em_cima_da_hora: 'É Carnaval... Abram alas para a folia',
    jacarezinho: 'Encantados',
    unidos_do_jacarezinho: 'Encantados',
    cabucu: 'A Cabuçu mexe e remexe através dos tempos',
    unidos_do_cabucu: 'A Cabuçu mexe e remexe através dos tempos',
    boi_da_ilha: 'Uaraná cé cé! Força da vida',
    boi_da_ilha_do_governador: 'Uaraná cé cé! Força da vida',
    villa_rica: 'Brasil sem fronteiras',
    unidos_da_villa_rica: 'Brasil sem fronteiras',
    unidos_da_vila_kennedy: 'Itaguaí: a cidade do porto',
    vila_kennedy: 'Itaguaí: a cidade do porto',
    unidos_da_ponte: 'Orixás',
    ponte: 'Orixás',
    abolicao: 'Mãe Bahia, terra de encanto, crenças e magias...',
    academicos_da_abolicao: 'Mãe Bahia, terra de encanto, crenças e magias...',
    engenho_da_rainha: 'De Paulo da Portela à Nilo Figueiredo... Essa é a história da escola de samba mais brasileira, fazendo o voo com a Águia Altaneira!',
    academicos_do_engenho_da_rainha: 'De Paulo da Portela à Nilo Figueiredo... Essa é a história da escola de samba mais brasileira, fazendo o voo com a Águia Altaneira!',
    amarelinho: 'A vida é um jogo. E no jogo da vida eu sou o Rei!',
    coracoes_unidos_do_amarelinho: 'A vida é um jogo. E no jogo da vida eu sou o Rei!',
    flor_da_mina: 'Brasil coração de todos. Viva o povo brasileiro!',
    flor_da_mina_do_andarai: 'Brasil coração de todos. Viva o povo brasileiro!',
    vizinha_faladeira: 'Vizinha Faladeira dá as cartas',
    // Grupo de Avaliação (5ª divisão) 2011
    imperio_da_praca_seca: 'A benção minha madrinha: Império Serrano',
    praca_seca: 'A benção minha madrinha: Império Serrano',
    mocidade_cidade_de_deus: 'África Carioca, o samba, a favela e o cotidiano',
    mocidade_unida_da_cidade_de_deus: 'África Carioca, o samba, a favela e o cotidiano',
    academicos_do_dende: 'Saideira, uma paixão nacional',
    unidos_de_manguinhos: 'Carnaval, folia, Manguinhos, eterna magia',
    vigario_geral: 'Amor, um sentimento universal',
    academicos_de_vigario_geral: 'Amor, um sentimento universal',
    leao_de_nova_iguacu: 'Nas garras do Leão? Os sentidos da emoção',
    unidos_de_cosmos: 'No Reino das Águas de Monteiro Lobato brota o ouro negro do pré-sal, Cosmos desvenda a história do petróleo nacional',
    unidos_anil: 'Sonhos',
    gato_de_bonsucesso: 'Desejos',
    delirio_da_zona_oeste: 'Viajando na cidade de Nilópolis, delirando com a Beija-Flor. Um tributo à família David',
    imperial_de_nova_iguacu: 'América, paraíso abençoado por Deus e cobiçada por todos',
    mocidade_de_inhauma: 'Nem só de prata, nem só de ouro. Inhaúma revela seu tesouro',
    santa_marta: 'Botafogo na folia, Santa Marta mais um ano de alegria!',
    mocidade_unida_do_santa_marta: 'Botafogo na folia, Santa Marta mais um ano de alegria!',
    // Grupo E (6ª divisão) 2011
    unidos_de_lucas: 'Um Amor de Carnaval!',
    matriz_de_sao_joao: 'Brincar é Legal! Até Virou Carnaval!',
    matriz_de_sao_joao_de_meriti: 'Brincar é Legal! Até Virou Carnaval!',
    unidos_do_cabral: 'Cabral - 58 Anos de Praia!',
    uniao_vaz_lobo: 'Yabás, Senhoras do Tempo, Deusas da Natureza, Mães dos Nossos Destinos',
    chatuba: 'Pro Calor do Carnaval, a Chatuba Traz Uma Delícia Glacial!',
    chatuba_de_mesquita: 'Pro Calor do Carnaval, a Chatuba Traz Uma Delícia Glacial!',
    arame_de_ricardo: 'O Arame é Fogo!',
    paraiso_da_alvorada: 'Alvorada da Silva, Um Carioca Maneiro Passeando no Paraíso',
    canarios_laranjeiras: 'Lugar de Mulher é na História',
    canarios_das_laranjeiras: 'Lugar de Mulher é na História',
    boemios_de_inhauma: 'Vem Quente que Estou Fervendo. A Boêmios de Inhaúma é Fogo!',
    unidos_do_uraiti: 'Uirapuru, o Rei da Sorte e do Amor',
    uniao_de_guaratiba: 'Eu Conto Um Conto e Mostro Um Ponto. Com Pó de Pirlimpimpim a Fantasia Chegou. Monteiro Lobato, Sua História é sem Fim',
    infantes_da_piedade: 'Que Rei Sou Eu? Que Rei é Você?'
  },
  2010: {
    // Grupo Especial 2010
    tijuca: 'É segredo!',
    unidos_da_tijuca: 'É segredo!',
    grande_rio: 'Das arquibancadas ao Camarote nº 1, um "Grande Rio" de emoção, na Apoteose do seu coração',
    academicos_do_grande_rio: 'Das arquibancadas ao Camarote nº 1, um "Grande Rio" de emoção, na Apoteose do seu coração',
    beija_flor: 'Brilhante ao sol do novo mundo, Brasília: do sonho à realidade, a capital da esperança',
    beija_flor_de_nilopolis: 'Brilhante ao sol do novo mundo, Brasília: do sonho à realidade, a capital da esperança',
    vila_isabel: 'Noël: a presença do "Poeta da Vila"',
    unidos_de_vila_isabel: 'Noël: a presença do "Poeta da Vila"',
    salgueiro: 'Histórias sem fim',
    academicos_do_salgueiro: 'Histórias sem fim',
    mangueira: 'Mangueira é música do Brasil',
    estacao_primeira_de_mangueira: 'Mangueira é música do Brasil',
    mocidade: 'Do paraíso de Deus ao paraíso da loucura, cada um sabe o que procura',
    mocidade_independente: 'Do paraíso de Deus ao paraíso da loucura, cada um sabe o que procura',
    mocidade_independente_de_padre_miguel: 'Do paraíso de Deus ao paraíso da loucura, cada um sabe o que procura',
    imperatriz: 'Brasil de todos os deuses',
    imperatriz_leopoldinense: 'Brasil de todos os deuses',
    portela: 'Derrubando fronteiras, conquistando a liberdade... Rio de paz, em estado de graça!',
    porto_da_pedra: 'Com que roupa... eu vou? Pro samba que você me convidou',
    unidos_do_porto_da_pedra: 'Com que roupa... eu vou? Pro samba que você me convidou',
    uniao_da_ilha: 'Dom Quixote de La Mancha... o cavaleiro dos sonhos impossíveis',
    ilha: 'Dom Quixote de La Mancha... o cavaleiro dos sonhos impossíveis',
    viradouro: 'México, o paraíso das cores, sob o signo do Sol',
    unidos_do_viradouro: 'México, o paraíso das cores, sob o signo do Sol',

    // Série Ouro 2010
    sao_clemente: 'Choque de Ordem na folia',
    inocentes: 'Água para prover a vida',
    inocentes_de_belford_roxo: 'Água para prover a vida',
    estacio_de_sa: 'Deixa falar. A Estácio é isso ai! Eu visto esse manto e vou por ai...',
    estacio: 'Deixa falar. A Estácio é isso ai! Eu visto esse manto e vou por ai...',
    santa_cruz: 'Nos passos do compasso',
    academicos_de_santa_cruz: 'Nos passos do compasso',
    imperio_da_tijuca: 'Suprema Jinga - Senhora do trono Brazngola',
    imperio_serrano: 'João das ruas do Rio',
    caprichosos_de_pilares: 'E por falar em saudade',
    caprichosos: 'E por falar em saudade',
    renascer_jacarepagua: 'Aquaticópolis',
    renascer_de_jacarepagua: 'Aquaticópolis',
    renascer: 'Aquaticópolis',
    cubango: 'Os loucos da praia chamada saudade',
    academicos_do_cubango: 'Os loucos da praia chamada saudade',
    rocinha: 'Ykamiabas',
    academicos_da_rocinha: 'Ykamiabas',
    unidos_padre_miguel: 'Aço – Universo presente na riqueza da Terra – O futuro a ti pertence!',
    padre_miguel: 'Aço – Universo presente na riqueza da Terra – O futuro a ti pertence!',
    tuiuti: 'Eneida, o pierrôt está de volta!',
    paraiso_do_tuiuti: 'Eneida, o pierrôt está de volta!',

    // Série Prata 2010
    alegria_da_zona_sul: 'No mundo da fantasia... vejo as cores da Alegria',
    alegria: 'No mundo da fantasia... vejo as cores da Alegria',
    arranco: 'Bendita baderna numa rua chamada felicidade',
    arranco_do_engenho_de_dentro: 'Bendita baderna numa rua chamada felicidade',
    sereno_campo_grande: 'Abracadabra... o circo Sereno chegou!',
    sereno_de_campo_grande: 'Abracadabra... o circo Sereno chegou!',
    sereno: 'Abracadabra... o circo Sereno chegou!',
    curicica: 'Lendas, mistérios e magias. Não creio, mas... sei lá, né?',
    parque_curicica: 'Lendas, mistérios e magias. Não creio, mas... sei lá, né?',
    uniao_do_parque_curicica: 'Lendas, mistérios e magias. Não creio, mas... sei lá, né?',
    uniao_de_jacarepagua: 'Da morada da esperança ao grande palco do sambista, somos todos iguais nesta noite, somos todos artistas',
    jacarepagua: 'Da morada da esperança ao grande palco do sambista, somos todos iguais nesta noite, somos todos artistas',
    academicos_do_sossego: 'Made in Nictheroy',
    sossego: 'Made in Nictheroy',
    tradicao: 'Rei Senhor, Rei Zumbi, Rei Nagô! Eu tô aí, tô aí sim Senhor!',
    lins_imperial: 'Folia de Reis',
    vicente_de_carvalho: 'Bonecas. Impossível não se apaixonar por elas...',
    mocidade_de_vicente_de_carvalho: 'Bonecas. Impossível não se apaixonar por elas...',
    jacarezinho: 'Jacarezinho.com.br',
    unidos_do_jacarezinho: 'Jacarezinho.com.br',
    boi_da_ilha: 'Do sagrado ao profano... E o Boi, quem diria, foi parar na Freguesia',
    boi_da_ilha_do_governador: 'Do sagrado ao profano... E o Boi, quem diria, foi parar na Freguesia',
    flor_da_mina: 'Vela',
    flor_da_mina_do_andarai: 'Vela',

    // Série Bronze 2010
    praca_da_bandeira: 'Da chibata à gravata, São João canta a africanidade',
    independente_da_praca_da_bandeira: 'Da chibata à gravata, São João canta a africanidade',
    independente_de_sao_joao_de_meriti: 'Da chibata à gravata, São João canta a africanidade',
    dificil_e_o_nome: 'No domingo de folia, o parque de diversões é a nossa fantasia',
    unidos_da_vila_kennedy: 'Dos ciclos da borracha, às rodas da vida, a Vila Kennedy te convida',
    vila_kennedy: 'Dos ciclos da borracha, às rodas da vida, a Vila Kennedy te convida',
    cabucu: 'Estácio é o Rio, Estácio é o Berço do Samba',
    unidos_do_cabucu: 'Estácio é o Rio, Estácio é o Berço do Samba',
    vizinha_faladeira: 'Uma fantástica viagem no mundo do pirlimpimpim',
    abolicao: 'Naveguei, naveguei, um paraíso encontrei!',
    academicos_da_abolicao: 'Naveguei, naveguei, um paraíso encontrei!',
    arrastao_cascadura: 'O Rei de Irê',
    arrastao_de_cascadura: 'O Rei de Irê',
    vila_santa_tereza: 'Que rei sou eu? Do castelo real à corte do carnaval',
    unidos_da_vila_santa_tereza: 'Que rei sou eu? Do castelo real à corte do carnaval',
    unidos_da_ponte: 'Através das lentes de Augusto Malta, vejo a modernidade: Retratos do Rio',
    ponte: 'Através das lentes de Augusto Malta, vejo a modernidade: Retratos do Rio',
    amarelinho: 'Fernando Ribeiro, grande brasileiro irreverente e brincalhão, que faz o povo sorrir. Vocês viram o Cabeção por aí?',
    coracoes_unidos_do_amarelinho: 'Fernando Ribeiro, grande brasileiro irreverente e brincalhão, que faz o povo sorrir. Vocês viram o Cabeção por aí?',
    engenho_da_rainha: 'Na calada da noite',
    academicos_do_engenho_da_rainha: 'Na calada da noite',
    unidos_de_cosmos: 'De pé no chão também se aprende a ler, Cosmo conta essa história popular',
    academicos_do_dende: 'O nascimento de uma estrela. De Niterói para a história, de Deixa Falar a Estácio de Sá, Ismael Silva, sua vida o Dendê contará!',
    unidos_de_manguinhos: 'Manguinhos, sagrado e profano Unidos no folclore brasileiro',
    // Grupo de Avaliação (5ª divisão) 2010
    em_cima_da_hora: '50 anos de história, assim conta minha senhora, Em Cima da Hora',
    villa_rica: 'As grandes conquistas da humanidade',
    unidos_da_villa_rica: 'As grandes conquistas da humanidade',
    favo_de_acari: 'Em verde, rosa e ouro dou um grito: sou negro, sou raça e sou raiz!',
    coracoes_unidos_do_favo_de_acari: 'Em verde, rosa e ouro dou um grito: sou negro, sou raça e sou raiz!',
    rosa_de_ouro: 'Da ousadia dos migrantes à construção de um sonho. Feira de São Cristóvão, o Nordeste carioca!',
    gato_de_bonsucesso: 'Bendita Baderna',
    santa_marta: 'Axé das águas',
    mocidade_unida_do_santa_marta: 'Axé das águas',
    mocidade_cidade_de_deus: 'Chiquinho da Mangueira – Da Vila Olímpica ao Maracanã, uma trajetória de esporte e cidadania',
    mocidade_unida_da_cidade_de_deus: 'Chiquinho da Mangueira – Da Vila Olímpica ao Maracanã, uma trajetória de esporte e cidadania',
    delirio_da_zona_oeste: 'Com orgulho e muito amor, sou da Silva e sou Delírio sim senhor',
    imperial_de_nova_iguacu: 'Ciganos e magia, a Imperial te contagia',
    unidos_anil: 'O esplendor do Egito na formação do povo negro',
    vigario_geral: 'Mitos, mistérios e magias do oculto e do sagrado',
    academicos_de_vigario_geral: 'Mitos, mistérios e magias do oculto e do sagrado',
    mocidade_de_inhauma: 'Dos cantos que encantam ao voo para um lugar mágico',
    unidos_de_lucas: 'Samba, suor e cerveja',
    uniao_vaz_lobo: 'Em seus 80 anos, a União de Vaz Lobo se faz raiz, nesta terra que eu consumo para a terra que há de me consumir',
    unidos_do_cabral: 'Eu quero é botar meu bloco na rua...',
    // Grupo E (6ª divisão) 2010
    leao_de_nova_iguacu: 'De Neguinho da Vala, a Neguinho da Beija-Flor. Um Príncipe Negro na Corte do Leão',
    imperio_da_praca_seca: 'A Vinda da Corte Cultural Africana para o País do Samba',
    praca_seca: 'A Vinda da Corte Cultural Africana para o País do Samba',
    paraiso_da_alvorada: 'Respeitável Público!!! Abram as Cortinas, e com Vocês, o Espetáculo do Nosso Grande Circo Paraíso da Alvorada',
    boemios_de_inhauma: 'Música, Amor e Dor. Lado a Lado, Noel Rosa',
    infantes_da_piedade: 'Anastácia, a Escrava Santa do Brasil',
    canarios_laranjeiras: 'Bahia de Todos os Deuses, Templo de Tradição e Fé!',
    canarios_das_laranjeiras: 'Bahia de Todos os Deuses, Templo de Tradição e Fé!',
    arame_de_ricardo: 'Orgulho de Ser Afro Brasileiro',
    unidos_do_uraiti: 'Uraiti, Contando e Cantando'
  },
  2009: {
    // Grupo Especial 2009
    salgueiro: 'Tambor',
    academicos_do_salgueiro: 'Tambor',
    beija_flor: 'No Chuveiro da Alegria, quem Banha o Corpo Lava a Alma na Folia',
    beija_flor_de_nilopolis: 'No Chuveiro da Alegria, quem Banha o Corpo Lava a Alma na Folia',
    portela: 'E por falar em amor... Onde anda você?',
    vila_isabel: 'Neste palco da folia, é minha Vila que anuncia: Theatro Municipal - A centenária maravilha',
    unidos_de_vila_isabel: 'Neste palco da folia, é minha Vila que anuncia: Theatro Municipal - A centenária maravilha',
    grande_rio: 'Voila, Caxias! Pra sempre Liberté, egalité, fraternité, merci beaucoup, Brésil! Não tem de quê!',
    academicos_do_grande_rio: 'Voila, Caxias! Pra sempre Liberté, egalité, fraternité, merci beaucoup, Brésil! Não tem de quê!',
    mangueira: 'A Mangueira traz os Brasis do Brasil Mostrando a Formação do Povo Brasileiro',
    estacao_primeira_de_mangueira: 'A Mangueira traz os Brasis do Brasil Mostrando a Formação do Povo Brasileiro',
    imperatriz: 'Imperatriz... só quer mostrar que faz samba também',
    imperatriz_leopoldinense: 'Imperatriz... só quer mostrar que faz samba também',
    viradouro: 'Vira-Bahia, Pura Energia',
    unidos_do_viradouro: 'Vira-Bahia, Pura Energia',
    tijuca: 'Tijuca 2009: uma Odisséia sobre o Espaço',
    unidos_da_tijuca: 'Tijuca 2009: uma Odisséia sobre o Espaço',
    porto_da_pedra: 'Não me proíbam criar, pois preciso curiar! Sou o país do futuro; tenho muito a inventar...',
    unidos_do_porto_da_pedra: 'Não me proíbam criar, pois preciso curiar! Sou o país do futuro; tenho muito a inventar...',
    mocidade: 'Mocidade apresenta: Clube Literário Machado de Assis e Guimarães Rosa, estrelas em poesia!',
    mocidade_independente: 'Mocidade apresenta: Clube Literário Machado de Assis e Guimarães Rosa, estrelas em poesia!',
    mocidade_independente_de_padre_miguel: 'Mocidade apresenta: Clube Literário Machado de Assis e Guimarães Rosa, estrelas em poesia!',
    imperio_serrano: 'Lendas das Sereias, Mistérios do Mar',

    // Série Ouro 2009
    uniao_da_ilha: 'Viajar é Preciso - Viagens Extraordinárias Através de Mundos Conhecidos e Desconhecidos',
    ilha: 'Viajar é Preciso - Viagens Extraordinárias Através de Mundos Conhecidos e Desconhecidos',
    renascer_jacarepagua: 'Como vai, vai bem? Veio a pé ou de trem?',
    renascer_de_jacarepagua: 'Como vai, vai bem? Veio a pé ou de trem?',
    renascer: 'Como vai, vai bem? Veio a pé ou de trem?',
    rocinha: 'Tem Francesinha no Salão... O Rio no meu Coração',
    academicos_da_rocinha: 'Tem Francesinha no Salão... O Rio no meu Coração',
    sao_clemente: 'O Beijo Moleque da São Clemente',
    estacio_de_sa: 'Que Chita Bacana',
    estacio: 'Que Chita Bacana',
    santa_cruz: 'S.O.S Planeta Terra - Santuário da Vida',
    academicos_de_santa_cruz: 'S.O.S Planeta Terra - Santuário da Vida',
    tuiuti: 'O Cassino da Urca',
    paraiso_do_tuiuti: 'O Cassino da Urca',
    imperio_da_tijuca: 'O Mundo de Barro de Mestre Vitalino',
    inocentes: 'Do Rio Grande do Sul ao Rio de Janeiro, a Inocentes canta Brizola, a voz do povo brasileiro',
    inocentes_de_belford_roxo: 'Do Rio Grande do Sul ao Rio de Janeiro, a Inocentes canta Brizola, a voz do povo brasileiro',
    caprichosos_de_pilares: 'No transporte da alegria... Me leva Caprichosos a caminho da folia',
    caprichosos: 'No transporte da alegria... Me leva Caprichosos a caminho da folia',

    // Série Prata 2009
    cubango: 'Afoxé É Cortejo, É Ritual, É Festa. Afoxé É Carnaval!',
    academicos_do_cubango: 'Afoxé É Cortejo, É Ritual, É Festa. Afoxé É Carnaval!',
    unidos_padre_miguel: 'Vinho, Néctar dos Deuses - A Celebração da Vida',
    padre_miguel: 'Vinho, Néctar dos Deuses - A Celebração da Vida',
    curicica: 'O Carioca É Aquele: Espírito, Paixão e Fé',
    parque_curicica: 'O Carioca É Aquele: Espírito, Paixão e Fé',
    uniao_do_parque_curicica: 'O Carioca É Aquele: Espírito, Paixão e Fé',
    jacarezinho: 'Ora, Pois, Pois... Tem Patimcum Bum à Vista!',
    unidos_do_jacarezinho: 'Ora, Pois, Pois... Tem Patimcum Bum à Vista!',
    arranco: 'O Arranco é Todo Amor...',
    arranco_do_engenho_de_dentro: 'O Arranco é Todo Amor...',
    sereno_campo_grande: "Eu Fiz Tudo pra Você não Esquecer de Mim. 'Ta-hí' – Cem Anos de Carmen Miranda",
    sereno_de_campo_grande: "Eu Fiz Tudo pra Você não Esquecer de Mim. 'Ta-hí' – Cem Anos de Carmen Miranda",
    sereno: "Eu Fiz Tudo pra Você não Esquecer de Mim. 'Ta-hí' – Cem Anos de Carmen Miranda",
    uniao_de_jacarepagua: 'A Toda Hora Rola Uma História, com Samba e Chorinho de Paulinho da Viola',
    jacarepagua: 'A Toda Hora Rola Uma História, com Samba e Chorinho de Paulinho da Viola',
    boi_da_ilha: 'Abram-se as Cortinas! Bravo! 100 anos do Theatro Municipal em Cena Aberta na Sapucaí',
    boi_da_ilha_do_governador: 'Abram-se as Cortinas! Bravo! 100 anos do Theatro Municipal em Cena Aberta na Sapucaí',
    lins_imperial: 'Lapa: Estrela da Vida Inteira',
    tradicao: 'Saquarema, Princesinha da Costa do Sol. De Capital do Surfe à Casa do Vôlei',
    alegria_da_zona_sul: 'Heitor dos Prazeres, Carioca da Gema, Um Artista de Corpo e Alma',
    alegria: 'Heitor dos Prazeres, Carioca da Gema, Um Artista de Corpo e Alma',
    praca_da_bandeira: 'Redescobrindo a História e a Cultura do Rio de Janeiro',
    independente_da_praca_da_bandeira: 'Redescobrindo a História e a Cultura do Rio de Janeiro',
    arrastao_cascadura: 'E Foram Felizes para Sempre... A Química Perfeita das Duplas',
    arrastao_de_cascadura: 'E Foram Felizes para Sempre... A Química Perfeita das Duplas',
    amarelinho: 'O Grito de Amor e Rebeldia de Uma Pátria Livre',
    coracoes_unidos_do_amarelinho: 'O Grito de Amor e Rebeldia de Uma Pátria Livre',

    // Série Bronze 2009
    academicos_do_sossego: 'Sorria, você está numa cidade com muito sorriso, suor e Sossego',
    sossego: 'Sorria, você está numa cidade com muito sorriso, suor e Sossego',
    flor_da_mina: 'Eu era feliz e não sabia...',
    flor_da_mina_do_andarai: 'Eu era feliz e não sabia...',
    vicente_de_carvalho: 'Pelas ruas da cidade, abram alas para a Mocidade',
    mocidade_de_vicente_de_carvalho: 'Pelas ruas da cidade, abram alas para a Mocidade',
    abolicao: 'Rio São Francisco, um tanto pai, um tanto mestre, um tanto santo',
    academicos_da_abolicao: 'Rio São Francisco, um tanto pai, um tanto mestre, um tanto santo',
    unidos_da_ponte: 'Circo, alegria do povão',
    ponte: 'Circo, alegria do povão',
    vizinha_faladeira: 'A luz da vida jamais se extinguirá',
    cabucu: 'Experiência mística',
    unidos_do_cabucu: 'Experiência mística',
    dificil_e_o_nome: '100 anos de glórias do Theatro Municipal',
    unidos_de_cosmos: 'Tem prefeito no samba, é o Dr. Pedro Ernesto nos braços do povo',
    academicos_do_dende: 'Pode preparar o seu confete que esse ano na avenida tem Manchete',
    unidos_de_manguinhos: 'O poeta de todos os lugares... Arlindo Cruz: e o samba se fez poesia!',
    unidos_de_lucas: 'Men sana in corpore sano - Reciclando a consciência para um mundo melhor',
    unidos_do_cabral: 'É o fim da picada, uma questão nacional',
    vigario_geral: 'Água, fonte de vida. Um grito de alerta ao patrimônio da Terra',
    academicos_de_vigario_geral: 'Água, fonte de vida. Um grito de alerta ao patrimônio da Terra',
    // Grupo de Avaliação (5ª divisão) 2009
    engenho_da_rainha: 'Doces lembranças',
    academicos_do_engenho_da_rainha: 'Doces lembranças',
    vila_santa_tereza: 'Ontem, hoje e amanhã... Brincando de médico e boneca de trança levam as crianças do futuro a esperança do nosso planeta',
    unidos_da_vila_santa_tereza: 'Ontem, hoje e amanhã... Brincando de médico e boneca de trança levam as crianças do futuro a esperança do nosso planeta',
    unidos_da_vila_kennedy: 'Dos Cucumbis à pequena África ao esplendor do Ziriguidum',
    vila_kennedy: 'Dos Cucumbis à pequena África ao esplendor do Ziriguidum',
    rosa_de_ouro: 'Não há limite para o sonho. Quem ousa vence',
    em_cima_da_hora: 'Sob as barbas de Noé, colori de azul e branco a Arca de Vinícius',
    unidos_anil: 'Chico Total! Sou Anil e faço carnaval',
    gato_de_bonsucesso: 'Encantos e bruxarias na corte do Rei-Sol',
    mocidade_cidade_de_deus: 'Usina de samba – praia e carnaval',
    mocidade_unida_da_cidade_de_deus: 'Usina de samba – praia e carnaval',
    mocidade_de_inhauma: 'Gritos de liberdade',
    imperial_de_nova_iguacu: 'Do templo da sabedoria ao fórum mundial da educação. A UNIG é a boa semente que germinou neste chão',
    delirio_da_zona_oeste: 'E agora garçom, pode trazer a saideira...',
    santa_marta: 'Amazonas, suas lendas, crenças e festejos',
    mocidade_unida_do_santa_marta: 'Amazonas, suas lendas, crenças e festejos',
    leao_de_nova_iguacu: 'Da pré-história ao Carnaval, o Leão conta a sua história',
    arame_de_ricardo: 'Imperador sal, tempera e salva nossas vidas',
    unidos_do_sacramento: 'Se todos fossem iguais a você. Maysa... eternamente, Maysa!',
    // Grupo E (6ª divisão) 2009
    favo_de_acari: 'Uma viagem a um lugar onde a magia se transforma em fantasia',
    coracoes_unidos_do_favo_de_acari: 'Uma viagem a um lugar onde a magia se transforma em fantasia',
    villa_rica: 'Villa Rica de janeiro a janeiro festeja o calendário brasileiro',
    unidos_da_villa_rica: 'Villa Rica de janeiro a janeiro festeja o calendário brasileiro',
    uniao_vaz_lobo: 'Ao cair da noite, a Vaz Lobo traz trabalho',
    paraiso_da_alvorada: 'Os verdadeiros donos da terra chamada Brasil e seus descobridores',
    infantes_da_piedade: 'Nilópolis, a saga dos imigrantes',
    boemios_de_inhauma: 'Samba, praia e futebol. Sorria você está no Rio de Janeiro!',
    unidos_do_uraiti: 'Ginga, a rainha quilombola',
    uniao_de_guaratiba: 'Lendas e segredos do menino príncipe dos rios e matas - Logun Edé'
  },
  2008: {
    // Grupo Especial 2008
    beija_flor: 'Macapaba: equinócio solar, viagens fantásticas ao meio do mundo',
    beija_flor_de_nilopolis: 'Macapaba: equinócio solar, viagens fantásticas ao meio do mundo',
    salgueiro: 'O Rio de Janeiro continua sendo...',
    academicos_do_salgueiro: 'O Rio de Janeiro continua sendo...',
    grande_rio: 'Do verde de Coarí, vem meu gás, Sapucaí!',
    academicos_do_grande_rio: 'Do verde de Coarí, vem meu gás, Sapucaí!',
    portela: 'Reconstruindo a natureza, recriando a vida: o sonho vira realidade',
    tijuca: 'Vou juntando o que eu quiser, minha mania vale ouro. Sou Tijuca, trago a arte colecionando o meu tesouro',
    unidos_da_tijuca: 'Vou juntando o que eu quiser, minha mania vale ouro. Sou Tijuca, trago a arte colecionando o meu tesouro',
    imperatriz: 'João e Marias',
    imperatriz_leopoldinense: 'João e Marias',
    viradouro: 'É de arrepiar',
    unidos_do_viradouro: 'É de arrepiar',
    mocidade: 'O Quinto Império: de Portugal ao Brasil, uma utopia na história',
    mocidade_independente: 'O Quinto Império: de Portugal ao Brasil, uma utopia na história',
    mocidade_independente_de_padre_miguel: 'O Quinto Império: de Portugal ao Brasil, uma utopia na história',
    vila_isabel: 'Trabalhadores do Brasil',
    unidos_de_vila_isabel: 'Trabalhadores do Brasil',
    mangueira: '100 anos do frevo, é de perder o sapato. Recife mandou me chamar...',
    estacao_primeira_de_mangueira: '100 anos do frevo, é de perder o sapato. Recife mandou me chamar...',
    porto_da_pedra: '100 anos de imigração japonesa no Brasil - tem pagode no Maru',
    unidos_do_porto_da_pedra: '100 anos de imigração japonesa no Brasil - tem pagode no Maru',
    sao_clemente: 'O clemente João VI no Rio: a redescoberta do Brasil...',

    // Série Ouro 2008
    imperio_serrano: 'Taí, eu fiz tudo pra você gostar de mim',
    rocinha: 'Rocinha é minha vida... Nordeste é minha história',
    academicos_da_rocinha: 'Rocinha é minha vida... Nordeste é minha história',
    santa_cruz: 'Da abertura dos Portos à cidade do porto, Itaguaí - uma história real',
    academicos_de_santa_cruz: 'Da abertura dos Portos à cidade do porto, Itaguaí - uma história real',
    renascer_jacarepagua: 'É chegado a Portugal o tempo de padecer, se te oprime a cruel França, sorte melhor hás de ter',
    renascer_de_jacarepagua: 'É chegado a Portugal o tempo de padecer, se te oprime a cruel França, sorte melhor hás de ter',
    renascer: 'É chegado a Portugal o tempo de padecer, se te oprime a cruel França, sorte melhor hás de ter',
    uniao_da_ilha: 'É hoje o dia!',
    ilha: 'É hoje o dia!',
    caprichosos_de_pilares: 'De Santo Antônio de Sá ao pólo petroquímico, Itaboraí... Uma terra abençoada!',
    caprichosos: 'De Santo Antônio de Sá ao pólo petroquímico, Itaboraí... Uma terra abençoada!',
    estacio_de_sa: 'A história do futuro',
    estacio: 'A história do futuro',
    imperio_da_tijuca: 'Duzentos anos da corte real nos jardins da família imperial',
    cubango: 'Mercedes Baptista, de passo a passo, um passo',
    academicos_do_cubango: 'Mercedes Baptista, de passo a passo, um passo',
    lins_imperial: 'Apresento-lhes com louvor, meu pai querido, D. João VI',

    // Série Prata 2008
    inocentes: 'Ewe, a Cura Vem da Floresta',
    inocentes_de_belford_roxo: 'Ewe, a Cura Vem da Floresta',
    tuiuti: 'Cartola, Teu Cenário É Uma Beleza',
    paraiso_do_tuiuti: 'Cartola, Teu Cenário É Uma Beleza',
    unidos_padre_miguel: 'No Reino das Águas de Olocun',
    padre_miguel: 'No Reino das Águas de Olocun',
    arranco: 'Andanças e Folias',
    arranco_do_engenho_de_dentro: 'Andanças e Folias',
    alegria_da_zona_sul: 'Chegou o General da Banda! Albino Pinheiro, Alegria do Rio',
    alegria: 'Chegou o General da Banda! Albino Pinheiro, Alegria do Rio',
    praca_da_bandeira: 'Viagem Fantástica ao Mundo do Circo: Seja de Lona ou Social',
    independente_da_praca_da_bandeira: 'Viagem Fantástica ao Mundo do Circo: Seja de Lona ou Social',
    tradicao: 'Isto Sim É a Tradição!',
    sereno_campo_grande: 'O Gigante Chamado Brasil',
    sereno_de_campo_grande: 'O Gigante Chamado Brasil',
    sereno: 'O Gigante Chamado Brasil',
    boi_da_ilha: 'Gaia, a Reação da Mãe Terra - Uma História que Deve Ser Contada de Outra Maneira',
    boi_da_ilha_do_governador: 'Gaia, a Reação da Mãe Terra - Uma História que Deve Ser Contada de Outra Maneira',
    uniao_de_jacarepagua: "Miquié - 'Maca ê', Sou a Princesinha do Atlântico, Capital Macaé",
    jacarepagua: "Miquié - 'Maca ê', Sou a Princesinha do Atlântico, Capital Macaé",
    curicica: 'O Mundo Místico das Águas em Berço Esplêndido, Derrama ao Planeta o Seu Clamor!',
    parque_curicica: 'O Mundo Místico das Águas em Berço Esplêndido, Derrama ao Planeta o Seu Clamor!',
    uniao_do_parque_curicica: 'O Mundo Místico das Águas em Berço Esplêndido, Derrama ao Planeta o Seu Clamor!',
    vicente_de_carvalho: 'Brasil, País Mulato',
    mocidade_de_vicente_de_carvalho: 'Brasil, País Mulato',
    vizinha_faladeira: 'Vizinha Faladeira no Brasil das Maravilhas',
    unidos_de_lucas: 'Piauí, Filho do Sol do Equador - Teresina, Terra do Sonho e do Amor',
    lucas: 'Piauí, Filho do Sol do Equador - Teresina, Terra do Sonho e do Amor',

    // Série Bronze 2008
    jacarezinho: 'A visita do Jacarezinho ao reino encantado de Maria Clara Machado',
    unidos_do_jacarezinho: 'A visita do Jacarezinho ao reino encantado de Maria Clara Machado',
    arrastao_cascadura: 'Paço de São Cristovão: Palácio Real ao Museu Nacional, 200 anos de história',
    arrastao_de_cascadura: 'Paço de São Cristovão: Palácio Real ao Museu Nacional, 200 anos de história',
    amarelinho: 'Olumarê: das profundezas da terra ao sopro da vida',
    coracoes_unidos_do_amarelinho: 'Olumarê: das profundezas da terra ao sopro da vida',
    flor_da_mina: 'O sonho não vai sucumbir, sou Costa do Sol, herança de Zumbi!',
    flor_da_mina_do_andarai: 'O sonho não vai sucumbir, sou Costa do Sol, herança de Zumbi!',
    dificil_e_o_nome: 'Os cantos e encantos da Terra - Mãe de todas as coisas!',
    academicos_do_dende: 'Lendas à brasileira, com sabor de manga e cheiro de jasmim',
    abolicao: 'Do papiro ao e-mail, a Abolição mostra o seu papel na Avenida!',
    academicos_da_abolicao: 'Do papiro ao e-mail, a Abolição mostra o seu papel na Avenida!',
    unidos_do_cabral: 'República de Angola, seu povo, seus costumes e suas tradições',
    unidos_da_ponte: 'Sou narcisista, eu sou! Quem não é?',
    ponte: 'Sou narcisista, eu sou! Quem não é?',
    cabucu: 'Lendas e costumes, o tesouro folclórico de suas regiões',
    unidos_do_cabucu: 'Lendas e costumes, o tesouro folclórico de suas regiões',
    vigario_geral: 'Itam - A saga dos guerreiros da terra',
    academicos_de_vigario_geral: 'Itam - A saga dos guerreiros da terra',
    em_cima_da_hora: 'Entre pulgas e piolhos... Assim levaram nossos tesouros',
    leao_de_nova_iguacu: 'O que é que a Ciata tem',
    unidos_anil: '200 anos - A chegada da Família Real Portuguesa no Rio virou Carnaval',
    unidos_do_anil: '200 anos - A chegada da Família Real Portuguesa no Rio virou Carnaval',
    // Grupo de Avaliação (5ª divisão) 2008
    academicos_do_sossego: 'A corte do samba e a corte real apresentam o Brasil Colonia',
    sossego: 'A corte do samba e a corte real apresentam o Brasil Colonia',
    unidos_de_manguinhos: 'A brasilidade rítmica de Ivo Meirelles a encantar o samba de Manguinhos',
    unidos_de_cosmos: 'O sertão carioca está em festa, parabéns Cosmos, 60 anos de samba!',
    mocidade_de_inhauma: 'O Astro Rei, o Sol que ilumina o meu Carnaval',
    unidos_da_vila_kennedy: 'A corte de Uiara, deusa das águas, vem avisar que o ouro azul pode acabar',
    vila_kennedy: 'A corte de Uiara, deusa das águas, vem avisar que o ouro azul pode acabar',
    engenho_da_rainha: 'De braços abertos, o Engenho embala a África em berço esplendido',
    academicos_do_engenho_da_rainha: 'De braços abertos, o Engenho embala a África em berço esplendido',
    santa_marta: 'Domingo de sol na Quinta da Boa Vista',
    mocidade_unida_do_santa_marta: 'Domingo de sol na Quinta da Boa Vista',
    gato_de_bonsucesso: 'Delírios e devaneios de sua alteza real D. Maria vai com as outras',
    vila_santa_tereza: 'Os suburbanistas',
    unidos_da_vila_santa_tereza: 'Os suburbanistas',
    arame_de_ricardo: 'Pique Novo nos braços do povo',
    rosa_de_ouro: 'As sete vertentes do bem e do mal',
    villa_rica: 'Entre armas e flores, Vandré, o anjo da canção',
    unidos_da_villa_rica: 'Entre armas e flores, Vandré, o anjo da canção',
    uniao_vaz_lobo: 'Ó abre-alas que o Vaz Lobo vai passar!',
    unidos_do_uraiti: 'Terra Santa, registros da minha gente',
    // Grupo E (6ª divisão) 2008
    imperial_de_nova_iguacu: 'A viagem fantástica de Ogum Guerreiro ao inebriante universo da cerveja',
    mocidade_cidade_de_deus: 'Cartola, 100 anos de história',
    mocidade_unida_da_cidade_de_deus: 'Cartola, 100 anos de história',
    delirio_da_zona_oeste: 'Yeye Omon Ejá e a fé que deságua no mar',
    unidos_do_sacramento: 'Por ser um dia de sábado',
    infantes_da_piedade: 'Exaltação - Vida e glória de Xangô da Mangueira',
    paraiso_da_alvorada: 'Só deixo o meu Cariri, no último pau-de-arara - Luiz Gonzaga',
    boemios_de_inhauma: 'Mãe Terra - O índio, o branco e o negro. A saga em busca do pote de ouro. Primaverou!',
    canarios_laranjeiras: 'O Negro na História do Brasil',
    canarios_das_laranjeiras: 'O Negro na História do Brasil'
  },
  2007: {
    // Grupo Especial 2007
    beija_flor: 'Áfricas - Do Berço Real à Corte Brasiliana',
    beija_flor_de_nilopolis: 'Áfricas - Do Berço Real à Corte Brasiliana',
    grande_rio: 'Caxias, Caminho do Progresso, um Retrato do Brasil',
    academicos_do_grande_rio: 'Caxias, Caminho do Progresso, um Retrato do Brasil',
    mangueira: 'Minha Pátria é minha Língua, Mangueira, meu Grande Amor. Meu Samba vai ao Lácio e colhe a Última Flor',
    estacao_primeira_de_mangueira: 'Minha Pátria é minha Língua, Mangueira, meu Grande Amor. Meu Samba vai ao Lácio e colhe a Última Flor',
    tijuca: 'De Lambida em Lambida, a Tijuca dá um Click na Avenida',
    unidos_da_tijuca: 'De Lambida em Lambida, a Tijuca dá um Click na Avenida',
    viradouro: 'A Viradouro Vira o Jogo',
    unidos_do_viradouro: 'A Viradouro Vira o Jogo',
    vila_isabel: 'Metamorfoses: Do Reino Natural à Corte Popular do Carnaval - as Transformações da Vida',
    unidos_de_vila_isabel: 'Metamorfoses: Do Reino Natural à Corte Popular do Carnaval - as Transformações da Vida',
    salgueiro: 'Candaces',
    academicos_do_salgueiro: 'Candaces',
    portela: 'Os Deuses do Olimpo na Terra do Carnaval: uma Festa dos Esportes, da Saúde e da Beleza',
    imperatriz: 'Teresinhaaa, uhuhuuu!!! Vocês Querem Bacalhau?',
    imperatriz_leopoldinense: 'Teresinhaaa, uhuhuuu!!! Vocês Querem Bacalhau?',
    porto_da_pedra: 'Preto e Branco a Cores',
    unidos_do_porto_da_pedra: 'Preto e Branco a Cores',
    mocidade: 'O Futuro no Pretérito - uma História Feita à Mão',
    mocidade_independente: 'O Futuro no Pretérito - uma História Feita à Mão',
    mocidade_independente_de_padre_miguel: 'O Futuro no Pretérito - uma História Feita à Mão',
    imperio_serrano: 'Ser Diferente é Normal: o Império Serrano faz a Diferença no Carnaval',
    estacio_de_sa: 'O Tititi do Sapoti',
    estacio: 'O Tititi do Sapoti',

    // Série Ouro 2007
    sao_clemente: 'Barrados no Baile',
    caprichosos_de_pilares: 'Com todo o gás, a Caprichosos acende a chama do carnaval',
    caprichosos: 'Com todo o gás, a Caprichosos acende a chama do carnaval',
    santa_cruz: 'O Tempo que o Tempo tem',
    academicos_de_santa_cruz: 'O Tempo que o Tempo tem',
    uniao_da_ilha: 'Ripa na Tulipa, Ilha!',
    ilha: 'Ripa na Tulipa, Ilha!',
    imperio_da_tijuca: 'O Intrépido Santo Guerreiro',
    renascer_jacarepagua: 'Jacarepaguá - Fábrica de Sonhos',
    renascer_de_jacarepagua: 'Jacarepaguá - Fábrica de Sonhos',
    renascer: 'Jacarepaguá - Fábrica de Sonhos',
    cubango: 'De fio a fio na Real, pra lá pra lí. Paracambi',
    academicos_do_cubango: 'De fio a fio na Real, pra lá pra lí. Paracambi',
    rocinha: 'O Gigante Mundo dos Pequenos',
    academicos_da_rocinha: 'O Gigante Mundo dos Pequenos',
    tradicao: 'Passarinho, Passarola, quero ver Voar',
    arranco: 'A Sinfonia Brasileira das Quatro Estações',

    // Série Prata 2007
    lins_imperial: 'Chico Mendes, o Arauto da Natureza',
    inocentes: 'Chatô - A fanfarra do homem mais sério e engraçado do Brasil',
    inocentes_de_belford_roxo: 'Chatô - A fanfarra do homem mais sério e engraçado do Brasil',
    tuiuti: 'Vamos Falar de Amor',
    paraiso_do_tuiuti: 'Vamos Falar de Amor',
    unidos_de_lucas: 'Circo, Samba e Futebol: a expressão de um povo',
    lucas: 'Circo, Samba e Futebol: a expressão de um povo',
    vizinha_faladeira: 'Oduduya - a volta ao templo da criação',
    unidos_padre_miguel: 'Unidos pelos caminhos da fé, desbravando os carnavais',
    padre_miguel: 'Unidos pelos caminhos da fé, desbravando os carnavais',
    alegria_da_zona_sul: 'Negro não humilha e nem se humilha a ninguém, todas as raças já foram escravas também',
    alegria: 'Negro não humilha e nem se humilha a ninguém, todas as raças já foram escravas também',
    curicica: 'Brazil S/A... é a pátria que nos pariu!',
    parque_curicica: 'Brazil S/A... é a pátria que nos pariu!',
    uniao_do_parque_curicica: 'Brazil S/A... é a pátria que nos pariu!',
    uniao_de_jacarepagua: 'Chá: elixir da vida, herança milenar de aroma, arte e cultura',
    jacarepagua: 'Chá: elixir da vida, herança milenar de aroma, arte e cultura',
    sereno_campo_grande: 'É carnaval! A Coruja manda avisar.... Deu Águia, viva a Portela!',
    sereno_de_campo_grande: 'É carnaval! A Coruja manda avisar.... Deu Águia, viva a Portela!',
    sereno: 'É carnaval! A Coruja manda avisar.... Deu Águia, viva a Portela!',
    boi_da_ilha: 'Alô, Alô, Se Liga! Tem Boi na Linha',
    boi_da_ilha_do_governador: 'Alô, Alô, Se Liga! Tem Boi na Linha',
    praca_da_bandeira: 'Ecoa um grito de liberdade nos Quilombos da Baixada',
    independente_da_praca_da_bandeira: 'Ecoa um grito de liberdade nos Quilombos da Baixada',
    dificil_e_o_nome: 'Rio das Ostras, a pérola brasileira',
    flor_da_mina: 'O grande estadista do Brasil - João Maria José Francisco Xavier de Paula Luis Antônio Domingos Rafael de Bragança',
    flor_da_mina_do_andarai: 'O grande estadista do Brasil - João Maria José Francisco Xavier de Paula Luis Antônio Domingos Rafael de Bragança',

    // Série Bronze 2007
    vicente_de_carvalho: 'Sorria, o Circo Chegou!',
    mocidade_de_vicente_de_carvalho: 'Sorria, o Circo Chegou!',
    academicos_do_dende: 'Licença vamos pedir, pra nossa folia brincar, quem quiser entre na dança, se assim lhe agradar!',
    arrastao_cascadura: 'De Estácio de Sá ao Pão de Açúcar, o Rio nasceu na Urca',
    arrastao_de_cascadura: 'De Estácio de Sá ao Pão de Açúcar, o Rio nasceu na Urca',
    unidos_da_ponte: 'No arraial da folia o meu balão é só alegria... Viva São João!',
    ponte: 'No arraial da folia o meu balão é só alegria... Viva São João!',
    em_cima_da_hora: 'Os Tambores do Brasil',
    abolicao: 'Sou Abolição, sou forte e hoje estou com a sorte',
    academicos_da_abolicao: 'Sou Abolição, sou forte e hoje estou com a sorte',
    unidos_do_cabral: 'Tereza Santos, Quizomba, consciência e liberdade',
    cabucu: 'Da existência dos Pretos Forros, ao desenvolvimento do Méier',
    unidos_do_cabucu: 'Da existência dos Pretos Forros, ao desenvolvimento do Méier',
    jacarezinho: 'Taí... Jacarezinho de turbante traz a herança da Pequena Notável fascinante',
    unidos_do_jacarezinho: 'Taí... Jacarezinho de turbante traz a herança da Pequena Notável fascinante',
    leao_de_nova_iguacu: 'Bairro Escola, a luz da esperança para uma Nova Iguaçu',
    vigario_geral: 'Signos, sonhos do imaginário? Ou conto do Vigário?',
    academicos_de_vigario_geral: 'Signos, sonhos do imaginário? Ou conto do Vigário?',
    engenho_da_rainha: 'Ganga-Zumba, Raiz da Liberdade',
    academicos_do_engenho_da_rainha: 'Ganga-Zumba, Raiz da Liberdade',
    villa_rica: 'Carukango',
    unidos_da_villa_rica: 'Carukango',
    gato_de_bonsucesso: 'No milagre do povo brasileiro, a esperança é a última que morre',
    // Grupo de Avaliação (5ª divisão) 2007
    amarelinho: 'Isto aqui, ô ô... É um pouquinho do Brasil, iá iá...',
    coracoes_unidos_do_amarelinho: 'Isto aqui, ô ô... É um pouquinho do Brasil, iá iá...',
    unidos_anil: 'África - berço de civilizações',
    unidos_do_anil: 'África - berço de civilizações',
    uniao_vaz_lobo: 'A noite dos tambores silenciosos, a explosão de uma raça',
    arame_de_ricardo: 'Levando a vida no Arame',
    unidos_da_vila_kennedy: 'Campanhia Docas, o Cais do Porto através dos tempos',
    vila_kennedy: 'Campanhia Docas, o Cais do Porto através dos tempos',
    academicos_do_sossego: 'A nação azul e branca de Parintins',
    sossego: 'A nação azul e branca de Parintins',
    rosa_de_ouro: 'Diz no pé, toda a criação da humanidade',
    unidos_de_manguinhos: 'Pré-história de uma festa americana',
    santa_marta: 'Tradições nordestinas - Tem samba na feira',
    mocidade_unida_do_santa_marta: 'Tradições nordestinas - Tem samba na feira',
    unidos_do_uraiti: 'Uraiti brinda a folia! É carnaval dos carnavais',
    unidos_de_cosmos: 'Sou Cosmos 100% negro, da Abolição aos dias atuais',
    paraiso_da_alvorada: 'Da floresta amazônica a região banhada por igarapés',
    canarios_laranjeiras: 'www.canariosdaslaranjeiras.com.br',
    unidos_do_sacramento: 'Sacramento exalta o lendário Mano Décio da Viola',
    // Grupo E (6ª divisão) 2007
    mocidade_de_inhauma: 'A Negritude Está em Festa! Um Rei Negro É Coroado no Quilombo da Mocidade',
    mocidade_independente_de_inhauma: 'A Negritude Está em Festa! Um Rei Negro É Coroado no Quilombo da Mocidade',
    vila_santa_tereza: '50 Anos de Glórias, a Vila Canta e Conta a Sua História',
    unidos_da_vila_santa_tereza: '50 Anos de Glórias, a Vila Canta e Conta a Sua História',
    infantes_da_piedade: 'Êta Cafezinho Bom!',
    boemios_de_inhauma: 'Estácio de Sá - Da Fundação da Cidade à Universidade do Samba, Formando a Comunidade',
    delirio_da_zona_oeste: 'A Delírio Canta e Encanta com o Canto das Três Raças Brasileiras',
    mocidade_cidade_de_deus: 'Reis dos Reis',
    mocidade_unida_da_cidade_de_deus: 'Reis dos Reis',
    imperial_de_nova_iguacu: 'Alô Doçura! Imperial Conta e Canta e Brinca Primeiro Aniversário'
  },
  2006: {
    vila_isabel: 'Soy loco por ti América: a Vila canta a latinidade',
    unidos_de_vila_isabel: 'Soy loco por ti América: a Vila canta a latinidade',
    grande_rio: 'Amazonas, o eldorado é aqui',
    academicos_do_grande_rio: 'Amazonas, o eldorado é aqui',
    viradouro: 'Arquitetando folias',
    unidos_do_viradouro: 'Arquitetando folias',
    mangueira: 'Das águas do São Francisco, nasce um rio de esperança',
    estacao_primeira_de_mangueira: 'Das águas do São Francisco, nasce um rio de esperança',
    beija_flor: 'Poços de Caldas: Derrama sobre a terra suas águas milagrosas - Do caos inicial à explosão da vida',
    beija_flor_de_nilopolis: 'Poços de Caldas: Derrama sobre a terra suas águas milagrosas - Do caos inicial à explosão da vida',
    tijuca: 'Ouvindo tudo que vejo, vou vendo tudo que ouço',
    unidos_da_tijuca: 'Ouvindo tudo que vejo, vou vendo tudo que ouço',
    portela: 'Brasil marca a tua cara e mostra para o mundo',
    imperio_serrano: 'O Império do Divino',
    imperatriz: 'Um por todos e todos por um',
    imperatriz_leopoldinense: 'Um por todos e todos por um',
    mocidade: 'A vida que pedi a Deus',
    mocidade_independente: 'A vida que pedi a Deus',
    mocidade_independente_de_padre_miguel: 'A vida que pedi a Deus',
    salgueiro: 'Microcosmos: o que os olhos não vêem, o coração sente',
    academicos_do_salgueiro: 'Microcosmos: o que os olhos não vêem, o coração sente',
    porto_da_pedra: 'Bendita és tu entre as mulheres do Brasil',
    unidos_do_porto_da_pedra: 'Bendita és tu entre as mulheres do Brasil',
    caprichosos_de_pilares: 'Na folia com o Espírito Santo, o Espírito Santo caprichou!',
    caprichosos: 'Na folia com o Espírito Santo, o Espírito Santo caprichou!',
    rocinha: 'Felicidade não tem preço',
    academicos_da_rocinha: 'Felicidade não tem preço',
    estacio_de_sa: 'Quem é você?',
    estacio: 'Quem é você?',
    sao_clemente: 'De Gonzagão a Gonzaquinha: em vida de viajante',
    uniao_da_ilha: 'As minas Del Rei São João',
    ilha: 'As minas Del Rei São João',
    tradicao: 'Bahia de todos os deuses',
    renascer_jacarepagua: 'A divina comédia brasileira',
    renascer_de_jacarepagua: 'A divina comédia brasileira',
    renascer: 'A divina comédia brasileira',
    santa_cruz: 'Liberdade, igualdade e fraternidade - Um sonho chamado França',
    academicos_de_santa_cruz: 'Liberdade, igualdade e fraternidade - Um sonho chamado França',
    arranco: 'Guelédés, o retrato das almas',
    cubango: 'Na magia da escrita, a viagem do saber',
    academicos_do_cubango: 'Na magia da escrita, a viagem do saber',
    vizinha_faladeira: 'Adorável loucura na cidade do encantamento',
    alegria_da_zona_sul: 'A Alegria é show de bola',
    alegria: 'A Alegria é show de bola',

    // Série Prata 2006
    imperio_da_tijuca: 'Tijuca, Cantos, Recantos e Encantos',
    tuiuti: 'O Imperador Morava Ali, do Outro Lado do Tuiuti',
    paraiso_do_tuiuti: 'O Imperador Morava Ali, do Outro Lado do Tuiuti',
    inocentes: 'A Lenda das Sereias, Rainha do Mar',
    inocentes_de_belford_roxo: 'A Lenda das Sereias, Rainha do Mar',
    curicica: 'GLS Com a Bandeira da Alegria; o Babado da Curicica no Carnaval É Só Alegria!',
    parque_curicica: 'GLS Com a Bandeira da Alegria; o Babado da Curicica no Carnaval É Só Alegria!',
    uniao_do_parque_curicica: 'GLS Com a Bandeira da Alegria; o Babado da Curicica no Carnaval É Só Alegria!',
    unidos_de_lucas: 'Lua Viajante',
    lucas: 'Lua Viajante',
    dificil_e_o_nome: 'Olubajé, a Festa da Libertação',
    lins_imperial: 'Arraial do Pavulagem',
    flor_da_mina: 'O Direito de Ir e Vir. Da Aldeia do Andira-Y, da Cadeirinha ao Metrô, Eu Também Vou...',
    flor_da_mina_do_andarai: 'O Direito de Ir e Vir. Da Aldeia do Andira-Y, da Cadeirinha ao Metrô, Eu Também Vou...',
    praca_da_bandeira: 'O Sertão Vai Virar Mar, o Velho Chico Quem Vem Avisar',
    independente_da_praca_da_bandeira: 'O Sertão Vai Virar Mar, o Velho Chico Quem Vem Avisar',
    boi_da_ilha: 'O Amanhã',
    boi_da_ilha_do_governador: 'O Amanhã',
    uniao_de_jacarepagua: 'Alô, Alô, Intendente! Aquele Abraço!',
    jacarepagua: 'Alô, Alô, Intendente! Aquele Abraço!',
    unidos_da_ponte: 'Da Cor do Pecado',
    ponte: 'Da Cor do Pecado',

    // Série Bronze 2006
    unidos_padre_miguel: 'Das Lágrimas do Tupã, Nasce o Fruto Divino: O Guaraná',
    padre_miguel: 'Das Lágrimas do Tupã, Nasce o Fruto Divino: O Guaraná',
    sereno_campo_grande: 'Do Oiapoque ao Chuí, o Sereno é Todo Brasil',
    sereno_de_campo_grande: 'Do Oiapoque ao Chuí, o Sereno é Todo Brasil',
    sereno: 'Do Oiapoque ao Chuí, o Sereno é Todo Brasil',
    jacarezinho: 'Jacarezinho Guerreiro, Mostra Que a África é Aqui',
    unidos_do_jacarezinho: 'Jacarezinho Guerreiro, Mostra Que a África é Aqui',
    unidos_do_cabral: 'Do Berço Humilde aos Braços do Povo - Benedita da Silva, a História de uma Vida',
    abolicao: 'Água, Terra, Fogo e Ar; Os Espíritos da Natureza Clamam Pela Vida',
    academicos_da_abolicao: 'Água, Terra, Fogo e Ar; Os Espíritos da Natureza Clamam Pela Vida',
    cabucu: 'A Mão Que Varre Este Chão, Segura Com Firmeza Essa Nação',
    unidos_do_cabucu: 'A Mão Que Varre Este Chão, Segura Com Firmeza Essa Nação',
    vigario_geral: 'Cantos e Encantos, Um Acalanto Para Uiara',
    academicos_de_vigario_geral: 'Cantos e Encantos, Um Acalanto Para Uiara',
    villa_rica: 'Malandragem, Adeus: Com Exceção do Zé o Resto é Mané',
    unidos_da_villa_rica: 'Malandragem, Adeus: Com Exceção do Zé o Resto é Mané',
    leao_de_nova_iguacu: 'Quem Acredita Sempre Alcança',
    engenho_da_rainha: 'A Sucata no Engenho é Luxo na Terra do Samba',
    academicos_do_engenho_da_rainha: 'A Sucata no Engenho é Luxo na Terra do Samba',
    vicente_de_carvalho: 'África, Alma Gêmea Brasileira',
    mocidade_de_vicente_de_carvalho: 'África, Alma Gêmea Brasileira',
    gato_de_bonsucesso: 'No Esplendor de uma Noite fez-se a Magia de um ser Milenar: Gato, do Egito ao Imaginário Popular',
    arrastao_cascadura: 'Dudu Alabukun do Arrastão Visita a Terra dos Yorubás',
    arrastao_de_cascadura: 'Dudu Alabukun do Arrastão Visita a Terra dos Yorubás',
    canarios_laranjeiras: 'Bahia de Caribé',
    canarios: 'Bahia de Caribé',
    canarios_das_laranjeiras: 'Bahia de Caribé',
    // Grupo de Avaliação (5ª divisão) 2006
    em_cima_da_hora: 'Festa dos deuses afro-brasileiros',
    academicos_do_dende: 'Com trabalho e cultura os afros-descendentes constroem o Brasil',
    arame_de_ricardo: 'O esplendor das maravilhas, Brasil de tudo dá',
    unidos_de_manguinhos: 'Tia Alice e o seu país das maravilhas',
    academicos_do_sossego: 'Me engana que eu gosto no circo da vida!',
    sossego: 'Me engana que eu gosto no circo da vida!',
    unidos_de_cosmos: 'Cosmos faz a festa na Intendente',
    unidos_da_vila_kennedy: 'Da Corte Real ao Pan. o Rio é Rei',
    vila_kennedy: 'Da Corte Real ao Pan. o Rio é Rei',
    santa_marta: 'Santa Marta nas asas da imaginação',
    mocidade_unida_do_santa_marta: 'Santa Marta nas asas da imaginação',
    paraiso_da_alvorada: 'Sou do Morro do Alemão, sou Paraíso de coração',
    unidos_do_uraiti: 'Portela, partícula do samba a brilhar com a Uraiti na Avenida',
    unidos_anil: 'Reflexos do Eldorado',
    unidos_do_anil: 'Reflexos do Eldorado',
    uniao_vaz_lobo: 'Madureira bom de samba, bom de bola, história e estória',
    unidos_do_sacramento: 'O prazer do cheiro',
    academicos_da_barra_da_tijuca: 'Paz, um grito de liberdade e igualdade para todos',
    // Grupo E (6ª divisão) 2006
    rosa_de_ouro: 'Rosa de Ouro é comércio, festa e arte na Feira de Caruaru',
    amarelinho: 'De Pinóquio ao vídeo game. O Amarelinho conta a irreverência dos brinquedos',
    coracoes_unidos_do_amarelinho: 'De Pinóquio ao vídeo game. O Amarelinho conta a irreverência dos brinquedos',
    vila_santa_tereza: 'Que comédia é essa?',
    unidos_da_vila_santa_tereza: 'Que comédia é essa?',
    mocidade_de_inhauma: 'Zé Ketti, a voz do morro sou eu mesmo sim senhor',
    mocidade_independente_de_inhauma: 'Zé Ketti, a voz do morro sou eu mesmo sim senhor',
    delirio_da_zona_oeste: 'A Delírio neste universo de fantasia, encanta a passarela com mistério e magia',
    infantes_da_piedade: 'O bailado do mestre-sala e porta-bandeira, Manoel Dionísio, nossa bandeira',
    mocidade_cidade_de_deus: 'As águas vão rolar para a Mocidade ver o que vai dar',
    mocidade_unida_da_cidade_de_deus: 'As águas vão rolar para a Mocidade ver o que vai dar',
    boemios_de_inhauma: 'Se ficar o bicho pega, sacode a poeira Boêmios, vai passar na Avenida um samba popular'
  },
  2005: {
    beija_flor: 'O Vento Corta as Terras dos Pampas. Em Nome do Pai, do Filho e do Espírito Guarani, Sete Povos na Fé e na Dor... Sete Missões de Amor',
    beija_flor_de_nilopolis: 'O Vento Corta as Terras dos Pampas. Em Nome do Pai, do Filho e do Espírito Guarani, Sete Povos na Fé e na Dor... Sete Missões de Amor',
    tijuca: 'Entrou por Um Lado, Saiu pelo Outro... Quem Quiser que Invente Outro!',
    unidos_da_tijuca: 'Entrou por Um Lado, Saiu pelo Outro... Quem Quiser que Invente Outro!',
    grande_rio: 'Alimentar o Corpo e a Alma Faz Bem!',
    academicos_do_grande_rio: 'Alimentar o Corpo e a Alma Faz Bem!',
    imperatriz: 'Uma Delirante Confusão Fabulística',
    imperatriz_leopoldinense: 'Uma Delirante Confusão Fabulística',
    salgueiro: 'Do Fogo que Ilumina a Vida, Salgueiro É Chama que Não se Apaga',
    academicos_do_salgueiro: 'Do Fogo que Ilumina a Vida, Salgueiro É Chama que Não se Apaga',
    mangueira: 'Mangueira Energiza a Avenida. O Carnaval É Pura Energia e a Energia É o Nosso Desafio',
    estacao_primeira_de_mangueira: 'Mangueira Energiza a Avenida. O Carnaval É Pura Energia e a Energia É o Nosso Desafio',
    porto_da_pedra: 'Carnaval - Festa Profana',
    unidos_do_porto_da_pedra: 'Carnaval - Festa Profana',
    viradouro: 'A Viradouro É Só Sorriso!',
    unidos_do_viradouro: 'A Viradouro É Só Sorriso!',
    mocidade: 'Buon Mangiare, Mocidade! A Arte Está na Mesa',
    mocidade_independente: 'Buon Mangiare, Mocidade! A Arte Está na Mesa',
    mocidade_independente_de_padre_miguel: 'Buon Mangiare, Mocidade! A Arte Está na Mesa',
    vila_isabel: 'Singrando em Mares Bravios... E Construindo o Futuro',
    unidos_de_vila_isabel: 'Singrando em Mares Bravios... E Construindo o Futuro',
    caprichosos_de_pilares: 'Carnaval, Doce Ilusão. A Gente Se Vê Aqui no Meio da Multidão: 20 Anos de Liga',
    caprichosos: 'Carnaval, Doce Ilusão. A Gente Se Vê Aqui no Meio da Multidão: 20 Anos de Liga',
    imperio_serrano: 'Um Grito que Ecoa no Ar. Homem/Natureza - O Perfeito Equilíbrio',
    portela: 'Nós Podemos: Oito Idéias para Mudar o Mundo!',
    tradicao: 'De Sol a Sol, de Sol à Soja. Um Negócio da China!',
    rocinha: 'Um Mundo sem Fronteiras',
    academicos_da_rocinha: 'Um Mundo sem Fronteiras',
    uniao_da_ilha: 'Das Veredas dos Trilhos a Um Sonho de Fé... A Ilha Traz a Conquista do Pináculo, Corcovado Tentação!',
    ilha: 'Das Veredas dos Trilhos a Um Sonho de Fé... A Ilha Traz a Conquista do Pináculo, Corcovado Tentação!',
    sao_clemente: 'Velha É a Vovozinha: a São Clemente Enrugadinha e Gostosinha',
    santa_cruz: 'Rio - Conquistas e Glórias de Uma Cidade de Histórias',
    academicos_de_santa_cruz: 'Rio - Conquistas e Glórias de Uma Cidade de Histórias',
    alegria_da_zona_sul: 'Teatro Rival - 70 Anos de Resistência Cultural',
    alegria: 'Teatro Rival - 70 Anos de Resistência Cultural',
    cubango: 'O Fruto da África de Todos os Deuses no Brasil de Fé. Candomblé...',
    academicos_do_cubango: 'O Fruto da África de Todos os Deuses no Brasil de Fé. Candomblé...',
    vizinha_faladeira: '222 Gil, o Expresso da Cultura do Brasil',
    renascer_jacarepagua: 'Espelho, Espelho Meu!',
    renascer_de_jacarepagua: 'Espelho, Espelho Meu!',
    renascer: 'Espelho, Espelho Meu!',
    tuiuti: 'Cravo de Ouro, Eu Também Sou da Lira e Não Quero Negar',
    paraiso_do_tuiuti: 'Cravo de Ouro, Eu Também Sou da Lira e Não Quero Negar',
    uniao_de_jacarepagua: 'Iriruama-arara-o-ama por Toda Eternidade',
    uniao_jacarepagua: 'Iriruama-arara-o-ama por Toda Eternidade',

    // Série Prata 2005
    estacio_de_sa: 'Arte Negra na Legendária Bahia',
    estacio: 'Arte Negra na Legendária Bahia',
    arranco: 'Quem vai Querer?',
    arranco_do_engenho_de_dentro: 'Quem vai Querer?',
    boi_da_ilha: 'As Águas de Oxalá',
    boi_da_ilha_do_governador: 'As Águas de Oxalá',
    lins_imperial: 'O Bêbado e a Equilibrista. O Show tem que Continuar...',
    inocentes: 'O Ouro do Lixo - De onde vai, para onde vem. Reciclando com o Pé no Futuro',
    inocentes_de_belford_roxo: 'O Ouro do Lixo - De onde vai, para onde vem. Reciclando com o Pé no Futuro',
    unidos_da_ponte: 'E Eles Verão a Deus',
    ponte: 'E Eles Verão a Deus',
    imperio_da_tijuca: 'Sargentelli Carioca do Brasil. É Samba, é Alegria, é Mulata nota mil',
    unidos_de_lucas: 'Mar Baiano em Noite de Gala',
    lucas: 'Mar Baiano em Noite de Gala',
    praca_da_bandeira: 'Josué de Castro: Ecoa um Grito contra a Fome, pela Cidadania e pela Paz na Terra',
    independente_da_praca_da_bandeira: 'Josué de Castro: Ecoa um Grito contra a Fome, pela Cidadania e pela Paz na Terra',
    jacarezinho: 'Monarco, Voz e Memória do Samba, um Passado de Glória',
    unidos_do_jacarezinho: 'Monarco, Voz e Memória do Samba, um Passado de Glória',
    leao_de_nova_iguacu: 'Na Magia do Palco da Vida. Emilinha Borba, a Rainha do Brasil!',
    vicente_de_carvalho: 'Da Lenda à História de Itaguaí',
    mocidade_de_vicente_de_carvalho: 'Da Lenda à História de Itaguaí',

    // Série Bronze 2005
    curicica: 'Bahia de São Salvador, o Porto Seguro do Brasil',
    parque_curicica: 'Bahia de São Salvador, o Porto Seguro do Brasil',
    uniao_do_parque_curicica: 'Bahia de São Salvador, o Porto Seguro do Brasil',
    flor_da_mina: 'Andira-Y - Uma celebridade adocicada com 440 anos de história',
    flor_da_mina_do_andarai: 'Andira-Y - Uma celebridade adocicada com 440 anos de história',
    dificil_e_o_nome: 'Retiro dos Artistas, proteção e gratidão a todos os artistas do Brasil',
    engenho_da_rainha: 'Rosa vermelha, rosa amarela, rosa branca, rosa chá... Até Rosa barroca o carnaval dá',
    academicos_do_engenho_da_rainha: 'Rosa vermelha, rosa amarela, rosa branca, rosa chá... Até Rosa barroca o carnaval dá',
    unidos_do_cabral: 'Amir Haddad, da Lapa ao Cabral... Carnavalizando o teatro, teatralizando o carnaval',
    gato_de_bonsucesso: 'Rio, a mais maravilhosa das cidades',
    arrastao_cascadura: 'O Rio em ação é Pan no carnaval do Arrastão',
    arrastao_de_cascadura: 'O Rio em ação é Pan no carnaval do Arrastão',
    villa_rica: 'Em sua viagem ambiental, Villa Rica recicla o carnaval',
    unidos_da_villa_rica: 'Em sua viagem ambiental, Villa Rica recicla o carnaval',
    canarios_laranjeiras: 'O Brasil põem na mesa o banquete do povo para acabar com a fome',
    canarios: 'O Brasil põem na mesa o banquete do povo para acabar com a fome',
    canarios_das_laranjeiras: 'O Brasil põem na mesa o banquete do povo para acabar com a fome',
    abolicao: 'Neste carnaval, a Acadêmicos da Abolição é surreal',
    academicos_da_abolicao: 'Neste carnaval, a Acadêmicos da Abolição é surreal',
    cabucu: 'Pindorama, paraíso de belezas naturais, hoje terra de todos, depois só Brasil',
    unidos_do_cabucu: 'Pindorama, paraíso de belezas naturais, hoje terra de todos, depois só Brasil',
    unidos_anil: 'Vila Isabel, berço do samba',
    unidos_do_anil: 'Vila Isabel, berço do samba',
    academicos_da_barra_da_tijuca: 'A revolta de Netuno contra a poluição das águas',
    unidos_do_sacramento: 'Do barro ao jarro, uma história feita à mão',
    // Grupo de Avaliação (5ª divisão) 2005
    unidos_padre_miguel: 'Abram Alas que Eu Quero Passar. Sou Carnaval Carioca, Sou Unidos de Padre Miguel',
    padre_miguel: 'Abram Alas que Eu Quero Passar. Sou Carnaval Carioca, Sou Unidos de Padre Miguel',
    sereno_campo_grande: 'Uma Estrela Imortal - Clara Nunes',
    sereno_de_campo_grande: 'Uma Estrela Imortal - Clara Nunes',
    sereno: 'Uma Estrela Imortal - Clara Nunes',
    vigario_geral: 'Respeitável Público, o Circo Chegou',
    academicos_de_vigario_geral: 'Respeitável Público, o Circo Chegou',
    em_cima_da_hora: 'Mãe Baiana, Signo da Africanidade Carioca',
    academicos_do_dende: 'Na História do Relógio, Tudo tem Hora Certa',
    unidos_de_cosmos: 'Com a Fina Flor da Malandragem, Cosmos Pede Passagem',
    santa_marta: 'Todo Dia Era Dia de Índio',
    mocidade_unida_do_santa_marta: 'Todo Dia Era Dia de Índio',
    academicos_do_sossego: 'Mata para que Te Quero...',
    sossego: 'Mata para que Te Quero...',
    unidos_da_vila_kennedy: 'A Vila Exalta Volta Redonda. Um Sonho Feito de Aço e Ousadia',
    vila_kennedy: 'A Vila Exalta Volta Redonda. Um Sonho Feito de Aço e Ousadia',
    paraiso_da_alvorada: 'Realidade ou Ilusão? O Paraíso Conta a Abolição',
    unidos_de_manguinhos: 'Viajando na Própria História, Manguinhos Revive... E Tá Danado de Bom',
    boemios_de_inhauma: 'O Místico, o Sagrado e o Profano... Boêmios Exalta o Folclore Brasileiro',
    delirio_da_zona_oeste: 'Delírio, Previsões e Profecias, com Nostradamus na Folia',
    mocidade_cidade_de_deus: 'Brasil Feito a Mão',
    mocidade_unida_da_cidade_de_deus: 'Brasil Feito a Mão',
    // Grupo E (6ª divisão) 2005
    unidos_do_uraiti: 'Rildo Menezes, Um Amigo do Rei. Do País do Futebol para o Mundo',
    arame_de_ricardo: 'O Arame Arma a Lona da Alegria. Respeitável Público - Assim Anuncia o Apresentador do Espetáculo...',
    uniao_vaz_lobo: 'Da Escravidão à Ascensão, o Negro que Deu Certo',
    unidos_de_vaz_lobo: 'Da Escravidão à Ascensão, o Negro que Deu Certo',
    mocidade_de_inhauma: 'A Lenda da Vitória-régia',
    mocidade_independente_de_inhauma: 'A Lenda da Vitória-régia',
    vila_santa_tereza: 'Max Lopes, na Magia da Criação',
    unidos_da_vila_santa_tereza: 'Max Lopes, na Magia da Criação',
    imperial_de_nova_iguacu: 'Uma Viagem Imperial de Queluz à Madureira, Rumo ao Centenário de Natal'
  },
  2004: {
    beija_flor: 'Manõa, Manaus, Amazônia, Terra Santa: Alimenta o Corpo, Equilibra a Alma e Transmite a Paz',
    beija_flor_de_nilopolis: 'Manõa, Manaus, Amazônia, Terra Santa: Alimenta o Corpo, Equilibra a Alma e Transmite a Paz',
    tijuca: 'O Sonho da Criação e a Criação do Sonho. A Arte da Ciência no Tempo do Impossível',
    unidos_da_tijuca: 'O Sonho da Criação e a Criação do Sonho. A Arte da Ciência no Tempo do Impossível',
    mangueira: 'Mangueira Redescobre a Estrada Real... E Deste Eldorado Faz Seu Carnaval',
    estacao_primeira_de_mangueira: 'Mangueira Redescobre a Estrada Real... E Deste Eldorado Faz Seu Carnaval',
    viradouro: 'Pediu pra Pará, Parou! Com a Viradouro Eu Vou pro Círio de Nazaré',
    unidos_do_viradouro: 'Pediu pra Pará, Parou! Com a Viradouro Eu Vou pro Círio de Nazaré',
    imperatriz: 'Breazail',
    imperatriz_leopoldinense: 'Breazail',
    salgueiro: 'A Cana que Aqui se Planta, Tudo Dá... Até Energia! Álcool, o Combustível do Futuro',
    academicos_do_salgueiro: 'A Cana que Aqui se Planta, Tudo Dá... Até Energia! Álcool, o Combustível do Futuro',
    portela: 'Lendas e Mistérios da Amazônia',
    mocidade: 'Não Corra, não Mate, não Morra. Pegue Carona com a Mocidade!',
    mocidade_independente: 'Não Corra, não Mate, não Morra. Pegue Carona com a Mocidade!',
    mocidade_independente_de_padre_miguel: 'Não Corra, não Mate, não Morra. Pegue Carona com a Mocidade!',
    imperio_serrano: 'Aquarela Brasileira',
    grande_rio: 'Vamos Vestir a Camisinha, Meu Amor!',
    academicos_do_grande_rio: 'Vamos Vestir a Camisinha, Meu Amor!',
    porto_da_pedra: 'Sou Tigre, Sou Porto, da Pedra à Internet: O Mensageiro na História da Vida do Leva e Traz',
    unidos_do_porto_da_pedra: 'Sou Tigre, Sou Porto, da Pedra à Internet: O Mensageiro na História da Vida do Leva e Traz',
    tradicao: 'Contos de Areia',
    caprichosos_de_pilares: 'Xuxa e Seu Reino Encantado no Carnaval da Imaginação',
    caprichosos: 'Xuxa e Seu Reino Encantado no Carnaval da Imaginação',
    sao_clemente: 'Boi Voador Sobre o Recife: Cordel da Galhofa Nacional',
    vila_isabel: 'A Vila É Para Ti...',
    unidos_de_vila_isabel: 'A Vila É Para Ti...',
    santa_cruz: 'Nas Páginas do Brasil, Santa Cruz Escreve Sua História',
    academicos_de_santa_cruz: 'Nas Páginas do Brasil, Santa Cruz Escreve Sua História',
    rocinha: 'O Mago do Novo, João do Povo',
    academicos_da_rocinha: 'O Mago do Novo, João do Povo',
    uniao_de_jacarepagua: 'Rio de Janeiro, o Rio que o Mundo Inteiro Ama',
    uniao_jacarepagua: 'Rio de Janeiro, o Rio que o Mundo Inteiro Ama',
    cubango: 'Cubango é Shopping no Mundo do Toma Lá, Dá Cá',
    academicos_do_cubango: 'Cubango é Shopping no Mundo do Toma Lá, Dá Cá',
    alegria_da_zona_sul: 'Dorival Caymmi, o Mar e o Tempo nas Areias de Copacabana',
    alegria: 'Dorival Caymmi, o Mar e o Tempo nas Areias de Copacabana',
    uniao_da_ilha: 'Com Pandeiro ou sem Pandeiro... Eu Brinco. Com Dinheiro ou sem Dinheiro... Eu Também Brinco!',
    ilha: 'Com Pandeiro ou sem Pandeiro... Eu Brinco. Com Dinheiro ou sem Dinheiro... Eu Também Brinco!',
    tuiuti: 'Olha que Coisa Mais Linda, o Poeta Está no Paraíso',
    paraiso_do_tuiuti: 'Olha que Coisa Mais Linda, o Poeta Está no Paraíso',
    estacio_de_sa: 'A Estácio é Dez, o Brasil é Mil e a Fome é Zero',
    estacio: 'A Estácio é Dez, o Brasil é Mil e a Fome é Zero',
    inocentes: 'Sorria! Sou Rio, Sou Inocentes, Sou Pan, Serei Olimpíadas',
    inocentes_de_belford_roxo: 'Sorria! Sou Rio, Sou Inocentes, Sou Pan, Serei Olimpíadas',
    inocentes_da_baixada: 'Sorria! Sou Rio, Sou Inocentes, Sou Pan, Serei Olimpíadas',
    leao_de_nova_iguacu: 'Insone Planeta Insano',
    leao_nova_iguacu: 'Insone Planeta Insano',
    lins_imperial: '75 Anos da Mangueira. É Bom Se Segurar que a Poeira Vai Subir!',
    lins: '75 Anos da Mangueira. É Bom Se Segurar que a Poeira Vai Subir!',
    // Série Prata (Grupo B) 2004
    vizinha_faladeira: 'A Bela Adormecida',
    renascer_jacarepagua: 'A Riqueza da Criação em Cada Canto Desse Chão',
    renascer_de_jacarepagua: 'A Riqueza da Criação em Cada Canto Desse Chão',
    imperio_da_tijuca: 'A Império da Tijuca É Doce, mas não É Mole não!',
    jacarezinho: 'Unisuam no Mundo Jacaré, Coruja É Rei',
    unidos_do_jacarezinho: 'Unisuam no Mundo Jacaré, Coruja É Rei',
    unidos_da_ponte: 'Hei de Torcer, Torcer, Torcer... América, 100 Anos de Paixão',
    unidos_de_lucas: 'Da Pedra Bonita ao Resgate Social, Itaboraí Uma História sem Igual',
    boi_da_ilha: 'Uni-duni-tê, Brincando, Construí Um Mundo Novo pra Você',
    boi_da_ilha_do_governador: 'Uni-duni-tê, Brincando, Construí Um Mundo Novo pra Você',
    arranco: 'Maria Augusta, o Sonho nas Estrelas',
    academicos_da_barra_da_tijuca: 'Luz, Câmera e Ação, Cacá Diegues na Barra da Tijuca, é Pura Emoção!',
    curicica: 'Verdade pra Quem Viveu, Miragem pra Quem não Viu, Invasão de Amor e Paz nas Terras do Meu Brasil',
    uniao_do_parque_curicica: 'Verdade pra Quem Viveu, Miragem pra Quem não Viu, Invasão de Amor e Paz nas Terras do Meu Brasil',
    cabucu: 'Therezinha Monte - A Guerreira do Samba e Seus 20 Anos de Folia na Cabuçu',
    unidos_do_cabucu: 'Therezinha Monte - A Guerreira do Samba e Seus 20 Anos de Folia na Cabuçu',
    villa_rica: 'Odoiá, a Poderosa Força das Águas, o Símbolo Gerador da Vida',
    unidos_da_villa_rica: 'Odoiá, a Poderosa Força das Águas, o Símbolo Gerador da Vida',

    // Série Bronze 2004
    praca_da_bandeira: 'Oswaldo Cruz, o médico do Brasil no Palácio da Saúde',
    independente_da_praca_da_bandeira: 'Oswaldo Cruz, o médico do Brasil no Palácio da Saúde',
    vicente_de_carvalho: 'Brasil, flor amorosa de três raças',
    mocidade_de_vicente_de_carvalho: 'Brasil, flor amorosa de três raças',
    engenho_da_rainha: 'São amados os Jorges brasileiros',
    academicos_do_engenho_da_rainha: 'São amados os Jorges brasileiros',
    abolicao: 'Brasil, Rico por Natureza e Grande pela Pobreza',
    academicos_da_abolicao: 'Brasil, Rico por Natureza e Grande pela Pobreza',
    canarios_laranjeiras: 'Bahia com H',
    canarios: 'Bahia com H',
    canarios_das_laranjeiras: 'Bahia com H',
    dificil_e_o_nome: 'Vinte anos de glória da Liesa',
    arrastao_cascadura: 'Quem tem padrinho desfila com emoção nos 30 anos do Arrastão',
    arrastao_de_cascadura: 'Quem tem padrinho desfila com emoção nos 30 anos do Arrastão',
    unidos_anil: 'Glória Perez, a mensageira da paz!',
    unidos_do_anil: 'Glória Perez, a mensageira da paz!',
    santa_marta: 'Do sonho à realidade, o que será de nossas crianças',
    mocidade_unida_do_santa_marta: 'Do sonho à realidade, o que será de nossas crianças',
    unidos_da_vila_kennedy: 'Que rei sou eu?',
    vila_kennedy: 'Que rei sou eu?',
    academicos_do_sossego: 'Hoje é Dia de Feijão',
    sossego: 'Hoje é Dia de Feijão',
    em_cima_da_hora: 'Uai, nós somos brasileiros',
    // Grupo de Avaliação (5ª divisão) 2004
    flor_da_mina: 'O carnaval ganhou mais vida com a influência africana através do Salgueiro',
    flor_da_mina_do_andarai: 'O carnaval ganhou mais vida com a influência africana através do Salgueiro',
    unidos_do_cabral: 'Tributo à Neguinho da Beija-Flor - 25 anos de fé e raiz',
    gato_de_bonsucesso: 'O Gato Conta e Encanta com a Estrela, Renato Lage',
    folioes_de_botafogo: 'Um conto Tapajó-Madeira, Foliões enfeitando a fauna brasileira',
    boemios_de_inhauma: 'A Sabedoria é a Justiça para ser feliz - Xangô',
    unidos_de_cosmos: 'Cosmos viaja nos sonhos de Ney Roriz sem medo de ser feliz',
    sereno_campo_grande: 'Da cana-caiana à purinha...',
    sereno_de_campo_grande: 'Da cana-caiana à purinha...',
    sereno: 'Da cana-caiana à purinha...',
    unidos_de_manguinhos: 'De Zé Pereira ao Rei Momo atual, a Manguinhos reconta a história do carnaval',
    academicos_do_dende: 'O cruzeiro que traz o real desembarca no carnaval',
    vigario_geral: 'Arlênio Lívio, a Bandeira do Samba',
    academicos_de_vigario_geral: 'Arlênio Lívio, a Bandeira do Samba',
    mocidade_de_inhauma: 'Sonhando, Brincando, sou Criança, sou o Samba',
    imperial_de_nova_iguacu: 'Reciclar com criatividade, é construir com glória',
    // Grupo E (6ª divisão) 2004
    mocidade_cidade_de_deus: 'Olodumaré, o senhor do destino',
    mocidade_unida_da_cidade_de_deus: 'Olodumaré, o senhor do destino',
    unidos_padre_miguel: 'Bangu, glória em séculos de história',
    padre_miguel: 'Bangu, glória em séculos de história',
    paraiso_da_alvorada: 'Da floresta amazônica à região banhada por igarapés',
    delirio_da_zona_oeste: 'Delirando com saudades dos antigos carnavais',
    uniao_vaz_lobo: 'Portela... Vida, arte e glória - 80 anos de história',
    vila_santa_tereza: 'Na ginga do samba, 70 anos de glórias da Associação das Escolas de Samba',
    unidos_da_vila_santa_tereza: 'Na ginga do samba, 70 anos de glórias da Associação das Escolas de Samba',
    arame_de_ricardo: 'Lafond, sua vida, suas glórias... Hoje o Arame conta sua história',
    unidos_do_uraiti: 'Abram alas para a folia, aí vem a Uraiti',
    infantes_da_piedade: 'Sorria, você está em Piedade, lugar de sambistas de verdade',
    uniao_de_guaratiba: 'Não há mal que sempre dure e que uma fezinha na sorte não cure'
  },
  2003: {
    beija_flor: 'O Povo conta a sua história: saco vazio não para em pé, a mão que faz a guerra, faz a paz',
    beija_flor_de_nilopolis: 'O Povo conta a sua história: saco vazio não para em pé, a mão que faz a guerra, faz a paz',
    mangueira: 'Os dez mandamentos! O samba da paz canta a saga da liberdade',
    estacao_primeira_de_mangueira: 'Os dez mandamentos! O samba da paz canta a saga da liberdade',
    grande_rio: 'O Brasil que vale...',
    academicos_do_grande_rio: 'O Brasil que vale...',
    imperatriz: 'Nem todo pirata tem perna de pau, o olho de vidro e a cara de mau',
    imperatriz_leopoldinense: 'Nem todo pirata tem perna de pau, o olho de vidro e a cara de mau',
    mocidade: 'Para sempre no seu coração, carnaval da doação',
    mocidade_independente: 'Para sempre no seu coração, carnaval da doação',
    mocidade_independente_de_padre_miguel: 'Para sempre no seu coração, carnaval da doação',
    viradouro: 'A Viradouro canta e conta Bibi – Uma homenagem ao teatro brasileiro',
    unidos_do_viradouro: 'A Viradouro canta e conta Bibi – Uma homenagem ao teatro brasileiro',
    salgueiro: 'Salgueiro, minha paixão, minha raiz - 50 Anos de glória',
    academicos_do_salgueiro: 'Salgueiro, minha paixão, minha raiz - 50 Anos de glória',
    portela: 'Ontem, hoje e sempre Cinelândia - O samba entra em cena na Broadway Brasileira',
    tijuca: 'Agudás: os que levaram a África no coração e trouxeram para o coração da África, o Brasil!',
    unidos_da_tijuca: 'Agudás: os que levaram a África no coração e trouxeram para o coração da África, o Brasil!',
    caprichosos_de_pilares: 'Zumbi, rei de Palmares e herói do Brasil. A história que não foi contada',
    caprichosos: 'Zumbi, rei de Palmares e herói do Brasil. A história que não foi contada',
    porto_da_pedra: 'Os donos da rua - um jeitinho brasileiro de ser',
    unidos_do_porto_da_pedra: 'Os donos da rua - um jeitinho brasileiro de ser',
    imperio_serrano: 'E onde houver trevas que se faça a luz',
    tradicao: 'O Brasil é penta, R é 9 - O fenômeno iluminado',
    santa_cruz: 'Do universo teatral à ribalta do carnaval',
    academicos_de_santa_cruz: 'Do universo teatral à ribalta do carnaval',
    sao_clemente: 'Mangaratiba, uma História de Lutas para todos que Amam a Terra e a Liberdade',
    uniao_da_ilha: 'Chega em seu cavalinho azul uma bruxinha boa. A Ilha trouxe do céu Maria Clara Machado',
    ilha: 'Chega em seu cavalinho azul uma bruxinha boa. A Ilha trouxe do céu Maria Clara Machado',
    vila_isabel: 'Oscar Niemeyer, o arquiteto no Recanto da Princesa',
    unidos_de_vila_isabel: 'Oscar Niemeyer, o arquiteto no Recanto da Princesa',
    tuiuti: 'Tuiuti desfila o Brasil nas Telas de Portinari',
    paraiso_do_tuiuti: 'Tuiuti desfila o Brasil nas Telas de Portinari',
    estacio_de_sa: 'Um Banho da Natureza. Cachoeiras de Macacu',
    estacio: 'Um Banho da Natureza. Cachoeiras de Macacu',
    inocentes: 'O gênio da Inocentes e a lâmpada maravilhosa',
    inocentes_de_belford_roxo: 'O gênio da Inocentes e a lâmpada maravilhosa',
    inocentes_da_baixada: 'O gênio da Inocentes e a lâmpada maravilhosa',
    uniao_de_jacarepagua: 'O cupim é do capim',
    uniao_jacarepagua: 'O cupim é do capim',
    leao_de_nova_iguacu: 'Beleza: a Eterna Busca do Ser',
    leao_nova_iguacu: 'Beleza: a Eterna Busca do Ser',
    cubango: 'Cândido Mendes, um século de paixão na história da educação',
    academicos_do_cubango: 'Cândido Mendes, um século de paixão na história da educação',
    rocinha: 'Nas asas da realização entre glórias e tradições. A Rocinha faz a festa dos 100 anos de um clube campeão. Sou Tricolor de Coração!',
    academicos_da_rocinha: 'Nas asas da realização entre glórias e tradições. A Rocinha faz a festa dos 100 anos de um clube campeão. Sou Tricolor de Coração!',
    unidos_da_ponte: 'De Graham Bell à Sérgio Motta - Um Salto para a Modernidade',
    ponte: 'De Graham Bell à Sérgio Motta - Um Salto para a Modernidade',
    boi_da_ilha: 'Em 500 Anos de Glórias, Cabo Frio conta sua História',
    boi_da_ilha_do_governador: 'Em 500 Anos de Glórias, Cabo Frio conta sua História',
    // Série Prata (Grupo B) 2003
    lins_imperial: 'Segura Marimba, Aroldo Melodia vem aí!',
    lins: 'Segura Marimba, Aroldo Melodia vem aí!',
    alegria_da_zona_sul: 'Festa do quilombo na coroação de um rei negro',
    alegria: 'Festa do quilombo na coroação de um rei negro',
    renascer_jacarepagua: 'Arré égua! Hoje nós vamos pras comédias!',
    renascer_de_jacarepagua: 'Arré égua! Hoje nós vamos pras comédias!',
    academicos_da_barra_da_tijuca: 'É arte e carnaval! A Barra da Tijuca apresenta o Teatro do Oprimido na vida real',
    curicica: 'Da Criação a Reconstrução - 90 anos do Mercadão de Madureira',
    uniao_do_parque_curicica: 'Da Criação a Reconstrução - 90 anos do Mercadão de Madureira',
    arranco: 'Saravá! Negritude, Saravá!',
    vizinha_faladeira: 'Todo mundo tem família – A história é a mesma, só muda o endereço',
    jacarezinho: 'Jacarezinho roda, roda, roda e avisa: que saudades do Velho Guerreiro - Chacrinha!',
    unidos_do_jacarezinho: 'Jacarezinho roda, roda, roda e avisa: que saudades do Velho Guerreiro - Chacrinha!',
    imperio_da_tijuca: 'A magia imperial põe a mão na massa e encanta a massa na Sapucaí',
    villa_rica: 'Do Trigo da Terra... Arte do Pão',
    unidos_da_villa_rica: 'Do Trigo da Terra... Arte do Pão',
    em_cima_da_hora: 'XVª Região - Nossa vida, nosso progresso, nossa paixão...',
    academicos_do_sossego: 'Sossego atravessa a baía na Barca da Folia',
    sossego: 'Sossego atravessa a baía na Barca da Folia',

    // Série Bronze 2003
    unidos_de_lucas: 'Bernard do vôlei, uma Jornada de Sucesso',
    lucas: 'Bernard do vôlei, uma Jornada de Sucesso',
    cabucu: 'Cores, brilhos e fantasias, abram alas para a folia',
    unidos_do_cabucu: 'Cores, brilhos e fantasias, abram alas para a folia',
    dificil_e_o_nome: 'O Notável Stepan Nercessian - de Cristalina para o sucesso',
    engenho_da_rainha: 'Das trevas para a luz, a eterna luta do bem contra o mal',
    academicos_do_engenho_da_rainha: 'Das trevas para a luz, a eterna luta do bem contra o mal',
    abolicao: 'Guaiá, Guapi, Guarim, Guapimirim - A Nascente do Amor',
    academicos_da_abolicao: 'Guaiá, Guapi, Guarim, Guapimirim - A Nascente do Amor',
    vicente_de_carvalho: 'Santos Dumont, o Pai da Aviação',
    mocidade_de_vicente_de_carvalho: 'Santos Dumont, o Pai da Aviação',
    canarios_laranjeiras: 'A Criação da Luz nas Noites Carajás',
    canarios: 'A Criação da Luz nas Noites Carajás',
    canarios_das_laranjeiras: 'A Criação da Luz nas Noites Carajás',
    unidos_anil: 'A necessidade é a mãe da criatividade, e quem não tem cão caça com gato',
    unidos_do_anil: 'A necessidade é a mãe da criatividade, e quem não tem cão caça com gato',
    unidos_da_vila_kennedy: 'Num mundo de informática, a Vila Kennedy processa os dados da folia',
    vila_kennedy: 'Num mundo de informática, a Vila Kennedy processa os dados da folia',
    santa_marta: 'Santa Marta samba e canta com Carlinho de Jesus',
    mocidade_unida_do_santa_marta: 'Santa Marta samba e canta com Carlinho de Jesus',
    folioes_de_botafogo: 'Elza Soares - Zumbi do morro e do samba',
    folioes: 'Elza Soares - Zumbi do morro e do samba',
    mocidade_de_inhauma: 'Ilê Saim à nação malê',
    mocidade_independente_de_inhauma: 'Ilê Saim à nação malê',
    // Grupo de Avaliação (5ª divisão) 2003
    praca_da_bandeira: 'Bio-diversidade com Justiça Ambiental: O Ouro Verde Voltará a Brilhar',
    independente_da_praca_da_bandeira: 'Bio-diversidade com Justiça Ambiental: O Ouro Verde Voltará a Brilhar',
    arrastao_cascadura: 'Tem Jangada no Mar, Hoje Tem Arrastão',
    arrastao_de_cascadura: 'Tem Jangada no Mar, Hoje Tem Arrastão',
    unidos_do_cabral: 'Cabral e Salgueiro, Um Centenário de Samba e Alegria!',
    boemios_de_inhauma: 'Do Iapoque ao Chuí, Yes Sou Mais Brasil!',
    vigario_geral: 'Ari Barroso, Mister Samba',
    academicos_de_vigario_geral: 'Ari Barroso, Mister Samba',
    sereno_campo_grande: 'Carrum Novalis, Carnevale, Carnaval. Das Ruas aos Salões... Recordar É Viver!',
    sereno_de_campo_grande: 'Carrum Novalis, Carnevale, Carnaval. Das Ruas aos Salões... Recordar É Viver!',
    sereno: 'Carrum Novalis, Carnevale, Carnaval. Das Ruas aos Salões... Recordar É Viver!',
    academicos_do_dende: 'O Brasil e os Seres Fantásticos',
    unidos_de_manguinhos: 'No Sonho do Carnaval, o Mangue Virou Paraíso e Manguinhos Afirma: O Futuro É Aqui',
    imperial_de_nova_iguacu: 'Alô, Alô, Carmen Miranda',
    gato_de_bonsucesso: 'Tem Banana na Banda, Tem Gato na Tuba, Estou na Área, Se Me Derrubar É Pênalti',
    vila_santa_tereza: 'A Cor do Pecado',
    unidos_da_vila_santa_tereza: 'A Cor do Pecado',
    delirio_da_zona_oeste: 'Um Passeio pela Estação de Ramos, Encantada com a Nobre Imperatriz, Delirando com o Samba Leopoldinense, Um Mergulho no Piscinão',
    // Grupo E (6ª divisão) 2003
    flor_da_mina: 'São Gonçalo visita São Sebastião e conta sua história',
    flor_da_mina_do_andarai: 'São Gonçalo visita São Sebastião e conta sua história',
    unidos_de_cosmos: 'Cosmos 5.5 reverencia Heitor dos Prazeres',
    mocidade_cidade_de_deus: 'E a minha infância aonde andará?',
    mocidade_unida_da_cidade_de_deus: 'E a minha infância aonde andará?',
    uniao_vaz_lobo: 'O folclore dos primeiros imigrantes em Terras Brasilis',
    arame_de_ricardo: 'Se o lixo é o luxo, para quê a Arame quer o lixo?',
    unidos_padre_miguel: 'Unidos pela preservação, somos mensageiros da floresta',
    padre_miguel: 'Unidos pela preservação, somos mensageiros da floresta',
    unidos_do_uraiti: 'Um, dois, três, com a Uraiti sou criança outra vez',
    uniao_de_guaratiba: 'Sacode, mexe-mexe, vamos ver o que vai dar. Na era do zodíaco cada um tem seu lugar'
  },
  2002: {
    mangueira: 'Brazil com Z é pra cabra da peste, Brasil com S é nação do Nordeste',
    estacao_primeira_de_mangueira: 'Brazil com Z é pra cabra da peste, Brasil com S é nação do Nordeste',
    beija_flor: 'O Brasil dá o ar da sua graça. De Ícaro a Rubem Berta, o ímpeto de voar',
    beija_flor_de_nilopolis: 'O Brasil dá o ar da sua graça. De Ícaro a Rubem Berta, o ímpeto de voar',
    imperatriz: 'Goitacazes... Tupi or not tupi in a south american way',
    imperatriz_leopoldinense: 'Goitacazes... Tupi or not tupi in a south american way',
    mocidade: 'O Grande Circo Místico',
    mocidade_independente: 'O Grande Circo Místico',
    mocidade_independente_de_padre_miguel: 'O Grande Circo Místico',
    viradouro: 'Viradouro, Viramundo, rei do mundo',
    unidos_do_viradouro: 'Viradouro, Viramundo, rei do mundo',
    salgueiro: 'Asas de um sonho. Viajando com o Salgueiro, o orgulho de ser brasileiro...',
    academicos_do_salgueiro: 'Asas de um sonho. Viajando com o Salgueiro, o orgulho de ser brasileiro...',
    grande_rio: 'Os papagaios amarelos nas terras encantadas do Maranhão',
    academicos_do_grande_rio: 'Os papagaios amarelos nas terras encantadas do Maranhão',
    portela: 'Amazonas, esse desconhecido. Delírios e verdades do Eldorado Verde',
    imperio_serrano: 'Aclamação e coroação do Imperador da Pedra do Reino: Ariano Suassuna',
    tijuca: 'O sol brilha eternamente sobre o mundo de língua portuguesa',
    unidos_da_tijuca: 'O sol brilha eternamente sobre o mundo de língua portuguesa',
    porto_da_pedra: 'Serra acima, rumo a terra dos Coroados',
    unidos_do_porto_da_pedra: 'Serra acima, rumo a terra dos Coroados',
    caprichosos_de_pilares: 'Deu pra ti! Tô em alto astral! Tô com Porto Alegre, trilegal!',
    caprichosos: 'Deu pra ti! Tô em alto astral! Tô com Porto Alegre, trilegal!',
    tradicao: 'Os encantos da Costa do Sol',
    sao_clemente: 'Guapimirim, paraíso ecológico abençoado pelo Dedo de Deus',
    santa_cruz: 'Papel - Das Origens à Folia - História, Arte e Magia',
    academicos_de_santa_cruz: 'Papel - Das Origens à Folia - História, Arte e Magia',
    vila_isabel: 'O glorioso Nilton Santos... Sua bola, sua vida, nossa Vila...',
    unidos_de_vila_isabel: 'O glorioso Nilton Santos... Sua bola, sua vida, nossa Vila...',
    uniao_da_ilha: 'Folias de Caxias: de João a João... É o carnaval da União',
    ilha: 'Folias de Caxias: de João a João... É o carnaval da União',
    tuiuti: 'Arlindo, Arlequins e Querubins: Um Carnaval no Paraíso',
    paraiso_do_tuiuti: 'Arlindo, Arlequins e Querubins: Um Carnaval no Paraíso',
    leao_de_nova_iguacu: 'Do Esplendor Diamantino aos Sonhos Dourados de Juscelino',
    leao_nova_iguacu: 'Do Esplendor Diamantino aos Sonhos Dourados de Juscelino',
    boi_da_ilha: 'Boi da Ilha é Holambra, a Tulipa Brasileira',
    boi_da_ilha_do_governador: 'Boi da Ilha é Holambra, a Tulipa Brasileira',
    rocinha: 'Na Rocinha, o povo é sempre notícia',
    academicos_da_rocinha: 'Na Rocinha, o povo é sempre notícia',
    estacio_de_sa: 'Nos Braços do Povo, na Passarela do Samba... Cinqüenta Anos de O Dia',
    estacio: 'Nos Braços do Povo, na Passarela do Samba... Cinqüenta Anos de O Dia',
    uniao_de_jacarepagua: 'Asas: sonho de muitos, privilégio de poucos, tecnologia de todos',
    uniao_jacarepagua: 'Asas: sonho de muitos, privilégio de poucos, tecnologia de todos',
    unidos_da_ponte: 'De Minas para o Brasil, o Mártir da Nova República',
    ponte: 'De Minas para o Brasil, o Mártir da Nova República',
    unidos_da_villa_rica: 'Sou Rio, sou Grande, sou Villa Rica do Norte',
    villa_rica: 'Sou Rio, sou Grande, sou Villa Rica do Norte',
    imperio_da_tijuca: 'Vossa excelência: feijão com arroz',
    // Série Prata (Grupo B) 2002
    cubango: 'África, o exuberante paraíso negro',
    academicos_do_cubango: 'África, o exuberante paraíso negro',
    inocentes: 'É carnaval, é tititi, é São João, é Meriti',
    inocentes_de_belford_roxo: 'É carnaval, é tititi, é São João, é Meriti',
    inocentes_da_baixada: 'É carnaval, é tititi, é São João, é Meriti',
    jacarezinho: 'Jacarezinho brincando com Daniel Azulay nos 25 anos da Turma do Lambe-lambe',
    unidos_do_jacarezinho: 'Jacarezinho brincando com Daniel Azulay nos 25 anos da Turma do Lambe-lambe',
    arranco: 'Feira de São Cristóvão, o Nordeste também é Aqui',
    vizinha_faladeira: 'Nem tudo que reluz é ouro',
    alegria_da_zona_sul: 'O Sonho Dourado de Percy',
    alegria: 'O Sonho Dourado de Percy',
    lins_imperial: 'Os Cucumbis: a trajetória do samba',
    lins: 'Os Cucumbis: a trajetória do samba',
    renascer_jacarepagua: 'Dos dias de reis aos contos históricos nos 500 anos de Angra',
    renascer_de_jacarepagua: 'Dos dias de reis aos contos históricos nos 500 anos de Angra',
    academicos_do_sossego: 'Andar com Fé eu Vou... Brasil, Tua Alma é Barroca',
    sossego: 'Andar com Fé eu Vou... Brasil, Tua Alma é Barroca',
    em_cima_da_hora: 'A poesia anda de bonde e a Em Cima da Hora conta essa linda história',
    cabucu: 'Se reciclar não vai faltar',
    unidos_do_cabucu: 'Se reciclar não vai faltar',
    folioes_de_botafogo: 'Deus ajuda a quem cedo madruga?',

    // Série Bronze 2002
    academicos_da_barra_da_tijuca: 'Tijuca - Da magia imperial ao atual cenário republicano, pode me chamar de tijucano!',
    curicica: 'Sou índio, sou branco, sou negro, sou Brasil, sou brasileiro, Eu nasci para bailar',
    parque_curicica: 'Sou índio, sou branco, sou negro, sou Brasil, sou brasileiro, Eu nasci para bailar',
    uniao_do_parque_curicica: 'Sou índio, sou branco, sou negro, sou Brasil, sou brasileiro, Eu nasci para bailar',
    unidos_de_lucas: 'Centenário de Paulo da Portela',
    lucas: 'Centenário de Paulo da Portela',
    engenho_da_rainha: 'Sonho de criança, um mundo colorido do faz-de-conta',
    academicos_do_engenho_da_rainha: 'Sonho de criança, um mundo colorido do faz-de-conta',
    dificil_e_o_nome: 'Central do Brasil, Orgulho de uma Nação',
    unidos_anil: 'Hoje tem Alegria: Holimech, Piolim e Anélia... Tá certo ou não Tá?',
    unidos_do_anil: 'Hoje tem Alegria: Holimech, Piolim e Anélia... Tá certo ou não Tá?',
    santa_marta: 'Eu sou o Rio. Eu sou Boêmio. Eu sou a Lapa.',
    mocidade_unida_do_santa_marta: 'Eu sou o Rio. Eu sou Boêmio. Eu sou a Lapa.',
    canarios_laranjeiras: 'O rei da alegria',
    canarios: 'O rei da alegria',
    canarios_das_laranjeiras: 'O rei da alegria',
    unidos_da_vila_kennedy: 'Sou Negra, sou Raça, sou Brasil, sou Zezé Mota',
    vila_kennedy: 'Sou Negra, sou Raça, sou Brasil, sou Zezé Mota',
    mocidade_de_inhauma: 'E por que não Falar em Flores?',
    mocidade_independente_de_inhauma: 'E por que não Falar em Flores?',
    boemios_de_inhauma: 'Quem sou eu? Sou índio, sou branco, sou negro, sou miscigenação!',
    imperial_de_nova_iguacu: 'Sonhar, criar e conquistar',
    // Grupo de Avaliação (5ª divisão) 2002
    vicente_de_carvalho: 'Índio, o Nativo Brasileiro',
    mocidade_de_vicente_de_carvalho: 'Índio, o Nativo Brasileiro',
    abolicao: 'Nada Se Perde, Tudo Se Recicla',
    academicos_da_abolicao: 'Nada Se Perde, Tudo Se Recicla',
    vigario_geral: 'A Metamorfose da Vida',
    academicos_de_vigario_geral: 'A Metamorfose da Vida',
    vila_santa_tereza: 'Nas Asas da Ilusão, Deixei Viajar Meu Coração',
    unidos_da_vila_santa_tereza: 'Nas Asas da Ilusão, Deixei Viajar Meu Coração',
    gato_de_bonsucesso: 'O Gato em Alto Astral Mostra a Beleza Zodiacal',
    unidos_do_cabral: 'Palácio Tiradentes, 75 Anos de História do Parlamento Brasileiro',
    academicos_do_dende: 'De Azul e Branco o Dendê Canta a Bossa Nova, Chega de Saudades...',
    infantes_da_piedade: 'Bola Preta - 84 Anos de Resistência e Glória. Quem não Chora, não Mama, a Infantes Vem Contar a Sua História',
    unidos_de_manguinhos: 'Ab. Initio, Ab. Eterno, Fiat Lux... E Deus Criou o Homem',
    arrastao_cascadura: 'De Confete e Serpentina Vou Brincar o Carnaval',
    arrastao_de_cascadura: 'De Confete e Serpentina Vou Brincar o Carnaval',
    mocidade_cidade_de_deus: 'Brincadeiras, Sonhos e Travessuras',
    mocidade_unida_da_cidade_de_deus: 'Brincadeiras, Sonhos e Travessuras',
    unidos_padre_miguel: 'Brasil de Ouro, Cinco Séculos de Tesouro',
    unidos_de_padre_miguel: 'Brasil de Ouro, Cinco Séculos de Tesouro',
    // Grupo E (6ª divisão) 2002
    praca_da_bandeira: 'No Movimento das Águas, Sou Fonte de Vida e Luta em Defesa da Preservação',
    independente_da_praca_da_bandeira: 'No Movimento das Águas, Sou Fonte de Vida e Luta em Defesa da Preservação',
    sereno_campo_grande: 'Mitos, Ritos e Danças... Bahia Terra da Esperança',
    sereno_de_campo_grande: 'Mitos, Ritos e Danças... Bahia Terra da Esperança',
    sereno: 'Mitos, Ritos e Danças... Bahia Terra da Esperança',
    delirio_da_zona_oeste: 'A Seropédica Legal É o Delírio Neste Carnaval',
    arame_de_ricardo: 'E o Bicho Virou Homem',
    unidos_do_uraiti: 'Luz - Do Início da Vida ao Novo Milênio',
    uniao_de_guaratiba: 'Brilha a Luz, Reluz o Ouro, Salve Oxum e Seus Tesouros',
    uniao_vaz_lobo: 'Velhas Guardas, Antigas Sentinelas do Samba'
  },
  2001: {
    imperatriz: 'Cana-caiana, cana roxa, cana fita, cana preta, amarela, pernambuco... Quero vê descê o cuco, na pancada do ganzá',
    imperatriz_leopoldinense: 'Cana-caiana, cana roxa, cana fita, cana preta, amarela, pernambuco... Quero vê descê o cuco, na pancada do ganzá',
    beija_flor: 'A saga de Agotime, Maria mineira Naê',
    beija_flor_de_nilopolis: 'A saga de Agotime, Maria mineira Naê',
    mangueira: 'A seiva da vida',
    estacao_primeira_de_mangueira: 'A seiva da vida',
    salgueiro: 'Salgueiro no mar de Xarayés, é Pantanal, é carnaval',
    academicos_do_salgueiro: 'Salgueiro no mar de Xarayés, é Pantanal, é carnaval',
    viradouro: 'Os Sete Pecados Capitais',
    unidos_do_viradouro: 'Os Sete Pecados Capitais',
    grande_rio: 'Gentileza, o profeta saído do fogo',
    academicos_do_grande_rio: 'Gentileza, o profeta saído do fogo',
    mocidade: 'Paz e harmonia - A Mocidade é alegria',
    mocidade_independente: 'Paz e harmonia - A Mocidade é alegria',
    mocidade_independente_de_padre_miguel: 'Paz e harmonia - A Mocidade é alegria',
    tradicao: 'Hoje é domingo, é alegria. Vamos sorrir e cantar!',
    tijuca: 'Tijuca, com Nélson Rodrigues, pelo buraco da fechadura',
    unidos_da_tijuca: 'Tijuca, com Nélson Rodrigues, pelo buraco da fechadura',
    portela: 'Querer é Poder',
    imperio_serrano: 'O Rio corre pro mar',
    caprichosos_de_pilares: 'Goiás, um sonho de amor no coração do Brasil',
    caprichosos: 'Goiás, um sonho de amor no coração do Brasil',
    uniao_da_ilha: 'A União faz a força, com muita energia',
    ilha: 'A União faz a força, com muita energia',
    tuiuti: 'Um mouro no quilombo. Isto a história registra!',
    paraiso_do_tuiuti: 'Um mouro no quilombo. Isto a história registra!',
    porto_da_pedra: 'Um sonho possível: crescer e viver! Agora é lei',
    unidos_do_porto_da_pedra: 'Um sonho possível: crescer e viver! Agora é lei',
    sao_clemente: 'A São Clemente Mostrou, e Nada Mudou nesse Brasil Gigante',
    santa_cruz: 'Mário Lago, na Rolança do Tempo, uma Vida de Histórias',
    academicos_de_santa_cruz: 'Mário Lago, na Rolança do Tempo, uma Vida de Histórias',
    vila_isabel: 'Estado maravilhoso cheios de encantos mil',
    unidos_de_vila_isabel: 'Estado maravilhoso cheios de encantos mil',
    villa_rica: 'Da Vila Olímpica à Villa Rica, Chiquinho da Mangueira, um Exemplo de Vida',
    unidos_da_villa_rica: 'Da Vila Olímpica à Villa Rica, Chiquinho da Mangueira, um Exemplo de Vida',
    boi_da_ilha: 'Orun-Ayê',
    boi_da_ilha_do_governador: 'Orun-Ayê',
    estacio_de_sa: 'E aí Tem Patrocínio ? Tenho, José',
    estacio: 'E aí Tem Patrocínio ? Tenho, José',
    leao_de_nova_iguacu: 'Allah-la-ô, um Carnaval das Arábias',
    leao_nova_iguacu: 'Allah-la-ô, um Carnaval das Arábias',
    imperio_da_tijuca: 'Macaé, a princesinha do Atlântico',
    unidos_da_ponte: 'Em Azul e Branco, Meu Coração se Deixou Levar',
    ponte: 'Em Azul e Branco, Meu Coração se Deixou Levar',
    inocentes: 'Região dos Lagos, a Inocentes é folia na terra do sal e do sol',
    inocentes_de_belford_roxo: 'Região dos Lagos, a Inocentes é folia na terra do sal e do sol',
    inocentes_da_baixada: 'Região dos Lagos, a Inocentes é folia na terra do sal e do sol',
    em_cima_da_hora: 'Goiá tacá amopí - O campo das delícias',
    // Série Prata (Grupo B) 2001
    rocinha: 'E Deus criou a mulher',
    academicos_da_rocinha: 'E Deus criou a mulher',
    uniao_de_jacarepagua: 'A magia da dança',
    uniao_jacarepagua: 'A magia da dança',
    jacarezinho: 'Maracanã, 50 anos de emoções',
    unidos_do_jacarezinho: 'Maracanã, 50 anos de emoções',
    arranco: 'Oh, Que Saudades que Eu Tenho !',
    lins_imperial: 'O Canto da Guerreira - Homenagem a Clara Nunes',
    lins: 'O Canto da Guerreira - Homenagem a Clara Nunes',
    cubango: 'A Cubango mostra tua raça, Niterói é teu berço, a cidade te abraça',
    academicos_do_cubango: 'A Cubango mostra tua raça, Niterói é teu berço, a cidade te abraça',
    renascer_jacarepagua: 'Ousadia de um Homem a Frente do Seu Tempo - Nelson Carneiro',
    renascer_de_jacarepagua: 'Ousadia de um Homem a Frente do Seu Tempo - Nelson Carneiro',
    cabucu: 'Cabuçu canta e encanta com o canto das sereias',
    unidos_do_cabucu: 'Cabuçu canta e encanta com o canto das sereias',
    folioes_de_botafogo: 'Quando 3001 chegar',
    vizinha_faladeira: 'Uarará, o fruto da vida',
    unidos_da_vila_kennedy: 'Paraíba, o Portal das Américas',
    vila_kennedy: 'Paraíba, o Portal das Américas',
    dificil_e_o_nome: 'O Gigante Suburbano - Norte Shopping',

    // Série Bronze 2001
    alegria_da_zona_sul: 'Um País de Todas as Raças',
    alegria: 'Um País de Todas as Raças',
    academicos_do_sossego: 'Nação Guaykuru, um Império no Rio Paraguai',
    sossego: 'Nação Guaykuru, um Império no Rio Paraguai',
    unidos_de_lucas: 'Agnaldo Timóteo, o Filho de Dona Catarina',
    lucas: 'Agnaldo Timóteo, o Filho de Dona Catarina',
    canarios_laranjeiras: 'O Rei da Alegria',
    canarios: 'O Rei da Alegria',
    canarios_das_laranjeiras: 'O Rei da Alegria',
    unidos_anil: 'Anil da Cor do Mar, um Ato de Amor',
    unidos_do_anil: 'Anil da Cor do Mar, um Ato de Amor',
    curicica: 'Rio 2001, uma Virada Carioca',
    parque_curicica: 'Rio 2001, uma Virada Carioca',
    uniao_do_parque_curicica: 'Rio 2001, uma Virada Carioca',
    engenho_da_rainha: 'Engenho da Rainha, 51 anos: uma boa idéia',
    academicos_do_engenho_da_rainha: 'Engenho da Rainha, 51 anos: uma boa idéia',
    imperial_de_nova_iguacu: 'A saga de Ologum-Etê, o príncipe encantado das águas e das matas',
    santa_marta: 'Brasil, Lugar de Toda Pobreza, Educação é a Solução',
    mocidade_unida_do_santa_marta: 'Brasil, Lugar de Toda Pobreza, Educação é a Solução',
    mocidade_de_inhauma: 'Radialismo esportivo: de Luiz Mendes à José Carlos Araújo, 60 anos de glórias',
    mocidade_independente_de_inhauma: 'Radialismo esportivo: de Luiz Mendes à José Carlos Araújo, 60 anos de glórias',
    arrastao_cascadura: 'Brasil, mostra a sua cara',
    arrastao_de_cascadura: 'Brasil, mostra a sua cara',
    unidos_padre_miguel: 'Trinca de Ouro - Mocidade e seus tesouros',
    padre_miguel: 'Trinca de Ouro - Mocidade e seus tesouros',
    // Grupo de Avaliação (5ª divisão) 2001
    academicos_da_barra_da_tijuca: 'A Barra da Tijuca faz sua viagem encantada com seu golfinho coroado',
    boemios_de_inhauma: 'Das trevas à luz - Oh! Mãe África Okê Arô',
    abolicao: 'Miscigenação, a Cara do Povo',
    academicos_da_abolicao: 'Miscigenação, a Cara do Povo',
    vila_santa_tereza: 'Palmares, a festa da liberdade',
    unidos_da_vila_santa_tereza: 'Palmares, a festa da liberdade',
    unidos_do_cabral: 'Zeca Pagodinho e seu jeito moleque',
    infantes_da_piedade: 'Guaraná - A Bateria Natural de Energia no Carnaval',
    mocidade_cidade_de_deus: 'A paz é possível',
    mocidade_unida_da_cidade_de_deus: 'A paz é possível',
    vicente_de_carvalho: 'No Carnaval, o Rio de Janeiro dá o Tom da Folia',
    mocidade_de_vicente_de_carvalho: 'No Carnaval, o Rio de Janeiro dá o Tom da Folia',
    unidos_de_manguinhos: 'Na Virada do Milênio, Manguinhos é a Festa do Folclore Brasileiro',
    vigario_geral: 'África, Glória e Êxtase',
    academicos_de_vigario_geral: 'África, Glória e Êxtase',
    arrastao_de_sao_joao: 'Palmares, um Canto de Liberdade',
    sereno_campo_grande: 'O mundo mágico do circo',
    sereno_de_campo_grande: 'O mundo mágico do circo',
    sereno: 'O mundo mágico do circo',
    // Grupo E (6ª divisão) 2001
    academicos_do_dende: 'Kid Morengueira, o Malandro no Dendê',
    gato_de_bonsucesso: 'Ilha Grande, a Pérola da Costa Verde',
    arame_de_ricardo: 'Fernando Moreno, Sem Medo de Ser Feliz!',
    uniao_de_guaratiba: 'Atlântica, a Lenda do Paraíso Perdido',
    uniao_vaz_lobo: 'Meu Querido Vaz Lobo... É Bairro, É Raça, É Samba, É União',
    delirio_da_zona_oeste: 'Viajando para o Espaço Sideral, Encantado com o Universo, Vou Brincar o Carnaval',
    unidos_do_uraiti: 'O Tempo da Criação... E Se Fez o Mundo'
  },
  2000: {
    imperatriz: 'Quem descobriu o Brasil, foi seu Cabral, no dia 22 de abril, dois meses depois do carnaval',
    imperatriz_leopoldinense: 'Quem descobriu o Brasil, foi seu Cabral, no dia 22 de abril, dois meses depois do carnaval',
    beija_flor: 'Brasil, um coração que pulsa forte, pátria de todos ou terra de ninguém?',
    beija_flor_de_nilopolis: 'Brasil, um coração que pulsa forte, pátria de todos ou terra de ninguém?',
    viradouro: 'Brasil: visões de paraísos e infernos',
    unidos_do_viradouro: 'Brasil: visões de paraísos e infernos',
    mocidade: 'Verde, amarelo, branco, anil, colorem o Brasil no ano 2000',
    mocidade_independente: 'Verde, amarelo, branco, anil, colorem o Brasil no ano 2000',
    mocidade_independente_de_padre_miguel: 'Verde, amarelo, branco, anil, colorem o Brasil no ano 2000',
    tijuca: 'Terra dos Papagaios... Navegar foi preciso!',
    unidos_da_tijuca: 'Terra dos Papagaios... Navegar foi preciso!',
    salgueiro: 'Sou rei, sou Salgueiro, meu reinado é brasileiro',
    academicos_do_salgueiro: 'Sou rei, sou Salgueiro, meu reinado é brasileiro',
    mangueira: 'Dom Obá II - Rei dos esfarrapados, príncipe do povo',
    estacao_primeira_de_mangueira: 'Dom Obá II - Rei dos esfarrapados, príncipe do povo',
    uniao_da_ilha: 'Pra não dizer que não falei das flores',
    ilha: 'Pra não dizer que não falei das flores',
    grande_rio: 'Carnaval à vista - Não fomos catequizados, fizemos carnaval',
    academicos_do_grande_rio: 'Carnaval à vista - Não fomos catequizados, fizemos carnaval',
    portela: 'Trabalhadores do Brasil, a época de Getúlio Vargas',
    caprichosos_de_pilares: 'Brasil, teu Espírito é Santo',
    caprichosos: 'Brasil, teu Espírito é Santo',
    tradicao: 'Liberdade! Sou negro, raça e tradição',
    vila_isabel: 'Academia indígena de letras - Eu sou índio, eu também sou imortal',
    unidos_de_vila_isabel: 'Academia indígena de letras - Eu sou índio, eu também sou imortal',
    porto_da_pedra: 'Ordem, progresso, amor e folia no milênio de fantasia',
    unidos_do_porto_da_pedra: 'Ordem, progresso, amor e folia no milênio de fantasia',
    // Série Ouro 2000
    imperio_serrano: 'Os canhões de Guararapes',
    tuiuti: 'Um Monarca na Fuzarca',
    paraiso_do_tuiuti: 'Um Monarca na Fuzarca',
    em_cima_da_hora: 'Oswaldo Cruz, a saga de um herói brasileiro',
    sao_clemente: 'No ano 2000, a São Clemente é Tupi com Sergipe na Sapucaí',
    inocentes: 'Petrópolis, roxo de amor por você',
    inocentes_de_belford_roxo: 'Petrópolis, roxo de amor por você',
    inocentes_da_baixada: 'Petrópolis, roxo de amor por você',
    santa_cruz: 'Brasil, do extrativismo à reciclagem, 500 anos de riqueza',
    academicos_de_santa_cruz: 'Brasil, do extrativismo à reciclagem, 500 anos de riqueza',
    imperio_da_tijuca: 'O ouro vermelho de Pati do Alferes',
    estacio_de_sa: 'Envergo, Mas Não Quebro',
    estacio: 'Envergo, Mas Não Quebro',
    rocinha: 'O sonho da França Antártica de Villegagnon',
    academicos_da_rocinha: 'O sonho da França Antártica de Villegagnon',
    jacarezinho: 'Do Barão à fundação, 100 anos a serviço da nação',
    unidos_do_jacarezinho: 'Do Barão à fundação, 100 anos a serviço da nação',
    cubango: 'Por uma independência de fato',
    academicos_do_cubango: 'Por uma independência de fato',
    cabucu: 'Brasil 500... Ano 2000, Cabral faz a festa no Brasil',
    unidos_do_cabucu: 'Brasil 500... Ano 2000, Cabral faz a festa no Brasil',
    // Série Prata (Grupo B) 2000
    leao_de_nova_iguacu: 'O Leão no Caminho do Ouro',
    leao_nova_iguacu: 'O Leão no Caminho do Ouro',
    unidos_da_ponte: 'As Damas do Samba - D. Zica e D. Neuma',
    ponte: 'As Damas do Samba - D. Zica e D. Neuma',
    villa_rica: 'Coração de Três Raças',
    unidos_da_villa_rica: 'Coração de Três Raças',
    boi_da_ilha: 'Paranapuan - Governador na História de uma Ilha, Memórias de uma Nação',
    boi_da_ilha_do_governador: 'Paranapuan - Governador na História de uma Ilha, Memórias de uma Nação',
    uniao_de_jacarepagua: 'O vento que venta lá, venta cá',
    uniao_jacarepagua: 'O vento que venta lá, venta cá',
    lins_imperial: 'No ano 2000, o Rei Conga é cultura nos 500 anos do Brasil',
    lins: 'No ano 2000, o Rei Conga é cultura nos 500 anos do Brasil',
    arranco: 'Brasil, 500 Anos em três raças',
    folioes_de_botafogo: 'Palmares em Festa',
    academicos_do_sossego: 'Bahia em Quatro Tempos : de Caymmi ao Axé, Música Baiana leva Fé',
    sossego: 'Bahia em Quatro Tempos : de Caymmi ao Axé, Música Baiana leva Fé',
    unidos_de_lucas: 'Se eu não cumprir promessa, me processa',
    engenho_da_rainha: 'Nos 500 anos, o Engenho engrossa o caldo e mostra a cana',
    academicos_do_engenho_da_rainha: 'Nos 500 anos, o Engenho engrossa o caldo e mostra a cana',
    arrastao_cascadura: 'Caxambu, da hidrópolis teal a corte no carnaval',
    arrastao_de_cascadura: 'Caxambu, da hidrópolis teal a corte no carnaval',

    // Série Bronze 2000
    unidos_da_vila_kennedy: 'Criança Brasil: Um Sonho, Uma Esperança...',
    vila_kennedy: 'Criança Brasil: Um Sonho, Uma Esperança...',
    renascer_jacarepagua: 'O Início da História com Certidões e Vitórias',
    renascer_de_jacarepagua: 'O Início da História com Certidões e Vitórias',
    renascer: 'O Início da História com Certidões e Vitórias',
    dificil_e_o_nome: 'Nos 500 Anos de Brasil, o Meu Rio Continua Lindo!!!',
    vizinha_faladeira: 'Mata Atlântica, SOS nos 500 Anos do Brasil',
    unidos_padre_miguel: 'Bahia de Todos os Negros',
    padre_miguel: 'Bahia de Todos os Negros',
    canarios_laranjeiras: 'Canários em Louvação',
    canarios: 'Canários em Louvação',
    canarios_das_laranjeiras: 'Canários em Louvação',
    santa_marta: 'Jamaica, Bahia, Rio e Afro Pop',
    mocidade_unida_do_santa_marta: 'Jamaica, Bahia, Rio e Afro Pop',
    mocidade_de_inhauma: 'Canta Brasil, Dança Mocidade, 500 Anos de Felicidade',
    mocidade_independente_de_inhauma: 'Canta Brasil, Dança Mocidade, 500 Anos de Felicidade',
    mocidade_cidade_de_deus: 'Abram-alas à Comissão de Frente e a Porta-bandeira da Imperatriz',
    mocidade_unida_da_cidade_de_deus: 'Abram-alas à Comissão de Frente e a Porta-bandeira da Imperatriz',
    boemios_de_inhauma: 'A Borboleta da Imaginação Pousa em Sua Flor Maior...',
    arrastao_de_sao_joao: 'Brasileiros, Quem Somos Nós???',
    vigario_geral: 'Nessa Terra Brasil',
    academicos_de_vigario_geral: 'Nessa Terra Brasil',
    // Grupo de Avaliação (5ª divisão) 2000
    alegria_da_zona_sul: 'Negro, quem és',
    alegria: 'Negro, quem és',
    curicica: 'Na Virada do Milênio, a Esperança de um Povo',
    parque_curicica: 'Na Virada do Milênio, a Esperança de um Povo',
    uniao_do_parque_curicica: 'Na Virada do Milênio, a Esperança de um Povo',
    imperial_de_nova_iguacu: 'Chegou o ano 2000, Manoel Reis, personalidade iguaçuana fez história no Brasil',
    unidos_anil: 'Luxo e Nobreza, Sensualidade e Beleza, as Magias da Seda',
    unidos_do_anil: 'Luxo e Nobreza, Sensualidade e Beleza, as Magias da Seda',
    sereno_campo_grande: 'Adelino Moreira, um boêmio nos 500 anos do Brasil',
    sereno_de_campo_grande: 'Adelino Moreira, um boêmio nos 500 anos do Brasil',
    sereno: 'Adelino Moreira, um boêmio nos 500 anos do Brasil',
    vila_santa_tereza: 'Riquezas Mil do Amado Brasil',
    unidos_da_vila_santa_tereza: 'Riquezas Mil do Amado Brasil',
    unidos_do_cabral: 'A estrela Elke brilha na folia de Momo',
    infantes_da_piedade: 'Oruam nas estações do mundo',
    academicos_do_dende: 'Dos Filhos deste Solo sou Mãe Gentil, Muito Prazer Pátria Brasil',
    unidos_do_valeria: 'Valéria canta e samba o sucesso de Bonsucesso',
    uniao_de_guaratiba: 'De Pascoal a Cabral. Terra à vista! Brasil',
    arame_de_ricardo: 'Parabéns prá Você',
    // Grupo E (6ª divisão) 2000
    academicos_da_barra_da_tijuca: 'Da Barra da Tijuca para o Brasil 2000',
    abolicao: 'Brasil Te Amo Ainda Mais',
    academicos_da_abolicao: 'Brasil Te Amo Ainda Mais',
    vicente_de_carvalho: 'Brasil, 500 Anos de Cultura Folclórica',
    mocidade_de_vicente_de_carvalho: 'Brasil, 500 Anos de Cultura Folclórica',
    unidos_de_manguinhos: 'Fui Inconfidente, Sou Brasil, Quero Ser Independente',
    delirio_da_zona_oeste: 'Ser Brasileiro, Anseio de Muitos, Privilégio de Poucos',
    gato_de_bonsucesso: 'Maria Helena, a Imperatriz do Samba',
    uniao_vaz_lobo: 'Quinhentos Anos de Danças no Brasil',
    unidos_do_uraiti: 'Santos Ferreira na Ginga do Samba'
  },
  1999: {
    imperatriz: 'Brasil mostra a sua cara em... Theatrum Rerum Naturalium Brasiliae',
    imperatriz_leopoldinense: 'Brasil mostra a sua cara em... Theatrum Rerum Naturalium Brasiliae',
    beija_flor: 'Araxá, lugar alto onde primeiro se avista o sol',
    beija_flor_de_nilopolis: 'Araxá, lugar alto onde primeiro se avista o sol',
    viradouro: 'Anita Garibaldi, Heroína das Sete Magias',
    unidos_do_viradouro: 'Anita Garibaldi, Heroína das Sete Magias',
    mocidade: 'Villa-Lobos e a apoteose brasileira',
    mocidade_independente: 'Villa-Lobos e a apoteose brasileira',
    mocidade_independente_de_padre_miguel: 'Villa-Lobos e a apoteose brasileira',
    salgueiro: 'Salgueiro é sol e sal nos quatrocentos anos de Natal',
    academicos_do_salgueiro: 'Salgueiro é sol e sal nos quatrocentos anos de Natal',
    grande_rio: 'Ei, ei, ei, Chatô é nosso rei!',
    academicos_do_grande_rio: 'Ei, ei, ei, Chatô é nosso rei!',
    mangueira: 'O século do samba',
    estacao_primeira_de_mangueira: 'O século do samba',
    portela: 'De Volta aos Caminhos de Minas Gerais',
    caprichosos_de_pilares: 'No universo da beleza, Mestre Pitanguy',
    caprichosos: 'No universo da beleza, Mestre Pitanguy',
    uniao_da_ilha: 'Barbosa Lima, 101 anos do Sobrinho do Brasil',
    ilha: 'Barbosa Lima, 101 anos do Sobrinho do Brasil',
    vila_isabel: 'João Pessoa, onde o sol brilha mais cedo',
    unidos_de_vila_isabel: 'João Pessoa, onde o sol brilha mais cedo',
    tradicao: 'Nos braços da história, Jacarepaguá, quatro séculos de glórias',
    imperio_serrano: 'Uma rua chamada Brasil',
    sao_clemente: 'A São Clemente comemora e traz Rui Barbosa para os braços do povo',
    // Série Ouro 1999
    tijuca: 'O dono da terra',
    unidos_da_tijuca: 'O dono da terra',
    porto_da_pedra: 'E na farofa do confete, tem limão, tem serpentina',
    unidos_do_porto_da_pedra: 'E na farofa do confete, tem limão, tem serpentina',
    estacio_de_sa: 'No passo do Compasso, a Estácio no Sapatinho',
    estacio: 'No passo do Compasso, a Estácio no Sapatinho',
    santa_cruz: 'Abraham Medina em noite de gala',
    academicos_de_santa_cruz: 'Abraham Medina em noite de gala',
    jacarezinho: 'Jacarezinho canta e se encanta com os mistérios do Senhor da Luz',
    unidos_do_jacarezinho: 'Jacarezinho canta e se encanta com os mistérios do Senhor da Luz',
    em_cima_da_hora: 'Horas... Eras de glórias... E outras histórias...',
    cabucu: 'O meu cabelo não nega',
    unidos_do_cabucu: 'O meu cabelo não nega',
    cubango: 'Tempero, uma pitada na história',
    academicos_do_cubango: 'Tempero, uma pitada na história',
    imperio_da_tijuca: 'No palco da alegria, Molejão é rei nesta folia',
    unidos_da_ponte: 'O Samba é a Minha Voz',
    ponte: 'O Samba é a Minha Voz',
    unidos_da_villa_rica: 'Sargentelli, Lenda Viva do Ziriguidum',
    villa_rica: 'Sargentelli, Lenda Viva do Ziriguidum',
    // Série Prata (Grupo B) 1999
    rocinha: '1999, Fim de Século. Recordar É Viver',
    academicos_da_rocinha: '1999, Fim de Século. Recordar É Viver',
    inocentes: 'Viva a Baixada, Longos Passos do Progresso Rumo ao Terceiro Milênio',
    inocentes_de_belford_roxo: 'Viva a Baixada, Longos Passos do Progresso Rumo ao Terceiro Milênio',
    tuiuti: 'Uma Delícia Glacial no País do Carnaval',
    paraiso_do_tuiuti: 'Uma Delícia Glacial no País do Carnaval',
    arranco: 'Numa Fuga Alucinada entre Piolhos e Galinhas, Veio até Uma Rainha',
    lins_imperial: 'As Quatro Damas Negras',
    lins: 'As Quatro Damas Negras',
    boi_da_ilha: 'A Saga de Kananciuê na Aurora do Mundo Carajá',
    boi_da_ilha_do_governador: 'A Saga de Kananciuê na Aurora do Mundo Carajá',
    arrastao_cascadura: 'No Palco da Alegria, Sou o Rei Nesta Folia',
    arrastao_de_cascadura: 'No Palco da Alegria, Sou o Rei Nesta Folia',
    academicos_do_sossego: '500 Anos de Brasil, o que Caminha Viu e não Viu',
    sossego: '500 Anos de Brasil, o que Caminha Viu e não Viu',
    engenho_da_rainha: 'De Cabral a Zito, Salve Caxias',
    academicos_do_engenho_da_rainha: 'De Cabral a Zito, Salve Caxias',
    vizinha_faladeira: 'Sou Vizinha Delirando a Passarela, É Paulínia na Sapucaí',
    vizinha: 'Sou Vizinha Delirando a Passarela, É Paulínia na Sapucaí',
    vigario_geral: 'Vigário, Um Sonho de Liberdade',
    academicos_de_vigario_geral: 'Vigário, Um Sonho de Liberdade',
    canarios_laranjeiras: 'Bar Luiz, 112 Anos de Boemia Feliz',
    canarios: 'Bar Luiz, 112 Anos de Boemia Feliz',
    canarios_das_laranjeiras: 'Bar Luiz, 112 Anos de Boemia Feliz',

    // Série Bronze 1999
    leao_de_nova_iguacu: 'O Leão ruge forte em Nova Iguaçu',
    leao_nova_iguacu: 'O Leão ruge forte em Nova Iguaçu',
    uniao_de_jacarepagua: 'A vida é uma festa',
    uniao_jacarepagua: 'A vida é uma festa',
    unidos_de_lucas: 'Valeu Valença, Valeu Osmar',
    lucas: 'Valeu Valença, Valeu Osmar',
    folioes_de_botafogo: 'Zezé Macedo, a Estrela Filha de Silva Jardim',
    folioes: 'Zezé Macedo, a Estrela Filha de Silva Jardim',
    santa_marta: 'Jacques Cousteau, o Bandeirante do Mar',
    mocidade_unida_do_santa_marta: 'Jacques Cousteau, o Bandeirante do Mar',
    dificil_e_o_nome: 'Viagem Encantada nas Águas da Fantasia',
    mocidade_de_inhauma: 'A Rainha Ximba e o Amuleto de Quiximbi',
    mocidade_independente_de_inhauma: 'A Rainha Ximba e o Amuleto de Quiximbi',
    mocidade_cidade_de_deus: 'Etnia do Samba, Patrimônio de Ouro, uma História de Amor',
    mocidade_unida_da_cidade_de_deus: 'Etnia do Samba, Patrimônio de Ouro, uma História de Amor',
    unidos_da_vila_kennedy: 'Mangueira, Epopéia do Samba',
    vila_kennedy: 'Mangueira, Epopéia do Samba',
    unidos_anil: 'Rio, História de Folias',
    unidos_do_anil: 'Rio, História de Folias',
    alegria_da_zona_sul: 'Alegria de seu Signo no Zodíaco',
    alegria: 'Alegria de seu Signo no Zodíaco',
    academicos_do_dende: 'Escola não se apresentou para o Desfile',
    // Grupo de Avaliação (5ª divisão) 1999
    renascer_jacarepagua: 'A Saudade Mata a Gente, Morena',
    renascer_de_jacarepagua: 'A Saudade Mata a Gente, Morena',
    renascer: 'A Saudade Mata a Gente, Morena',
    boemios_de_inhauma: 'Segura o Andor Boêmios que Vai Passar na Avenida Um Samba Popular',
    arrastao_de_sao_joao: 'Gosto que Me Enrosco, Cem Anos de Heitor dos Prazeres',
    unidos_padre_miguel: 'Paixão Carioca',
    unidos_de_padre_miguel: 'Paixão Carioca',
    padre_miguel: 'Paixão Carioca',
    unidos_do_valeria: 'Paraíso Verde é Um Sonho, a Realidade Depende de Nós',
    vila_santa_tereza: 'Santa Tereza Voando nas Asas da Beija-Flor',
    unidos_da_vila_santa_tereza: 'Santa Tereza Voando nas Asas da Beija-Flor',
    imperial_de_nova_iguacu: 'Abram Alas para a Paz',
    uniao_de_guaratiba: 'O Mundo Mágico das Cores',
    arame_de_ricardo: 'Danças das Três Raças',
    abolicao: 'Ao Despertar do Relógio, que Sufoco... Vai Começar Tudo de Novo',
    academicos_da_abolicao: 'Ao Despertar do Relógio, que Sufoco... Vai Começar Tudo de Novo',
    uniao_vaz_lobo: 'Ontem, Hoje e Sempre - o Circo',
    uniao_de_vaz_lobo: 'Ontem, Hoje e Sempre - o Circo',
    vicente_de_carvalho: 'Brincar de Ser Criança',
    mocidade_de_vicente_de_carvalho: 'Brincar de Ser Criança',
    // Grupo E (6ª divisão) 1999
    curicica: 'Brasil, quá quá quá no Ano 2000',
    parque_curicica: 'Brasil, quá quá quá no Ano 2000',
    uniao_do_parque_curicica: 'Brasil, quá quá quá no Ano 2000',
    sereno_campo_grande: 'Elza Soares, Nega Mil para o Ano 2000',
    sereno_de_campo_grande: 'Elza Soares, Nega Mil para o Ano 2000',
    sereno: 'Elza Soares, Nega Mil para o Ano 2000',
    unidos_do_cabral: 'Diana, a Princesa que Encantou o Mundo',
    infantes_da_piedade: 'Donana, Assombração na Ilha do Maranhão',
    unidos_do_uraiti: 'Uraiti não Se Aquieta e Oferece Uma Feijoada Completa',
    imperio_do_maranga: 'Ceará, Terra do Sol'
  },
  1998: {
    beija_flor: 'O mundo místico dos Caruanas nas águas do Patu-Anu',
    beija_flor_de_nilopolis: 'O mundo místico dos Caruanas nas águas do Patu-Anu',
    mangueira: 'Chico Buarque da Mangueira',
    estacao_primeira_de_mangueira: 'Chico Buarque da Mangueira',
    imperatriz: 'Quase no ano 2.000...',
    imperatriz_leopoldinense: 'Quase no ano 2.000...',
    portela: 'Os olhos da noite',
    viradouro: 'Orfeu, o Negro do Carnaval',
    unidos_do_viradouro: 'Orfeu, o Negro do Carnaval',
    mocidade: 'Brilha no céu a estrela que me faz sonhar',
    mocidade_independente: 'Brilha no céu a estrela que me faz sonhar',
    mocidade_independente_de_padre_miguel: 'Brilha no céu a estrela que me faz sonhar',
    salgueiro: 'Parintins, a ilha do boi-bumbá: Garantido X Caprichoso, Caprichoso X Garantido',
    academicos_do_salgueiro: 'Parintins, a ilha do boi-bumbá: Garantido X Caprichoso, Caprichoso X Garantido',
    grande_rio: 'Prestes, o cavaleiro da esperança',
    academicos_do_grande_rio: 'Prestes, o cavaleiro da esperança',
    uniao_da_ilha: 'Fatumbi, a ilha de todos os santos',
    ilha: 'Fatumbi, a ilha de todos os santos',
    caprichosos_de_pilares: 'Negra origem, negro Pelé, negra Bené',
    caprichosos: 'Negra origem, negro Pelé, negra Bené',
    tradicao: 'Viagem Fantástica ao Pulmão do Mundo',
    vila_isabel: 'Lágrimas, suor e conquistas no mundo em transformação',
    unidos_de_vila_isabel: 'Lágrimas, suor e conquistas no mundo em transformação',
    tijuca: 'De Gama a Vasco, a epopéia da Tijuca',
    unidos_da_tijuca: 'De Gama a Vasco, a epopéia da Tijuca',
    porto_da_pedra: 'Samba no Pé e Mãos ao Alto, Isto é um Assalto',
    unidos_do_porto_da_pedra: 'Samba no Pé e Mãos ao Alto, Isto é um Assalto',
    // Série Ouro 1998
    imperio_serrano: 'Sou o ouro negro da Mãe África',
    sao_clemente: 'Maiores são os Poderes do Povo ! Se Liga na São Clemente !',
    santa_cruz: 'O exagerado Cazuza nas terras de Santa Cruz',
    academicos_de_santa_cruz: 'O exagerado Cazuza nas terras de Santa Cruz',
    cubango: 'Nausicaa - A odisséia Cubanga nos verdes mares',
    academicos_do_cubango: 'Nausicaa - A odisséia Cubanga nos verdes mares',
    imperio_da_tijuca: 'Elymar superpopular',
    unidos_da_ponte: 'Quem Pode, Pode, no Pagode se Sacode',
    ponte: 'Quem Pode, Pode, no Pagode se Sacode',
    em_cima_da_hora: 'Quem é você, Zuzu Angel? Um anjo feito mulher',
    estacio_de_sa: 'Cem Anos de Cultura - Academia Brasileira de Letras',
    estacio: 'Cem Anos de Cultura - Academia Brasileira de Letras',
    rocinha: 'Tá... Na ponta da língua',
    academicos_da_rocinha: 'Tá... Na ponta da língua',
    lins_imperial: 'Búzios : o Paraíso da Humanidade',
    lins: 'Búzios : o Paraíso da Humanidade',
    // Série Prata (Grupo B) 1998
    jacarezinho: 'Jacarezinho é ... Etnias na Sapucaí',
    unidos_do_jacarezinho: 'Jacarezinho é ... Etnias na Sapucaí',
    villa_rica: 'Ferrogun',
    unidos_da_villa_rica: 'Ferrogun',
    cabucu: 'Toda a Sorte do Mundo',
    unidos_do_cabucu: 'Toda a Sorte do Mundo',
    tuiuti: 'Oui Oui, a França Esteve Aqui!',
    paraiso_do_tuiuti: 'Oui Oui, a França Esteve Aqui!',
    engenho_da_rainha: 'Memórias de um Brasil Holandês',
    academicos_do_engenho_da_rainha: 'Memórias de um Brasil Holandês',
    arranco: 'A Lenda do Aguapé na Tribo de Yacaré',
    vizinha_faladeira: 'Cem Anos de Existência, Tome Providência',
    vizinha: 'Cem Anos de Existência, Tome Providência',
    canarios_laranjeiras: 'Livre Como um Passarinho',
    canarios: 'Livre Como um Passarinho',
    canarios_das_laranjeiras: 'Livre Como um Passarinho',
    arrastao_cascadura: 'Florindo o Rio de Alegria',
    arrastao_de_cascadura: 'Florindo o Rio de Alegria',
    vigario_geral: 'Conto Dourado de um Povo Sonhador',
    academicos_de_vigario_geral: 'Conto Dourado de um Povo Sonhador',
    academicos_do_dende: 'Africano ou Baiano? Sou Natural dos Orixás, Sou o Tempero do meu Rio de Janeiro, Sou Carnaval',
    dende: 'Africano ou Baiano? Sou Natural dos Orixás, Sou o Tempero do meu Rio de Janeiro, Sou Carnaval',
    santa_marta: 'Zumbi, a Tróia Negra',
    mocidade_unida_do_santa_marta: 'Zumbi, a Tróia Negra',

    // Série Bronze 1998
    inocentes: 'Candonga, Um Adeus às Baterias',
    inocentes_de_belford_roxo: 'Candonga, Um Adeus às Baterias',
    inocentes_da_baixada: 'Candonga, Um Adeus às Baterias',
    boi_da_ilha: 'Círio de Nazaré',
    boi_da_ilha_do_governador: 'Círio de Nazaré',
    academicos_do_sossego: 'Em Busca do Destino',
    sossego: 'Em Busca do Destino',
    unidos_de_lucas: 'Manhas, Modas e Manias Cariocas',
    lucas: 'Manhas, Modas e Manias Cariocas',
    dificil_e_o_nome: 'São Amados Jorges Guerreiros',
    folioes_de_botafogo: 'Alegria, Alegria, o Circo Chegou',
    folioes: 'Alegria, Alegria, o Circo Chegou',
    alegria_da_zona_sul: 'Mulher Negra é Cultura Mundial',
    alegria: 'Mulher Negra é Cultura Mundial',
    leao_de_nova_iguacu: 'A Força da Fé',
    leao_nova_iguacu: 'A Força da Fé',
    mocidade_cidade_de_deus: 'Ontem, Hoje e Sempre Um Bravo Brasileiro, Darcy Ribeiro',
    mocidade_unida_da_cidade_de_deus: 'Ontem, Hoje e Sempre Um Bravo Brasileiro, Darcy Ribeiro',
    unidos_da_vila_kennedy: 'A Vila Kennedy é Fogo',
    vila_kennedy: 'A Vila Kennedy é Fogo',
    vicente_de_carvalho: 'Tambores de Guerra, Malês e Mandelas',
    mocidade_de_vicente_de_carvalho: 'Tambores de Guerra, Malês e Mandelas',
    abolicao: 'Dê ao Rio o que É do Rio, porquê Eu Tô Maluco',
    academicos_da_abolicao: 'Dê ao Rio o que É do Rio, porquê Eu Tô Maluco',
    // Grupo de Avaliação (5ª divisão) 1998
    uniao_de_jacarepagua: 'Emplumados da folia, chegou o nosso dia',
    uniao_jacarepagua: 'Emplumados da folia, chegou o nosso dia',
    mocidade_de_inhauma: 'Noca, do Paraíso à Portela',
    mocidade_independente_de_inhauma: 'Noca, do Paraíso à Portela',
    unidos_anil: 'Esta Terra é Minha, Ninguém Tasca, eu Vi Primeiro',
    unidos_do_anil: 'Esta Terra é Minha, Ninguém Tasca, eu Vi Primeiro',
    uniao_de_guaratiba: 'Fogo, água, terra e ar, fontes da vida',
    arrastao_de_sao_joao: 'À Noite, Todos os Gatos são Pardos',
    vila_santa_tereza: 'Vila Santa Tereza nas terras do Maranhão',
    unidos_da_vila_santa_tereza: 'Vila Santa Tereza nas terras do Maranhão',
    unidos_padre_miguel: 'Pelo seu vôo quero me guiar para a Amazônia',
    unidos_de_padre_miguel: 'Pelo seu vôo quero me guiar para a Amazônia',
    padre_miguel: 'Pelo seu vôo quero me guiar para a Amazônia',
    imperial_de_nova_iguacu: 'Na Boca, no Corpo ou no Prato',
    renascer_jacarepagua: 'Sol e Chuva, Casamento de Viúva',
    renascer_de_jacarepagua: 'Sol e Chuva, Casamento de Viúva',
    renascer: 'Sol e Chuva, Casamento de Viúva',
    arame_de_ricardo: 'O Despertar do Candomblé',
    imperio_do_maranga: 'A lenda da lua',
    unidos_do_uraiti: 'Das Matas aos Anais da História ... Salve Araribóia',
    // Grupo E (6ª divisão) 1998
    boemios_de_inhauma: 'Cosy Ewê, Salve as Folhas',
    uniao_vaz_lobo: 'Samba Nosso de Cada Dia',
    unidos_de_manguinhos: 'Virgulino Ferreira, o Lampião',
    unidos_de_bangu: 'História da História de Um Carnaval que Era do Povo, e Será?',
    bangu: 'História da História de Um Carnaval que Era do Povo, e Será?'
  },
  1997: {
    viradouro: 'Trevas! Luz! A explosão do universo',
    unidos_do_viradouro: 'Trevas! Luz! A explosão do universo',
    mocidade: 'De corpo e alma na avenida',
    mocidade_independente: 'De corpo e alma na avenida',
    mocidade_independente_de_padre_miguel: 'De corpo e alma na avenida',
    mangueira: 'O Olimpo é verde e rosa',
    estacao_primeira_de_mangueira: 'O Olimpo é verde e rosa',
    beija_flor: 'A Beija-Flor é festa na Sapucaí',
    beija_flor_de_nilopolis: 'A Beija-Flor é festa na Sapucaí',
    porto_da_pedra: 'No reino da folia, cada louco com sua mania',
    unidos_do_porto_da_pedra: 'No reino da folia, cada louco com sua mania',
    imperatriz: 'Eu sou da lira, não posso negar',
    imperatriz_leopoldinense: 'Eu sou da lira, não posso negar',
    salgueiro: 'De poeta, carnavalesco e louco... Todo mundo tem um pouco',
    academicos_do_salgueiro: 'De poeta, carnavalesco e louco... Todo mundo tem um pouco',
    portela: 'Linda, eternamente Olinda',
    vila_isabel: 'Não deixe o samba morrer',
    unidos_de_vila_isabel: 'Não deixe o samba morrer',
    grande_rio: 'Madeira-Mamoré, a volta dos que não goram lá no Guaporé',
    academicos_do_grande_rio: 'Madeira-Mamoré, a volta dos que não goram lá no Guaporé',
    tijuca: 'Viagem pitoresca pelos cinco continentes num jardim',
    unidos_da_tijuca: 'Viagem pitoresca pelos cinco continentes num jardim',
    uniao_da_ilha: 'Cidade maravilhosa, o sonho de Pereira Passos',
    ilha: 'Cidade maravilhosa, o sonho de Pereira Passos',
    estacio_de_sa: 'Através da fumaça, o mágico cheiro do carnaval',
    estacio: 'Através da fumaça, o mágico cheiro do carnaval',
    santa_cruz: 'Não se vive sem bandeira',
    academicos_de_santa_cruz: 'Não se vive sem bandeira',
    imperio_serrano: 'O mundo dos sonhos de Beto Carrero',
    rocinha: 'A viagem fantástica do Zé Carioca à Disney',
    academicos_da_rocinha: 'A viagem fantástica do Zé Carioca à Disney',
    // Série Ouro 1997
    tradicao: 'Os balagandãs',
    caprichosos_de_pilares: 'Do tambor ao computador',
    caprichosos: 'Do tambor ao computador',
    sao_clemente: 'A São Clemente Botafogo na Sapucaí',
    imperio_da_tijuca: 'A coroa do perdão na terra de Oyó',
    em_cima_da_hora: 'Sérgio Cabral, a cara do Rio',
    unidos_da_ponte: 'Da lata de lixo ao luxo da lata',
    ponte: 'Da lata de lixo ao luxo da lata',
    cabucu: 'Todas as Marias de nossa terra',
    unidos_do_cabucu: 'Todas as Marias de nossa terra',
    arranco: 'Chico Anísio, 50 anos de Humor',
    arranco_do_engenho_de_dentro: 'Chico Anísio, 50 anos de Humor',
    academicos_do_dende: 'Do pasto, fantasia, do gado, alegoria',
    dende: 'Do pasto, fantasia, do gado, alegoria',
    vizinha_faladeira: 'Lan, a cara alegre e colorida do Rio',
    vizinha: 'Lan, a cara alegre e colorida do Rio',
    // Série Prata (Grupo B) 1997
    lins_imperial: 'Tudo isso é Brasil',
    lins: 'Tudo isso é Brasil',
    cubango: 'Os pontos de nossos contos',
    academicos_do_cubango: 'Os pontos de nossos contos',
    jacarezinho: 'Sonhando com a infância, oh! Como é doce ser criança',
    unidos_do_jacarezinho: 'Sonhando com a infância, oh! Como é doce ser criança',
    villa_rica: "Cores d'África",
    unidos_da_villa_rica: "Cores d'África",
    engenho_da_rainha: 'De Bufalo Bill ao cowboy brasileiro, viva o peão boiadeiro',
    academicos_do_engenho_da_rainha: 'De Bufalo Bill ao cowboy brasileiro, viva o peão boiadeiro',
    vigario_geral: 'Rio de Janeiro a Janeiro, uma sinfonia apoteótica',
    academicos_de_vigario_geral: 'Rio de Janeiro a Janeiro, uma sinfonia apoteótica',
    canarios_laranjeiras: 'Do mundo da emoção à nova era da comunicação',
    canarios: 'Do mundo da emoção à nova era da comunicação',
    canarios_das_laranjeiras: 'Do mundo da emoção à nova era da comunicação',
    arrastao_cascadura: 'Oju-Obá, os olhos do rei',
    arrastao_de_cascadura: 'Oju-Obá, os olhos do rei',
    boi_da_ilha: 'Galanga no Congo, Chico em terras de Vila Rica',
    boi_da_ilha_do_governador: 'Galanga no Congo, Chico em terras de Vila Rica',
    dificil_e_o_nome: 'O samba que virou suco',
    vicente_de_carvalho: 'Da caminhada de glórias ao jubileu de ouro',
    mocidade_de_vicente_de_carvalho: 'Da caminhada de glórias ao jubileu de ouro',
    unidos_de_lucas: 'Capela e Aprendizes, o Galo conta a sua história',
    // Série Bronze (Grupo C) 1997
    tuiuti: 'Um príncipe negro nas ruas do Rio',
    paraiso_do_tuiuti: 'Um príncipe negro nas ruas do Rio',
    santa_marta: 'Acorda Brasil... É o ano 2000',
    mocidade_unida_do_santa_marta: 'Acorda Brasil... É o ano 2000',
    unidos_da_vila_kennedy: 'Cabral Descobriu o Brasil ... Alguém Viu ?',
    vila_kennedy: 'Cabral Descobriu o Brasil ... Alguém Viu ?',
    abolicao: 'Vindo de além-mar, a tradição de um povo',
    academicos_da_abolicao: 'Vindo de além-mar, a tradição de um povo',
    leao_de_nova_iguacu: 'O som nosso de cada dia',
    folioes_de_botafogo: 'Pizza nossa de cada dia',
    mocidade_cidade_de_deus: 'Rio moleque',
    mocidade_unida_da_cidade_de_deus: 'Rio moleque',
    inocentes: 'Dandara, o sol da liberdade',
    inocentes_de_belford_roxo: 'Dandara, o sol da liberdade',
    imperial_de_nova_iguacu: 'Imperial Cine Show apresenta: os filmes inesquecíveis',
    independentes_cordovil: 'Pega na mentira',
    independentes_de_cordovil: 'Pega na mentira',
    // Grupo de Avaliação (5ª divisão) 1997
    academicos_do_sossego: 'Olha o Passarinho',
    sossego: 'Olha o Passarinho',
    alegria_da_zona_sul: 'Capoeira, Um Balé à Brasileira',
    alegria: 'Capoeira, Um Balé à Brasileira',
    uniao_de_jacarepagua: 'História de Uma Terra Preciosa',
    uniao_jacarepagua: 'História de Uma Terra Preciosa',
    vila_santa_tereza: 'O Oráculo Sagrado de Atlântida',
    unidos_da_vila_santa_tereza: 'O Oráculo Sagrado de Atlântida',
    renascer_jacarepagua: 'Alegria, Alegria, o Carnaval É Isso Aí!',
    renascer_de_jacarepagua: 'Alegria, Alegria, o Carnaval É Isso Aí!',
    renascer: 'Alegria, Alegria, o Carnaval É Isso Aí!',
    imperio_do_maranga: 'Alô Brasil, Se Todos Se Dessem as Mãos, Seríamos Um dos Senhores do Amanhã',
    arame_de_ricardo: 'A Musa Negra do Carnaval',
    unidos_padre_miguel: 'Frutos do Mar',
    unidos_de_padre_miguel: 'Frutos do Mar',
    padre_miguel: 'Frutos do Mar',
    tupy_bras_de_pina: 'Brava Gente Brasileira',
    tupy_de_bras_de_pina: 'Brava Gente Brasileira',
    boemios_de_inhauma: 'A Criação do Mundo Segundo os Carajás',
    nacao_rubro_negra: 'Sou Nação 2004, Um Rio de Integração',
    uniao_vaz_lobo: 'Neide Coimbra, a Dama de Ferro do Carnaval',
    uniao_de_vaz_lobo: 'Neide Coimbra, a Dama de Ferro do Carnaval',
    // Grupo E (6ª divisão) 1997
    academicos_do_cachambi: 'Carnaval dos Carnavais',
    mocidade_de_inhauma: 'Sonhar É Viver',
    mocidade_independente_de_inhauma: 'Sonhar É Viver',
    arrastao_de_sao_joao: 'E Foi Assim que Tudo Começou',
    uniao_de_guaratiba: 'Esse Rio É Meu! Rio 2004 Eu Também Quero',
    unidos_do_uraiti: 'África Brasil, a Arte É Cultura de Uma Raça',
    unidos_de_bangu: 'Mocidade Independente, Uma Estrela do Céu para Brilhar em Padre Miguel',
    bangu: 'Mocidade Independente, Uma Estrela do Céu para Brilhar em Padre Miguel',
    unidos_de_manguinhos: 'O Encanto das Águas, Mistérios das Profundezas'
  },
  1996: {
    // Grupo Especial 1996
    mocidade: 'Criador e criatura',
    mocidade_independente: 'Criador e criatura',
    mocidade_independente_de_padre_miguel: 'Criador e criatura',
    imperatriz: 'Imperatriz Leopoldinense honrosamente apresenta "Leopoldina, a Imperatriz do Brasil"',
    imperatriz_leopoldinense: 'Imperatriz Leopoldinense honrosamente apresenta "Leopoldina, a Imperatriz do Brasil"',
    beija_flor: 'Aurora do povo brasileiro',
    beija_flor_de_nilopolis: 'Aurora do povo brasileiro',
    mangueira: 'Os Tambores da Mangueira na Terra da Encantaria',
    estacao_primeira_de_mangueira: 'Os Tambores da Mangueira na Terra da Encantaria',
    salgueiro: 'Anarquistas sim, mas nem todos',
    academicos_do_salgueiro: 'Anarquistas sim, mas nem todos',
    imperio_serrano: 'Verás que um filho teu não foge à luta',
    vila_isabel: 'A heróica cavalgada de um povo',
    unidos_de_vila_isabel: 'A heróica cavalgada de um povo',
    portela: 'Essa gente bronzeada mostra seu valor',
    porto_da_pedra: 'A Folia no Mundo - Um Carnaval dos Carnavais',
    unidos_do_porto_da_pedra: 'A Folia no Mundo - Um Carnaval dos Carnavais',
    estacio_de_sa: 'De um Novo Mundo eu sou e uma Nova Cidade Será',
    estacio: 'De um Novo Mundo eu sou e uma Nova Cidade Será',
    grande_rio: 'Na era dos Felipes o Brasil era espanhol',
    academicos_do_grande_rio: 'Na era dos Felipes o Brasil era espanhol',
    uniao_da_ilha: 'A Viagem da Pintada Encantada',
    ilha: 'A Viagem da Pintada Encantada',
    viradouro: 'Aquarela do Brasil Ano 2.000',
    unidos_do_viradouro: 'Aquarela do Brasil Ano 2.000',
    tijuca: 'Ganga-Zumbi, Expressão de uma Raça',
    unidos_da_tijuca: 'Ganga-Zumbi, Expressão de uma Raça',
    caprichosos_de_pilares: 'Samba, sabor chocolate',
    caprichosos: 'Samba, sabor chocolate',
    tradicao: 'Do Barril ao Brasil',
    imperio_da_tijuca: 'O reino unido independente do Nordeste',
    unidos_da_ponte: 'As Sombras da Folia em Alto Astral',
    ponte: 'As Sombras da Folia em Alto Astral',
    // Série Ouro 1996
    santa_cruz: 'Ribalta - Luz, Sonho e Ilusão',
    academicos_de_santa_cruz: 'Ribalta - Luz, Sonho e Ilusão',
    rocinha: 'Bahia com muito amor',
    academicos_da_rocinha: 'Bahia com muito amor',
    sao_clemente: 'Se a Canoa não Virar, a São Clemente Chega Lá',
    vizinha_faladeira: 'Elba Popular Brasileira',
    vizinha: 'Elba Popular Brasileira',
    cabucu: 'Do reclame ao merchandising, a história da propaganda no Brasil',
    unidos_do_cabucu: 'Do reclame ao merchandising, a história da propaganda no Brasil',
    em_cima_da_hora: 'Yara cigana, canta, dança e toca, é Rio, é rua, é Carioca',
    arrastao_cascadura: 'As Icamiabas',
    arrastao: 'As Icamiabas',
    arrastao_de_cascadura: 'As Icamiabas',
    engenho_da_rainha: 'Anjo azul',
    academicos_do_engenho_da_rainha: 'Anjo azul',
    cubango: 'Dos brasões do reino de Portugal, ao esplendor da bandeira nacional',
    academicos_do_cubango: 'Dos brasões do reino de Portugal, ao esplendor da bandeira nacional',
    villa_rica: 'A Lavagem do Bonfim',
    unidos_da_villa_rica: 'A Lavagem do Bonfim',
    // Série Prata (Grupo B) 1996
    arranco: 'Ser Brasil, Ser Brasileiro',
    arranco_do_engenho_de_dentro: 'Ser Brasil, Ser Brasileiro',
    academicos_do_dende: 'Prédio Roubado, Ponha-se na Rua... Ora pois, pois!',
    dende: 'Prédio Roubado, Ponha-se na Rua... Ora pois, pois!',
    jacarezinho: 'Vapt Vupt - 44 Anos de Cultura, Humor e Fantasia',
    unidos_do_jacarezinho: 'Vapt Vupt - 44 Anos de Cultura, Humor e Fantasia',
    dificil_e_o_nome: 'João Nosso João',
    canarios_laranjeiras: 'Aruanda, Um Sonho de Zumbi',
    canarios: 'Aruanda, Um Sonho de Zumbi',
    canarios_das_laranjeiras: 'Aruanda, Um Sonho de Zumbi',
    unidos_de_lucas: 'Rua da Carioca a Mais Carioca do Rio',
    lins_imperial: 'Méier, Ponto de Encontro de Cantos e Encantos',
    lins: 'Méier, Ponto de Encontro de Cantos e Encantos',
    vigario_geral: 'Fica o Dito pelo não Dito',
    academicos_de_vigario_geral: 'Fica o Dito pelo não Dito',
    leao_de_nova_iguacu: 'Tudo Isto Quer Dizer Brasil',
    leao_nova_iguacu: 'Tudo Isto Quer Dizer Brasil',
    abolicao: 'Quem É que Faz a Alegria do Povo?',
    academicos_da_abolicao: 'Quem É que Faz a Alegria do Povo?',
    independentes_cordovil: 'Que Rei Sou Eu?',
    independentes_de_cordovil: 'Que Rei Sou Eu?',
    mocidade_cidade_de_deus: 'Quilombo dos Palmares, Um Paraíso Negro',
    mocidade_unida_da_cidade_de_deus: 'Quilombo dos Palmares, Um Paraíso Negro',
    // Série Bronze (Grupo C) 1996
    boi_da_ilha: 'Rio de Janeiro, Paraíba Sim Senhor',
    boi_da_ilha_do_governador: 'Rio de Janeiro, Paraíba Sim Senhor',
    vicente_de_carvalho: 'As Duas Faces do Carnaval',
    mocidade_de_vicente_de_carvalho: 'As Duas Faces do Carnaval',
    tuiuti: 'A Raça em Movimento',
    paraiso_do_tuiuti: 'A Raça em Movimento',
    santa_marta: 'Uma Fantástica Viagem ao Fundo do Mar',
    mocidade_unida_do_santa_marta: 'Uma Fantástica Viagem ao Fundo do Mar',
    imperial_de_nova_iguacu: 'Viagem ao Mundo das Cores',
    unidos_da_vila_kennedy: 'Jorginho do Império, um Condor Guerreiro',
    vila_kennedy: 'Jorginho do Império, um Condor Guerreiro',
    flor_da_mina: 'De Baco para os Homens, o Vinho Nosso de Cada Dia',
    flor_da_mina_do_andarai: 'De Baco para os Homens, o Vinho Nosso de Cada Dia',
    folioes_de_botafogo: 'Brasil, Mostre Suas Artes Marciais',
    boemios_de_inhauma: 'Axé',
    tupy_bras_de_pina: 'Bornay, a Lenda Viva do Carnaval',
    tupy_de_bras_de_pina: 'Bornay, a Lenda Viva do Carnaval',
    unidos_padre_miguel: 'Uma Festa Caipira no Mês de Fevereiro',
    unidos_de_padre_miguel: 'Uma Festa Caipira no Mês de Fevereiro',
    uniao_vaz_lobo: 'Caboclo bronze de nossa raiz',
    uniao_de_vaz_lobo: 'Caboclo bronze de nossa raiz',
    // Grupo de Avaliação (5ª divisão) 1996
    unidos_do_campinho: 'Brasil, Despertar da Cultura Popular',
    inocentes: 'Que Lourinha Gostosa',
    inocentes_de_belford_roxo: 'Que Lourinha Gostosa',
    inocentes_da_baixada: 'Que Lourinha Gostosa',
    uniao_de_jacarepagua: 'Folias Brejeiras',
    uniao_jacarepagua: 'Folias Brejeiras',
    arame_de_ricardo: 'Lecy, Grito de Uma Raça',
    vila_santa_tereza: 'Maria Augusta, É Mestra, É Sorte, É Carnaval',
    unidos_da_vila_santa_tereza: 'Maria Augusta, É Mestra, É Sorte, É Carnaval',
    mocidade_de_vasconcelos: 'Do Caminho do Egito à Rua Mais Carioca',
    renascer_jacarepagua: 'Hoje Tem Marmelada! Hoje Tem Alegria! Hoje Tem Carequinha!',
    renascer_de_jacarepagua: 'Hoje Tem Marmelada! Hoje Tem Alegria! Hoje Tem Carequinha!',
    renascer: 'Hoje Tem Marmelada! Hoje Tem Alegria! Hoje Tem Carequinha!',
    imperio_do_maranga: 'Um Sonho de Liberdade',
    unidos_do_uraiti: 'De Face em Face, a Unidos do Uraiti Mostra a Sua Arte',
    unidos_de_manguinhos: 'Os Discípulos de Zumbi',
    academicos_do_cachambi: 'Araribóia, o Cobra da Tempestade',
    uniao_de_rocha_miranda: 'Século XVII, o Brasil Se Veste de Dourado',
    // Grupo E (6ª divisão) 1996 — Primeira edição
    alegria_da_zona_sul: 'Olha que Coisa Mais Linda Mais Cheia de Graça',
    alegria: 'Olha que Coisa Mais Linda Mais Cheia de Graça',
    academicos_do_sossego: 'E o Cinema Virou Samba, Tem Pipoca no Ar',
    sossego: 'E o Cinema Virou Samba, Tem Pipoca no Ar',
    uniao_de_guaratiba: 'Oh! Divina Luz que Me Seduz',
    arrastao_de_sao_joao: 'De Traíra Ponga a Meriti',
    mocidade_de_inhauma: 'Na Raiz da Criação Nasce Uma Escola',
    mocidade_independente_de_inhauma: 'Na Raiz da Criação Nasce Uma Escola',
    unidos_de_bangu: 'Oh! Que Saudade Eu Tenho',
    bangu: 'Oh! Que Saudade Eu Tenho'
  },
  1995: {
    // Grupo Especial 1995
    imperatriz: 'Mais Vale um Jegue que me Carregue, que um Camelo que me Derrube lá no Ceará',
    imperatriz_leopoldinense: 'Mais Vale um Jegue que me Carregue, que um Camelo que me Derrube lá no Ceará',
    portela: 'Gosto que me Enrosco',
    beija_flor: 'Bidu Sayão e o Canto de Cristal',
    beija_flor_de_nilopolis: 'Bidu Sayão e o Canto de Cristal',
    mocidade: 'Padre Miguel Olhai por Nós',
    mocidade_independente: 'Padre Miguel Olhai por Nós',
    mocidade_independente_de_padre_miguel: 'Padre Miguel Olhai por Nós',
    salgueiro: 'O Caso do por Acaso',
    academicos_do_salgueiro: 'O Caso do por Acaso',
    mangueira: 'A Esmeralda do Atlântico',
    estacao_primeira_de_mangueira: 'A Esmeralda do Atlântico',
    estacio_de_sa: 'Uma Vez Flamengo...',
    estacio: 'Uma Vez Flamengo...',
    viradouro: 'O Rei e os Três Espantos de Debret',
    unidos_do_viradouro: 'O Rei e os Três Espantos de Debret',
    vila_isabel: 'Cara ou Coroa, as Duas Faces da Moeda',
    unidos_de_vila_isabel: 'Cara ou Coroa, as Duas Faces da Moeda',
    caprichosos_de_pilares: 'Da Terra Brotei, Negro Sou e Ouro Virei',
    caprichosos: 'Da Terra Brotei, Negro Sou e Ouro Virei',
    uniao_da_ilha: 'Todo Dia é Dia de Índio',
    ilha: 'Todo Dia é Dia de Índio',
    tijuca: 'Os Nove Bravos do Guarani',
    unidos_da_tijuca: 'Os Nove Bravos do Guarani',
    tradicao: 'Gira Roda, Roda Gira',
    unidos_da_ponte: 'Paraná, esse Estado Leva a Sério o meu Brasil',
    ponte: 'Paraná, esse Estado Leva a Sério o meu Brasil',
    imperio_serrano: 'O Tempo não Pára',
    grande_rio: 'Estória para Ninar um Povo Patriota',
    academicos_do_grande_rio: 'Estória para Ninar um Povo Patriota',
    sao_clemente: 'O que é que não é, mas será?',
    villa_rica: 'Deu Pano pra Manga',
    unidos_da_villa_rica: 'Deu Pano pra Manga',
    // Série Ouro 1995
    porto_da_pedra: 'Campo Cidade em Busca da Felicidade',
    unidos_do_porto_da_pedra: 'Campo Cidade em Busca da Felicidade',
    imperio_da_tijuca: 'No Sassarico da Colombo',
    arrastao_cascadura: 'Frevança',
    arrastao: 'Frevança',
    arrastao_de_cascadura: 'Frevança',
    rocinha: 'Sem Medo de ser Feliz',
    academicos_da_rocinha: 'Sem Medo de ser Feliz',
    santa_cruz: 'Deuses e Costumes nas Terras de Santa Cruz',
    academicos_de_santa_cruz: 'Deuses e Costumes nas Terras de Santa Cruz',
    vizinha_faladeira: 'O Relicário do Samba',
    vizinha: 'O Relicário do Samba',
    cubango: 'Da Aldeia de São Lourenço a Niterói, a Cidade Sorriso',
    academicos_do_cubango: 'Da Aldeia de São Lourenço a Niterói, a Cidade Sorriso',
    cabucu: 'Um Abraço à Cinelândia, 60 anos de Teatro Rival',
    unidos_do_cabucu: 'Um Abraço à Cinelândia, 60 anos de Teatro Rival',
    engenho_da_rainha: 'Yolhesman Crisbeles, a República de Ipanema é um Desbunde',
    academicos_do_engenho_da_rainha: 'Yolhesman Crisbeles, a República de Ipanema é um Desbunde',
    em_cima_da_hora: 'No Reflexo do Espelho, a Arte de Dançar (Homenagem à Carlinhos de Jesus)',
    jacarezinho: 'E o Jacarezinho Descobriu a Atlântida, a Tela Perdida',
    unidos_do_jacarezinho: 'E o Jacarezinho Descobriu a Atlântida, a Tela Perdida',
    dificil_e_o_nome: 'A Grande Estrela, o Sol',
    dificil: 'A Grande Estrela, o Sol',
    leao_de_nova_iguacu: 'Arautos do Brasil Mulato',
    leao_nova_iguacu: 'Arautos do Brasil Mulato',
    unidos_de_lucas: 'Os Quindins de Yayá',
    lucas: 'Os Quindins de Yayá',
    lins_imperial: 'Uma Festa em Verde e Rosa',
    lins: 'Uma Festa em Verde e Rosa',
    arranco: 'Ria ... Se Puder',
    arranco_do_engenho_de_dentro: 'Ria ... Se Puder',
    independentes_cordovil: 'Retratos e Canções',
    independentes_de_cordovil: 'Retratos e Canções',
    cordovil: 'Retratos e Canções',
    mocidade_cidade_de_deus: 'Domingo é Dia de Quinta',
    mocidade_unida_da_cidade_de_deus: 'Domingo é Dia de Quinta',
    cidade_de_deus: 'Domingo é Dia de Quinta',
    canarios_laranjeiras: 'Seu Conductor, Din Din Seu Condutor',
    canarios: 'Seu Conductor, Din Din Seu Condutor',
    canarios_das_laranjeiras: 'Seu Conductor, Din Din Seu Condutor',
    // Série Prata (Grupo B) 1995
    academicos_do_dende: 'Essa Água É Fogo',
    dende: 'Essa Água É Fogo',
    vigario_geral: 'Ontem, Hoje e Sempre Mestre Marçal',
    academicos_de_vigario_geral: 'Ontem, Hoje e Sempre Mestre Marçal',
    abolicao: 'Crescendo e Aprendendo',
    academicos_da_abolicao: 'Crescendo e Aprendendo',
    unidos_da_vila_kennedy: 'História e Herança de Uma Raça',
    vila_kennedy: 'História e Herança de Uma Raça',
    tuiuti: 'Recicla Brasil, o Lixo É Um Luxo',
    paraiso_do_tuiuti: 'Recicla Brasil, o Lixo É Um Luxo',
    boi_da_ilha: 'Zero Dá Sorte',
    boi_da_ilha_do_governador: 'Zero Dá Sorte',
    folioes_de_botafogo: 'Marlene Paiva, das Passarelas de Luxo à Passarela do Samba',
    santa_marta: 'Faça Amor, não Faça Guerra',
    mocidade_unida_do_santa_marta: 'Faça Amor, não Faça Guerra',
    unidos_do_campinho: 'Do Milho ao Milhão',
    renascer_jacarepagua: 'Minha Terra Tem Lagoas Onde Vivem os Jacarés',
    renascer_de_jacarepagua: 'Minha Terra Tem Lagoas Onde Vivem os Jacarés',
    uniao_de_jacarepagua: 'De Geração em Geração quem É Discriminado É o Negão',
    uniao_jacarepagua: 'De Geração em Geração quem É Discriminado É o Negão',
    imperio_do_maranga: 'No Balanço das Ondas do Mar',
    uniao_de_rocha_miranda: 'O Grito da Flor',
    unidos_de_manguinhos: 'Manguinhos, Ouro, Saúde e Folia',
    inocentes: 'Grande Otelo, uma vida que se acaba na ribalta',
    inocentes_de_belford_roxo: 'Grande Otelo, uma vida que se acaba na ribalta',
    // Série Bronze (4ª divisão) 1995
    flor_da_mina: 'Verde e Rosa, por que não?',
    flor_da_mina_do_andarai: 'Verde e Rosa, por que não?',
    vicente_de_carvalho: 'O Poder das Mãos',
    mocidade_de_vicente_de_carvalho: 'O Poder das Mãos',
    tupy_bras_de_pina: 'Eu Era Feliz e não Sabia',
    tupy_de_bras_de_pina: 'Eu Era Feliz e não Sabia',
    imperial_de_nova_iguacu: 'De Volta ao Passado',
    boemios_de_inhauma: 'Sou Brasileiro, Privilégio de Poucos Boêmios, Anseio de Muitos',
    unidos_de_bangu: 'Rosa, Uma Flor Mulher',
    mocidade_de_vasconcelos: 'Primeiro de Abril',
    // Grupo de Avaliação (5ª divisão) 1995
    uniao_vaz_lobo: 'Banzo, Saudades da Terra',
    uniao_de_vaz_lobo: 'Banzo, Saudades da Terra',
    unidos_padre_miguel: 'Tahira-Can, o Homem Estrela',
    unidos_de_padre_miguel: 'Tahira-Can, o Homem Estrela',
    padre_miguel: 'Tahira-Can, o Homem Estrela',
    vila_santa_tereza: 'As Sete Cores do Arco-íris',
    unidos_da_vila_santa_tereza: 'As Sete Cores do Arco-íris',
    arame_de_ricardo: 'Sonhos dourados',
    unidos_do_uraiti: 'Fantasias, Confetes e Serpentinas',
    academicos_do_cachambi: 'Balança Rio'
  },
  1994: {
    // Grupo Especial 1994
    imperatriz: 'Catarina de Médicis na corte dos tupinambôs e tabajeres',
    imperatriz_leopoldinense: 'Catarina de Médicis na corte dos tupinambôs e tabajeres',
    salgueiro: 'Rio de lá pra cá',
    academicos_do_salgueiro: 'Rio de lá pra cá',
    viradouro: 'Tereza de Benguela, uma rainha negra no Pantanal',
    unidos_do_viradouro: 'Tereza de Benguela, uma rainha negra no Pantanal',
    uniao_da_ilha: 'Abrakadabra, o despertar dos mágicos',
    ilha: 'Abrakadabra, o despertar dos mágicos',
    beija_flor: 'Margareth Mee, a dama das bromélias',
    beija_flor_de_nilopolis: 'Margareth Mee, a dama das bromélias',
    tradicao: 'Passarinho, passarola, quero ver voar',
    portela: 'Quando o samba era samba',
    mocidade: 'Avenida Brasil, tudo passa, quem não viu?',
    mocidade_independente: 'Avenida Brasil, tudo passa, quem não viu?',
    mocidade_independente_de_padre_miguel: 'Avenida Brasil, tudo passa, quem não viu?',
    vila_isabel: 'Muito prazer! Isabel de Bragança e Drumond Rosa da Silva, mas pode me chamar de Vila',
    unidos_de_vila_isabel: 'Muito prazer! Isabel de Bragança e Drumond Rosa da Silva, mas pode me chamar de Vila',
    caprichosos_de_pilares: 'Estou amando loucamente uma coroa de quase 90 anos',
    caprichosos: 'Estou amando loucamente uma coroa de quase 90 anos',
    mangueira: 'Atrás da Verde e Rosa só não vai quem já morreu',
    estacao_primeira_de_mangueira: 'Atrás da Verde e Rosa só não vai quem já morreu',
    grande_rio: 'Os santos que a África não viu',
    academicos_do_grande_rio: 'Os santos que a África não viu',
    estacio_de_sa: 'S.A.A.R.A. A Estácio chegou no iê iê iê de alalaô',
    estacio: 'S.A.A.R.A. A Estácio chegou no iê iê iê de alalaô',
    tijuca: 'SóRio... É verão',
    unidos_da_tijuca: 'SóRio... É verão',
    unidos_da_ponte: 'Marrom da cor do samba',
    ponte: 'Marrom da cor do samba',
    imperio_serrano: 'Uma festa brasileira',
    // Série Ouro 1994
    villa_rica: 'Copacabana, meu amor',
    unidos_da_villa_rica: 'Copacabana, meu amor',
    sao_clemente: 'Uma andorinha só não faz verão ou Aonde vai a corda vai a caçamba',
    rocinha: 'Humor pra dar e vender',
    academicos_da_rocinha: 'Humor pra dar e vender',
    imperio_da_tijuca: 'Nélson Rodrigues, um beijo na Sapucaí',
    cabucu: 'Brajiru, meu Japão brasileiro',
    unidos_do_cabucu: 'Brajiru, meu Japão brasileiro',
    leao_de_nova_iguacu: 'Da França tropical a Orfeu do Carnaval',
    leao_nova_iguacu: 'Da França tropical a Orfeu do Carnaval',
    santa_cruz: 'A rota dos mercadores',
    academicos_de_santa_cruz: 'A rota dos mercadores',
    jacarezinho: 'E agora eu, ao vivo e a cores',
    unidos_do_jacarezinho: 'E agora eu, ao vivo e a cores',
    arranco: 'Sapucaia Oroca',
    arranco_do_engenho_de_dentro: 'Sapucaia Oroca',
    engenho_da_rainha: 'Entre festas e fitas',
    academicos_do_engenho_da_rainha: 'Entre festas e fitas',
    canarios_laranjeiras: 'Quem é bom já nasce feito',
    canarios: 'Quem é bom já nasce feito',
    canarios_das_laranjeiras: 'Quem é bom já nasce feito',
    unidos_de_lucas: 'Conservatória, cidade serenata sambando na Sapucaí',
    lucas: 'Conservatória, cidade serenata sambando na Sapucaí',
    lins_imperial: 'Magos da oitava maravilha',
    lins: 'Magos da oitava maravilha',
    independentes_cordovil: 'Garotinho vem... Sacudindo a Sapucaí',
    independentes_de_cordovil: 'Garotinho vem... Sacudindo a Sapucaí',
    cordovil: 'Garotinho vem... Sacudindo a Sapucaí',
    cubango: 'Ao mestre com carinho (Homenagem a Fernando Pamplona)',
    academicos_do_cubango: 'Ao mestre com carinho (Homenagem a Fernando Pamplona)',
    arrastao_cascadura: 'Assim caminha a humanidade',
    arrastao: 'Assim caminha a humanidade',
    arrastao_de_cascadura: 'Assim caminha a humanidade',
    // Série Prata (Grupo B) 1994
    dificil_e_o_nome: 'Olubajé, a Festa da Libertação',
    dificil: 'Olubajé, a Festa da Libertação',
    vizinha_faladeira: 'Sou Rei, Sou Rainha, na Corte da Vizinha',
    vizinha: 'Sou Rei, Sou Rainha, na Corte da Vizinha',
    em_cima_da_hora: 'De Frequência em Frequência na Cadência do Samba',
    tupy_bras_de_pina: 'Sargentelli, Hoje o Show É na Avenida',
    tupy_de_bras_de_pina: 'Sargentelli, Hoje o Show É na Avenida',
    tupy: 'Sargentelli, Hoje o Show É na Avenida',
    boi_da_ilha: 'Das Terras do Congo ao Reinado da Luz',
    boi_da_ilha_do_governador: 'Das Terras do Congo ao Reinado da Luz',
    uniao_de_jacarepagua: 'Tropicália, Aquele Abraço',
    uniao_jacarepagua: 'Tropicália, Aquele Abraço',
    unidos_do_campinho: 'Anastácia, Um Grito de Liberdade na Sapucaí',
    mocidade_cidade_de_deus: 'Me Engana que Eu Gosto',
    mocidade_unida_da_cidade_de_deus: 'Me Engana que Eu Gosto',
    cidade_de_deus: 'Me Engana que Eu Gosto',
    boemios_de_inhauma: 'Segura o Andor Boêmio que Vai Passar na Avenida Um Samba Popular',
    tuiuti: 'Nas Asas do Tuiuti',
    paraiso_do_tuiuti: 'Nas Asas do Tuiuti',
    unidos_de_manguinhos: 'Quatzacoat, Uma Chocante Tentação',
    vigario_geral: 'Ah! Que Saudades que Eu Tenho',
    academicos_de_vigario_geral: 'Ah! Que Saudades que Eu Tenho',
    // Série Bronze (Grupo C) 1994
    academicos_do_dende: 'Ser Chic na Avenida Chic',
    dende: 'Ser Chic na Avenida Chic',
    santa_marta: 'Um Passeio pelos Pampas',
    mocidade_unida_do_santa_marta: 'Um Passeio pelos Pampas',
    balanco_de_lucas: 'Vida, Arte e Glória de Mário Lago',
    abolicao: 'Sete Dias e Sete Noites no Palácio de Palha na Festa do Tijuco',
    academicos_da_abolicao: 'Sete Dias e Sete Noites no Palácio de Palha na Festa do Tijuco',
    vicente_de_carvalho: 'Bobeou, Brasil, Dançou',
    mocidade_de_vicente_de_carvalho: 'Bobeou, Brasil, Dançou',
    flor_da_mina: 'Parabéns pra Você',
    flor_da_mina_do_andarai: 'Parabéns pra Você',
    unidos_de_bangu: 'Correio Nacional Através dos Tempos',
    folioes_de_botafogo: 'Paraná que Gente É Essa, Paraná que Gente Má',
    mocidade_de_vasconcelos: 'Do Fogo e Trovão de Alafim de Oyó',
    unidos_da_vila_kennedy: 'No Reino Encantado da Folia Caipira',
    vila_kennedy: 'No Reino Encantado da Folia Caipira',
    imperio_do_maranga: 'Águas de Meninos',
    vila_santa_tereza: 'O Coração do Mundo do Samba',
    unidos_da_vila_santa_tereza: 'O Coração do Mundo do Samba',
    // Grupo de Avaliação (5ª divisão) 1994
    alegria_da_zona_sul: 'Na Dança das Cores Preto não É Cor mas Negro É Raça',
    alegria: 'Na Dança das Cores Preto não É Cor mas Negro É Raça',
    porto_da_pedra: 'O Novo Sol do Amanhã',
    unidos_do_porto_da_pedra: 'O Novo Sol do Amanhã',
    renascer_jacarepagua: 'Vamos Sambar que a Festa é Sua',
    renascer_de_jacarepagua: 'Vamos Sambar que a Festa é Sua',
    renascer: 'Vamos Sambar que a Festa é Sua',
    imperial_de_nova_iguacu: 'Taí o Que Te Embriaga',
    inocentes: 'Alô, Alô, Carnaval, Taí Carmen Miranda',
    inocentes_de_belford_roxo: 'Alô, Alô, Carnaval, Taí Carmen Miranda',
    inocentes_da_baixada: 'Alô, Alô, Carnaval, Taí Carmen Miranda',
    uniao_vaz_lobo: 'Clara Guerreira',
    uniao_de_vaz_lobo: 'Clara Guerreira',
    unidos_padre_miguel: 'Parabéns pra Quem? Vamos Comemorar o Quê?',
    unidos_de_padre_miguel: 'Parabéns pra Quem? Vamos Comemorar o Quê?',
    padre_miguel: 'Parabéns pra Quem? Vamos Comemorar o Quê?',
    uniao_de_rocha_miranda: 'Rocha Miranda e Suas Pedras Preciosas',
    academicos_do_cachambi: 'Festival de Cores'
  },
  1993: {
    // Grupo Especial 1993
    salgueiro: 'Peguei um Ita no Norte',
    academicos_do_salgueiro: 'Peguei um Ita no Norte',
    imperatriz: 'Marquês que é marquês do sassarico é freguês',
    imperatriz_leopoldinense: 'Marquês que é marquês do sassarico é freguês',
    beija_flor: 'Uni-duni-tê, a Beija-Flor escolheu: é você',
    beija_flor_de_nilopolis: 'Uni-duni-tê, a Beija-Flor escolheu: é você',
    mocidade: 'Marraio feridô sou rei',
    mocidade_independente: 'Marraio feridô sou rei',
    mocidade_independente_de_padre_miguel: 'Marraio feridô sou rei',
    mangueira: 'Dessa fruta eu como até o caroço',
    estacao_primeira_de_mangueira: 'Dessa fruta eu como até o caroço',
    estacio_de_sa: 'A dança da lua',
    estacio: 'A dança da lua',
    viradouro: 'Amor, sublime amor',
    unidos_do_viradouro: 'Amor, sublime amor',
    vila_isabel: 'Gbala, viagem ao templo da criação',
    unidos_de_vila_isabel: 'Gbala, viagem ao templo da criação',
    grande_rio: 'No mundo da lua',
    academicos_do_grande_rio: 'No mundo da lua',
    portela: 'Cerimônia de casamento',
    uniao_da_ilha: 'Os maiores espetáculos da terra',
    ilha: 'Os maiores espetáculos da terra',
    tijuca: 'Dança Brasil',
    unidos_da_tijuca: 'Dança Brasil',
    caprichosos_de_pilares: 'Não existe pecado do lado de cá do Túnel Rebouças',
    caprichosos: 'Não existe pecado do lado de cá do Túnel Rebouças',
    unidos_da_ponte: 'A face do disfarce',
    ponte: 'A face do disfarce',
    // Série Ouro 1993
    tradicao: 'Não me leve a mal, hoje é carnaval',
    imperio_serrano: 'Império Serrano, um ato de amor',
    cabucu: 'De quadrinho em quadrinho, lá vai meu recado... Maurício de Souza',
    unidos_do_cabucu: 'De quadrinho em quadrinho, lá vai meu recado... Maurício de Souza',
    santa_cruz: 'Quo vadis, meu negro de ouro',
    academicos_de_santa_cruz: 'Quo vadis, meu negro de ouro',
    leao_de_nova_iguacu: 'O que é que a Baixada tem',
    leao_nova_iguacu: 'O que é que a Baixada tem',
    rocinha: 'Tristão e Isolda, uma ópera no asfalto',
    academicos_da_rocinha: 'Tristão e Isolda, uma ópera no asfalto',
    sao_clemente: 'O pão nosso de cada dia',
    imperio_da_tijuca: 'Vitis vinífera, o Império é uma uva',
    lins_imperial: 'No mundo encantado de Beto Carrero',
    lins: 'No mundo encantado de Beto Carrero',
    engenho_da_rainha: 'Ciranda, cirandinha, vamos todos sonhar',
    academicos_do_engenho_da_rainha: 'Ciranda, cirandinha, vamos todos sonhar',
    cubango: 'Do fogo às águas, recriando a terra',
    academicos_do_cubango: 'Do fogo às águas, recriando a terra',
    unidos_de_lucas: 'O Galo cantou e Lucas saboreou',
    lucas: 'O Galo cantou e Lucas saboreou',
    jacarezinho: 'Mangueira, beleza que a natureza criou',
    unidos_do_jacarezinho: 'Mangueira, beleza que a natureza criou',
    arranco: 'Acredite se quiser',
    arranco_do_engenho_de_dentro: 'Acredite se quiser',
    arrastao_cascadura: 'Quem canta seus males espanta',
    arrastao: 'Quem canta seus males espanta',
    arrastao_de_cascadura: 'Quem canta seus males espanta',
    mocidade_cidade_de_deus: 'Dona Zica e Dona Neuma, enredos de verdade',
    cidade_de_deus: 'Dona Zica e Dona Neuma, enredos de verdade',
    mocidade_unida_da_cidade_de_deus: 'Dona Zica e Dona Neuma, enredos de verdade',
    // Série Prata (Grupo B) 1993
    villa_rica: 'Quem não arrisca não petisca, façam o jogo',
    unidos_da_villa_rica: 'Quem não arrisca não petisca, façam o jogo',
    canarios_laranjeiras: 'Kaleidoscópio',
    canarios: 'Kaleidoscópio',
    canarios_das_laranjeiras: 'Kaleidoscópio',
    independentes_cordovil: 'Ogum, o que veio da África',
    independentes_de_cordovil: 'Ogum, o que veio da África',
    cordovil: 'Ogum, o que veio da África',
    tupy_bras_de_pina: 'Armando Campos, uma vida que dá samba',
    tupy_de_bras_de_pina: 'Armando Campos, uma vida que dá samba',
    tupy: 'Armando Campos, uma vida que dá samba',
    unidos_de_manguinhos: 'E tá danado de bom',
    uniao_de_jacarepagua: 'Arte negra em noite de gala',
    uniao_jacarepagua: 'Arte negra em noite de gala',
    em_cima_da_hora: 'ECA 8069',
    unidos_do_campinho: 'Entre confetes e serpentinas, o sonho do carnaval',
    unidos_de_campinho: 'Entre confetes e serpentinas, o sonho do carnaval',
    dificil_e_o_nome: 'Ela Merece, Paula do Salgueiro',
    dificil: 'Ela Merece, Paula do Salgueiro',
    vizinha_faladeira: 'Um ser criança',
    vizinha: 'Um ser criança',
    tuiuti: 'Os anjos',
    paraiso_do_tuiuti: 'Os anjos',
    vila_santa_tereza: 'O que é que o negro tem?',
    unidos_da_vila_santa_tereza: 'O que é que o negro tem?',
    // Série Bronze (Grupo C) 1993
    boi_da_ilha: 'O Boi mostra e faz as suas festas',
    boi_da_ilha_do_governador: 'O Boi mostra e faz as suas festas',
    vigario_geral: 'Respeitável público, o circo chegou',
    academicos_de_vigario_geral: 'Respeitável público, o circo chegou',
    boemios_de_inhauma: 'A loura que embriaga',
    folioes_de_botafogo: 'Nem melhor, nem pior, apenas diferente - Salgueiro',
    unidos_de_bangu: 'Alerta, vamos sambar, aí vem a Emilinha',
    vicente_de_carvalho: 'Brasil canta e dança',
    mocidade_de_vicente_de_carvalho: 'Brasil canta e dança',
    mocidade_de_vasconcelos: 'Flor, alegria dos homens e das mulheres',
    imperio_do_maranga: 'Festa na cidade, o circo chegou',
    unidos_da_vila_kennedy: 'Feitiço da Vila, rumo à terra prometida',
    vila_kennedy: 'Feitiço da Vila, rumo à terra prometida',
    uniao_vaz_lobo: 'Axé Palmares',
    uniao_de_vaz_lobo: 'Axé Palmares',
    imperial_de_nova_iguacu: 'Jogar não é melhor nem pior; a sorte é que decide',
    unidos_da_matriz: 'Duelo de amor',
    // Grupo de Avaliação (5ª divisão) 1993
    flor_da_mina: 'Alô, Alô Seu Garcia, de Conversa em Conversa, Desce Outra, Garçom',
    flor_da_mina_do_andarai: 'Alô, Alô Seu Garcia, de Conversa em Conversa, Desce Outra, Garçom',
    santa_marta: 'Os Africanos no Brasil',
    mocidade_unida_do_santa_marta: 'Os Africanos no Brasil',
    academicos_do_dende: 'Tem Cupido no Samba',
    dende: 'Tem Cupido no Samba',
    abolicao: 'Bons Ventos nos Trazem',
    academicos_da_abolicao: 'Bons Ventos nos Trazem',
    balanco_de_lucas: 'Bebeto, a Emoção do Gol',
    alegria_da_zona_sul: 'Sou Mais Carioca',
    renascer_jacarepagua: 'Vamos Falar de Maria',
    renascer_de_jacarepagua: 'Vamos Falar de Maria',
    unidos_padre_miguel: 'Tirei da Mente o que não Tinha no Bolso',
    unidos_de_padre_miguel: 'Tirei da Mente o que não Tinha no Bolso',
    uniao_de_rocha_miranda: 'Zumbi, Rei dos Palmares',
    uniao_rocha_miranda: 'Zumbi, Rei dos Palmares'
  },
  1992: {
    // Grupo Especial 1992
    estacio_de_sa: 'Paulicéia desvairada, 70 anos de modernismo no Brasil',
    estacio: 'Paulicéia desvairada, 70 anos de modernismo no Brasil',
    mocidade: 'Sonhar não custa nada, ou quase nada',
    mocidade_independente: 'Sonhar não custa nada, ou quase nada',
    mocidade_independente_de_padre_miguel: 'Sonhar não custa nada, ou quase nada',
    imperatriz: 'Não existe pecado do lado de baixo do equador',
    imperatriz_leopoldinense: 'Não existe pecado do lado de baixo do equador',
    salgueiro: 'O negro que virou ouro nas terras do Salgueiro',
    academicos_do_salgueiro: 'O negro que virou ouro nas terras do Salgueiro',
    portela: 'Todo o azul que o azul tem',
    mangueira: 'Se todos fossem iguais a você -Tom Jobim',
    estacao_primeira_de_mangueira: 'Se todos fossem iguais a você -Tom Jobim',
    beija_flor: 'Há um ponto de luz na imensidão',
    beija_flor_de_nilopolis: 'Há um ponto de luz na imensidão',
    tijuca: 'Guanabaram, o seio do mar',
    unidos_da_tijuca: 'Guanabaram, o seio do mar',
    viradouro: 'E a magia da sorte chegou',
    unidos_do_viradouro: 'E a magia da sorte chegou',
    uniao_da_ilha: 'Sou mais minha Ilha',
    ilha: 'Sou mais minha Ilha',
    caprichosos_de_pilares: 'Brasil feito a mão... Do barro ao carnaval',
    caprichosos: 'Brasil feito a mão... Do barro ao carnaval',
    vila_isabel: 'A Vila vê o ôvo e põe às claras',
    unidos_de_vila_isabel: 'A Vila vê o ôvo e põe às claras',
    leao_de_nova_iguacu: 'O Leão na selva de ilusões de Janete Clair',
    leao_nova_iguacu: 'O Leão na selva de ilusões de Janete Clair',
    tradicao: 'O espetáculo maior... As flores',
    santa_cruz: 'De quatro em quatro eu chego lá',
    academicos_de_santa_cruz: 'De quatro em quatro eu chego lá',

    // Série Ouro 1992
    grande_rio: 'Águas claras para um rei negro',
    academicos_do_grande_rio: 'Águas claras para um rei negro',
    unidos_da_ponte: 'Da cor do pecado',
    ponte: 'Da cor do pecado',
    imperio_serrano: 'Fala Serrinha, a voz do samba sou eu mesmo, sim senhor',
    arranco: 'Mandacaru, fruta-flor do querer',
    arranco_do_engenho_de_dentro: 'Mandacaru, fruta-flor do querer',
    rocinha: 'Para não dizer que não falei das flores',
    academicos_da_rocinha: 'Para não dizer que não falei das flores',
    jacarezinho: 'A visita do Jacarezinho ao reino encantado de Maria Clara Machado',
    unidos_do_jacarezinho: 'A visita do Jacarezinho ao reino encantado de Maria Clara Machado',
    sao_clemente: 'E o salário Ó ...',
    cabucu: 'Xuxa, a realidade vira sonho no xou da Cabuçu',
    unidos_do_cabucu: 'Xuxa, a realidade vira sonho no xou da Cabuçu',
    unidos_de_lucas: 'Baía com I',
    lucas: 'Baía com I',
    imperio_da_tijuca: 'Um mistério chamado Brasil (Homenagem a Sinval Silva)',
    lins_imperial: 'Rio - Eco 92',
    lins: 'Rio - Eco 92',
    engenho_da_rainha: 'Mãe Terra: e o homem refez a criação. O mito do Engenho da Rainha',
    academicos_do_engenho_da_rainha: 'Mãe Terra: e o homem refez a criação. O mito do Engenho da Rainha',
    independentes_cordovil: 'Um negro chamado felicidade, Neguinho da Beija-Flor',
    independentes_de_cordovil: 'Um negro chamado felicidade, Neguinho da Beija-Flor',
    cordovil: 'Um negro chamado felicidade, Neguinho da Beija-Flor',
    unidos_do_campinho: 'Passa, passa o tempo',
    unidos_de_campinho: 'Passa, passa o tempo',
    campinho: 'Passa, passa o tempo',
    // Série Prata (Grupo B) 1992
    arrastao_cascadura: 'Carnaval, ontem, hoje e amanhã',
    arrastao: 'Carnaval, ontem, hoje e amanhã',
    arrastao_de_cascadura: 'Carnaval, ontem, hoje e amanhã',
    cubango: 'Negro que te quero negro',
    academicos_do_cubango: 'Negro que te quero negro',
    mocidade_cidade_de_deus: 'Pepê, Esporte, Ecologia e Carnaval',
    mocidade_unida_da_cidade_de_deus: 'Pepê, Esporte, Ecologia e Carnaval',
    cidade_de_deus: 'Pepê, Esporte, Ecologia e Carnaval',
    canarios_laranjeiras: 'Mãe África',
    canarios: 'Mãe África',
    canarios_das_laranjeiras: 'Mãe África',
    unidos_de_manguinhos: 'Moreira da Silva, 90 Anos de um Malandro',
    tupy_bras_de_pina: 'Tributo às Raízes',
    tupy_de_bras_de_pina: 'Tributo às Raízes',
    tupy: 'Tributo às Raízes',
    uniao_de_jacarepagua: 'Mar de Ilusões',
    uniao_jacarepagua: 'Mar de Ilusões',
    em_cima_da_hora: 'A sombra da ilusão, uma fantasia brasileira',
    vila_santa_tereza: 'Portela e Império Encantam Madureira',
    unidos_da_vila_santa_tereza: 'Portela e Império Encantam Madureira',
    tuiuti: 'Será que vai Dar Praia ?',
    paraiso_do_tuiuti: 'Será que vai Dar Praia ?',
    unidos_da_vila_kennedy: 'Divindade dos Deuses',
    vila_kennedy: 'Divindade dos Deuses',
    uniao_vaz_lobo: 'É uma casa brasileira com certeza',
    uniao_de_vaz_lobo: 'É uma casa brasileira com certeza',
    vaz_lobo: 'É uma casa brasileira com certeza',
    // Série Bronze (Grupo C) 1992
    vizinha_faladeira: 'Quem é do Mar não Enjoa',
    vizinha: 'Quem é do Mar não Enjoa',
    villa_rica: 'Do Negro ao Branco à Raiz da Cultura',
    unidos_da_villa_rica: 'Do Negro ao Branco à Raiz da Cultura',
    dificil_e_o_nome: 'Quem Arrisca não Petisca',
    dificil: 'Quem Arrisca não Petisca',
    unidos_de_bangu: 'Troque a Pilha e Aumente o Volume',
    boi_da_ilha: 'Sua Majestade, o Rei Nagô',
    boi_da_ilha_do_governador: 'Sua Majestade, o Rei Nagô',
    imperio_do_maranga: 'Cinderela Brasileira',
    folioes_de_botafogo: 'O que é que Tem Este Brasil Lindo e Trigueiro',
    unidos_da_matriz: 'Coração de Ganga Zumba',
    unidos_do_uraiti: 'O Reino Que Ossanha Encantou',
    uraiti: 'O Reino Que Ossanha Encantou',
    uniao_de_rocha_miranda: 'Negro Brasil, das Raízes Africanas ao Delírio Barroco',
    uniao_rocha_miranda: 'Negro Brasil, das Raízes Africanas ao Delírio Barroco',
    // Grupo de Avaliação (5ª divisão) 1992
    vigario_geral: 'Cem Anos nas Ondas de Copacabana',
    academicos_de_vigario_geral: 'Cem Anos nas Ondas de Copacabana',
    mocidade_de_vasconcelos: 'Quem É Ele? Ele É Luiz de Ogum',
    boemios_de_inhauma: 'O Nascimento dos Orixás',
    vicente_de_carvalho: 'Capoeira, Berimbau, Afoxé no Carnaval',
    mocidade_de_vicente_de_carvalho: 'Capoeira, Berimbau, Afoxé no Carnaval',
    imperial_de_nova_iguacu: 'Rio, Glória e Tradição',
    unidos_padre_miguel: 'Brasil Folclórico',
    unidos_de_padre_miguel: 'Brasil Folclórico',
    academicos_do_cachambi: 'A Lenda do Dragão Dourado',
    uniao_de_campo_grande: 'Sonhar com Brizolão É Sonhar com Educação',
    unidos_de_cosmos: 'Aonde o Samba Fala Mais Alto com Portas Abertas - Rubens Gerardi'
  },
  1991: {
    // Grupo Especial 1991
    mocidade: 'Chuê, chuá, as águas vão rolar',
    mocidade_independente: 'Chuê, chuá, as águas vão rolar',
    mocidade_independente_de_padre_miguel: 'Chuê, chuá, as águas vão rolar',
    salgueiro: 'Me masso se não passo pela Rua do Ouvidor',
    academicos_do_salgueiro: 'Me masso se não passo pela Rua do Ouvidor',
    imperatriz: 'O quê é que a banana tem?',
    imperatriz_leopoldinense: 'O quê é que a banana tem?',
    beija_flor: 'Alice no Brasil das Maravilhas',
    beija_flor_de_nilopolis: 'Alice no Brasil das Maravilhas',
    estacio_de_sa: 'Brasil, brega e kitsch',
    estacio: 'Brasil, brega e kitsch',
    portela: 'Tributo à vaidade',
    viradouro: 'Bravo, bravíssimo - Dercy, o retrato de um povo',
    unidos_do_viradouro: 'Bravo, bravíssimo - Dercy, o retrato de um povo',
    tijuca: 'Tá na mesa Brasil',
    unidos_da_tijuca: 'Tá na mesa Brasil',
    uniao_da_ilha: 'De bar em bar, Didi, um poeta',
    ilha: 'De bar em bar, Didi, um poeta',
    caprichosos_de_pilares: 'Terceiro milênio, em busca do juízo afinal',
    caprichosos: 'Terceiro milênio, em busca do juízo afinal',
    vila_isabel: 'Luiz Peixoto: e tome polca!',
    unidos_de_vila_isabel: 'Luiz Peixoto: e tome polca!',
    mangueira: 'As três rendeiras do universo',
    estacao_primeira_de_mangueira: 'As três rendeiras do universo',
    sao_clemente: 'Já vi este filme',
    lins_imperial: 'Chico Mendes, o arauto da natureza',
    lins: 'Chico Mendes, o arauto da natureza',
    imperio_serrano: 'É por aí que eu vou',
    grande_rio: 'Antes, durante e depois, o despertar do homem',
    academicos_do_grande_rio: 'Antes, durante e depois, o despertar do homem',

    // Série Ouro 1991
    tradicao: 'De geração à geração nas asas da Tradição',
    leao_de_nova_iguacu: 'Quem te viu, quem TV',
    leao_nova_iguacu: 'Quem te viu, quem TV',
    jacarezinho: 'Sou negro, sou raça, sou gente',
    unidos_do_jacarezinho: 'Sou negro, sou raça, sou gente',
    cabucu: 'Aconteceu, virou Manchete',
    unidos_do_cabucu: 'Aconteceu, virou Manchete',
    unidos_de_lucas: 'Pare a big bang-bang, nem todo amarelo é ouro, nem todo vermelho é sangue',
    lucas: 'Pare a big bang-bang, nem todo amarelo é ouro, nem todo vermelho é sangue',
    engenho_da_rainha: 'Meu padrinho padre Cícero do Juazeiro do Norte, olhai pelo Cariri',
    academicos_do_engenho_da_rainha: 'Meu padrinho padre Cícero do Juazeiro do Norte, olhai pelo Cariri',
    arranco: 'Barracão, pregos, panos e paetês',
    arranco_do_engenho_de_dentro: 'Barracão, pregos, panos e paetês',
    imperio_da_tijuca: 'Canaã, a terra prometida Brasil',
    unidos_da_ponte: 'Quando o Rio ria',
    ponte: 'Quando o Rio ria',
    independentes_cordovil: 'Ela, ele e eles, possuidores da noite',
    independentes_de_cordovil: 'Ela, ele e eles, possuidores da noite',
    cordovil: 'Ela, ele e eles, possuidores da noite',
    tuiuti: 'Asa branca',
    paraiso_do_tuiuti: 'Asa branca',
    santa_cruz: 'O Boca do Inferno',
    academicos_de_santa_cruz: 'O Boca do Inferno',
    // Série Prata (Grupo B) 1991
    rocinha: 'Do esplendor da Roma pagã ao despertar da Rocinha',
    academicos_da_rocinha: 'Do esplendor da Roma pagã ao despertar da Rocinha',
    unidos_do_campinho: 'Dourados sonhos do Axuí',
    unidos_de_campinho: 'Dourados sonhos do Axuí',
    campinho: 'Dourados sonhos do Axuí',
    cubango: 'Terra de Santa Cruz, dos abacaxis e dos filhos da fruta',
    academicos_do_cubango: 'Terra de Santa Cruz, dos abacaxis e dos filhos da fruta',
    em_cima_da_hora: 'Elymar, um sonho que virou canção',
    tupy_bras_de_pina: 'Acredite se quiser',
    tupy_de_bras_de_pina: 'Acredite se quiser',
    tupy: 'Acredite se quiser',
    unidos_de_manguinhos: 'Do sonho do futebol à estrela do carnaval - Neguinho da Beija-Flor',
    arrastao_cascadura: 'A procura da sorte',
    arrastao: 'A procura da sorte',
    arrastao_de_cascadura: 'A procura da sorte',
    mocidade_cidade_de_deus: 'O retrato sincero de um povo',
    mocidade_unida_da_cidade_de_deus: 'O retrato sincero de um povo',
    cidade_de_deus: 'O retrato sincero de um povo',
    uniao_vaz_lobo: 'Berço de Estrela',
    uniao_de_vaz_lobo: 'Berço de Estrela',
    vaz_lobo: 'Berço de Estrela',
    uniao_de_jacarepagua: 'Aperta meu pescoço, mas não paro de gritar: sou mais Brasil',
    uniao_jacarepagua: 'Aperta meu pescoço, mas não paro de gritar: sou mais Brasil',
    vila_santa_tereza: 'Palmas para mim que eu mereço',
    unidos_da_vila_santa_tereza: 'Palmas para mim que eu mereço',
    uniao_de_rocha_miranda: 'A coroação de Tia Ciata, mãe da batucada brasileira',
    // Série Bronze (Grupo C) 1991
    canarios_laranjeiras: 'Lugar de Mulher é na História',
    canarios: 'Lugar de Mulher é na História',
    canarios_das_laranjeiras: 'Lugar de Mulher é na História',
    unidos_da_vila_kennedy: 'A Corte de Maurício de Nassau',
    vila_kennedy: 'A Corte de Maurício de Nassau',
    dificil_e_o_nome: 'A Divina Elizeth',
    dificil: 'A Divina Elizeth',
    vizinha_faladeira: 'Eu Sou o Samba',
    vizinha: 'Eu Sou o Samba',
    unidos_de_bangu: 'Ginga, Palmares e Liberdade',
    folioes_de_botafogo: 'África, Palmares em Festa',
    imperio_do_maranga: 'Do Congo à Coroação de Rei',
    unidos_de_nilopolis: 'Aconteceu, Virou Manchete',
    unidos_do_uraiti: 'Rubem Gerardi, Um Homem Chamado Samba',
    uraiti: 'Rubem Gerardi, Um Homem Chamado Samba',
    boemios_de_inhauma: 'Desperta Brasil',
    // Grupo de Avaliação (5ª divisão) 1991
    villa_rica: 'Três Raças e a Eterna Coroação de Momo',
    unidos_da_villa_rica: 'Três Raças e a Eterna Coroação de Momo',
    boi_da_ilha: 'Diz no Pé, Brasil',
    boi_da_ilha_do_governador: 'Diz no Pé, Brasil',
    vicente_de_carvalho: 'Amazonas, a Maravilha do Mundo',
    mocidade_de_vicente_de_carvalho: 'Amazonas, a Maravilha do Mundo',
    academicos_do_cachambi: 'A Lenda da Vitória Régia',
    unidos_padre_miguel: 'Vamos Dizer não à Destruição',
    unidos_de_padre_miguel: 'Vamos Dizer não à Destruição',
    imperial_de_nova_iguacu: 'Samba, Suor e Cerveja, Tradições do Carnaval',
    uniao_de_campo_grande: 'Tributo às Nossas Raízes no Cinquentenário'
  },
  1990: {
    // Grupo Especial 1990
    mocidade: 'Vira, virou, a Mocidade chegou',
    mocidade_independente: 'Vira, virou, a Mocidade chegou',
    mocidade_independente_de_padre_miguel: 'Vira, virou, a Mocidade chegou',
    beija_flor: 'Todo mundo nasceu nu',
    beija_flor_de_nilopolis: 'Todo mundo nasceu nu',
    salgueiro: 'Sou amigo do rei',
    academicos_do_salgueiro: 'Sou amigo do rei',
    imperatriz: 'Terra Brasilis, o que se plantou deu',
    imperatriz_leopoldinense: 'Terra Brasilis, o que se plantou deu',
    estacio_de_sa: 'Langsdorff, delírio na Sapucaí',
    estacio: 'Langsdorff, delírio na Sapucaí',
    sao_clemente: 'E o samba sambou',
    uniao_da_ilha: 'Sonhar com rei dá João',
    ilha: 'Sonhar com rei dá João',
    mangueira: 'E deu a louca no Barroco',
    estacao_primeira_de_mangueira: 'E deu a louca no Barroco',
    tijuca: 'E o Borel descobriu... Navegar foi preciso',
    unidos_da_tijuca: 'E o Borel descobriu... Navegar foi preciso',
    portela: 'É de ouro e prata esse chão',
    imperio_serrano: 'História da nossa história',
    vila_isabel: 'Se esta terra, se esta terra fosse minha',
    unidos_de_vila_isabel: 'Se esta terra, se esta terra fosse minha',
    caprichosos_de_pilares: 'Com a boca no mundo',
    caprichosos: 'Com a boca no mundo',
    lins_imperial: 'Madame Satã',
    lins: 'Madame Satã',
    santa_cruz: 'Os heróis da resistência',
    academicos_de_santa_cruz: 'Os heróis da resistência',
    cabucu: 'Será que votei certo para presidente?',
    unidos_do_cabucu: 'Será que votei certo para presidente?',

    // Série Ouro 1990
    viradouro: 'Só vale o que está escrito',
    unidos_do_viradouro: 'Só vale o que está escrito',
    grande_rio: 'Porque sou carioca?',
    academicos_do_grande_rio: 'Porque sou carioca?',
    unidos_da_ponte: 'Robauto, uma ova',
    ponte: 'Robauto, uma ova',
    tradicao: 'A coroação',
    jacarezinho: 'Jurupari, a voz da mata',
    unidos_do_jacarezinho: 'Jurupari, a voz da mata',
    engenho_da_rainha: 'Dan, a serpente encantada do arco-íris',
    academicos_do_engenho_da_rainha: 'Dan, a serpente encantada do arco-íris',
    arranco: 'Do leite de cabra ao silicone',
    arranco_do_engenho_de_dentro: 'Do leite de cabra ao silicone',
    unidos_de_lucas: 'O magnífico Niemeyer',
    lucas: 'O magnífico Niemeyer',
    tuiuti: 'Eneida, o pierrô está de volta',
    paraiso_do_tuiuti: 'Eneida, o pierrô está de volta',
    independentes_cordovil: 'Cantares ao meu povo, Solano Trindade',
    independentes_de_cordovil: 'Cantares ao meu povo, Solano Trindade',
    cordovil: 'Cantares ao meu povo, Solano Trindade',
    // Série Prata (Grupo B) 1990
    leao_de_nova_iguacu: 'O Leão Falou, Abre o Jogo, Doutor',
    leao_nova_iguacu: 'O Leão Falou, Abre o Jogo, Doutor',
    imperio_da_tijuca: 'Na Terra do Pau-Brasil, Só Mico Dourado Deu',
    arrastao_cascadura: 'Ecologiando do Oiapoque ao Chuí',
    arrastao: 'Ecologiando do Oiapoque ao Chuí',
    arrastao_de_cascadura: 'Ecologiando do Oiapoque ao Chuí',
    cubango: 'O Místico José Ferreira',
    academicos_do_cubango: 'O Místico José Ferreira',
    em_cima_da_hora: 'Saudades do Rio',
    mocidade_cidade_de_deus: 'Refavela',
    mocidade_unida_da_cidade_de_deus: 'Refavela',
    cidade_de_deus: 'Refavela',
    tupy_bras_de_pina: 'Saudade, Hoje Vou Batucar',
    tupy_de_bras_de_pina: 'Saudade, Hoje Vou Batucar',
    tupy: 'Saudade, Hoje Vou Batucar',
    vila_santa_tereza: 'A Beleza da Vila, com Paulinho da Viola, a Poesia',
    unidos_da_vila_santa_tereza: 'A Beleza da Vila, com Paulinho da Viola, a Poesia',
    uniao_de_rocha_miranda: 'Mamãe, Eu Quero Fernando Pinto, Ziriguidum e Carnaval',
    uniao_vaz_lobo: 'Guaraná, Guarani',
    uniao_de_vaz_lobo: 'Guaraná, Guarani',
    vaz_lobo: 'Guaraná, Guarani',
    unidos_de_manguinhos: 'Minha Terra Tem Palmeiras Onde Cantava o Sabiá',
    uniao_de_jacarepagua: 'Dai a Chico o que É de Chico',
    uniao_jacarepagua: 'Dai a Chico o que É de Chico',
    // Série Bronze (Grupo C) 1990
    rocinha: 'Um coração chamado Brasil',
    academicos_da_rocinha: 'Um coração chamado Brasil',
    unidos_do_campinho: 'Histórias do arco da velha',
    unidos_de_campinho: 'Histórias do arco da velha',
    campinho: 'Histórias do arco da velha',
    dificil_e_o_nome: 'Tua glória é lutar, Flamengo, Flamengo',
    dificil: 'Tua glória é lutar, Flamengo, Flamengo',
    imperio_do_maranga: 'Clementina, uma rainha negra',
    boemios_de_inhauma: 'Beth Carvalho, a alma do Brasil',
    folioes_de_botafogo: 'A volta por cima',
    unidos_de_bangu: 'O encanto da vida é recordar',
    unidos_de_nilopolis: 'Com que roupa eu vou',
    unidos_do_uraiti: 'Coisas do Rio',
    uraiti: 'Coisas do Rio',
    // Grupo de Avaliação (5ª divisão) 1990
    vizinha_faladeira: 'Clara Nunes, o Canto de Um Povo',
    vizinha: 'Clara Nunes, o Canto de Um Povo',
    unidos_da_vila_kennedy: 'Rua da Carioca',
    vila_kennedy: 'Rua da Carioca',
    boi_da_ilha: 'Dê Asas à Imaginação',
    boi_da_ilha_do_governador: 'Dê Asas à Imaginação',
    canarios_laranjeiras: 'Máscaras',
    canarios_das_laranjeiras: 'Máscaras',
    canarios: 'Máscaras',
    vicente_de_carvalho: 'Obrigado Madrinha, Valeu Padrinho',
    mocidade_de_vicente_de_carvalho: 'Obrigado Madrinha, Valeu Padrinho',
    uniao_de_campo_grande: 'Flor, Uma Festa de Amor',
    unidos_de_cosmos: 'Alegria, Alegria, Carnaval dos Carnavais',
    imperial_de_nova_iguacu: 'Do Lendário Arco-Íris ao Oxumarê'
  },
  1989: {
    // Grupo Especial 1989
    imperatriz: 'Liberdade, Liberdade, Abre as Asas sobre Nós',
    imperatriz_leopoldinense: 'Liberdade, Liberdade, Abre as Asas sobre Nós',
    beija_flor: 'Ratos e urubus larguem minha fantasia',
    beija_flor_de_nilopolis: 'Ratos e urubus larguem minha fantasia',
    uniao_da_ilha: 'Festa profana',
    ilha: 'Festa profana',
    vila_isabel: 'Direito é direito',
    unidos_de_vila_isabel: 'Direito é direito',
    salgueiro: 'Templo negro em tempo de consciência negra',
    academicos_do_salgueiro: 'Templo negro em tempo de consciência negra',
    portela: 'Achado não é roubado',
    mocidade: 'Elis, um Trem Chamado Emoção',
    mocidade_independente: 'Elis, um Trem Chamado Emoção',
    mocidade_independente_de_padre_miguel: 'Elis, um Trem Chamado Emoção',
    tijuca: 'De Portugal à Bienal no país do carnaval',
    unidos_da_tijuca: 'De Portugal à Bienal no país do carnaval',
    estacio_de_sa: 'Um, dois, feijão com arroz',
    estacio: 'Um, dois, feijão com arroz',
    imperio_serrano: 'Jorge Amado, Axé Brasil',
    mangueira: 'Trinca de Reis',
    estacao_primeira_de_mangueira: 'Trinca de Reis',
    caprichosos_de_pilares: 'O que é bom todo mundo gosta',
    caprichosos: 'O que é bom todo mundo gosta',
    sao_clemente: 'Made in Brazil, Yes Nós Temos Banana',
    cabucu: 'Milton Nascimento, sou do mundo, sou de Minas Gerais',
    unidos_do_cabucu: 'Milton Nascimento, sou do mundo, sou de Minas Gerais',
    unidos_da_ponte: 'Vida que te quero viva',
    ponte: 'Vida que te quero viva',
    tradicao: 'Rio, Samba, Amor e Tradição',
    arranco: 'Quem Vai Querer?',
    arranco_do_engenho_de_dentro: 'Quem Vai Querer?',
    jacarezinho: 'Mitologia, astrologia, horóscopo, uma benção para o carnaval brasileiro',
    unidos_do_jacarezinho: 'Mitologia, astrologia, horóscopo, uma benção para o carnaval brasileiro',

    // Série Ouro 1989
    santa_cruz: 'Stanislaw, uma história sem final',
    academicos_de_santa_cruz: 'Stanislaw, uma história sem final',
    lins_imperial: 'Gênios da ilusão',
    lins: 'Gênios da ilusão',
    unidos_de_lucas: 'Estrelas Solitárias, Linda e Dircinha Batista',
    lucas: 'Estrelas Solitárias, Linda e Dircinha Batista',
    engenho_da_rainha: 'Canta Brasil',
    academicos_do_engenho_da_rainha: 'Canta Brasil',
    independentes_cordovil: 'Marrom som Brasil',
    independentes_de_cordovil: 'Marrom som Brasil',
    cordovil: 'Marrom som Brasil',
    tuiuti: 'Folclore, Tradição Popular',
    paraiso_do_tuiuti: 'Folclore, Tradição Popular',
    imperio_da_tijuca: 'Rio, samba e carnaval',
    arrastao_cascadura: 'Zezé, um canto de amor e raça',
    arrastao_de_cascadura: 'Zezé, um canto de amor e raça',
    arrastao: 'Zezé, um canto de amor e raça',
    em_cima_da_hora: 'Num passe de mágica',
    tupy_bras_de_pina: 'Rio Boa Praça',
    tupy_de_bras_de_pina: 'Rio Boa Praça',
    tupy: 'Rio Boa Praça',
    // Série Prata (Grupo B) 1989
    viradouro: 'Mercadores e Mascates',
    unidos_do_viradouro: 'Mercadores e Mascates',
    grande_rio: 'O Mito Sagrado de Ifé',
    academicos_do_grande_rio: 'O Mito Sagrado de Ifé',
    leao_de_nova_iguacu: 'Alafim-Yo-Yó',
    leao_nova_iguacu: 'Alafim-Yo-Yó',
    cubango: 'Dançadas',
    academicos_do_cubango: 'Dançadas',
    uniao_vaz_lobo: 'Raça Brasileira',
    uniao_de_vaz_lobo: 'Raça Brasileira',
    vaz_lobo: 'Raça Brasileira',
    uniao_de_jacarepagua: 'Brasil, Acorda que a Hora É Essa',
    uniao_jacarepagua: 'Brasil, Acorda que a Hora É Essa',
    mocidade_cidade_de_deus: 'Do Congo à Congada',
    mocidade_unida_da_cidade_de_deus: 'Do Congo à Congada',
    cidade_de_deus: 'Do Congo à Congada',
    imperio_do_maranga: 'Nação Maracatu',
    unidos_de_bangu: 'As Águas Vão Rolar',
    bangu: 'As Águas Vão Rolar',
    unidos_padre_miguel: 'O Grito e o Eco',
    unidos_de_padre_miguel: 'O Grito e o Eco',
    unidos_de_nilopolis: 'Acima da Coroa de Um Rei, Só Deus',
    // Série Bronze (4ª divisão) 1989
    uniao_de_rocha_miranda: 'Arlindo Rodrigues, Arlequim do Carnaval',
    uniao_rocha_miranda: 'Arlindo Rodrigues, Arlequim do Carnaval',
    vila_santa_tereza: 'De Um País Tropical, a Vila Vem de Jorge Ben',
    unidos_da_vila_santa_tereza: 'De Um País Tropical, a Vila Vem de Jorge Ben',
    unidos_do_uraiti: 'Da Lua Cheia ao Canto da Sereia',
    uraiti: 'Da Lua Cheia ao Canto da Sereia',
    unidos_de_manguinhos: 'Canta Brasil',
    folioes_de_botafogo: 'Deu a Louca na Mitologia',
    unidos_de_cosmos: 'Arigatô 80 Anos, Brasil',
    academicos_do_cachambi: 'Carnaval é Isto',
    // Grupo de Avaliação (5ª divisão) 1989
    rocinha: 'O Divino Esplendor dos Orixás',
    academicos_da_rocinha: 'O Divino Esplendor dos Orixás',
    unidos_do_campinho: 'Carioca da Gema',
    unidos_de_campinho: 'Carioca da Gema',
    campinho: 'Carioca da Gema',
    dificil_e_o_nome: 'Seu Sorriso é a Nossa Alegria - Sílvio Santos',
    dificil: 'Seu Sorriso é a Nossa Alegria - Sílvio Santos',
    boemios_de_inhauma: 'Roberto Dinamite, a Explosão do Gol',
    canarios_laranjeiras: 'Mestre Vitalino',
    canarios_das_laranjeiras: 'Mestre Vitalino',
    canarios: 'Mestre Vitalino',
    boi_da_ilha: 'Esplendor de Sedução',
    boi_da_ilha_do_governador: 'Esplendor de Sedução',
    vicente_de_carvalho: 'Feitiço ou Bruxaria',
    mocidade_de_vicente_de_carvalho: 'Feitiço ou Bruxaria',
    unidos_da_vila_kennedy: 'Vila que Te Quero Vila',
    vila_kennedy: 'Vila que Te Quero Vila',
    uniao_de_campo_grande: 'Coisas e Mitos da Bahia'
  },
  1988: {
    // Grupo Especial 1988
    vila_isabel: 'Kizomba, festa da raça',
    unidos_de_vila_isabel: 'Kizomba, festa da raça',
    mangueira: '100 anos de liberdade, realidade ou ilusão?',
    estacao_primeira_de_mangueira: '100 anos de liberdade, realidade ou ilusão?',
    beija_flor: 'Sou negro, do Egito à liberdade',
    beija_flor_de_nilopolis: 'Sou negro, do Egito à liberdade',
    salgueiro: 'Em busca do ouro',
    academicos_do_salgueiro: 'Em busca do ouro',
    portela: 'Na lenda carioca, os sonhos do vice-rei',
    uniao_da_ilha: 'Aquarilha do Brasil',
    ilha: 'Aquarilha do Brasil',
    imperio_serrano: 'Pára com isto, dá cá o meu',
    caprichosos_de_pilares: 'Luz, câmera e ação',
    caprichosos: 'Luz, câmera e ação',
    mocidade: 'Beijim, beijim, bye bye Brasil',
    mocidade_independente: 'Beijim, beijim, bye bye Brasil',
    mocidade_independente_de_padre_miguel: 'Beijim, beijim, bye bye Brasil',
    tradicao: 'O melhor da raça, o melhor do carnaval',
    estacio_de_sa: 'O boi dá bode',
    estacio: 'O boi dá bode',
    sao_clemente: 'Quem avisa amigo é',
    tijuca: 'Templo do absurdo - Bar Brasil',
    unidos_da_tijuca: 'Templo do absurdo - Bar Brasil',
    unidos_da_ponte: 'O bem amado Paulo Gracindo',
    ponte: 'O bem amado Paulo Gracindo',
    cabucu: 'O mundo mágico dos Trapalhões',
    unidos_do_cabucu: 'O mundo mágico dos Trapalhões',
    imperatriz: 'Conta outra que essa foi boa',
    imperatriz_leopoldinense: 'Conta outra que essa foi boa',

    // Série Ouro 1988
    arranco: 'Pra ver a banda passar',
    arranco_do_engenho_de_dentro: 'Pra ver a banda passar',
    jacarezinho: 'Parabéns pra Vocês',
    unidos_do_jacarezinho: 'Parabéns pra Vocês',
    unidos_de_lucas: 'Na Ginga do Samba, aí vem Ataulfo',
    lucas: 'Na Ginga do Samba, aí vem Ataulfo',
    imperio_da_tijuca: 'Nosso Sinhô, rei do samba',
    santa_cruz: 'Como se bebe nesta terra',
    academicos_de_santa_cruz: 'Como se bebe nesta terra',
    tuiuti: 'Filho de Branco é Menino, Filho de Negro é Moleque. Moleque taí, Moleque vem cá, vem cá Apanhar',
    paraiso_do_tuiuti: 'Filho de Branco é Menino, Filho de Negro é Moleque. Moleque taí, Moleque vem cá, vem cá Apanhar',
    lins_imperial: 'Primavera é tempo de saudade, tributo a Zinco e Caxambu',
    lins: 'Primavera é tempo de saudade, tributo a Zinco e Caxambu',
    engenho_da_rainha: 'De sete em sete, pintando o sete',
    academicos_do_engenho_da_rainha: 'De sete em sete, pintando o sete',
    independentes_cordovil: 'Burle Marx',
    independentes_de_cordovil: 'Burle Marx',
    cordovil: 'Burle Marx',
    tupy_bras_de_pina: 'E agora, José?',
    tupy_de_bras_de_pina: 'E agora, José?',
    tupy: 'E agora, José?',
    // Série Prata (Grupo B) 1988
    arrastao_cascadura: 'Festa para Orfeu Negro',
    arrastao: 'Festa para Orfeu Negro',
    arrastao_de_cascadura: 'Festa para Orfeu Negro',
    em_cima_da_hora: 'Samba-ô',
    uniao_vaz_lobo: 'Brasil, Brasília',
    uniao_de_vaz_lobo: 'Brasil, Brasília',
    vaz_lobo: 'Brasil, Brasília',
    cubango: 'Ave Bahia, Cheia de Graça',
    academicos_do_cubango: 'Ave Bahia, Cheia de Graça',
    uniao_de_jacarepagua: 'Vendaval da Liberdade',
    uniao_jacarepagua: 'Vendaval da Liberdade',
    unidos_de_bangu: 'Rio que Tem Piranha, Jacaré Nada de Costas',
    bangu: 'Rio que Tem Piranha, Jacaré Nada de Costas',
    imperio_do_maranga: 'Da Praia ao Futebol, Tudo Acaba em Carnaval',
    mocidade_cidade_de_deus: 'Arco-íris Tem de Dar Certo',
    mocidade_unida_da_cidade_de_deus: 'Arco-íris Tem de Dar Certo',
    cidade_de_deus: 'Arco-íris Tem de Dar Certo',
    grande_rio_duque_de_caxias: 'O amigo da Madrugada Contra as Feras Multinacionais',
    grande_rio_antiga: 'O amigo da Madrugada Contra as Feras Multinacionais',
    gres_grande_rio: 'O amigo da Madrugada Contra as Feras Multinacionais',
    unidos_de_nilopolis: 'Cartas Marcadas',
    unidos_padre_miguel: 'Valongo',
    unidos_de_padre_miguel: 'Valongo',
    // Série Bronze (4ª divisão) 1988
    leao_de_nova_iguacu: 'A Coroação de Ganga Zumba',
    leao_nova_iguacu: 'A Coroação de Ganga Zumba',
    viradouro: 'A Contribuição do Negro ao Folclore Brasileiro',
    unidos_do_viradouro: 'A Contribuição do Negro ao Folclore Brasileiro',
    uniao_de_rocha_miranda: 'Um Século e daí ou A Sombra da Ilusão de Uma Raça',
    uniao_rocha_miranda: 'Um Século e daí ou A Sombra da Ilusão de Uma Raça',
    vila_santa_tereza: 'Brasileiríssimo Villa-Lobos',
    unidos_da_vila_santa_tereza: 'Brasileiríssimo Villa-Lobos',
    unidos_do_uraiti: 'Na Alegria e na Sorte Sorria',
    uraiti: 'Na Alegria e na Sorte Sorria',
    folioes_de_botafogo: 'O Mundo Maravilhoso da Criança',
    unidos_de_manguinhos: 'Raiz de Uma Raça',
    unidos_de_cosmos: '50 Anos da Vida Artística de Nelson Gonçalves',
    academicos_do_cachambi: 'No Limiar da Glória, aí Vem Chico Rei'
  },
  1987: {
    // Grupo Especial 1987
    mangueira: 'No Reino das Palavras, Carlos Drummond de Andrade',
    estacao_primeira_de_mangueira: 'No Reino das Palavras, Carlos Drummond de Andrade',
    mocidade: 'Tupinicópolis',
    mocidade_independente: 'Tupinicópolis',
    mocidade_independente_de_padre_miguel: 'Tupinicópolis',
    portela: 'Adelaide, a Pomba da Paz',
    imperio_serrano: 'Com a Boca no Mundo, Quem não se Comunica se Trumbica',
    beija_flor: 'As Mágicas Luzes da Ribalta',
    beija_flor_de_nilopolis: 'As Mágicas Luzes da Ribalta',
    estacio_de_sa: 'O Ti-Ti-Ti do Sapoti',
    estacio: 'O Ti-Ti-Ti do Sapoti',
    salgueiro: 'E Por Que Não?',
    academicos_do_salgueiro: 'E Por Que Não?',
    vila_isabel: 'Raízes',
    unidos_de_vila_isabel: 'Raízes',
    imperatriz: 'Estrela Dalva - Homenagem a Dalva de Oliveira',
    imperatriz_leopoldinense: 'Estrela Dalva - Homenagem a Dalva de Oliveira',
    cabucu: 'Roberto Carlos na Cidade da Fantasia',
    unidos_do_cabucu: 'Roberto Carlos na Cidade da Fantasia',
    sao_clemente: 'Capitães do Asfalto',
    caprichosos_de_pilares: 'Ajoelhou Tem que Rezar... ou Eu Prometo',
    caprichosos: 'Ajoelhou Tem que Rezar... ou Eu Prometo',
    uniao_da_ilha: 'Extra, Extra',
    uniao_da_ilha_do_governador: 'Extra, Extra',
    ilha: 'Extra, Extra',
    unidos_da_ponte: 'G.R.E.S. Saudade',
    ponte: 'G.R.E.S. Saudade',
    jacarezinho: 'Lupicínio Rodrigues, Dor-de-Cotovelo',
    unidos_do_jacarezinho: 'Lupicínio Rodrigues, Dor-de-Cotovelo',
    imperio_da_tijuca: 'Viva o Povo Brasileiro',

    // Série Ouro 1987
    tijuca: 'As Três Faces da Moeda',
    unidos_da_tijuca: 'As Três Faces da Moeda',
    tradicao: 'Sonhos de Natal',
    unidos_de_lucas: 'Olha que Coisa mais Linda, mais Cheia de Graça',
    lucas: 'Olha que Coisa mais Linda, mais Cheia de Graça',
    santa_cruz: 'Quem Espera só se Cansa',
    academicos_de_santa_cruz: 'Quem Espera só se Cansa',
    arranco: 'Tradição de uma Raça',
    arranco_do_engenho_de_dentro: 'Tradição de uma Raça',
    engenho_da_rainha: 'E o Rio Amanheceu Cantando',
    academicos_do_engenho_da_rainha: 'E o Rio Amanheceu Cantando',
    independentes_cordovil: 'Amado, Jorge, Amante',
    independentes_de_cordovil: 'Amado, Jorge, Amante',
    cordovil: 'Amado, Jorge, Amante',
    lins_imperial: 'Tenda dos Milagres',
    lins: 'Tenda dos Milagres',
    em_cima_da_hora: 'Kid Morangueira da Silva, o Embaixador dos Morros',
    // Série Prata (Grupo B) 1987
    tuiuti: 'Força Viva do Samba, Pagode',
    paraiso_do_tuiuti: 'Força Viva do Samba, Pagode',
    tupy_bras_de_pina: 'Marlene, a Estrela Maior',
    tupy_de_bras_de_pina: 'Marlene, a Estrela Maior',
    tupy: 'Marlene, a Estrela Maior',
    imperio_do_maranga: 'Salve a Bahia de Carybé',
    uniao_vaz_lobo: 'E Assim Surgiu a Terra',
    uniao_de_vaz_lobo: 'E Assim Surgiu a Terra',
    vaz_lobo: 'E Assim Surgiu a Terra',
    arrastao_cascadura: 'Dos Reinados ao Folclore, do Político às Artes: Quem Sou Eu?',
    arrastao: 'Dos Reinados ao Folclore, do Político às Artes: Quem Sou Eu?',
    arrastao_de_cascadura: 'Dos Reinados ao Folclore, do Político às Artes: Quem Sou Eu?',
    uniao_de_jacarepagua: 'A Beleza e a Graça da Raça',
    uniao_jacarepagua: 'A Beleza e a Graça da Raça',
    grande_rio_duque_de_caxias: 'Flicts, Uma Cor à Procura de Sua Identidade',
    grande_rio_antiga: 'Flicts, Uma Cor à Procura de Sua Identidade',
    gres_grande_rio: 'Flicts, Uma Cor à Procura de Sua Identidade',
    unidos_de_bangu: 'Tem que Dar Certo',
    bangu: 'Tem que Dar Certo',
    unidos_de_nilopolis: 'Rio, Natureza e Boêmia',
    unidos_padre_miguel: 'Meu Irmão de Cor, Meu Irmão de Fé',
    unidos_de_padre_miguel: 'Meu Irmão de Cor, Meu Irmão de Fé',
    vila_santa_tereza: 'Reminiscências Carnavalescas',
    unidos_da_vila_santa_tereza: 'Reminiscências Carnavalescas',
    unidos_de_cosmos: 'Isso que é Viver',
    cosmos: 'Isso que é Viver',
    // Série Bronze (4ª divisão) 1987
    mocidade_cidade_de_deus: 'Cartola, Uma Estrela no Céu',
    mocidade_unida_da_cidade_de_deus: 'Cartola, Uma Estrela no Céu',
    cidade_de_deus: 'Cartola, Uma Estrela no Céu',
    cubango: 'O Encantamento de Soboadan',
    academicos_do_cubango: 'O Encantamento de Soboadan',
    leao_de_nova_iguacu: 'Oba, oba, Ziriguidum Skindô',
    leao_nova_iguacu: 'Oba, oba, Ziriguidum Skindô',
    uniao_de_rocha_miranda: 'Natal, Vulto de Notável Mérito',
    uniao_rocha_miranda: 'Natal, Vulto de Notável Mérito',
    viradouro: 'Na Boca e na Ponta da Língua... É Carnaval',
    unidos_do_viradouro: 'Na Boca e na Ponta da Língua... É Carnaval',
    unidos_de_manguinhos: 'Apesar de Você',
    academicos_do_cachambi: 'Este Rio que Eu Amo',
    unidos_do_uraiti: 'Samba, Sinfonia de Uma Raça',
    uraiti: 'Samba, Sinfonia de Uma Raça',
    folioes_de_botafogo: 'Bahia, Terra Mágica dos Batuques e Orixás',
    unidos_da_zona_sul: 'Kid Morengueira, o Moreira da Silva'
  },
  1986: {
    // Grupo Especial 1986
    mangueira: 'Caymmi mostra ao mundo o que a Bahia tem e a Mangueira também',
    estacao_primeira_de_mangueira: 'Caymmi mostra ao mundo o que a Bahia tem e a Mangueira também',
    beija_flor: 'O mundo é uma bola',
    beija_flor_de_nilopolis: 'O mundo é uma bola',
    imperio_serrano: 'Eu quero',
    portela: 'Morfeu no carnaval, a utopia brasileira',
    uniao_da_ilha: 'Assombrações',
    uniao_da_ilha_do_governador: 'Assombrações',
    ilha: 'Assombrações',
    salgueiro: 'Tem que se tirar da cabeça aquilo que não se tem no bolso - Tributo a Fernando Pamplona',
    academicos_do_salgueiro: 'Tem que se tirar da cabeça aquilo que não se tem no bolso - Tributo a Fernando Pamplona',
    mocidade: 'Bruxarias e estórias do arco da velha',
    mocidade_independente: 'Bruxarias e estórias do arco da velha',
    mocidade_independente_de_padre_miguel: 'Bruxarias e estórias do arco da velha',
    imperatriz: 'Um jeito pra ninguém botar defeito',
    imperatriz_leopoldinense: 'Um jeito pra ninguém botar defeito',
    caprichosos_de_pilares: 'Brazil com Z não seremos jamais, ou seremos?',
    caprichosos: 'Brazil com Z não seremos jamais, ou seremos?',
    estacio_de_sa: 'Prata da noite - Homenagem a Grande Otelo',
    estacio: 'Prata da noite - Homenagem a Grande Otelo',
    vila_isabel: 'De alegria cantei, de alegria pulei, de três em três, pelo mundo rodei',
    unidos_de_vila_isabel: 'De alegria cantei, de alegria pulei, de três em três, pelo mundo rodei',
    imperio_da_tijuca: 'Tijuca, cantos, recantos e encantos',
    cabucu: 'Deu a louca na História! E agora Stanislaw, como é que',
    unidos_do_cabucu: 'Deu a louca na História! E agora Stanislaw, como é que',
    unidos_da_ponte: 'Herivelto Martins, tá na hora do samba que fala mais alto, que fala primeiro',
    ponte: 'Herivelto Martins, tá na hora do samba que fala mais alto, que fala primeiro',
    tijuca: 'Cama, mesa e banho de gato',
    unidos_da_tijuca: 'Cama, mesa e banho de gato',

    // Série Ouro 1986
    jacarezinho: 'Candeia, luz de inspiração',
    unidos_do_jacarezinho: 'Candeia, luz de inspiração',
    sao_clemente: 'Pouca saúde, muita saúva, os males do Brasil são',
    independentes_cordovil: 'Quem não discute, tem que engolir',
    independentes_de_cordovil: 'Quem não discute, tem que engolir',
    cordovil: 'Quem não discute, tem que engolir',
    engenho_da_rainha: 'Ganga Zumba, raiz da liberdade',
    academicos_do_engenho_da_rainha: 'Ganga Zumba, raiz da liberdade',
    em_cima_da_hora: 'Terra Brasilis',
    arranco: 'Sai mais uma',
    arranco_do_engenho_de_dentro: 'Sai mais uma',
    unidos_de_lucas: 'No ano da copa, bota no meio',
    lucas: 'No ano da copa, bota no meio',
    santa_cruz: 'E você, o que é que dá?',
    academicos_de_santa_cruz: 'E você, o que é que dá?',
    uniao_de_jacarepagua: 'No cheiro, no trago, no mastigo ou de baforada',
    jacarepagua: 'No cheiro, no trago, no mastigo ou de baforada',

    // Série Prata 1986
    tradicao: 'Rei Senhor, Rei Zumbi, Rei Nagô',
    lins_imperial: 'Por Um Lugar ao Sol',
    arrastao_cascadura: 'Mano Décio da Viola, Apoteose do Samba',
    arrastao_de_cascadura: 'Mano Décio da Viola, Apoteose do Samba',
    tuiuti: 'A Neta de Chiquita Bacana',
    paraiso_do_tuiuti: 'A Neta de Chiquita Bacana',
    tupy_bras_de_pina: 'Cobiças e Lendas da Amazônia',
    tupy_de_bras_de_pina: 'Cobiças e Lendas da Amazônia',
    uniao_vaz_lobo: 'A Festa do Castelo de Xangô',
    uniao_de_vaz_lobo: 'A Festa do Castelo de Xangô',
    vila_santa_tereza: 'Tá nas Praças',
    unidos_da_vila_santa_tereza: 'Tá nas Praças',
    unidos_padre_miguel: 'E aí o Homem Entrou na Guerra com a Natureza',
    unidos_de_padre_miguel: 'E aí o Homem Entrou na Guerra com a Natureza',
    unidos_de_bangu: 'A Procissão dos Navegantes',
    bangu: 'A Procissão dos Navegantes',
    uniao_de_rocha_miranda: 'As Festas',
    uniao_rocha_miranda: 'As Festas',
    unidos_de_manguinhos: 'Uma Viagem Maravilhosa no Balão Mágico ao Mundo Encantado da Criança',
    folioes_de_botafogo: 'Brasil, Um Sonho Maior',
    // Série Bronze (4ª divisão) 1986
    imperio_do_maranga: 'Bom Cabrito não Berra',
    grande_rio_duque_de_caxias: 'Ui, que medo. Crenças e crendices brasileiras através dos tempos',
    grande_rio_antiga: 'Ui, que medo. Crenças e crendices brasileiras através dos tempos',
    gres_grande_rio: 'Ui, que medo. Crenças e crendices brasileiras através dos tempos',
    unidos_de_nilopolis: 'No Salão 86, Lira do Amor',
    unidos_de_cosmos: 'Guerreiro verde',
    cosmos: 'Guerreiro verde',
    unidos_do_uraiti: 'O mundo mágico das cores',
    uraiti: 'O mundo mágico das cores',
    mocidade_cidade_de_deus: 'Negras raízes',
    mocidade_unida_da_cidade_de_deus: 'Negras raízes',
    cidade_de_deus: 'Negras raízes',
    academicos_do_cachambi: 'A Lavagem do Bonfim',
    sereno_campo_grande: 'Uma festa para seis',
    sereno_de_campo_grande: 'Uma festa para seis',
    unidos_da_zona_sul: 'Reviver é acordar, de Cabral à nova república'
  },
  1985: {
    // Grupo Especial 1985
    mocidade: 'Ziriguidum 2001, carnaval nas estrelas',
    mocidade_independente: 'Ziriguidum 2001, carnaval nas estrelas',
    mocidade_independente_de_padre_miguel: 'Ziriguidum 2001, carnaval nas estrelas',
    beija_flor: 'A Lapa de Adão e Eva',
    beija_flor_de_nilopolis: 'A Lapa de Adão e Eva',
    vila_isabel: 'Parece até que foi ontem',
    unidos_de_vila_isabel: 'Parece até que foi ontem',
    portela: 'Recordar é viver',
    caprichosos_de_pilares: 'E por falar em saudade',
    caprichosos: 'E por falar em saudade',
    salgueiro: 'Anos trinta, vento sul - Vargas',
    academicos_do_salgueiro: 'Anos trinta, vento sul - Vargas',
    imperio_serrano: 'Samba, suor e cerveja, o combustível da ilusão',
    imperatriz: 'Adolã, a cidade mistério',
    imperatriz_leopoldinense: 'Adolã, a cidade mistério',
    mangueira: 'Abram alas que eu quero passar - Chiquinha Gonzaga',
    estacao_primeira_de_mangueira: 'Abram alas que eu quero passar - Chiquinha Gonzaga',
    estacio_de_sa: 'Chora chorões',
    estacio: 'Chora chorões',
    imperio_da_tijuca: 'Se a lua contasse - Homenagem a Custódio Mesquita',
    uniao_da_ilha: 'Um herói, uma canção, um enredo',
    uniao_da_ilha_do_governador: 'Um herói, uma canção, um enredo',
    ilha: 'Um herói, uma canção, um enredo',
    cabucu: 'A festa é nossa, ninguém tasca ou Quem ri por último, ri melhor',
    unidos_do_cabucu: 'A festa é nossa, ninguém tasca ou Quem ri por último, ri melhor',
    santa_cruz: 'Ibrahim, de leve eu chego lá',
    academicos_de_santa_cruz: 'Ibrahim, de leve eu chego lá',
    sao_clemente: 'Quem casa, quer casa',
    em_cima_da_hora: 'Me acostumo mas não me amanso',

    // Série Ouro 1985
    unidos_da_ponte: 'Dez, nota dez',
    ponte: 'Dez, nota dez',
    tijuca: 'Mas o que foi que aconteceu?',
    unidos_da_tijuca: 'Mas o que foi que aconteceu?',
    arranco: 'Chuê, chuá, moronguetá cruz credo',
    arranco_do_engenho_de_dentro: 'Chuê, chuá, moronguetá cruz credo',
    engenho_da_rainha: 'Não existe pecado do lado de baixo do Equador',
    academicos_do_engenho_da_rainha: 'Não existe pecado do lado de baixo do Equador',
    unidos_de_lucas: 'Essa gente brasileira',
    lucas: 'Essa gente brasileira',
    jacarezinho: 'Do batuque à apoteose, o samba pede passagem',
    unidos_do_jacarezinho: 'Do batuque à apoteose, o samba pede passagem',
    unidos_de_bangu: 'É hoje só, amanhã não tem mais',
    bangu: 'É hoje só, amanhã não tem mais',
    arrastao_de_cascadura: 'Depois do mal feito, chorar não é proveito',
    arrastao: 'Depois do mal feito, chorar não é proveito',
    lins_imperial: 'Feliz por um dia',
    lins: 'Feliz por um dia',
    unidos_padre_miguel: 'Folia, amor e fantasia',
    padre_miguel: 'Folia, amor e fantasia',
    upm: 'Folia, amor e fantasia',

    // Série Prata 1985
    independentes_cordovil: 'Sangue, suor e lágrimas',
    independentes_de_cordovil: 'Sangue, suor e lágrimas',
    cordovil: 'Sangue, suor e lágrimas',
    uniao_de_jacarepagua: 'A Marquesa de Santos',
    jacarepagua: 'A Marquesa de Santos',
    tuiuti: 'Axé Raça Negra',
    paraiso_do_tuiuti: 'Axé Raça Negra',
    uniao_vaz_lobo: 'Eparrei',
    uniao_de_vaz_lobo: 'Eparrei',
    vila_santa_tereza: 'Coroação da rainha Ginga',
    unidos_da_vila_santa_tereza: 'Coroação da rainha Ginga',
    tupy_bras_de_pina: 'Caymmi, poeta do mar',
    tupy_de_bras_de_pina: 'Caymmi, poeta do mar',
    folioes_de_botafogo: 'Sassaricando - Homenagem a Virgínia Lane',
    unidos_de_manguinhos: 'Sonho de uma Deusa',
    mocidade_cidade_de_deus: 'Da infância de outrora à ilusão das diretas',
    mocidade_unida_da_cidade_de_deus: 'Da infância de outrora à ilusão das diretas',
    unidos_de_nilopolis: 'Samba, Paixão de um Português',
    imperio_do_maranga: 'Paraíso da filha do sol',
    sereno_campo_grande: 'Haja coração',
    sereno_de_campo_grande: 'Haja coração',
    // Série Bronze (4ª divisão) 1985
    tradicao: 'Pássaro guerreiro, Xingu',
    uniao_de_rocha_miranda: 'Taí, Carmem Miranda',
    uniao_rocha_miranda: 'Taí, Carmem Miranda',
    grande_rio_duque_de_caxias: 'Brasil, onde o verde é mais verde e o azul é mais azul',
    grande_rio_antiga: 'Brasil, onde o verde é mais verde e o azul é mais azul',
    gres_grande_rio: 'Brasil, onde o verde é mais verde e o azul é mais azul',
    unidos_da_zona_sul: 'Jô-runa - Oh! Roupa suja não se lava em casa',
    academicos_do_cachambi: 'Um domingo de sol na Quinta da Boa Vista',
    unidos_de_cosmos: 'Chegou o General da Banda',
    cosmos: 'Chegou o General da Banda',
    unidos_do_uraiti: 'Os africanos no Brasil',
    uraiti: 'Os africanos no Brasil'
  },
  1984: {
    // Grupo Especial 1984
    portela: 'Contos de Areia',
    mangueira: 'Yes, Nós Temos Braguinha',
    estacao_primeira_de_mangueira: 'Yes, Nós Temos Braguinha',
    imperio_serrano: 'Foi Malandro, É',
    mocidade: 'Mamãe eu Quero Manaus',
    mocidade_independente: 'Mamãe eu Quero Manaus',
    mocidade_independente_de_padre_miguel: 'Mamãe eu Quero Manaus',
    caprichosos_de_pilares: 'A Visita da Nobreza do Riso a Chico Rei, num Palco nem Sempre Iluminado',
    caprichosos: 'A Visita da Nobreza do Riso a Chico Rei, num Palco nem Sempre Iluminado',
    beija_flor: 'O Gigante em Berço Esplêndido',
    beija_flor_de_nilopolis: 'O Gigante em Berço Esplêndido',
    salgueiro: 'Skindô, Skindô',
    academicos_do_salgueiro: 'Skindô, Skindô',
    imperatriz: 'Alô Mamãe',
    imperatriz_leopoldinense: 'Alô Mamãe',
    uniao_da_ilha: 'Quem Pode, Pode, quem não Pode...',
    uniao_da_ilha_do_governador: 'Quem Pode, Pode, quem não Pode...',
    ilha: 'Quem Pode, Pode, quem não Pode...',
    vila_isabel: 'Pra Tudo se Acabar na Quarta-Feira',
    unidos_de_vila_isabel: 'Pra Tudo se Acabar na Quarta-Feira',
    imperio_da_tijuca: '9215',
    estacio_de_sa: 'Quem é Você?',
    estacio: 'Quem é Você?',
    tijuca: 'Salamaleikum, a Epopéia dos Insubmissos Malês',
    unidos_da_tijuca: 'Salamaleikum, a Epopéia dos Insubmissos Malês',
    unidos_da_ponte: 'Oferendas',
    ponte: 'Oferendas',

    // Série Ouro 1984
    cabucu: 'Beth Carvalho, a enamorada do samba',
    unidos_do_cabucu: 'Beth Carvalho, a enamorada do samba',
    santa_cruz: 'Acima da Coroa de um Rei, só um Deus',
    academicos_de_santa_cruz: 'Acima da Coroa de um Rei, só um Deus',
    em_cima_da_hora: '33, Destino D. Pedro II',
    sao_clemente: 'Não Corra, não Mate, não Morra - O Diabo está Solto no Asfalto',
    engenho_da_rainha: 'O Tucá Juê',
    academicos_do_engenho_da_rainha: 'O Tucá Juê',
    unidos_de_bangu: 'Atrás do Trio Elétrico',
    bangu: 'Atrás do Trio Elétrico',
    arrastao_de_cascadura: 'O Conto Lendário de Marabá',
    arrastao: 'O Conto Lendário de Marabá',
    unidos_de_lucas: 'Dança Brasil',
    lucas: 'Dança Brasil',
    lins_imperial: 'Só Vale Quem tem Dinheiro',
    lins: 'Só Vale Quem tem Dinheiro',
    jacarezinho: 'Ziguezagueando no Zum Zum da Fantasia',
    unidos_do_jacarezinho: 'Ziguezagueando no Zum Zum da Fantasia',
    tuiuti: '1984 - um Ano de Otimismo',
    paraiso_do_tuiuti: '1984 - um Ano de Otimismo',
    imperio_do_maranga: 'Águas Lendárias',
    maranga: 'Águas Lendárias',

    // Série Prata 1984
    arranco: 'As Aves que Aqui Gorjeiam',
    arranco_do_engenho_de_dentro: 'As Aves que Aqui Gorjeiam',
    unidos_padre_miguel: 'O Quilombo dos Palmares',
    unidos_de_padre_miguel: 'O Quilombo dos Palmares',
    upm: 'O Quilombo dos Palmares',
    independentes_cordovil: 'Terreiro, Sala e Salão: Martinho da Vila, Axé',
    independentes_de_cordovil: 'Terreiro, Sala e Salão: Martinho da Vila, Axé',
    uniao_de_jacarepagua: 'É, Porque Aqui',
    uniao_jacarepagua: 'É, Porque Aqui',
    unidos_de_nilopolis: 'Glória à Vizinha Faladeira',
    tupy_bras_de_pina: 'Rio, Carnaval e Cinzas',
    tupy_de_bras_de_pina: 'Rio, Carnaval e Cinzas',
    mocidade_cidade_de_deus: 'O Santo do Pau Oco',
    mocidade_unida_da_cidade_de_deus: 'O Santo do Pau Oco',
    vila_santa_tereza: 'No Meu Tempo de Criança',
    unidos_da_vila_santa_tereza: 'No Meu Tempo de Criança',
    unidos_de_manguinhos: 'Mentira Carioca',
    folioes_de_botafogo: 'Traços de Raça',
    unidos_do_uraiti: 'O Calendário',
    academicos_do_cachambi: 'Rio, Tu Foste, e o Que Serás?',
    // Série Bronze (4ª divisão) 1984
    uniao_vaz_lobo: 'Adoiá',
    uniao_de_vaz_lobo: 'Adoiá',
    vaz_lobo: 'Adoiá',
    sereno_campo_grande: 'Axé dos Orixás',
    sereno_de_campo_grande: 'Axé dos Orixás',
    uniao_de_rocha_miranda: 'De D. João VI a Joãozinho Trinta',
    uniao_rocha_miranda: 'De D. João VI a Joãozinho Trinta',
    grande_rio_duque_de_caxias: 'De Roma Pagã ao Esplendor da Cidade Maravilhosa',
    grande_rio_antiga: 'De Roma Pagã ao Esplendor da Cidade Maravilhosa',
    gres_grande_rio: 'De Roma Pagã ao Esplendor da Cidade Maravilhosa',
    unidos_de_cosmos: 'Carnaval do Passado',
    cosmos: 'Carnaval do Passado',
    unidos_da_zona_sul: 'Décimo Aniversário, Parabéns Zona Sul'
  },
  1983: {
    // Grupo Especial 1983
    beija_flor: 'A Grande Constelação das Estrelas Negras',
    beija_flor_de_nilopolis: 'A Grande Constelação das Estrelas Negras',
    portela: 'A Ressurreição das Coroas - Reisado, Reino e Reinado',
    imperio_serrano: 'Mãe Baiana Mãe',
    imperatriz: 'O Rei da Costa do Marfim Visita Chica da Silva em Diamantina',
    imperatriz_leopoldinense: 'O Rei da Costa do Marfim Visita Chica da Silva em Diamantina',
    mangueira: 'Verde que Te Quero Rosa, Semente Viva do Samba',
    estacao_primeira_de_mangueira: 'Verde que Te Quero Rosa, Semente Viva do Samba',
    mocidade: 'Como Era Verde Meu Xingu',
    mocidade_independente: 'Como Era Verde Meu Xingu',
    mocidade_independente_de_padre_miguel: 'Como Era Verde Meu Xingu',
    uniao_da_ilha: 'Toma Lá, Dá Cá',
    uniao_da_ilha_do_governador: 'Toma Lá, Dá Cá',
    ilha: 'Toma Lá, Dá Cá',
    salgueiro: 'Traços e Troças',
    academicos_do_salgueiro: 'Traços e Troças',
    vila_isabel: 'Os Imortais',
    unidos_de_vila_isabel: 'Os Imortais',
    tijuca: 'Brasil: Devagar com o Andor que o Santo É de Barro',
    unidos_da_tijuca: 'Brasil: Devagar com o Andor que o Santo É de Barro',
    unidos_da_ponte: 'E Eles Verão a Deus',
    ponte: 'E Eles Verão a Deus',
    caprichosos_de_pilares: 'Um Cardápio à Brasileira',
    caprichosos: 'Um Cardápio à Brasileira',

    // Série Ouro 1983
    estacio_de_sa: 'Orfeu do Carnaval',
    estacio: 'Orfeu do Carnaval',
    sao_carlos: 'Orfeu do Carnaval',
    unidos_de_sao_carlos: 'Orfeu do Carnaval',
    imperio_da_tijuca: 'Santos e Pecadores',
    santa_cruz: 'Uma Andorinha Só não Faz Verão',
    academicos_de_santa_cruz: 'Uma Andorinha Só não Faz Verão',
    cabucu: 'A Visita de Ony de Ifé ao Obá de Oió',
    unidos_do_cabucu: 'A Visita de Ony de Ifé ao Obá de Oió',
    unidos_de_bangu: 'Obrigado, Brasil',
    bangu: 'Obrigado, Brasil',
    unidos_de_lucas: 'Senta que o Leão É Manso',
    lucas: 'Senta que o Leão É Manso',
    lins_imperial: 'O Dragão da Maldade Contra o Santo Guerreiro',
    lins: 'O Dragão da Maldade Contra o Santo Guerreiro',
    tuiuti: 'Vamos Falar de Amor',
    paraiso_do_tuiuti: 'Vamos Falar de Amor',
    jacarezinho: 'Quente como Inferno, Negro como Noite, Doce como Amor',
    unidos_do_jacarezinho: 'Quente como Inferno, Negro como Noite, Doce como Amor',
    em_cima_da_hora: 'Enredo sem Enredo',
    arrastao_de_cascadura: 'Barravilhosa',
    arrastao: 'Barravilhosa',
    imperio_do_maranga: 'A Coroa do Rei não É de Ouro, nem de Prata',
    maranga: 'A Coroa do Rei não É de Ouro, nem de Prata',

    // Série Prata 1983
    engenho_da_rainha: 'Os Alegres Pregões do Paço Imperial',
    academicos_do_engenho_da_rainha: 'Os Alegres Pregões do Paço Imperial',
    sao_clemente: 'A Criação da Noite',
    unidos_de_nilopolis: 'Carmen Miranda, a Embaixatriz do Samba',
    unidos_de_manguinhos: 'A Festa do Negro Soberano',
    uniao_de_jacarepagua: 'Vovô Viu a Uva',
    uniao_jacarepagua: 'Vovô Viu a Uva',
    arranco: 'Até Parece que Foi Ontem',
    arranco_do_engenho_de_dentro: 'Até Parece que Foi Ontem',
    independentes_cordovil: 'De Adão a João',
    independentes_de_cordovil: 'De Adão a João',
    tupy_bras_de_pina: 'Mistério das Matas com Ossaim, Ossanha e Oxóssi',
    tupy_de_bras_de_pina: 'Mistério das Matas com Ossaim, Ossanha e Oxóssi',
    folioes_de_botafogo: 'Dona Santa, Rainha do Maracatu',
    vila_santa_tereza: 'Um Talento na História, Jackson do Pandeiro',
    unidos_da_vila_santa_tereza: 'Um Talento na História, Jackson do Pandeiro',
    unidos_do_uraiti: 'Divindade de Um Orixá',
    academicos_do_cachambi: 'Sonho de Uma Criança',

    // Série Bronze (4ª divisão) 1983
    mocidade_cidade_de_deus: 'Profecia de Ifá, uma história de amor',
    mocidade_unida_da_cidade_de_deus: 'Profecia de Ifá, uma história de amor',
    unidos_padre_miguel: "Festa da mãe-d'água",
    unidos_de_padre_miguel: "Festa da mãe-d'água",
    upm: "Festa da mãe-d'água",
    uniao_vaz_lobo: 'Metamorfose',
    uniao_de_vaz_lobo: 'Metamorfose',
    uniao_de_rocha_miranda: 'Festa das bandeiras',
    uniao_rocha_miranda: 'Festa das bandeiras',
    imperio_de_campo_grande: 'O palhaço que é',
    grande_rio_duque_de_caxias: 'Alegria, tristeza, alegria, lágrimas',
    grande_rio_antiga: 'Alegria, tristeza, alegria, lágrimas',
    gres_grande_rio: 'Alegria, tristeza, alegria, lágrimas',
    unidos_de_cosmos: 'Como era bom, homenagem a Ataulfo Alves',
    cosmos: 'Como era bom, homenagem a Ataulfo Alves',
    unidos_da_zona_sul: 'Meia-noite'
  },
  1982: {
    // Grupo Especial 1982
    imperio_serrano: 'Bum-bum paticumbum prugurundum',
    portela: 'Meu Brasil brasileiro',
    imperatriz: 'Onde canta o sabiá',
    imperatriz_leopoldinense: 'Onde canta o sabiá',
    mangueira: 'As mil e uma noites cariocas',
    estacao_primeira_de_mangueira: 'As mil e uma noites cariocas',
    uniao_da_ilha: 'É hoje',
    uniao_da_ilha_do_governador: 'É hoje',
    ilha: 'É hoje',
    beija_flor: 'O olho azul da serpente',
    beija_flor_de_nilopolis: 'O olho azul da serpente',
    mocidade: 'O velho Chico',
    mocidade_independente: 'O velho Chico',
    mocidade_independente_de_padre_miguel: 'O velho Chico',
    salgueiro: 'No reino do faz de conta',
    academicos_do_salgueiro: 'No reino do faz de conta',
    tijuca: 'Lima Barreto, mulato, pobre, mas livre',
    unidos_da_tijuca: 'Lima Barreto, mulato, pobre, mas livre',
    vila_isabel: 'Noel Rosa e os poetas da Vila nas batalhas do Boulevard',
    unidos_de_vila_isabel: 'Noel Rosa e os poetas da Vila nas batalhas do Boulevard',
    imperio_da_tijuca: 'Iara, ouro e pinhão na terra da gralha azul',
    estacio_de_sa: 'Onde há rede há renda',
    estacio: 'Onde há rede há renda',
    sao_carlos: 'Onde há rede há renda',
    unidos_de_sao_carlos: 'Onde há rede há renda',

    // Série Ouro 1982
    caprichosos_de_pilares: 'Moça bonita não paga',
    caprichosos: 'Moça bonita não paga',
    unidos_da_ponte: 'O casamento de Dona Baratinha',
    ponte: 'O casamento de Dona Baratinha',
    santa_cruz: 'Braguinha, carnaval de sonho',
    academicos_de_santa_cruz: 'Braguinha, carnaval de sonho',
    em_cima_da_hora: 'Popô, papá, bubu, babá',
    unidos_de_lucas: 'Lua viajante',
    lucas: 'Lua viajante',
    arrastao_de_cascadura: 'Brasil verde e amarelo',
    arrastao: 'Brasil verde e amarelo',
    lins_imperial: 'Clementina, uma rainha negra',
    lins: 'Clementina, uma rainha negra',
    cabucu: 'A lenda do dragão dourado',
    unidos_do_cabucu: 'A lenda do dragão dourado',
    imperio_do_maranga: 'Lágrimas',
    maranga: 'Lágrimas',
    unidos_de_bangu: 'Você sabe como é',
    bangu: 'Você sabe como é',
    arranco: 'Como vencer na vida sem fazer força',
    arranco_do_engenho_de_dentro: 'Como vencer na vida sem fazer força',
    uniao_de_jacarepagua: 'Gosto que me enrosco',
    jacarepagua: 'Gosto que me enrosco',

    // Série Prata 1982
    jacarezinho: 'Geraldo Pereira, eterna glória do samba',
    unidos_do_jacarezinho: 'Geraldo Pereira, eterna glória do samba',
    tuiuti: 'Alegria',
    paraiso_do_tuiuti: 'Alegria',
    sao_clemente: 'As intocáveis tempestades de Dam',
    folioes_de_botafogo: 'Alegria chegou',
    engenho_da_rainha: 'Terra de toda gente',
    academicos_do_engenho_da_rainha: 'Terra de toda gente',
    unidos_do_uraiti: 'Morada do amor da rainha do mar',
    unidos_de_manguinhos: 'A criança no alegre mundo das reinações',
    unidos_de_nilopolis: 'Calanga, o Chico Rei',
    independentes_cordovil: 'Festa das três raças',
    independentes_de_cordovil: 'Festa das três raças',
    tupy_bras_de_pina: 'Sobrenatural de Almeida, dramaturgo do mundo cão',
    tupy_de_bras_de_pina: 'Sobrenatural de Almeida, dramaturgo do mundo cão',
    mocidade_cidade_de_deus: 'A voz do povo é a voz de Deus',
    mocidade_unida_da_cidade_de_deus: 'A voz do povo é a voz de Deus',
    academicos_da_cidade_de_deus: 'A voz do povo é a voz de Deus',
    grande_rio_duque_de_caxias: 'Apoteose com flores',
    gres_grande_rio: 'Apoteose com flores',

    // Série Bronze (4ª divisão) 1982
    vila_santa_tereza: 'Ataulfo Alves, não acadêmico, mas imortal',
    unidos_da_vila_santa_tereza: 'Ataulfo Alves, não acadêmico, mas imortal',
    academicos_do_cachambi: 'Da magia à alegria. Quatro tempos de dança no Brasil',
    uniao_vaz_lobo: "N'Gola D'Janga Palmares",
    uniao_de_vaz_lobo: "N'Gola D'Janga Palmares",
    imperio_de_campo_grande: 'Mestres da música popular brasileira ou de Lalá a Candeia',
    unidos_de_cosmos: 'Numa noite, um dia no Rio',
    cosmos: 'Numa noite, um dia no Rio',
    uniao_de_rocha_miranda: 'A festa do Bonfim',
    uniao_rocha_miranda: 'A festa do Bonfim',
    unidos_padre_miguel: 'Ari Barroso, o gênio imortal',
    unidos_de_padre_miguel: 'Ari Barroso, o gênio imortal',
    upm: 'Ari Barroso, o gênio imortal',
    unidos_da_zona_sul: 'Só presta assim. O mundo da ilusão'
  },
  1981: {
    // Grupo Especial 1981
    imperatriz: 'O Teu Cabelo Não Nega',
    imperatriz_leopoldinense: 'O Teu Cabelo Não Nega',
    beija_flor: 'Carnaval do Brasil, a Oitava das Sete Maravilhas do Mundo',
    beija_flor_de_nilopolis: 'Carnaval do Brasil, a Oitava das Sete Maravilhas do Mundo',
    portela: 'Das Maravilhas do Mar, Fez-se o Esplendor de Uma Noite',
    mangueira: 'De Nonô a JK',
    estacao_primeira_de_mangueira: 'De Nonô a JK',
    salgueiro: 'Rio de Janeiro',
    academicos_do_salgueiro: 'Rio de Janeiro',
    mocidade: 'Abram Alas para a Folia, aí Vem a Mocidade',
    mocidade_independente: 'Abram Alas para a Folia, aí Vem a Mocidade',
    mocidade_independente_de_padre_miguel: 'Abram Alas para a Folia, aí Vem a Mocidade',
    uniao_da_ilha: '1910, Burro na Cabeça',
    uniao_da_ilha_do_governador: '1910, Burro na Cabeça',
    ilha: '1910, Burro na Cabeça',
    tijuca: 'Macobeba - O que Dá pra Rir, Dá pra Chorar',
    unidos_da_tijuca: 'Macobeba - O que Dá pra Rir, Dá pra Chorar',
    vila_isabel: 'Dos Jardins do Éden à Era de Aquárius',
    unidos_de_vila_isabel: 'Dos Jardins do Éden à Era de Aquárius',
    imperio_serrano: 'Na Terra do Pau-brasil, nem Tudo Caminha Viu',

    // Série Ouro 1981
    estacio_de_sa: 'Quem Diria, da Monarquia à Boemia ao Esplendor da Praça Tiradentes',
    estacio: 'Quem Diria, da Monarquia à Boemia ao Esplendor da Praça Tiradentes',
    sao_carlos: 'Quem Diria, da Monarquia à Boemia ao Esplendor da Praça Tiradentes',
    unidos_de_sao_carlos: 'Quem Diria, da Monarquia à Boemia ao Esplendor da Praça Tiradentes',
    imperio_da_tijuca: 'Cataratas do Iguaçu',
    unidos_de_lucas: 'O Imperador de Parada de Lucas',
    lucas: 'O Imperador de Parada de Lucas',
    lins_imperial: 'Meu Padim Pade Ciço',
    lins: 'Meu Padim Pade Ciço',
    cabucu: 'De Daomé a São Luis, a Pureza Mina Jêje',
    unidos_do_cabucu: 'De Daomé a São Luis, a Pureza Mina Jêje',
    santa_cruz: 'Amazonas, Verde que Te Quero Verde',
    academicos_de_santa_cruz: 'Amazonas, Verde que Te Quero Verde',
    unidos_de_bangu: 'É Hoje, a História do Carnaval',
    bangu: 'É Hoje, a História do Carnaval',
    arranco: 'Ou Isto ou Aquilo',
    arranco_do_engenho_de_dentro: 'Ou Isto ou Aquilo',
    arrastao_de_cascadura: 'Rudá, o Deus do Amor',
    arrastao: 'Rudá, o Deus do Amor',
    imperio_do_maranga: 'Dos Balões aos Aviões',
    maranga: 'Dos Balões aos Aviões',
    uniao_de_jacarepagua: 'Mauricéia em Noite de Festa',
    jacarepagua: 'Mauricéia em Noite de Festa',
    caprichosos_de_pilares: 'Amor, Sublime Amor',
    caprichosos: 'Amor, Sublime Amor',

    // Série Prata 1981
    unidos_da_ponte: 'As excelências e seus carnavais',
    ponte: 'As excelências e seus carnavais',
    em_cima_da_hora: 'Boi-bumbá com abóbora',
    sao_clemente: 'Assim dança o Brasil',
    engenho_da_rainha: 'O curioso mercado de Ver-o-Peso',
    academicos_do_engenho_da_rainha: 'O curioso mercado de Ver-o-Peso',
    unidos_do_uraiti: 'O show de uma vida fascinante',
    tupy_bras_de_pina: 'Negrinho do pastoreiro',
    tupy_de_bras_de_pina: 'Negrinho do pastoreiro',
    independentes_cordovil: 'Além da imaginação',
    independentes_de_cordovil: 'Além da imaginação',
    folioes_de_botafogo: 'O sonho das esmeraldas',
    tuiuti: 'Exaltação a Vinícius de Moraes',
    paraiso_do_tuiuti: 'Exaltação a Vinícius de Moraes',
    grande_rio_duque_de_caxias: 'As grandes festas do Rio nas quatros estações do ano',
    gres_grande_rio: 'As grandes festas do Rio nas quatros estações do ano',
    unidos_de_manguinhos: 'O rouxinol da serra da Boa Esperança',
    mocidade_cidade_de_deus: 'Os homens luminosos',
    mocidade_unida_da_cidade_de_deus: 'Os homens luminosos',
    academicos_da_cidade_de_deus: 'Os homens luminosos',

    // Série Bronze (4ª divisão) 1981
    unidos_de_nilopolis: 'Devaneios de Um Pierrô',
    jacarezinho: 'Paulo da Portela, Majestade do Samba',
    unidos_do_jacarezinho: 'Paulo da Portela, Majestade do Samba',
    unidos_padre_miguel: 'Aí Vem Dezembro',
    unidos_de_padre_miguel: 'Aí Vem Dezembro',
    upm: 'Aí Vem Dezembro',
    unidos_de_cosmos: 'Enfim a Felicidade',
    cosmos: 'Enfim a Felicidade',
    academicos_do_cachambi: 'Vinícius de Moraes, o Poeta do Povo',
    uniao_vaz_lobo: 'Renascendo das Cinzas',
    uniao_de_vaz_lobo: 'Renascendo das Cinzas',
    vila_santa_tereza: 'O Samba Tem Alma, Poesia e Amor',
    unidos_da_vila_santa_tereza: 'O Samba Tem Alma, Poesia e Amor',
    unidos_da_zona_sul: 'Vamos Brincar de Ser Criança',
    uniao_de_rocha_miranda: 'Papai, Mamãe e Vovó',
    uniao_rocha_miranda: 'Papai, Mamãe e Vovó',
    imperio_de_campo_grande: 'O Maravilhoso Mundo de Mestre Vitalino'
  },
  1980: {
    // Grupo Especial 1980
    beija_flor: 'O Sol da Meia-Noite, uma Viagem ao País das Maravilhas',
    beija_flor_de_nilopolis: 'O Sol da Meia-Noite, uma Viagem ao País das Maravilhas',
    imperatriz: 'O Que é Que a Bahia Tem',
    imperatriz_leopoldinense: 'O Que é Que a Bahia Tem',
    portela: 'Hoje tem Marmelada',
    mocidade: 'Tropicália Maravilha',
    mocidade_independente: 'Tropicália Maravilha',
    mocidade_independente_de_padre_miguel: 'Tropicália Maravilha',
    uniao_da_ilha: 'Bom, Bonito e Barato',
    uniao_da_ilha_do_governador: 'Bom, Bonito e Barato',
    ilha: 'Bom, Bonito e Barato',
    vila_isabel: 'Sonho de um Sonho',
    unidos_de_vila_isabel: 'Sonho de um Sonho',
    salgueiro: 'O Bailar dos Ventos, Relampejou, Mas não Choveu',
    academicos_do_salgueiro: 'O Bailar dos Ventos, Relampejou, Mas não Choveu',
    mangueira: 'Coisas Nossas',
    estacao_primeira_de_mangueira: 'Coisas Nossas',
    imperio_serrano: 'Império das Ilusões - Atlântida, Eldorado, Sonho e Aventura',
    estacio_de_sa: 'Deixa Falar',
    estacio: 'Deixa Falar',
    sao_carlos: 'Deixa Falar',
    unidos_de_sao_carlos: 'Deixa Falar',

    // Série Ouro 1980
    tijuca: 'Delmiro Gouveia',
    unidos_da_tijuca: 'Delmiro Gouveia',
    arranco: 'O Guarani - José de Alencar',
    arranco_do_engenho_de_dentro: 'O Guarani - José de Alencar',
    lins_imperial: 'Guarda Velha, Velha Guarda',
    lins: 'Guarda Velha, Velha Guarda',
    imperio_da_tijuca: 'De Sacristão a Barão de Ouro',
    arrastao_de_cascadura: 'Mambembes e Mamulengos',
    arrastao: 'Mambembes e Mamulengos',
    caprichosos_de_pilares: 'É a Maior - Emilinha Borba',
    caprichosos: 'É a Maior - Emilinha Borba',
    unidos_de_bangu: 'A Lenda de Juparanã, a Lagoa Encantada',
    bangu: 'A Lenda de Juparanã, a Lagoa Encantada',
    cabucu: 'Tua obra não nega, Lalá',
    unidos_do_cabucu: 'Tua obra não nega, Lalá',
    imperio_do_maranga: 'Brasil, Terra do Amor',
    maranga: 'Brasil, Terra do Amor',
    unidos_de_lucas: 'França, bumba e assombrações no Maranhão',
    lucas: 'França, bumba e assombrações no Maranhão',
    sao_clemente: 'A Doce Ilusão do Sambista',
    unidos_da_ponte: 'Maravilhosa Marajó',
    ponte: 'Maravilhosa Marajó',

    // Série Prata 1980
    santa_cruz: 'Um Domingo na Quinta da Boa Vista',
    academicos_de_santa_cruz: 'Um Domingo na Quinta da Boa Vista',
    uniao_de_jacarepagua: 'Carnaval e Glória de Othelo',
    uniao_jacarepagua: 'Carnaval e Glória de Othelo',
    engenho_da_rainha: 'O Garimpo',
    academicos_do_engenho_da_rainha: 'O Garimpo',
    folioes_de_botafogo: 'A Fé e o Culto Negro no Brasil',
    em_cima_da_hora: 'Bahia, Bahia, Tradicional Bahia',
    grande_rio_duque_de_caxias: 'Místico, Mágico e Divino',
    gres_grande_rio: 'Místico, Mágico e Divino',
    independentes_cordovil: 'Deixa Falar que Depois eu Digo',
    independentes_de_cordovil: 'Deixa Falar que Depois eu Digo',
    tupy_bras_de_pina: 'Samba, Sinfonia de Uma Raça',
    tupy_de_bras_de_pina: 'Samba, Sinfonia de Uma Raça',
    unidos_do_uraiti: 'Galanga, o Rei',
    uniao_de_rocha_miranda: 'O Segredo da Noite',
    uniao_rocha_miranda: 'O Segredo da Noite',
    unidos_de_nilopolis: 'Baile do Ouvidor',
    jacarezinho: 'E o Morro Desce',
    unidos_do_jacarezinho: 'E o Morro Desce',

    // Série Bronze (4ª divisão) 1980
    mocidade_cidade_de_deus: 'Engenhos do Rio Antigo',
    mocidade_unida_da_cidade_de_deus: 'Engenhos do Rio Antigo',
    tuiuti: 'É a Sorte',
    paraiso_do_tuiuti: 'É a Sorte',
    unidos_de_manguinhos: 'Festanças da Pindorama',
    academicos_do_cachambi: 'Rio, Samba e Flores',
    vila_santa_tereza: 'Congregação dos Sambistas',
    unidos_da_vila_santa_tereza: 'Congregação dos Sambistas',
    unidos_padre_miguel: 'As Riquezas de Minas Gerais',
    unidos_de_padre_miguel: 'As Riquezas de Minas Gerais',
    upm: 'As Riquezas de Minas Gerais',
    unidos_de_cosmos: 'O Brasil Também É Criança',
    cosmos: 'O Brasil Também É Criança',
    unidos_da_zona_sul: 'Rio, Seis Anos de Fusão',
    imperio_de_campo_grande: 'Uma Preta Velha Me Contou',
    uniao_vaz_lobo: 'Cana Caiana, Baiana Bacana',
    uniao_de_vaz_lobo: 'Cana Caiana, Baiana Bacana'
  },
  1979: {
    // Grupo Especial 1979
    mocidade: 'O descobrimento do Brasil',
    mocidade_independente: 'O descobrimento do Brasil',
    mocidade_independente_de_padre_miguel: 'O descobrimento do Brasil',
    beija_flor: 'O paraíso da loucura',
    beija_flor_de_nilopolis: 'O paraíso da loucura',
    portela: 'Incrível, fantástico, extraordinário',
    mangueira: 'Avatar e a Selva Transformou-se em Ouro',
    estacao_primeira_de_mangueira: 'Avatar e a Selva Transformou-se em Ouro',
    uniao_da_ilha: 'O Que Será ?',
    uniao_da_ilha_do_governador: 'O Que Será ?',
    ilha: 'O Que Será ?',
    salgueiro: 'O reino encantado da mãe natureza contra o reino do mal',
    academicos_do_salgueiro: 'O reino encantado da mãe natureza contra o reino do mal',
    imperatriz: 'Oxumaré, a lenda do arco-íris',
    imperatriz_leopoldinense: 'Oxumaré, a lenda do arco-íris',
    estacio_de_sa: 'Das trevas ao sol, uma odisséia dos Karajás',
    estacio: 'Das trevas ao sol, uma odisséia dos Karajás',
    sao_carlos: 'Das trevas ao sol, uma odisséia dos Karajás',
    unidos_de_sao_carlos: 'Das trevas ao sol, uma odisséia dos Karajás',

    // Série Ouro 1979
    vila_isabel: 'Os Dourados Anos de Carlos Machado',
    unidos_de_vila_isabel: 'Os Dourados Anos de Carlos Machado',
    imperio_serrano: 'Municipal maravilhoso, 70 anos de glória',
    arrastao_de_cascadura: 'Da Lapinha ao coreto, um folguedo popular',
    arrastao: 'Da Lapinha ao coreto, um folguedo popular',
    arranco: 'Quem conta um conto aumenta um ponto',
    arranco_do_engenho_de_dentro: 'Quem conta um conto aumenta um ponto',
    unidos_de_lucas: 'O Rio de Janeiro em Tempo de Debret',
    lucas: 'O Rio de Janeiro em Tempo de Debret',
    caprichosos_de_pilares: 'Uruçumirim, paraíso tupinambá',
    caprichosos: 'Uruçumirim, paraíso tupinambá',
    cabucu: 'Gigante negro da Abolição à República',
    unidos_do_cabucu: 'Gigante negro da Abolição à República',
    unidos_da_ponte: 'Sonho da vovó',
    ponte: 'Sonho da vovó',

    // Série Prata 1979
    imperio_da_tijuca: 'As Três Mulheres do Rei',
    lins_imperial: 'A Guerra do Reino Divino',
    lins: 'A Guerra do Reino Divino',
    tijuca: 'Brasil Canta e Dança',
    unidos_da_tijuca: 'Brasil Canta e Dança',
    imperio_do_maranga: 'Os Verdes Mares de Iracema',
    maranga: 'Os Verdes Mares de Iracema',
    sao_clemente: 'Louvação às Três Rainhas',
    unidos_de_bangu: 'Brasil, Batucai Vossos Pandeiros',
    bangu: 'Brasil, Batucai Vossos Pandeiros',
    jacarezinho: 'Sai Azar, Pé de Pato, Mangalô Três Vezes',
    unidos_do_jacarezinho: 'Sai Azar, Pé de Pato, Mangalô Três Vezes',
    santa_cruz: 'Afro-Brasileiro, Mundo Maravilhoso',
    academicos_de_santa_cruz: 'Afro-Brasileiro, Mundo Maravilhoso',
    independentes_cordovil: 'Tropicana Tropicália',
    independentes_de_cordovil: 'Tropicana Tropicália',
    em_cima_da_hora: 'Do Astro Rei à Rainha das Flores',
    uniao_de_jacarepagua: '170 Anos de Banco do Brasil',
    uniao_jacarepagua: '170 Anos de Banco do Brasil',
    unidos_do_uraiti: 'Força da Vida',
    engenho_da_rainha: 'O Carioca',
    academicos_do_engenho_da_rainha: 'O Carioca',
    tupy_bras_de_pina: 'Folia, Folia!',
    tupy_de_bras_de_pina: 'Folia, Folia!',

    // Série Bronze (4ª divisão) 1979
    folioes_de_botafogo: 'Ceia aos Orixás',
    unidos_de_nilopolis: 'Debret e os Vendedores Ambulantes',
    grande_rio_duque_de_caxias: 'Imagens do Nordeste Místico',
    grande_rio_antiga: 'Imagens do Nordeste Místico',
    gres_grande_rio: 'Imagens do Nordeste Místico',
    uniao_de_rocha_miranda: 'Desfile das Flores',
    uniao_rocha_miranda: 'Desfile das Flores',
    mocidade_cidade_de_deus: 'Rio, Cartão-postal do Brasil',
    mocidade_unida_da_cidade_de_deus: 'Rio, Cartão-postal do Brasil',
    tuiuti: 'Orlando Silva',
    paraiso_do_tuiuti: 'Orlando Silva',
    unidos_de_cosmos: 'Bahia, Terra de Caymmi',
    cosmos: 'Bahia, Terra de Caymmi',
    unidos_de_manguinhos: 'Reino do Ceará',
    unidos_padre_miguel: 'Orlando Silva',
    unidos_de_padre_miguel: 'Orlando Silva',
    upm: 'Orlando Silva',
    unidos_da_zona_sul: 'Além da Imaginação',
    vila_santa_tereza: 'Os Índios e Seus Deuses',
    unidos_da_vila_santa_tereza: 'Os Índios e Seus Deuses',
    imperio_de_campo_grande: 'Passarela de Estrelas Coloridas',
    academicos_do_cachambi: 'Campos, Cidade Luz',
    uniao_vaz_lobo: 'Vinha Brasileira',
    uniao_de_vaz_lobo: 'Vinha Brasileira'
  },
  1978: {
    // Grupo Especial 1978
    beija_flor: 'A Criação do Mundo na Tradição Nagô',
    beija_flor_de_nilopolis: 'A Criação do Mundo na Tradição Nagô',
    mangueira: 'Dos Carroceiros do Imperador ao Palácio do Samba',
    estacao_primeira_de_mangueira: 'Dos Carroceiros do Imperador ao Palácio do Samba',
    mocidade: 'Brasiliana',
    mocidade_independente: 'Brasiliana',
    mocidade_independente_de_padre_miguel: 'Brasiliana',
    uniao_da_ilha: 'O Amanhã',
    uniao_da_ilha_do_governador: 'O Amanhã',
    ilha: 'O Amanhã',
    portela: 'Mulher à Brasileira',
    salgueiro: 'Do Yorubá à Luz, a Aurora dos Deuses',
    academicos_do_salgueiro: 'Do Yorubá à Luz, a Aurora dos Deuses',
    imperio_serrano: 'Oscarito, Carnaval e Samba, Uma Chanchada no Asfalto',
    vila_isabel: 'Dique, Um Mar de Amor',
    unidos_de_vila_isabel: 'Dique, Um Mar de Amor',
    arrastao_cascadura: 'Talaque, Talaque, o Romance da Maria-Fumaça',
    arrastao_de_cascadura: 'Talaque, Talaque, o Romance da Maria-Fumaça',
    arrastao: 'Talaque, Talaque, o Romance da Maria-Fumaça',
    arranco: 'Sonho Infantil',
    arranco_do_engenho_de_dentro: 'Sonho Infantil',

    // Série Ouro 1978
    estacio_de_sa: 'Céu de Orestes no chão de estrelas',
    estacio: 'Céu de Orestes no chão de estrelas',
    sao_carlos: 'Céu de Orestes no chão de estrelas',
    unidos_de_sao_carlos: 'Céu de Orestes no chão de estrelas',
    imperatriz: 'Vamos Brincar de ser Criança',
    imperatriz_leopoldinense: 'Vamos Brincar de ser Criança',
    cabucu: 'Exaltação às pedras preciosas do Brasil',
    unidos_do_cabucu: 'Exaltação às pedras preciosas do Brasil',
    unidos_de_lucas: 'Preta, Preta, Pretinha',
    lucas: 'Preta, Preta, Pretinha',
    unidos_da_ponte: 'Festa de Olubajé',
    ponte: 'Festa de Olubajé',
    caprichosos_de_pilares: 'Festa da Uva no Rio Grande do Sul',
    caprichosos: 'Festa da Uva no Rio Grande do Sul',
    imperio_do_maranga: 'Salamanca do Jarau',
    maranga: 'Salamanca do Jarau',
    lins_imperial: 'Viagem Encantada do Tio Benjamim do Vale da Esperança',
    lins: 'Viagem Encantada do Tio Benjamim do Vale da Esperança',
    sao_clemente: 'Apoteose ao Teatro de Revista',
    jacarezinho: 'Todas as Rosas do meu Rio',
    unidos_do_jacarezinho: 'Todas as Rosas do meu Rio',
    imperio_da_tijuca: 'Calendário do Rio',
    uniao_de_jacarepagua: 'Cor, Ação e Samba',
    jacarepagua: 'Cor, Ação e Samba',
    tupy_bras_de_pina: 'Manôa, um sonho dourado',
    tupy_de_bras_de_pina: 'Manôa, um sonho dourado',
    tupy: 'Manôa, um sonho dourado',
    engenho_da_rainha: 'Criação do Mundo, Segundo os Carajás',
    academicos_do_engenho_da_rainha: 'Criação do Mundo, Segundo os Carajás',
    tijuca: 'A Praça dos Sonhos, Amor, Alegria e Fantasia',
    unidos_da_tijuca: 'A Praça dos Sonhos, Amor, Alegria e Fantasia',
    santa_cruz: 'O Mestre da Musicologia Nacional',
    academicos_de_santa_cruz: 'O Mestre da Musicologia Nacional',

    // Série Prata 1978
    em_cima_da_hora: 'O Samba é o Embaixador',
    independentes_cordovil: 'Pregões do Rio Antigo',
    independentes_de_cordovil: 'Pregões do Rio Antigo',
    unidos_de_bangu: 'Essa Dupla é Uma Parada',
    bangu: 'Essa Dupla é Uma Parada',
    unidos_do_uraiti: 'Zumbi dos Palmares, o Herói da Escravidão á Princesa Isabel, Heroína da Libertação',
    unidos_padre_miguel: 'Festa de Yemanjá',
    unidos_de_padre_miguel: 'Festa de Yemanjá',
    upm: 'Festa de Yemanjá',
    tuiuti: 'Carnaval de Ontem e de Hoje',
    paraiso_do_tuiuti: 'Carnaval de Ontem e de Hoje',
    independentes_do_zumbi: 'Entre os Guerreiros está Zumbi',
    unidos_de_nilopolis: 'Samba no Morro',
    vila_santa_tereza: '45 Anos do Reinado de Momo',
    unidos_da_vila_santa_tereza: '45 Anos do Reinado de Momo',
    grande_rio_duque_de_caxias: 'Devaneios de Um Pierrot',
    gres_grande_rio: 'Devaneios de Um Pierrot',
    imperio_de_campo_grande: 'Zumbi',
    unidos_da_zona_sul: 'Auri-verde, Mitos, Raças, Costumes, Tradições e Riquezas de Uma Nação',
    mocidade_cidade_de_deus: 'Ifá, o Orixá da Adivinhação',
    mocidade_unida_da_cidade_de_deus: 'Ifá, o Orixá da Adivinhação',
    academicos_da_cidade_de_deus: 'Ifá, o Orixá da Adivinhação',
    unidos_de_manguinhos: 'Castro Alves',
    folioes_de_botafogo: 'Festa no Céu',
    unidos_de_cosmos: 'Os Jangadeiros Nordestinos',
    inferno_verde: 'Paulo da Portela',
    uniao_vaz_lobo: 'Senzala em Festa',
    uniao_de_vaz_lobo: 'Senzala em Festa'
  },
  1977: {
    // Grupo Especial 1977
    beija_flor: 'Vovó e o rei da saturnália na corte egipciana',
    beija_flor_de_nilopolis: 'Vovó e o rei da saturnália na corte egipciana',
    portela: 'Festa da aclamação',
    uniao_da_ilha: 'Domingo',
    uniao_da_ilha_do_governador: 'Domingo',
    ilha: 'Domingo',
    salgueiro: 'Do cauim ao efó, com moça branca, branquinha',
    academicos_do_salgueiro: 'Do cauim ao efó, com moça branca, branquinha',
    vila_isabel: 'Ai que saudades que eu tenho',
    unidos_de_vila_isabel: 'Ai que saudades que eu tenho',
    imperio_serrano: 'Brasil, berço dos imigrantes',
    mangueira: 'Parapanã, o segredo do amor',
    estacao_primeira_de_mangueira: 'Parapanã, o segredo do amor',
    mocidade: 'Samba marca registrada',
    mocidade_independente: 'Samba marca registrada',
    mocidade_independente_de_padre_miguel: 'Samba marca registrada',
    imperatriz: 'Viagens fantásticas às terras de Ibirapitanga',
    imperatriz_leopoldinense: 'Viagens fantásticas às terras de Ibirapitanga',
    estacio_de_sa: 'Alô, alô, Brasil, 40 anos de Rádio Nacional',
    estacio: 'Alô, alô, Brasil, 40 anos de Rádio Nacional',
    sao_carlos: 'Alô, alô, Brasil, 40 anos de Rádio Nacional',
    unidos_de_sao_carlos: 'Alô, alô, Brasil, 40 anos de Rádio Nacional',
    imperio_da_tijuca: 'O mundo de barro de Mestre Vitalino',
    cabucu: 'Os sete povos das missões',
    unidos_do_cabucu: 'Os sete povos das missões',

    // Série Ouro 1977
    arrastao_cascadura: 'Um talismã para Iaiá',
    arrastao_de_cascadura: 'Um talismã para Iaiá',
    arrastao: 'Um talismã para Iaiá',
    arranco: 'Logum, o príncipe de Efan',
    arranco_do_engenho_de_dentro: 'Logum, o príncipe de Efan',
    lins_imperial: 'Cruz credo, eta diabo',
    lins: 'Cruz credo, eta diabo',
    unidos_de_lucas: 'Insurreição do Queimado',
    lucas: 'Insurreição do Queimado',
    uniao_de_jacarepagua: 'Banzo',
    jacarepagua: 'Banzo',
    imperio_do_maranga: 'Lenda do Arco-Íris',
    maranga: 'Lenda do Arco-Íris',
    tupy_bras_de_pina: 'Um sonho colorido',
    tupy_de_bras_de_pina: 'Um sonho colorido',
    tupy: 'Um sonho colorido',
    jacarezinho: 'A glória dos quilombos ou Congoleses, sudaneses, angoleses, bantus e os ciclos da mineração, açúcar e café',
    unidos_do_jacarezinho: 'A glória dos quilombos ou Congoleses, sudaneses, angoleses, bantus e os ciclos da mineração, açúcar e café',
    tijuca: 'Paraíso dos Sonhos',
    unidos_da_tijuca: 'Paraíso dos Sonhos',
    sao_clemente: 'Acredite se quiser',
    em_cima_da_hora: 'Heitor dos Prazeres, um artista carioca',
    folioes_de_botafogo: 'O cortiço',
    folioes: 'O cortiço',
    unidos_de_nilopolis: 'Império negro, um sonho de liberdade',
    nilopolis: 'Império negro, um sonho de liberdade',
    independentes_cordovil: 'Manjares do céu e da terra',
    independentes_de_cordovil: 'Manjares do céu e da terra',
    cordovil: 'Manjares do céu e da terra',
    grande_rio_duque_de_caxias: 'Os precursores',
    grande_rio_antiga: 'Os precursores',
    gres_grande_rio_antiga: 'Os precursores',
    gres_grande_rio: 'Os precursores',
    mocidade_unida_da_cidade_de_deus: 'Baronesa da Taquara',
    cidade_de_deus: 'Baronesa da Taquara',
    tuiuti: 'Brasil caboclo',
    paraiso_do_tuiuti: 'Brasil caboclo',
    unidos_de_manguinhos: 'O tesouro maldito',
    manguinhos: 'O tesouro maldito',

    // Série Prata 1977
    engenho_da_rainha: 'Do Milagre da Miscigenação ao Folguedo do Maracatu',
    academicos_do_engenho_da_rainha: 'Do Milagre da Miscigenação ao Folguedo do Maracatu',
    unidos_da_ponte: 'Paty, Tuna e Pahy-Tunará',
    ponte: 'Paty, Tuna e Pahy-Tunará',
    caprichosos_de_pilares: 'Maria Quitéria, Heroína de Uma Raça',
    caprichosos: 'Maria Quitéria, Heroína de Uma Raça',
    santa_cruz: 'Luar do Sertão - Catulo da Paixão Cearense',
    academicos_de_santa_cruz: 'Luar do Sertão - Catulo da Paixão Cearense',
    unidos_de_bangu: 'Madame Satã',
    bangu: 'Madame Satã',
    unidos_do_uraiti: 'A Escrava Isaura',
    unidos_padre_miguel: 'Ginga, a Rainha da Congada',
    unidos_de_padre_miguel: 'Ginga, a Rainha da Congada',
    upm: 'Ginga, a Rainha da Congada',
    vila_santa_tereza: 'Dalva de Oliveira',
    unidos_da_vila_santa_tereza: 'Dalva de Oliveira',
    unidos_da_zona_sul: 'Exaltação a Juscelino',
    uniao_vaz_lobo: 'Primavera, Sonho e Poesia',
    uniao_de_vaz_lobo: 'Primavera, Sonho e Poesia',
    independentes_do_zumbi: 'Um Trono para a Favorita'
  },
  1976: {
    // Grupo Especial 1976
    beija_flor: 'Sonhar com rei dá leão',
    mangueira: 'No reino da Mãe do Ouro',
    mocidade: 'Mãe menininha do Gantois',
    portela: 'O Homem do Pacoval',
    salgueiro: 'Valongo',
    vila_isabel: 'Invenção de Orfeu',
    imperio_serrano: 'A lenda das sereias, rainhas do mar',
    imperatriz: 'Por mares nunca dantes navegados',
    uniao_da_ilha: 'Poemas de máscaras e sonhos',
    estacio_de_sa: 'Arte negra na legendária Bahia',
    sao_carlos: 'Arte negra na legendária Bahia',
    lins_imperial: 'Folia de reis',
    lins: 'Folia de reis',
    unidos_de_lucas: 'Mar baiano em noite de gala',
    lucas: 'Mar baiano em noite de gala',
    em_cima_da_hora: 'Os sertões',
    tupy_bras_de_pina: 'Riquezas áureas de nossa bandeira',
    tupy: 'Riquezas áureas de nossa bandeira',

    // Série Ouro (Grupo 2) 1976
    imperio_da_tijuca: 'Guerreiro das Alagoas',
    cabucu: 'Reisado da terra das Alagoas',
    unidos_do_cabucu: 'Reisado da terra das Alagoas',
    uniao_de_jacarepagua: 'Acalanto para Uiara',
    jacarepagua: 'Acalanto para Uiara',
    tijuca: 'No mundo encantado dos deuses afro-brasileiros',
    unidos_da_tijuca: 'No mundo encantado dos deuses afro-brasileiros',
    arranco: 'Piaburú, o caminho da montanha do sol',
    arranco_do_engenho_de_dentro: 'Piaburú, o caminho da montanha do sol',
    imperio_do_maranga: 'Glórias do Teatro Municipal',
    maranga: 'Glórias do Teatro Municipal',
    jacarezinho: 'Canudos, sua história, sua gente',
    unidos_do_jacarezinho: 'Canudos, sua história, sua gente',
    tuiuti: 'Cobra Norato',
    paraiso_do_tuiuti: 'Cobra Norato',
    unidos_de_nilopolis: 'Maranhão em tempo de bumba-meu-boi',
    nilopolis: 'Maranhão em tempo de bumba-meu-boi',
    sao_clemente: 'Recife, nosso amor distante',
    independentes_cordovil: 'Recordar é viver, o passado manda lembrança',
    independentes_de_cordovil: 'Recordar é viver, o passado manda lembrança',
    cordovil: 'Recordar é viver, o passado manda lembrança',
    folioes_de_botafogo: 'Festa do Bonfim',
    folioes: 'Festa do Bonfim',
    caprichosos_de_pilares: 'Sonho de pierrot',
    caprichosos: 'Sonho de pierrot',
    independentes_do_zumbi: 'Símbolos e cenários do carnaval carioca',
    zumbi: 'Símbolos e cenários do carnaval carioca',
    engenho_da_rainha: 'Mar em tempo de carnaval',
    academicos_do_engenho_da_rainha: 'Mar em tempo de carnaval',
    unidos_de_bangu: 'Festas e tradições de nossa gente',
    bangu: 'Festas e tradições de nossa gente',
    santa_cruz: 'Brasília, sonho imperial, realidade nacional',
    academicos_de_santa_cruz: 'Brasília, sonho imperial, realidade nacional',
    unidos_padre_miguel: 'Ajuricaba, um herói amazonense',
    padre_miguel: 'Ajuricaba, um herói amazonense',
    unidos_da_ponte: 'O negro em três tempos',
    ponte: 'O negro em três tempos',
    vila_santa_tereza: 'Ídolos do rádio brasileiro',
    unidos_da_vila_santa_tereza: 'Ídolos do rádio brasileiro',

    // Série Prata 1976
    arrastao_cascadura: 'Boi Tatá, um fantástico ser das riquezas',
    arrastao_de_cascadura: 'Boi Tatá, um fantástico ser das riquezas',
    arrastao: 'Boi Tatá, um fantástico ser das riquezas',
    unidos_de_manguinhos: 'Lenda da vitória régia',
    manguinhos: 'Lenda da vitória régia',
    mocidade_cidade_de_deus: 'Retiro dos Artistas, apoteose ao passado',
    mocidade_unida_da_cidade_de_deus: 'Retiro dos Artistas, apoteose ao passado',
    academicos_da_cidade_de_deus: 'Retiro dos Artistas, apoteose ao passado',
    imperio_de_campo_grande: 'Lundu, dança angolana',
    unidos_do_uraiti: 'Tradições do Ceará',
    unidos_da_zona_sul: 'Os tesouros das 200 milhas',
    inferno_verde: 'Obras de Aleijadinho',
    unidos_de_cosmos: 'Candomblé, culto à magia afro-brasileira'
  },
  1975: {
    // Grupo Especial 1975
    salgueiro: 'O Segredo das Minas do Rei Salomão',
    mangueira: 'Imagens Poéticas de Jorge de Lima',
    imperio_serrano: 'Zaquia Jorge, a Vedete do Subúrbio, Estrela de Madureira',
    mocidade: 'O Mundo Fantástico do Uirapurú',
    portela: 'Macunaíma, Herói de Nossa Gente',
    vila_isabel: 'Quatro Séculos de Paixão - História do Teatro Brasileiro',
    beija_flor: 'O Grande Decênio',
    imperatriz: 'A Morte da Porta-Estandarte',
    uniao_da_ilha: 'Nos Confins de Vila Monte',
    estacio_de_sa: 'A Festa do Círio de Nazaré',
    unidos_de_sao_carlos: 'A Festa do Círio de Nazaré',
    unidos_de_lucas: 'Cidades Feitas de Memórias',
    lucas: 'Cidades Feitas de Memórias',
    em_cima_da_hora: 'Personagens Marcantes dos Carnavais Cariocas',

    // Série Ouro (Grupo 2) 1975
    lins_imperial: 'Dona Flor e seus dois maridos',
    lins: 'Dona Flor e seus dois maridos',
    tupy_bras_de_pina: 'Brasil, Glória e Integração',
    tupi_de_bras_de_pina: 'Brasil, Glória e Integração',
    imperio_da_tijuca: 'Muiraquitã, o amuleto do amor',
    folioes_de_botafogo: 'Glória em pedra-sabão',
    folioes: 'Glória em pedra-sabão',
    sao_clemente: 'Quem Quebrou meu Violão - Tra-Lá-Lá',
    tijuca: 'Magia africana no Brasil e seus mistérios',
    unidos_da_tijuca: 'Magia africana no Brasil e seus mistérios',
    tuiuti: 'Obra e Vida de Cecília Meireles',
    paraiso_do_tuiuti: 'Obra e Vida de Cecília Meireles',
    cabucu: 'Uiara a Deusa da Terra Grande',
    unidos_do_cabucu: 'Uiara a Deusa da Terra Grande',
    santa_cruz: 'Bahia de São Salvador, Tenda dos Milagres',
    academicos_de_santa_cruz: 'Bahia de São Salvador, Tenda dos Milagres',
    caprichosos_de_pilares: 'Congada do Rei David',
    caprichosos: 'Congada do Rei David',
    unidos_de_bangu: 'Emília no país da gramática',
    bangu: 'Emília no país da gramática',
    jacarezinho: 'Catarina Mina',
    unidos_do_jacarezinho: 'Catarina Mina',
    uniao_de_jacarepagua: 'Reais pessoas - chegada de D. João VI',
    unidos_de_jacarepagua: 'Reais pessoas - chegada de D. João VI',
    jacarepagua: 'Reais pessoas - chegada de D. João VI',
    vila_santa_tereza: 'Acaiaca, Esplendor do Tijuco',
    unidos_da_vila_santa_tereza: 'Acaiaca, Esplendor do Tijuco',
    independentes_cordovil: 'O mestiço predestinado',
    independentes_de_cordovil: 'O mestiço predestinado',
    cordovil: 'O mestiço predestinado',
    engenho_da_rainha: 'O Folclore Carioca',
    academicos_do_engenho_da_rainha: 'O Folclore Carioca',
    unidos_padre_miguel: 'Resplendor de um Grande Festival',
    padre_miguel: 'Resplendor de um Grande Festival',
    unidos_da_ponte: 'Eleição e coroação da Boneca do Café',
    ponte: 'Eleição e coroação da Boneca do Café',

    // Série Prata 1975
    arranco: 'Ajoim-Obá',
    arranco_do_engenho_de_dentro: 'Ajoim-Obá',
    unidos_de_nilopolis: 'Rio, Carnaval e Batucada',
    nilopolis: 'Rio, Carnaval e Batucada',
    independentes_do_zumbi: 'Maracatu',
    independente_do_zumbi: 'Maracatu',
    imperio_do_maranga: 'Mascaradas',
    maranga: 'Mascaradas',
    inferno_verde: 'Rio e Seus Pregões',
    unidos_de_manguinhos: 'Caymmi das Rosas',
    manguinhos: 'Caymmi das Rosas',
    mocidade_cidade_de_deus: 'Maquiné, Testemunha do Tempo',
    mocidade_unida_da_cidade_de_deus: 'Maquiné, Testemunha do Tempo',
    academicos_da_cidade_de_deus: 'Maquiné, Testemunha do Tempo',
    grande_rio_duque_de_caxias: 'Ubajara, o Eterno Mistério do Ceará',
    gres_grande_rio: 'Ubajara, o Eterno Mistério do Ceará',
    unidos_da_zona_sul: 'Viagem Folclórica, Pitoresca e Cultural Através do Brasil',
    uniao_vaz_lobo: 'Malba Tahan e Seus Fabulosos Contos Orientais',
    uniao_de_vaz_lobo: 'Malba Tahan e Seus Fabulosos Contos Orientais',
    arrastao_cascadura: 'Reminiscências dos Carnavais',
    arrastao_de_cascadura: 'Reminiscências dos Carnavais',
    arrastao: 'Reminiscências dos Carnavais',
    unidos_de_cosmos: 'Samba e Fantasia no Reino das Borboletas',
    imperio_de_campo_grande: 'O Reino Encantado das Crianças'
  },
  1974: {
    // Grupo Especial 1974
    salgueiro: 'O Rei de França na Ilha da Assombração',
    portela: 'O mundo melhor de Pixinguinha',
    imperio_serrano: 'Dona Santa, rainha do maracatu',
    mangueira: 'Mangueira em tempo de folclore',
    mocidade: 'A Festa do Divino',
    imperatriz: 'Réquiem por um sambista, Silas de Oliveira',
    beija_flor: 'Brasil ano 2000',
    em_cima_da_hora: 'Festa dos deuses afro-brasileiros',
    estacio_de_sa: 'Heroínas dos romances brasileiros',
    unidos_de_sao_carlos: 'Heroínas dos romances brasileiros',
    vila_isabel: 'Aruana-Açu',

    // Série Ouro (Grupo 2) 1974
    uniao_da_ilha: 'Lendas e festas das Yabás',
    ilha: 'Lendas e festas das Yabás',
    unidos_de_lucas: 'Mulata maior',
    lucas: 'Mulata maior',
    imperio_da_tijuca: 'Minas de prata',
    cabucu: 'Devaneios de um poeta',
    unidos_do_cabucu: 'Devaneios de um poeta',
    independentes_cordovil: 'Festas tradicionais da Bahia',
    independentes_de_cordovil: 'Festas tradicionais da Bahia',
    cordovil: 'Festas tradicionais da Bahia',
    lins_imperial: 'Cobra Norato',
    lins: 'Cobra Norato',
    tupy_bras_de_pina: 'Essa nega Fulô',
    tupi_de_bras_de_pina: 'Essa nega Fulô',
    santa_cruz: 'O rouxinol da canção brasileira',
    academicos_de_santa_cruz: 'O rouxinol da canção brasileira',
    uniao_de_jacarepagua: 'Bandeira Branca - Homenagem a Dalva de Oliveira',
    unidos_de_jacarepagua: 'Bandeira Branca - Homenagem a Dalva de Oliveira',
    jacarepagua: 'Bandeira Branca - Homenagem a Dalva de Oliveira',
    jacarezinho: 'Duduca Lunga, a maravilhosa arte negra',
    unidos_do_jacarezinho: 'Duduca Lunga, a maravilhosa arte negra',
    sao_clemente: 'Sonhos fascinantes de um jovem adolescente',
    tuiuti: 'Olimpíadas, festa de um povo',
    paraiso_do_tuiuti: 'Olimpíadas, festa de um povo',
    unidos_da_ponte: 'Rio em festa - tradição e folclore',
    ponte: 'Rio em festa - tradição e folclore',
    unidos_de_bangu: 'Rio, pé de moleque',
    bangu: 'Rio, pé de moleque',
    tijuca: 'Petrópolis, nossa flor serrana',
    unidos_da_tijuca: 'Petrópolis, nossa flor serrana',
    vila_santa_tereza: 'Primavera, estação das flores',
    unidos_da_vila_santa_tereza: 'Primavera, estação das flores',

    // Série Prata 1974
    unidos_padre_miguel: 'Lampião Cangaço e Nordeste',
    padre_miguel: 'Lampião Cangaço e Nordeste',
    folioes_de_botafogo: 'Batismo do Gigante Adormecido',
    folioes: 'Batismo do Gigante Adormecido',
    caprichosos_de_pilares: 'Adeus Praça Onze, Adeus',
    caprichosos: 'Adeus Praça Onze, Adeus',
    engenho_da_rainha: 'Origem, Vida e Glória de Um Sambista',
    academicos_do_engenho_da_rainha: 'Origem, Vida e Glória de Um Sambista',
    imperio_do_maranga: 'Primavera e Seus Encantos',
    maranga: 'Primavera e Seus Encantos',
    unidos_de_manguinhos: 'Lendas e Florestas',
    manguinhos: 'Lendas e Florestas',
    arranco: 'Estrela Dalva',
    arranco_do_engenho_de_dentro: 'Estrela Dalva',
    arrastao_cascadura: 'Flamengo, Glória de Um Povo',
    arrastao_de_cascadura: 'Flamengo, Glória de Um Povo',
    arrastao: 'Flamengo, Glória de Um Povo',
    independentes_do_zumbi: 'Mulher Rendeira',
    independente_do_zumbi: 'Mulher Rendeira',
    uniao_vaz_lobo: 'Rio - Festas de Janeiro a Janeiro',
    uniao_de_vaz_lobo: 'Rio - Festas de Janeiro a Janeiro',
    unidos_de_cosmos: 'Momo em Todos os Tempos',
    inferno_verde: 'Castro Alves, Vida e Glória',
    unidos_do_uraiti: 'José de Alencar, Vida, Glória e Obras',
    grande_rio_duque_de_caxias: 'Carnaval, Você Conhece Haroldo Lobo?',
    gres_grande_rio: 'Carnaval, Você Conhece Haroldo Lobo?',
    unidos_de_nilopolis: 'A Lenda de Caá - Café com Vida',
    nilopolis: 'A Lenda de Caá - Café com Vida',
    imperio_de_campo_grande: 'Ao Mestre Ary com Carinho',
    mocidade_cidade_de_deus: 'Girândola de Fantasias',
    mocidade_unida_da_cidade_de_deus: 'Girândola de Fantasias',
    academicos_da_cidade_de_deus: 'Girândola de Fantasias'
  },
  1973: {
    // Grupo Especial 1973
    mangueira: 'Lendas do Abaeté',
    imperio_serrano: 'Viagem encantada Pindorama adentro',
    salgueiro: 'Eneida, amor e fantasia',
    portela: 'Pasárgada, o amigo do rei',
    imperatriz: 'ABC do carnaval',
    em_cima_da_hora: 'O saber poético da literatura de cordel',
    mocidade: 'Rio Zé Pereira',
    vila_isabel: 'Zodíaco no samba',
    tupy_bras_de_pina: 'Assim dança o Brasil - Formação das danças brasileiras',
    tupi_de_bras_de_pina: 'Assim dança o Brasil - Formação das danças brasileiras',
    jacarezinho: 'Ameno Resedá',
    unidos_do_jacarezinho: 'Ameno Resedá',

    // Série Ouro (Grupo 2) 1973
    estacio_de_sa: 'Trá, lá, lá, um hino ao carnaval brasileiro de Lamartine Babo',
    unidos_de_sao_carlos: 'Trá, lá, lá, um hino ao carnaval brasileiro de Lamartine Babo',
    sao_carlos: 'Trá, lá, lá, um hino ao carnaval brasileiro de Lamartine Babo',
    beija_flor: 'Educação para o desenvolvimento',
    lins_imperial: 'Bahia de Jorge Amado',
    lins: 'Bahia de Jorge Amado',
    imperio_da_tijuca: 'Brasil, explosão do progresso',
    tuiuti: 'Os imortais da música brasileira',
    paraiso_do_tuiuti: 'Os imortais da música brasileira',
    unidos_de_lucas: 'Estórias que ouvimos na infância',
    lucas: 'Estórias que ouvimos na infância',
    sao_clemente: 'Momentos inesquecíveis de Tapoagipe',
    tijuca: 'Bom dia, café!',
    unidos_da_tijuca: 'Bom dia, café!',
    uniao_da_ilha: 'Y-Juca Pirama',
    ilha: 'Y-Juca Pirama',
    independentes_cordovil: 'Festival do cinema brasileiro',
    independentes_de_cordovil: 'Festival do cinema brasileiro',
    cordovil: 'Festival do cinema brasileiro',
    unidos_da_ponte: 'Samba, dança para os orixás',
    ponte: 'Samba, dança para os orixás',
    uniao_de_jacarepagua: 'As sete portas da Bahia de Carybé',
    unidos_de_jacarepagua: 'As sete portas da Bahia de Carybé',
    jacarepagua: 'As sete portas da Bahia de Carybé',
    caprichosos_de_pilares: 'Aclamação e coroação de D. Pedro I',
    caprichosos: 'Aclamação e coroação de D. Pedro I',
    imperio_do_maranga: 'Os Imortais da Música - Aquarela do Brasil',
    maranga: 'Os Imortais da Música - Aquarela do Brasil',
    imperio_de_campo_grande: 'Casa grande e senzala',
    campo_grande: 'Casa grande e senzala',
    unidos_padre_miguel: 'Cazuza',
    padre_miguel: 'Cazuza',
    upm: 'Cazuza',

    // Série Prata 1973
    santa_cruz: 'O Rio de todos os tempos',
    academicos_de_santa_cruz: 'O Rio de todos os tempos',
    cabucu: 'Onde começou o Brasil',
    unidos_do_cabucu: 'Onde começou o Brasil',
    unidos_de_bangu: 'Prodígio de café na economia brasileira',
    bangu: 'Prodígio de café na economia brasileira',
    vila_santa_tereza: 'Em outros carnavais era assim',
    unidos_da_vila_santa_tereza: 'Em outros carnavais era assim',
    inferno_verde: 'Os imortais do samba',
    unidos_de_manguinhos: 'A botada',
    manguinhos: 'A botada',
    independentes_do_zumbi: 'As aventuras de Pedrinho',
    independente_do_zumbi: 'As aventuras de Pedrinho',
    uniao_vaz_lobo: 'A Deusa dos Orixás',
    uniao_de_vaz_lobo: 'A Deusa dos Orixás',
    grande_rio_duque_de_caxias: 'Riquezas do Brasil',
    gres_grande_rio: 'Riquezas do Brasil',
    unidos_do_uraiti: 'Samba, alegria de um povo',
    engenho_da_rainha: 'Brasil, 150 anos de independência',
    academicos_do_engenho_da_rainha: 'Brasil, 150 anos de independência',
    unidos_de_cosmos: 'Na trilha do gigante',
    unidos_de_nilopolis: 'Lendas e histórias da Bahia',
    nilopolis: 'Lendas e histórias da Bahia',
    mocidade_cidade_de_deus: 'Nosso Sinhô do samba',
    mocidade_unida_da_cidade_de_deus: 'Nosso Sinhô do samba',
    academicos_da_cidade_de_deus: 'Nosso Sinhô do samba'
  },
  1972: {
    // Grupo Especial 1972
    imperio_serrano: 'Alô, alô, taí Carmem Miranda',
    mangueira: 'Carnaval dos carnavais',
    portela: 'Ilu Ayê, a terra da vida',
    imperatriz: 'Martim Cererê',
    salgueiro: 'Nossa madrinha, Mangueira querida',
    vila_isabel: 'Onde o Brasil aprendeu a liberdade',
    mocidade: 'Rainha mestiça em tempo de lundu',
    em_cima_da_hora: 'Bahia, berço do Brasil',
    estacio_de_sa: 'O Rio Grande do Sul na festa do Preto Forro',
    unidos_de_sao_carlos: 'O Rio Grande do Sul na festa do Preto Forro',
    sao_carlos: 'O Rio Grande do Sul na festa do Preto Forro',
    imperio_da_tijuca: 'O samba do morro à sociedade',
    unidos_de_lucas: 'Brasil das 200 milhas',
    lucas: 'Brasil das 200 milhas',
    unidos_padre_miguel: 'Madureira, seu samba, sua história',
    padre_miguel: 'Madureira, seu samba, sua história',
    upm: 'Madureira, seu samba, sua história',

    // Série Ouro (Grupo 2) 1972
    tupy_bras_de_pina: 'Chiquinha Gonzaga, alma cantante do Brasil',
    tupi_de_bras_de_pina: 'Chiquinha Gonzaga, alma cantante do Brasil',
    tupy: 'Chiquinha Gonzaga, alma cantante do Brasil',
    jacarezinho: 'Banzo Ayê',
    unidos_do_jacarezinho: 'Banzo Ayê',
    tuiuti: 'Sempre Brasil (Brasil de ponta a ponta)',
    paraiso_do_tuiuti: 'Sempre Brasil (Brasil de ponta a ponta)',
    lins_imperial: 'Salve, salve Independência',
    lins: 'Salve, salve Independência',
    sao_clemente: 'Dança de um Povo Livre',
    beija_flor: 'Bahia dos meus amores',
    uniao_de_jacarepagua: 'A Festa da Independência',
    unidos_de_jacarepagua: 'A Festa da Independência',
    jacarepagua: 'A Festa da Independência',
    uniao_da_ilha: 'A Festa da Cavalhada',
    ilha: 'A Festa da Cavalhada',
    independentes_cordovil: 'Datas, personagens e fatos históricos',
    independentes_de_cordovil: 'Datas, personagens e fatos históricos',
    cordovil: 'Datas, personagens e fatos históricos',
    tijuca: 'Ganga Zumba',
    unidos_da_tijuca: 'Ganga Zumba',
    caprichosos_de_pilares: 'Brasil, a flor que desabrocha',
    caprichosos: 'Brasil, a flor que desabrocha',
    santa_cruz: 'Brasil folclórico',
    academicos_de_santa_cruz: 'Brasil folclórico',
    unidos_de_manguinhos: 'Zumbi dos Palmares',
    manguinhos: 'Zumbi dos Palmares',
    grande_rio_duque_de_caxias: 'A outra força do Brasil',
    grande_rio_antiga: 'A outra força do Brasil',
    gres_grande_rio_antiga: 'A outra força do Brasil',
    gres_grande_rio: 'A outra força do Brasil',
    cabucu: 'Laços de amizade',
    unidos_do_cabucu: 'Laços de amizade',
    vila_santa_tereza: 'Heróis da Liberdade',
    unidos_da_vila_santa_tereza: 'Heróis da Liberdade',
    unidos_de_bangu: 'Um dos motivos da Independência do Brasil',
    bangu: 'Um dos motivos da Independência do Brasil',

    // Série Prata 1972
    imperio_de_campo_grande: 'Chico Rei',
    campo_grande: 'Chico Rei',
    unidos_da_ponte: 'Iracema, a Virgem Tupã',
    ponte: 'Iracema, a Virgem Tupã',
    imperio_do_maranga: 'Agora é Tempo de Pernambuco',
    maranga: 'Agora é Tempo de Pernambuco',
    inferno_verde: 'Inferno Verde se Transforma em Transamazônica',
    unidos_do_uraiti: 'Ataulfo, seu Mito, sua Glória',
    unidos_de_cosmos: 'Epopéia carioca',
    engenho_da_rainha: 'Festas da Bahia',
    academicos_do_engenho_da_rainha: 'Festas da Bahia',
    independentes_do_zumbi: 'Réquiem ao Sol',
    independente_do_zumbi: 'Réquiem ao Sol',
    uniao_vaz_lobo: 'Madureira, capital do samba',
    uniao_de_vaz_lobo: 'Madureira, capital do samba'
  },
  1971: {
    // Grupo Especial 1971
    salgueiro: 'Festa para um Rei Negro',
    portela: 'Lapa em Três Tempos',
    imperio_serrano: 'Nordeste, Seu Povo, Seu Canto, Sua Gente',
    mangueira: 'Os Modernos Bandeirantes',
    vila_isabel: 'Ouro Mascavo',
    estacio_de_sa: 'Brasil Turístico',
    unidos_de_sao_carlos: 'Brasil Turístico',
    sao_carlos: 'Brasil Turístico',
    imperatriz: 'Barra de Ouro, Barra de Rio, Barra de Saia',
    imperio_da_tijuca: 'O Misticismo da África ao Brasil',
    mocidade: 'Rapsódia de Saudade',
    unidos_padre_miguel: 'Samba do Crioulo Doido',
    padre_miguel: 'Samba do Crioulo Doido',
    upm: 'Samba do Crioulo Doido',

    // Série Ouro (Grupo 2) 1971
    em_cima_da_hora: 'Este Rio que Eu Amo',
    unidos_de_lucas: 'Tributo às Raízes, Pixinguinha, Donga e João da Baiana',
    lucas: 'Tributo às Raízes, Pixinguinha, Donga e João da Baiana',
    lins_imperial: 'Casa-Grande e Senzala',
    lins: 'Casa-Grande e Senzala',
    tupy_bras_de_pina: 'São Francisco a Caminho do Sertão',
    tupi_de_bras_de_pina: 'São Francisco a Caminho do Sertão',
    tupy: 'São Francisco a Caminho do Sertão',
    sao_clemente: 'O Beijo de Três Saudades',
    tuiuti: 'Rio, Carnaval e Batucada',
    paraiso_do_tuiuti: 'Rio, Carnaval e Batucada',
    beija_flor: 'Carnaval, Sublime Ilusão',
    jacarezinho: 'Bahia de Ontem, de Hoje e de Sempre',
    unidos_do_jacarezinho: 'Bahia de Ontem, de Hoje e de Sempre',
    santa_cruz: 'Três Fases da Poesia',
    academicos_de_santa_cruz: 'Três Fases da Poesia',
    tijuca: 'Quiva e Iaiá',
    unidos_da_tijuca: 'Quiva e Iaiá',
    uniao_de_jacarepagua: 'Marília de Dirceu',
    unidos_de_jacarepagua: 'Marília de Dirceu',
    jacarepagua: 'Marília de Dirceu',
    independentes_cordovil: 'Baile das Rosas',
    independentes_de_cordovil: 'Baile das Rosas',
    cordovil: 'Baile das Rosas',
    independentes_do_leblon: 'Baile das Rosas',
    leblon: 'Baile das Rosas',
    cabucu: 'Ninguém Segura este País',
    unidos_do_cabucu: 'Ninguém Segura este País',
    uniao_da_ilha: 'Ritual Afro-Brasileiro',
    ilha: 'Ritual Afro-Brasileiro',
    unidos_de_manguinhos: 'Ouro Verde',
    manguinhos: 'Ouro Verde',
    cartolinhas_de_caxias: 'Viagem ao Norte e Nordeste Brasileiro',
    cartolinhas: 'Viagem ao Norte e Nordeste Brasileiro',

    // Série Prata 1971
    caprichosos_de_pilares: 'Brasil na Primavera',
    caprichosos: 'Brasil na Primavera',
    vila_santa_tereza: 'Origem do Samba',
    unidos_da_vila_santa_tereza: 'Origem do Samba',
    unidos_de_bangu: 'O Guarani de José de Alencar',
    bangu: 'O Guarani de José de Alencar',
    independentes_do_zumbi: 'Homenagem ao Jubileu da FEB',
    independente_do_zumbi: 'Homenagem ao Jubileu da FEB',
    inferno_verde: 'Primavera',
    imperio_do_maranga: 'Marco da Colonização',
    maranga: 'Marco da Colonização',
    uniao_do_centenario: 'Caxias, o Pacificador',
    centenario: 'Caxias, o Pacificador',
    unidos_da_ponte: 'O Sonho de Zé Pereira',
    ponte: 'O Sonho de Zé Pereira',
    unidos_de_cosmos: 'Exaltação ao Negro Brasileiro',
    unidos_do_uraiti: 'Festas Tradicionais do Brasil',
    capricho_do_centenario: 'Descobridor de Diamantes',
    unidos_de_nilopolis: 'Pioneiros da Independência do Brasil',
    nilopolis: 'Pioneiros da Independência do Brasil',
    unidos_da_vila_sao_luis: 'O Grande Historiador',
    vila_sao_luis: 'O Grande Historiador',
    imperio_de_campo_grande: 'Brasil e Suas Épocas',
    campo_grande: 'Brasil e Suas Épocas',
    mocidade_cidade_de_deus: 'Favela em Si',
    mocidade_unida_da_cidade_de_deus: 'Favela em Si',
    academicos_da_cidade_de_deus: 'Favela em Si',
    uniao_vaz_lobo: 'O Crepúsculo de Um Rei Negro',
    uniao_de_vaz_lobo: 'O Crepúsculo de Um Rei Negro'
  },
  1970: {
    // Grupo Especial 1970
    portela: 'Lendas e mistérios da Amazônia',
    salgueiro: 'Praça Onze, carioca da gema',
    mangueira: 'Um cântico à natureza',
    mocidade: 'O meu pé de laranja lima',
    vila_isabel: 'Glórias gaúchas',
    imperatriz: 'Oropa, França e Bahia',
    estacio_de_sa: 'Terra de Caruaru',
    unidos_de_sao_carlos: 'Terra de Caruaru',
    sao_carlos: 'Terra de Caruaru',
    imperio_serrano: 'Arte em tom maior',
    jacarezinho: 'O fabuloso mundo do circo',
    unidos_do_jacarezinho: 'O fabuloso mundo do circo',
    santa_cruz: 'Bravura, Amor e Beleza da Mulher Brasileira',
    academicos_de_santa_cruz: 'Bravura, Amor e Beleza da Mulher Brasileira',

    // Série Ouro (Grupo 2) 1970
    imperio_da_tijuca: 'Segredos e encantos da Bahia',
    unidos_padre_miguel: 'Primavera',
    padre_miguel: 'Primavera',
    upm: 'Primavera',
    tupy_bras_de_pina: 'Praça XI, Berço do Samba',
    tupi_de_bras_de_pina: 'Praça XI, Berço do Samba',
    tupy: 'Praça XI, Berço do Samba',
    lins_imperial: 'Memórias da rua do Ouvidor',
    lins: 'Memórias da rua do Ouvidor',
    uniao_de_jacarepagua: 'Salões e damas imperiais',
    unidos_de_jacarepagua: 'Salões e damas imperiais',
    jacarepagua: 'Salões e damas imperiais',
    beija_flor: 'Rio, quatro séculos de glórias',
    tuiuti: 'Alencar, Patriarca da Literatura Brasileira',
    paraiso_do_tuiuti: 'Alencar, Patriarca da Literatura Brasileira',
    em_cima_da_hora: 'O mundo maravilhoso de Debret',
    sao_clemente: 'Histórias fantásticas',
    unidos_de_lucas: 'Arte barroca',
    lucas: 'Arte barroca',
    cabucu: 'As musas de Chico Buarque de Holanda',
    unidos_do_cabucu: 'As musas de Chico Buarque de Holanda',
    tijuca: 'Festas da Bahia',
    unidos_da_tijuca: 'Festas da Bahia',
    aprendizes_da_gavea: 'Evolução dos transportes na terra carioca',
    aprendizes_gavea: 'Evolução dos transportes na terra carioca',
    gavea: 'Evolução dos transportes na terra carioca',
    uniao_do_centenario: 'Brasil, berço de riquezas',
    centenario: 'Brasil, berço de riquezas',
    independentes_cordovil: 'Não desfilou',
    independentes_de_cordovil: 'Não desfilou',
    independentes_do_leblon: 'Não desfilou',
    cordovil: 'Não desfilou',
    leblon: 'Não desfilou',
    uniao_vaz_lobo: 'Iracema, a virgem Tupã',
    uniao_de_vaz_lobo: 'Iracema, a virgem Tupã',
    vaz_lobo: 'Iracema, a virgem Tupã',

    // Série Prata 1970
    cartolinhas_de_caxias: 'Cenas vivas do Rio de Janeiro na época de Debret',
    cartolinhas: 'Cenas vivas do Rio de Janeiro na época de Debret',
    uniao_da_ilha: 'Sonho de um sambista',
    ilha: 'Sonho de um sambista',
    unidos_de_manguinhos: 'Bahia e seu reino encantado',
    manguinhos: 'Bahia e seu reino encantado',
    independentes_do_zumbi: 'Bahia e suas glórias',
    independente_do_zumbi: 'Bahia e suas glórias',
    unidos_da_ponte: 'Último baile imperial',
    ponte: 'Último baile imperial',
    vila_santa_tereza: 'Riquezas e maravilhas do Brasil',
    unidos_da_vila_santa_tereza: 'Riquezas e maravilhas do Brasil',
    unidos_de_bangu: 'Apóstolo da ciência e benfeitor da humanidade - Dr. Vital Brasil',
    bangu: 'Apóstolo da ciência e benfeitor da humanidade - Dr. Vital Brasil',
    unidos_do_uraiti: 'Senzala em festa',
    capricho_do_centenario: 'Marquesa de Santos, que reinou pela graça',
    engenho_da_rainha: 'Exaltação à Bahia',
    academicos_do_engenho_da_rainha: 'Exaltação à Bahia',
    caprichosos_de_pilares: 'Consagração histórica de uma princesa imperial',
    caprichosos: 'Consagração histórica de uma princesa imperial',
    inferno_verde: 'Baile das Rosas',
    unidos_da_vila_sao_luis: 'Ciclo do Açúcar',
    vila_sao_luis: 'Ciclo do Açúcar',
    imperio_de_campo_grande: 'Do Balão de Bartolomeu à Lua',
    campo_grande: 'Do Balão de Bartolomeu à Lua',
    unidos_de_nilopolis: 'Tudo é carnaval',
    nilopolis: 'Tudo é carnaval',
    imperio_do_maranga: 'As minas de prata',
    maranga: 'As minas de prata'
  },
  1969: {
    // Grupo Especial 1969
    salgueiro: 'Bahia de Todos os Deuses',
    mangueira: 'Mercadores e suas Tradições',
    portela: 'Treze Naus',
    imperio_serrano: 'Heróis da Liberdade',
    vila_isabel: 'Yayá do Cais Dourados',
    estacio_de_sa: 'Gabriela, Cravo e Canela',
    unidos_de_sao_carlos: 'Gabriela, Cravo e Canela',
    sao_carlos: 'Gabriela, Cravo e Canela',
    mocidade: 'Vida e Glória de Francisco Adolfo Varnhagen',
    imperatriz: 'Brasil, Flor Amorosa de Três Raças',
    unidos_de_lucas: 'Rapsódia Folclórica',
    lucas: 'Rapsódia Folclórica',
    em_cima_da_hora: 'Ouro Escravo',

    // Série Ouro (Grupo 2) 1969
    santa_cruz: 'O Rio dos Vice-Reis',
    academicos_de_santa_cruz: 'O Rio dos Vice-Reis',
    jacarezinho: 'Vila Rica do Pilar',
    unidos_do_jacarezinho: 'Vila Rica do Pilar',
    tuiuti: 'O Mundo da Poesia de Olavo Bilac',
    paraiso_do_tuiuti: 'O Mundo da Poesia de Olavo Bilac',
    uniao_de_jacarepagua: 'Memórias Históricas do Primeiro Império',
    unidos_de_jacarepagua: 'Memórias Históricas do Primeiro Império',
    jacarepagua: 'Memórias Históricas do Primeiro Império',
    aprendizes_da_gavea: 'Último Baile Imperial',
    aprendizes_gavea: 'Último Baile Imperial',
    gavea: 'Último Baile Imperial',
    lins_imperial: 'Imperatriz das Rosas',
    lins: 'Imperatriz das Rosas',
    unidos_padre_miguel: 'Três Lendas de Amor',
    padre_miguel: 'Três Lendas de Amor',
    upm: 'Três Lendas de Amor',
    tijuca: 'Tijuca Sempre Jovem',
    unidos_da_tijuca: 'Tijuca Sempre Jovem',
    beija_flor: 'O Paquete do Exílio',
    uniao_do_centenario: 'Barão de Mauá',
    centenario: 'Barão de Mauá',
    imperio_da_tijuca: 'O negro na civilização brasileira',
    independentes_cordovil: 'Baile das Rosas',
    independentes_de_cordovil: 'Baile das Rosas',
    independentes_do_leblon: 'Baile das Rosas',
    cordovil: 'Baile das Rosas',
    leblon: 'Baile das Rosas',
    sao_clemente: 'Assim dança o Brasil',
    tupy_bras_de_pina: 'Senzala em festa',
    tupi_de_bras_de_pina: 'Senzala em festa',
    tupy: 'Senzala em festa',

    // Série Prata 1969
    cabucu: 'Origem do samba',
    unidos_do_cabucu: 'Origem do samba',
    uniao_vaz_lobo: 'Amor em sinfonia',
    uniao_de_vaz_lobo: 'Amor em sinfonia',
    vaz_lobo: 'Amor em sinfonia',
    cartolinhas_de_caxias: 'A história do folclore brasileiro',
    cartolinhas: 'A história do folclore brasileiro',
    unidos_de_manguinhos: 'Caçador de esmeraldas',
    manguinhos: 'Caçador de esmeraldas',
    uniao_da_ilha: 'Cenários de nossa terra',
    ilha: 'Cenários de nossa terra',
    imperio_do_maranga: 'Glória de três raças',
    maranga: 'Glória de três raças',
    vila_santa_tereza: 'Heróis dos Guararapes',
    unidos_da_vila_santa_tereza: 'Heróis dos Guararapes',
    caprichosos_de_pilares: 'A Revolução dos Alfaiates',
    caprichosos: 'A Revolução dos Alfaiates',
    imperio_de_campo_grande: 'Amazonas, suas riquezas e lendas',
    campo_grande: 'Amazonas, suas riquezas e lendas',
    unidos_da_ponte: 'Os grandes trechos nacionais',
    ponte: 'Os grandes trechos nacionais',
    capricho_do_centenario: 'O Guarani',
    unidos_da_vila_sao_luis: 'Casimiro de Abreu',
    vila_sao_luis: 'Casimiro de Abreu',
    unidos_do_uraiti: 'Os invasores',
    unidos_de_bangu: 'Maria Quitéria, heroína da independência',
    bangu: 'Maria Quitéria, heroína da independência',
    independentes_do_zumbi: 'Três dias de festa no Tijuco',
    independente_do_zumbi: 'Três dias de festa no Tijuco',
    unidos_de_nilopolis: 'Epopéia baiana contra o invasor',
    nilopolis: 'Epopéia baiana contra o invasor',
    inferno_verde: 'O Marechal de Ferro',
    engenho_da_rainha: 'Exaltação a Machado de Assis',
    academicos_do_engenho_da_rainha: 'Exaltação a Machado de Assis'
  },
  1968: {
    // Grupo Especial 1968
    mangueira: 'Samba, festa de um povo',
    imperio_serrano: 'Pernambuco, Leão do Norte',
    salgueiro: 'Dona Beja, a feiticeira de Araxá',
    portela: 'O tronco do ipê',
    unidos_de_lucas: 'História do negro no Brasil ou Sublime pergaminho',
    lucas: 'História do negro no Brasil ou Sublime pergaminho',
    mocidade: 'Viagem pitoresca através do Brasil',
    estacio_de_sa: 'Uma visita ao Museu Imperial',
    unidos_de_sao_carlos: 'Uma visita ao Museu Imperial',
    sao_carlos: 'Uma visita ao Museu Imperial',
    vila_isabel: 'Quatro séculos de modas e costumes',
    independentes_cordovil: 'Modas e aspectos do Rio no século XVIII',
    independentes_de_cordovil: 'Modas e aspectos do Rio no século XVIII',
    independentes_do_leblon: 'Modas e aspectos do Rio no século XVIII',
    cordovil: 'Modas e aspectos do Rio no século XVIII',
    leblon: 'Modas e aspectos do Rio no século XVIII',
    imperio_da_tijuca: 'Exaltação a Cândido Portinari',

    // Série Ouro (Grupo 2) 1968
    em_cima_da_hora: 'Anita Garibaldi, amor e revolução',
    imperatriz: 'Bahia em festa',
    tijuca: 'Danças do Brasil',
    unidos_da_tijuca: 'Danças do Brasil',
    uniao_de_jacarepagua: 'Promulgação da lei áurea',
    unidos_de_jacarepagua: 'Promulgação da lei áurea',
    jacarepagua: 'Promulgação da lei áurea',
    santa_cruz: 'Moedas e medalhas do Brasil',
    academicos_de_santa_cruz: 'Moedas e medalhas do Brasil',
    tupy_bras_de_pina: 'Bodas Imperiais',
    tupi_de_bras_de_pina: 'Bodas Imperiais',
    tupy: 'Bodas Imperiais',
    sao_clemente: 'Vultos da cultura imperial',
    unidos_padre_miguel: 'Salões e damas do Segundo Império',
    padre_miguel: 'Salões e damas do Segundo Império',
    upm: 'Salões e damas do Segundo Império',
    beija_flor: 'Exaltação a José de Alencar',
    jacarezinho: 'Exaltação à cultura nacional',
    unidos_do_jacarezinho: 'Exaltação à cultura nacional',
    aprendizes_da_gavea: 'Dragão do mar ou Jangadeiro da abolição',
    aprendizes_gavea: 'Dragão do mar ou Jangadeiro da abolição',
    gavea: 'Dragão do mar ou Jangadeiro da abolição',
    lins_imperial: 'Exaltação às façanhas heróicas dos bravos bandeirantes',
    lins: 'Exaltação às façanhas heróicas dos bravos bandeirantes',
    caprichosos_de_pilares: 'Brasil em plena primavera',
    caprichosos: 'Brasil em plena primavera',
    cabucu: 'A primazia da Bahia',
    unidos_do_cabucu: 'A primazia da Bahia',

    // Série Prata 1968
    tuiuti: 'São Cristóvão, bairro imperial',
    paraiso_do_tuiuti: 'São Cristóvão, bairro imperial',
    uniao_do_centenario: 'Segredo das esmeraldas',
    centenario: 'Segredo das esmeraldas',
    uniao_vaz_lobo: 'Anjos do Brasil',
    uniao_de_vaz_lobo: 'Anjos do Brasil',
    vaz_lobo: 'Anjos do Brasil',
    imperio_de_campo_grande: 'Exaltação a Francisco Freire Alemão',
    campo_grande: 'Exaltação a Francisco Freire Alemão',
    unidos_do_uraiti: 'Mistérios e lendas do Rio Rei',
    cartolinhas_de_caxias: 'Imagens da Bahia',
    cartolinhas: 'Imagens da Bahia',
    vila_santa_tereza: 'Homenagem ao samba',
    unidos_da_vila_santa_tereza: 'Homenagem ao samba',
    unidos_da_vila_sao_luis: 'Mestre Valentim',
    vila_sao_luis: 'Mestre Valentim',
    unidos_de_bangu: 'Vida e história de Vitor Meirelles de Lima',
    bangu: 'Vida e história de Vitor Meirelles de Lima',
    unidos_de_nilopolis: 'Exaltação a Joaquim Nabuco',
    nilopolis: 'Exaltação a Joaquim Nabuco',
    uniao_da_ilha: 'A Revolução dos Alfaiates',
    ilha: 'A Revolução dos Alfaiates',
    capricho_do_centenario: 'A vida de Castro Alves',
    inferno_verde: 'Riquezas do Brasil',
    independentes_do_zumbi: 'Os Bandeirantes',
    independente_do_zumbi: 'Os Bandeirantes',
    imperio_do_maranga: 'Bailado histórico do Rio de Janeiro',
    maranga: 'Bailado histórico do Rio de Janeiro',
    unidos_da_ponte: 'Brasil, Berço de Heróis',
    ponte: 'Brasil, Berço de Heróis',
    aprendizes_boca_do_mato: 'Dirceu e Marília, amor em Vila Rica',
    boca_do_mato: 'Dirceu e Marília, amor em Vila Rica',
    unidos_de_manguinhos: 'A fonte dos amores',
    manguinhos: 'A fonte dos amores',
    unidos_do_jardim: 'Rio, capital do samba',
    engenho_da_rainha: 'Noite de sonho',
    academicos_do_engenho_da_rainha: 'Noite de sonho',
    unidos_do_eden: 'Transmigração da família real',
    independentes_de_mesquita: 'Marília, noiva da Inconfidência'
  },
  1967: {
    // Grupo Especial 1967
    mangueira: 'O mundo encantado de Monteiro Lobato',
    estacao_primeira_de_mangueira: 'O mundo encantado de Monteiro Lobato',
    imperio_serrano: 'São Paulo, chapadão de glórias',
    salgueiro: 'História da liberdade no Brasil',
    academicos_do_salgueiro: 'História da liberdade no Brasil',
    vila_isabel: 'Carnaval das ilusões',
    unidos_de_vila_isabel: 'Carnaval das ilusões',
    unidos_de_lucas: 'Festas tradicionais do Rio de Janeiro',
    lucas: 'Festas tradicionais do Rio de Janeiro',
    portela: 'Tal dia é o batizado',
    mocidade: 'O teatro brasileiro através dos tempos',
    mocidade_independente: 'O teatro brasileiro através dos tempos',
    mocidade_independente_de_padre_miguel: 'O teatro brasileiro através dos tempos',
    imperio_da_tijuca: 'O reino encantado de Vicente Guimarães',
    imperatriz: 'A vida poética de Olavo Bilac',
    imperatriz_leopoldinense: 'A vida poética de Olavo Bilac',
    sao_clemente: 'Festas e tradições populares do Brasil',

    // Série Ouro (Grupo 2) 1967
    estacio_de_sa: 'Lendas e costumes do Brasil',
    unidos_de_sao_carlos: 'Lendas e costumes do Brasil',
    sao_carlos: 'Lendas e costumes do Brasil',
    estacio: 'Lendas e costumes do Brasil',
    independentes_cordovil: 'Último baile da Ilha Fiscal',
    independentes_de_cordovil: 'Último baile da Ilha Fiscal',
    independentes_do_leblon: 'Último baile da Ilha Fiscal',
    cordovil: 'Último baile da Ilha Fiscal',
    leblon: 'Último baile da Ilha Fiscal',
    em_cima_da_hora: 'Vida e amores de Beja',
    unidos_padre_miguel: 'O penacho do capitão-mor',
    padre_miguel: 'O penacho do capitão-mor',
    upm: 'O penacho do capitão-mor',
    santa_cruz: 'Núpcias Imperiais',
    academicos_de_santa_cruz: 'Núpcias Imperiais',
    tupy_bras_de_pina: 'O homem que não quis ser rei',
    tupi_de_bras_de_pina: 'O homem que não quis ser rei',
    tupy: 'O homem que não quis ser rei',
    uniao_de_jacarepagua: 'Contratadores de diamantes',
    unidos_de_jacarepagua: 'Contratadores de diamantes',
    jacarepagua: 'Contratadores de diamantes',
    cabucu: 'Bandeiras e brasões na história do Brasil',
    unidos_do_cabucu: 'Bandeiras e brasões na história do Brasil',
    aprendizes_da_gavea: 'Dorotéia de Vila Rica',
    aprendizes_gavea: 'Dorotéia de Vila Rica',
    gavea: 'Dorotéia de Vila Rica',
    lins_imperial: 'A Condessa de Barral',
    lins: 'A Condessa de Barral',
    caprichosos_de_pilares: 'O Brasil através de sua música',
    caprichosos: 'O Brasil através de sua música',
    unidos_de_manguinhos: 'Espumas flutuantes - Homenagem a Castro Alves',
    manguinhos: 'Espumas flutuantes - Homenagem a Castro Alves',
    unidos_do_jardim: 'Brasil, reino, império',
    jardim: 'Brasil, reino, império',

    // Série Prata 1967
    jacarezinho: 'Exaltação a Frei Caneca',
    unidos_do_jacarezinho: 'Exaltação a Frei Caneca',
    beija_flor: 'A queda da monarquia',
    beija_flor_de_nilopolis: 'A queda da monarquia',
    uniao_da_ilha: 'Princesa Isabel e Marechal Hermes',
    ilha: 'Princesa Isabel e Marechal Hermes',
    vila_santa_tereza: 'Reminiscências afro-brasileiras',
    unidos_da_vila_santa_tereza: 'Reminiscências afro-brasileiras',
    uniao_vaz_lobo: 'Escrava Isaura',
    uniao_de_vaz_lobo: 'Escrava Isaura',
    vaz_lobo: 'Escrava Isaura',
    imperio_de_campo_grande: 'Crenças e costumes de uma raça',
    campo_grande: 'Crenças e costumes de uma raça',
    cartolinhas_de_caxias: 'Tomás Antônio Gonzaga - Marília e Dirceu',
    cartolinhas: 'Tomás Antônio Gonzaga - Marília e Dirceu',
    unidos_do_uraiti: 'Festa da Uva',
    imperio_do_maranga: 'Homenagem ao estado do Maranhão',
    maranga: 'Homenagem ao estado do Maranhão',
    capricho_do_centenario: 'Brasil Império',
    aprendizes_boca_do_mato: 'Exaltação a Fernão Paes Leme',
    boca_do_mato: 'Exaltação a Fernão Paes Leme',
    unidos_de_nilopolis: 'Transmigração da família real',
    nilopolis: 'Transmigração da família real',
    unidos_da_ponte: 'Legados a D. João VI',
    ponte: 'Legados a D. João VI',
    unidos_de_bangu: 'Os precursores da Abolição',
    bangu: 'Os precursores da Abolição',
    sai_quem_pode: 'Glória a Alberto Santos Dumont',
    independentes_de_mesquita: 'Carta Imperial'
  },
  1966: {
    // Grupo Especial 1966
    portela: 'Memórias de um sargento de milícias',
    mangueira: 'Exaltação a Villa-Lobos',
    estacao_primeira_de_mangueira: 'Exaltação a Villa-Lobos',
    imperio_serrano: 'Glória e graças da Bahia',
    vila_isabel: 'Três Épocas do Brasil',
    unidos_de_vila_isabel: 'Três Épocas do Brasil',
    salgueiro: 'Os amores célebres do Brasil',
    academicos_do_salgueiro: 'Os amores célebres do Brasil',
    mocidade: 'Exaltação à Academia Brasileira de Letras',
    mocidade_independente: 'Exaltação à Academia Brasileira de Letras',
    mocidade_independente_de_padre_miguel: 'Exaltação à Academia Brasileira de Letras',
    aprendizes_de_lucas: 'A semente de um grande império',
    unidos_da_capela: 'Oitenta e oito anos de samba',
    santa_cruz: 'Epopéia de uma raça',
    academicos_de_santa_cruz: 'Epopéia de uma raça',
    imperio_da_tijuca: 'A história do teatro nacional',

    // Série Ouro (Grupo 2) 1966
    sao_clemente: 'Apoteose ao Folclore Brasileiro',
    imperatriz: 'Monarquia e esplendor da história',
    imperatriz_leopoldinense: 'Monarquia e esplendor da história',
    estacio_de_sa: 'História da Escola Nacional de Belas Artes',
    unidos_de_sao_carlos: 'História da Escola Nacional de Belas Artes',
    sao_carlos: 'História da Escola Nacional de Belas Artes',
    estacio: 'História da Escola Nacional de Belas Artes',
    aprendizes_da_gavea: 'A Vida em Flor de Dona Beja',
    aprendizes_gavea: 'A Vida em Flor de Dona Beja',
    gavea: 'A Vida em Flor de Dona Beja',
    independentes_cordovil: 'D. Beja, a feiticeira de Araxá',
    independentes_de_cordovil: 'D. Beja, a feiticeira de Araxá',
    independentes_do_leblon: 'D. Beja, a feiticeira de Araxá',
    cordovil: 'D. Beja, a feiticeira de Araxá',
    leblon: 'D. Beja, a feiticeira de Araxá',
    uniao_de_jacarepagua: 'Galeria de vultos imperiais',
    unidos_de_jacarepagua: 'Galeria de vultos imperiais',
    jacarepagua: 'Galeria de vultos imperiais',
    unidos_padre_miguel: 'Conquista de Araci',
    padre_miguel: 'Conquista de Araci',
    upm: 'Conquista de Araci',
    lins_imperial: 'Chiquinha Gonzaga e sua época',
    lins: 'Chiquinha Gonzaga e sua época',
    tupy_bras_de_pina: 'Exaltação à Bahia',
    tupi_de_bras_de_pina: 'Exaltação à Bahia',
    tupy: 'Exaltação à Bahia',
    cabucu: 'Apoteose ao trabalho',
    unidos_do_cabucu: 'Apoteose ao trabalho',
    tijuca: 'O Império em Três Atos',
    unidos_da_tijuca: 'O Império em Três Atos',
    caprichosos_de_pilares: 'Vida e obra de D. João VI',
    caprichosos: 'Vida e obra de D. João VI',
    unidos_do_jardim: 'Os Três Acontecimentos Históricos',
    jardim: 'Os Três Acontecimentos Históricos',
    uniao_do_centenario: 'Sua Majestade, o Carnaval',
    centenario: 'Sua Majestade, o Carnaval',
    tuiuti: 'Sonho de uma Noite de Carnaval',
    paraiso_do_tuiuti: 'Sonho de uma Noite de Carnaval',

    // Série Prata (Grupo 3) 1966
    em_cima_da_hora: 'Esplendor de uma época: missão artística francesa em 1816',
    unidos_de_manguinhos: 'Homenagem a D. Pedro I ou O grito do Ipiranga',
    manguinhos: 'Homenagem a D. Pedro I ou O grito do Ipiranga',
    beija_flor: 'Fatos que culminaram com a Independência do Brasil',
    beija_flor_de_nilopolis: 'Fatos que culminaram com a Independência do Brasil',
    uniao_da_ilha: 'Imagens do Brasil',
    uniao_da_ilha_do_governador: 'Imagens do Brasil',
    unidos_de_bangu: 'Viagem pitoresca à história do Brasil',
    bangu: 'Viagem pitoresca à história do Brasil',
    capricho_do_centenario: 'Os bandeirantes',
    imperio_do_maranga: 'Teatro da ópera dos vivos',
    maranga: 'Teatro da ópera dos vivos',
    engenho_da_rainha: 'O negro na civilização brasileira',
    academicos_do_engenho_da_rainha: 'O negro na civilização brasileira',
    independentes_do_zumbi: 'Exaltação à Marinha',
    zumbi: 'Exaltação à Marinha',
    aprendizes_boca_do_mato: 'Redentores da escravidão no Brasil',
    unidos_do_jacare: 'Liberdade da cor',
    imperio_de_campo_grande: 'Entradas e bandeiras',
    uniao_vaz_lobo: 'Exaltação a Cabo Frio',
    uniao_de_vaz_lobo: 'Exaltação a Cabo Frio',
    vaz_lobo: 'Exaltação a Cabo Frio',
    independentes_de_mesquita: 'Fundação da primeira cidade do Brasil',
    cartolinhas_de_caxias: 'Poetas do Brasil e suas jóias literárias',
    cartolinhas: 'Poetas do Brasil e suas jóias literárias',
    unidos_da_vila_sao_luis: 'Uma só bandeira',
    unidos_de_nilopolis: 'Marília de Dirceu',
    unidos_do_uraiti: 'Marquesa de Santos',
    uraiti: 'Marquesa de Santos',
    vila_santa_tereza: 'Das bandeiras ao garimpo',
    unidos_da_vila_santa_tereza: 'Das bandeiras ao garimpo',
    uniao_da_piedade: 'Arte, ciência e cultura',
    sai_quem_pode: 'Abolição da escravatura',
    unidos_da_ponte: 'Osvaldo Cruz, o saneador da cidade',
    ponte: 'Osvaldo Cruz, o saneador da cidade',
    academicos_do_engenho_de_dentro: 'Costumes e tradições do Rio Grande do Sul'
  },
  1965: {
    // Grupo Especial 1965
    salgueiro: 'História do Carnaval Carioca - Eneida',
    academicos_do_salgueiro: 'História do Carnaval Carioca - Eneida',
    imperio_serrano: 'Cinco bailes tradicionais na história do Rio',
    portela: 'Histórias e tradições do Rio quatrocentão, do morro Cara de Cão à Praça Onze',
    mangueira: 'Rio através dos séculos',
    estacao_primeira_de_mangueira: 'Rio através dos séculos',
    unidos_da_capela: 'Rio de Ontem e de Hoje',
    capela: 'Rio de Ontem e de Hoje',
    mocidade: 'Parabéns pra Você, Rio (4º Centenário)',
    mocidade_independente: 'Parabéns pra Você, Rio (4º Centenário)',
    mocidade_independente_de_padre_miguel: 'Parabéns pra Você, Rio (4º Centenário)',
    aprendizes_de_lucas: 'Progresso e tradições do Rio',
    imperio_da_tijuca: 'Apoteose ao Rio de Janeiro',
    uniao_de_jacarepagua: 'Carnaval, alegria do Rio',
    unidos_de_jacarepagua: 'Carnaval, alegria do Rio',
    jacarepagua: 'Carnaval, alegria do Rio',
    imperatriz: 'Homenagem ao Brasil no IV Centenário do Rio de Janeiro',
    imperatriz_leopoldinense: 'Homenagem ao Brasil no IV Centenário do Rio de Janeiro',

    // Série Ouro (Grupo 2) 1965
    santa_cruz: 'Rio, quatro séculos de glórias',
    academicos_de_santa_cruz: 'Rio, quatro séculos de glórias',
    vila_isabel: 'Epopéia do Teatro Municipal',
    unidos_de_vila_isabel: 'Epopéia do Teatro Municipal',
    sao_clemente: 'Relíquias e Memórias do Rio',
    lins_imperial: 'Rio através da história',
    lins: 'Rio através da história',
    tuiuti: 'Quatro séculos de glória',
    paraiso_do_tuiuti: 'Quatro séculos de glória',
    tupy_bras_de_pina: 'Outros carnavais',
    tupi_de_bras_de_pina: 'Outros carnavais',
    tupy: 'Outros carnavais',
    cabucu: 'Rio de 400 janeiros',
    unidos_do_cabucu: 'Rio de 400 janeiros',
    caprichosos_de_pilares: 'O IV centenário do Rio de Janeiro',
    caprichosos: 'O IV centenário do Rio de Janeiro',
    unidos_padre_miguel: 'Viagem através do Rio',
    padre_miguel: 'Viagem através do Rio',
    upm: 'Viagem através do Rio',
    imperio_do_maranga: 'Exaltação ao IV centenário do Rio de Janeiro',
    maranga: 'Exaltação ao IV centenário do Rio de Janeiro',
    vila_santa_tereza: 'Rio Antigo',
    unidos_da_vila_santa_tereza: 'Rio Antigo',

    // Série Prata (Grupo 3) 1965
    estacio_de_sa: 'História do Teatro Municipal',
    unidos_de_sao_carlos: 'História do Teatro Municipal',
    sao_carlos: 'História do Teatro Municipal',
    estacio: 'História do Teatro Municipal',
    beija_flor: 'Lei do Ventre Livre',
    beija_flor_de_nilopolis: 'Lei do Ventre Livre',
    em_cima_da_hora: 'Carnaval do Rio Através dos Séculos',
    uniao_da_ilha: 'De Estácio a Lacerda',
    uniao_da_ilha_do_governador: 'De Estácio a Lacerda',
    unidos_de_bangu: '4.° Centenário',
    bangu: '4.° Centenário',
    unidos_de_manguinhos: 'Homenagem ao Corpo de Bombeiros',
    manguinhos: 'Homenagem ao Corpo de Bombeiros',
    aprendizes_boca_do_mato: 'Construtores da Cidade do Rio de Janeiro',
    unidos_de_nilopolis: 'A Cidade que o Rei Encontrou',
    unidos_da_ponte: 'Transportes Coletivos do Rio de Ontem e de Hoje',
    ponte: 'Transportes Coletivos do Rio de Ontem e de Hoje',
    engenho_da_rainha: 'Rio em Três Fases',
    academicos_do_engenho_da_rainha: 'Rio em Três Fases',
    unidos_do_uraiti: 'Praça XI em Verde e Branco',
    uraiti: 'Praça XI em Verde e Branco',
    viradouro: 'Rio Quarto Centenário',
    unidos_do_viradouro: 'Rio Quarto Centenário'
  },
  1964: {
    // Grupo Especial 1964
    portela: 'O segundo casamento de D. Pedro I',
    salgueiro: 'Chico-Rei',
    academicos_do_salgueiro: 'Chico-Rei',
    mangueira: 'Histórias de um preto velho',
    estacao_primeira_de_mangueira: 'Histórias de um preto velho',
    imperio_serrano: 'Aquarela Brasileira',
    unidos_da_capela: 'Exaltação às Beldades de Nossa Pátria',
    capela: 'Exaltação às Beldades de Nossa Pátria',
    uniao_de_jacarepagua: 'Uma Festa no Tijuco',
    unidos_de_jacarepagua: 'Uma Festa no Tijuco',
    jacarepagua: 'Uma Festa no Tijuco',
    mocidade: 'O cacho de banana',
    mocidade_independente: 'O cacho de banana',
    mocidade_independente_de_padre_miguel: 'O cacho de banana',
    aprendizes_de_lucas: 'Viagem através do Brasil',
    unidos_padre_miguel: 'Feira na Bahia',
    padre_miguel: 'Feira na Bahia',
    upm: 'Feira na Bahia',
    cabucu: 'Brasil de norte a sul',
    unidos_do_cabucu: 'Brasil de norte a sul',

    // Série Ouro (Grupo 2) 1964
    imperio_da_tijuca: 'O esplendor do Rio Imperial',
    imperatriz: 'A Favorita do Imperador, Marquesa de Santos',
    imperatriz_leopoldinense: 'A Favorita do Imperador, Marquesa de Santos',
    vila_isabel: 'Exaltação à Bahia',
    unidos_de_vila_isabel: 'Exaltação à Bahia',
    tijuca: 'Homenagem ao Rio Grande do Sul',
    unidos_da_tijuca: 'Homenagem ao Rio Grande do Sul',
    santa_cruz: 'Costumes e Tradições da Bahia',
    academicos_de_santa_cruz: 'Costumes e Tradições da Bahia',
    lins_imperial: 'O sonho das esmeraldas',
    lins: 'O sonho das esmeraldas',
    caprichosos_de_pilares: 'O último baile da corte imperial',
    caprichosos: 'O último baile da corte imperial',
    imperio_do_maranga: 'Aclamação a D. Pedro I',
    maranga: 'Aclamação a D. Pedro I',
    beija_flor: 'Café, riqueza do Brasil',
    beija_flor_de_nilopolis: 'Café, riqueza do Brasil',
    unidos_de_bangu: 'Jóias da poesia',
    bangu: 'Jóias da poesia',

    // Série Prata (Grupo 3) 1964
    sao_clemente: 'Rio dos Vices Reis',
    vila_santa_tereza: 'Y Juca Pyrama',
    unidos_da_vila_santa_tereza: 'Y Juca Pyrama',
    tuiuti: 'Uma Formatura nas Agulhas Negras',
    paraiso_do_tuiuti: 'Uma Formatura nas Agulhas Negras',
    unidos_de_nilopolis: 'Quilombo dos Palmares',
    aprendizes_boca_do_mato: 'Rio Antigo e Suas Artes',
    independentes_do_zumbi: 'O Grito do Ipiranga',
    zumbi: 'O Grito do Ipiranga',
    uniao_da_piedade: 'Coroação de D. Pedro I',
    estacio_de_sa: 'História da Música Brasileira',
    unidos_de_sao_carlos: 'História da Música Brasileira',
    sao_carlos: 'História da Música Brasileira',
    estacio: 'História da Música Brasileira',
    unidos_da_vila_sao_luis: 'A Pesca e o Crustáceo',
    uniao_da_ilha: 'Riquezas do Brasil',
    uniao_da_ilha_do_governador: 'Riquezas do Brasil',
    unidos_do_jardim: 'O Anhanguera',
    jardim: 'O Anhanguera',
    em_cima_da_hora: 'Apoteose Econômica e Financeira do Império ou Visconde de Mauá'
  },
  1963: {
    // Grupo Especial 1963
    salgueiro: 'Chica da Silva',
    academicos_do_salgueiro: 'Chica da Silva',
    mangueira: 'Exaltação à Bahia',
    estacao_primeira_de_mangueira: 'Exaltação à Bahia',
    imperio_serrano: 'Rio de ontem e de hoje ou Exaltação a Mem de Sá',
    portela: 'Barão de Mauá e suas realizações ou Barão de Mauá e sua época',
    uniao_de_jacarepagua: 'Mestre Valentim e sua época',
    unidos_de_jacarepagua: 'Mestre Valentim e sua época',
    jacarepagua: 'Mestre Valentim e sua época',
    mocidade: 'As Minas Gerais',
    mocidade_independente: 'As Minas Gerais',
    mocidade_independente_de_padre_miguel: 'As Minas Gerais',
    cabucu: 'Os heróis de Vila Rica',
    unidos_do_cabucu: 'Os heróis de Vila Rica',
    aprendizes_de_lucas: 'Páginas da história',
    unidos_de_bangu: 'Brasil, pátria universal',
    bangu: 'Brasil, pátria universal',
    beija_flor: 'Ceci e Peri',
    beija_flor_de_nilopolis: 'Ceci e Peri',

    // Série Ouro (Grupo 2) 1963
    unidos_padre_miguel: 'Costumes e tradição do Rio Grande do Sul',
    padre_miguel: 'Costumes e tradição do Rio Grande do Sul',
    upm: 'Costumes e tradição do Rio Grande do Sul',
    imperatriz: 'As Três Capitais',
    imperatriz_leopoldinense: 'As Três Capitais',
    vila_isabel: 'Três acontecimentos históricos',
    unidos_de_vila_isabel: 'Três acontecimentos históricos',
    independentes_cordovil: 'Brasil turístico',
    independentes_do_leblon: 'Brasil turístico',
    imperio_da_tijuca: 'Reminiscências da música popular brasileira',
    uniao_do_centenario: 'Uma página da história do Brasil',
    centenario: 'Uma página da história do Brasil',
    tijuca: 'Do Oiapoque ao Chuí',
    unidos_da_tijuca: 'Do Oiapoque ao Chuí',
    caprichosos_de_pilares: 'Ilusão de um bandeirante (A lenda da pedra verde)',
    caprichosos: 'Ilusão de um bandeirante (A lenda da pedra verde)',
    tupy_bras_de_pina: 'Vinte anos a serviço do carnaval',
    tupi_de_bras_de_pina: 'Vinte anos a serviço do carnaval',
    tupy: 'Vinte anos a serviço do carnaval',
    imperio_do_maranga: 'Exaltação ao Barão do Rio Branco',
    maranga: 'Exaltação ao Barão do Rio Branco',
    unidos_de_nilopolis: 'O Último baile imperial da Ilha Fiscal',

    // Série Prata (Grupo 3) 1963
    santa_cruz: 'Rio Antigo',
    academicos_de_santa_cruz: 'Rio Antigo',
    aprendizes_boca_do_mato: 'Artes e Nobreza de Vila Rica',
    sao_clemente: 'Rio de Antanho',
    aprendizes_da_gavea: 'Da Fundação à Guanabara',
    aprendizes_gavea: 'Da Fundação à Guanabara',
    gavea: 'Da Fundação à Guanabara',
    unidos_do_morro_azul: 'Romance em Primavera',
    morro_azul: 'Romance em Primavera',
    academicos_do_engenho_de_dentro: 'Os Que Não Voltaram - Homenagem à Marinha',
    uniao_da_piedade: 'Transmigração da Família Real',
    uniao_vaz_lobo: 'Ouro Verde - O Café',
    uniao_de_vaz_lobo: 'Ouro Verde - O Café',
    vaz_lobo: 'Ouro Verde - O Café',
    estacio_de_sa: 'Bahia, Quatro Séculos em Desfile',
    unidos_de_sao_carlos: 'Bahia, Quatro Séculos em Desfile',
    sao_carlos: 'Bahia, Quatro Séculos em Desfile',
    estacio: 'Bahia, Quatro Séculos em Desfile',
    uniao_da_ilha: 'Garimpeiros do Araguaia',
    uniao_da_ilha_do_governador: 'Garimpeiros do Araguaia',
    unidos_da_ponte: 'Homenagem ao Barão de Mauá',
    ponte: 'Homenagem ao Barão de Mauá',
    unidos_da_vila_sao_luis: 'Tentação do Jogo',
    engenho_da_rainha: 'Galeria de Monarquistas e Republicanos',
    academicos_do_engenho_da_rainha: 'Galeria de Monarquistas e Republicanos',
    unidos_do_jardim: 'Cachoeira de Paulo Afonso',
    jardim: 'Cachoeira de Paulo Afonso',
    independentes_do_zumbi: 'Páginas Imortais da Nossa História',
    zumbi: 'Páginas Imortais da Nossa História',
    vila_santa_tereza: 'Caçadores de Esmeralda',
    unidos_da_vila_santa_tereza: 'Caçadores de Esmeralda',
    unidos_do_eden: 'Visconde de Cairú',
    tuiuti: 'Glória a Villa-Lobos',
    paraiso_do_tuiuti: 'Glória a Villa-Lobos',
    paz_musica_e_alegria: 'A Revolta de Bequiman',
    unidos_do_jacare: 'Transmigração da Família Real',
    imperio_de_campo_grande: 'Vício',
    inferno_verde: 'Sonho de Bandeirante',
    em_cima_da_hora: 'Insurreição Pernambucana',
    independentes_de_mesquita: 'Proclamação da República'
  },
  1962: {
    // Grupo Especial 1962
    portela: 'Rugendas ou Viagens pitorescas através do Brasil',
    imperio_serrano: 'Rio dos vice-reis',
    salgueiro: 'O Descobrimento do Brasil',
    academicos_do_salgueiro: 'O Descobrimento do Brasil',
    mangueira: 'Casa grande e senzala',
    estacao_primeira_de_mangueira: 'Casa grande e senzala',
    mocidade: 'Brasil no Campo Cultural',
    mocidade_independente: 'Brasil no Campo Cultural',
    mocidade_independente_de_padre_miguel: 'Brasil no Campo Cultural',
    aprendizes_de_lucas: 'Maravilhas do Brasil',
    cabucu: 'A glória e os amores de D. Pedro I',
    unidos_do_cabucu: 'A glória e os amores de D. Pedro I',
    uniao_de_jacarepagua: 'Tipos populares do Brasil-Colônia',
    unidos_de_jacarepagua: 'Tipos populares do Brasil-Colônia',
    jacarepagua: 'Tipos populares do Brasil-Colônia',
    unidos_da_capela: 'Da expulsão dos franceses à fundação da cidade de São Sebastião',
    capela: 'Da expulsão dos franceses à fundação da cidade de São Sebastião',
    tupy_bras_de_pina: 'Gonçalves Dias e suas memórias',
    tupi_de_bras_de_pina: 'Gonçalves Dias e suas memórias',
    tupy: 'Gonçalves Dias e suas memórias',

    // Série Ouro (Grupo 2) 1962
    unidos_de_bangu: 'A fragata de D. Afonso',
    bangu: 'A fragata de D. Afonso',
    beija_flor: 'Dia do Fico',
    beija_flor_de_nilopolis: 'Dia do Fico',
    imperio_da_tijuca: 'Rapsódia brasileira',
    caprichosos_de_pilares: 'Galeria dos bravos',
    caprichosos: 'Galeria dos bravos',
    imperatriz: 'Rio no século XVIII, Apoteose a Carlos Gomes de Andrade, o Conde de Bobadela',
    imperatriz_leopoldinense: 'Rio no século XVIII, Apoteose a Carlos Gomes de Andrade, o Conde de Bobadela',
    academicos_bento_ribeiro: 'Marília de Dirceu',
    academicos_de_bento_ribeiro: 'Marília de Dirceu',
    bento_ribeiro: 'Marília de Dirceu',
    tijuca: 'Rio pitoresco',
    unidos_da_tijuca: 'Rio pitoresco',
    vila_isabel: 'Dom João VI',
    unidos_de_vila_isabel: 'Dom João VI',
    uniao_do_centenario: 'A cultura a serviço do progresso do Brasil',
    centenario: 'A cultura a serviço do progresso do Brasil',
    unidos_padre_miguel: 'Cinco fatos históricos',
    padre_miguel: 'Cinco fatos históricos',
    upm: 'Cinco fatos históricos',
    imperio_do_maranga: 'Cenas do carnaval na Rua do Ouvidor',
    maranga: 'Cenas do carnaval na Rua do Ouvidor',
    filhos_do_deserto: 'Jóias da poesia brasileira - Castro Alves',
    flor_do_lins: 'Exaltação aos vultos republicanos',
    uniao_da_ilha: 'Homenagem a Catulo da Paixão Cearense',
    uniao_da_ilha_do_governador: 'Homenagem a Catulo da Paixão Cearense',
    unidos_da_vila_sao_luis: 'Reminiscências da história do Brasil',
    vila_sao_luis: 'Reminiscências da história do Brasil',

    // Série Prata (Grupo 3) 1962
    independentes_cordovil: 'As Coisas Belas da Primavera',
    independentes_de_cordovil: 'As Coisas Belas da Primavera',
    independentes_do_leblon: 'As Coisas Belas da Primavera',
    cordovil: 'As Coisas Belas da Primavera',
    leblon: 'As Coisas Belas da Primavera',
    unidos_de_nilopolis: 'Os Três Primeiros Governadores Gerais do Brasil',
    engenho_da_rainha: 'No Mundo dos Sonhos',
    academicos_do_engenho_da_rainha: 'No Mundo dos Sonhos',
    sao_clemente: 'Riquezas do Brasil',
    estacio_de_sa: 'História da Música Brasileira',
    unidos_de_sao_carlos: 'História da Música Brasileira',
    sao_carlos: 'História da Música Brasileira',
    estacio: 'História da Música Brasileira',
    unidos_da_ponte: 'Homenagem ao Pai da Aviação',
    ponte: 'Homenagem ao Pai da Aviação',
    unidos_do_morro_azul: 'Brasil e Suas Três Capitais',
    morro_azul: 'Brasil e Suas Três Capitais',
    academicos_do_engenho_de_dentro: 'O Guarani',
    independentes_do_zumbi: 'Villa Rica nos Conta Histórias',
    zumbi: 'Villa Rica nos Conta Histórias',
    vila_santa_tereza: 'Felipe dos Santos',
    unidos_da_vila_santa_tereza: 'Felipe dos Santos',
    imperio_de_campo_grande: 'Festa da Abolição',
    aprendizes_da_gavea: 'Brasil Império',
    aprendizes_gavea: 'Brasil Império',
    gavea: 'Brasil Império',
    aprendizes_boca_do_mato: 'Café',
    academicos_de_bonsucesso: 'Exaltação ao Estado da Guanabara',
    unidos_do_jacare: 'Carnaval Antigo',
    em_cima_da_hora: 'Independência do Brasil',
    unidos_do_eden: 'Homens que Fizeram o Brasil',
    independentes_de_mesquita: 'Glória às Letras, Música e Artes do Brasil Império',
    unidos_do_coqueiro: 'O Literato, o Músico e o Poeta',
    coqueiro: 'O Literato, o Músico e o Poeta',
    uniao_vaz_lobo: 'O Progresso da Indústria no Brasil',
    uniao_de_vaz_lobo: 'O Progresso da Indústria no Brasil',
    vaz_lobo: 'O Progresso da Indústria no Brasil',
    unidos_do_jardim: 'Exaltação a Machado de Assis',
    jardim: 'Exaltação a Machado de Assis',
    cartolinhas_de_caxias: 'Sonho de Um Patriarca',
    cartolinhas: 'Sonho de Um Patriarca',
    paraiso_da_floresta: 'Aos Autores do Hino Nacional',
    universitaria_de_rocha_miranda: 'Inconfidência Mineira'
  },
  1961: {
    // Grupo Especial 1961
    mangueira: 'Reminiscências do Rio Antigo',
    estacao_primeira_de_mangueira: 'Reminiscências do Rio Antigo',
    salgueiro: 'Vida e obra do Aleijadinho',
    academicos_do_salgueiro: 'Vida e obra do Aleijadinho',
    portela: 'Jóias das lendas brasileiras',
    imperio_serrano: 'Movimentos revolucionários e Independência do Brasil - Inconfidência Mineira',
    unidos_da_capela: 'Centenário de Rui Barbosa',
    capela: 'Centenário de Rui Barbosa',
    aprendizes_de_lucas: 'Nos tempos de Aleijadinho',
    mocidade: 'Carnaval carioca',
    mocidade_independente: 'Carnaval carioca',
    mocidade_independente_de_padre_miguel: 'Carnaval carioca',
    uniao_de_jacarepagua: 'D. João VI no Brasil',
    unidos_de_jacarepagua: 'D. João VI no Brasil',
    jacarepagua: 'D. João VI no Brasil',
    caprichosos_de_pilares: 'Coroação de D. Pedro II',
    caprichosos: 'Coroação de D. Pedro II',
    unidos_padre_miguel: 'Exaltação aos ex-combatentes',
    padre_miguel: 'Exaltação aos ex-combatentes',
    upm: 'Exaltação aos ex-combatentes',
    academicos_bento_ribeiro: 'Apoteose aos grandes vultos da Marinha',
    academicos_de_bento_ribeiro: 'Apoteose aos grandes vultos da Marinha',
    bento_ribeiro: 'Apoteose aos grandes vultos da Marinha',
    // Série Ouro (Grupo 2) 1961
    cabucu: 'Relíquias do Rio Antigo',
    unidos_do_cabucu: 'Relíquias do Rio Antigo',
    tupy_bras_de_pina: 'Seca no Nordeste',
    tupi_de_bras_de_pina: 'Seca no Nordeste',
    tupy: 'Seca no Nordeste',
    unidos_de_bangu: 'Os bandeirantes',
    bangu: 'Os bandeirantes',
    vila_isabel: 'A Imprensa Através dos Tempos',
    unidos_de_vila_isabel: 'A Imprensa Através dos Tempos',
    filhos_do_deserto: 'Homenagem a Santos Dumont',
    uniao_do_centenario: 'Anhangüera',
    centenario: 'Anhangüera',
    tijuca: 'Leilão de Escravos',
    unidos_da_tijuca: 'Leilão de Escravos',
    beija_flor: 'Homenagem à Brasília',
    beija_flor_de_nilopolis: 'Homenagem à Brasília',
    flor_do_lins: 'Um Dia na Primavera',
    imperio_da_tijuca: 'Brasil em três épocas',
    imperio_do_maranga: 'Vultos que Engrandeceram a História da Bahia',
    maranga: 'Vultos que Engrandeceram a História da Bahia',
    unidos_da_vila_sao_luis: 'Reminiscências do Carnaval',
    vila_sao_luis: 'Reminiscências do Carnaval',
    aprendizes_boca_do_mato: 'Três vultos da Independência do Brasil',
    boca_do_mato: 'Três vultos da Independência do Brasil',
    tuiuti: 'Exaltação a Pedro Américo, Castro Alves e Rui Barbosa',
    paraiso_do_tuiuti: 'Exaltação a Pedro Américo, Castro Alves e Rui Barbosa',
    uniao_vaz_lobo: 'Chico Rei',
    vaz_lobo: 'Chico Rei',
    unidos_de_nilopolis: 'Guanabara em Foco',
    nilopolis: 'Guanabara em Foco',
    cartolinhas_de_caxias: 'Iracema',
    cartolinhas: 'Iracema',
    // Série Prata (Grupo 3) 1961
    imperatriz: 'Riquezas e Maravilhas do Brasil',
    imperatriz_leopoldinense: 'Riquezas e Maravilhas do Brasil',
    uniao_da_ilha: 'Rio Sempre Rio',
    uniao_da_ilha_do_governador: 'Rio Sempre Rio',
    ilha: 'Rio Sempre Rio',
    independentes_cordovil: 'Musas Inspiradoras',
    independentes_de_cordovil: 'Musas Inspiradoras',
    independentes_do_leblon: 'Musas Inspiradoras',
    independentes_do_zumbi: 'José de Alencar e Suas Obras',
    zumbi: 'José de Alencar e Suas Obras',
    unidos_do_jacare: 'Trabalho na Roça',
    unidos_do_eden: 'Exaltação a Manuel da Cunha',
    vila_santa_tereza: 'Os Inconfidentes',
    unidos_da_vila_santa_tereza: 'Os Inconfidentes',
    estacio_de_sa: 'Música, Poesia e Arte',
    estacio: 'Música, Poesia e Arte',
    unidos_de_sao_carlos: 'Música, Poesia e Arte',
    academicos_de_bonsucesso: 'D. Pedro II, o Magnânimo',
    paraiso_da_floresta: 'Francisco Alves, o Rei da Voz',
    universitaria_de_rocha_miranda: 'Riquezas do Brasil Gigante',
    unidos_do_coqueiro: 'Um Pouco de Gonçalves Dias',
    unidos_da_ponte: 'Exaltação ao Estado da Guanabara',
    ponte: 'Exaltação ao Estado da Guanabara',
    unidos_do_jardim: 'Exaltação ao Marechal Deodoro',
    jardim: 'Exaltação ao Marechal Deodoro',
    engenho_da_rainha: 'Metamorfose Carioca',
    academicos_do_engenho_da_rainha: 'Metamorfose Carioca',
    academicos_do_engenho_de_dentro: 'Homenagem à Imprensa Carioca',
    imperio_de_campo_grande: 'Brasil, Terra de Brasões, Berço de Heróis',
    boa_uniao_de_coelho_da_rocha: 'Visconde de Cairu, Economista e Patrono do Comércio',
    aprendizes_da_gavea: 'Exaltação a Rondon',
    independentes_de_mesquita: 'Brasília, Sonho e Realidade',
    unidos_do_morro_azul: 'Conquista das Minas'
  },
  1960: {
    // Grupo Especial 1960
    portela: 'Rio, capital eterna do samba ou Rio, cidade eterna',
    mangueira: 'Carnaval de Todos os Tempos ou Glória ao Samba',
    estacao_primeira_de_mangueira: 'Carnaval de Todos os Tempos ou Glória ao Samba',
    salgueiro: 'Quilombo dos Palmares',
    academicos_do_salgueiro: 'Quilombo dos Palmares',
    unidos_da_capela: 'Produtos e Costumes de Nossa Terra',
    capela: 'Produtos e Costumes de Nossa Terra',
    imperio_serrano: 'Medalhas e brasões',
    aprendizes_de_lucas: 'José Bonifácio, Patriarca da Independência',
    mocidade: 'Frases Célebres da História',
    mocidade_independente: 'Frases Célebres da História',
    mocidade_independente_de_padre_miguel: 'Frases Célebres da História',
    uniao_de_jacarepagua: 'A um passo da glória',
    unidos_de_jacarepagua: 'A um passo da glória',
    jacarepagua: 'A um passo da glória',
    unidos_padre_miguel: 'Ato da aclamação',
    padre_miguel: 'Ato da aclamação',
    upm: 'Ato da aclamação',
    beija_flor: 'Regência prima',
    beija_flor_de_nilopolis: 'Regência prima',
    aprendizes_boca_do_mato: 'Rui Barbosa na conferência de Haia',
    boca_do_mato: 'Rui Barbosa na conferência de Haia',
    unidos_de_bangu: 'Jóias da primavera',
    bangu: 'Jóias da primavera',
    // Série Ouro (Grupo 2) 1960
    caprichosos_de_pilares: 'Invasão holandesa na Bahia',
    caprichosos: 'Invasão holandesa na Bahia',
    imperio_do_maranga: 'Rio antigo Colonial',
    maranga: 'Rio antigo Colonial',
    cabucu: 'De Cabral a JK',
    unidos_do_cabucu: 'De Cabral a JK',
    tupy_bras_de_pina: 'Exaltação à Arte e Pintura de Almeida Jr.',
    tupi_de_bras_de_pina: 'Exaltação à Arte e Pintura de Almeida Jr.',
    tupy: 'Exaltação à Arte e Pintura de Almeida Jr.',
    imperio_da_tijuca: 'Brasil universitário',
    filhos_do_deserto: 'Brasil Colonial',
    tijuca: 'Sonho de Bravos',
    unidos_da_tijuca: 'Sonho de Bravos',
    cartolinhas_de_caxias: 'As Três Heroínas',
    cartolinhas: 'As Três Heroínas',
    flor_do_lins: 'Glória a Memória de Carlos Gomes',
    tuiuti: 'Exaltação a Villa Lobos',
    paraiso_do_tuiuti: 'Exaltação a Villa Lobos',
    unidos_da_vila_sao_luis: 'Entradas e Bandeiras através dos Séculos',
    vila_sao_luis: 'Entradas e Bandeiras através dos Séculos',
    unidos_de_nilopolis: 'Exaltação a Brasília',
    nilopolis: 'Exaltação a Brasília',
    uniao_da_piedade: 'Academia de Letras',
    piedade: 'Academia de Letras',
    unidos_do_jacare: 'Adeus Cidade Maravilhosa',
    jacare: 'Adeus Cidade Maravilhosa',
    unidos_do_morro_azul: 'Três Gigantes do Patriotismo',
    morro_azul: 'Três Gigantes do Patriotismo',
    unidos_da_ponte: 'Exaltação ao Estado do Rio de Janeiro',
    ponte: 'Exaltação ao Estado do Rio de Janeiro',
    // Série Prata (Grupo 3) 1960
    vila_isabel: 'Poeta dos Escravos',
    unidos_de_vila_isabel: 'Poeta dos Escravos',
    uniao_vaz_lobo: 'Brasília - Mundo Novo',
    vaz_lobo: 'Brasília - Mundo Novo',
    uniao_da_ilha: 'Homenagem às Forças Armadas',
    uniao_da_ilha_do_governador: 'Homenagem às Forças Armadas',
    ilha: 'Homenagem às Forças Armadas',
    independentes_de_mesquita: 'Vultos Heróicos de Passado Exemplar',
    imperatriz: 'Homenagem à Academia Brasileira de Letras',
    imperatriz_leopoldinense: 'Homenagem à Academia Brasileira de Letras',
    aprendizes_da_gavea: 'Brasil na Guerra',
    vila_santa_tereza: 'Fundação da Cidade do Rio de Janeiro',
    unidos_da_vila_santa_tereza: 'Fundação da Cidade do Rio de Janeiro',
    paraiso_da_floresta: 'Petrópolis - Cidade das Flores',
    engenho_da_rainha: 'Símbolos da Pátria',
    academicos_do_engenho_da_rainha: 'Símbolos da Pátria',
    unidos_do_eden: 'Vultos Inesquecíveis',
    alunos_da_penha_circular: 'Brasília, Futuro do Brasil',
    imperio_de_campo_grande: 'O Guarani',
    alem_do_horizonte: 'Exército e Suas Efemérides da Segunda Guerra',
    capricho_do_centenario: 'Raposo Tavares'
  },
  1959: {
    // Grupo Especial 1959
    portela: 'Brasil, Panteon de Glórias',
    salgueiro: 'Viagem pitoresca através do Brasil - Debret',
    academicos_do_salgueiro: 'Viagem pitoresca através do Brasil - Debret',
    imperio_serrano: 'Brasil Holandês, homenagem a João Maurício de Nassau',
    mangueira: 'O Brasil através dos tempos',
    estacao_primeira_de_mangueira: 'O Brasil através dos tempos',
    mocidade: 'Os vultos que ficaram na história',
    mocidade_independente: 'Os vultos que ficaram na história',
    mocidade_independente_de_padre_miguel: 'Os vultos que ficaram na história',
    unidos_da_capela: 'Petróleo do Brasil',
    capela: 'Petróleo do Brasil',
    aprendizes_de_lucas: 'Homenagem ao Corpo de Bombeiros',
    unidos_de_bangu: 'O último baile da corte imperial',
    bangu: 'O último baile da corte imperial',
    beija_flor: 'Copa do Mundo',
    beija_flor_de_nilopolis: 'Copa do Mundo',
    caprichosos_de_pilares: 'Laços de fitas',
    caprichosos: 'Laços de fitas',
    cartolinhas_de_caxias: 'Sonhos de um Pescador',
    cartolinhas: 'Sonhos de um Pescador',
    uniao_de_jacarepagua: 'Primeira estrofe do hino nacional',
    unidos_de_jacarepagua: 'Primeira estrofe do hino nacional',
    jacarepagua: 'Primeira estrofe do hino nacional',
    uniao_do_centenario: 'Brasil nas Letras e Artes',
    centenario: 'Brasil nas Letras e Artes',
    tupy_bras_de_pina: 'Memórias de um Preto Velho',
    tupi_de_bras_de_pina: 'Memórias de um Preto Velho',
    tupy: 'Memórias de um Preto Velho',
    cabucu: 'Coroação de D. Pedro I',
    unidos_do_cabucu: 'Coroação de D. Pedro I',
    tuiuti: 'Batalha do Tuiuti',
    paraiso_do_tuiuti: 'Batalha do Tuiuti',
    tijuca: 'Heróis e Heroínas',
    unidos_da_tijuca: 'Heróis e Heroínas',
    unidos_do_salgueiro: 'Exaltação aos Heróis de Monte Castelo',
    // Série Ouro (Grupo 2) 1959
    unidos_padre_miguel: 'Lampião',
    padre_miguel: 'Lampião',
    upm: 'Lampião',
    aprendizes_boca_do_mato: 'Machado de Assis',
    boca_do_mato: 'Machado de Assis',
    imperio_da_tijuca: 'Homenagem aos bombeiros',
    unidos_da_piedade: 'Noite de núpcias',
    imperio_do_maranga: 'Três Páginas da História do Brasil',
    maranga: 'Três Páginas da História do Brasil',
    unidos_do_coqueiro: 'Exaltação a Barão de Mauá',
    coqueiro: 'Exaltação a Barão de Mauá',
    estacio_de_sa: 'Marechal Rondon',
    unidos_de_sao_carlos: 'Marechal Rondon',
    sao_carlos: 'Marechal Rondon',
    unidos_da_ponte: 'Revista brasileira',
    ponte: 'Revista brasileira',
    vila_isabel: 'Homenagem à Saldanha da Gama',
    unidos_de_vila_isabel: 'Homenagem à Saldanha da Gama',
    unidos_da_favela: 'Quatro vultos da Bahia'
  },
  1958: {
    // Grupo Especial 1958
    portela: 'Vultos e efemérides do Brasil',
    imperio_serrano: 'Exaltação à Bárbara Heliodora',
    mangueira: 'Poema inolvidável ou Canção do Exílio',
    estacao_primeira_de_mangueira: 'Poema inolvidável ou Canção do Exílio',
    salgueiro: 'Um século e meio de progresso a serviço do Brasil - Homenagem ao Corpo de Fuzileiros Navais',
    academicos_do_salgueiro: 'Um século e meio de progresso a serviço do Brasil - Homenagem ao Corpo de Fuzileiros Navais',
    unidos_da_capela: 'Brasil, de Cabral a Pedro',
    capela: 'Brasil, de Cabral a Pedro',
    uniao_de_jacarepagua: 'Vultos do Brasil - De Cabral a Brasília',
    unidos_de_jacarepagua: 'Vultos do Brasil - De Cabral a Brasília',
    jacarepagua: 'Vultos do Brasil - De Cabral a Brasília',
    uniao_do_centenario: 'Glória a Carlos Gomes',
    centenario: 'Glória a Carlos Gomes',
    tupy_bras_de_pina: 'Inconfidência Mineira',
    tupi_de_bras_de_pina: 'Inconfidência Mineira',
    tupy: 'Inconfidência Mineira',
    aprendizes_de_lucas: 'Voluntários da Pátria',
    beija_flor: 'Tomada de Monte Castelo ou Exaltação às Forças Armadas',
    beija_flor_de_nilopolis: 'Tomada de Monte Castelo ou Exaltação às Forças Armadas',
    tijuca: 'O Patriarca da Independência',
    unidos_da_tijuca: 'O Patriarca da Independência',
    unidos_de_bangu: 'Proclamação da República',
    bangu: 'Proclamação da República',
    cartolinhas_de_caxias: 'Os amores do imperador',
    cartolinhas: 'Os amores do imperador',
    cabucu: 'Aí vem a Marinha e seu patrono',
    unidos_do_cabucu: 'Aí vem a Marinha e seu patrono',
    caprichosos_de_pilares: 'Exaltação à música brasileira',
    caprichosos: 'Exaltação à música brasileira',
    unidos_bento_ribeiro: 'O Grito do Ipiranga',
    bento_ribeiro: 'O Grito do Ipiranga',
    flor_do_lins: 'A Grande Descoberta',
    filhos_do_deserto: 'Retirada da Laguna',
    // Série Ouro (Grupo 2) 1958
    mocidade: 'Apoteose do samba',
    mocidade_independente: 'Apoteose do samba',
    mocidade_independente_de_padre_miguel: 'Apoteose do samba',
    unidos_do_salgueiro: 'Ouro Negro',
    tuiuti: 'Homenagem às Forças Armadas',
    paraiso_do_tuiuti: 'Homenagem às Forças Armadas',
    estacio_de_sa: 'Homenagem a Alberto Santos Dumont',
    unidos_de_sao_carlos: 'Homenagem a Alberto Santos Dumont',
    sao_carlos: 'Homenagem a Alberto Santos Dumont',
    vila_isabel: 'Riquezas do Brasil',
    unidos_de_vila_isabel: 'Riquezas do Brasil',
    unidos_da_vila_sao_luis: 'Como é Grande o Meu Brasil',
    vila_sao_luis: 'Como é Grande o Meu Brasil',
    uniao_do_catete: 'Homenagem ao Gaúcho',
    catete: 'Homenagem ao Gaúcho',
    unidos_da_piedade: 'Brasília, Novo Horizonte',
    unidos_de_nilopolis: 'As Minas de Prata',
    nilopolis: 'As Minas de Prata',
    independentes_cordovil: 'Escravatura',
    independentes_do_leblon: 'Escravatura',
    imperio_da_tijuca: 'Amores de D. Pedro I',
    unidos_do_morro_azul: 'Homenagem a José Bonifácio',
    morro_azul: 'Homenagem a José Bonifácio',
    paz_e_amor: 'Sonho Infantil',
    engenho_da_rainha: 'Relicário histórico',
    academicos_do_engenho_da_rainha: 'Relicário histórico',
    aprendizes_da_gavea: 'Anita Garibaldi',
    gavea: 'Anita Garibaldi',
    imperio_de_campo_grande: 'Bandeirante no Século',
    aprendizes_boca_do_mato: 'Exaltação à Tamandaré',
    boca_do_mato: 'Exaltação à Tamandaré',
    imperio_do_maranga: 'Proclamação da República ou Três Páginas da História do Brasil',
    maranga: 'Proclamação da República ou Três Páginas da História do Brasil',
    alem_do_horizonte: 'O Tigre da Abolição',
    uniao_vaz_lobo: 'Recordar é viver',
    vaz_lobo: 'Recordar é viver',
    alunos_da_penha_circular: 'Trajes regionais',
    universitaria_de_rocha_miranda: 'A vida no morro',
    unidos_da_congonha: 'Proclamação da República',
    congonha: 'Proclamação da República',
    unidos_do_jacare: 'Fernão Dias Paes Leme',
    jacare: 'Fernão Dias Paes Leme'
  },
  1957: {
    // Grupo Especial 1957
    portela: 'Legados de D. João VI',
    imperio_serrano: 'D. João VI ou Brasil Império',
    mangueira: 'Brasil rumo ao progresso',
    estacao_primeira_de_mangueira: 'Brasil rumo ao progresso',
    salgueiro: 'Navio negreiro',
    academicos_do_salgueiro: 'Navio negreiro',
    aprendizes_de_lucas: 'Homenagem à Imprensa',
    uniao_de_jacarepagua: 'Exaltação a D. Pedro I',
    unidos_da_capela: 'Petrobrás',
    caprichosos_de_pilares: 'Exaltação ao General Osório',
    caprichosos: 'Exaltação ao General Osório',
    uniao_do_centenario: 'Constituições do Brasil',
    beija_flor: 'Riquezas áureas do Brasil',
    beija_flor_de_nilopolis: 'Riquezas áureas do Brasil',
    tijuca: 'Sonho de Esmeralda ou Fascinação do Ouro e Diamantes',
    unidos_da_tijuca: 'Sonho de Esmeralda ou Fascinação do Ouro e Diamantes',
    cabucu: 'Sinfonia do Trabalho',
    unidos_do_cabucu: 'Sinfonia do Trabalho',
    unidos_bento_ribeiro: 'Fundação da Cidade do Rio de Janeiro',
    unidos_de_bento_ribeiro: 'Fundação da Cidade do Rio de Janeiro',
    filhos_do_deserto: 'Exaltação à Medicina',
    flor_do_lins: 'Sonho de um Mártir',
    vila_isabel: 'O Último Baile da Ilha Fiscal',
    unidos_de_vila_isabel: 'O Último Baile da Ilha Fiscal',
    tuiuti: 'Meus Sonhos de Criança',
    paraiso_do_tuiuti: 'Meus Sonhos de Criança',
    paz_e_amor: 'Trabalho, Indústria e Lavoura',

    // Série Ouro 1957
    unidos_de_bangu: 'Homenagem à aviação brasileira - Santos Dumont',
    bangu: 'Homenagem à aviação brasileira - Santos Dumont',
    tupy_bras_de_pina: 'Ordem e Progresso',
    cartolinhas_de_caxias: 'Jóia de Nossa Poesia',
    imperio_do_maranga: 'Sucessão de Bandeiras',
    mocidade: 'O baile das rosas',
    mocidade_independente_de_padre_miguel: 'O baile das rosas',
    uniao_do_catete: 'Cultura Nacional',
    engenho_da_rainha: 'Devaneios de um pescador',
    academicos_do_engenho_da_rainha: 'Devaneios de um pescador',
    aprendizes_boca_do_mato: 'Carlos Gomes',
    aprendizes_da_boca_do_mato: 'Carlos Gomes',
    unidos_da_congonha: 'Riquezas do Brasil',
    congonha: 'Riquezas do Brasil',
    recreio_de_inhauma: 'Exaltação a Rui Barbosa e Oswaldo Cruz',
    unidos_de_nilopolis: 'Homenagem a Santos Dumont',
    universitaria_de_rocha_miranda: 'Samba em três tempos',
    unidos_do_jacare: 'Pedro I e Cabral',
    jacare: 'Pedro I e Cabral',
    unidos_do_salgueiro: 'Marquesa de Santos',
    uniao_vaz_lobo: 'Santos Dumont',
    unidos_da_vila_sao_luis: 'Exaltação ao Samba',
    aprendizes_da_gavea: 'Ana Néri',
    imperio_da_tijuca: 'Festa do samba',
    alem_do_horizonte: 'Ana Néri',
    imperio_de_campo_grande: 'Cultura Nacional',
    unidos_do_morro_azul: 'Defesa do Brasil na Paz e na Guerra',
    capricho_do_centenario: 'Homenagem a Marinha Nacional'
  },
  1956: {
    // Grupo Especial 1956
    imperio_serrano: 'Caçador de esmeraldas ou Sonho das esmeraldas',
    portela: 'Gigante pela própria natureza',
    mangueira: 'Exaltação a Getúlio Vargas - Emancipação Nacional Brasil',
    estacao_primeira_de_mangueira: 'Exaltação a Getúlio Vargas - Emancipação Nacional Brasil',
    salgueiro: 'Brasil, fonte das artes ou A riqueza das artes no Brasil',
    academicos_do_salgueiro: 'Brasil, fonte das artes ou A riqueza das artes no Brasil',
    aprendizes_de_lucas: 'Paisagens do Sul',
    tijuca: 'Inferno verde',
    unidos_da_tijuca: 'Inferno verde',
    cabucu: 'O primeiro centenário do Corpo de Bombeiros',
    unidos_do_cabucu: 'O primeiro centenário do Corpo de Bombeiros',
    paz_e_amor: 'O Sonho do Caçador de Esmeraldas',
    filhos_do_deserto: 'Exaltação a Catulo, Luar do Sertão',
    unidos_bento_ribeiro: 'Exaltação à Princesa Isabel',
    unidos_de_bento_ribeiro: 'Exaltação à Princesa Isabel',
    tuiuti: 'O circo, a grande parada',
    paraiso_do_tuiuti: 'O circo, a grande parada',
    unidos_da_capela: 'Frases que Simbolizaram uma Pátria',
    beija_flor: 'O gaúcho',
    beija_flor_de_nilopolis: 'O gaúcho',
    coracoes_unidos_jacarepagua: 'Descoberta do Brasil',
    caprichosos_de_pilares: 'Exaltação à justiça brasileira',
    caprichosos: 'Exaltação à justiça brasileira',
    vai_se_quiser: 'Quem Quiser Que Venha Ver',
    unidos_da_congonha: 'A corte de D. João VI',
    congonha: 'A corte de D. João VI',
    unidos_do_indaia: 'Homenagem ao Amazonas',
    unidos_do_salgueiro: 'Meu Brasil',

    // Série Ouro 1956
    flor_do_lins: 'Exaltação a Princesa Isabel, a Redentora da Escravidão',
    uniao_do_centenario: 'Palheta no Brasil',
    vila_isabel: 'Três Épocas',
    unidos_de_vila_isabel: 'Três Épocas',
    uniao_vaz_lobo: 'General Rondon, bandeirante do século XX',
    engenho_da_rainha: 'Glória a Carlos Gomes',
    academicos_do_engenho_da_rainha: 'Glória a Carlos Gomes',
    estacio_de_sa: 'Glória aos imortais do samba',
    unidos_de_sao_carlos: 'Glória aos imortais do samba',
    cartolinhas_de_caxias: 'Sonho e Realidade',
    imperio_da_tijuca: 'Constituição de uma raça',
    indios_do_acau: 'Descoberta do Brasil',
    unidos_do_jacare: 'Saudação aos Jornalistas Brasileiros',
    jacare: 'Saudação aos Jornalistas Brasileiros',
    aprendizes_boca_do_mato: 'Principais riquezas do Brasil',
    aprendizes_da_boca_do_mato: 'Principais riquezas do Brasil',
    recreio_de_inhauma: 'Glória a Santos Dumont',
    unidos_do_barao: 'Brasil e seu Progresso',
    capricho_do_centenario: 'Lei Áurea',
    imperio_de_jacarepagua: 'Indígenas do Brasil',
    independentes_cordovil: 'Urbanização das Favelas',
    independentes_do_leblon: 'Urbanização das Favelas',
    uniao_do_catete: 'Três Páginas da História',
    alem_do_horizonte: 'Os Três Imortais',
    recreio_de_rocha_miranda: 'Esperança do Brasil',
    tupy_bras_de_pina: 'Benfeitores da cidade em 1902'
  },
  1955: {
    // Grupo Especial
    imperio_serrano: 'Exaltação a Caxias',
    mangueira: 'As quatro estações do ano ou Cânticos à natureza',
    portela: 'Uma festa junina no mês de fevereiro',
    salgueiro: 'Epopéia do samba',
    academicos_do_salgueiro: 'Epopéia do samba',
    aprendizes_de_lucas: 'Homenagem ao Fruto Proibido',
    beija_flor: 'Páginas de ouro da poesia brasileira',
    beija_flor_de_nilopolis: 'Páginas de ouro da poesia brasileira',
    vai_se_quiser: 'Exaltação à D. João VI - Abertura dos portos',
    unidos_da_congonha: 'Exaltação à Bahia',
    filhos_do_deserto: 'Inferno Verde',
    caprichosos_de_pilares: 'Retirada da Laguna',
    caprichosos: 'Retirada da Laguna',
    tuiuti: 'Apoteose a Edgar Roquete Pinto',
    paraiso_do_tuiuti: 'Apoteose a Edgar Roquete Pinto',
    tijuca: 'Sinhá moça',
    unidos_da_tijuca: 'Sinhá moça',
    unidos_do_indaia: 'Uma Noite de Samba no Museu Nacional de Belas Artes',
    cabucu: 'A queda da Monarquia',
    unidos_do_cabucu: 'A queda da Monarquia',
    unidos_da_capela: 'Saudações aos primeiros heróis que lutaram pela Independência',
    unidos_do_salgueiro: 'Glória aos mártires da Independência',
    indios_do_acau: 'Os amores da Marquesa de Santos',
    imperio_da_tijuca: 'Símbolos de nossa pátria',
    uniao_do_catete: 'Riquezas vegetais do nosso país',
    floresta_do_andarai: '(não se apresentou)',
    // Série Ouro
    coracoes_unidos_jacarepagua: 'Primavera',
    coracoes_unidos_de_jacarepagua: 'Primavera',
    paz_e_amor: 'O Guarani',
    unidos_bento_ribeiro: 'Batalha de Guararapes',
    unidos_de_bento_ribeiro: 'Batalha de Guararapes',
    bento_ribeiro: 'Batalha de Guararapes',
    flor_do_lins: 'Cultura do Café',
    uniao_do_centenario: 'Brasil Desperta',
    vila_isabel: 'Obras da Natureza',
    unidos_de_vila_isabel: 'Obras da Natureza',
    cada_ano_sai_melhor: 'Viva a Marinha'
  },
  1954: {
    // Grupo Especial
    mangueira: 'Rio antigo e moderno',
    imperio_serrano: 'O Guarani de Carlos Gomes',
    salgueiro: 'Uma romaria na Bahia',
    academicos_do_salgueiro: 'Uma romaria na Bahia',
    portela: 'São Paulo quatrocentão (O despertar do gigante)',
    aprendizes_de_lucas: 'Exaltação a São Paulo',
    filhos_do_deserto: 'Brasil primaveril - Floricultura',
    unidos_do_salgueiro: 'Exaltação aos vultos militares do Brasil',
    indios_do_acau: 'Guarani de Carlos Gomes',
    cabucu: 'Relíquias do Rio Antigo',
    unidos_do_cabucu: 'Relíquias do Rio Antigo',
    uniao_do_catete: 'Motivos históricos do Brasil',
    paraiso_das_baianas: 'Do Terço Velho ao Sampaio da FEB',
    tijuca: '400 anos de lutas e glórias - Homenagem ao 4º Centenário de São Paulo',
    unidos_da_tijuca: '400 anos de lutas e glórias - Homenagem ao 4º Centenário de São Paulo',
    unidos_da_capela: 'Brasil antigo e Brasil moderno',
    vai_se_quiser: 'Glória a Santos Dumont',
    unidos_do_grajau: 'Glória ao Passado, Homenagem aos Cronistas',
    floresta_do_andarai: 'Primavera Outra Vez',
    unidos_do_indaia: 'Brasil colônia',
    imperio_da_tijuca: 'Como o samba nasceu',
    engenho_da_rainha: 'Gigante pela própria natureza',
    academicos_do_engenho_da_rainha: 'Gigante pela própria natureza',
    aventureiros_da_matriz: 'Homenagem às Forças Armadas',
    paz_e_amor: 'Honra a três vultos da História - Caxias, Tamandaré e Santos Dumont',
    unidos_da_tamarineira: 'Coroação de Pedro II',
    independentes_do_rio: 'Descoberta do Brasil',
    independentes_cordovil: 'Ordem e Progresso',
    independentes_do_leblon: 'Ordem e Progresso',
    uniao_vaz_lobo: 'Descoberta do rio Amazonas',
    uniao_de_vaz_lobo: 'Descoberta do rio Amazonas',
    // Série Ouro
    beija_flor: 'O caçador de esmeraldas',
    beija_flor_de_nilopolis: 'O caçador de esmeraldas',
    caprichosos_de_pilares: 'Maria Quitéria',
    caprichosos: 'Maria Quitéria',
    imperio_de_jacarepagua: 'Honra ao mérito',
    uniao_do_centenario: 'Siderurgia Nacional',
    unidos_bento_ribeiro: 'Homenagem a Tamandaré',
    unidos_de_bento_ribeiro: 'Homenagem a Tamandaré',
    bento_ribeiro: 'Homenagem a Tamandaré',
    independentes_da_serra: 'Homenagem aos esportes brasileiros',
    recreio_de_rocha_miranda: 'Algodão - Homenagem ao 4º Centenário de São Paulo'
  },
  1953: {
    // Grupo Especial
    portela: 'Seis Datas Magnas',
    imperio_serrano: 'O último baile da corte imperial',
    mangueira: 'Unidade do Brasil',
    aprendizes_de_lucas: 'Exaltação a Recife',
    tijuca: 'Também temos nossos heróis : Caxias, Barroso e Santos Dumont',
    unidos_da_tijuca: 'Também temos nossos heróis : Caxias, Barroso e Santos Dumont',
    unidos_do_salgueiro: 'Apoteose aos Heróis da Batalha de Guararapes',
    filhos_do_deserto: 'Incentivo à cultura do trigo',
    unidos_da_capela: 'As quatro estações do ano',
    tres_mosqueteiros: 'Aquarela do Brasil',
    paz_e_amor: 'Rio de Janeiro, Jóia Universal',
    floresta_do_andarai: 'Descobrimento do Brasil e Primeira Missa',
    unidos_da_tamarineira: 'Os três maiores artistas do Brasil Colonial',
    depois_eu_digo: 'Os Três Vultos Imortais da Poesia Brasileira',
    unidos_do_indaia: 'Comemoração ao Dia do Trabalho',
    indios_do_acau: 'Os Grandes Vultos de Nossa História',
    cabucu: 'Bandeiras, armas e fardas do Brasil Antigo',
    unidos_do_cabucu: 'Bandeiras, armas e fardas do Brasil Antigo',
    vai_se_quiser: 'Páginas gloriosas',
    aventureiros_da_matriz: 'Fundação da Cidade do Rio de Janeiro',
    azul_e_branco_salgueiro: 'Exaltação ao Exército Brasileiro',
    imperio_da_tijuca: 'Primeira cultura do café no Brasil',
    flor_do_lins: 'Os jangadeiros',
    independentes_cordovil: 'Ordem e Progresso',
    independentes_do_leblon: 'Ordem e Progresso',
    // Série Ouro
    engenho_da_rainha: 'Glória à música brasileira',
    academicos_do_engenho_da_rainha: 'Glória à música brasileira',
    independentes_do_rio: 'A história do café no Brasil',
    paraiso_das_baianas: 'Glória à música popular brasileira',
    unidos_da_piedade: 'Abençoada terra',
    independentes_da_serra: 'Regresso da FEB',
    unidos_da_congonha: 'Cadetes da Escola Naval',
    caprichosos_de_pilares: 'Benjamin Constant',
    caprichosos: 'Benjamin Constant',
    coracoes_da_liberdade: 'Chico Viola'
  },
  1952: {
    // Grupo Especial
    aprendizes_de_lucas: 'Cultura do café',
    azul_e_branco_salgueiro: 'Evoluções da ciência',
    combinado_do_amor: 'Marinha do Brasil',
    depois_eu_digo: 'Recordar é viver',
    mangueira: 'Sonhos de um poeta - visões de Gonçalves Dias',
    filhos_do_deserto: 'O dia do algodão ou Cotonicultura brasileira',
    imperio_da_tijuca: 'Maravilhas brasileiras',
    imperio_serrano: 'Ana Néri ou Homenagem à medicina brasileira',
    independentes_cordovil: 'Exaltação à raça - Homenagem a Confederação Brasileira de Desportos',
    independentes_do_leblon: 'Exaltação à raça - Homenagem a Confederação Brasileira de Desportos',
    paz_e_amor: 'Alicerce de uma nação',
    portela: 'Brasil de ontem',
    tres_mosqueteiros: 'Candomblé da Bahia',
    uniao_vaz_lobo: 'Ouvindo estrelas',
    unidos_da_capela: 'Ordem e Progresso',
    unidos_da_tamarineira: 'O dia do fico',
    tijuca: 'Feira de Nazaré',
    unidos_da_tijuca: 'Feira de Nazaré',
    unidos_do_catete: 'Justiça e Caridade',
    unidos_do_grajau: 'O reorganizador',
    unidos_do_salgueiro: 'Mártires da Independência',
    vai_se_quiser: 'Aurora da Minha Vida',
    coracoes_unidos_jacarepagua: 'Progresso do Brasil',
    floresta_do_andarai: 'Lendas brasileiras',
    indios_do_acau: 'Bandeirantes',
    // Série Ouro
    unidos_do_indaia: 'Regresso da primavera',
    cada_ano_sai_melhor: 'O samba nasceu no morro',
    cabucu: 'Encouraçado São Paulo',
    unidos_do_cabucu: 'Encouraçado São Paulo',
    unidos_da_piedade: 'Impressa e seus Progressos',
    flor_do_lins: 'Grito do Ipiranga',
    imperio_do_maranga: 'Isto acima de tudo',
    unidos_do_maranga: 'Isto acima de tudo',
    caprichosos_de_pilares: 'Homenagem a Benjamin Constant',
    caprichosos: 'Homenagem a Benjamin Constant',
    independentes_do_rio: 'Santos Dumont',
    coracoes_unidos_da_favela: 'Escola de Samba',
    imperio_de_campo_grande: 'Riquezas do Brasil',
    unidos_da_congonha: 'Paraíso das Flores',
    fiquei_firme: 'Recordações de um passado',
    independentes_de_turiacu: 'Exaltação a Música Popular Brasileira',
    vila_isabel: 'Homenagem a Saldanha da Gama',
    unidos_de_vila_isabel: 'Homenagem a Saldanha da Gama',
    unidos_da_mocidade: 'Uma homenagem à imprensa',
    imperio_do_grotao: 'A bandeira',
    recreio_de_sao_carlos: 'Bailado da Colombina',
    paraiso_da_floresta: 'Melodias brasileiras',
    unidos_do_outeiro: 'Musa sertaneja',
    unidos_dos_arcos: 'Glórias imortais'
  },
  1951: {
    // FBES
    imperio_serrano: 'Sessenta e um anos de república',
    aprendizes_de_lucas: 'Festa da Uva - Homenagem ao Rio Grande do Sul',
    filhos_do_deserto: 'Reino do Mar',
    azul_e_branco_salgueiro: 'De pé pelo Brasil',
    irmaos_unidos_do_catete: 'O Grito do Ipiranga',
    imperio_da_tijuca: 'D. João VI',
    indios_do_acau: 'Batalha do Tuiuti',
    paz_e_amor: 'Um só povo, uma só bandeira',
    unidos_do_grajau: 'Os bandeirantes',
    vai_se_quiser: 'Sem enredo registrado',
    uniao_vaz_lobo: 'Homenagem aos soldados do fogo',
    depois_eu_digo: 'Vitória do trabalhadores do Brasil',
    floresta_do_andarai: 'Grito do Ipiranga',
    coracoes_unidos_da_favela: 'Primavera na favela',
    unidos_de_santo_amaro: 'Três imortais - Machado de Assis, Catulo da Paixão Cearense e Olavo Bilac',
    independentes_cordovil: 'Retirada da Laguna',
    engenho_da_rainha: 'O sonho de um pescador',
    unidos_do_pecado: 'José do Patrocínio',
    independentes_do_rio: 'Brasil cabloco',
    unidos_do_outeiro: 'Homens de novembro - Proclamação da República',
    estrela_de_ouro: 'Benfeitores da cidade em 1902',
    unidos_de_cordovil: 'Homenagem a Municipalidade',
    unidos_do_itambi: 'A Independência do Brasil',
    capricho_do_centenario: 'Reinado das margaridas',
    unidos_dos_arcos: 'Homenagem à música e à literatura - Rui Barbosa e Carlos Gomes',
    paraiso_do_grotao: 'Jardim dos Namorados',
    mocidade_de_um_paraiso: '24 de maio - A Batalha do Tuiuti',
    vitoria_de_bento_ribeiro: 'Soldado do fogo',
    unidos_dos_telegrafos: 'Homenagem à marinha brasileira',
    trovadores_do_maracana: 'A Festa da Uva',
    uniao_dos_casados: 'Bahia, berço da Águia de Haia - Rui Barbosa',
    flor_do_lins: 'Sem enredo registrado',
    unidos_de_campo_grande: 'A corte do samba',
    // FBES - Desclassificadas por infringir regulamento
    imperio_do_grotao: 'Santos Dumont',
    recreio_da_mocidade: 'Cabral descobre o Brasil',
    recreio_de_sao_carlos: 'O futebol carioca ou Homenagem ao Vasco da Gama',
    uniao_do_cruzeiro: 'O pobre pescador',
    unidos_da_piedade: 'O Brasil vanguardeiro na proteção à infância',
    unidos_de_santo_antonio: 'Evolução do samba',
    unidos_do_arapa: 'Invasão do samba no universo',
    unidos_do_barao: 'Desceu do morro para fundar a ABL - Machado de Assis',
    imperio_do_maranga: 'Relíquias do Império Brasileiro',
    unidos_do_maranga: 'Relíquias do Império Brasileiro',
    // UGESB
    portela: 'A volta do filho pródigo',
    tres_mosqueteiros: 'Feira na Bahia',
    mangueira: 'Unidade nacional',
    unidos_da_capela: 'Sem enredo registrado',
    aventureiros_da_matriz: 'Sem enredo registrado',
    unidos_da_tamarineira: 'Sem enredo registrado',
    tijuca: 'Três de Outubro',
    unidos_da_tijuca: 'Três de Outubro',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sem enredo registrado',
    recreio_de_inhauma: 'Sem enredo registrado',
    cartolinhas_de_caxias: 'Sem enredo registrado',
    cabucu: 'Sem enredo registrado',
    unidos_do_cabucu: 'Sem enredo registrado',
    unidos_do_morro_azul: 'Sem enredo registrado',
    independentes_de_turiacu: 'Sem enredo registrado',
    unidos_do_coqueiro: 'Sem enredo registrado',
    em_cima_da_hora_catumbi: 'Sem enredo registrado',
    caprichosos_de_pilares: 'Alavanca do progresso',
    embaixadores_sao_joao_meriti: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Retirada da Laguna',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    unidos_do_jacare: 'Sem enredo registrado',
    unidos_do_indaia: 'Homenagem à Força Expedicionária Brasileira',
    guarani_de_realengo: 'Sem enredo registrado'
  },
  1950: {
    // FBES
    imperio_serrano: 'Batalha Naval do Riachuelo',
    aprendizes_de_lucas: 'Uma festa na Igreja do Bonfim (Exaltação à Bahia)',
    irmaos_unidos_do_catete: 'Glória do Brasil',
    floresta_do_andarai: 'Homenagem a Oswaldo Cruz',
    imperio_da_tijuca: 'Primeiro governador do Brasil',
    indios_do_acau: 'Centenário de Rui Barbosa',
    azul_e_branco_salgueiro: 'Sob o império da lei - Homenagem a Rui Barbosa',
    independentes_cordovil: 'Iracema',
    independentes_leblon: 'Iracema',
    unidos_do_engenho_velho: 'Glórias do Brasil',
    mocidade_de_um_paraiso: 'Um domingo em festa na Feira de Santana',
    capricho_do_centenario: 'Concentração das borboletas no verão',
    estrela_de_ouro: 'Jardim em flores',
    independentes_do_rio: 'Homenagem aos Embaixadores do Samba',
    paraiso_da_mocidade: 'Alegoria carioca',
    uniao_vaz_lobo: 'Isto é Brasil',
    unidos_de_santo_amaro: 'Páginas da Glória',
    unidos_do_grajau: 'O civilizador das selvas',
    uniao_dos_casados: 'Brasil gigante',
    unidos_do_salgueiro: 'Maravilhas do Brasil',
    unidos_do_outeiro: 'Rondon, o civilizador das selvas brasileiras',
    engenho_da_rainha: 'Glória a Carlos Gomes',
    academicos_do_engenho_da_rainha: 'Glória a Carlos Gomes',
    vitoria_de_bento_ribeiro: 'Fundação da cidade de São Salvador',
    unidos_do_pecado: 'Culturas do Brasil',
    imperio_da_colina: 'Santos Dumont',
    orgulho_de_cordovil: 'O Rio de hoje',
    coracoes_unidos_da_favela: 'Academia do Samba',
    flor_do_lins: 'Azas do Brasil',
    unidos_do_itambi: 'Nossas homenagens',
    unidos_de_cosmos: 'Tardes de verão',
    imperio_do_samba: 'Proclamação da República',
    sem_voce_vivo_bem: 'Epopéia da Democracia',
    unidos_da_lagoa: 'Justa homenagem',
    unidos_da_barao_de_petropolis: 'Batalha Naval do Riachuelo',
    uniao_dos_topazios: 'Ruy Barbosa',
    unidos_dos_telegrafos: 'Sonho na Guanabara',
    coracoes_da_liberdade: 'Centenário de Ruy Barbosa',
    de_nos_ninguem_esquece: 'Baía na história do Brasil',
    // UCES
    mangueira: 'Plano Salte - Saúde, lavoura, transporte e educação',
    estacao_primeira_de_mangueira: 'Plano Salte - Saúde, lavoura, transporte e educação',
    portela: 'Riquezas do Brasil',
    tijuca: 'Homenagem a Santos Dumont',
    unidos_da_tijuca: 'Homenagem a Santos Dumont',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado',
    filhos_do_deserto: 'Pescaria',
    unidos_do_coqueiro: 'Sem enredo registrado',
    uniao_do_realengo: 'Sem enredo registrado',
    unidos_de_riachuelo: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    voz_do_orion: 'Sem enredo registrado',
    // UGESB
    prazer_da_serrinha: 'Sem enredo registrado',
    unidos_da_capela: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    tres_mosqueteiros: 'Sem enredo registrado',
    unidos_da_congonha: 'Sem enredo registrado',
    unidos_da_tamarineira: 'Sem enredo registrado',
    unidos_do_indaia: 'Sem enredo registrado',
    vila_isabel: 'Baía de Guanabara',
    unidos_de_vila_isabel: 'Baía de Guanabara',
    unidos_de_turiacu: 'Sem enredo registrado',
    recreio_de_inhauma: 'Sem enredo registrado',
    prazer_da_mocidade: 'Sem enredo registrado',
    cabucu: 'Sem enredo registrado',
    unidos_do_cabucu: 'Sem enredo registrado',
    caprichosos: 'Grito do Ipiranga',
    caprichosos_de_pilares: 'Grito do Ipiranga',
    em_cima_da_hora_catumbi: 'Sem enredo registrado',
    paraiso_da_floresta: 'Sem enredo registrado',
    unidos_de_terra_nova: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado'
  },
  1949: {
    // FBES
    imperio_serrano: 'Exaltação à Tiradentes',
    azul_e_branco_salgueiro: 'Ouro Negro',
    unidos_do_salgueiro: 'Maravilhas do Brasil ou Despedida da primavera',
    floresta_do_andarai: 'Tudo é Brasil',
    unidos_do_outeiro: 'Brasil de outrora',
    recreio_de_sao_carlos: 'Uma lavagem na igreja do Senhor do Bonfim',
    aprendizes_de_lucas: 'Salve o pandeiro',
    independentes_cordovil: 'Pedro Américo, a glória da pintura brasileira',
    independentes_leblon: 'Pedro Américo, a glória da pintura brasileira',
    filhos_do_deserto: 'Homenagem à Marinha',
    irmaos_unidos_do_catete: 'Música e poesia',
    unidos_de_santo_amaro: 'Primavera do samba',
    indios_do_acau: 'Romance de Ubirajara, a história de um índio',
    vitoria_de_bento_ribeiro: 'Progresso de Volta Redonda',
    flor_do_lins: 'O samba no Rio de Janeiro',
    manda_quem_pode: 'Festa da uva no Rio Grande',
    paraiso_das_morenas: 'Conferência de Haia',
    uniao_de_bras_de_pina: 'Pesca Nordeste',
    unidos_de_campo_grande: 'O sertão carioca em foco',
    imperio_da_colina: 'Marcílio Dias',
    azul_e_branco_de_bonsucesso: 'Asas do Brasil',
    uniao_primeira: 'Homenagem aos heróis da aviação brasileira',
    boemios_do_andarai: 'Uma história do Amazonas',
    coracoes_unidos_da_favela: 'Professores do samba',
    orgulho_de_cordovil: 'Morreu mas venceu',
    uniao_dos_casados: 'Sem enredo registrado',
    cabucu: 'Proclamador da República',
    unidos_do_cabucu: 'Proclamador da República',
    imperio_do_andarai: 'Tudo é possível',
    unidos_da_lagoa: 'Favela dos meus amores',
    // UGESB
    mangueira: 'Apologia aos mestres',
    estacao_primeira_de_mangueira: 'Apologia aos mestres',
    portela: 'O despertar de um gigante',
    depois_eu_digo: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sem enredo registrado',
    unidos_da_capela: 'Sem enredo registrado',
    tijuca: 'Proclamação da República',
    unidos_da_tijuca: 'Proclamação da República',
    imperio_da_tijuca: 'Sem enredo registrado',
    vila_isabel: 'Iracema',
    unidos_de_vila_isabel: 'Iracema',
    baianinhas_brasileiras: 'Sem enredo registrado',
    unidos_de_turiacu: 'Sem enredo registrado',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    em_cima_da_hora_catumbi: 'Sem enredo registrado',
    unidos_de_tomas_coelho: 'Sem enredo registrado',
    recreio_de_inhauma: 'Sem enredo registrado',
    unidos_do_morro_azul: 'Sem enredo registrado',
    uniao_do_realengo: 'Sem enredo registrado',
    unidos_do_iraja: 'Sem enredo registrado',
    imperio_de_campo_grande: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    unidos_de_terra_nova: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    coracao_das_morenas: 'Sem enredo registrado'
  },
  1948: {
    imperio_serrano: 'Homenagem a Antônio Castro Alves',
    tijuca: 'Assinatura da Lei Áurea',
    unidos_da_tijuca: 'Assinatura da Lei Áurea',
    portela: 'Exaltação à Redentora',
    mangueira: 'Vale de São Francisco',
    estacao_primeira_de_mangueira: 'Vale de São Francisco',
    azul_e_branco_salgueiro: 'Fogo Simbólico',
    paz_e_amor: 'A lei do ventre livre',
    imperio_da_tijuca: 'Brasil império e Brasil república',
    prazer_da_serrinha: 'Glória aos volantes brasileiros',
    unidos_de_turiacu: 'Sem enredo registrado',
    depois_eu_digo: 'Um passo para a glória',
    independentes_cordovil: 'Conferência do Quitandinha',
    independentes_leblon: 'Conferência do Quitandinha',
    recreio_de_inhauma: 'Sem enredo registrado',
    aprendizes_de_lucas: 'Carlos Gomes, o imortal',
    paraiso_das_morenas: 'Sem enredo registrado',
    unidos_da_capela: 'Treze de Maio',
    irmaos_unidos_do_catete: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado',
    unidos_de_santo_amaro: 'O negro e o samba',
    estrela_de_ouro: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Exaltação à Princesa Isabel',
    unidos_do_salgueiro: 'Sem enredo registrado',
    cabucu: 'Brasil, celeiro do mundo',
    unidos_do_cabucu: 'Brasil, celeiro do mundo',
    coracoes_unidos_da_favela: 'Sem enredo registrado',
    sem_voce_vivo_bem: 'Sem enredo registrado',
    unidos_de_bras_de_pina: 'Sem enredo registrado',
    unidos_de_cavalcante: 'Sem enredo registrado',
    unidos_de_tomas_coelho: 'Sem enredo registrado',
    mocidade_de_cachambi: 'Sem enredo registrado',
    unidos_do_morro_azul: 'Produção do Brasil',
    unidos_do_outeiro: 'Sem enredo registrado',
    imperio_da_colina: 'Sem enredo registrado',
    paraiso_do_grotao: 'Sem enredo registrado',
    mocidade_de_um_paraiso: 'Querido Brasil',
    inimigos_da_tristeza: 'Sem enredo registrado',
    uniao_vaz_lobo: 'Sem enredo registrado',
    unidos_do_castelo: 'Sem enredo registrado',
    unidos_da_lagoa: 'Sem enredo registrado'
  },
  1947: {
    portela: 'Honra ao Mérito (Glória à Justiça Real)',
    mangueira: 'Brasil, Reino Unido de Portugal, Brasil e Algarves',
    depois_eu_digo: 'Vultos Históricos da Pátria',
    paz_e_amor: 'Glórias da Pátria',
    azul_e_branco_salgueiro: 'Reminiscências do Passado',
    lira_do_amor: 'Epopéia da Música e do Amor',
    prazer_da_serrinha: 'Inconfidência Mineira',
    unidos_da_capela: 'Exaltação à Pátria',
    tijuca: 'Homenagem aos Santos',
    paraiso_das_morenas: 'Lendas e Folclore',
    filhos_do_deserto: 'Deserto em Flor',
    cada_ano_sai_melhor: 'Festa Tradicional Carioca',
    vila_isabel: 'Homenagem a Noel Rosa',
    cabucu: 'Bandeirantes Paulistas',
    unidos_do_salgueiro: 'Vida no Morro do Salgueiro',
    recreio_de_inhauma: 'Lembranças do Subúrbio',
    unidos_do_catete: 'Catete Velho',
    recreio_de_sao_carlos: 'Canto ao Berço do Samba',
    paraiso_do_grotao: 'Primavera Carioca',
    escalao_de_tupa: 'Tributo ao Deus do Trovão',
    flor_do_lins: 'Flores de Madureira',
    unidos_de_terra_nova: 'Saudação ao Progresso',
    cenaculo_do_samba: 'Cálice da Poesia Sambista',
    unidos_do_morro_azul: 'Luar no Morro Azul',
    fiquei_firme: 'Firmeza no Compasso',
    aprendizes_de_copacabana: 'Princesinha do Mar',
    academicos_da_gavea: 'Pedra da Gávea e Seus Mistérios'
  },
  1946: {
    portela: 'Alvorada do novo mundo',
    mangueira: 'Carnaval da vitória',
    depois_eu_digo: 'Tomada de Monte Castelo',
    imperio_da_tijuca: 'Aos heróis do Monte Castelo',
    azul_e_branco_salgueiro: 'Cruzada da Vitória',
    paz_e_amor: 'Mensageiros do samba na Assembléia das Reparações',
    lira_do_amor: 'A Lira no Salão de 1946',
    tijuca: 'Anjos da paz',
    unidos_da_capela: 'Jardim de Alá',
    filhos_do_deserto: 'O samba na cidade',
    prazer_da_serrinha: 'Conferência de São Francisco',
    unidos_do_salgueiro: 'Recordando a história',
    coracoes_unidos_jacarepagua: 'As armas da vitória',
    nao_e_o_que_dizem: 'A chegada do herói brasileiro',
    vai_se_quiser: 'Pela vitória das Armas do Brasil',
    cada_ano_sai_melhor: 'Uma festa na Bahia',
    uniao_primeira: 'Homenagem às escolas de samba',
    fiquei_firme: 'Louros da vitória',
    mocidade_louca_sao_cristovao: 'Alvorada de Paz'
  },
  1945: {
    portela: 'Motivos patrióticos',
    mangueira: 'A nossa história'
  },
  1944: {
    portela: 'Brasil glorioso',
    mangueira: 'Glória ao samba'
  },
  1943: {
    portela: 'Carnaval de guerra',
    mangueira: 'Samba no Palácio Itamarati',
    azul_e_branco_salgueiro: 'Alô, Alô, América',
    deixa_malhar: 'Sem enredo registrado',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    imperio_da_tijuca: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    tijuca: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado'
  },
  1942: {
    portela: 'A Vida do Samba',
    depois_eu_digo: 'Uma noite feliz',
    mangueira: 'A vitória do samba nas Américas',
    paz_e_amor: 'Brasil, Joia Fraternal da América',
    deixa_malhar: 'Homenagem aos Jangadeiros',
    unidos_do_salgueiro: 'A Rainha e a Baiana',
    papagaio_linguarudo: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'O Homem que Sonhou com o Baile',
    azul_e_branco_salgueiro: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    mocidade_de_um_paraiso: 'Sem enredo registrado',
    tijuca: 'Sem enredo registrado',
    prazer_da_serrinha: 'Cais dourado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    unidos_de_riachuelo: 'Sem enredo registrado',
    paraiso_de_anchieta: 'Sem enredo registrado',
    uniao_de_colegio: 'Sem enredo registrado',
    paraiso_do_grotao: 'Sem enredo registrado',
    flor_da_infancia_bras_de_pina: 'Sem enredo registrado',
    vai_se_quiser: 'Riquezas do Brasil'
  },
  1941: {
    portela: 'Dez anos de glórias',
    mangueira: 'Pedro Ernesto',
    depois_eu_digo: 'Sem enredo registrado',
    deixa_malhar: 'Uma Festa na Bahia',
    tijuca: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    paz_e_amor: 'Jornada triunfal',
    lira_do_amor: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    prazer_da_serrinha: 'A morte da baiana',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado',
    filhos_do_deserto: 'Sem enredo registrado'
  },
  1940: {
    mangueira: 'Prantos, pretos e poetas',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    portela: 'Homenagem à Justiça',
    deixa_malhar: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    tijuca: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    unidos_da_mangueira: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Terra Amada',
    vai_se_quiser: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    filhos_do_deserto: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sonho de fadas',
    uniao_de_colegio: 'Sem enredo registrado',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado'
  },
  1939: {
    portela: 'Teste ao samba',
    mangueira: 'No Jardim',
    unidos_do_tuiuti: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    unidos_da_mangueira: 'Sem enredo registrado',
    tijuca: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    deixa_malhar: 'Sem enredo registrado',
    uniao_parada_de_lucas: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    unidos_da_capela: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sem enredo registrado',
    uniao_da_mocidade: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    filhos_do_deserto: 'Sem enredo registrado',
    unidos_de_rocha_miranda: 'Sem enredo registrado',
    recreio_de_ramos: 'Sem enredo registrado',
    rainha_das_pretas: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    papagaio_linguarudo: 'Sem enredo registrado',
    uniao_de_madureira: 'Sem enredo registrado',
    vai_se_quiser: 'Sem enredo registrado',
    vizinha_faladeira: 'Branca de Neve e os sete anões'
  },
  1938: {
    vizinha_faladeira: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    papagaio_linguarudo: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    paraiso_do_grotao: 'Sem enredo registrado',
    uniao_de_sampaio: 'Sem enredo registrado',
    unidos_da_mangueira: 'Sem enredo registrado',
    mocidade_unidos_do_riachuelo: 'Sem enredo registrado',
    filhos_do_deserto: 'Sem enredo registrado',
    mangueira: 'Homenagem',
    unidos_do_salgueiro: 'Sem enredo registrado',
    deixa_malhar: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Dêem Asas ao Brasil',
    tijuca: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    uniao_parada_de_lucas: 'Sem enredo registrado',
    uniao_de_colegio: 'Sem enredo registrado',
    recreio_de_ramos: 'Sem enredo registrado',
    nao_e_o_que_dizem: 'Sem enredo registrado',
    unidos_da_capela: 'Sem enredo registrado',
    uniao_entre_nos: 'Sem enredo registrado',
    unidos_de_cavalcante: 'Sem enredo registrado',
    uniao_da_mocidade: 'Sem enredo registrado',
    paraiso_de_campo_grande: 'Sem enredo registrado',
    baianinhas_brasileiras: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    na_hora_e_que_se_ve: 'Sem enredo registrado',
    uniao_de_madureira: 'Sem enredo registrado',
    portela: 'Democracia no Samba',
    prazer_da_serrinha: 'Sem enredo registrado',
    coracoes_unidos_jacarepagua: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    rainha_das_pretas: 'Sem enredo registrado'
  },
  1937: {
    vizinha_faladeira: 'Uma só bandeira',
    portela: 'O Carnaval',
    depois_eu_digo: 'Sonho de Malandro - A Primavera no Morro',
    unidos_da_mangueira: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    uniao_parada_de_lucas: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Voando para o Rio',
    papagaio_linguarudo: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    unidos_de_cavalcante: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    paraiso_do_grotao: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    filhos_do_deserto: 'Sem enredo registrado'
  },
  1936: {
    tijuca: 'Sonhos delirantes',
    mangueira: 'Só concorreu o samba',
    portela: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    deixa_malhar: 'Sem enredo registrado',
    vizinha_faladeira: 'Ascensão do samba na alta sociedade',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado'
  },
  1935: {
    portela: 'O samba dominando o mundo',
    mangueira: 'O regresso de uma colheita na primavera',
    prazer_da_serrinha: 'Sem enredo registrado',
    vizinha_faladeira: 'Samba na primavera',
    tijuca: 'Sem enredo registrado',
    azul_e_branco_salgueiro: 'Sem enredo registrado',
    cada_ano_sai_melhor: 'Sem enredo registrado',
    deixa_malhar: 'Sem enredo registrado',
    depois_eu_digo: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    rainha_das_pretas: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    uniao_do_uruguai: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    unidos_do_tuiuti: 'Sem enredo registrado',
    uniao_de_madureira: 'Sem enredo registrado',
    coracoes_unidos_da_favela: 'Sem enredo registrado',
    depois_te_explico: 'Sem enredo registrado',
    em_cima_da_hora_catumbi: 'Sem enredo registrado',
    na_hora_e_que_se_ve: 'Sem enredo registrado',
    paraiso_do_grotao: 'Sem enredo registrado'
  },
  1934: {
    mangueira: 'República do Samba',
    recreio_de_ramos: 'Glórias de Ramos',
    portela: 'Academia do Samba',
    tijuca: 'O Pavão no Asfalto',
    deixa_malhar: 'Malandros em Desfile',
    unidos_da_saude: 'O Porto em Festa',
    vizinha_faladeira: 'Malandro Regenerado',
    para_o_ano_sai_melhor: 'Esperança da Folia',
    azul_e_branco_salgueiro: 'Salgueiro em Festa',
    cada_ano_sai_melhor: 'Cada Ano Sai Melhor',
    de_mim_ninguem_se_lembra: 'A Voz da Lembrança',
    depois_eu_digo: 'Depois Eu Digo',
    depois_te_explico: 'Depois Te Explico no Terreiro',
    em_cima_da_hora_catumbi: 'Catumbi em Folia',
    fale_quem_quizer: 'Fale Quem Quiser',
    filhos_de_ninguem: 'Irmãos no Samba',
    fiquei_firme: 'Samba Firme',
    lira_do_amor: 'A Lira Canta',
    paraiso_da_floresta: 'Mata Verdejante',
    paraiso_do_grotao: 'O Grotão em Canto',
    prazer_da_serrinha: 'A Serrinha Canta',
    ultima_hora: 'Última Hora de Madureira',
    uniao_barao_da_gamboa: 'Saudações da Gamboa',
    uniao_de_madureira: 'Canto de Madureira',
    uniao_do_amor: 'Coração no Terreiro',
    uniao_do_sape: 'Raiz do Sapê'
  },
  1933: {
    mangueira: 'Uma segunda-feira do Bonfim, na Ribeira',
    azul_e_branco_salgueiro: 'Uma Noite na Bahia',
    tijuca: 'O mundo do samba',
    de_mim_ninguem_se_lembra: 'Convidados pela fama',
    portela: 'Voando para a glória ou O carnaval',
    uniao_do_uruguai: 'Na Bahia',
    aventureiros_da_matriz: 'Sem enredo registrado',
    capricho_do_engenho_novo: 'Sem enredo registrado',
    e_assim_que_nos_queremos: 'Sem enredo registrado',
    e_o_que_se_ve: 'Sem enredo registrado',
    em_cima_da_hora_catumbi: 'Sem enredo registrado',
    amizade_do_realengo: 'Sem enredo registrado',
    estrela_da_tijuca: 'Sem enredo registrado',
    filhos_de_ninguem: 'Sem enredo registrado',
    fiquei_firme: 'Sem enredo registrado',
    inimigos_da_tristeza: 'Sem enredo registrado',
    lira_do_amor: 'Sem enredo registrado',
    mocidade_louca_sao_cristovao: 'Sem enredo registrado',
    na_hora_e_que_se_ve: 'Sem enredo registrado',
    nos_nao_somos_la_essas_coisas: 'Sem enredo registrado',
    paz_e_amor: 'Sem enredo registrado',
    podia_ser_pior: 'Sem enredo registrado',
    prazer_da_serrinha: 'Sem enredo registrado',
    principes_da_floresta: 'Sem enredo registrado',
    recreio_de_ramos: 'Sem enredo registrado',
    sport_club_guarany: 'Sem enredo registrado',
    escola_tuiuti: 'Sem enredo registrado',
    ultima_hora: 'Sem enredo registrado',
    uniao_barao_da_gamboa: 'Sem enredo registrado',
    uniao_do_amor: 'Sem enredo registrado',
    unidos_do_salgueiro: 'Sem enredo registrado',
    vizinha_faladeira: 'Sem enredo registrado'
  },
  1932: {
    mangueira: 'Na Floresta',
    segunda_linha_do_estacio: 'Sem enredo registrado',
    portela: 'Carnaval Moderno',
    para_o_ano_sai_melhor: 'Sem enredo registrado',
    tijuca: 'Sem enredo registrado'
  }
};

/**
 * Normaliza id da escola para busca
 */
function normalizeId(rawId?: string, rawName?: string): string {
  if (rawId && rawId.trim()) {
    const id = rawId.trim().toLowerCase();
    if (
      id === 'grande_rio_duque_de_caxias' ||
      id.includes('grande_rio_duque_de_caxias') ||
      id === 'grande_rio_antiga' ||
      id.includes('grande_rio_antiga') ||
      id === 'gres_grande_rio' ||
      id.includes('gres_grande_rio')
    ) {
      return 'grande_rio_duque_de_caxias';
    }
    if (id === 'folioes_de_botafogo' || id.includes('folioes')) return 'folioes_de_botafogo';
    if (id === 'botafogo_samba_clube' || id.includes('botafogo_samba_clube')) return 'botafogo_samba_clube';
    if (id === 'imperio_de_jacarepagua' || id.includes('imperio_de_jacarepagua') || id.includes('imperio_da_jacarepagua')) return 'imperio_de_jacarepagua';
    if (id === 'amarelinho' || id.includes('amarelinho')) return 'amarelinho';
    if (id === 'coracoes_unidos_jacarepagua' || id.includes('coracoes_unidos_jacarepagua')) return 'coracoes_unidos_jacarepagua';
    if (id === 'independente_de_jacarepagua' || id.includes('independente_de_jacarepagua')) return 'independente_de_jacarepagua';
    if (id === 'coroado_jacarepagua' || id.includes('coroado')) return 'coroado_jacarepagua';
    if (id === 'uniao_de_jacarepagua' || id.includes('uniao_de_jacarepagua')) return 'uniao_de_jacarepagua';
    if (id === 'independentes_do_zumbi' || id.includes('zumbi')) return 'independentes_do_zumbi';
    if (id === 'unidos_da_vila_sao_luis' || id.includes('vila_sao_luis')) return 'unidos_da_vila_sao_luis';
    if (id.includes('unidos_da_mangueira')) return 'unidos_da_mangueira';
    if (id.includes('uniao_barao_da_gamboa')) return 'uniao_barao_da_gamboa';
    if (id.includes('ultima_hora')) return 'ultima_hora';
    if (id.includes('unidos_do_tuiuti')) return 'unidos_do_tuiuti';
    if (id.includes('uniao_parada_de_lucas')) return 'uniao_parada_de_lucas';
    if (id === 'manguariba' || id.includes('manguariba')) return 'manguariba';
    if (id === 'mocidade_de_vasconcelos' || id.includes('vasconcelos')) return 'mocidade_de_vasconcelos';
    if (id === 'boemios_de_inhauma' || id.includes('boemios_de_inhauma')) return 'boemios_de_inhauma';
    if (id === 'recreio_de_inhauma' || id.includes('recreio_de_inhauma')) return 'recreio_de_inhauma';
    if (id === 'mocidade_de_inhauma' || id.includes('inhauma')) return 'mocidade_de_inhauma';
    if (id === 'grbc_mocidade_unida_da_mineira' || id.includes('mocidade_unida_da_mineira')) return 'grbc_mocidade_unida_da_mineira';
    if (id === 'mocidade_louca_sao_cristovao' || id.includes('mocidade_louca')) return 'mocidade_louca_sao_cristovao';
    if (id.includes('uniao_da_mocidade')) return 'uniao_da_mocidade';
    if (id.includes('unidos_da_mocidade')) return 'unidos_da_mocidade';
    if (id.includes('recreio_da_mocidade')) return 'recreio_da_mocidade';
    if (id.includes('prazer_da_mocidade')) return 'prazer_da_mocidade';
    if (id.includes('paraiso_da_mocidade')) return 'paraiso_da_mocidade';
    if (id.includes('mocidade_de_um_paraiso')) return 'mocidade_de_um_paraiso';
    if (id.includes('academicos_do_cachambi') || id.includes('academicos_cachambi')) return 'academicos_do_cachambi';
    if (id.includes('mocidade_de_cachambi')) return 'mocidade_de_cachambi';
    if (id.includes('uraiti')) return 'unidos_do_uraiti';
    if (id.includes('uniao_de_rocha_miranda') || id.includes('uniao_rocha_miranda')) return 'uniao_de_rocha_miranda';
    if (id.includes('unidos_de_rocha_miranda')) return 'unidos_de_rocha_miranda';
    if (id.includes('rainha_das_pretas')) return 'rainha_das_pretas';
    if (id.includes('uniao_de_madureira')) return 'uniao_de_madureira';
    if (id.includes('uniao_entre_nos')) return 'uniao_entre_nos';
    if (id.includes('paraiso_de_campo_grande')) return 'paraiso_de_campo_grande';
    if (id.includes('na_hora_e_que_se_ve')) return 'na_hora_e_que_se_ve';
    if (id.includes('mocidade_unidos_do_riachuelo')) return 'mocidade_unidos_do_riachuelo';
    if (id.includes('recreio_de_ramos')) return 'recreio_de_ramos';
    if (id.includes('vizinha_faladeira')) return 'vizinha_faladeira';
    if (id === 'arrastao_de_sao_joao' || id.includes('arrastao_de_sao_joao') || id.includes('arrastao_sao_joao')) return 'arrastao_de_sao_joao';
    if (id.includes('depois_te_explico')) return 'depois_te_explico';
    if (id.includes('uniao_do_uruguai')) return 'uniao_do_uruguai';
    if (id.includes('de_mim_ninguem_se_lembra')) return 'de_mim_ninguem_se_lembra';
    if (id.includes('para_o_ano_sai_melhor')) return 'para_o_ano_sai_melhor';
    if (id.includes('fale_quem_quizer')) return 'fale_quem_quizer';
    if (id.includes('uniao_do_sape')) return 'uniao_do_sape';
    if (id.includes('unidos_da_saude')) return 'unidos_da_saude';
    if (id.includes('filhos_de_ninguem')) return 'filhos_de_ninguem';
    if (id.includes('uniao_do_amor')) return 'uniao_do_amor';
    if (id.includes('recreio_de_sao_carlos')) return 'recreio_de_sao_carlos';
    if (id.includes('capricho_do_engenho_novo')) return 'capricho_do_engenho_novo';
    if (id.includes('e_assim_que_nos_queremos')) return 'e_assim_que_nos_queremos';
    if (id.includes('e_o_que_se_ve')) return 'e_o_que_se_ve';
    if (id.includes('amizade_do_realengo')) return 'amizade_do_realengo';
    if (id.includes('estrela_da_tijuca')) return 'estrela_da_tijuca';
    if (id.includes('nos_nao_somos_la_essas_coisas')) return 'nos_nao_somos_la_essas_coisas';
    if (id.includes('podia_ser_pior')) return 'podia_ser_pior';
    if (id.includes('principes_da_floresta')) return 'principes_da_floresta';
    if (id.includes('sport_club_guarany')) return 'sport_club_guarany';
    if (id.includes('escola_tuiuti')) return 'escola_tuiuti';
    if (id.includes('estacio') || id.includes('sao_carlos')) return 'estacio_de_sa';
    if ((id.includes('padre_miguel') || id === 'upm') && !id.includes('mocidade')) return 'unidos_padre_miguel';
    if (id.includes('marica')) return 'marica';
    if (id.includes('cidade_de_deus') || id.includes('cidade de deus')) return 'mocidade_cidade_de_deus';
    if (id.includes('cordovil') || id.includes('leblon')) return 'independentes_cordovil';
    if (id.includes('cartolinhas')) return 'cartolinhas_de_caxias';
    if (id.includes('manguinhos')) return 'unidos_de_manguinhos';
    if (id.includes('jardim_bangu')) return 'academicos_do_jardim_bangu';
    if (id.includes('passa_regua')) return 'passa_regua';
    if (id.includes('jardim_primavera') || id === 'flor_do_jardim_primavera') return 'flor_do_jardim_primavera';
    if (id.includes('jardim')) return 'unidos_do_jardim';
    if (id.includes('aprendizes_de_lucas')) return 'aprendizes_de_lucas';
    if (id.includes('capela')) return 'unidos_da_capela';
    if (id.includes('capricho_do_centenario')) return 'capricho_do_centenario';
    if (id.includes('centenario')) return 'uniao_do_centenario';
    if (id.includes('maranga')) return 'imperio_do_maranga';
    if (id.includes('cruzeiro')) return 'uniao_do_cruzeiro';
    if (id.includes('santo_antonio')) return 'unidos_de_santo_antonio';
    if (id.includes('arapa')) return 'unidos_do_arapa';
    if (id.includes('paraiso_de_santa_teresa') || id.includes('paraiso_de_santa_tereza')) return 'paraiso_de_santa_teresa';
    if (id.includes('boa_uniao') || id.includes('coelho_da_rocha')) return 'boa_uniao_de_coelho_da_rocha';
    if (id.includes('alunos_da_penha')) return 'alunos_da_penha_circular';
    if (id.includes('aprendizes_da_penha')) return 'aprendizes_da_penha_circular';
    if (id.includes('alem_do_horizonte')) return 'alem_do_horizonte';
    if (id.includes('santa_tereza') || id.includes('santa_theresa')) return 'vila_santa_tereza';
    if (id === 'azul_e_branco_salgueiro' || id.includes('azul_e_branco_salgueiro')) return 'azul_e_branco_salgueiro';
    if (id === 'salgueiro_de_sao_goncalo' || id.includes('salgueiro_de_sao_goncalo')) return 'salgueiro_de_sao_goncalo';
    if (id === 'unidos_do_salgueiro' || id.includes('unidos_do_salgueiro')) return 'unidos_do_salgueiro';
    if (id === 'salgueiro' || id.includes('academicos_do_salgueiro')) return 'salgueiro';
    if (
      id === 'em_cima_da_hora_catumbi' ||
      id.includes('em_cima_da_hora_catumbi') ||
      (id.includes('cima_da_hora') && id.includes('catumbi'))
    ) {
      return 'em_cima_da_hora_catumbi';
    }
    if (id === 'em_cima_da_hora' || id.includes('em_cima_da_hora')) return 'em_cima_da_hora';
    if (id.includes('flamanguaca') || id.includes('fla_manguaca')) return 'fla_manguaca';
    if (id.includes('imperio_da_uva')) return 'imperio_da_uva';
    if (id.includes('abolicao')) return 'abolicao';
    if (id.includes('feitico_carioca')) return 'feitico_carioca';
    if (id.includes('tubarao')) return 'tubarao_mesquita';
    if (id.includes('alegria_do_vilar')) return 'alegria_do_vilar';
    if (id.includes('santa_marta')) return 'santa_marta';
    if (id === 'imperial_de_nova_iguacu' || id.includes('imperial_de_nova_iguacu')) return 'imperial_de_nova_iguacu';
    if (id.includes('imperio_nova_iguacu')) return 'imperio_nova_iguacu';
    if (id.includes('siri_de_ramos') || id.includes('boca_de_siri')) return 'siri_de_ramos';
    if (id.includes('praca_da_bandeira') || id.includes('independente_de_sao_joao_de_meriti')) return 'praca_da_bandeira';
    if (id.includes('chatuba')) return 'chatuba';
    if (id.includes('leao_de_nova_iguacu')) return 'leao_de_nova_iguacu';
    if (id.includes('concentra_imperial')) return 'concentra_imperial';
    if (id.includes('academicos_da_barra_da_tijuca')) return 'academicos_da_barra_da_tijuca';
    if (id.includes('unidos_da_barra_da_tijuca')) return 'unidos_da_barra_da_tijuca';
    if (id.includes('flor_da_mina')) return 'flor_da_mina';
    if (id.includes('alegria_de_copacabana')) return 'alegria_de_copacabana';
    if (id.includes('academicos_de_jacarepagua')) return 'academicos_de_jacarepagua';
    if (id.includes('arame_de_ricardo')) return 'arame_de_ricardo';
    if (id.includes('forca_jovem') || id.includes('uniao_cruzmaltina')) return 'uniao_cruzmaltina';
    if (id.includes('academicos_do_peixe')) return 'academicos_do_peixe';
    if (id.includes('rosa_de_ouro')) return 'rosa_de_ouro';
    if (id.includes('raca_rubro_negra')) return 'raca_rubro_negra';
    if (id.includes('academicos_da_diversidade')) return 'academicos_da_diversidade';
    if (id === 'sao_cristovao' || id.includes('unidos_de_sao_cristovao')) return 'sao_cristovao';
    if (id.includes('novo_imperio')) return 'novo_imperio';
    if (id.includes('pedra_branca')) return 'academicos_da_pedra_branca';
    if (id.includes('mensageiros_da_paz')) return 'mensageiros_da_paz';
    if (id.includes('garras_do_tigre')) return 'garras_do_tigre';
    if (id.includes('academia_niteroi')) return 'academia_niteroi_de_samba';
    if (id.includes('parque_acari')) return 'parque_acari';
    if (id.includes('arranco')) return 'arranco';
    if (id.includes('dificil')) return 'dificil_e_o_nome';
    if (id.includes('villa_rica') || id.includes('vila_rica')) return 'villa_rica';
    if (id.includes('vila_kennedy')) return 'unidos_da_vila_kennedy';
    if (id.includes('imperadores_rubro')) return 'imperadores_rubro_negros';
    if (id.includes('imperio_rubro')) return 'imperio_rubro_negro';
    if (id.includes('vargens')) return 'unidos_das_vargens';
    if (id === 'grbc_raizes_do_favo_de_acari' || id.includes('raizes_do_favo')) return 'grbc_raizes_do_favo_de_acari';
    if (id.includes('favo')) return 'favo_de_acari';
    if (id.includes('praca_seca')) return 'imperio_da_praca_seca';
    if (id.includes('vicente_de_carvalho')) return 'vicente_de_carvalho';
    if (id.includes('inferno_verde')) return 'inferno_verde';
    if (id.includes('unidos_da_zona_sul')) return 'unidos_da_zona_sul';
    if (id.includes('boca_do_mato')) return 'aprendizes_boca_do_mato';
    if (id.includes('independentes_de_mesquita')) return 'independentes_de_mesquita';
    if (id.includes('unidos_do_eden')) return 'unidos_do_eden';
    if (id.includes('sai_quem_pode')) return 'sai_quem_pode';
    if (id.includes('unidos_do_jacare') && !id.includes('jacarezinho') && !id.includes('jacarepagua')) return 'unidos_do_jacare';
    if (id.includes('infantes_da_piedade')) return 'infantes_da_piedade';
    if (id.includes('unidos_da_piedade')) return 'unidos_da_piedade';
    if (id.includes('uniao_da_piedade')) return 'uniao_da_piedade';
    if (id.includes('academicos_do_engenho_de_dentro') || id.includes('engenho_de_dentro')) return 'academicos_do_engenho_de_dentro';
    if (id.includes('academicos_de_bonsucesso')) return 'academicos_de_bonsucesso';
    if (id.includes('uniao_do_jacarezinho')) return 'uniao_do_jacarezinho';
    if (id.includes('morro_azul')) return 'unidos_do_morro_azul';
    if (id.includes('paz_musica_e_alegria')) return 'paz_musica_e_alegria';
    if (id.includes('imperio_bras_de_pina')) return 'imperio_bras_de_pina';
    if (id.includes('boi_da_ilha')) return 'boi_da_ilha';
    if (id.includes('leao_zona_oeste') || id.includes('leao_de_quintino')) return 'leao_zona_oeste';
    if (id.includes('academicos_do_recreio')) return 'academicos_do_recreio';
    if (id.includes('bangay')) return 'bangay';
    if (id.includes('imperio_ricardense')) return 'imperio_ricardense';
    if (id.includes('gato_de_bonsucesso')) return 'gato_de_bonsucesso';
    if (id.includes('guerreiros_tricolores')) return 'guerreiros_tricolores';
    if (id.includes('tpm_madureira') || id.includes('turma_da_paz')) return 'tpm_madureira';
    if (id.includes('unidos_do_cabral')) return 'unidos_do_cabral';
    if (id.includes('imperio_petropolis') || id.includes('imperio_de_petropolis')) return 'imperio_petropolis';
    if (id.includes('mocidade_do_porto')) return 'mocidade_do_porto';
    if (id.includes('vilar_carioca')) return 'uniao_do_vilar_carioca';
    if (id === 'unidos_anil' || id.includes('unidos_anil') || id.includes('unidos_do_anil')) return 'unidos_anil';
    if (id === 'canarios_laranjeiras' || id.includes('canarios') || id.includes('laranjeiras')) return 'canarios_laranjeiras';
    if (id === 'unidos_do_sacramento' || id.includes('sacramento')) return 'unidos_do_sacramento';
    if (id.includes('renascer_de_vaz_lobo')) return 'gres_renascer_de_vaz_lobo';
    if (id.includes('vaz_lobo')) return 'uniao_vaz_lobo';
    if (id.includes('balanco_de_lucas') || id === 'balanco') return 'balanco_de_lucas';
    if (id === 'unidos_da_matriz' || id.includes('unidos_da_matriz')) return 'unidos_da_matriz';
    if (id === 'uniao_de_campo_grande_2015' || (id.includes('uniao_de_campo_grande') && id.includes('2015'))) return 'uniao_de_campo_grande_2015';
    if (id === 'uniao_de_campo_grande' || id.includes('uniao_de_campo_grande')) return 'uniao_de_campo_grande';
    if (id === 'unidos_de_nilopolis' || id.includes('unidos_de_nilopolis')) return 'unidos_de_nilopolis';
    if (id.includes('campinho')) return 'unidos_do_campinho';
    if (id === 'imperio_de_campo_grande' || id.includes('imperio_de_campo_grande')) return 'imperio_de_campo_grande';
    if (id === 'academicos_de_madureira' || id.includes('academicos_de_madureira')) return 'academicos_de_madureira';
    if (id === 'imperio_da_resistencia' || id.includes('imperio_da_resistencia')) return 'imperio_da_resistencia';
    if (id === 'renascer_de_nova_iguacu' || id.includes('renascer_de_nova_iguacu')) return 'renascer_de_nova_iguacu';
    if (id === 'casa_de_malandro' || id.includes('casa_de_malandro')) return 'casa_de_malandro';
    if (id === 'unidos_do_valqueire' || id.includes('valqueire')) return 'unidos_do_valqueire';
    if (id === 'imperio_do_vale' || id.includes('imperio_do_vale')) return 'imperio_do_vale';
    if (id === 'delirio_da_zona_oeste' || id.includes('delirio')) return 'delirio_da_zona_oeste';
    if (id === 'america_samba_e_paixao' || id.includes('america_samba')) return 'america_samba_e_paixao';
    if (id === 'academicos_do_anil' || id.includes('academicos_do_anil')) return 'academicos_do_anil';
    if (id === 'balanco_do_iraja' || id.includes('balanco_do_iraja')) return 'balanco_do_iraja';
    if (id === 'colibri_de_mesquita' || id.includes('colibri')) return 'colibri_de_mesquita';
    if (id === 'imperio_da_rainha' || id.includes('imperio_da_rainha') || id.includes('coroa_imperial')) return 'imperio_da_rainha';
    if (id === 'guardioes_da_capadocia' || id.includes('capadocia')) return 'guardioes_da_capadocia';
    if (id === 'imperio_da_zona_norte' || id.includes('imperio_da_zona_norte')) return 'imperio_da_zona_norte';
    if (id === 'camisa_10' || id.includes('camisa_10')) return 'camisa_10';
    if (id === 'uniao_rio_minas' || id.includes('rio_minas')) return 'uniao_rio_minas';
    if (id === 'nacao_insulana' || id.includes('insulana')) return 'nacao_insulana';
    if (id === 'matriz_de_sao_joao' || id.includes('matriz_de_sao_joao')) return 'matriz_de_sao_joao';
    if (id === 'imperio_da_zona_oeste' || id.includes('imperio_da_zona_oeste')) return 'imperio_da_zona_oeste';
    if (id === 'tradicao_barreirense' || id.includes('barreirense')) return 'tradicao_barreirense';
    if (id === 'paraiso_da_alvorada' || id.includes('alvorada')) return 'paraiso_da_alvorada';
    if (id === 'unidos_do_valeria' || id.includes('valeria')) return 'unidos_do_valeria';
    if (id === 'uniao_de_guaratiba' || id.includes('guaratiba')) return 'uniao_de_guaratiba';
    if (id === 'nacao_rubro_negra' || id.includes('nacao_rubro')) return 'nacao_rubro_negra';
    if (id === 'unidos_de_queimados' || id.includes('unidos_de_queimados') || id.includes('queimados')) return 'unidos_de_queimados';
    if (id === 'guerreiros_de_jacarepagua' || id.includes('guerreiros_de_jacarepagua')) return 'guerreiros_de_jacarepagua';
    if (id === 'embalo_do_engenho_novo' || id.includes('embalo_do_engenho_novo') || id.includes('embalo')) return 'embalo_do_engenho_novo';
    if (id === 'chora_na_rampa' || id.includes('chora_na_rampa')) return 'chora_na_rampa';
    if (id === 'academicos_de_pilares' || id.includes('academicos_de_pilares')) return 'academicos_de_pilares';
    if (id === 'unidos_de_tres_coracoes' || id.includes('tres_coracoes')) return 'unidos_de_tres_coracoes';
    if (id === 'bohemios_da_cinelandia' || id.includes('cinelandia')) return 'bohemios_da_cinelandia';
    if (id === 'samba_e_nosso' || id.includes('samba_e_nosso')) return 'samba_e_nosso';
    return id;
  }
  if (!rawName) return '';
  const n = rawName.toLowerCase();
  if (n.includes('capricho do engenho novo')) return 'capricho_do_engenho_novo';
  if (n.includes('estrela da tijuca')) return 'estrela_da_tijuca';
  if (n === 'tuiuti' || n.includes('escola de samba tuiuti') || n.includes('escola tuiuti')) return 'escola_tuiuti';
  if (n.includes('viradouro')) return 'viradouro';
  if (n.includes('beija-flor') || n.includes('beija flor')) return 'beija_flor';
  if (n.includes('vila isabel')) return 'vila_isabel';
  if (n.includes('salgueiro de são gonçalo') || n.includes('salgueiro de sao goncalo') || (n.includes('unidos do salgueiro') && (n.includes('são gonçalo') || n.includes('sao goncalo')))) return 'salgueiro_de_sao_goncalo';
  if (n.includes('unidos do salgueiro')) return 'unidos_do_salgueiro';
  if (n.includes('azul e branco') && n.includes('salgueiro')) return 'azul_e_branco_salgueiro';
  if (n.includes('salgueiro')) return 'salgueiro';
  if (n.includes('imperatriz')) return 'imperatriz';
  if (n.includes('mangueira')) return 'mangueira';
  if (n.includes('acadêmicos da barra da tijuca') || n.includes('academicos da barra da tijuca')) return 'academicos_da_barra_da_tijuca';
  if (n.includes('unidos da barra da tijuca')) return 'unidos_da_barra_da_tijuca';
  if (n.includes('tijuca') && !n.includes('império') && !n.includes('imperio') && !n.includes('barra')) return 'tijuca';
  if (
    n.includes('grande_rio_duque_de_caxias') ||
    n.includes('grande rio (antiga)') ||
    n.includes('grande rio antiga') ||
    n.includes('gres grande rio') ||
    n.includes('duque de caxias') ||
    (n.includes('grande rio') && !n.includes('acadêmicos') && !n.includes('academicos') && rawId !== 'grande_rio')
  ) {
    return 'grande_rio_duque_de_caxias';
  }
  if (n.includes('grande rio')) return 'grande_rio';
  if (n.includes('foliões') || n.includes('folioes')) return 'folioes_de_botafogo';
  if (n.includes('botafogo samba clube') || (n.includes('botafogo') && !n.includes('foliões') && !n.includes('folioes'))) return 'botafogo_samba_clube';
  if (n.includes('zumbi')) return 'independentes_do_zumbi';
  if (n.includes('vila são luís') || n.includes('vila sao luis') || n.includes('vila_sao_luis')) return 'unidos_da_vila_sao_luis';
  if (n.includes('unidos do tuiuti')) return 'unidos_do_tuiuti';
  if (n.includes('tuiuti')) return 'tuiuti';
  if (n.includes('portela')) return 'portela';
  if (n.includes('manguariba')) return 'manguariba';
  if (n.includes('vasconcelos')) return 'mocidade_de_vasconcelos';
  if (n.includes('boêmios de inhaúma') || n.includes('boemios de inhauma')) return 'boemios_de_inhauma';
  if (n.includes('recreio de inhaúma') || n.includes('recreio de inhauma')) return 'recreio_de_inhauma';
  if (n.includes('inhaúma') || n.includes('inhauma')) return 'mocidade_de_inhauma';
  if (n.includes('santa marta')) return 'santa_marta';
  if (n.includes('cidade de deus')) return 'mocidade_cidade_de_deus';
  if (n.includes('mocidade unida da mineira')) return 'grbc_mocidade_unida_da_mineira';
  if (n.includes('união da mocidade') || n.includes('uniao da mocidade')) return 'uniao_da_mocidade';
  if (n.includes('unidos da mocidade')) return 'unidos_da_mocidade';
  if (n.includes('recreio da mocidade')) return 'recreio_da_mocidade';
  if (n.includes('prazer da mocidade')) return 'prazer_da_mocidade';
  if (n.includes('paraíso da mocidade') || n.includes('paraiso da mocidade')) return 'paraiso_da_mocidade';
  if (n.includes('mocidade de um paraíso') || n.includes('mocidade de um paraiso')) return 'mocidade_de_um_paraiso';
  if (n.includes('acadêmicos do cachambi') || n.includes('academicos do cachambi')) return 'academicos_do_cachambi';
  if (n.includes('mocidade de cachambi')) return 'mocidade_de_cachambi';
  if (n.includes('uraiti')) return 'unidos_do_uraiti';
  if (n.includes('mocidade unidos do riachuelo') || n.includes('modelo unidos do riachuelo')) return 'mocidade_unidos_do_riachuelo';
  if (n.includes('mocidade louca')) return 'mocidade_louca_sao_cristovao';
  if (n.includes('mocidade do porto')) return 'mocidade_do_porto';
  if (n.includes('vicente de carvalho')) return 'vicente_de_carvalho';
  if (n.includes('praça seca') || n.includes('praca seca')) return 'imperio_da_praca_seca';
  const nTrim = n.trim();
  if (
    nTrim === 'mocidade' ||
    nTrim === 'mocidade independente' ||
    nTrim === 'g.r.e.s. mocidade independente' ||
    nTrim === 'gres mocidade independente' ||
    (n.includes('mocidade') &&
      (n.includes('padre miguel') ||
        (n.includes('independente') && !n.includes('inhaúma') && !n.includes('inhauma'))))
  ) {
    return 'mocidade';
  }
  if (n.includes('maricá') || n.includes('marica')) return 'marica';
  if ((n.includes('padre miguel') || n === 'upm') && !n.includes('mocidade')) return 'unidos_padre_miguel';
  if (n.includes('serrano')) return 'imperio_serrano';
  if (n.includes('império da tijuca') || n.includes('imperio da tijuca')) return 'imperio_da_tijuca';
  if (n.includes('recreio de são carlos') || n.includes('recreio de sao carlos')) return 'recreio_de_sao_carlos';
  if (n.includes('estácio') || n.includes('são carlos') || n.includes('estacio')) return 'estacio_de_sa';
  if (n.includes('clemente')) return 'sao_clemente';
  if (n.includes('boi da ilha')) return 'boi_da_ilha';
  if (n.includes('ilha')) return 'uniao_da_ilha';
  if (n.includes('pedra branca')) return 'academicos_da_pedra_branca';
  if (n.includes('pedra')) return 'porto_da_pedra';
  if (n.includes('caprichosos')) return 'caprichosos_de_pilares';
  if (n.includes('barreirense')) return 'tradicao_barreirense';
  if (n.includes('tradição') || n.includes('tradicao')) return 'tradicao';
  if (n.includes('ponte')) return 'unidos_da_ponte';
  if (n.includes('santa cruz')) return 'santa_cruz';
  if (n.includes('cabuçu') || n.includes('cabucu')) return 'cabucu';
  if (n.includes('dendê') || n.includes('dende')) return 'academicos_do_dende';
  if (n.includes('academia niterói') || n.includes('academia niteroi')) return 'academia_niteroi_de_samba';
  if (n.includes('niterói') || n.includes('niteroi')) return 'niteroi';
  if (n.includes('arrastão de são joão') || n.includes('arrastao de sao joao')) return 'arrastao_de_sao_joao';
  if (n.includes('arrastão') || n.includes('arrastao')) return 'arrastao_cascadura';
  if (n.includes('arranco')) return 'arranco';
  if (n.includes('aprendizes de lucas')) return 'aprendizes_de_lucas';
  if (n.includes('balanço de lucas') || n.includes('balanco de lucas')) return 'balanco_de_lucas';
  if (n.includes('capela')) return 'unidos_da_capela';
  if (n.includes('lucas')) return 'unidos_de_lucas';
  if (n.includes('lins')) return 'lins_imperial';
  // Distinção fundamental: Em Cima da Hora do Catumbi (inativa, Catumbi) vs G.R.E.S. Em Cima da Hora (fundada em 1958, Cavalcanti)
  if (
    n.includes('em cima da hora do catumbi') ||
    (n.includes('cima da hora') && n.includes('catumbi'))
  ) {
    return 'em_cima_da_hora_catumbi';
  }
  if (n.includes('cima da hora')) return 'em_cima_da_hora';
  if (n.includes('flor da infância') || n.includes('flor da infancia')) return 'flor_da_infancia_bras_de_pina';
  if (n.includes('império de brás de pina') || n.includes('imperio de bras de pina')) return 'imperio_bras_de_pina';
  if (n.includes('unidos de brás de pina') || n.includes('unidos de bras de pina')) return 'unidos_de_bras_de_pina';
  if (n.includes('união de brás de pina') || n.includes('uniao de bras de pina')) return 'uniao_de_bras_de_pina';
  if (n.includes('tupy') || n.includes('brás de pina') || n.includes('bras de pina')) return 'tupy_bras_de_pina';
  if (n.includes('leão de quintino') || n.includes('leao de quintino') || n.includes('leão da zona oeste') || n.includes('leao da zona oeste')) return 'leao_zona_oeste';
  if (n.includes('acadêmicos do recreio') || n.includes('academicos do recreio')) return 'academicos_do_recreio';
  if (n.includes('império de campo grande') || n.includes('imperio de campo grande')) return 'imperio_de_campo_grande';
  if (n.includes('império de jacarepaguá') || n.includes('imperio de jacarepagua') || n.includes('império da jacarepaguá') || n.includes('imperio da jacarepagua')) return 'imperio_de_jacarepagua';
  if (n.includes('amarelinho')) return 'amarelinho';
  if (n.includes('jardim bangu')) return 'academicos_do_jardim_bangu';
  if (n.includes('corações unidos') || n.includes('coracoes unidos')) return 'coracoes_unidos_jacarepagua';
  if (n.includes('independente de jacarepaguá') || n.includes('independente de jacarepagua')) return 'independente_de_jacarepagua';
  if (n.includes('coroado')) return 'coroado_jacarepagua';
  if (n.includes('união de jacarepaguá') || n.includes('uniao de jacarepagua')) return 'uniao_de_jacarepagua';
  if (n.includes('cavalcante')) return 'unidos_de_cavalcante';
  if (n.includes('cachambi')) return 'mocidade_de_cachambi';
  if (n.includes('inimigos da tristeza') || n.includes('tristeza')) return 'inimigos_da_tristeza';
  if (n.includes('castelo')) return 'unidos_do_castelo';
  if (n.includes('papagaio')) return 'papagaio_linguarudo';
  if (n.includes('anchieta')) return 'paraiso_de_anchieta';
  if (n.includes('colégio') || n.includes('colegio')) return 'uniao_de_colegio';
  if (n.includes('deixa malhar')) return 'deixa_malhar';
  if (n.includes('depois eu digo')) return 'depois_eu_digo';
  if (n.includes('paz e amor')) return 'paz_e_amor';
  if (n.includes('lira do amor')) return 'lira_do_amor';
  if (n.includes('filhos do deserto')) return 'filhos_do_deserto';
  if (n.includes('mocidade louca')) return 'mocidade_louca_sao_cristovao';
  if (n.includes('não é o que dizem') || n.includes('nao e o que dizem')) return 'nao_e_o_que_dizem';
  if (n.includes('fiquei firme')) return 'fiquei_firme';
  if (n.includes('prazer da serrinha')) return 'prazer_da_serrinha';
  if (n.includes('cada ano sai melhor')) return 'cada_ano_sai_melhor';
  if (n.includes('sampaio')) return 'uniao_de_sampaio';
  if (n.includes('vai se quiser')) return 'vai_se_quiser';
  if (n.includes('barão da gamboa') || n.includes('barao da gamboa') || n.includes('gamboa')) return 'uniao_barao_da_gamboa';
  if (n.includes('última hora') || n.includes('ultima hora')) return 'ultima_hora';
  if (n.includes('parada de lucas')) return 'uniao_parada_de_lucas';
  if (n.includes('união da mocidade') || n.includes('uniao da mocidade')) return 'uniao_da_mocidade';
  if (n.includes('modelo unidos do riachuelo') || n.includes('mocidade unidos do riachuelo')) return 'mocidade_unidos_do_riachuelo';
  if (n.includes('paraíso de campo grande') || n.includes('paraiso de campo grande')) return 'paraiso_de_campo_grande';
  if (n.includes('união de madureira') || n.includes('uniao de madureira')) return 'uniao_de_madureira';
  if (n.includes('universitária') || n.includes('universitaria')) return 'universitaria_de_rocha_miranda';
  if (n.includes('união de rocha miranda') || n.includes('uniao de rocha miranda')) return 'uniao_de_rocha_miranda';
  if (n.includes('rocha miranda')) return 'unidos_de_rocha_miranda';
  if (n.includes('rainha das pretas')) return 'rainha_das_pretas';
  if (n.includes('entre nós') || n.includes('entre nos')) return 'uniao_entre_nos';
  if (n.includes('na hora é que se vê') || n.includes('na hora e que se ve')) return 'na_hora_e_que_se_ve';
  if (n.includes('recreio de ramos')) return 'recreio_de_ramos';
  if (n.includes('vizinha faladeira') || n.includes('vizinha')) return 'vizinha_faladeira';
  if (n.includes('depois te explico')) return 'depois_te_explico';
  if (n.includes('uruguai') || n.includes('uruguay')) return 'uniao_do_uruguai';
  if (n.includes('ninguém se lembra') || n.includes('ninguem se lembra')) return 'de_mim_ninguem_se_lembra';
  if (n.includes('para o ano sai melhor')) return 'para_o_ano_sai_melhor';
  if (n.includes('fale quem quizer') || n.includes('fale quem quiser')) return 'fale_quem_quizer';
  if (n.includes('sapê') || n.includes('sape')) return 'uniao_do_sape';
  if (n.includes('saúde') || n.includes('saude')) return 'unidos_da_saude';
  if (n.includes('filhos de ninguém') || n.includes('filhos de ninguem')) return 'filhos_de_ninguem';
  if (n.includes('união do amor') || n.includes('uniao do amor')) return 'uniao_do_amor';
  if (n.includes('é assim que nós queremos') || n.includes('e assim que nos queremos')) return 'e_assim_que_nos_queremos';
  if (n.includes('é o que se vê') || n.includes('e o que se ve')) return 'e_o_que_se_ve';
  if (n.includes('amizade do realengo')) return 'amizade_do_realengo';
  if (n.includes('lá essas coisas') || n.includes('la essas coisas')) return 'nos_nao_somos_la_essas_coisas';
  if (n.includes('podia ser pior')) return 'podia_ser_pior';
  if (n.includes('príncipes da floresta') || n.includes('principes da floresta')) return 'principes_da_floresta';
  if (n.includes('guarany') || n.includes('sport club') || n.includes('sport clube')) return 'sport_club_guarany';
  if (n.includes('vai como pode')) return 'portela';
  if (n.includes('aprendizes da gávea') || n.includes('aprendizes da gavea') || n.includes('aprendizes de copacabana')) return 'aprendizes_da_gavea';
  if (n.includes('capricho do centenário') || n.includes('capricho do centenario')) return 'capricho_do_centenario';
  if (n.includes('centenário') || n.includes('centenario')) return 'uniao_do_centenario';
  if (n.includes('renascer de vaz lobo')) return 'gres_renascer_de_vaz_lobo';
  if (n.includes('vaz lobo')) return 'uniao_vaz_lobo';
  if (n.includes('cordovil') || n.includes('leblon')) return 'independentes_cordovil';
  if (n.includes('cartolinhas')) return 'cartolinhas_de_caxias';
  if (n.includes('manguinhos')) return 'unidos_de_manguinhos';
  if (n.includes('unidos de nilópolis') || n.includes('unidos de nilopolis')) return 'unidos_de_nilopolis';
  if (n.includes('jardim bangu')) return 'academicos_do_jardim_bangu';
  if (n.includes('jardim primavera') || n.includes('flor do jardim primavera')) return 'flor_do_jardim_primavera';
  if (n.includes('unidos de bangu') || n === 'bangu') return 'unidos_de_bangu';
  if (n.includes('passa régua') || n.includes('passa regua')) return 'passa_regua';
  if (n.includes('jardim')) return 'unidos_do_jardim';
  if (n.includes('marangá') || n.includes('maranga')) return 'imperio_do_maranga';
  if (n.includes('união do cruzeiro') || n.includes('uniao do cruzeiro')) return 'uniao_do_cruzeiro';
  if (n.includes('santo antônio') || n.includes('santo antonio')) return 'unidos_de_santo_antonio';
  if (n.includes('arapá') || n.includes('arapa')) return 'unidos_do_arapa';
  if (n.includes('cosmos')) return 'unidos_de_cosmos';
  if (n.includes('engenho velho')) return 'unidos_do_engenho_velho';
  if (n.includes('barão de petrópolis') || n.includes('barao de petropolis')) return 'unidos_da_barao_de_petropolis';
  if (n.includes('topázios') || n.includes('topazios')) return 'uniao_dos_topazios';
  if (n.includes('sem você vivo bem') || n.includes('sem voce vivo bem')) return 'sem_voce_vivo_bem';
  if (n.includes('império da colina') || n.includes('imperio da colina')) return 'imperio_da_colina';
  if (n.includes('império do samba') || n.includes('imperio do samba')) return 'imperio_do_samba';
  if (n.includes('de nós ninguém esquece') || n.includes('de nos ninguem esquece')) return 'de_nos_ninguem_esquece';
  if (n.includes('corações da liberdade') || n.includes('coracoes da liberdade')) return 'coracoes_da_liberdade';
  if (n.includes('orion') || n.includes('órion')) return 'voz_do_orion';
  if (n.includes('coqueiro')) return 'unidos_do_coqueiro';
  if (n.includes('terra nova')) return 'unidos_de_terra_nova';
  if (n.includes('paraiso da floresta') || n.includes('paraíso da floresta')) return 'paraiso_da_floresta';
  if (n.includes('manda quem pode')) return 'manda_quem_pode';
  if (n.includes('paraiso das morenas') || n.includes('paraíso das morenas')) return 'paraiso_das_morenas';
  if (n.includes('união primeira') || n.includes('uniao primeira')) return 'uniao_primeira';
  if (n.includes('boêmios do andaraí') || n.includes('boemios do andarai')) return 'boemios_do_andarai';
  if (n.includes('império do andaraí') || n.includes('imperio do andarai')) return 'imperio_do_andarai';
  if (n.includes('tomás coelho') || n.includes('tomas coelho')) return 'unidos_de_tomas_coelho';
  if (n.includes('balanço do irajá') || n.includes('balanco do iraja')) return 'balanco_do_iraja';
  if (n.includes('irajá') || n.includes('iraja')) return 'unidos_do_iraja';
  if (n.includes('coração das morenas') || n.includes('coracao das morenas')) return 'coracao_das_morenas';
  if (n.includes('baianinhas')) return 'baianinhas_brasileiras';
  if (n.includes('paraíso de santa teresa') || n.includes('paraiso de santa teresa') || n.includes('paraíso de santa tereza') || n.includes('paraiso de santa tereza')) return 'paraiso_de_santa_teresa';
  if (n.includes('boa união') || n.includes('boa uniao') || n.includes('coelho da rocha')) return 'boa_uniao_de_coelho_da_rocha';
  if (n.includes('alunos da penha')) return 'alunos_da_penha_circular';
  if (n.includes('aprendizes da penha') || n.includes('penha circular')) return 'aprendizes_da_penha_circular';
  if (n.includes('além do horizonte') || n.includes('alem do horizonte')) return 'alem_do_horizonte';
  if (n.includes('santa tereza') || n.includes('santa theresa')) return 'vila_santa_tereza';
  if (n.includes('flamanguaça') || n.includes('flamanguaca') || n.includes('fla manguaça') || n.includes('fla manguaca')) return 'fla_manguaca';
  if (n.includes('império da uva') || n.includes('imperio da uva')) return 'imperio_da_uva';
  if (n.includes('abolição') || n.includes('abolicao')) return 'abolicao';
  if (n.includes('feitiço carioca') || n.includes('feitico carioca')) return 'feitico_carioca';
  if (n.includes('tubarão') || n.includes('tubarao')) return 'tubarao_mesquita';
  if (n.includes('alegria do vilar')) return 'alegria_do_vilar';
  if (n.includes('santa marta')) return 'santa_marta';
  if (n.includes('olaria')) return 'independentes_olaria';
  if (n.includes('rocinha')) return 'rocinha';
  if (n.includes('cubango')) return 'cubango';
  if (n.includes('curicica')) return 'curicica';
  if (n.includes('engenho da rainha')) return 'engenho_da_rainha';
  if (n.includes('renascer de nova iguaçu') || n.includes('renascer de nova iguacu')) return 'renascer_de_nova_iguacu';
  if (n.includes('renascer')) return 'renascer_jacarepagua';
  if (n.includes('imperial de nova iguaçu') || n.includes('imperial de nova iguacu')) return 'imperial_de_nova_iguacu';
  if (n.includes('império de nova iguaçu') || n.includes('imperio de nova iguacu')) return 'imperio_nova_iguacu';
  if (n.includes('siri de ramos') || n.includes('boca de siri')) return 'siri_de_ramos';
  if (n.includes('praça da bandeira') || n.includes('praca da bandeira') || n.includes('independente de são joão de meriti') || n.includes('independente de sao joao de meriti')) return 'praca_da_bandeira';
  if (n.includes('chatuba')) return 'chatuba';
  if (n.includes('leão de nova iguaçu') || n.includes('leao de nova iguacu')) return 'leao_de_nova_iguacu';
  if (n.includes('concentra imperial')) return 'concentra_imperial';
  if (n.includes('unidos da barra da tijuca')) return 'unidos_da_barra_da_tijuca';
  if (n.includes('flor da mina')) return 'flor_da_mina';
  if (n.includes('alegria de copacabana')) return 'alegria_de_copacabana';
  if (n.includes('boi da ilha')) return 'boi_da_ilha';
  if (n.includes('acadêmicos de jacarepaguá') || n.includes('academicos de jacarepagua')) return 'academicos_de_jacarepagua';
  if (n.includes('arame de ricardo')) return 'arame_de_ricardo';
  if (n.includes('força jovem') || n.includes('forca jovem') || n.includes('cruzmaltina')) return 'uniao_cruzmaltina';
  if (n.includes('parque acari')) return 'parque_acari';
  if (n.includes('acadêmicos do peixe') || n.includes('academicos do peixe')) return 'academicos_do_peixe';
  if (n.includes('rosa de ouro')) return 'rosa_de_ouro';
  if (n.includes('unidos da matriz')) return 'unidos_da_matriz';
  if ((n.includes('união de campo grande') || n.includes('uniao de campo grande')) && n.includes('2015')) return 'uniao_de_campo_grande_2015';
  if (n.includes('união de campo grande') || n.includes('uniao de campo grande')) return 'uniao_de_campo_grande';
  if (n.includes('campinho')) return 'unidos_do_campinho';
  if (n.includes('raça rubro') || n.includes('raca rubro')) return 'raca_rubro_negra';
  if (n.includes('diversidade')) return 'academicos_da_diversidade';
  if (n.includes('unidos de são cristóvão') || n.includes('unidos de sao cristovao')) return 'sao_cristovao';
  if (n.includes('novo império') || n.includes('novo imperio')) return 'novo_imperio';
  if (n.includes('pedra branca')) return 'academicos_da_pedra_branca';
  if (n.includes('mensageiros da paz')) return 'mensageiros_da_paz';
  if (n.includes('garras do tigre')) return 'garras_do_tigre';
  if (n.includes('difícil é o nome') || n.includes('dificil e o nome')) return 'dificil_e_o_nome';
  if (n.includes('villa rica') || n.includes('vila rica')) return 'villa_rica';
  if (n.includes('vila kennedy')) return 'unidos_da_vila_kennedy';
  if (n.includes('imperadores rubro')) return 'imperadores_rubro_negros';
  if (n.includes('império rubro') || n.includes('imperio rubro')) return 'imperio_rubro_negro';
  if (n.includes('vargens')) return 'unidos_das_vargens';
  if (n.includes('raízes do favo') || n.includes('raizes do favo')) return 'grbc_raizes_do_favo_de_acari';
  if (n.includes('favo')) return 'favo_de_acari';
  if (n.includes('inferno verde')) return 'inferno_verde';
  if (n.includes('unidos da zona sul')) return 'unidos_da_zona_sul';
  if (n.includes('boca do mato')) return 'aprendizes_boca_do_mato';
  if (n.includes('independentes de mesquita')) return 'independentes_de_mesquita';
  if (n.includes('unidos do éden') || n.includes('unidos do eden')) return 'unidos_do_eden';
  if (n.includes('sai quem pode')) return 'sai_quem_pode';
  if (n.includes('unidos do jacaré') || n.includes('unidos do jacare')) return 'unidos_do_jacare';
  if (n.includes('infantes da piedade')) return 'infantes_da_piedade';
  if (n.includes('unidos da piedade')) return 'unidos_da_piedade';
  if (n.includes('união da piedade') || n.includes('uniao da piedade')) return 'uniao_da_piedade';
  if (n.includes('acadêmicos do engenho de dentro') || n.includes('academicos do engenho de dentro')) return 'academicos_do_engenho_de_dentro';
  if (n.includes('acadêmicos de bonsucesso') || n.includes('academicos de bonsucesso')) return 'academicos_de_bonsucesso';
  if (n.includes('união do jacarezinho') || n.includes('uniao do jacarezinho')) return 'uniao_do_jacarezinho';
  if (n.includes('morro azul')) return 'unidos_do_morro_azul';
  if (n.includes('paz, música e alegria') || n.includes('paz musica e alegria')) return 'paz_musica_e_alegria';
  if (n.includes('bangay')) return 'bangay';
  if (n.includes('império ricardense') || n.includes('imperio ricardense')) return 'imperio_ricardense';
  if (n.includes('gato de bonsucesso')) return 'gato_de_bonsucesso';
  if (n.includes('império de brás de pina') || n.includes('imperio de bras de pina')) return 'imperio_bras_de_pina';
  if (n.includes('leão de quintino') || n.includes('leao de quintino') || n.includes('leão da zona oeste') || n.includes('leao da zona oeste')) return 'leao_zona_oeste';
  if (n.includes('acadêmicos do recreio') || n.includes('academicos do recreio')) return 'academicos_do_recreio';
  if (n.includes('guerreiros tricolores')) return 'guerreiros_tricolores';
  if (n.includes('turma da paz')) return 'tpm_madureira';
  if (n.includes('unidos do cabral')) return 'unidos_do_cabral';
  if (n.includes('império de petrópolis') || n.includes('imperio de petropolis')) return 'imperio_petropolis';
  if (n.includes('vilar carioca')) return 'uniao_do_vilar_carioca';
  if (n.includes('unidos do anil')) return 'unidos_anil';
  if (n.includes('canários') || n.includes('canarios') || n.includes('laranjeiras')) return 'canarios_laranjeiras';
  if (n.includes('acadêmicos de madureira') || n.includes('academicos de madureira')) return 'academicos_de_madureira';
  if (n.includes('império da resistência') || n.includes('imperio da resistencia')) return 'imperio_da_resistencia';
  if (n.includes('casa de malandro')) return 'casa_de_malandro';
  if (n.includes('valqueire')) return 'unidos_do_valqueire';
  if (n.includes('império do vale') || n.includes('imperio do vale')) return 'imperio_do_vale';
  if (n.includes('delírio da zona oeste') || n.includes('delirio da zona oeste')) return 'delirio_da_zona_oeste';
  if (n.includes('américa samba e paixão') || n.includes('america samba e paixao')) return 'america_samba_e_paixao';
  if (n.includes('acadêmicos do anil') || n.includes('academicos do anil')) return 'academicos_do_anil';
  if (n.includes('colibri')) return 'colibri_de_mesquita';
  if (n.includes('império da rainha') || n.includes('imperio da rainha') || n.includes('coroa imperial')) return 'imperio_da_rainha';
  if (n.includes('capadócia') || n.includes('capadocia')) return 'guardioes_da_capadocia';
  if (n.includes('império da zona norte') || n.includes('imperio da zona norte')) return 'imperio_da_zona_norte';
  if (n.includes('camisa 10')) return 'camisa_10';
  if (n.includes('rio minas')) return 'uniao_rio_minas';
  if (n.includes('insulana')) return 'nacao_insulana';
  if (n.includes('matriz de são joão') || n.includes('matriz de sao joao')) return 'matriz_de_sao_joao';
  if (n.includes('império da zona oeste') || n.includes('imperio da zona oeste')) return 'imperio_da_zona_oeste';
  if (n.includes('alvorada')) return 'paraiso_da_alvorada';
  if (n.includes('valéria') || n.includes('valeria')) return 'unidos_do_valeria';
  if (n.includes('guaratiba')) return 'uniao_de_guaratiba';
  if (n.includes('nação rubro') || n.includes('nacao rubro')) return 'nacao_rubro_negra';
  if (n.includes('unidos de queimados') || n.includes('queimados')) return 'unidos_de_queimados';
  if (n.includes('guerreiros de jacarepaguá') || n.includes('guerreiros de jacarepagua')) return 'guerreiros_de_jacarepagua';
  if (n.includes('embalo do engenho novo') || n.includes('embalo')) return 'embalo_do_engenho_novo';
  if (n.includes('chora na rampa')) return 'chora_na_rampa';
  if (n.includes('acadêmicos de pilares') || n.includes('academicos de pilares')) return 'academicos_de_pilares';
  if (n.includes('três corações') || n.includes('tres coracoes')) return 'unidos_de_tres_coracoes';
  if (n.includes('cinelândia') || n.includes('cinelandia')) return 'bohemios_da_cinelandia';
  if (n.includes('samba é nosso') || n.includes('samba e nosso')) return 'samba_e_nosso';
  if (n.includes('sacramento')) return 'unidos_do_sacramento';
  return '';
}

/**
 * Retorna o título oficial do enredo de uma escola em um carnaval histórico específico,
 * considerando tanto os anos catalogados quanto os enredos utilizados durante o save.
 */
export function getHistoricalEnredo(
  year: number,
  schoolId?: string,
  schoolName?: string,
  schoolObj?: School,
  inGameHistory?: YearHistory[]
): string | undefined {
  const key = normalizeId(schoolId, schoolName);
  const canonKey = normalizeCanonicalSchoolId(schoolId, schoolName);

  // Isolamento estrito: Império de Jacarepaguá é uma escola diferente da União de Jacarepaguá
  const isImperioDeJacarepaguaTarget =
    key === 'imperio_de_jacarepagua' ||
    schoolId === 'imperio_de_jacarepagua' ||
    canonKey === 'imperio_de_jacarepagua' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('império de jacarepaguá') ||
        schoolName.toLowerCase().includes('imperio de jacarepagua') ||
        schoolName.toLowerCase().includes('império da jacarepaguá') ||
        schoolName.toLowerCase().includes('imperio da jacarepagua')));

  if (isImperioDeJacarepaguaTarget) {
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['imperio_de_jacarepagua'] || yrRecs['imperio_da_jacarepagua'];
      if (enredo) return enredo;
    }
    if (inGameHistory && inGameHistory.length > 0) {
      const histYear = inGameHistory.find((h) => h.year === year);
      if (histYear?.schoolEnredos) {
        const match = histYear.schoolEnredos['imperio_de_jacarepagua'] || histYear.schoolEnredos['imperio_da_jacarepagua'];
        if (match) return match;
      }
    }
    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      const match = schoolObj.enredoHistory.find((h) => h.year === year);
      if (match?.enredo) return match.enredo;
    }
    return undefined;
  }

  // Isolamento estrito: União do Jacarezinho (participante de 1965, inativa) é distinta da Unidos do Jacarezinho (fundada em 1966)
  const isUniaoDoJacarezinhoTarget =
    key === 'uniao_do_jacarezinho' ||
    schoolId === 'uniao_do_jacarezinho' ||
    canonKey === 'uniao_do_jacarezinho' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('união do jacarezinho') ||
        schoolName.toLowerCase().includes('uniao do jacarezinho')));

  if (isUniaoDoJacarezinhoTarget) {
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['uniao_do_jacarezinho'];
      if (enredo) return enredo;
    }
    if (inGameHistory && inGameHistory.length > 0) {
      const histYear = inGameHistory.find((h) => h.year === year);
      if (histYear?.schoolEnredos) {
        const match = histYear.schoolEnredos['uniao_do_jacarezinho'];
        if (match) return match;
      }
    }
    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      const match = schoolObj.enredoHistory.find((h) => h.year === year);
      if (match?.enredo) return match.enredo;
    }
    return undefined;
  }

  // Isolamento estrito: Unidos do Tuiuti (fundada em 1940, azul e branco, inativa) é distinta da Paraíso do Tuiuti (fundada em 1954, azul e amarelo)
  const isUnidosDoTuiutiTarget =
    key === 'unidos_do_tuiuti' ||
    schoolId === 'unidos_do_tuiuti' ||
    canonKey === 'unidos_do_tuiuti' ||
    (schoolName && schoolName.toLowerCase().includes('unidos do tuiuti'));

  if (isUnidosDoTuiutiTarget) {
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['unidos_do_tuiuti'];
      if (enredo) return enredo;
    }
    if (inGameHistory && inGameHistory.length > 0) {
      const histYear = inGameHistory.find((h) => h.year === year);
      if (histYear?.schoolEnredos) {
        const match = histYear.schoolEnredos['unidos_do_tuiuti'];
        if (match) return match;
      }
    }
    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      const match = schoolObj.enredoHistory.find((h) => h.year === year);
      if (match?.enredo) return match.enredo;
    }
    return undefined;
  }

  // Paraíso do Tuiuti só desfilou a partir de 1954/1955 e nunca herda enredos da Unidos do Tuiuti ou Escola de Samba Tuiuti
  const isEscolaTuiutiTarget =
    key === 'escola_tuiuti' ||
    schoolId === 'escola_tuiuti' ||
    canonKey === 'escola_tuiuti';

  const isParaisoDoTuiutiTarget =
    (key === 'tuiuti' || key === 'paraiso_do_tuiuti' || schoolId === 'tuiuti' || schoolId === 'paraiso_do_tuiuti' || canonKey === 'tuiuti') &&
    !isUnidosDoTuiutiTarget &&
    !isEscolaTuiutiTarget;

  if (isParaisoDoTuiutiTarget && year < 1954) {
    return undefined;
  }

  // Isolamento estrito: Azul e Branco do Salgueiro vs Acadêmicos do Salgueiro
  const isAzulEBrancoSalgueiroTarget =
    key === 'azul_e_branco_salgueiro' ||
    schoolId === 'azul_e_branco_salgueiro' ||
    canonKey === 'azul_e_branco_salgueiro' ||
    (schoolName &&
      schoolName.toLowerCase().includes('azul e branco') &&
      schoolName.toLowerCase().includes('salgueiro'));

  if (isAzulEBrancoSalgueiroTarget) {
    if (year > 1953) return undefined;
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['azul_e_branco_salgueiro'];
      if (enredo) return enredo;
    }
    return undefined;
  }

  // Isolamento estrito: A.R.E.S. Unidos do Salgueiro (Salgueiro de São Gonçalo, fundada em 2004)
  const isSalgueiroSaoGoncaloTarget =
    key === 'salgueiro_de_sao_goncalo' ||
    schoolId === 'salgueiro_de_sao_goncalo' ||
    canonKey === 'salgueiro_de_sao_goncalo' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('salgueiro de são gonçalo') ||
        schoolName.toLowerCase().includes('salgueiro de sao goncalo')));

  if (isSalgueiroSaoGoncaloTarget) {
    if (year < 2004) return undefined;
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['salgueiro_de_sao_goncalo'];
      if (enredo) return enredo;
    }
    return undefined;
  }

  // Acadêmicos do Salgueiro (fundada em 1953, primeiro desfile em 1954): nunca herda enredos anteriores a 1954
  const isSalgueiroTarget =
    (key === 'salgueiro' || schoolId === 'salgueiro' || canonKey === 'salgueiro' || (schoolName && schoolName.toLowerCase().includes('salgueiro'))) &&
    !isAzulEBrancoSalgueiroTarget &&
    !isSalgueiroSaoGoncaloTarget &&
    key !== 'unidos_do_salgueiro' &&
    schoolId !== 'unidos_do_salgueiro' &&
    canonKey !== 'unidos_do_salgueiro' &&
    !(schoolName && schoolName.toLowerCase().includes('unidos do salgueiro'));

  if (isSalgueiroTarget && year < 1954) {
    return undefined;
  }

  // Isolamento estrito: Em Cima da Hora do Catumbi (inativa, Catumbi) vs Em Cima da Hora de Cavalcanti (fundada em 1958)
  const isCatumbiTarget =
    key === 'em_cima_da_hora_catumbi' ||
    schoolId === 'em_cima_da_hora_catumbi' ||
    canonKey === 'em_cima_da_hora_catumbi' ||
    (schoolName &&
      schoolName.toLowerCase().includes('cima da hora') &&
      schoolName.toLowerCase().includes('catumbi'));

  if (isCatumbiTarget) {
    const yrRecs = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yrRecs) {
      const enredo = yrRecs['em_cima_da_hora_catumbi'];
      if (enredo) return enredo;
    }
    return undefined;
  }

  const isEmCimaDaHoraCavalcantiTarget =
    (key === 'em_cima_da_hora' || schoolId === 'em_cima_da_hora' || canonKey === 'em_cima_da_hora' || (schoolName && schoolName.toLowerCase().includes('cima da hora'))) &&
    !isCatumbiTarget;

  if (isEmCimaDaHoraCavalcantiTarget && year < 1958) {
    return undefined;
  }

  // 1. Para todos os carnavais oficiais já catalogados (1932 a 2026),
  // o Catálogo Oficial Canônico é soberano e autoritativo em 100% dos locais
  if (year <= 2026) {
    if (year === 2026) {
      const canonical = getCanonical2026Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2024) {
      const canonical = getCanonical2024Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2023) {
      const canonical = getCanonical2023Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2022) {
      const canonical = getCanonical2022Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2020) {
      const canonical = getCanonical2020Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2019) {
      const canonical = getCanonical2019Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2018) {
      const canonical = getCanonical2018Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2017) {
      const canonical = getCanonical2017Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }
    if (year === 2016) {
      const canonical = getCanonical2016Enredo(schoolId, schoolName);
      if (canonical?.title) return canonical.title;
    }

    const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[year];
    if (yearRecords) {
      if (key && yearRecords[key]) return yearRecords[key];
      if (canonKey && yearRecords[canonKey]) return yearRecords[canonKey];
      if (schoolId && yearRecords[schoolId]) return yearRecords[schoolId];
      if (schoolName && yearRecords[schoolName.toLowerCase()]) return yearRecords[schoolName.toLowerCase()];
    }
  }

  // Helper para buscar enredo em um YearHistory (tanto nos standings quanto em schoolEnredos)
  // com tolerância a prefixos (G.R.E.S.), acentos, caixa e apelidos/nomes curtos
  const normKey = (v?: string): string =>
    (v || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/^(g\.?r\.?e\.?s\.?|g\.?r\.?b\.?c\.?|s\.?r\.?e\.?s\.?)\s+/i, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

  const resolveInGameYearEnredo = (histYear?: YearHistory): string | undefined => {
    if (!histYear) return undefined;
    const candidateKeys = new Set<string>(
      [schoolId, schoolName, schoolObj?.id, schoolObj?.name, schoolObj?.shortName, key, canonKey]
        .filter((v): v is string => Boolean(v && v.trim()))
        .map((v) => normKey(v))
    );

    // 2a. Verifica o campo direto `enredo` nos standings gravados de todas as 5 divisões
    const allStandings = [
      ...(histYear.especialStandings || []),
      ...(histYear.ouroStandings || []),
      ...(histYear.prataStandings || []),
      ...(histYear.bronzeStandings || []),
      ...(histYear.avaliacaoStandings || [])
    ];
    for (const st of allStandings) {
      if (!st.enredo) continue;
      if (
        (schoolId && st.schoolId === schoolId) ||
        (schoolObj?.id && st.schoolId === schoolObj.id) ||
        (st.schoolId && candidateKeys.has(normKey(st.schoolId))) ||
        (st.schoolName && candidateKeys.has(normKey(st.schoolName)))
      ) {
        return st.enredo;
      }
    }

    // 2b. Verifica no mapa schoolEnredos por correspondência exata ou normalizada
    if (histYear.schoolEnredos) {
      const directMatch =
        (schoolId && histYear.schoolEnredos[schoolId]) ||
        (schoolObj?.id && histYear.schoolEnredos[schoolObj.id]) ||
        (schoolName && histYear.schoolEnredos[schoolName]) ||
        (schoolObj?.name && histYear.schoolEnredos[schoolObj.name]) ||
        (schoolObj?.shortName && histYear.schoolEnredos[schoolObj.shortName]) ||
        (key && histYear.schoolEnredos[key]) ||
        (canonKey && histYear.schoolEnredos[canonKey]);
      if (directMatch) return directMatch;

      for (const [k, v] of Object.entries(histYear.schoolEnredos)) {
        if (v && candidateKeys.has(normKey(k))) {
          return v;
        }
      }
    }
    return undefined;
  };

  // 2. Para temporadas simuladas in-game (anos > 2026), verifica no inGameHistory do save
  if (inGameHistory && inGameHistory.length > 0) {
    const histYear = inGameHistory.find((h) => h.year === year);
    const match = resolveInGameYearEnredo(histYear);
    if (match) return match;
  }

  // 3. Temporada atual em andamento no save (apenas se escola estiver ativa)
  if (schoolObj?.currentEnredo?.title && !schoolObj.isInactive && !(schoolObj as any).inactive) {
    const activeYr = (schoolObj as any).currentYear || 2026;
    if (year === activeYr && year > 2026) {
      return schoolObj.currentEnredo.title;
    }
  }

  // 4. Histórico gravado na própria agremiação no save
  if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
    const match = schoolObj.enredoHistory.find((h) => h.year === year);
    if (match?.enredo) return match.enredo;
  }

  // 5. Fallback geral no catálogo
  const fallbackRecords = HISTORICAL_ENREDOS_BY_YEAR[year];
  if (fallbackRecords) {
    if (key && fallbackRecords[key]) return fallbackRecords[key];
    if (canonKey && fallbackRecords[canonKey]) return fallbackRecords[canonKey];
    if (schoolId && fallbackRecords[schoolId]) return fallbackRecords[schoolId];
  }

  return undefined;
}

/**
 * Retorna todos os enredos históricos de uma escola em ordem decrescente de ano,
 * combinando os registros históricos oficiais com os enredos usados no save.
 */
export function getSchoolHistoricalEnredosList(
  schoolId: string,
  schoolName?: string,
  schoolObj?: School,
  inGameHistory?: YearHistory[],
  currentYear?: number
): { year: number; enredo: string }[] {
  const key = normalizeId(schoolId, schoolName);
  const canonKey = normalizeCanonicalSchoolId(schoolId, schoolName);

  // Distinção fundamental: G.R.E.S. Grande Rio antiga (1971-1988, extinta antes da fundação da Acadêmicos do Grande Rio)
  // Seu catálogo compreende estritamente anos anteriores a 1989 (ex: 1977: "Os precursores"),
  // garantindo de forma absoluta que nunca exiba os enredos da atual Acadêmicos do Grande Rio (1990 em diante).
  const isOldGrandeRio =
    key === 'grande_rio_antiga' ||
    key === 'grande_rio_duque_de_caxias' ||
    schoolId === 'grande_rio_antiga' ||
    schoolId === 'grande_rio_duque_de_caxias' ||
    canonKey === 'grande_rio_antiga' ||
    canonKey === 'grande_rio_duque_de_caxias' ||
    (schoolName &&
      schoolName.toLowerCase().includes('grande rio') &&
      !schoolName.toLowerCase().includes('acadêmicos') &&
      !schoolName.toLowerCase().includes('academicos') &&
      schoolId !== 'grande_rio');

  if (isOldGrandeRio) {
    const oldEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      if (yr <= 1988) {
        const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
        if (yearRecords) {
          const enredo =
            yearRecords['grande_rio_duque_de_caxias'] ||
            yearRecords['grande_rio_antiga'] ||
            yearRecords['gres_grande_rio'] ||
            yearRecords[schoolId] ||
            (schoolName && yearRecords[schoolName.toLowerCase()]);
          if (enredo) {
            oldEnredos.push({ year: yr, enredo });
          }
        }
      }
    });

    return oldEnredos;
  }

  // Foliões de Botafogo (fundada em 1950, inativa): agremiação histórica independente e sem vínculo com a Botafogo Samba Clube (fundada em 2018).
  // Seu histórico catalogado compreende exclusivamente seus desfiles oficiais históricos (ex: 1977 "O cortiço", 1976 "Festa do Bonfim") e jamais enredos da Botafogo Samba Clube.
  const isFolioesDeBotafogo =
    key === 'folioes_de_botafogo' ||
    key === 'folioes' ||
    schoolId === 'folioes_de_botafogo' ||
    schoolId === 'folioes' ||
    canonKey === 'folioes_de_botafogo' ||
    (schoolName && (schoolName.toLowerCase().includes('foliões') || schoolName.toLowerCase().includes('folioes')));

  if (isFolioesDeBotafogo) {
    const folioesEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      if (yr < 2018) {
        const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
        if (yearRecords) {
          const enredo =
            yearRecords['folioes_de_botafogo'] ||
            yearRecords['folioes'] ||
            yearRecords[schoolId] ||
            (schoolName && yearRecords[schoolName.toLowerCase()]);
          if (enredo) {
            folioesEnredos.push({ year: yr, enredo });
          }
        }
      }
    });

    return folioesEnredos;
  }

  // Império de Jacarepaguá (fundada na década de 1950, inativa): agremiação histórica independente e sem vínculo com a União de Jacarepaguá.
  // Seu histórico catalogado compreende estritamente suas próprias participações oficiais (ex: 1956: "Indígenas do Brasil"),
  // garantindo de forma absoluta que NUNCA herde ou exiba os enredos da União de Jacarepaguá.
  const isImperioDeJacarepagua =
    key === 'imperio_de_jacarepagua' ||
    schoolId === 'imperio_de_jacarepagua' ||
    canonKey === 'imperio_de_jacarepagua' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('império de jacarepaguá') ||
        schoolName.toLowerCase().includes('imperio de jacarepagua') ||
        schoolName.toLowerCase().includes('império da jacarepaguá') ||
        schoolName.toLowerCase().includes('imperio da jacarepagua')));

  if (isImperioDeJacarepagua) {
    const imperioJacarepaguaEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo =
          yearRecords['imperio_de_jacarepagua'] ||
          yearRecords['imperio_da_jacarepagua'];
        if (enredo) {
          imperioJacarepaguaEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && (h.schoolEnredos['imperio_de_jacarepagua'] || h.schoolEnredos['imperio_da_jacarepagua'])) {
          const match = h.schoolEnredos['imperio_de_jacarepagua'] || h.schoolEnredos['imperio_da_jacarepagua'];
          if (match && !imperioJacarepaguaEnredos.some((e) => e.year === h.year)) {
            imperioJacarepaguaEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !imperioJacarepaguaEnredos.some((e) => e.year === item.year)) {
          imperioJacarepaguaEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return imperioJacarepaguaEnredos.sort((a, b) => b.year - a.year);
  }

  // Unidos do Tuiuti (fundada em 1940, azul e branco, inativa): agremiação histórica independente e sem vínculo com a Paraíso do Tuiuti (fundada em 1954).
  // Seu histórico catalogado compreende estritamente suas próprias participações oficiais históricas (ex: 1941, 1942, 1945, 1946, 1947, 1948, 1954),
  // garantindo de forma absoluta que NUNCA herde ou exiba os enredos da Paraíso do Tuiuti.
  const isUnidosDoTuiuti =
    key === 'unidos_do_tuiuti' ||
    schoolId === 'unidos_do_tuiuti' ||
    canonKey === 'unidos_do_tuiuti' ||
    (schoolName && schoolName.toLowerCase().includes('unidos do tuiuti'));

  if (isUnidosDoTuiuti) {
    const unidosTuiutiEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['unidos_do_tuiuti'];
        if (enredo) {
          unidosTuiutiEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['unidos_do_tuiuti']) {
          const match = h.schoolEnredos['unidos_do_tuiuti'];
          if (match && !unidosTuiutiEnredos.some((e) => e.year === h.year)) {
            unidosTuiutiEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !unidosTuiutiEnredos.some((e) => e.year === item.year)) {
          unidosTuiutiEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return unidosTuiutiEnredos.sort((a, b) => b.year - a.year);
  }

  // União da Mocidade (inativa): agremiação histórica independente e sem vínculo com a Mocidade Independente de Padre Miguel.
  // Seu histórico catalogado compreende estritamente suas próprias participações oficiais históricas (ex: 1950, 1951, etc.),
  // garantindo de forma absoluta que NUNCA herde ou exiba os enredos da Mocidade Independente nem de outras escolas.
  const isUniaoDaMocidade =
    key === 'uniao_da_mocidade' ||
    schoolId === 'uniao_da_mocidade' ||
    canonKey === 'uniao_da_mocidade' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('união da mocidade') || schoolName.toLowerCase().includes('uniao da mocidade')));

  if (isUniaoDaMocidade) {
    const uniaoMocidadeEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['uniao_da_mocidade'];
        if (enredo) {
          uniaoMocidadeEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['uniao_da_mocidade']) {
          const match = h.schoolEnredos['uniao_da_mocidade'];
          if (match && !uniaoMocidadeEnredos.some((e) => e.year === h.year)) {
            uniaoMocidadeEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !uniaoMocidadeEnredos.some((e) => e.year === item.year)) {
          uniaoMocidadeEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return uniaoMocidadeEnredos.sort((a, b) => b.year - a.year);
  }

  // Unidos da Mocidade (inativa): agremiação histórica participante da Série Ouro em 1952.
  // Seu histórico catalogado compreende estritamente suas próprias participações oficiais históricas (ex: 1952: "Uma homenagem à imprensa"),
  // garantindo de forma absoluta que NUNCA herde ou exiba os enredos da Mocidade Independente nem de outras escolas.
  const isUnidosDaMocidade =
    key === 'unidos_da_mocidade' ||
    schoolId === 'unidos_da_mocidade' ||
    canonKey === 'unidos_da_mocidade' ||
    (schoolName && schoolName.toLowerCase().includes('unidos da mocidade'));

  if (isUnidosDaMocidade) {
    const unidosMocidadeEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['unidos_da_mocidade'];
        if (enredo) {
          unidosMocidadeEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['unidos_da_mocidade']) {
          const match = h.schoolEnredos['unidos_da_mocidade'];
          if (match && !unidosMocidadeEnredos.some((e) => e.year === h.year)) {
            unidosMocidadeEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !unidosMocidadeEnredos.some((e) => e.year === item.year)) {
          unidosMocidadeEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return unidosMocidadeEnredos.sort((a, b) => b.year - a.year);
  }

  // Recreio da Mocidade (inativa): agremiação histórica participante da Série Ouro em 1953.
  const isRecreioDaMocidade =
    key === 'recreio_da_mocidade' ||
    schoolId === 'recreio_da_mocidade' ||
    canonKey === 'recreio_da_mocidade' ||
    (schoolName && schoolName.toLowerCase().includes('recreio da mocidade'));

  if (isRecreioDaMocidade) {
    const recreioMocidadeEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['recreio_da_mocidade'];
        if (enredo) {
          recreioMocidadeEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['recreio_da_mocidade']) {
          const match = h.schoolEnredos['recreio_da_mocidade'];
          if (match && !recreioMocidadeEnredos.some((e) => e.year === h.year)) {
            recreioMocidadeEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !recreioMocidadeEnredos.some((e) => e.year === item.year)) {
          recreioMocidadeEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return recreioMocidadeEnredos.sort((a, b) => b.year - a.year);
  }

  // Azul e Branco do Salgueiro (inativa): agremiação histórica independente do Morro do Salgueiro (desfilou até 1953).
  // Não herda nem compartilha histórico com a Acadêmicos do Salgueiro (fundada em 1953, primeiro desfile em 1954).
  const isAzulEBrancoSalgueiro =
    key === 'azul_e_branco_salgueiro' ||
    schoolId === 'azul_e_branco_salgueiro' ||
    canonKey === 'azul_e_branco_salgueiro' ||
    (schoolName &&
      schoolName.toLowerCase().includes('azul e branco') &&
      schoolName.toLowerCase().includes('salgueiro'));

  if (isAzulEBrancoSalgueiro) {
    const azulEBrancoEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      if (yr <= 1953) {
        const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
        if (yearRecords) {
          const enredo = yearRecords['azul_e_branco_salgueiro'];
          if (enredo) {
            azulEBrancoEnredos.push({ year: yr, enredo });
          }
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['azul_e_branco_salgueiro']) {
          const match = h.schoolEnredos['azul_e_branco_salgueiro'];
          if (match && !azulEBrancoEnredos.some((e) => e.year === h.year)) {
            azulEBrancoEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !azulEBrancoEnredos.some((e) => e.year === item.year)) {
          azulEBrancoEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return azulEBrancoEnredos.sort((a, b) => b.year - a.year);
  }

  // Em Cima da Hora do Catumbi (inativa): agremiação histórica independente do Catumbi e sem qualquer vínculo com o G.R.E.S. Em Cima da Hora de Cavalcanti (fundada em 1958).
  const isEmCimaDaHoraDoCatumbi =
    key === 'em_cima_da_hora_catumbi' ||
    schoolId === 'em_cima_da_hora_catumbi' ||
    canonKey === 'em_cima_da_hora_catumbi' ||
    (schoolName &&
      schoolName.toLowerCase().includes('cima da hora') &&
      schoolName.toLowerCase().includes('catumbi'));

  if (isEmCimaDaHoraDoCatumbi) {
    const catumbiEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['em_cima_da_hora_catumbi'];
        if (enredo) {
          catumbiEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['em_cima_da_hora_catumbi']) {
          const match = h.schoolEnredos['em_cima_da_hora_catumbi'];
          if (match && !catumbiEnredos.some((e) => e.year === h.year)) {
            catumbiEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !catumbiEnredos.some((e) => e.year === item.year)) {
          catumbiEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return catumbiEnredos.sort((a, b) => b.year - a.year);
  }

  // União do Jacarezinho (inativa, 1965): agremiação histórica independente e sem vínculo com a Unidos do Jacarezinho (fundada em 1966).
  const isUniaoDoJacarezinho =
    key === 'uniao_do_jacarezinho' ||
    schoolId === 'uniao_do_jacarezinho' ||
    canonKey === 'uniao_do_jacarezinho' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('união do jacarezinho') ||
        schoolName.toLowerCase().includes('uniao do jacarezinho')));

  if (isUniaoDoJacarezinho) {
    const uniaoJacarezinhoEnredos: { year: number; enredo: string }[] = [];
    const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR)
      .map(Number)
      .sort((a, b) => b - a);

    years.forEach((yr) => {
      const yearRecords = HISTORICAL_ENREDOS_BY_YEAR[yr];
      if (yearRecords) {
        const enredo = yearRecords['uniao_do_jacarezinho'];
        if (enredo) {
          uniaoJacarezinhoEnredos.push({ year: yr, enredo });
        }
      }
    });

    if (inGameHistory && inGameHistory.length > 0) {
      inGameHistory.forEach((h) => {
        if (h.schoolEnredos && h.schoolEnredos['uniao_do_jacarezinho']) {
          const match = h.schoolEnredos['uniao_do_jacarezinho'];
          if (match && !uniaoJacarezinhoEnredos.some((e) => e.year === h.year)) {
            uniaoJacarezinhoEnredos.push({ year: h.year, enredo: match });
          }
        }
      });
    }

    if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
      schoolObj.enredoHistory.forEach((item) => {
        if (item.year && item.enredo && !uniaoJacarezinhoEnredos.some((e) => e.year === item.year)) {
          uniaoJacarezinhoEnredos.push({ year: item.year, enredo: item.enredo });
        }
      });
    }

    return uniaoJacarezinhoEnredos.sort((a, b) => b.year - a.year);
  }

  const isEscolaTuiuti =
    key === 'escola_tuiuti' ||
    schoolId === 'escola_tuiuti' ||
    canonKey === 'escola_tuiuti';

  const isParaisoDoTuiuti =
    (key === 'tuiuti' || key === 'paraiso_do_tuiuti' || schoolId === 'tuiuti' || schoolId === 'paraiso_do_tuiuti' || canonKey === 'tuiuti') &&
    !isUnidosDoTuiuti &&
    !isEscolaTuiuti;

  const isSalgueiroSaoGoncalo =
    key === 'salgueiro_de_sao_goncalo' ||
    schoolId === 'salgueiro_de_sao_goncalo' ||
    canonKey === 'salgueiro_de_sao_goncalo' ||
    (schoolName &&
      (schoolName.toLowerCase().includes('salgueiro de são gonçalo') ||
        schoolName.toLowerCase().includes('salgueiro de sao goncalo')));

  const isSalgueiro =
    (key === 'salgueiro' || schoolId === 'salgueiro' || canonKey === 'salgueiro' || (schoolName && schoolName.toLowerCase().includes('salgueiro'))) &&
    !isAzulEBrancoSalgueiro &&
    !isSalgueiroSaoGoncalo &&
    key !== 'unidos_do_salgueiro' &&
    schoolId !== 'unidos_do_salgueiro' &&
    canonKey !== 'unidos_do_salgueiro' &&
    !(schoolName && schoolName.toLowerCase().includes('unidos do salgueiro'));

  const isEmCimaDaHoraCavalcanti =
    (key === 'em_cima_da_hora' || schoolId === 'em_cima_da_hora' || canonKey === 'em_cima_da_hora' || (schoolName && schoolName.toLowerCase().includes('cima da hora'))) &&
    !isEmCimaDaHoraDoCatumbi;

  const enredosMap = new Map<number, string>();

  // 1. Catálogo histórico oficial (1932 a 2026)
  const years = Object.keys(HISTORICAL_ENREDOS_BY_YEAR).map(Number).sort((a, b) => b - a);
  years.forEach((yr) => {
    if (isParaisoDoTuiuti && yr < 1954) {
      return;
    }
    if (isSalgueiro && yr < 1954) {
      return;
    }
    if (isEmCimaDaHoraCavalcanti && yr < 1958) {
      return;
    }
    let enredo = HISTORICAL_ENREDOS_BY_YEAR[yr]?.[key];
    if (!enredo && canonKey) {
      enredo = HISTORICAL_ENREDOS_BY_YEAR[yr]?.[canonKey];
    }
    if (!enredo && schoolId) {
      enredo = HISTORICAL_ENREDOS_BY_YEAR[yr]?.[schoolId];
    }
    if (!enredo && schoolName) {
      enredo = HISTORICAL_ENREDOS_BY_YEAR[yr]?.[schoolName.toLowerCase()];
    }
    if (enredo) {
      enredosMap.set(yr, enredo);
    }
  });

  // Garante que o enredo canônico oficial de 2026 seja registrado de forma autoritativa
  const can2026 = getCanonical2026Enredo(schoolId, schoolName);
  if (can2026?.title) {
    enredosMap.set(2026, can2026.title);
  }

  // Garante que o enredo canônico oficial de 2024 seja registrado de forma autoritativa
  const can2024 = getCanonical2024Enredo(schoolId, schoolName);
  if (can2024?.title) {
    enredosMap.set(2024, can2024.title);
  }

  // Garante que o enredo canônico oficial de 2023 seja registrado de forma autoritativa
  const can2023 = getCanonical2023Enredo(schoolId, schoolName);
  if (can2023?.title) {
    enredosMap.set(2023, can2023.title);
  }

  // Garante que o enredo canônico oficial de 2022 seja registrado de forma autoritativa
  const can2022 = getCanonical2022Enredo(schoolId, schoolName);
  if (can2022?.title) {
    enredosMap.set(2022, can2022.title);
  }

  // Garante que o enredo canônico oficial de 2020 seja registrado de forma autoritativa
  const can2020 = getCanonical2020Enredo(schoolId, schoolName);
  if (can2020?.title) {
    enredosMap.set(2020, can2020.title);
  }

  // Garante que o enredo canônico oficial de 2019 seja registrado de forma autoritativa
  const can2019 = getCanonical2019Enredo(schoolId, schoolName);
  if (can2019?.title) {
    enredosMap.set(2019, can2019.title);
  }

  // Garante que o enredo canônico oficial de 2018 seja registrado de forma autoritativa
  const can2018 = getCanonical2018Enredo(schoolId, schoolName);
  if (can2018?.title) {
    enredosMap.set(2018, can2018.title);
  }

  // Garante que o enredo canônico oficial de 2017 seja registrado de forma autoritativa
  const can2017 = getCanonical2017Enredo(schoolId, schoolName);
  if (can2017?.title) {
    enredosMap.set(2017, can2017.title);
  }

  // Garante que o enredo canônico oficial de 2016 seja registrado de forma autoritativa
  const can2016 = getCanonical2016Enredo(schoolId, schoolName);
  if (can2016?.title) {
    enredosMap.set(2016, can2016.title);
  }

  // 2. Histórico de enredos gravado no save (inGameHistory para anos > 2026 ou sem registro)
  if (inGameHistory && inGameHistory.length > 0) {
    const normKey = (v?: string): string =>
      (v || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/^(g\.?r\.?e\.?s\.?|g\.?r\.?b\.?c\.?|s\.?r\.?e\.?s\.?)\s+/i, '')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');

    const candidateKeys = new Set<string>(
      [schoolId, schoolName, schoolObj?.id, schoolObj?.name, schoolObj?.shortName, key, canonKey]
        .filter((v): v is string => Boolean(v && v.trim()))
        .map((v) => normKey(v))
    );

    inGameHistory.forEach((h) => {
      let found: string | undefined;

      // 2a. Busca primeiro nos standings daquela temporada (todas as 5 divisões)
      const allStandings = [
        ...(h.especialStandings || []),
        ...(h.ouroStandings || []),
        ...(h.prataStandings || []),
        ...(h.bronzeStandings || []),
        ...(h.avaliacaoStandings || [])
      ];
      for (const st of allStandings) {
        if (!st.enredo) continue;
        if (
          (schoolId && st.schoolId === schoolId) ||
          (schoolObj?.id && st.schoolId === schoolObj.id) ||
          (st.schoolId && candidateKeys.has(normKey(st.schoolId))) ||
          (st.schoolName && candidateKeys.has(normKey(st.schoolName)))
        ) {
          found = st.enredo;
          break;
        }
      }

      // 2b. Busca no mapa schoolEnredos por correspondência exata ou normalizada
      if (!found && h.schoolEnredos) {
        found =
          (schoolId && h.schoolEnredos[schoolId]) ||
          (schoolObj?.id && h.schoolEnredos[schoolObj.id]) ||
          (schoolName && h.schoolEnredos[schoolName]) ||
          (schoolObj?.name && h.schoolEnredos[schoolObj.name]) ||
          (schoolObj?.shortName && h.schoolEnredos[schoolObj.shortName]) ||
          (key && h.schoolEnredos[key]) ||
          (canonKey && h.schoolEnredos[canonKey]);

        if (!found) {
          for (const [k, v] of Object.entries(h.schoolEnredos)) {
            if (v && candidateKeys.has(normKey(k))) {
              found = v;
              break;
            }
          }
        }
      }

      if (found) {
        if (h.year > 2026 || !enredosMap.has(h.year)) {
          enredosMap.set(h.year, found);
        }
      }
    });
  }

  // 3. Histórico de enredos na própria agremiação no save
  if (schoolObj?.enredoHistory && schoolObj.enredoHistory.length > 0) {
    schoolObj.enredoHistory.forEach((item) => {
      if (item.year && item.enredo) {
        if (item.year > 2026 || !enredosMap.has(item.year)) {
          enredosMap.set(item.year, item.enredo);
        }
      }
    });
  }

  // 4. Enredo atual da escola na temporada em andamento (apenas se estiver ativa e para anos > 2026 ou sem registro)
  if (schoolObj?.currentEnredo?.title && !schoolObj.isInactive && !(schoolObj as any).inactive) {
    const activeYr = currentYear || (schoolObj as any).currentYear || 2027;
    if (activeYr > 2026 || !enredosMap.has(activeYr)) {
      enredosMap.set(activeYr, schoolObj.currentEnredo.title);
    }
  }

  // Se for a G.R.E.S. Grande Rio antiga (1955-1988, anterior à fundação da Acadêmicos do Grande Rio),
  // seu catálogo histórico compreende anos <= 1988, preservando também enredos futuros (> 2026) caso seja reativada no save!
  if (key === 'grande_rio_antiga' || schoolId === 'grande_rio_antiga' || canonKey === 'grande_rio_antiga') {
    return Array.from(enredosMap.entries())
      .filter(([yr]) => yr <= 1988 || yr > 2026)
      .map(([yr, enredo]) => ({ year: yr, enredo }))
      .sort((a, b) => b.year - a.year);
  }

  // Se for a Acadêmicos do Grande Rio atual (fundada em 22/09/1988),
  // seu histórico oficial compreende estritamente a partir de 1989.
  if (key === 'grande_rio' || schoolId === 'grande_rio' || canonKey === 'grande_rio') {
    return Array.from(enredosMap.entries())
      .filter(([yr]) => yr >= 1989)
      .map(([yr, enredo]) => ({ year: yr, enredo }))
      .sort((a, b) => b.year - a.year);
  }

  // Ordena decrescente por ano
  const result: { year: number; enredo: string }[] = [];
  Array.from(enredosMap.entries())
    .sort((a, b) => b[0] - a[0])
    .forEach(([yr, enredo]) => {
      result.push({ year: yr, enredo });
    });

  return result;
}
