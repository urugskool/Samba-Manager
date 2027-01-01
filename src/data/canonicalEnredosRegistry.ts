/**
 * REGISTRO CANÔNICO E AUTORITATIVO DE ENREDOS
 * 
 * Este arquivo é a fonte única da verdade para os títulos e dados oficiais dos enredos
 * do Carnaval Carioca, garantindo que todas as telas, tabelas, fichas e simulações
 * utilizem sempre os enredos originais corretos sem divergências.
 */

export interface CanonicalEnredoInfo {
  schoolId: string;
  title: string;
  themeType?: string;
  synopsis?: string;
}

export const CANONICAL_2027_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL (2027) — Enredos Oficiais
  marica: {
    schoolId: 'marica',
    title: 'Utopia Brasil: Darcy Ribeiro',
    themeType: 'Histórico & Cultural',
    synopsis: 'Homenagem ao antropólogo, educador e pensador Darcy Ribeiro, celebrando sua utopia de um Brasil plural, indígena, afro-brasileiro e soberano através da educação e da cultura popular.'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Zeneida: O Sopro do Pó de Louro',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A saga mística de Zeneida e o encanto ancestral do pó de louro, unindo a pajelança amazônica, as encantarias brasileiras e a força espiritual que sopra sobre a passarela.'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Ciata: a Mãe Preta do Samba',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A exaltação de Tia Ciata, matriarca da Pequena África e grande guardiã das rodas de samba, da religiosidade de matriz africana e da resistência cultural negra no Rio de Janeiro.'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Torto Arado – Sobre a terra há de viver sempre o mais forte',
    themeType: 'Literário & Social',
    synopsis: 'Inspirado na obra de Itamar Vieira Junior, o desfile retrata o sertão baiano, o jarê, a ancestralidade quilombola e a luta inquebrantável pela terra e pela liberdade.'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Latinamente Independente – Nosso norte é o Sul em Remanifesto',
    themeType: 'Cultural & Crítica Social',
    synopsis: 'Um manifesto poético e libertário pela identidade latino-americana, invertendo a bússola colonial para exaltar a arte, a resistência, os povos e os ritmos do Sul do mundo.'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'A Cabeça do Santo',
    themeType: 'Literário & Regional',
    synopsis: 'Baseado no romance de Socorro Acioli, narra a jornada mágica de Samuel no sertão cearense, onde as preces de amor e fé ecoam dentro da gigantesca cabeça oca de Santo Antônio.'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Laroyê Xica da Silva - A História por Trás da História',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'Uma releitura vigorosa e ancestral de Xica da Silva sob a força de Exu, rompendo mitos coloniais para revelar sua inteligência política, liderança negra e poder no Arraial do Tijuco.'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'A Memória do Rei e o Sumiço de Dona Júlia',
    themeType: 'Cultural & Musical',
    synopsis: 'Um mergulho poético nas memórias afetivas, no mistério e no universo encantado que atravessam a realeza popular e o desaparecimento simbólico de Dona Júlia na imaginação brasileira.'
  },
  portela: {
    schoolId: 'portela',
    title: 'Ao Mestre, com Carinho',
    themeType: 'Homenagem & Samba',
    synopsis: 'Homenagem emocionada a Mestre Monarco (Hildemar Diniz), baluarte eterno, compositor genial e líder histórico da Velha Guarda da Portela, celebrando sua poesia, sua elegância e o legado imortal do samba de Oswaldo Cruz e Madureira.'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'Griô',
    themeType: 'Afro-Brasileiro & Cultural',
    synopsis: 'Tributo aos griôs africanos e afro-brasileiros, guardiões sagrados da palavra cantada, da memória oral, dos tambores e das histórias que atravessam séculos mantendo viva a ancestralidade.'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Sankofa Tabon - Os retornados da Costa do Ouro e a Estrela Negra da Liberdade',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A travessia de retorno dos afro-brasileiros Tabon à Costa do Ouro (atual Gana), unindo o símbolo adinkra Sankofa e a Estrela Negra da Liberdade em um elo eterno entre Brasil e África.'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'Oyá por Nós',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A força tempestuosa dos ventos, raios e transformações de Oyá (Iansã), senhora guerreira que protege o povo, limpa os caminhos e sopra coragem sob o manto verde e rosa da Mangueira.'
  },

  // SÉRIE OURO (2027) — Enredos Oficiais
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Crialogia - Gambiarra à Brasileira',
    themeType: 'Cultural & Irreverente',
    synopsis: 'Uma exaltação bem-humorada e genial à criatividade popular brasileira — a arte da gambiarra, do improviso e das invenções cotidianas que transformam escassez em solução e poesia.'
  },
  jacarezinho: {
    schoolId: 'jacarezinho',
    title: 'Ajodún Oxumarê — O dia em que o arco-íris tocou a terra',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A festa sagrada de Oxumarê, o orixá do arco-íris, da renovação e da continuidade da vida, celebrando o instante mágico em que o céu e a terra se unem sob suas cores encantadas.'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Porto Kalunga',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A travessia atlântica pela grande Kalunga e o encontro ancestral nos portos que guardam a memória, a espiritualidade e a força civilizatória dos povos africanos no Brasil.'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'No bonde da alegria. Partiu! Vigário Geral',
    themeType: 'Cultural & Lúdico',
    synopsis: 'Um embarque irreverente e festivo no bonde da alegria carioca, cruzando trilhos de boemia, fantasia e leveza para celebrar o riso, o samba e o espírito vibrante de Vigário Geral.'
  },
  niteroi: {
    schoolId: 'niteroi',
    title: 'A Rosa do Impossível',
    themeType: 'Poético & Cultural',
    synopsis: 'Uma ode lírica e simbólica à flor que desabrocha contra todas as probabilidades, celebrando a esperança, a resiliência humana e a beleza capaz de vencer o impossível na passarela.'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Um “Amor” de Carnaval - Getúlio Marinho',
    themeType: 'Homenagem & Samba',
    synopsis: 'Homenagem ao pioneiro compositor, ator e sambista Getúlio Marinho, o "Amor", celebrando sua contribuição histórica para o samba carioca, o teatro de revista e a alegria dos antigos carnavais.'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Tybyras',
    themeType: 'Indígena & Histórico',
    synopsis: 'A memória e a resistência das dissidências indígenas conhecidas como Tybyras, resgatando narrativas originárias de corpo, coragem, espiritualidade e liberdade contra a violência colonial.'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'A Outra Ceia',
    themeType: 'Social & Poético',
    synopsis: 'Uma releitura crítica e humanista da mesa partilhada, dando lugar de honra aos invisibilizados, trabalhadores e sonhadores que sustentam o pão cotidiano nas periferias do Brasil.'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Daomé, a Esparta Negra das Agojiê',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A epopeia das lendárias guerreiras Agojiê do Reino do Daomé, exaltando a disciplina, a bravura, a liderança feminina negra e a herança ancestral que atravessou o Atlântico.'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Anarriê, Alavantu: O Grande Auto de Maracanaú!',
    themeType: 'Regional & Cultural',
    synopsis: 'Uma grande festa junina na Sapucaí em tributo ao São João de Maracanaú, no Ceará, celebrando quadrilhas, sanfonas, bandeirinhas, devoção popular e o vigor da cultura nordestina.'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Centenário do Berço do Samba: Onde o Samba virou Escola e o Brasil se fez Carnaval',
    themeType: 'Histórico & Samba',
    synopsis: 'A celebração épica do centenário da Deixa Falar e do nascimento do formato de escola de samba no Estácio, exaltando Ismael Silva, os bambas fundadores e a invenção do maior espetáculo da Terra.'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Yèyé Omó Ejá – A Coroação das Rainhas das Águas',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'Uma louvação grandiosa a Iemanjá — a Mãe cujos filhos são peixes — e às águas sagradas, coroando a majestade feminina, a fertilidade e a proteção espiritual sob o manto vermelho e branco.'
  },
  arranco: {
    schoolId: 'arranco',
    title: 'Olodum – A Força do Tambor que Ecoa das Ladeiras de Salvador',
    themeType: 'Afro-Brasileiro & Musical',
    synopsis: 'Tributo ao bloco afro Olodum e ao pulsar inconfundível do samba-reggae nascido no Pelourinho, celebrando o tambor como voz de consciência negra, educação, cultura e projeção mundial.'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Seja Marginal, seja Herói: a Revolução em sua Legítima Razão',
    themeType: 'Cultural & Crítica Social',
    synopsis: 'Inspirado no icônico estandarte de Hélio Oiticica, o desfile exalta a arte transgressora, a força criativa das favelas e a revolução estética e social que desafia estigmas e opressões.'
  },
  em_cima_da_hora: {
    schoolId: 'em_cima_da_hora',
    title: 'Luzia Pinta - Da Calunga Grande aos Calundus da Cura',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A trajetória de Luzia Pinta, líder espiritual angolana do século XVIII em Sabará, resgatando sua coragem diante da Inquisição e o poder sagrado dos calundus de cura e proteção ancestral.'
  },
  botafogo_samba_clube: {
    schoolId: 'botafogo_samba_clube',
    title: 'Basta! Você vai se arrepender de levantar a mão pra mim',
    themeType: 'Social & Crítica Social',
    synopsis: 'Um grito contundente contra a violência doméstica e o machismo estrutural, ecoando a força, a sororidade e a luta das mulheres por respeito, autonomia, justiça e dignidade.'
  },
  parque_acari: {
    schoolId: 'parque_acari',
    title: 'Se não fosse o samba, o que seria da favela?',
    themeType: 'Samba & Social',
    synopsis: 'Uma declaração de amor visceral ao papel transformador do samba nas comunidades cariocas — como refúgio, escola de vida, economia criativa, resistência e orgulho do povo favelado.'
  },

  // SÉRIE PRATA (2027) — Enredos Oficiais
  unidos_de_lucas: {
    schoolId: 'unidos_de_lucas',
    title: 'Bem no Compasso, o Galo entoa a mais bela Melodia do Estácio…',
    themeType: 'Homenagem & Musical',
    synopsis: 'Homenagem apaixonada ao cantor e compositor Luiz Melodia e à alma musical do Morro de São Carlos e do Estácio, celebrando sua pérola negra, sua poesia marginal e seu legado imortal na MPB e no samba.'
  },
  rosa_de_ouro: {
    schoolId: 'rosa_de_ouro',
    title: 'Salve Jorge - Na força do Santo Guerreiro a Fé conduz o Rosa de Ouro',
    themeType: 'Religioso & Afro-Brasileiro',
    synopsis: 'A devoção popular a São Jorge e o sincretismo com Ogum, exaltando a coragem, a proteção espiritual e a fé que iluminam o cortejo e os caminhos da Rosa de Ouro.'
  },
  curicica: {
    schoolId: 'curicica',
    title: 'Nzinga Mbandi - Uma Guerreira em Pele de Rainha, a Dona do Trono de Matamba',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A saga épica da Rainha Nzinga Mbandi, soberana de Ndongo e Matamba, celebrando sua genialidade diplomática, sua liderança militar contra o domínio colonial e seu símbolo eterno de resistência africana.'
  },
  vila_santa_tereza: {
    schoolId: 'vila_santa_tereza',
    title: 'João de Camargo - O Preto Velho Luz de Sorocaba',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A história de fé, caridade e cura de João de Camargo, ex-escravizado que ergueu a Igreja do Bom Jesus da Água Vermelha em Sorocaba e tornou-se símbolo de luz e espiritualidade popular.'
  },
  arrastao_cascadura: {
    schoolId: 'arrastao_cascadura',
    title: 'Macumba',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'Um manifesto orgulhoso e ancestral sobre o significado sagrado da macumba — dos instrumentos, ritos, toques de tambor e encantarias que formam o alicerce espiritual e cultural do Rio de Janeiro.'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'A Renascer será a voz dessas mulheres… Que nunca mais serão silenciadas',
    themeType: 'Social & Crítica Social',
    synopsis: 'Um grito firme e emocionante de resistência feminina na passarela, ecoando histórias de luta, sororidade, justiça e protagonismo das mulheres que rompem o silêncio e transformam o mundo.'
  },
  independentes_olaria: {
    schoolId: 'independentes_olaria',
    title: 'Corta a fita, acende a marquise! O filme continua em Olaria',
    themeType: 'Cultural & Cinematográfico',
    synopsis: 'Uma viagem nostálgica e mágica pelos antigos cinemas de rua do subúrbio carioca, acendendo as marquises da memória para celebrar a sétima arte e a fantasia popular em Olaria.'
  },
  leao_zona_oeste: {
    schoolId: 'leao_zona_oeste',
    title: 'Alma Cigana: O Rugir do Destino',
    themeType: 'Cultural & Místico',
    synopsis: 'O universo fascinante dos povos ciganos — sua música vibrante, danças, mistérios do destino, liberdade nômade e espiritualidade que ecoam sob o rugido do Leão da Zona Oeste.'
  },
  sereno_campo_grande: {
    schoolId: 'sereno_campo_grande',
    title: 'De Okaranti a Campo Grande - A História do Velho Oeste Carioca',
    themeType: 'Histórico & Regional',
    synopsis: 'Das terras originárias de Okaranti aos laranjais e ferrovias da Zona Oeste, o desfile narra a formação histórica, cultural e identitária de Campo Grande, coração do velho oeste carioca.'
  },
  tradicao: {
    schoolId: 'tradicao',
    title: 'Saravá, Velha Guarda - A Espinha Dorsal do Samba',
    themeType: 'Homenagem & Samba',
    synopsis: 'Tributo reverente às Velhas Guardas das escolas de samba, guardiãs da memória, da elegância, do choro e dos fundamentos ancestrais que sustentam a espinha dorsal do Carnaval carioca.'
  },
  tubarao_mesquita: {
    schoolId: 'tubarao_mesquita',
    title: 'Santa Luzia – fé, luz e devoção',
    themeType: 'Religioso & Cultural',
    synopsis: 'A história de martírio, coragem e milagres de Santa Luzia, protetora da visão, celebrando o clarão da fé, as procissões populares e a devoção que guia o povo da Baixada.'
  },
  engenho_da_rainha: {
    schoolId: 'engenho_da_rainha',
    title: 'O Fio d’Água do Quilombo',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A simbologia das águas que correm e ligam memórias quilombolas, celebrando a resistência negra, a sabedoria ancestral e a força viva dos territórios de liberdade.'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Anastácia',
    themeType: 'Afro-Brasileiro & Histórico',
    synopsis: 'A exaltação de Escrava Anastácia, ícone de dignidade, resistência negra, espiritualidade e milagres, libertando sua voz e sua coroa sob as cores verde e branca do Morro da Formiga.'
  },
  santa_marta: {
    schoolId: 'santa_marta',
    title: 'Quando o rei pisou no morro a favela virou pop. Somos donos da nossa história - 1996–2026',
    themeType: 'Cultural & Histórico',
    synopsis: 'Celebrando os 30 anos da histórica visita de Michael Jackson ao Morro Dona Marta em 1996, o enredo transforma o episódio icônico em afirmação de orgulho, arte e protagonismo da própria favela.'
  },
  boi_da_ilha: {
    schoolId: 'boi_da_ilha',
    title: 'Na voz do povo, um canto chamado Elymar',
    themeType: 'Homenagem & Musical',
    synopsis: 'Homenagem ao cantor Elymar Santos, ídolo popular e voz marcante do romantismo e do samba carioca, celebrando sua trajetória da Ilha do Governador aos grandes palcos do Brasil.'
  },
  fla_manguaca: {
    schoolId: 'fla_manguaca',
    title: 'A Andança do Cabra Manguaceiro pelo Nordeste Festeiro',
    themeType: 'Regional & Cultural',
    synopsis: 'Uma jornada irreverente e calorosa do mascote Manguaceiro pelos festejos nordestinos, celebrando o forró, o cordel, as festas juninas, o frevo, a culinária e a alegria arretada do Nordeste.'
  },
  unidos_de_cosmos: {
    schoolId: 'unidos_de_cosmos',
    title: 'Zé Pilintra do Catimbó - O Mestre Curandeiro, Amigo e Protetor!',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A força espiritual de Seu Zé Pilintra nas raízes do Catimbó e da Jurema Sagrada, louvando o mestre curandeiro, conselheiro das encruzilhadas e protetor do povo humilde.'
  },
  imperio_da_uva: {
    schoolId: 'imperio_da_uva',
    title: 'Cuida do mar pra mim! Um mergulho em busca do amanhã',
    themeType: 'Ecológico & Poético',
    synopsis: 'Um apelo poético e urgente pela preservação dos oceanos e da vida marinha, mergulhando nas águas sagradas em busca de consciência ambiental e esperança para as futuras gerações.'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'Sou Império, Sou Unidos e Jovem! A Borboleta a Caminho da Glória',
    themeType: 'Histórico & Samba',
    synopsis: 'Um resgate emocionante das próprias raízes da Acadêmicos da Rocinha — unindo os blocos Império da Gávea, Unidos da Rocinha e Jovem da Rocinha na jornada vitoriosa da Borboleta rumo à glória.'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'Da Lama nasce a vida, da Terra brota a cura - A Cubango canta a Realeza da Tia Preta',
    themeType: 'Afro-Brasileiro & Homenagem',
    synopsis: 'A exaltação da ancestralidade da terra, da cura sagrada e da realeza popular de Tia Preta, unindo memória afro-brasileira, espiritualidade e a força verde e branca de Niterói.'
  },
  abolicao: {
    schoolId: 'abolicao',
    title: 'Sikán - A Voz da Abolição que não se Cala',
    themeType: 'Afro-Brasileiro & Mitológico',
    synopsis: 'Baseado no mito afro-cubano de Sikán e do tambor sagrado Ekue, o desfile enaltece a força ancestral da mulher negra como guardiã do segredo, da voz e da liberdade.'
  },
  alegria_do_vilar: {
    schoolId: 'alegria_do_vilar',
    title: 'Um Conto de Fábulas',
    themeType: 'Lúdico & Literário',
    synopsis: 'Um passeio encantado pelo universo das fábulas clássicas e populares, trazendo animais falantes, lições de sabedoria e fantasia colorida para a avenida.'
  },
  feitico_carioca: {
    schoolId: 'feitico_carioca',
    title: 'A Mãe do Bispo e até Floriano sentem orgulho, sim, da Broadway Tupiniquim! - Cinelândia',
    themeType: 'Cultural & Histórico',
    synopsis: 'A efervescência cultural, boêmia e arquitetônica da Cinelândia — a Broadway Tupiniquim — celebrando seus palácios cinematográficos, teatros, manifestações populares e a alma do Centro do Rio.'
  },
  lins_imperial: {
    schoolId: 'lins_imperial',
    title: 'Lalú de Ouro — Um Rei Coroado na Folia',
    themeType: 'Afro-Brasileiro & Cultural',
    synopsis: 'A coroação festiva e irreverente sob o axé de Lalú de Ouro, unindo caminhos abertos, majestade popular, brilho e a vibração verde e rosa do Lins na folia.'
  }
};

export const CANONICAL_2026_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL (2026)
  viradouro: {
    schoolId: 'viradouro',
    title: 'Pra cima, Ciça!',
    themeType: 'Homenagem',
    synopsis: 'Homenagem ao lendário Mestre Ciça e à cadência histórica da Bateria Furiosa da Viradouro.'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Bembé',
    themeType: 'Afro-Brasileiro',
    synopsis: 'A centenária festa do Bembé do Mercado em Santo Amaro da Purificação e a ancestralidade negra.'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Macumbembê, Samborembá - Sonhei que um sambista sonhou a África',
    themeType: 'Afro-Brasileiro',
    synopsis: 'A viagem mística pelos caminhos do sonho onde um sambista revive as raízes africanas do Rio.'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'A Delirante Jornada Carnavalesca da Professora que não tinha medo de Bruxa, de Bacalhau e nem do Pirata da Perna-de-Pau',
    themeType: 'Lúdico & Homenagem',
    synopsis: 'A genialidade lúdica e irreverente da professora e carnavalesca Rosa Magalhães no Carnaval.'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Camaleônico',
    themeType: 'Cultural & Artístico',
    synopsis: 'A capacidade humana e artística de se metamorfosear através das cores, formas e fantasias.'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'Mestre Sacaca do Encanto Tucuju - O Guardião da Amazônia Negra',
    themeType: 'Cultural & Histórico',
    synopsis: 'A sabedoria dos remédios da floresta, a cultura amapaense e o legado do curandeiro Mestre Sacaca.'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Carolina Maria de Jesus',
    themeType: 'Histórico & Social',
    synopsis: 'A vida, os versos e a luta inquebrantável da escritora de Quarto de Despejo na literatura brasileira.'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'A Nação do Mangue',
    themeType: 'Cultural & Musical',
    synopsis: 'O movimento manguebeat, Chico Science, a lama fértil dos caranguejos com cérebro e a música do Brasil.'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Lonã Ifá Lukumi',
    themeType: 'Afro-Brasileiro',
    synopsis: 'Os oráculos sagrados de Ifá, as tradições lukumí e os caminhos espirituais abertos pelo axé.'
  },
  portela: {
    schoolId: 'portela',
    title: 'O Mistério do Príncipe do Bará - A Oração do Negrinho e a Ressurreição de Sua Coroa sob o Céu Aberto do Rio Grande',
    themeType: 'Religioso / Afro',
    synopsis: 'A figura do Príncipe Custódio, o orixá Bará e as profundas raízes negras e religiosas do Rio Grande do Sul.'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Rita Lee, a Padroeira da Liberdade',
    themeType: 'Homenagem',
    synopsis: 'A irreverência, a vanguarda e o hino à liberdade deixados pela eterna rainha do rock brasileiro.'
  },
  niteroi: {
    schoolId: 'niteroi',
    title: 'Do alto do Mulungu surge a esperança: Lula, o operário do Brasil',
    themeType: 'Histórico',
    synopsis: 'A trajetória de superação do retirante nordestino operário que chegou à presidência da República.'
  },
  marica: {
    schoolId: 'marica',
    title: 'Berenguendéns & Balangandãs',
    themeType: 'Cultural & Afro-Brasileiro',
    synopsis: 'Berenguendéns & Balangandãs: Os amuletos, o brilho, a ancestralidade e a história viva da cultura afro-brasileira.'
  },

  // SÉRIE OURO (2026)
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Ponciá Evaristo, Flor do Mulungu',
    themeType: 'Homenagem & Literatura',
    synopsis: 'Homenagem à escritora Conceição Evaristo e sua marcante escrevivência, da favela ao reconhecimento internacional.'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Kunhã-Eté: O Sopro Sagrado da Jurema',
    themeType: 'Indígena & Religioso',
    synopsis: 'A força da mulher indígena, as rezadeiras da Jurema Sagrada e o sopro ancestral da cura e da floresta.'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Viva o hoje! O amanhã? Fica pra Depois',
    themeType: 'Cultural & Filosófico',
    synopsis: 'A celebração do momento presente, a alegria do viver carioca e a leveza insulana na Sapucaí.'
  },
  em_cima_da_hora: {
    schoolId: 'em_cima_da_hora',
    title: 'Salve Todas as Marias – Laroyê, Pombagiras!',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'Homenagem e exaltação à força das Marias e Pombagiras na sabedoria da umbanda e da espiritualidade popular.'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Tata Tancredo - O Papa Negro no Terreiro do Estácio',
    themeType: 'Histórico & Religioso',
    synopsis: 'A biografia de Tancredo da Silva Pinto, o Tata Tancredo, grande baluarte da umbanda e da tradição do Morro de São Carlos.'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Das Mais Antigas da Vida, o Doce e Amargo Beijo da Noite',
    themeType: 'Cultural & Boêmio',
    synopsis: 'A sedução da boêmia, os encantos da madrugada, suas dores e poesias imortalizadas nas esquinas e no samba.'
  },
  parque_acari: {
    schoolId: 'parque_acari',
    title: 'Brasiliana',
    themeType: 'Cultural & Histórico',
    synopsis: 'Um mosaico visual e poético dos encantos, manifestações artísticas e raízes plurais que tecem o Brasil.'
  },
  botafogo_samba_clube: {
    schoolId: 'botafogo_samba_clube',
    title: 'O Brasil que Floresce em Arte',
    themeType: 'Cultural & Artístico',
    synopsis: 'As grandes expressões da arte brasileira, da pintura à música e poesia, celebrando o talento genuíno do povo.'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'Brasil Incógnito - O Que Os Seus Olhos Não Veem, A Minha Imaginação Reinventa',
    themeType: 'Lúdico & Cultural',
    synopsis: 'Os recantos misteriosos e fascinantes do Brasil profundo, reinventados pelo imaginário fantástico de passarela.'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Tamborzão – O Rio é Baile! O Poder é Black!',
    themeType: 'Musical & Cultural',
    synopsis: 'A potência sonora do tamborzão, a cultura dos bailes charme e funk cariocas e a afirmação do orgulho negro.'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'As Coisas que Mamãe me Ensinou',
    themeType: 'Afetivo & Cultural',
    synopsis: 'A sabedoria matriarcal, os conselhos de mãe, as receitas e os valores transmitidos de geração em geração.'
  },
  arranco: {
    schoolId: 'arranco',
    title: 'A Gargalhada é o Xamego da Vida',
    themeType: 'Lúdico & Cultural',
    synopsis: 'A gargalhada que cura e resiste, o humor brasileiro e a alegria contagiante do samba que desafia a tristeza.'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'O Sonho de um Tal Pagode Russo nos Frevos do meu Pernambuco',
    themeType: 'Musical & Homenagem',
    synopsis: 'O encontro do frevo pernambucano com o forró e a genialidade irreverente de Luiz Gonzaga no Carnaval.'
  },
  jacarezinho: {
    schoolId: 'jacarezinho',
    title: 'O ar que se respira agora inspira novos tempos',
    themeType: 'Social & Poético',
    synopsis: 'O recomeço, a esperança, os novos ares de renovação e a força da comunidade do Jacarezinho de cabeça erguida.'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Na Tamarineira, é pagode, é carioca, é São Clemente',
    themeType: 'Samba & Pagode Carioca',
    synopsis: 'A celebração das rodas de pagode sob a Tamarineira do Cacique de Ramos e a alma popular carioca da São Clemente.'
  },

  // SÉRIE PRATA (2026)
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Brasil de Mil Faces em Um Só Coração',
    themeType: 'Cultural & Identidade',
    synopsis: 'A diversidade cultural dos povos e regiões que formam o retrato plural e apaixonado do povo brasileiro.'
  },
  vila_santa_tereza: {
    schoolId: 'vila_santa_tereza',
    title: 'Vila Santa Tereza não marca bobeira e festeja os 65 anos do Cacique de Ramos',
    themeType: 'Homenagem & Samba',
    synopsis: 'Os 65 anos do histórico bloco e reduto do samba Cacique de Ramos celebrados na passarela.'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'O Menino Sonhador do Sertão',
    themeType: 'Cultural & Nordestino',
    synopsis: 'Os sonhos, a imaginação e a resistência poética de um menino criado sob o sol do sertão brasileiro.'
  },
  imperio_da_uva: {
    schoolId: 'imperio_da_uva',
    title: 'Nos Caminhos da Fé, o Meu Sonho Anunciou… Salve Nossa Senhora Aparecida, a Mãe Preta do Brasil!',
    themeType: 'Religioso & Afro-Brasileiro',
    synopsis: 'A devoção popular e a história de fé em torno de Nossa Senhora Aparecida, padroeira e Mãe Preta do Brasil.'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'A Divina Comédia Brasileira',
    themeType: 'Literário & Satírico',
    synopsis: 'Uma releitura carnavalesca e brasileira da clássica jornada alegórica de Dante Alighieri.'
  },
  fla_manguaca: {
    schoolId: 'fla_manguaca',
    title: 'Ecos de Sortilégios',
    themeType: 'Místico & Cultural',
    synopsis: 'Os encantamentos, rituais e sortilégios que ecoam pelas tradições místicas da cultura popular.'
  },
  unidos_de_lucas: {
    schoolId: 'unidos_de_lucas',
    title: 'O povo escreve sua história em um sublime pergaminho',
    themeType: 'Histórico & Popular',
    synopsis: 'O protagonismo do povo brasileiro registrando sua própria trajetória de lutas, cultura e memória.'
  },
  abolicao: {
    schoolId: 'abolicao',
    title: 'Chão é Gente. Cultivar, Cultuar e Colher Ancestralidade',
    themeType: 'Ancestralidade & Cultural',
    synopsis: 'A conexão sagrada entre terra, cultivo, memória ancestral e comunidades tradicionais.'
  },
  feitico_carioca: {
    schoolId: 'feitico_carioca',
    title: 'Meu Malvado do Fundo do Coração',
    themeType: 'Cultural & Carioca',
    synopsis: 'Um mergulho bem-humorado e apaixonado nos personagens e histórias que conquistam o imaginário popular.'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'O Intrépido Santo Guerreiro',
    themeType: 'Religioso & Fé',
    synopsis: 'A devoção fervorosa e as batalhas simbólicas de São Jorge, o Santo Guerreiro celebrado pelo samba.'
  },
  tubarao_mesquita: {
    schoolId: 'tubarao_mesquita',
    title: 'Berta Ribeiro: Da Praça Onze ao Coração da Floresta',
    themeType: 'Homenagem & Cultural',
    synopsis: 'A trajetória da antropóloga e pesquisadora Berta Ribeiro, da memória da Praça Onze aos povos da floresta.'
  },
  tradicao: {
    schoolId: 'tradicao',
    title: 'A Menina do Sertão que virou Estrela de TV - Gardênia Cavalcanti',
    themeType: 'Homenagem',
    synopsis: 'A história de superação e sucesso da apresentadora Gardênia Cavalcanti, do sertão às telas da televisão.'
  },
  alegria_do_vilar: {
    schoolId: 'alegria_do_vilar',
    title: 'Regido e guiado pelas Lâminas do Rei da Justiça',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A força espiritual de Xangô, o Rei da Justiça, guiando caminhos com seus machados e balança.'
  },
  santa_marta: {
    schoolId: 'santa_marta',
    title: 'Samba é minha Cachaça',
    themeType: 'Boêmio & Cultural',
    synopsis: 'A paixão visceral pelo samba, pelas rodas de morro e pela boemia que embala a alma carioca.'
  },
  independentes_olaria: {
    schoolId: 'independentes_olaria',
    title: 'O balanço do cabra que embolou o som e no compasso da mistura fez um Brasil pandeiro',
    themeType: 'Musical & Cultural',
    synopsis: 'A genialidade rítmica que misturou embolada, coco e samba no compasso do pandeiro brasileiro.'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'Alafiou! Caminhos Abertos para a Vitória!',
    themeType: 'Afro-Brasileiro',
    synopsis: 'Os oráculos, a paz e a proteção espiritual abrindo os caminhos para a celebração e a vitória.'
  },
  lins_imperial: {
    schoolId: 'lins_imperial',
    title: 'Macacu - No caminho das águas cristalinas, reflete a alma da criação',
    themeType: 'Ecológico & Cultural',
    synopsis: 'As águas do Rio Macacu como espelho da criação, da natureza fluminense e da preservação ambiental.'
  },
  curicica: {
    schoolId: 'curicica',
    title: 'As Viagens de Arlindo - Minha Loucura é Ser Artista',
    themeType: 'Homenagem & Artístico',
    synopsis: 'Uma celebração às viagens criativas, à imaginação e à arte de viver como artista.'
  },
  engenho_da_rainha: {
    schoolId: 'engenho_da_rainha',
    title: 'Santa Rosa - Negro, Moderno, Plural',
    themeType: 'Homenagem & Artes Plásticas',
    synopsis: 'A obra modernista e plural do pintor, cenógrafo e intelectual negro Tomás Santa Rosa.'
  },
  arrastao_cascadura: {
    schoolId: 'arrastao_cascadura',
    title: 'Cascadura se diverte nas culturas populares do Nordeste',
    themeType: 'Folclórico & Cultural',
    synopsis: 'A festa das tradições, danças, folguedos e manifestações populares nordestinas em Cascadura.'
  },
  imperio_nova_iguacu: {
    schoolId: 'imperio_nova_iguacu',
    title: 'Kupapa Unsaba - Morada Ancestral',
    themeType: 'Afro-Brasileiro',
    synopsis: 'As raízes bantas, os saberes sagrados e a morada espiritual ancestral celebrados na Baixada.'
  },
  uniao_de_jacarepagua: {
    schoolId: 'uniao_de_jacarepagua',
    title: 'Quingombô - Entre Dois Mundos',
    themeType: 'Afro-Brasileiro & Cultural',
    synopsis: 'O elo cultural e espiritual entre África e Brasil simbolizado pelo sagrado quingombô.'
  },
  siri_de_ramos: {
    schoolId: 'siri_de_ramos',
    title: 'Jóias do Axé',
    themeType: 'Afro-Brasileiro',
    synopsis: 'As riquezas espirituais, cantos e expressões que formam as verdadeiras joias do axé.'
  },
  academicos_do_dende: {
    schoolId: 'academicos_do_dende',
    title: 'No Carnaval dos 7 Mares, vai dar Zebra!',
    themeType: 'Lúdico & Fantástico',
    synopsis: 'Uma travessia fantástica pelos sete mares repleta de surpresas, irreverência e alegria.'
  },
  praca_da_bandeira: {
    schoolId: 'praca_da_bandeira',
    title: 'Grande Sertão Negro',
    themeType: 'Afro-Brasileiro & Literário',
    synopsis: 'Os sertões recontados pela ótica da negritude, da resistência quilombola e da força ancestral.'
  },
  chatuba: {
    schoolId: 'chatuba',
    title: 'BenEdita do povo',
    themeType: 'Homenagem & Social',
    synopsis: 'Homenagem à trajetória popular, luta política e representatividade de Benedita da Silva.'
  },
  vizinha_faladeira: {
    schoolId: 'vizinha_faladeira',
    title: 'A Voz que vem do Mar é Ancestral',
    themeType: 'Afro-Brasileiro & Cultural',
    synopsis: 'O canto que ecoa das águas e traz a memória sagrada dos ancestrais que atravessaram o oceano.'
  },
  leao_de_nova_iguacu: {
    schoolId: 'leao_de_nova_iguacu',
    title: 'Maria Felipa',
    themeType: 'Histórico & Homenagem',
    synopsis: 'A bravura da heroína negra Maria Felipa de Oliveira na luta pela Independência na Bahia.'
  },

  // SÉRIE BRONZE (2026)
  sereno_campo_grande: {
    schoolId: 'sereno_campo_grande',
    title: 'Com olhar da coruja, enxergamos além da escuridão',
    themeType: 'Simbólico & Cultural',
    synopsis: 'A sabedoria e a visão aguçada da coruja, símbolo do Sereno de Campo Grande, enxergando luz e caminhos além da escuridão.'
  },
  leao_zona_oeste: {
    schoolId: 'leao_zona_oeste',
    title: 'O Rei Que O Samba Sonhou!',
    themeType: 'Samba & Homenagem',
    synopsis: 'A celebração do Leão de Quintino (Leão da Zona Oeste) ao grande rei imaginado e cantado pelo povo do samba.'
  },
  rosa_de_ouro: {
    schoolId: 'rosa_de_ouro',
    title: 'Deixe-me ir: Rosa de Ouro canta Candeia: A Luz que Iluminou o Samba!',
    themeType: 'Homenagem & Samba',
    synopsis: 'Tributo à obra, à militância cultural e à genialidade do mestre Candeia, farol eterno do samba carioca.'
  },
  unidos_de_cosmos: {
    schoolId: 'unidos_de_cosmos',
    title: 'Ahama: É Preciso Resgatar Para Resistir',
    themeType: 'Afro-Brasileiro & Resistência',
    synopsis: 'O resgate da memória ancestral como força vital de identidade, cultura e resistência popular.'
  },
  boi_da_ilha: {
    schoolId: 'boi_da_ilha',
    title: 'Orun-Ayê – O Reencontro',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'O reencontro sagrado entre o Orun (mundo espiritual) e o Ayê (mundo terreno) na cosmologia iorubá.'
  },
  cabucu: {
    schoolId: 'cabucu',
    title: 'A Saga dos Tupinambás a Guaranis - No Olhar do Tempo, Escute o Cheiro da Chuva na Aldeia Maricá Cabuçu',
    themeType: 'Indígena & Histórico',
    synopsis: 'A travessia ancestral dos povos Tupinambás e Guaranis e a memória viva da aldeia Maricá Cabuçu.'
  },
  vicente_de_carvalho: {
    schoolId: 'vicente_de_carvalho',
    title: 'Anavantur, Anarriê! Vem com a Mocidade dançar quadrilha, que o samba hoje é balancê!',
    themeType: 'Folclórico & Festas Populares',
    synopsis: 'O encontro festivo das quadrilhas juninas com o ritmo contagiante do samba em Vicente de Carvalho.'
  },
  academicos_do_recreio: {
    schoolId: 'academicos_do_recreio',
    title: 'Nosso Lar Aiyê dos Orixás',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A terra como morada sagrada abençoada e regida pela força ancestral dos Orixás.'
  },
  alegria_de_copacabana: {
    schoolId: 'alegria_de_copacabana',
    title: 'Tranca-Rua',
    themeType: 'Afro-Brasileiro & Religioso',
    synopsis: 'A mística, a proteção das encruzilhadas e o axé do guardião Seu Tranca-Rua na umbanda.'
  },
  imperadores_rubro_negros: {
    schoolId: 'imperadores_rubro_negros',
    title: 'Nigredo e Rubedo: Alquimia em preto e vermelho',
    themeType: 'Místico & Simbólico',
    synopsis: 'As etapas alquímicas do Nigredo e do Rubedo transformadas em poesia carnavalesca nas cores preto e vermelho.'
  },
  novo_imperio: {
    schoolId: 'novo_imperio',
    title: 'No canto sagrado dos pajés e curandeiros: A cura que brota da floresta',
    themeType: 'Indígena & Cultural',
    synopsis: 'Os cantos de cura, as ervas sagradas e a sabedoria milenar dos pajés e curandeiros das matas.'
  },
  uniao_cruzmaltina: {
    schoolId: 'uniao_cruzmaltina',
    title: 'A parábola de Miguel: O homem da Camisa Preta',
    themeType: 'Histórico & Social',
    synopsis: 'A trajetória simbólica e a luta por igualdade evocadas pela história dos Camisas Negras.'
  },
  caprichosos_de_pilares: {
    schoolId: 'caprichosos_de_pilares',
    title: 'Que Valha a Nossa Voz',
    themeType: 'Social & Identidade',
    synopsis: 'O grito de afirmação, resistência e orgulho comunitário da Caprichosos de Pilares na avenida.'
  },
  flor_da_mina: {
    schoolId: 'flor_da_mina',
    title: 'Tereza de Benguela – A escrava que virou rainha',
    themeType: 'Histórico & Afro-Brasileiro',
    synopsis: 'A liderança lendária de Tereza de Benguela, rainha e estrategista do Quilombo do Quariterê.'
  },
  villa_rica: {
    schoolId: 'villa_rica',
    title: 'O Poeta do Sertão',
    themeType: 'Cultural & Nordestino',
    synopsis: 'Os versos, a cantoria e a beleza poética que ecoam pelas terras do sertão brasileiro.'
  },
  unidos_da_vila_kennedy: {
    schoolId: 'unidos_da_vila_kennedy',
    title: 'O grito da Favela, o Brasil que deu certo',
    themeType: 'Social & Popular',
    synopsis: 'A força criativa, a superação e o protagonismo das favelas como retrato do Brasil que dá certo.'
  },
  unidos_da_barra_da_tijuca: {
    schoolId: 'unidos_da_barra_da_tijuca',
    title: 'Enquanto Houver Sonho Há Esperança',
    themeType: 'Poético & Social',
    synopsis: 'Uma mensagem de fé, perseverança e esperança renovada através do poder de sonhar.'
  },
  concentra_imperial: {
    schoolId: 'concentra_imperial',
    title: 'Nem Toda Rosa é Vermelha, das Espécies Surge a Magalhães',
    themeType: 'Cultural & Homenagem',
    synopsis: 'A diversidade simbólica das rosas celebrando a criatividade e o legado carnavalesco de Rosa Magalhães.'
  },
  imperio_bras_de_pina: {
    schoolId: 'imperio_bras_de_pina',
    title: 'Nas Asas do Gavião, o Violão – Alma Musical do Brasil',
    themeType: 'Musical & Cultural',
    synopsis: 'O violão brasileiro conduzido nas asas do gavião por choros, serenatas, bossas e sambas.'
  },
  academicos_do_peixe: {
    schoolId: 'academicos_do_peixe',
    title: 'O que que o meu samba tem…',
    themeType: 'Samba & Tradicional',
    synopsis: 'O balanço, o tempero e a identidade irresistível do samba raiz celebrados pelo Acadêmicos do Peixe.'
  },

  // GRUPO DE AVALIAÇÃO (5ª DIVISÃO) — CARNAVAL 2026
  casa_de_malandro: {
    schoolId: 'casa_de_malandro',
    title: 'Quem Bebe Marafo, Não Pega Feitiço',
    themeType: 'Afro-Religioso & Malandragem',
    synopsis: 'A proteção espiritual, a ginga e o axé do marafo na salvaguarda do malandro contra todo feitiço.'
  },
  dificil_e_o_nome: {
    schoolId: 'dificil_e_o_nome',
    title: 'Lendária Criação Karajás',
    themeType: 'Indígena & Mitológico',
    synopsis: 'Os mitos de origem, os saberes e a cosmologia ancestral do povo indígena Karajá.'
  },
  academicos_de_madureira: {
    schoolId: 'academicos_de_madureira',
    title: 'Aquarela Brasileira',
    themeType: 'Cultural & Musical',
    synopsis: 'Uma viagem pelas cores, ritmos e paisagens culturais que compõem a aquarela do Brasil.'
  },
  arame_de_ricardo: {
    schoolId: 'arame_de_ricardo',
    title: 'O Rugido da Liberdade: O Arame Risca o Chão da História',
    themeType: 'Histórico & Social',
    synopsis: 'A força da resistência e o grito de liberdade ecoados pelo Arame de Ricardo na história do samba.'
  },
  coroado_jacarepagua: {
    schoolId: 'coroado_jacarepagua',
    title: 'Um Folclore Aquarelado e um Jacarepaguá Coroado',
    themeType: 'Folclórico & Cultural',
    synopsis: 'As lendas, festas e personagens do folclore brasileiro pintados em cores vivas em Jacarepaguá.'
  },
  gato_de_bonsucesso: {
    schoolId: 'gato_de_bonsucesso',
    title: 'Bois do Meu Brasil: Um Encontro de Encantarias',
    themeType: 'Folclórico & Regional',
    synopsis: 'O cortejo encantado dos bois folclóricos de Norte a Sul do país nas encantarias brasileiras.'
  },
  academicos_da_pedra_branca: {
    schoolId: 'academicos_da_pedra_branca',
    title: 'CAPS, de Médico ao Louco Todo Mundo Tem um Pouco no Carnaval das Loucuras',
    themeType: 'Social & Irreverente',
    synopsis: 'O acolhimento na saúde mental, o respeito às diferenças e a liberdade lúdica do Carnaval.'
  },
  imperio_ricardense: {
    schoolId: 'imperio_ricardense',
    title: 'No Enigmático 7, o Império Ricardense Desvenda as Sete Chaves da Mística do Universo',
    themeType: 'Místico & Simbólico',
    synopsis: 'Os mistérios, simbolismos e chaves sagradas ligadas ao número sete na mística universal.'
  },
  mocidade_cidade_de_deus: {
    schoolId: 'mocidade_cidade_de_deus',
    title: 'Eu Só Quero É Ser Feliz',
    themeType: 'Social & Comunitário',
    synopsis: 'Um canto de esperança, alegria e direito à felicidade ecoando da Cidade de Deus para a avenida.'
  },
  imperio_da_resistencia: {
    schoolId: 'imperio_da_resistencia',
    title: 'Machado de Guerra, Meu Thor é Negão',
    themeType: 'Afro-Brasileiro & Cultural',
    synopsis: 'A força do machado de Xangô e a potência ancestral negra celebradas como símbolo de resistência.'
  },
  raca_rubro_negra: {
    schoolId: 'raca_rubro_negra',
    title: 'Xirê da Superação – O Chamado dos Orixás para Seguir em Frente',
    themeType: 'Afro-Religioso',
    synopsis: 'A roda sagrada dos orixás renovando a fé, a garra e a superação para seguir adiante.'
  },
  mocidade_de_inhauma: {
    schoolId: 'mocidade_de_inhauma',
    title: 'A Terra do Pau-Brasil, Cabral Disse Que Descobriu… Alguém Viu??',
    themeType: 'Histórico & Crítico',
    synopsis: 'Uma releitura bem-humorada e crítica sobre a chegada dos portugueses e os verdadeiros donos da terra.'
  },
  unidos_de_manguinhos: {
    schoolId: 'unidos_de_manguinhos',
    title: 'Do Berço à Maior Idade: Crescer com Proteção e Amor... ECA 35 Anos de Dignidade',
    themeType: 'Social & Cidadania',
    synopsis: 'Os 35 anos do Estatuto da Criança e do Adolescente celebrando proteção, infância e dignidade.'
  },
  renascer_de_nova_iguacu: {
    schoolId: 'renascer_de_nova_iguacu',
    title: 'A Renascer é Fogo',
    themeType: 'Simbólico & Cultural',
    synopsis: 'A chama transformadora, a paixão e o poder do fogo que move a Renascer de Nova Iguaçu.'
  }
};

/**
 * Normaliza qualquer ID ou nome de agremiação para a chave canônica correspondente
 */
export function normalizeCanonicalSchoolId(schoolId?: string, schoolName?: string): string {
  const raw = `${schoolId || ''} ${schoolName || ''}`.toLowerCase().trim();
  if (raw.includes('viradouro')) return 'viradouro';
  if (raw.includes('unidos de nilópolis') || raw.includes('unidos de nilopolis') || raw.includes('unidos_de_nilopolis')) return 'unidos_de_nilopolis';
  if (raw.includes('beija-flor') || raw.includes('beija flor') || raw.includes('nilopolis')) return 'beija_flor';
  if (raw.includes('vila isabel')) return 'vila_isabel';
  // Distinção fundamental: Azul e Branco do Salgueiro e Unidos do Salgueiro vs Acadêmicos do Salgueiro
  if ((raw.includes('azul e branco') && raw.includes('salgueiro')) || raw.includes('azul_e_branco_salgueiro')) return 'azul_e_branco_salgueiro';
  if (raw.includes('salgueiro de são gonçalo') || raw.includes('salgueiro de sao goncalo') || raw.includes('salgueiro_de_sao_goncalo')) return 'salgueiro_de_sao_goncalo';
  if (raw.includes('unidos do salgueiro') || raw.includes('unidos_do_salgueiro')) return 'unidos_do_salgueiro';
  if (raw.includes('salgueiro')) return 'salgueiro';
  if (raw.includes('imperatriz')) return 'imperatriz';
  if (raw.includes('mangueira')) return 'mangueira';
  if (raw.includes('império da tijuca') || raw.includes('imperio da tijuca') || raw.includes('imperio_da_tijuca')) return 'imperio_da_tijuca';
  // Distinção fundamental: G.R.E.S. Grande Rio antiga (1971-1988) vs Acadêmicos do Grande Rio (1988-presente)
  if (
    raw.includes('grande_rio_duque_de_caxias') ||
    raw.includes('grande_rio_antiga') ||
    raw.includes('grande rio (antiga)') ||
    raw.includes('grande rio antiga') ||
    raw.includes('gres grande rio') ||
    (raw.includes('grande rio') && !raw.includes('acadêmicos') && !raw.includes('academicos') && !raw.includes('academicos do grande rio'))
  ) {
    return 'grande_rio_duque_de_caxias';
  }
  if (raw.includes('grande rio')) return 'grande_rio';
  if (raw.includes('unidos do tuiuti') || raw.includes('unidos_do_tuiuti')) return 'unidos_do_tuiuti';
  if (
    raw.includes('escola_tuiuti') ||
    raw.includes('escola tuiuti') ||
    raw.includes('escola de samba tuiuti') ||
    (schoolName && schoolName.toLowerCase().trim() === 'tuiuti' && schoolId !== 'tuiuti' && schoolId !== 'paraiso_do_tuiuti')
  ) {
    return 'escola_tuiuti';
  }
  if (raw.includes('tuiuti')) return 'tuiuti';
  if (raw.includes('portela')) return 'portela';
  if (raw.includes('manguariba')) return 'manguariba';
  if (raw.includes('vasconcelos')) return 'mocidade_de_vasconcelos';
  if (raw.includes('boêmios de inhaúma') || raw.includes('boemios de inhauma') || raw.includes('boemios_de_inhauma')) return 'boemios_de_inhauma';
  if (raw.includes('recreio de inhaúma') || raw.includes('recreio de inhauma') || raw.includes('recreio_de_inhauma')) return 'recreio_de_inhauma';
  if (raw.includes('inhaúma') || raw.includes('inhauma')) return 'mocidade_de_inhauma';
  if (raw.includes('santa marta') || raw.includes('santa_marta')) return 'santa_marta';
  if (raw.includes('cidade de deus') || raw.includes('cidade_de_deus')) return 'mocidade_cidade_de_deus';
  if (raw.includes('uniao da mocidade') || raw.includes('união da mocidade') || raw.includes('uniao_da_mocidade')) return 'uniao_da_mocidade';
  if (raw.includes('unidos da mocidade') || raw.includes('unidos_da_mocidade')) return 'unidos_da_mocidade';
  if (raw.includes('recreio da mocidade') || raw.includes('recreio_da_mocidade')) return 'recreio_da_mocidade';
  if (raw.includes('prazer da mocidade') || raw.includes('prazer_da_mocidade')) return 'prazer_da_mocidade';
  if (raw.includes('paraiso da mocidade') || raw.includes('paraíso da mocidade') || raw.includes('paraiso_da_mocidade')) return 'paraiso_da_mocidade';
  if (raw.includes('mocidade de um paraíso') || raw.includes('mocidade de um paraiso') || raw.includes('mocidade_de_um_paraiso')) return 'mocidade_de_um_paraiso';
  if (raw.includes('acadêmicos do cachambi') || raw.includes('academicos do cachambi') || raw.includes('academicos_do_cachambi')) return 'academicos_do_cachambi';
  if (raw.includes('mocidade de cachambi') || raw.includes('mocidade_de_cachambi')) return 'mocidade_de_cachambi';
  if (raw.includes('mocidade unidos do riachuelo') || raw.includes('mocidade_unidos_do_riachuelo') || raw.includes('modelo unidos do riachuelo')) return 'mocidade_unidos_do_riachuelo';
  if (raw.includes('mocidade unida da mineira') || raw.includes('mocidade_unida_da_mineira')) return 'grbc_mocidade_unida_da_mineira';
  if (raw.includes('mocidade louca') || raw.includes('mocidade_louca')) return 'mocidade_louca_sao_cristovao';
  if (raw.includes('mocidade do porto') || raw.includes('mocidade_do_porto')) return 'mocidade_do_porto';
  if (raw.includes('vicente de carvalho') || raw.includes('vicente_de_carvalho')) return 'vicente_de_carvalho';
  if (raw.includes('praça seca') || raw.includes('praca seca') || raw.includes('praca_seca')) return 'imperio_da_praca_seca';
  const idClean = (schoolId || '').toLowerCase().trim();
  const nameClean = (schoolName || '').toLowerCase().trim();
  if (
    idClean === 'mocidade' ||
    idClean === 'mocidade_independente' ||
    idClean === 'mocidade_independente_de_padre_miguel' ||
    nameClean === 'mocidade' ||
    nameClean === 'mocidade independente' ||
    nameClean === 'g.r.e.s. mocidade independente' ||
    nameClean === 'gres mocidade independente' ||
    (raw.includes('mocidade') &&
      (raw.includes('padre miguel') ||
        raw.includes('padre_miguel') ||
        (raw.includes('independente') && !raw.includes('inhaúma') && !raw.includes('inhauma'))))
  ) {
    return 'mocidade';
  }
  if (raw.includes('academia niterói') || raw.includes('academia niteroi') || raw.includes('academia_niteroi')) return 'academia_niteroi_de_samba';
  if (raw.includes('niterói') || raw.includes('niteroi')) return 'niteroi';
  if (raw.includes('maricá') || raw.includes('marica')) return 'marica';
  if (raw.includes('imperio serrano') || raw.includes('império serrano') || raw.includes('serrano')) return 'imperio_serrano';
  if (raw.includes('padre miguel') && !raw.includes('mocidade')) return 'unidos_padre_miguel';
  if (raw === 'upm' || raw.includes('padre_miguel')) return 'unidos_padre_miguel';
  if (raw.includes('pedra branca') || raw.includes('pedra_branca')) return 'academicos_da_pedra_branca';
  if (raw.includes('porto da pedra') || raw.includes('pedra')) return 'porto_da_pedra';
  if (raw.includes('boi da ilha') || raw.includes('boi_da_ilha')) return 'boi_da_ilha';
  if (raw.includes('ilha do governador') || raw.includes('uniao da ilha') || raw.includes('união da ilha')) return 'uniao_da_ilha';
  if (raw.includes('estácio') || raw.includes('estacio') || raw.includes('são carlos')) return 'estacio_de_sa';
  // Distinção fundamental: Em Cima da Hora do Catumbi (inativa) vs Em Cima da Hora de Cavalcanti (fundada em 1958)
  if (
    raw.includes('em cima da hora do catumbi') ||
    raw.includes('em_cima_da_hora_catumbi') ||
    (raw.includes('cima da hora') && raw.includes('catumbi'))
  ) {
    return 'em_cima_da_hora_catumbi';
  }
  if (raw.includes('em cima da hora') || raw.includes('cima da hora')) return 'em_cima_da_hora';
  if (raw.includes('unidos da ponte') || raw.includes('ponte')) return 'unidos_da_ponte';
  if (raw.includes('jardim bangu') || raw.includes('jardim_bangu')) return 'academicos_do_jardim_bangu';
  if (raw.includes('passa régua') || raw.includes('passa regua') || raw.includes('passa_regua')) return 'passa_regua';
  if (raw.includes('bangu')) return 'unidos_de_bangu';
  if (raw.includes('arranco')) return 'arranco';
  if (raw.includes('foliões') || raw.includes('folioes')) return 'folioes_de_botafogo';
  if (raw.includes('botafogo')) return 'botafogo_samba_clube';
  if (raw.includes('zumbi')) return 'independentes_do_zumbi';
  if (raw.includes('vila são luís') || raw.includes('vila sao luis') || raw.includes('vila_sao_luis')) return 'unidos_da_vila_sao_luis';
  if (raw.includes('raízes do favo') || raw.includes('raizes do favo') || raw.includes('raizes_do_favo')) return 'grbc_raizes_do_favo_de_acari';
  if (raw.includes('favo de acari') || raw.includes('favo_de_acari') || raw.includes('favo')) return 'favo_de_acari';
  if (raw.includes('acari')) return 'parque_acari';
  if (raw.includes('inocentes') || raw.includes('belford')) return 'inocentes';
  if (raw.includes('santa cruz')) return 'santa_cruz';
  if (raw.includes('vigário') || raw.includes('vigario')) return 'vigario_geral';
  if (raw.includes('união do jacarezinho') || raw.includes('uniao do jacarezinho') || raw.includes('uniao_do_jacarezinho')) return 'uniao_do_jacarezinho';
  if (raw.includes('jacarezinho')) return 'jacarezinho';
  if (raw.includes('clemente')) return 'sao_clemente';
  if (raw.includes('caprichosos')) return 'caprichosos_de_pilares';
  if (raw.includes('barreirense')) return 'tradicao_barreirense';
  if (raw.includes('tradição') || raw.includes('tradicao')) return 'tradicao';
  if (raw.includes('cubango')) return 'cubango';
  if (raw.includes('rocinha')) return 'rocinha';
  if (raw.includes('lins imperial') || raw.includes('lins')) return 'lins_imperial';
  if (raw.includes('sossego')) return 'academicos_do_sossego';
  if (raw.includes('sereno')) return 'sereno_campo_grande';
  if (
    raw.includes('leão da zona oeste') ||
    raw.includes('leao da zona oeste') ||
    raw.includes('leão de quintino') ||
    raw.includes('leao de quintino') ||
    raw.includes('leao_zona_oeste') ||
    raw.includes('leao_de_quintino')
  ) {
    return 'leao_zona_oeste';
  }
  if (raw.includes('rosa de ouro') || raw.includes('rosa_de_ouro')) return 'rosa_de_ouro';
  if (raw.includes('unidos de cosmos') || raw.includes('unidos_de_cosmos') || raw.includes('cosmos')) return 'unidos_de_cosmos';
  if (raw.includes('vicente de carvalho') || raw.includes('vicente_de_carvalho')) return 'vicente_de_carvalho';
  if (raw.includes('acadêmicos do recreio') || raw.includes('academicos do recreio') || raw.includes('academicos_do_recreio')) return 'academicos_do_recreio';
  if (raw.includes('alegria de copacabana') || raw.includes('alegria_de_copacabana')) return 'alegria_de_copacabana';
  if (raw.includes('novo império') || raw.includes('novo imperio') || raw.includes('novo_imperio')) return 'novo_imperio';
  if (raw.includes('união cruzmaltina') || raw.includes('uniao cruzmaltina') || raw.includes('uniao_cruzmaltina')) return 'uniao_cruzmaltina';
  if (raw.includes('flor da mina') || raw.includes('flor_da_mina')) return 'flor_da_mina';
  if (raw.includes('villa rica') || raw.includes('vila rica') || raw.includes('villa_rica')) return 'villa_rica';
  if (raw.includes('vila kennedy') || raw.includes('vila_kennedy')) return 'unidos_da_vila_kennedy';
  if (raw.includes('acadêmicos da barra da tijuca') || raw.includes('academicos da barra da tijuca') || raw.includes('academicos_da_barra_da_tijuca')) return 'academicos_da_barra_da_tijuca';
  if (raw.includes('unidos da barra da tijuca') || raw.includes('unidos_da_barra_da_tijuca')) return 'unidos_da_barra_da_tijuca';
  if (raw.includes('concentra imperial') || raw.includes('concentra_imperial')) return 'concentra_imperial';
  if (raw.includes('acadêmicos do peixe') || raw.includes('academicos do peixe') || raw.includes('academicos_do_peixe')) return 'academicos_do_peixe';
  if (raw.includes('casa de malandro')) return 'casa_de_malandro';
  if (raw.includes('curicica')) return 'curicica';
  if (raw.includes('engenho da rainha')) return 'engenho_da_rainha';
  if (raw.includes('aprendizes de lucas') || raw.includes('aprendizes_de_lucas')) return 'aprendizes_de_lucas';
  if (raw.includes('balanço de lucas') || raw.includes('balanco de lucas') || raw.includes('balanco_de_lucas')) return 'balanco_de_lucas';
  if (raw.includes('capela')) return 'unidos_da_capela';
  if (raw.includes('capricho do centenário') || raw.includes('capricho do centenario') || raw.includes('capricho_do_centenario')) return 'capricho_do_centenario';
  if (raw.includes('centenário') || raw.includes('centenario')) return 'uniao_do_centenario';
  if (raw.includes('unidos de lucas') || raw.includes('lucas')) return 'unidos_de_lucas';
  if (raw.includes('olaria')) return 'independentes_olaria';
  if (raw.includes('arrastão de são joão') || raw.includes('arrastao de sao joao') || raw.includes('arrastao_de_sao_joao')) return 'arrastao_de_sao_joao';
  if (raw.includes('arrastão') || raw.includes('arrastao')) return 'arrastao_cascadura';
  if (raw.includes('alegria da zona sul') || raw.includes('alegria_da_zona_sul')) return 'alegria_da_zona_sul';
  if (
    raw.includes('império de jacarepaguá') ||
    raw.includes('imperio de jacarepagua') ||
    raw.includes('império da jacarepaguá') ||
    raw.includes('imperio da jacarepagua') ||
    raw.includes('imperio_de_jacarepagua') ||
    raw.includes('imperio_da_jacarepagua')
  ) {
    return 'imperio_de_jacarepagua';
  }
  if (raw.includes('amarelinho')) return 'amarelinho';
  if (raw.includes('três corações') || raw.includes('tres coracoes') || raw.includes('tres_coracoes')) return 'unidos_de_tres_coracoes';
  if (raw.includes('coracoes unidos') || raw.includes('corações unidos')) return 'coracoes_unidos_jacarepagua';
  if (raw.includes('independente de jacarepagua') || raw.includes('independente de jacarepaguá')) return 'independente_de_jacarepagua';
  if (raw.includes('coroado')) return 'coroado_jacarepagua';
  if (raw.includes('união de jacarepaguá') || raw.includes('uniao de jacarepagua') || raw === 'jacarepagua' || raw === 'jacarepaguá' || raw === 'uniao_jacarepagua' || raw === 'uniao_de_jacarepagua') return 'uniao_de_jacarepagua';
  if (raw.includes('cordovil') || raw.includes('leblon')) return 'independentes_cordovil';
  if (raw.includes('cabuçu') || raw.includes('cabucu')) return 'cabucu';
  if (raw.includes('império de brás de pina') || raw.includes('imperio de bras de pina') || raw.includes('imperio_bras_de_pina')) return 'imperio_bras_de_pina';
  if (raw.includes('tupy') || raw.includes('bras de pina') || raw.includes('brás de pina')) return 'tupy_bras_de_pina';
  if (raw.includes('aprendizes da gávea') || raw.includes('aprendizes da gavea') || raw.includes('gavea') || raw.includes('gávea')) return 'aprendizes_da_gavea';
  if (raw.includes('manguinhos')) return 'unidos_de_manguinhos';
  if (raw.includes('jardim primavera') || raw.includes('jardim_primavera')) return 'flor_do_jardim_primavera';
  if (raw.includes('jardim')) return 'unidos_do_jardim';
  if (raw.includes('marangá') || raw.includes('maranga')) return 'imperio_do_maranga';
  if (raw.includes('união do cruzeiro') || raw.includes('uniao do cruzeiro') || raw.includes('uniao_do_cruzeiro')) return 'uniao_do_cruzeiro';
  if (raw.includes('santo antônio') || raw.includes('santo antonio') || raw.includes('santo_antonio')) return 'unidos_de_santo_antonio';
  if (raw.includes('arapá') || raw.includes('arapa')) return 'unidos_do_arapa';
  if (raw.includes('paraíso de santa teresa') || raw.includes('paraiso de santa teresa') || raw.includes('paraiso_de_santa_teresa')) return 'paraiso_de_santa_teresa';
  if (raw.includes('santa tereza') || raw.includes('santa theresa') || raw.includes('santa_tereza')) return 'vila_santa_tereza';
  if (raw.includes('império da uva') || raw.includes('imperio da uva') || raw.includes('imperio_da_uva')) return 'imperio_da_uva';
  if (raw.includes('renascer de vaz lobo') || raw.includes('renascer_de_vaz_lobo')) return 'gres_renascer_de_vaz_lobo';
  if (raw.includes('vaz lobo') || raw.includes('vaz_lobo')) return 'uniao_vaz_lobo';
  if (raw.includes('renascer de nova iguaçu') || raw.includes('renascer de nova iguacu') || raw.includes('renascer_de_nova_iguacu')) return 'renascer_de_nova_iguacu';
  if (raw.includes('renascer')) return 'renascer_jacarepagua';
  if (raw.includes('flamanguaça') || raw.includes('flamanguaca') || raw.includes('fla manguaça') || raw.includes('fla manguaca') || raw.includes('fla_manguaca')) return 'fla_manguaca';
  if (raw.includes('abolição') || raw.includes('abolicao')) return 'abolicao';
  if (raw.includes('feitiço carioca') || raw.includes('feitico carioca') || raw.includes('feitico_carioca')) return 'feitico_carioca';
  if (raw.includes('tubarão') || raw.includes('tubarao')) return 'tubarao_mesquita';
  if (raw.includes('alegria do vilar') || raw.includes('alegria_do_vilar')) return 'alegria_do_vilar';
  if (raw.includes('santa marta') || raw.includes('santa_marta')) return 'santa_marta';
  if (raw.includes('imperial de nova iguaçu') || raw.includes('imperial de nova iguacu') || raw.includes('imperial_de_nova_iguacu')) return 'imperial_de_nova_iguacu';
  if (raw.includes('império de nova iguaçu') || raw.includes('imperio de nova iguacu') || raw.includes('imperio_nova_iguacu')) return 'imperio_nova_iguacu';
  if (raw.includes('siri de ramos') || raw.includes('siri_de_ramos') || raw.includes('boca de siri') || raw.includes('boca_de_siri')) return 'siri_de_ramos';
  if (raw.includes('dendê') || raw.includes('dende')) return 'academicos_do_dende';
  if (raw.includes('praça da bandeira') || raw.includes('praca da bandeira') || raw.includes('praca_da_bandeira') || raw.includes('independente de são joão de meriti') || raw.includes('independente de sao joao de meriti') || raw.includes('independente_de_sao_joao_de_meriti')) return 'praca_da_bandeira';
  if (raw.includes('chatuba')) return 'chatuba';
  if (raw.includes('vizinha')) return 'vizinha_faladeira';
  if (raw.includes('leão de nova iguaçu') || raw.includes('leao de nova iguacu') || raw.includes('leao_de_nova_iguacu')) return 'leao_de_nova_iguacu';
  if (raw.includes('vargens')) return 'unidos_das_vargens';
  if (raw.includes('imperadores rubro') || raw.includes('imperadores_rubro')) return 'imperadores_rubro_negros';
  if (raw.includes('império rubro') || raw.includes('imperio rubro') || raw.includes('imperio_rubro')) return 'imperio_rubro_negro';
  if (raw.includes('inferno verde') || raw.includes('inferno_verde')) return 'inferno_verde';
  if (raw.includes('unidos da zona sul') || raw.includes('unidos_da_zona_sul')) return 'unidos_da_zona_sul';
  if (raw.includes('unidos do éden') || raw.includes('unidos do eden') || raw.includes('unidos_do_eden')) return 'unidos_do_eden';
  if (raw.includes('sai quem pode') || raw.includes('sai_quem_pode')) return 'sai_quem_pode';
  if (raw.includes('unidos do jacaré') || raw.includes('unidos do jacare') || raw.includes('unidos_do_jacare')) return 'unidos_do_jacare';
  if (raw.includes('infantes da piedade') || raw.includes('infantes_da_piedade')) return 'infantes_da_piedade';
  if (raw.includes('unidos da piedade') || raw.includes('unidos_da_piedade')) return 'unidos_da_piedade';
  if (raw.includes('união da piedade') || raw.includes('uniao da piedade') || raw.includes('uniao_da_piedade')) return 'uniao_da_piedade';
  if (raw.includes('acadêmicos do engenho de dentro') || raw.includes('academicos do engenho de dentro') || raw.includes('academicos_do_engenho_de_dentro')) return 'academicos_do_engenho_de_dentro';
  if (raw.includes('acadêmicos de bonsucesso') || raw.includes('academicos de bonsucesso') || raw.includes('academicos_de_bonsucesso')) return 'academicos_de_bonsucesso';
  if (raw.includes('morro azul') || raw.includes('unidos_do_morro_azul')) return 'unidos_do_morro_azul';
  if (raw.includes('paz, música e alegria') || raw.includes('paz musica e alegria') || raw.includes('paz_musica_e_alegria')) return 'paz_musica_e_alegria';
  if (raw.includes('boa união') || raw.includes('boa uniao') || raw.includes('coelho da rocha') || raw.includes('boa_uniao_de_coelho_da_rocha')) return 'boa_uniao_de_coelho_da_rocha';
  if (raw.includes('alunos da penha') || raw.includes('alunos_da_penha_circular')) return 'alunos_da_penha_circular';
  if (raw.includes('aprendizes da penha') || raw.includes('aprendizes_da_penha_circular')) return 'aprendizes_da_penha_circular';
  if (raw.includes('além do horizonte') || raw.includes('alem do horizonte') || raw.includes('alem_do_horizonte')) return 'alem_do_horizonte';
  if (raw.includes('bangay')) return 'bangay';
  if (raw.includes('império ricardense') || raw.includes('imperio ricardense') || raw.includes('imperio_ricardense')) return 'imperio_ricardense';
  if (raw.includes('gato de bonsucesso') || raw.includes('gato_de_bonsucesso')) return 'gato_de_bonsucesso';
  if (raw.includes('força jovem') || raw.includes('forca jovem') || raw.includes('forca_jovem') || raw.includes('união cruzmaltina') || raw.includes('uniao cruzmaltina') || raw.includes('uniao_cruzmaltina')) return 'uniao_cruzmaltina';
  if (raw.includes('arame de ricardo') || raw.includes('arame_de_ricardo')) return 'arame_de_ricardo';
  if (raw.includes('raça rubro') || raw.includes('raca rubro') || raw.includes('raca_rubro_negra')) return 'raca_rubro_negra';
  if (raw.includes('acadêmicos de jacarepaguá') || raw.includes('academicos de jacarepagua') || raw.includes('academicos_de_jacarepagua')) return 'academicos_de_jacarepagua';
  if (raw.includes('guerreiros tricolores') || raw.includes('guerreiros_tricolores')) return 'guerreiros_tricolores';
  if (raw.includes('turma da paz') || raw.includes('tpm_madureira')) return 'tpm_madureira';
  if (raw.includes('unidos do cabral') || raw.includes('unidos_do_cabral')) return 'unidos_do_cabral';
  if (raw.includes('império de petrópolis') || raw.includes('imperio de petropolis') || raw.includes('imperio_petropolis')) return 'imperio_petropolis';
  if (raw.includes('vilar carioca') || raw.includes('vilar_carioca')) return 'uniao_do_vilar_carioca';
  if (raw.includes('unidos do anil') || raw.includes('unidos_anil') || raw.includes('unidos_do_anil')) return 'unidos_anil';
  if (raw.includes('canários') || raw.includes('canarios') || raw.includes('laranjeiras')) return 'canarios_laranjeiras';
  if (raw.includes('sacramento')) return 'unidos_do_sacramento';
  if (raw.includes('unidos da matriz') || raw.includes('unidos_da_matriz')) return 'unidos_da_matriz';
  if (raw.includes('difícil') || raw.includes('dificil')) return 'dificil_e_o_nome';
  if (raw.includes('uraiti')) return 'unidos_do_uraiti';
  if (raw.includes('união de rocha miranda') || raw.includes('uniao de rocha miranda') || raw.includes('uniao_de_rocha_miranda') || raw.includes('uniao_rocha_miranda')) return 'uniao_de_rocha_miranda';
  if (raw.includes('uniao_de_campo_grande_2015') || ((raw.includes('união de campo grande') || raw.includes('uniao de campo grande') || raw.includes('uniao_de_campo_grande')) && raw.includes('2015'))) return 'uniao_de_campo_grande_2015';
  if (raw.includes('união de campo grande') || raw.includes('uniao de campo grande') || raw.includes('uniao_de_campo_grande')) return 'uniao_de_campo_grande';
  if (raw.includes('império de campo grande') || raw.includes('imperio de campo grande') || raw.includes('imperio_de_campo_grande')) return 'imperio_de_campo_grande';
  if (raw.includes('acadêmicos de madureira') || raw.includes('academicos de madureira') || raw.includes('academicos_de_madureira')) return 'academicos_de_madureira';
  if (raw.includes('império da resistência') || raw.includes('imperio da resistencia') || raw.includes('imperio_da_resistencia')) return 'imperio_da_resistencia';
  if (raw.includes('casa_de_malandro')) return 'casa_de_malandro';
  if (raw.includes('valqueire')) return 'unidos_do_valqueire';
  if (raw.includes('império do vale') || raw.includes('imperio do vale') || raw.includes('imperio_do_vale')) return 'imperio_do_vale';
  if (raw.includes('delírio da zona oeste') || raw.includes('delirio da zona oeste') || raw.includes('delirio_da_zona_oeste')) return 'delirio_da_zona_oeste';
  if (raw.includes('américa samba e paixão') || raw.includes('america samba e paixao') || raw.includes('america_samba_e_paixao')) return 'america_samba_e_paixao';
  if (raw.includes('acadêmicos do anil') || raw.includes('academicos do anil') || raw.includes('academicos_do_anil')) return 'academicos_do_anil';
  if (raw.includes('balanço do irajá') || raw.includes('balanco do iraja') || raw.includes('balanco_do_iraja')) return 'balanco_do_iraja';
  if (raw.includes('colibri')) return 'colibri_de_mesquita';
  if (raw.includes('império da rainha') || raw.includes('imperio da rainha') || raw.includes('imperio_da_rainha') || raw.includes('coroa imperial') || raw.includes('coroa_imperial')) return 'imperio_da_rainha';
  if (raw.includes('capadócia') || raw.includes('capadocia')) return 'guardioes_da_capadocia';
  if (raw.includes('império da zona norte') || raw.includes('imperio da zona norte') || raw.includes('imperio_da_zona_norte')) return 'imperio_da_zona_norte';
  if (raw.includes('camisa 10') || raw.includes('camisa_10')) return 'camisa_10';
  if (raw.includes('rio minas') || raw.includes('rio_minas')) return 'uniao_rio_minas';
  if (raw.includes('insulana')) return 'nacao_insulana';
  if (raw.includes('matriz de são joão') || raw.includes('matriz de sao joao') || raw.includes('matriz_de_sao_joao')) return 'matriz_de_sao_joao';
  if (raw.includes('império da zona oeste') || raw.includes('imperio da zona oeste') || raw.includes('imperio_da_zona_oeste')) return 'imperio_da_zona_oeste';
  if (raw.includes('alvorada')) return 'paraiso_da_alvorada';
  if (raw.includes('valéria') || raw.includes('valeria')) return 'unidos_do_valeria';
  if (raw.includes('guaratiba')) return 'uniao_de_guaratiba';
  if (raw.includes('nação rubro') || raw.includes('nacao rubro') || raw.includes('nacao_rubro_negra')) return 'nacao_rubro_negra';
  if (raw.includes('unidos de queimados') || raw.includes('unidos_de_queimados') || raw.includes('queimados')) return 'unidos_de_queimados';
  if (raw.includes('guerreiros de jacarepaguá') || raw.includes('guerreiros de jacarepagua') || raw.includes('guerreiros_de_jacarepagua')) return 'guerreiros_de_jacarepagua';
  if (raw.includes('embalo do engenho novo') || raw.includes('embalo_do_engenho_novo') || raw.includes('embalo')) return 'embalo_do_engenho_novo';
  if (raw.includes('chora na rampa') || raw.includes('chora_na_rampa')) return 'chora_na_rampa';
  if (raw.includes('acadêmicos de pilares') || raw.includes('academicos de pilares') || raw.includes('academicos_de_pilares')) return 'academicos_de_pilares';
  if (raw.includes('cinelândia') || raw.includes('cinelandia')) return 'bohemios_da_cinelandia';
  if (raw.includes('samba é nosso') || raw.includes('samba e nosso') || raw.includes('samba_e_nosso')) return 'samba_e_nosso';
  if (raw.includes('campinho')) return 'unidos_do_campinho';
  return (schoolId || '').toLowerCase().trim();
}

/**
 * Retorna o enredo oficial de 2027 para uma agremiação (quando já cadastrado)
 */
export function getCanonical2027Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2027_ENREDOS[normId];
}

/**
 * Retorna o enredo oficial original de 2026 para uma agremiação
 */
export function getCanonical2026Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2026_ENREDOS[normId];
}

export const CANONICAL_2024_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  viradouro: {
    schoolId: 'viradouro',
    title: 'Arroboboi, Dangbé',
    themeType: 'Afro-Brasileiro'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Com a sorte virada pra lua segundo o testamento da cigana Esmeralda',
    themeType: 'Cultural'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Nosso destino é ser onça!',
    themeType: 'Mítico & Indígena'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Hutukara',
    themeType: 'Indígena & Crítica Social'
  },
  portela: {
    schoolId: 'portela',
    title: 'Um defeito de cor',
    themeType: 'Histórico & Literatura'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Gbalá - Viagem ao templo da criação!',
    themeType: 'Afro-Brasileiro'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'A Negra Voz do Amanhã',
    themeType: 'Homenagem'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Um delírio de Carnaval na Maceió de Rás Gonguila',
    themeType: 'Cultural'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Glória ao Almirante Negro',
    themeType: 'Histórico & Crítica Social'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Pede caju que dou... Pé de caju que dá!',
    themeType: 'Cultural & Lúdico'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'O conto de fados',
    themeType: 'Histórico & Cultural'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Lunário Perpétuo: A profética do saber popular',
    themeType: 'Cultural'
  },
  // SÉRIE OURO 2024
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'O Redentor do Sertão',
    themeType: 'Regional & Religioso'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Ilú-ọba Ọ̀yọ́: a gira dos ancestrais',
    themeType: 'Afro-Brasileiro'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Chão de devoção: orgulho ancestral',
    themeType: 'Afro-Brasileiro'
  },
  marica: {
    schoolId: 'marica',
    title: 'O esperançar do poeta',
    themeType: 'Homenagem & Poesia'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Que grande destino reservam pra você!',
    themeType: 'Homenagem'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Debret pintou, camelô gritou: compre 2 leve 3! Tudo para agradar o freguês!',
    themeType: 'Cultural & Crítica Social'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Doum e Amora: crianças para transformar o mundo!',
    themeType: 'Lúdico & Social'
  },
  niteroi: {
    schoolId: 'niteroi',
    title: 'Catopês – Um céu de fitas',
    themeType: 'Folclore & Regional'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'Maracanaú: Bem-vindos ao maior São João do Planeta!',
    themeType: 'Regional'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'Jorge da Capadócia',
    themeType: 'Religioso & Mítico'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Tendendém - O axé do epô pupá',
    themeType: 'Afro-Brasileiro'
  },
  em_cima_da_hora: {
    schoolId: 'em_cima_da_hora',
    title: 'A nossa luta continua',
    themeType: 'Crítica Social'
  },
  parque_acari: {
    schoolId: 'parque_acari',
    title: 'Ilê Aiyê, 50 anos de luta e de resistência',
    themeType: 'Afro-Brasileiro'
  },
  arranco: {
    schoolId: 'arranco',
    title: 'Nise - Reimaginação da Loucura',
    themeType: 'Homenagem & Ciência'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Sou Lia de Itamaracá cirandando a vida na beira do mar',
    themeType: 'Homenagem & Folclore'
  },
  sereno_campo_grande: {
    schoolId: 'sereno_campo_grande',
    title: '4 de dezembro',
    themeType: 'Religioso'
  }
};

/**
 * Retorna o enredo oficial original de 2024 para uma agremiação
 */
export function getCanonical2024Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2024_ENREDOS[normId];
}

export const CANONICAL_2023_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2023
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'O Aperreio do Cabra que o Excomungado Tratou com Má-Querença e o Santíssimo não Deu Guarida',
    themeType: 'Regional & Cordel'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'Rosa Maria Egipcíaca',
    themeType: 'Histórico & Religioso'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Nessa Festa, Eu Levo Fé!',
    themeType: 'Cultural & Religioso'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Brava Gente! O Grito dos Excluídos no Bicentenário da Independência',
    themeType: 'Histórico & Crítica Social'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'As Áfricas que a Bahia Canta',
    themeType: 'Afro-Brasileiro'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Ô Zeca, o Pagode Onde É que É? Andei Descalço, Carroça e Trem, Procurando por Xerém, Pra Te Ver, Pra Te Abraçar, Pra Beber e Batucar!',
    themeType: 'Homenagem & Música'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Delírios de Um Paraíso Vermelho',
    themeType: 'Cultural & Crítica Social'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Mogangueiro da Cara Preta',
    themeType: 'Regional & Folclore'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'É Onda Que Vai... É Onda que Vem... Serei a Baía de Todos os Santos a Se Mirar no Samba da Minha Terra',
    themeType: 'Regional & Cultural'
  },
  portela: {
    schoolId: 'portela',
    title: 'O Azul que Vem do Infinito',
    themeType: 'Histórico & Centenário'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Terra de Meu Céu, Estrelas de Meu Chão',
    themeType: 'Regional & Artesanato'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Lugares de Arlindo',
    themeType: 'Homenagem & Samba'
  },

  // SÉRIE OURO 2023
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'A Invenção da Amazônia',
    themeType: 'Regional & Cultural'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Baião de Mouros',
    themeType: 'Regional & Histórico'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Mulheres de Barro',
    themeType: 'Regional & Artesanato'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Cores do Axé',
    themeType: 'Afro-Brasileiro'
  },
  niteroi: {
    schoolId: 'niteroi',
    title: 'O Carnaval da Vitória',
    themeType: 'Histórico & Cultural'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'O Encontro das Águias no Templo de Momo',
    themeType: 'Homenagem & Centenário'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'O Achamento do Velho Mundo',
    themeType: 'Crítica Social & Irreverência'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'São João, São Luís, Maranhão! Acende a Fogueira do Meu Coração!',
    themeType: 'Regional & Folclore'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'Aganjú - A Visão do Fogo, A Voz do Trovão no Reino de Oyó',
    themeType: 'Afro-Brasileiro'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'A Fantástica Fábrica da Alegria',
    themeType: 'Lúdico'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Liberte Nosso Sagrado: O Legado Ancestral de Mãe Meninazinha de Oxum',
    themeType: 'Afro-Brasileiro'
  },
  arranco: {
    schoolId: 'arranco',
    title: 'Zé Espinguela - Chão do Meu Terreiro',
    themeType: 'Histórico & Samba'
  },
  em_cima_da_hora: {
    schoolId: 'em_cima_da_hora',
    title: 'Esperança, Presente!',
    themeType: 'Crítica Social'
  },
  lins_imperial: {
    schoolId: 'lins_imperial',
    title: 'Madame Satã: Resistir Para Existir',
    themeType: 'Histórico & Biográfico'
  },
  uniao_de_jacarepagua: {
    schoolId: 'uniao_de_jacarepagua',
    title: 'Manoel Congo, Mariana Crioula - Heróis da Liberdade no Vale do Café',
    themeType: 'Histórico & Afro-Brasileiro'
  }
};

/**
 * Retorna o enredo oficial original de 2023 para uma agremiação
 */
export function getCanonical2023Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2023_ENREDOS[normId];
}

export const CANONICAL_2022_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2022
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Fala, Majeté! Sete Chaves de Exu',
    themeType: 'Afro-Brasileiro'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Empretecer o Pensamento é Ouvir a Voz da Beija-Flor',
    themeType: 'Afro-Brasileiro & Crítica Social'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'Não há Tristeza que possa Suportar tanta Alegria',
    themeType: 'Histórico & Carnaval'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Canta, canta, minha gente! A Vila é de Martinho!',
    themeType: 'Homenagem & Samba'
  },
  portela: {
    schoolId: 'portela',
    title: 'Igi Osè Baobá',
    themeType: 'Afro-Brasileiro & Natureza'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Resistência',
    themeType: 'Afro-Brasileiro & Resistência'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'Angenor, José & Laurindo',
    themeType: 'Homenagem & Baluartes'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Batuque ao Caçador',
    themeType: 'Afro-Brasileiro & Oxóssi'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Waranã - A Reexistência Vermelha',
    themeType: 'Indígena & Lenda'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Meninos, eu vivi... Onde canta o sabiá, onde cantam Dalva e Lamartine',
    themeType: 'Homenagem & Memória'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Ka Ríba Tí Ye - Que Nossos Caminhos se Abram',
    themeType: 'Afro-Brasileiro'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Minha Vida é uma Peça',
    themeType: 'Homenagem'
  },

  // SÉRIE OURO 2022
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Mangangá',
    themeType: 'Afro-Brasileiro & Capoeira'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'O Caçador que traz Alegrias',
    themeType: 'Afro-Brasileiro'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'O Vendedor de Orações',
    themeType: 'Religioso & Homenagem'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'A Meia-Noite dos Tambores Silenciosos',
    themeType: 'Afro-Brasileiro & Maracatu'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Iroko - É Tempo de Xirê',
    themeType: 'Afro-Brasileiro'
  },
  academicos_do_sossego: {
    schoolId: 'academicos_do_sossego',
    title: 'Visões Xamânicas',
    themeType: 'Indígena & Espiritual'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'Deu Castor na Cabeça',
    themeType: 'Homenagem & Cultura Popular'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Cobra Coral, Papagaio-Vintém. #VESTIRUBRONEGRO não tem pra ninguém',
    themeType: 'Homenagem & Flamengo'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Samba de Quilombo - A Resistência pela Raiz',
    themeType: 'Afro-Brasileiro & Quilombo'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'Pequena África: da Escravidão ao Pertencimento - Camadas de Memórias entre o Mar e o Morro',
    themeType: 'Histórico & Afro-Brasileiro'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Santa Dulce dos Pobres - O Anjo Bom da Bahia',
    themeType: 'Religioso & Homenagem'
  },
  lins_imperial: {
    schoolId: 'lins_imperial',
    title: 'Mussum Pra Sempris - Traga o Mé que hoje com a Lins vai ter muito samba no pé!',
    themeType: 'Homenagem & Humor'
  },
  em_cima_da_hora: {
    schoolId: 'em_cima_da_hora',
    title: '33 - Destino Dom Pedro II',
    themeType: 'Histórico & Ferrovia'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Axé! Milton Gonçalves no Catupé da Santa Cruz',
    themeType: 'Homenagem & Afro-Brasileiro'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'O Amor Preto Cura: Chica Xavier, a Mãe Baiana do Brasil',
    themeType: 'Homenagem & Afro-Brasileiro'
  }
};

/**
 * Retorna o enredo oficial original de 2022 para uma agremiação
 */
export function getCanonical2022Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2022_ENREDOS[normId];
}

export const CANONICAL_2020_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2020
  viradouro: {
    schoolId: 'viradouro',
    title: 'Viradouro de Alma Lavada',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Tata Londirá: o Canto do Caboclo no Quilombo de Caxias',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Elza Deusa Soares',
    themeType: 'Homenagem & Música'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Se Essa Rua Fosse Minha',
    themeType: 'Cultural & Poético'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'O Rei Negro do Picadeiro',
    themeType: 'Homenagem & Circo'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'A Verdade vos fará Livre',
    themeType: 'Crítica Social & Religioso'
  },
  portela: {
    schoolId: 'portela',
    title: 'Guajupiá - Terra sem Males',
    themeType: 'Indígena & Mítico'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Gigante pela própria Natureza: Jaçanã e um Índio chamado Brasil',
    themeType: 'Indígena & Histórico'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Onde Moram os Sonhos',
    themeType: 'Cultural & Arquitetura'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'O Conto do Vigário',
    themeType: 'Crítica Social & Humor'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'O Santo e o Rei: Encantarias de Sebastião',
    themeType: 'Religioso & Folclore'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Pedra',
    themeType: 'Cultural & Histórico'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Nas Encruzilhadas da Vida, entre becos, ruas e vielas, a Sorte está Lançada: Salvem-se quem puder!',
    themeType: 'Crítica Social'
  },

  // SÉRIE OURO 2020
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Só dá Lalá',
    themeType: 'Homenagem & Carnaval'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Ginga',
    themeType: 'Afro-Brasileiro & Capoeira'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'O que é que a Baiana tem? Do Bonfim à Sapucaí',
    themeType: 'Regional & Homenagem'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Marta do Brasil - Chorar no Começo para Sorrir no Fim',
    themeType: 'Homenagem & Esporte'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'A Voz da Liberdade',
    themeType: 'Afro-Brasileiro & Histórico'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Quimeras de um Eterno Aprendiz',
    themeType: 'Cultural & Educação'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Santa Cruz de Barbalha - Um conto popular no Cariri Cearense',
    themeType: 'Regional & Folclore'
  },
  academicos_do_sossego: {
    schoolId: 'academicos_do_sossego',
    title: 'Os Tambores de Olokun',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Lugar de Mulher é onde ela Quiser!',
    themeType: 'Social & Feminismo'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'Memórias de um Griô: a Diáspora Africana numa Idade nada Moderna e muito menos Contemporânea',
    themeType: 'Afro-Brasileiro & Histórico'
  },
  vigario_geral: {
    schoolId: 'vigario_geral',
    title: 'O Conto do Vigário',
    themeType: 'Crítica Social & Humor'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Elos da Eternidade',
    themeType: 'Filosófico & Religioso'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'Eu que te Benzo, Deus que te Cura',
    themeType: 'Religioso & Folclore'
  },
  renascer_de_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'Eu que te Benzo, Deus que te Cura',
    themeType: 'Religioso & Folclore'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'A Guerreira Negra que Dominou Dois Mundos',
    themeType: 'Afro-Brasileiro & Histórico'
  }
};

/**
 * Retorna o enredo oficial original de 2020 para uma agremiação
 */
export function getCanonical2020Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2020_ENREDOS[normId];
}

export const CANONICAL_2019_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2019
  mangueira: {
    schoolId: 'mangueira',
    title: 'História pra Ninar Gente Grande',
    themeType: 'Histórico & Crítica Social'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'Viraviradouro!',
    themeType: 'Mítico & Lúdico'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Em Nome do Pai, do Filho e dos Santos, a Vila canta a Cidade de Pedro',
    themeType: 'Histórico & Cidade'
  },
  portela: {
    schoolId: 'portela',
    title: 'Na Madureira Moderníssima, Hei Sempre de Ouvir Cantar uma Sabiá',
    themeType: 'Homenagem & Música'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Xangô',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Eu sou o Tempo. Tempo é Vida',
    themeType: 'Filosófico & Mítico'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Cada Macaco no seu Galho. Ó, meu Pai! Me dê o Pão que eu não Morro de Fome!',
    themeType: 'Crítica Social & Fábulas'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'O Salvador da Pátria',
    themeType: 'Crítica Social & Humor'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Quem Nunca...? Que Atire a Primeira Pedra',
    themeType: 'Crítica Social & Comportamento'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'A Peleja Poética entre Rachel e Alencar no Avarandado do Céu',
    themeType: 'Literatura & Homenagem'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Quem não viu, vai ver... As Fábulas do Beija-Flor',
    themeType: 'Retrospectiva & Fábulas'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'E o Samba Sambou...',
    themeType: 'Crítica & Carnaval'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Me dá um Dinheiro aí',
    themeType: 'Crítica Social & Humor'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'O que é, o que é?',
    themeType: 'Música & Homenagem'
  },

  // SÉRIE OURO 2019
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'A Fé que Emerge das Águas',
    themeType: 'Religioso & Mítico'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'Igbá Cubango - A Alma das Coisas e a Arte dos Milagres',
    themeType: 'Afro-Brasileiro & Arte'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Antônio Pitanga - Um Negro em Movimento',
    themeType: 'Homenagem & Cinema'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Império do Café, o Vale da Esperança',
    themeType: 'Histórico & Regional'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Ruth de Souza – Senhora Liberdade, Abre as Asas sobre Nós',
    themeType: 'Homenagem & Teatro'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Qualquer Semelhança não terá sido mera Coincidência',
    themeType: 'Crítica Social & Literatura'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'Dois de Fevereiro, no Rio Vermelho',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'Do Ventre da Terra, Raízes para o Mundo',
    themeType: 'Afro-Brasileiro & Gastronomia'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'O Frasco do Bandoleiro',
    themeType: 'Regional & Cordel'
  },
  unidos_da_ponte: {
    schoolId: 'unidos_da_ponte',
    title: 'Oferendas',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'Bananas para o Preconceito',
    themeType: 'Crítica Social & Cultural'
  },
  academicos_do_sossego: {
    schoolId: 'academicos_do_sossego',
    title: 'Não se meta com minha fé, acredito em quem quiser',
    themeType: 'Religioso & Tolerância'
  },
  alegria_da_zona_sul: {
    schoolId: 'alegria_da_zona_sul',
    title: 'Saravá, Umbanda!',
    themeType: 'Afro-Brasileiro & Religioso'
  }
};

/**
 * Retorna o enredo oficial original de 2019 para uma agremiação
 */
export function getCanonical2019Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2019_ENREDOS[normId];
}

export const CANONICAL_2018_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2018
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Monstro é Aquele que não sabe Amar. Os Filhos Abandonados da Pátria que os pariu',
    themeType: 'Crítica Social & Fábulas'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Meu Deus, meu Deus, está Extinta a Escravidão?',
    themeType: 'Histórico & Crítica Social'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'Senhoras do Ventre do Mundo',
    themeType: 'Afro-Brasileiro & Feminino'
  },
  portela: {
    schoolId: 'portela',
    title: 'De Repente de Lá Pra Cá e Dirrepente de Cá Pra Lá',
    themeType: 'Regional & Migração'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'Com Dinheiro ou sem Dinheiro, eu Brinco!',
    themeType: 'Carnaval & Crítica Social'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'Namastê: a Estrela que habita em mim saúda a que existe em você',
    themeType: 'Cultural & Espiritualidade'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Um Coração Urbano: Miguel, o Arcanjo das Artes, saúda o povo e pede passagem',
    themeType: 'Homenagem & Teatro'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Uma Noite Real no Museu Nacional',
    themeType: 'Histórico & Museu'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'Corra que o Futuro vem aí!',
    themeType: 'Futurista & Ciência'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Brasil Bom de Boca',
    themeType: 'Gastronomia & Cultura'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Academicamente Popular',
    themeType: 'Homenagem & Carnaval'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Vai para o Trono ou não Vai?',
    themeType: 'Homenagem & Televisão'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'O Império do Samba na Rota da China',
    themeType: 'Cultural & Internacional'
  },

  // SÉRIE OURO 2018
  viradouro: {
    schoolId: 'viradouro',
    title: 'Vira a Cabeça, pira o Coração. Loucos Gênios da Criação',
    themeType: 'Cultural & Genialidade'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'O Eldorado Submerso - Delírio Tupi-Parintintin',
    themeType: 'Indígena & Folclore'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Rainhas do Rádio - Nas Ondas da Emoção, o Tigre Coroa as Divas da Canção!',
    themeType: 'Homenagem & Rádio'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Mojú, Magé, Mojubá - Sinfonias e Batuques',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'O Rei que Bordou o Mundo',
    themeType: 'Homenagem & Arte Popular'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'No Pregão da Folia sou Comerciante da Alegria e com a Estácio Boto Banca na Avenida',
    themeType: 'Comércio & Carnaval'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'Olubajé – Um Banquete para o Rei',
    themeType: 'Afro-Brasileiro & Religioso'
  },
  alegria_da_zona_sul: {
    schoolId: 'alegria_da_zona_sul',
    title: 'Bravos Malês! A Saga de Luiza Mahin',
    themeType: 'Afro-Brasileiro & Resistência'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'Renascer de Flechas e de Lobos',
    themeType: 'Literatura & Mítico'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'No Vôo Mágico da Esperança, quem Acredita sempre Alcança',
    themeType: 'Lúdico & Esperança'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'Madeira Matriz',
    themeType: 'Artesanato & Xilogravura'
  },
  unidos_de_bangu: {
    schoolId: 'unidos_de_bangu',
    title: 'A Travessia da Calunga Grande e a Nobreza Negra no Brasil',
    themeType: 'Afro-Brasileiro & Histórico'
  },
  academicos_do_sossego: {
    schoolId: 'academicos_do_sossego',
    title: 'Ritualis',
    themeType: 'Antropológico & Rituais'
  }
};

/**
 * Retorna o enredo oficial original de 2018 para uma agremiação
 */
export function getCanonical2018Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2018_ENREDOS[normId];
}

export const CANONICAL_2017_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2017
  portela: {
    schoolId: 'portela',
    title: 'Quem nunca sentiu o corpo arrepiar ao ver esse Rio passar...',
    themeType: 'Poético & Rio de Janeiro / Rio Doce'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'As mil e uma noites de uma ‘Mocidade’ prá lá de Marrakesh',
    themeType: 'Marrocos & Árabe'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'A Divina Comédia do Carnaval',
    themeType: 'Literatura & Carnaval'
  },
  mangueira: {
    schoolId: 'mangueira',
    title: 'Só com a Ajuda do Santo',
    themeType: 'Fé & Religiosidade Popular'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Ivete do rio ao Rio!',
    themeType: 'Homenagem & Música'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'A Virgem dos Lábios de Mel - Iracema',
    themeType: 'Literatura & Indígena'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: 'Xingu, o clamor que vem da floresta!',
    themeType: 'Indígena & Preservação'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Nzara Ndembu - Glória ao Senhor Tempo',
    themeType: 'Afro-Brasileiro & Candomblé de Angola'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Onisuáquimalipanse (Envergonhe-se quem pensar mal disso)',
    themeType: 'Sátira & História'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: 'O Som da Cor',
    themeType: 'Música Negra & Afro'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Música na alma, inspiração de uma nação',
    themeType: 'Música & Homenagem'
  },
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'Carnavaleidoscópio Tropifágico',
    themeType: 'Tropicália & Movimento Modernista'
  },

  // SÉRIE OURO 2017
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Meu quintal é maior do que o mundo',
    themeType: 'Literatura & Manoel de Barros'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'E todo menino é um Rei',
    themeType: 'Infância & Fantasia'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'É! O moleque desceu o São Carlos, pegou um sonho e partiu com a Estácio!',
    themeType: 'Homenagem & Gonzaguinha'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'Ossaim: o poder da cura',
    themeType: 'Afro-Brasileiro & Orixás'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'O Abre-alas que as Marchinhas vão passar! Porto da Pedra é quem vai ganhar... seu coração!',
    themeType: 'Marchinhas & Carnaval Tradicional'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'No saçarico do Marquês, tem mais um freguês. Viriato Ferreira',
    themeType: 'Homenagem & Carnavalesco'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'O Último dos Profetas',
    themeType: 'Arte Barroca & Aleijadinho'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'Versando Nogueira nos cem anos do ritmo que é nó na madeira!',
    themeType: 'Homenagem & João Nogueira'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Vilões - o verso do inverso',
    themeType: 'Cultura Pop & Vilões'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'O Papel e o Mar',
    themeType: 'Histórico & Literatura'
  },
  academicos_do_sossego: {
    schoolId: 'academicos_do_sossego',
    title: 'Zezé Motta - A deusa de ébano!',
    themeType: 'Homenagem & Atriz'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Vou levar somente o que couber no bolso e no coração... uma viagem de sabedoria além da imaginação',
    themeType: 'Contos & Fantasia'
  },
  alegria_da_zona_sul: {
    schoolId: 'alegria_da_zona_sul',
    title: 'Vou festejar com Beth Carvalho, a Madrinha do Samba',
    themeType: 'Homenagem & Beth Carvalho'
  },
  curicica: {
    schoolId: 'curicica',
    title: 'O importante é ser feliz e mais nada!',
    themeType: 'Felicidade & Cultura Popular'
  }
};

/**
 * Retorna o enredo oficial original de 2017 para uma agremiação
 */
export function getCanonical2017Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2017_ENREDOS[normId];
}

export const CANONICAL_2016_ENREDOS: Record<string, CanonicalEnredoInfo> = {
  // GRUPO ESPECIAL 2016
  mangueira: {
    schoolId: 'mangueira',
    title: 'Maria Bethânia: a menina dos olhos de Oyá',
    themeType: 'Homenagem & Música Popular'
  },
  tijuca: {
    schoolId: 'tijuca',
    title: 'Semeando sorriso, a Tijuca festeja o solo sagrado!',
    themeType: 'Agricultura & Brasil'
  },
  portela: {
    schoolId: 'portela',
    title: 'No voo da Águia, uma viagem sem fim...',
    themeType: 'Viagens & Desbravadores'
  },
  salgueiro: {
    schoolId: 'salgueiro',
    title: 'A Ópera dos Malandros',
    themeType: 'Malandragem & Teatro Musical'
  },
  beija_flor: {
    schoolId: 'beija_flor',
    title: 'Mineirinho genial! Nova Lima - Cidade natal. Marquês de Sapucaí, o poeta imortal!',
    themeType: 'Homenagem & Literatura'
  },
  imperatriz: {
    schoolId: 'imperatriz',
    title: '"É o amor, que mexe com a minha cabeça e me deixa assim". Do sonho de um caipira, nascem os filhos do Brasil',
    themeType: 'Homenagem & Sertanejo'
  },
  grande_rio: {
    schoolId: 'grande_rio',
    title: 'Fui no Itororó beber água, não achei. Mas achei a bela Santos, e por ela me apaixonei...',
    themeType: 'Cidades & Santos'
  },
  vila_isabel: {
    schoolId: 'vila_isabel',
    title: "Memórias do 'Pai Arraia' - um sonho pernambucano, um legado brasileiro!",
    themeType: 'Homenagem & Miguel Arraes'
  },
  sao_clemente: {
    schoolId: 'sao_clemente',
    title: 'Mais de mil palhaços no salão!',
    themeType: 'Circo & Humor'
  },
  mocidade: {
    schoolId: 'mocidade',
    title: 'O Brasil de La Mancha: sou Miguel, Padre Miguel. Sou Cervantes, sou Quixote cavaleiro, Pixote brasileiro',
    themeType: 'Literatura & Dom Quixote'
  },
  uniao_da_ilha: {
    schoolId: 'uniao_da_ilha',
    title: 'Olímpico por natureza, todo mundo se encontra no Rio!',
    themeType: 'Olimpíadas & Rio 2016'
  },
  estacio_de_sa: {
    schoolId: 'estacio_de_sa',
    title: 'Salve Jorge! O guerreiro na fé',
    themeType: 'Fé & São Jorge'
  },

  // SÉRIE OURO 2016
  tuiuti: {
    schoolId: 'tuiuti',
    title: 'A Farra do Boi',
    themeType: 'Folclore & Bumba Meu Boi'
  },
  unidos_padre_miguel: {
    schoolId: 'unidos_padre_miguel',
    title: 'O Quinto dos Infernos!',
    themeType: 'Histórico & Ouro do Brasil'
  },
  viradouro: {
    schoolId: 'viradouro',
    title: 'O Alabê de Jerusalém, a saga de Ogundana!',
    themeType: 'Musical & Épico Religioso'
  },
  imperio_serrano: {
    schoolId: 'imperio_serrano',
    title: 'Silas canta Serrinha!',
    themeType: 'Homenagem & Silas de Oliveira'
  },
  porto_da_pedra: {
    schoolId: 'porto_da_pedra',
    title: 'Palhaço Carequinha, paixão e orgulho de São Gonçalo. Tá certo ou não tá?',
    themeType: 'Homenagem & Circo'
  },
  cubango: {
    schoolId: 'cubango',
    title: 'Um banho de mar à fantasia',
    themeType: 'Carnaval Antigo & Fantasia'
  },
  imperio_da_tijuca: {
    schoolId: 'imperio_da_tijuca',
    title: 'O tempo ruge, A Sapucaí é grande e o Império aplaude o Felomenal!',
    themeType: 'Homenagem & Giovanni Improtta'
  },
  renascer_jacarepagua: {
    schoolId: 'renascer_jacarepagua',
    title: 'Ibejís - Nas brincadeiras de criança: os orixás que viraram santos no Brasil',
    themeType: 'Afro-Brasileiro & Cosme e Damião'
  },
  inocentes: {
    schoolId: 'inocentes',
    title: 'Cacá Diegues - Retratos de um Brasil em cena!',
    themeType: 'Homenagem & Cinema Novo'
  },
  alegria_da_zona_sul: {
    schoolId: 'alegria_da_zona_sul',
    title: 'Ogum',
    themeType: 'Afro-Brasileiro & Orixás'
  },
  curicica: {
    schoolId: 'curicica',
    title: 'Corações Mamulengos',
    themeType: 'Teatro de Bonecos & Folclore'
  },
  santa_cruz: {
    schoolId: 'santa_cruz',
    title: 'Diz mata! Digo verde. A natureza veste a incerteza. E o amanhã?',
    themeType: 'Ecológico & Preservação'
  },
  rocinha: {
    schoolId: 'rocinha',
    title: 'Nova Roma é Brasil, Brasil é Rocinha!',
    themeType: 'Antropologia & Darcy Ribeiro'
  },
  caprichosos_de_pilares: {
    schoolId: 'caprichosos_de_pilares',
    title: 'Tem gringo no samba!',
    themeType: 'Sátira & Turismo / Estrangeiros'
  }
};

/**
 * Retorna o enredo oficial original de 2016 para uma agremiação
 */
export function getCanonical2016Enredo(schoolId?: string, schoolName?: string): CanonicalEnredoInfo | undefined {
  const normId = normalizeCanonicalSchoolId(schoolId, schoolName);
  return CANONICAL_2016_ENREDOS[normId];
}








