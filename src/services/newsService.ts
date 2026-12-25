import { NewsArticle, NewsCategory, NewsComment, NewsExportFormat, NewsPortal } from '../types/news';
import { School } from '../types/carnaval';
import { SeasonMonthId } from '../types/seasonCycle';
import { TransferEvent } from '../types/professionals';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { EnredoAnnouncementEvent, isEnredoAnnounced } from './enredoLifecycleService';
import { ParadeEditorialReport } from '../types/alegoria3d';

export class NewsService {
  private static STORAGE_KEY = 'samba_manager_folia_news_v1';

  /**
   * Converte uma notícia para o formato JSON estrito requisitado pelo sistema
   */
  public static exportArticleAsJson(article: NewsArticle): NewsExportFormat {
    return {
      noticia: {
        portal: article.portal,
        dataTemporada: article.dataTemporada,
        manchete: article.manchete,
        subtitulo: article.subtitulo,
        corpo: article.corpo,
        categoria: article.categoria,
        escolaEnvolvida: article.escolaEnvolvida,
        impactoMoral: article.impactoMoral,
        comentarios: article.comentarios
      }
    };
  }

  /**
   * Carrega notícias armazenadas ou inicializa com notícias base
   */
  public static loadNews(currentYear: number, schools: School[]): NewsArticle[] {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = window.localStorage.getItem(`${this.STORAGE_KEY}_${currentYear}`);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Garante IDs estritamente únicos mesmo se o storage possuir duplicidades legadas
            const seenIds = new Set<string>();
            const sanitized: NewsArticle[] = [];
            parsed.forEach((art, idx) => {
              let uniqueId = art.id;
              if (!uniqueId || seenIds.has(uniqueId)) {
                uniqueId = `${art.id || 'news'}_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 6)}`;
              }
              seenIds.add(uniqueId);
              sanitized.push({ ...art, id: uniqueId });
            });
            return sanitized;
          }
        }
      }
    } catch (e) {
      console.warn('Erro ao carregar notícias do storage:', e);
    }

    const initial = this.generateInitialNewsCatalog(currentYear, schools);
    this.saveNews(currentYear, initial);
    return initial;
  }

  public static saveNews(currentYear: number, newsList: NewsArticle[]): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const deduped = this.mergeUniqueArticles([], newsList);
    const storageKey = `${this.STORAGE_KEY}_${currentYear}`;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(deduped));
      return;
    } catch {
      // Fallback: se o storage atingir a cota por conta de imagens 3D em base64,
      // preserva os snapshots completos das 8 matérias ilustradas mais recentes
      // e limpa apenas imageDataUrl das mais antigas (mantendo blueprints 3D interativos).
      try {
        let keptIllustrated = 0;
        const compacted = deduped.map((art) => {
          if (!art.alegoriaSnapshots?.length && !art.editorialReport?.snapshots?.length) {
            return art;
          }
          keptIllustrated += 1;
          if (keptIllustrated <= 8) return art;
          return {
            ...art,
            alegoriaSnapshots: art.alegoriaSnapshots?.map((s) => ({ ...s, imageDataUrl: '' })),
            editorialReport: art.editorialReport
              ? {
                  ...art.editorialReport,
                  snapshots: art.editorialReport.snapshots.map((s) => ({ ...s, imageDataUrl: '' }))
                }
              : undefined
          };
        });
        window.localStorage.setItem(storageKey, JSON.stringify(compacted));
      } catch (e) {
        console.warn('Erro ao salvar notícias compactadas no storage:', e);
      }
    }
  }

  /**
   * Mescla listas de notícias evitando duplicação de artigos com o mesmo ID determinístico
   * (especialmente anúncios oficiais de enredo).
   */
  public static mergeUniqueArticles(existing: NewsArticle[], incoming: NewsArticle[]): NewsArticle[] {
    const seenIds = new Set<string>();
    const merged: NewsArticle[] = [];
    for (const art of [...incoming, ...existing]) {
      if (!art) continue;
      if (art.id && seenIds.has(art.id)) {
        continue;
      }
      const finalId = art.id || `news_${Date.now()}_${merged.length}`;
      seenIds.add(finalId);
      merged.push(art.id === finalId ? art : { ...art, id: finalId });
    }
    return merged;
  }

  /**
   * Gera notícia bombástica no Mercado da Folia quando ocorre uma contratação
   */
  public static generateTransferNewsArticle(
    transfer: TransferEvent,
    schools: School[]
  ): NewsArticle {
    const school = schools.find((s) => s.id === transfer.newSchoolId);
    const schoolName = school ? cleanSchoolName(school) : transfer.newSchoolName;
    const prevSchool = transfer.previousSchoolName || 'agremiação rival';

    const isDupla = transfer.mode === 'dupla';
    const isSeparacao = transfer.mode === 'separacao_dupla';

    let portal: NewsPortal = 'Portal SRzd / Carnavalesco';
    let manchete = '';
    let subtitulo = '';
    let corpo = '';
    let impactoMoral = 6;

    if (transfer.role === 'carnavalesco') {
      if (isSeparacao) {
        portal = 'Resenha dos Sambistas';
        manchete = `Fim da parceria! ${transfer.professionalName} rompe dupla e aposta em projeto solo milionário na ${schoolName}`;
        subtitulo = `Após temporadas vitoriosas em conjunto, artista assume sozinho o barracão com promessa de autonomia estética total.`;
        corpo = `O mercado do Carnaval Carioca foi sacudido com a confirmação de que ${transfer.professionalName} decidiu trilhar voo solo e assinou com a ${schoolName}. A negociação, mantida em sigilo absoluto até a última assinatura, garante ao profissional um dos maiores orçamentos de barracão da Cidade do Samba. Nos bastidores da antiga escola, a notícia causou espanto, mas a diretoria da ${schoolName} comemora a chegada de uma mente criativa pronta para remodelar a identidade visual da agremiação para a disputa do próximo campeonato.`;
        impactoMoral = 7;
      } else {
        portal = 'Portal SRzd / Carnavalesco';
        manchete = `Bomba no Sambódromo: ${schoolName} contrata carnavalesco renomado ${transfer.professionalName}`;
        subtitulo = `Movimentação audaciosa garante artista consagrado com carta branca para criação do enredo e barracão de luxo.`;
        corpo = `A ${schoolName} deu a resposta que a sua comunidade tanto cobrava ao anunciar a contratação de ${transfer.professionalName} para comandar o projeto do Carnaval. A diretoria desembolsou luvas generosas de R$ ${transfer.valueBonus.toLocaleString('pt-BR')} para vencer a concorrência de outras agremiações e fechar com o artista. O carnavalesco já solicitou reuniões com a comissão de frente e a direção de harmonia para integrar os primeiros conceitos do espetáculo.`;
        impactoMoral = 8;
      }
    } else if (transfer.role === 'interprete') {
      if (isDupla) {
        portal = 'G1 Carnaval';
        manchete = `Super Dupla no Carro de Som: ${schoolName} une ${transfer.professionalName} e ${transfer.partnerName || 'parceiro de peso'} no microfone`;
        subtitulo = `Agremiação aposta em potência vocal compartilhada para garantir nota máxima em Samba-Enredo e Harmonia.`;
        corpo = `Em uma cartada histórica para o carro de som da Marquês de Sapucaí, a ${schoolName} anunciou a formação de uma parceria de peso no microfone oficial. A união entre ${transfer.professionalName} e ${transfer.partnerName || 'novo parceiro'} promete combinar potência nos agudos com condução melódica precisa. A diretoria aposta que a alternância de vozes dará fôlego extra aos 70 minutos de desfile na passarela.`;
        impactoMoral = 8;
      } else if (isSeparacao) {
        portal = 'Portal SRzd / Carnavalesco';
        manchete = `Voo solo no microfone: ${transfer.professionalName} deixa parceria e assume como voz principal da ${schoolName}`;
        subtitulo = `Cantor assume a responsabilidade única de conduzir o hino da escola após encerrar ciclo em dupla.`;
        corpo = `A dança das cadeiras dos cantores do samba fez mais uma vítima na Sapucaí. ${transfer.professionalName} encerrou sua fase cantando em dupla e foi apresentado na quadra da ${schoolName} como o único dono do microfone número 1. Com salário anual estimado em R$ ${transfer.valueSalary.toLocaleString('pt-BR')}, o artista prometeu levar o canto da comunidade ao patamar mais alto da avenida.`;
        impactoMoral = 7;
      } else {
        portal = 'Voz do Terreiro';
        manchete = `Grito de guerra afinado: ${transfer.professionalName} é a nova voz da ${schoolName}`;
        subtitulo = `Comunidade abraça chegada do intérprete que promete incendiar os ensaios de quadra e a Sapucaí.`;
        corpo = `A quadra da ${schoolName} veio abaixo com o anúncio oficial de ${transfer.professionalName} no comando do carro de som. O intérprete, que coleciona atuações memoráveis na avenida, agradeceu a confiança dos segmentos da escola e garantiu que o hino oficial será defendido com a garra de quem conhece a raiz do morro.`;
        impactoMoral = 8;
      }
    } else if (transfer.role === 'mestreBateria') {
      portal = 'Resenha dos Sambistas';
      manchete = `Trovão na Sapucaí: ${transfer.professionalName} assume o comando da bateria da ${schoolName}`;
      subtitulo = `Mestre traz novas bossas e afinação arrojada para buscar as notas máximas do júri oficial.`;
      corpo = `A ${schoolName} mudou o comando dos seus ritmistas ao trazer ${transfer.professionalName}. Com bagagem pesada e passagens consagradas em grandes escolas, o mestre chega prometendo implantar um ritmo cadenciado, afinações de surdo precisas e paradinhas estratégicas que casem com a evolução da comunidade.`;
      impactoMoral = 7;
    } else if (transfer.role === 'mestreSalaPortaBandeira') {
      portal = 'Portal SRzd / Carnavalesco';
      manchete = `Nobreza na passarela: ${schoolName} fecha com o casal ${transfer.professionalName}`;
      subtitulo = `Defensores do pavilhão chegam com status de gabarito para buscar o 40 absoluto dos jurados.`;
      corpo = `A disputa pelo 1º Casal de Mestre-Sala e Porta-Bandeira terminou com festa na ${schoolName}. A agremiação fechou a contratação de ${transfer.professionalName}, reconhecidos pela elegância clássica, velocidade no bailado e respeito irretocável à bandeira da escola. O contrato prevê ateliê exclusivo e treinamento intensivo com preparadores de dança.`;
      impactoMoral = 9;
    } else {
      portal = 'G1 Carnaval';
      manchete = `Reforço estratégico: ${schoolName} anuncia ${transfer.professionalName} para liderar ${transfer.roleName}`;
      subtitulo = `Contratação fecha o time de ponta da escola para a disputa do próximo título.`;
      corpo = `A ${schoolName} deu mais um passo na estruturação da sua equipe técnica ao confirmar ${transfer.professionalName} na função de ${transfer.roleName}. O profissional já iniciou os trabalhos de planejamento para o próximo carnaval.`;
      impactoMoral = 6;
    }

    const comentarios: NewsComment[] = [
      {
        autor: `Presidente da ${schoolName}`,
        tipo: 'DIRETORIA',
        texto: `Fomos ao mercado buscar quem tem compromisso com a vitória e DNA vencedor. A ${schoolName} entra na avenida para ser campeã e esse reforço mostra a nossa força!`
      },
      {
        autor: '@SambistaApaixonado',
        tipo: 'TORCEDOR',
        texto: `ALÔ BATERIA! Que contratação gigantesca! Nossa diretoria calou a boca dos corneteiros. Esse ano a arrancada rumo à taça é sem freio!`
      },
      {
        autor: '@CorneteiroDaAvenida',
        tipo: 'TORCEDOR',
        texto: `Quero ver sustentar na pista! Gastaram o orçamento quase todo em luvas... Se a caneta dos jurados pesar na hora da nota, não adianta reclamar de garfada!`
      },
      {
        autor: 'Milton Cunha',
        tipo: 'ESPECIALISTA',
        texto: `Um acerto suntuoso, meu bem! Mostra ambição estética e entendimento da liturgia da Sapucaí. Se o barracão der respaldo, a escola entra no páreo com força de Sábado das Campeãs!`
      }
    ];

    return {
      id: `art_transfer_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      portal,
      dataTemporada: `${transfer.monthId === 'maio' ? 'Maio' : 'Abril'} - Janela de Transferências`,
      manchete,
      subtitulo,
      corpo,
      categoria: 'MERCADO',
      escolaEnvolvida: schoolName,
      escolaId: transfer.newSchoolId,
      impactoMoral,
      comentarios,
      year: transfer.year,
      monthId: transfer.monthId,
      timestamp: new Date().toISOString(),
      read: false
    };
  }

  /**
   * Gera matérias exclusivas para os 4 portais quando o mês avança
   */
  public static generateMonthAdvanceNews(
    monthId: SeasonMonthId,
    currentYear: number,
    schools: School[],
    userSchool?: School | null
  ): NewsArticle[] {
    const articles: NewsArticle[] = [];
    const activeSchools = schools.filter((s) => !s.isInactive && !(s as any).inactive);
    const espSchools = activeSchools.filter((s) => s.division === 'especial');
    const announcedSchools = activeSchools.filter((s) => isEnredoAnnounced(s));
    const randomEspSchool = espSchools[Math.floor(Math.random() * espSchools.length)] || activeSchools[0];
    const highlightedSchoolName = userSchool ? cleanSchoolName(userSchool) : cleanSchoolName(randomEspSchool);
    const announcedHighlight =
      announcedSchools.find((s) => s.division === 'especial') ||
      announcedSchools[0] ||
      null;
    const announcedHighlightName = announcedHighlight ? cleanSchoolName(announcedHighlight) : null;

    const uid = () => `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    if (monthId === 'marco') {
      // Pós-apuração e Campeãs
      articles.push({
        id: `news_marco_${currentYear}_g1_${uid()}`,
        portal: 'G1 Carnaval',
        dataTemporada: 'Março - Pós-Apuração e Desfile das Campeãs',
        manchete: `Balanço Oficial da Sapucaí: Notas por décimos acirram disputa e LIESA planeja novo ciclo`,
        subtitulo: `Comemoração do título, choro de rebaixadas e promessas de reformulação marcam o encerramento do carnaval carioca.`,
        corpo: `A apuração das notas da Marquês de Sapucaí deixou um rastro de euforia para a campeã e desabafo para as escolas que perderam décimos preciosos em quesitos de pista como Evolução e Harmonia. Com o Sábado das Campeãs consagrando as seis melhores colocadas, os presidentes de agremiações já iniciam as primeiras reuniões de avaliação de desempenho e corte de custos para o próximo calendário.`,
        categoria: 'APURACAO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 6,
        year: currentYear,
        monthId: 'marco',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretoria LIESA',
            tipo: 'DIRETORIA',
            texto: 'O nível técnico apresentado na pista foi o mais alto da história. O regulamento foi cumprido à risca e os jurados justificaram cada décimo.'
          },
          {
            autor: '@FiscalDeQuesito',
            tipo: 'TORCEDOR',
            texto: 'Teve jurado de Fantasias que viu desfile em outro sambódromo, só pode! Fomos garfados na segunda bandeira, mas ano que vem o troco vem na avenida!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Um carnaval feérico e apoteótico, meu bem! A campeã venceu no detalhe cirúrgico do conjunto visual e da emoção popular!'
          }
        ]
      });

      articles.push({
        id: `news_marco_${currentYear}_resenha_${uid()}`,
        portal: 'Resenha dos Sambistas',
        dataTemporada: 'Março - Quarta-feira de Cinzas',
        manchete: `Choro na quadra e festa na avenida: O desfecho mais dramático da apuração das notas`,
        subtitulo: `Corneteiros de plantão não perdoam: quedas de notas por décimos provocam demissões sumárias nos bastidores.`,
        corpo: `Não deu tempo nem de curtir o almoço da Quarta-feira de Cinzas. Com a confirmação do resultado oficial, o telefone dos dirigentes não parou de tocar. Diretores de carnaval que não entregaram nota máxima já recolheram crachás, enquanto as arquibancadas debatem nas redes sociais as notas misteriosas que definiram o rebaixamento e a glória.`,
        categoria: 'APURACAO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: -2,
        year: currentYear,
        monthId: 'marco',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Torcida Organizada',
            tipo: 'TORCEDOR',
            texto: 'Diretoria frouxa! Perder décimo em Harmonia na frente do setor 3 é incompetência pura. Queremos barca de demissão agora!'
          },
          {
            autor: '@SapucaiSemFiltro',
            tipo: 'TORCEDOR',
            texto: 'Caneta pesada pros pequenos e vista grossa pros gigantes. Todo ano a mesma ladainha. Parabéns aos guerreiros da comunidade!'
          },
          {
            autor: 'Aydano André Motta',
            tipo: 'ESPECIALISTA',
            texto: 'A apuração do Rio pune qualquer vacilo de cronometragem. Quem não entendeu que o carnaval virou ciência exata vai continuar chorando nas cinzas.'
          }
        ]
      });
    } else if (monthId === 'abril') {
      // Mercado da Folia / Janela de Transferências
      articles.push({
        id: `news_abril_${currentYear}_srzd_${uid()}`,
        portal: 'Portal SRzd / Carnavalesco',
        dataTemporada: 'Abril - Janela de Transferências e Mercado da Folia',
        manchete: `Dança das cadeiras esquenta a Cidade do Samba: ${highlightedSchoolName} lidera contratações de peso`,
        subtitulo: `Agremiações investem pesado para blindar quesitos de notas máximas com contratações de carnavalescos, puxadores e mestres consagrados.`,
        corpo: `O mês de abril marca o auge do Mercado da Folia no Rio de Janeiro. Com orçamentos milionários e promessas de novos patrocínios, os barracões do Grupo Especial e da Série Ouro travam duelos intensos pelos principais talentos livres no mercado. A ${highlightedSchoolName} movimentou a semana com negociações audaciosas, atraindo olhares de especialistas que veem uma clara guinada rumo ao campeonato.`,
        categoria: 'MERCADO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 8,
        year: currentYear,
        monthId: 'abril',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretoria Executiva',
            tipo: 'DIRETORIA',
            texto: 'Montamos uma comissão técnica de primeiro nível. No carnaval de hoje não há margem para amadorismo: quem quer levantar a taça tem que ter os melhores em cada quesito.'
          },
          {
            autor: '@MercadoDaFolia',
            tipo: 'TORCEDOR',
            texto: 'A diretoria canetou certo! Se mantiver esse ritmo de investimentos, o barracão vai virar uma máquina de nota 10!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'É o xadrez do samba, meu bem! Quem contrata com sabedoria em abril desfila com tranquilidade em fevereiro!'
          }
        ]
      });

      articles.push({
        id: `news_abril_${currentYear}_resenha_${uid()}`,
        portal: 'Resenha dos Sambistas',
        dataTemporada: 'Abril - Bastidores e Especulações',
        manchete: `Guerra de orçamentos: Propostas de luvas milionárias agitam agentes livres e desmontam parcerias`,
        subtitulo: `Profissionais trocam de pavilhão em busca de projetos solos com autonomia criativa total e salários astronômicos.`,
        corpo: `A dança das cadeiras do Carnaval Carioca está mais imprevisível do que nunca. Carnavalescos renomados desfazem duplas para comandar barracões exclusivos, enquanto intérpretes e mestres de bateria avaliam propostas que chegam a incluir apartamentos e carros de luxo como luvas de assinatura. As redes sociais fervem com corneteiros e entusiastas discutindo quem sai ganhando na montagem das equipes.`,
        categoria: 'MERCADO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 6,
        year: currentYear,
        monthId: 'abril',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Agente de Carnavalescos',
            tipo: 'DIRETORIA',
            texto: 'A valorização dos profissionais da folia é justa e urgente. O espetáculo movimenta bilhões e merece artistas com contratos de alto rendimento.'
          },
          {
            autor: '@ResenhaFoliã',
            tipo: 'TORCEDOR',
            texto: 'O que adianta pagar luvas milionárias se na hora de soltar a grana do barracão contingenciam? Quero ver alegoria de ferro na avenida!'
          },
          {
            autor: 'Aydano André Motta',
            tipo: 'ESPECIALISTA',
            texto: 'Contratações midiáticas empolgam torcida, mas o que ganha carnaval é entrosamento de barracão com diretoria de harmonia.'
          }
        ]
      });
    } else if (monthId === 'maio') {
      // Panorama da temporada de enredos (sem vazar temas ainda não anunciados)
      if (announcedHighlight && announcedHighlightName && announcedHighlight.currentEnredo) {
        articles.push({
          id: `news_maio_${currentYear}_srzd_${uid()}`,
          portal: 'Portal SRzd / Carnavalesco',
          dataTemporada: 'Maio - Temporada de Enredos e Sinopses',
          manchete: `Repercussão nos barracões: "${announcedHighlight.currentEnredo.title}" da ${announcedHighlightName} movimenta compositores`,
          subtitulo: `Com enredo já anunciado, a escola acelera os preparativos enquanto outras agremiações seguem em pesquisa e desenvolvimento.`,
          corpo: `A ${announcedHighlightName}, que já anunciou oficialmente "${announcedHighlight.currentEnredo.title}" para o Carnaval ${currentYear}, vem colhendo boa repercussão entre os compositores e a crítica especializada. Nos bastidores das demais agremiações, comissões de carnaval e pesquisadores seguem trabalhando sob sigilo até os respectivos anúncios oficiais previstos até 31 de julho no calendário do Samba Manager.`,
          categoria: 'ENREDO',
          escolaEnvolvida: announcedHighlightName,
          impactoMoral: 6,
          year: currentYear,
          monthId: 'maio',
          timestamp: new Date().toISOString(),
          comentarios: [
            {
              autor: 'Carnavalesco Titular',
              tipo: 'DIRETORIA',
              texto: 'Cada escola tem o seu tempo de pesquisa e desenvolvimento. Apresentar um projeto consistente faz toda a diferença na Avenida.'
            },
            {
              autor: '@CompositorDeQuadra',
              tipo: 'TORCEDOR',
              texto: 'Com o enredo na praça já dá para ir afinando o samba na ponta do lápis!'
            },
            {
              autor: 'Milton Cunha',
              tipo: 'ESPECIALISTA',
              texto: 'A temporada de anúncios está fervendo, meu amor! Aos poucos o mosaico do próximo Carnaval vai ganhando cor e poesia!'
            }
          ]
        });
      } else {
        articles.push({
          id: `news_maio_${currentYear}_srzd_${uid()}`,
          portal: 'Portal SRzd / Carnavalesco',
          dataTemporada: 'Maio - Bastidores e Pesquisas de Enredo',
          manchete: `Sigilo nos barracões: Escolas avançam em pesquisas e preparam anúncios para o Carnaval ${currentYear}`,
          subtitulo: `Comissões de carnaval e departamentos culturais intensificam estudos internos antes da divulgação pública dos temas.`,
          corpo: `Os bastidores do Carnaval ${currentYear} seguem movimentados com reuniões de pesquisa, levantamento de referências históricas e elaboração de sinopses nas quadras e barracões. Pelo calendário do Samba Manager, os anúncios oficiais acontecem de forma escalonada até 31 de julho, mantendo o suspense entre torcedores e compositores.`,
          categoria: 'ENREDO',
          escolaEnvolvida: 'LIESA / Bastidores do Carnaval',
          impactoMoral: 4,
          year: currentYear,
          monthId: 'maio',
          timestamp: new Date().toISOString(),
          comentarios: [
            {
              autor: '@FoliaNaRede',
              tipo: 'TORCEDOR',
              texto: 'A ansiedade está grande! Todo dia a gente atualiza o portal esperando o anúncio da nossa escola!'
            },
            {
              autor: 'Aydano André Motta',
              tipo: 'ESPECIALISTA',
              texto: 'Planejar sem pressa evita remendos no barracão. Pesquisa bem feita em maio vira nota 10 em fevereiro.'
            }
          ]
        });
      }
    } else if (monthId === 'junho') {
      // Panorama de Junho (referenciando apenas escolas com enredo anunciado)
      if (announcedHighlight && announcedHighlightName && announcedHighlight.currentEnredo) {
        articles.push({
          id: `news_junho_${currentYear}_srzd_${uid()}`,
          portal: 'Portal SRzd / Carnavalesco',
          dataTemporada: 'Junho - Enredos Anunciados e Bastidores',
          manchete: `Reta decisiva de anúncios: "${announcedHighlight.currentEnredo.title}" inspira a comunidade da ${announcedHighlightName}`,
          subtitulo: `Enquanto parte das escolas já divulgou seus projetos oficiais, outras guardam os títulos sob sigilo para julho.`,
          corpo: `Com o calendário se aproximando do prazo de referência de 31 de julho do Samba Manager, os enredos já anunciados ganham força nas quadras. Na ${announcedHighlightName}, o tema "${announcedHighlight.currentEnredo.title}" já pauta as conversas entre compositores, diretoria e comunidade.`,
          categoria: 'ENREDO',
          escolaEnvolvida: announcedHighlightName,
          impactoMoral: 6,
          year: currentYear,
          monthId: 'junho',
          timestamp: new Date().toISOString(),
          comentarios: [
            {
              autor: '@AlaDosCompositores',
              tipo: 'TORCEDOR',
              texto: 'Cada anúncio novo deixa a temporada ainda mais quente! A caneta dos poetas já está afiada.'
            },
            {
              autor: 'Milton Cunha',
              tipo: 'ESPECIALISTA',
              texto: 'Junho é o mês em que o grande mosaico de histórias da Avenida começa a se revelar por inteiro!'
            }
          ]
        });
      } else {
        articles.push({
          id: `news_junho_${currentYear}_terreiro_${uid()}`,
          portal: 'Voz do Terreiro',
          dataTemporada: 'Junho - Expectativa nas Quadras',
          manchete: `Expectativa nas quadras: Comunidades aguardam os anúncios oficiais até 31 de julho`,
          subtitulo: `Departamentos culturais finalizam sinopses enquanto torcedores especulam os próximos temas da Avenida.`,
          corpo: `Com o mês de junho em curso, cresce a expectativa nas quadras de todas as divisões pela divulgação oficial dos enredos do Carnaval ${currentYear}. As agremiações seguem seus cronogramas próprios de pesquisa e aprovação interna antes de tornar públicos títulos e sinopses.`,
          categoria: 'ENREDO',
          escolaEnvolvida: 'Comunidades do Samba',
          impactoMoral: 5,
          year: currentYear,
          monthId: 'junho',
          timestamp: new Date().toISOString(),
          comentarios: [
            {
              autor: '@CriaDaComunidade',
              tipo: 'TORCEDOR',
              texto: 'Que venha um enredo com a cara do nosso chão!'
            }
          ]
        });
      }
    } else if (monthId === 'julho') {
      // Sorteio das Ordens de Desfile
      articles.push({
        id: `news_julho_${currentYear}_g1_${uid()}`,
        portal: 'G1 Carnaval',
        dataTemporada: 'Julho - Sorteio da Ordem de Desfile',
        manchete: `Estratégia na Cidade do Samba: Sorteio define posições cruciais de apresentação na Sapucaí`,
        subtitulo: `Especialistas debatem: abrir o domingo corre risco de jurado frio ou fechar a segunda-feira favorece a apoteose do título?`,
        corpo: `A Cidade do Samba viveu noite de festa e pura matemática com a realização do sorteio oficial das ordens de desfile da LIESA. Presidentes comemoraram e lamentaram as bolinhas que definiram os dias e horários de apresentação. A posição de fechar o desfile com o dia amanhecendo é disputada a tapas pelas favoritas, enquanto abrir os trabalhos exige baterias com afinação altíssima para acordar as primeiras cabines de jurados.`,
        categoria: 'ORDEM_DESFILE',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 5,
        year: currentYear,
        monthId: 'julho',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretor de Carnaval',
            tipo: 'DIRETORIA',
            texto: 'Quem quer ser campeão não escolhe adversário nem posição de desfile. Vamos fazer um desfile para tirar 10 em qualquer horário!'
          },
          {
            autor: '@EstrategiaDoSamba',
            tipo: 'TORCEDOR',
            texto: 'Pegamos a melhor posição da história! Fechar o desfile com o sol raiando na Apoteose é a cara do nosso título! Prepara o coração!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Desfilar no amanhecer é um presente dos deuses, meu bem! Mas cuidado com a dispersão: se uma alegoria agarrar na curva da estátua, o sonho vira pesadelo no cronômetro!'
          }
        ]
      });
    } else if (monthId === 'dezembro') {
      // Ensaios Técnicos e Barracão
      articles.push({
        id: `news_dezembro_${currentYear}_srzd_${uid()}`,
        portal: 'Portal SRzd / Carnavalesco',
        dataTemporada: 'Dezembro - Ensaios Técnicos na Sapucaí',
        manchete: `Arrancada avassaladora no ensaio técnico: ${highlightedSchoolName} levanta o Setor 1 e crava favoritismo`,
        subtitulo: `Comunidade cantou o samba a plenos pulmões, bateria executou bossas arriscadas e casal bailou sem nenhuma falha.`,
        corpo: `A Marquês de Sapucaí viveu uma noite mágica no ensaio técnico da ${highlightedSchoolName}. Mesmo sob chuva fina, as arquibancadas dos setores 1, 3 e 4 vieram abaixo com o canto uníssono das alas. A bateria realizou duas convenções ousadas em frente ao módulo dos julgadores e o primeiro casal mostrou que a nota 40 já está no bolso. O termômetro do carnaval coloca a escola na linha de frente para disputar a taça.`,
        categoria: 'BARRACAO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 9,
        year: currentYear,
        monthId: 'dezembro',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: `Mestre de Bateria da ${highlightedSchoolName}`,
            tipo: 'DIRETORIA',
            texto: 'A bateria respondeu no olhar! Fizemos a paradinha nova sem perder um milímetro de andamento. No desfile oficial vai ser mais bonito ainda!'
          },
          {
            autor: '@SapucaiaEmChamas',
            tipo: 'TORCEDOR',
            texto: 'ARREPIOU ATÉ A ALMA! Quem não cantou o nosso samba no ensaio técnico é louco! A arrancada do campeão tá desenhada, segura a nossa onda!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Uma surra de canto, meu bem! A escola desfilou compacta, com evolução de veludo e uma bateria atrevida. Se o barracão não atrasar as alegorias, o troféu tem endereço certo!'
          }
        ]
      });
    } else {
      // Notícia geral de rotina / barracão para os outros meses
      articles.push({
        id: `news_generic_${currentYear}_${monthId}_${uid()}`,
        portal: 'Portal SRzd / Carnavalesco',
        dataTemporada: `${monthId.toUpperCase()} - Preparativos da Temporada`,
        manchete: `Segredos de barracão: ${highlightedSchoolName} acelera ritmo de ferragens e confecção de protótipos`,
        subtitulo: `Equipe trabalha em três turnos na Cidade do Samba para garantir que as alegorias fiquem prontas sem contingenciamento.`,
        corpo: `O ritmo dentro da Cidade do Samba é frenético. Soldadores, escultores de isopor, costureiras e aderecistas trabalham dia e noite para dar forma ao projeto de carnaval da ${highlightedSchoolName}. O diretor de barracão confirmou que as primeiras duas alegorias já entraram na fase de empapa e pintura de arte, com materiais nobres que prometem brilho único sob os holofotes da Sapucaí.`,
        categoria: 'BARRACAO',
        escolaEnvolvida: highlightedSchoolName,
        impactoMoral: 6,
        year: currentYear,
        monthId,
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretor de Barracão',
            tipo: 'DIRETORIA',
            texto: 'Aqui a poeira não baixa. Estamos cumprindo os prazos à risca para não sofrer na reta final. O espetáculo está ficando cinematográfico.'
          },
          {
            autor: '@OlhoNoBarracao',
            tipo: 'TORCEDOR',
            texto: 'Disseram que o abre-alas tem mais de 60 metros e três movimentos articulados! Se entrar na pista inteiro, a caneta dos jurados chora de emoção!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'O barracão é onde o milagre acontece, meu amor! Ferro, espuma, cola quente e paixão popular virando poesia monumental!'
          }
        ]
      });
    }

    return articles;
  }

  /**
   * Catálogo de notícias de abertura com os 4 portais cobrindo o início da temporada
   */
  private static generateInitialNewsCatalog(currentYear: number, schools: School[]): NewsArticle[] {
    return [
      {
        id: `init_news_1_${currentYear}`,
        portal: 'Portal SRzd / Carnavalesco',
        dataTemporada: 'Abril - Mercado da Folia & Dança das Cadeiras',
        manchete: 'Terremoto na Cidade do Samba: Dança das cadeiras movimenta os bastidores e duplas apostam em voos solo',
        subtitulo: 'Após a apuração, agremiações abrem os cofres em busca de carnavalescos, intérpretes e mestres de bateria de ponta.',
        corpo: 'A janela de transferências do Carnaval Carioca registrou nesta semana o seu capítulo mais intenso. Com as justificativas dos jurados em mãos, diretorias de diversas agremiações do Grupo Especial e da Série Ouro deflagraram uma verdadeira corrida pelo ouro na contratação de profissionais. Intérpretes consagrados avaliam convites para cantar em dupla ou assumir o comando solo de carros de som, enquanto duplas históricas de carnavalescos negociam projetos com orçamentos milionários.',
        categoria: 'MERCADO',
        escolaEnvolvida: 'Unidos do Viradouro',
        impactoMoral: 8,
        year: currentYear,
        monthId: 'abril',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretoria de Carnaval',
            tipo: 'DIRETORIA',
            texto: 'Quem almeja o título precisa agir com precisão cirúrgica no mercado. O nosso elenco foi montado para buscar a nota máxima em todos os nove quesitos.'
          },
          {
            autor: '@SambistaDaGema',
            tipo: 'TORCEDOR',
            texto: 'ALÔ BATERIA! O mercado tá pegando fogo! Agora é a diretoria segurar o bolso e não deixar os nossos destaques escaparem pro rival!'
          },
          {
            autor: '@CorneteiroDoSamba',
            tipo: 'TORCEDOR',
            texto: 'Quero ver pagar essa folha salarial toda quando chegar em dezembro... Carnaval se ganha no chão da quadra e não só em contratação de grife!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Um tabuleiro de xadrez fabuloso, meu bem! A dança das cadeiras revigora o sangue das escolas e promete um dos campeonatos mais acirrados de todos os tempos!'
          }
        ]
      },
      {
        id: `init_news_2_${currentYear}`,
        portal: 'G1 Carnaval',
        dataTemporada: 'Março - Planejamento da LIESA',
        manchete: 'LIESA anuncia diretrizes para o novo ciclo e confirma calendário oficial da temporada',
        subtitulo: 'Cronograma prevê sorteio da ordem de desfile em julho e ensaios técnicos com som acoplado na Sapucaí.',
        corpo: 'A diretoria da Liga Independente das Escolas de Samba (LIESA) reuniu os presidentes das 12 agremiações do Grupo Especial na sede da entidade para traçar as metas da próxima temporada. Ficou aprovada a manutenção dos quesitos de julgamento, reforço nas vistorias de segurança nas alegorias e ampliação do sistema de captação sonora em toda a extensão da passarela Darcy Ribeiro.',
        categoria: 'HISTORICO',
        escolaEnvolvida: 'Acadêmicos do Salgueiro',
        impactoMoral: 5,
        year: currentYear,
        monthId: 'marco',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Presidência da LIESA',
            tipo: 'DIRETORIA',
            texto: 'O público e os componentes merecem um espetáculo com o mais rigoroso nível de pontualidade, arte e segurança.'
          },
          {
            autor: '@PassistaDeRaiz',
            tipo: 'TORCEDOR',
            texto: 'Muito bom o som acoplado, mas o que a gente quer mesmo é ingresso popular e a bateria descendo o morro com liberdade!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Organização é o oxigênio da beleza, meu amor! Quando a liga trabalha afinada, a Sapucaí se transforma no maior teatro a céu aberto do planeta!'
          }
        ]
      },
      {
        id: `init_news_3_${currentYear}`,
        portal: 'Voz do Terreiro',
        dataTemporada: 'Abril - Comunidade em Foco',
        manchete: 'Escolas de Acesso revelam novos talentos e alimentam o celeiro da Sapucaí',
        subtitulo: 'Jovens carnavalescos e puxadores da Série Prata e Bronze chamam a atenção de olheiros das grandes potências.',
        corpo: 'A força do samba carioca não brota do asfalto, nasce nos terreiros e quadras das divisões de acesso. Na Intendente Magalhães e nos desfiles de Niterói e Baixada, dezenas de jovens artistas, mestres-salas mirins e puxadores com fôlego de leão estão brilhando intensamente. Escolas do Especial já monitoram de perto os talentos em ascensão para compor suas comissões técnicas.',
        categoria: 'MERCADO',
        escolaEnvolvida: 'União de Maricá',
        impactoMoral: 7,
        year: currentYear,
        monthId: 'abril',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Diretoria da Série Ouro',
            tipo: 'DIRETORIA',
            texto: 'Somos o celeiro onde o samba renasce todo ano. O talento da nossa juventude é a garantia de que o carnaval nunca vai morrer.'
          },
          {
            autor: '@CriaDaBaixada',
            tipo: 'TORCEDOR',
            texto: 'Tem gente no acesso dando aula de afinação e criatividade em quem gasta milhões no Especial! Olho vivo nos crias da comunidade!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'O acesso é o chão sagrado da criatividade nua e crua, meu bem! Quem sabe pescar lá traz para a avenida a verdadeira emoção popular!'
          }
        ]
      },
      {
        id: `init_news_4_${currentYear}`,
        portal: 'Resenha dos Sambistas',
        dataTemporada: 'Maio - Bastidores do Mercado',
        manchete: 'Duplas de Intérpretes viram tendência: Cantores de São Paulo e veteranos livres são cortejados no Rio',
        subtitulo: 'Com carência de timbres potentes, agremiações cogitam dividir o microfone oficial para garantir notas máximas.',
        corpo: 'A fórmula de dois cantores de peso dividindo o carro de som ganhou adeptos fervorosos nesta temporada. Após experiências bem-sucedidas onde veteranos conduziram o canto ao lado de jovens revelações, escolas tradicionais estão sondando agentes livres e até mesmo vozes consagradas do carnaval de São Paulo para fechar parcerias inéditas no Sambódromo.',
        categoria: 'MERCADO',
        escolaEnvolvida: 'Imperatriz Leopoldinense',
        impactoMoral: 6,
        year: currentYear,
        monthId: 'maio',
        timestamp: new Date().toISOString(),
        comentarios: [
          {
            autor: 'Direção de Harmonia',
            tipo: 'DIRETORIA',
            texto: 'Dupla no microfone é estratégia pura: um puxador dá a pressão e o outro segura a melodia. O canto da escola não cai nem um segundo.'
          },
          {
            autor: '@TorcedorDeArquibancada',
            tipo: 'TORCEDOR',
            texto: 'Só não pode virar disputa de ego no carro de som! Se os dois se entenderem e souberem revezar a estrofe, a Sapucaí vem abaixo!'
          },
          {
            autor: 'Milton Cunha',
            tipo: 'ESPECIALISTA',
            texto: 'Casamento vocal de luxo, meu amor! Harmonia dividida com maestria é garantia de arrepiar até o último jurado do setor 10!'
          }
        ]
      }
    ];
  }

  /**
   * Cria notícia oficial e deduplicada (ID determinístico por escola e temporada)
   * quando uma agremiação anuncia publicamente o seu enredo.
   * Contém: escola, título, data (DD/MM/YYYY) e resumo (quando disponível).
   */
  public static createEnredoAnnouncementArticle(event: EnredoAnnouncementEvent): NewsArticle {
    const divisionLabel =
      event.division === 'especial'
        ? 'Grupo Especial'
        : event.division === 'ouro'
        ? 'Série Ouro'
        : event.division === 'prata'
        ? 'Série Prata'
        : event.division === 'bronze'
        ? 'Série Bronze'
        : 'Grupo de Avaliação';

    const cleanSummary = event.enredo.synopsis?.trim();
    const themeLabel = event.enredo.themeType || 'Temática Cultural';
    const sponsorNote = event.enredo.isSponsored && event.enredo.sponsorName
      ? ` O projeto conta ainda com parceria oficial de ${event.enredo.sponsorName}.`
      : '';

    const corpo = cleanSummary
      ? `Em anúncio oficial divulgado em ${event.dateBR}, a ${event.schoolName} (${divisionLabel}) confirmou o enredo "${event.enredo.title}" para o Carnaval ${event.seasonYear}.\n\nResumo do projeto (${themeLabel}): ${cleanSummary}${sponsorNote}`
      : `Em anúncio oficial divulgado em ${event.dateBR}, a ${event.schoolName} (${divisionLabel}) revelou o título do seu enredo para o Carnaval ${event.seasonYear}: "${event.enredo.title}" (${themeLabel}).${sponsorNote} A agremiação agora direciona seus esforços para o roteiro de desfile e a produção de barracão.`;

    return {
      id: `news_enredo_anuncio_${event.seasonYear}_${event.schoolId}`,
      portal: event.division === 'especial' || event.division === 'ouro'
        ? 'Portal SRzd / Carnavalesco'
        : 'Voz do Terreiro',
      dataTemporada: `${event.dateBR} • Anúncio Oficial de Enredo`,
      manchete: `${event.schoolShortName} anuncia enredo para ${event.seasonYear}: "${event.enredo.title}"`,
      subtitulo: `${divisionLabel} • Divulgado em ${event.dateBR} • Categoria: ${themeLabel}`,
      corpo,
      categoria: 'ENREDO',
      escolaEnvolvida: event.schoolName,
      impactoMoral: event.isPlayerSchool ? 7 : 5,
      year: event.seasonYear,
      monthId: event.monthId,
      timestamp: `${event.dateIso}T12:00:00.000Z`,
      comentarios: [
        {
          autor: `Diretoria da ${event.schoolShortName}`,
          tipo: 'DIRETORIA',
          texto: `É com orgulho que tornamos público o nosso projeto "${event.enredo.title}" para o Carnaval ${event.seasonYear}. Agora é foco total no barracão e na quadra!`
        },
        {
          autor: '@FoliaNaRede',
          tipo: 'TORCEDOR',
          texto: `Enredo oficial anunciado em ${event.dateBR}! Que venha um grande desfile da ${event.schoolShortName}!`
        }
      ]
    };
  }

  /**
   * Cria notícia oficial no Folia News / Voz da Passarela para cada etapa das Eliminatórias de Samba-Enredo.
   */
  public static createSambaDisputeArticle(params: {
    school: School;
    seasonYear: number;
    monthId: SeasonMonthId;
    stageKey: 'abertura' | 'semifinal' | 'final' | 'campeao' | 'gravacao' | 'autoral' | 'alusivo';
    headline: string;
    body: string;
    moraleImpact: number;
    enredoTitle: string;
    refrain?: string;
    isJunction?: boolean;
  }): NewsArticle {
    const schoolName = cleanSchoolName(params.school);
    const monthLabelMap: Record<SeasonMonthId, string> = {
      marco: 'Março',
      abril: 'Abril',
      maio: 'Maio',
      junho: 'Junho',
      julho: 'Julho',
      agosto: 'Agosto',
      setembro: 'Setembro',
      outubro: 'Outubro',
      novembro: 'Novembro',
      dezembro: 'Dezembro',
      janeiro: 'Janeiro',
      fevereiro: 'Fevereiro'
    };
    const monthLabel = monthLabelMap[params.monthId] || 'Agosto';
    const stageSubtitleMap = {
      abertura: 'Eliminatórias na Quadra · Abertura da Safra',
      semifinal: 'Eliminatórias na Quadra · Corte Inicial',
      final: 'Eliminatórias na Quadra · Finalistas Definidos',
      campeao: params.isJunction
        ? 'Grande Final · Junção Histórica na Madrugada'
        : 'Grande Final · Hino Oficial Consagrado',
      gravacao: 'Álbum Oficial · Lançamento da Faixa',
      autoral: 'Samba-Enredo Autoral · Bastidores da Safra',
      alusivo: 'Alusivo de Concentração · Esquenta Oficial'
    };

    const portal: NewsPortal =
      params.stageKey === 'campeao' || params.stageKey === 'autoral'
        ? 'G1 Carnaval'
        : params.stageKey === 'final' || params.stageKey === 'gravacao'
        ? 'Portal SRzd / Carnavalesco'
        : 'Voz do Terreiro';

    const fullBody = params.refrain
      ? `${params.body}\n\nTrecho em destaque:\n${params.refrain}`
      : params.body;

    const comentarios: NewsComment[] = [
      {
        autor: `Diretoria da ${schoolName}`,
        tipo: 'DIRETORIA',
        texto:
          params.stageKey === 'alusivo'
            ? `Nosso alusivo de concentração é a alma da escola antes do cronômetro soltar o samba-enredo!`
            : params.stageKey === 'autoral'
            ? `Assumimos o protagonismo criativo para entregar um samba-enredo com a cara exata do nosso projeto.`
            : params.stageKey === 'campeao'
            ? `Nossa quadra viveu uma noite histórica! Agora toda a comunidade vai abraçar este hino rumo à avenida.`
            : `As eliminatórias para "${params.enredoTitle}" mostram a força da nossa ala de compositores.`
      },
      {
        autor: '@ArquibancadaDoSamba',
        tipo: 'TORCEDOR',
        texto:
          params.stageKey === 'alusivo'
            ? `Esse esquenta na concentração vai arrepiar o Setor 1 inteiro antes mesmo de abrir o portão!`
            : params.stageKey === 'campeao' || params.stageKey === 'autoral'
            ? `Samba que narra o enredo sem enrolação! Já quero ouvir a bateria sustentando na avenida.`
            : `Quadra fervendo em ${monthLabel}! A disputa deste ano na ${schoolName} está muito equilibrada.`
      },
      {
        autor: 'Comentarista Musical',
        tipo: 'ESPECIALISTA',
        texto:
          params.stageKey === 'alusivo'
            ? `Separar bem o alusivo do samba-enredo limpa a narrativa na pista e aquece o canto da comunidade na largada.`
            : params.stageKey === 'campeao' && params.isJunction
            ? `A junção é sempre uma aposta corajosa: ganhou explosão de refrão e tem potencial de gabaritar Harmonia se bem ensaiada.`
            : `Obra com boa métrica para o carro de som e encaixe promissor com o andamento da bateria.`
      }
    ];

    return {
      id: `news_samba_${params.seasonYear}_${params.school.id}_${params.stageKey}_${Date.now()}`,
      portal,
      dataTemporada: `${monthLabel} ${params.seasonYear - 1} · ${
        params.stageKey === 'alusivo' ? 'Alusivo Oficial' : 'Samba-Enredo'
      }`,
      manchete: params.headline,
      subtitulo: `${schoolName} · ${stageSubtitleMap[params.stageKey]}`,
      corpo: fullBody,
      categoria: 'BARRACAO',
      escolaEnvolvida: schoolName,
      escolaId: params.school.id,
      impactoMoral: Math.max(-10, Math.min(10, params.moraleImpact)),
      year: params.seasonYear,
      monthId: params.monthId,
      timestamp: new Date().toISOString(),
      comentarios
    };
  }

  /**
   * Cria matéria ilustrada de pós-desfile em estilo Caderno de Carnaval com registros 3D das alegorias.
   */
  public static createPostParadeEditorialArticle(report: ParadeEditorialReport): NewsArticle {
    const isSapucai = report.venueId !== 'intendente';
    const venueShort = report.venueName || (isSapucai ? 'Marquês de Sapucaí' : 'Intendente Magalhães');
    const portal: NewsPortal =
      report.divisionLabel === 'Grupo Especial'
        ? 'G1 Carnaval'
        : isSapucai
        ? 'Portal SRzd / Carnavalesco'
        : 'Voz do Terreiro';

    const moraleImpact = Math.max(
      -5,
      Math.min(10, Math.round(4 + report.alegoriaBonusApplied * 2.2 + report.enredoBonusApplied * 1.4))
    );

    const leadFloat = report.snapshots[0];
    const headline =
      report.overallAtmosphere === 'apoteotico'
        ? isSapucai
          ? `Plástica de campeã! ${report.schoolName} arrebata a Sapucaí com alegorias monumentais em "${report.enredoTitle}"`
          : `Festa na Zona Norte! ${report.schoolName} incendeia a Intendente Magalhães com "${report.enredoTitle}"`
        : report.overallAtmosphere === 'empolgante'
        ? `${report.schoolName} levanta o público na ${venueShort} com leitura visual vibrante de "${report.enredoTitle}"`
        : report.overallAtmosphere === 'tenso'
        ? `Emoção e tensão no cronômetro na ${venueShort}: ${report.schoolName} fecha "${report.enredoTitle}" em ${report.paradeTimeMinutes} min`
        : `Caderno de Carnaval (${venueShort}): ${report.schoolName} cumpre roteiro de "${report.enredoTitle}" em apresentação técnica`;

    const subheadline = `${report.divisionLabel} · ${venueShort} · ${report.atmosphereLabel} · ${report.totalFloatsCount} alegorias de ${report.carnavalesco} (${report.paradeTimeMinutes} min)`;

    const comentarios: NewsComment[] = [
      {
        autor: `Diretoria da ${report.schoolName}`,
        tipo: 'DIRETORIA',
        texto: `Nosso barracão e a equipe de ${report.carnavalesco} entregaram na ${venueShort} cada detalhe previsto no roteiro de "${report.enredoTitle}". A comunidade fez história!`
      },
      {
        autor: isSapucai ? '@ArquibancadaSetor1' : '@GaleraDaIntendente',
        tipo: 'TORCEDOR',
        texto: leadFloat
          ? isSapucai
            ? `Quando "${leadFloat.name}" apontou na curva do Setor 1 a Sapucaí veio abaixo! Que impacto visual na avenida!`
            : `Quando "${leadFloat.name}" atravessou o Pórtico da Intendente Magalhães a grade inteira explodiu de emoção!`
          : `Desfile marcante da ${report.schoolName} na ${venueShort}! A escola passou grande e emocionou o público inteiro!`
      },
      {
        autor: 'Milton Cunha',
        tipo: 'ESPECIALISTA',
        texto:
          report.alegoriaBonusApplied >= 1.0
            ? `Plástica luxuosa e leitura cristalina de enredo na ${venueShort}! A ${report.schoolName} entregou acabamento de gala (projeção ${report.alegoriasScoreEstimate.toFixed(1)} em Alegorias) e entra fortíssima na apuração.`
            : report.alegoriaBonusApplied >= 0
            ? `Conjunto alegórico coerente com o roteiro do enredo na ${venueShort}, com bons volumes e leitura clara para as cabines de jurados.`
            : `Faltou acabamento mais rigoroso no barracão para sustentar o porte do enredo na ${venueShort}. Os jurados de Alegorias podem cobrar décimos preciosos na Quarta de Cinzas.`
      }
    ];

    return {
      id: `news_pos_desfile_${report.year}_${report.schoolId}`,
      portal,
      dataTemporada: `Fevereiro ${report.year} · Caderno Pós-Desfile (${venueShort})`,
      manchete: headline,
      subtitulo: subheadline,
      corpo: `${report.leadChronicle}\n\n${report.standoutMoment}`,
      categoria: 'POS_DESFILE',
      escolaEnvolvida: report.schoolName,
      escolaId: report.schoolId,
      impactoMoral: moraleImpact,
      year: report.year,
      monthId: 'fevereiro',
      timestamp: new Date().toISOString(),
      comentarios,
      alegoriaSnapshots: report.snapshots,
      editorialReport: report
    };
  }
}
