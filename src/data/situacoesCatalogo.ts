/**
 * Catálogo de Situações Dinâmicas
 * ================================
 * Para propor uma situação nova, basta acrescentar um objeto a este array —
 * o motor (src/services/situacoesService.ts) cuida de sorteio, cooldown,
 * aplicação de efeitos e registro. Nenhuma lógica nova é necessária.
 *
 * Guia rápido de autoria:
 * - `id`: único, em kebab-case, sem acento (ex.: 'chuva-no-ensaio-tecnico').
 * - `texto` / `textoConsequencia`: aceitam {escola}, {bairro}, {enredo},
 *   {mestreBateria}, {carnavalesco}, {interprete} e {mes}.
 * - `condicao.meses`: meses da temporada em que faz sentido surgir
 *   (marco, abril, maio, junho, julho, agosto, setembro, outubro,
 *   novembro, dezembro, janeiro). Fevereiro é mês de desfile: sem situações.
 * - `efeitos.budget`: valor em R$ na escala do Grupo Especial; o motor
 *   escala automaticamente para as divisões menores.
 * - Dilema de verdade: nenhuma escolha pode ser obviamente grátis. Toda
 *   escolha custa dinheiro, moral, tempo de barracão/ensaio, um quesito —
 *   ou é uma aposta (`risco`) que pode dar errado.
 * - Não invente fatos sobre escolas reais específicas: o texto fala da
 *   escola do jogador e de rivais genéricos ("uma rival", "a liga").
 *
 * Cadeias com memória (Ciclo G3): numa escolha,
 * `continuacao: { situacaoId, atrasoMeses, quando }` agenda uma situação
 * de continuação para daqui a N meses (ela tem prioridade sobre o
 * sorteio quando vence; vencimento em fevereiro desliza para março da
 * temporada seguinte). A situação de continuação leva
 * `somenteContinuacao: true` e nunca entra no sorteio.
 * `defineFlags`/`removeFlags` ligam/desligam memória de longo prazo da
 * escola no save; uma situação pode exigir a flag com
 * `condicao.exigeFlag` ou vetá-la com `condicao.semFlag`.
 * Para propor uma cadeia nova: descreva a decisão de hoje e a conta que
 * chega meses depois, acrescente a continuação no fim do catálogo e o
 * campo `continuacao` na escolha de origem. Nenhuma escolha grátis,
 * nem nas continuações.
 */

import { Situacao } from '../types/situacoes';

export const SITUACOES_CATALOGO: Situacao[] = [
  // ---------------------------------------------------------------- BARRACÃO
  {
    id: 'atraso-alegoria-principal',
    categoria: 'barracao',
    titulo: 'A alegoria principal está atrasada',
    texto:
      'Faltando poucos meses para o desfile, a armação do carro principal da {escola} ainda está no esqueleto. O chefe de barracão é direto: no ritmo atual, o carro entra na avenida inacabado. Dá para contratar uma equipe extra em regime de mutirão, simplificar o projeto do carro ou apostar que a equipe atual recupera o atraso no sprint final.',
    peso: 3,
    cooldownMeses: 6,
    condicao: { meses: ['outubro', 'novembro', 'dezembro'], barracaoMax: 88 },
    escolhas: [
      {
        id: 'mutirao',
        label: 'Contratar equipe extra em mutirão',
        descricao: 'Hora extra, serralheiro de emergência e material a preço de urgência. Caro, mas resolve.',
        efeitos: { budget: -180000, barracaoProgress: 9, fanBaseMorale: 2 },
        continuacao: { situacaoId: 'cadeia-mutirao-cobra-a-conta', atrasoMeses: 2 },
        defineFlags: ['mutirao-barracao'],
        textoConsequencia:
          'O mutirão virou a noite por duas semanas e o carro principal finalmente ganhou forma. O caixa sentiu, mas o barracão respirou — e a comunidade viu que a diretoria não abandona o projeto.'
      },
      {
        id: 'simplificar',
        label: 'Simplificar o projeto do carro',
        descricao: 'Corta esculturas e movimentos. Economiza e entrega no prazo, mas o impacto visual cai.',
        efeitos: { budget: 40000, barracaoProgress: 6, attributes: { alegorias: -2 }, fanBaseMorale: -3 },
        textoConsequencia:
          'O carro ficou pronto e ainda sobrou verba, mas quem viu o croqui original sabe o que se perdeu. Na quadra, o comentário é um só: "ficou bonito, mas era para ser histórico".'
      },
      {
        id: 'apostar-equipe',
        label: 'Apostar na equipe atual',
        descricao: 'Sem gasto extra: confiar que o sprint final recupera o atraso. Se falhar, o estrago é grande.',
        efeitos: { barracaoProgress: 8, fanBaseMorale: 4 },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { barracaoProgress: -6, attributes: { alegorias: -2 }, fanBaseMorale: -5 },
          textoFalha:
            'O sprint não deu conta. O carro principal vai para a avenida com acabamento apressado e remendos visíveis, e a moral da equipe desabou na reta final.'
        },
        textoConsequencia:
          'A equipe se superou: o carro foi entregue no prazo, com acabamento de gente grande. A história do mutirão sem dinheiro virou lenda interna do barracão.'
      }
    ]
  },
  {
    id: 'falta-material-fantasias',
    categoria: 'barracao',
    titulo: 'Faltou material para as fantasias',
    texto:
      'O fornecedor de tecidos e pedrarias avisou que não entrega o lote principal das fantasias da {escola} no prazo combinado. As alas já estão medidas e o ateliê parado custa caro a cada semana. Um fornecedor alternativo entrega rápido — cobrando bem mais caro.',
    peso: 2,
    cooldownMeses: 6,
    condicao: { meses: ['setembro', 'outubro', 'novembro'] },
    escolhas: [
      {
        id: 'fornecedor-caro',
        label: 'Pagar o fornecedor alternativo',
        descricao: 'Preço de urgência, mas o ateliê não para um dia sequer.',
        efeitos: { budget: -120000, barracaoProgress: 5 },
        textoConsequencia:
          'O material chegou em 48 horas e a costura seguiu no cronograma. O financeiro fez cara feia, mas fantasia atrasada em fevereiro custa muito mais caro: custa nota.'
      },
      {
        id: 'esperar-fornecedor',
        label: 'Esperar o fornecedor original',
        descricao: 'Segura o caixa e cobra a entrega na pressão. O ateliê perde semanas preciosas.',
        efeitos: { barracaoProgress: -7, attributes: { fantasias: -1 } },
        risco: {
          probabilidadeSucesso: 0.5,
          efeitosFalha: { barracaoProgress: -8, attributes: { fantasias: -2 }, fanBaseMorale: -4 },
          textoFalha:
            'O fornecedor furou de vez. Com o ateliê parado por semanas, as fantasias saíram correndo, com acabamento irregular que os jurados de Fantasias costumam não perdoar.'
        },
        textoConsequencia:
          'A pressão funcionou: o lote chegou com atraso pequeno e o ateliê recuperou o tempo com jornadas estendidas. Caixa preservado, susto arquivado.'
      },
      {
        id: 'redesenhar-alas',
        label: 'Redesenhar as alas com o que há em estoque',
        descricao: 'O carnavalesco adapta os figurinos ao material disponível. Criativo, mas mexe na leitura do enredo.',
        efeitos: { budget: -30000, barracaoProgress: 3, attributes: { fantasias: -1, enredo: -1 }, fanBaseMorale: 2 },
        textoConsequencia:
          'O redesenho virou assunto na quadra: menos pedraria, mais invenção. Nem todo mundo aprovou, mas a escola mostrou que sabe se virar sem perder a identidade.'
      }
    ]
  },

  // ----------------------------------------------------------------- BATERIA
  {
    id: 'naipe-tamborins-desfalcado',
    categoria: 'bateria',
    titulo: 'O naipe de tamborins está desfalcado',
    texto:
      'A {escola} perdeu ritmistas do naipe de tamborins bem na fase de fechar a levada: trabalho, mudança de cidade e um desentendimento antigo esvaziaram justamente o instrumento que desenha o samba. {mestreBateria} pede uma decisão: abrir escolinha relâmpago para formar gente da comunidade, trazer tamborinistas experientes de fora ou redistribuir o desenho da bateria sem depender tanto do naipe.',
    peso: 3,
    cooldownMeses: 6,
    condicao: { meses: ['setembro', 'outubro', 'novembro', 'dezembro', 'janeiro'] },
    escolhas: [
      {
        id: 'escolinha',
        label: 'Abrir escolinha relâmpago de tamborim',
        descricao: 'Forma ritmistas da própria comunidade. Leva tempo e o resultado é incerto, mas cria raiz.',
        efeitos: { budget: -25000, rehearsalLevel: -3, attributes: { bateria: 1 }, fanBaseMorale: 6 },
        continuacao: { situacaoId: 'cadeia-escolinha-tamborim-formatura', atrasoMeses: 2 },
        defineFlags: ['escolinha-tamborim'],
        risco: {
          probabilidadeSucesso: 0.65,
          efeitosFalha: { rehearsalLevel: -4, attributes: { bateria: -2 }, fanBaseMorale: 2 },
          textoFalha:
            'A escolinha encheu a quadra de gente animada, mas tamborim não se aprende em semanas: a levada ficou irregular e o mestre teve que simplificar os desenhos na reta final.'
        },
        textoConsequencia:
          'A escolinha revelou dois ou três talentos da comunidade que pegaram o desenho na ponta dos dedos. O naipe voltou a respirar — e a quadra adotou os novatos como xodós.'
      },
      {
        id: 'contratar-fora',
        label: 'Trazer tamborinistas experientes de fora',
        descricao: 'Resolve na hora, com cachê alto e ciúme de quem é da casa.',
        efeitos: { budget: -90000, attributes: { bateria: 2 }, fanBaseMorale: -4 },
        textoConsequencia:
          'Os reforços chegaram tocando fino e a levada encaixou em dois ensaios. Na comunidade, porém, ficou a pergunta: "precisava trazer gente de fora para o nosso tamborim?"'
      },
      {
        id: 'redesenhar-levada',
        label: 'Redesenhar a levada sem depender do naipe',
        descricao: 'Reparte os desenhos entre caixas, repiniques e chocalhos. Seguro, mas menos brilho.',
        efeitos: { rehearsalLevel: 4, attributes: { bateria: -1 }, fanBaseMorale: -2 },
        textoConsequencia:
          'A bateria ficou mais segura e previsível. Ninguém erra — mas também ninguém arrepia. O mestre promete que, no ano que vem, o tamborim volta a ser protagonista.'
      }
    ]
  },
  {
    id: 'mestre-bateria-cobicado',
    categoria: 'bateria',
    titulo: 'Rival de olho no seu mestre de bateria',
    texto:
      'Chegou ao seu ouvido — e depois à imprensa — que uma escola rival fez proposta pesada para levar {mestreBateria} na próxima temporada, com direito a bônus de assinatura. O mestre diz que está feliz na {escola}, mas o contrato atual não tem multa que assuste ninguém. A diretoria quer uma posição sua ainda esta semana.',
    peso: 2,
    cooldownMeses: 8,
    condicao: { meses: ['abril', 'maio', 'junho', 'julho', 'agosto'] },
    escolhas: [
      {
        id: 'renovar-com-bonus',
        label: 'Renovar agora, com bônus e multa alta',
        descricao: 'Blindagem custa caro, mas encerra o assunto e motiva a bateria inteira.',
        efeitos: { budget: -150000, attributes: { bateria: 1 }, fanBaseMorale: 5 },
        textoConsequencia:
          'Contrato renovado com foto na quadra e apito de presente. A bateria ensaiou aquela noite como se fosse ensaio técnico, e a rival ficou a ver navios.'
      },
      {
        id: 'conversar-sem-gastar',
        label: 'Conversar na base da confiança',
        descricao: 'Sem gastar um real: apelar para a história do mestre com a escola. Pode não bastar.',
        efeitos: { fanBaseMorale: 3, attributes: { bateria: 1 } },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { fanBaseMorale: -6, attributes: { bateria: -2 }, rehearsalLevel: -5 },
          textoFalha:
            'A conversa foi boa, mas a proposta rival era melhor. O mestre não saiu — ainda —, porém a bateria percebeu a hesitação e o clima dos ensaios azedou por semanas.'
        },
        textoConsequencia:
          'O mestre bateu no peito na frente da bateria: "meu lugar é aqui". A frase virou grito de guerra da quadra e não custou um centavo ao caixa.'
      },
      {
        id: 'preparar-sucessor',
        label: 'Preparar um sucessor da casa',
        descricao: 'Promove o diretor de bateria a sombra oficial do mestre. Protege o futuro, mas soa como desconfiança.',
        efeitos: { budget: -40000, rehearsalLevel: 3, fanBaseMorale: -3 },
        textoConsequencia:
          'O sucessor passou a comandar parte dos ensaios e a bateria ganhou um plano B respeitável. O mestre, profissional, entendeu — mas o olhar dele nas fotos diz outra coisa.'
      }
    ]
  },

  // ---------------------------------------------------------------- FINANÇAS
  {
    id: 'patrocinador-atrasa-repasse',
    categoria: 'financas',
    titulo: 'Patrocinador atrasou o repasse',
    texto:
      'O patrocinador máster da {escola} atrasou a parcela que pagaria fornecedores do barracão este mês. O financeiro alerta: sem o repasse, ou atrasa pagamento de gente que trabalha para a escola, ou o caixa entra no vermelho antes do Carnaval. O patrocinador promete regularizar "nas próximas semanas", sem dar data.',
    peso: 3,
    cooldownMeses: 6,
    condicao: { meses: ['abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro'] },
    escolhas: [
      {
        id: 'ponte-bancaria',
        label: 'Fazer uma ponte de crédito',
        descricao: 'Empréstimo curto para não atrasar ninguém. Juros comem parte do orçamento.',
        efeitos: { budget: -60000, fanBaseMorale: 2, barracaoProgress: 3 },
        continuacao: { situacaoId: 'cadeia-ponte-credito-vence', atrasoMeses: 4 },
        defineFlags: ['ponte-credito'],
        textoConsequencia:
          'A ponte manteve fornecedores e equipe pagos em dia e o barracão não parou. Os juros doeram, mas a reputação de escola que paga certo vale mais que o desconto.'
      },
      {
        id: 'cobrar-publicamente',
        label: 'Cobrar o patrocinador publicamente',
        descricao: 'Nota oficial cobrando o repasse. Pressiona de verdade — e pode queimar a relação.',
        efeitos: { budget: 120000, fanBaseMorale: 4 },
        continuacao: { situacaoId: 'cadeia-patrocinador-cobra-contrapartida', atrasoMeses: 3, quando: 'sucesso' },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { budget: -80000, fanBaseMorale: -5 },
          textoFalha:
            'A nota oficial virou manchete e o patrocinador respondeu rompendo o contrato por "exposição indevida". A escola ficou sem o repasse atrasado e sem o patrocínio do ano que vem.'
        },
        textoConsequencia:
          'A cobrança pública funcionou: o repasse caiu em três dias, com pedido de desculpas formal. A torcida adorou ver a diretoria defendendo a escola sem medo.'
      },
      {
        id: 'apertar-cinto',
        label: 'Apertar o cinto e renegociar prazos',
        descricao: 'Segura gastos não essenciais e pede fôlego aos fornecedores. O barracão sente o freio.',
        efeitos: { barracaoProgress: -6, rehearsalLevel: -2, fanBaseMorale: -3 },
        textoConsequencia:
          'A escola atravessou o mês no modo economia: produção mais lenta, ensaio com estrutura enxuta e muita conversa com fornecedor. Ninguém ficou sem receber, mas o cronograma apertou.'
      }
    ]
  },
  {
    id: 'feijoada-casa-cheia',
    categoria: 'financas',
    titulo: 'A feijoada da quadra pode lotar — a que preço?',
    texto:
      'A feijoada mensal da {escola} virou o evento mais disputado do bairro {bairro}: fila na porta, lista de espera e gente oferecendo pagar o dobro pelo convite. A diretoria social propõe subir o preço e vender mesas VIP. A velha guarda lembra que a feijoada sempre foi o almoço da comunidade, com preço que o povo paga.',
    peso: 2,
    cooldownMeses: 5,
    condicao: { meses: ['maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro'], moralMin: 55 },
    escolhas: [
      {
        id: 'preco-vip',
        label: 'Subir o preço e vender mesas VIP',
        descricao: 'Receita forte para o caixa. A comunidade assiste de fora.',
        efeitos: { budget: 140000, fanBaseMorale: -7 },
        textoConsequencia:
          'A feijoada VIP rendeu o melhor caixa do ano e atraiu patrocinador novo. Mas na fila do lado de fora, torcedores antigos da {escola} viraram as costas murmurando que a quadra "virou restaurante".'
      },
      {
        id: 'preco-popular',
        label: 'Manter o preço popular e ampliar a estrutura',
        descricao: 'Mais mesas, mais panela, mesmo preço. Lucro menor, quadra cheia de gente da casa.',
        efeitos: { budget: 45000, fanBaseMorale: 7, rehearsalLevel: -2, attributes: { harmonia: 1 } },
        textoConsequencia:
          'A quadra lotou de famílias do bairro, o samba rolou até a noite e a feijoada virou o melhor ensaio de harmonia do mês — sem ninguém perceber que era ensaio.'
      },
      {
        id: 'dois-turnos',
        label: 'Dois turnos: almoço da comunidade, noite VIP',
        descricao: 'Tenta agradar todo mundo. Logística dobrada e risco de confusão.',
        efeitos: { budget: 90000, fanBaseMorale: 2 },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: 20000, fanBaseMorale: -6 },
          textoFalha:
            'A troca de turnos virou tumulto: fila, panela vazia e convidado VIP esperando na calçada. A imprensa local adorou a confusão; a comunidade, nem um pouco.'
        },
        textoConsequencia:
          'Funcionou: almoço cheio de gente da casa, noite com mesas disputadas por empresários do bairro. A diretoria social foi aplaudida de pé na reunião seguinte.'
      }
    ]
  },

  // -------------------------------------------------------------- COMUNIDADE
  {
    id: 'ala-comercial-vs-comunidade',
    categoria: 'comunidade',
    titulo: 'Ala comercial quer o lugar da ala da comunidade',
    texto:
      'Uma agência de turismo quer comprar um bloco inteiro de fantasias da {escola} para vender a visitantes — justamente nas alas que tradicionalmente são da comunidade do bairro {bairro}. O dinheiro é tentador e pagaria boa parte das fantasias restantes. Os presidentes de ala avisam: se a comunidade ficar de fora do próprio desfile, o canto na avenida paga a conta.',
    peso: 2,
    cooldownMeses: 8,
    condicao: { meses: ['junho', 'julho', 'agosto', 'setembro', 'outubro'] },
    escolhas: [
      {
        id: 'vender-bloco',
        label: 'Vender o bloco para a agência',
        descricao: 'Caixa cheio agora. Comunidade desfalcada e harmonia em risco na avenida.',
        efeitos: { budget: 200000, fanBaseMorale: -8, attributes: { harmonia: -2, evolucao: -1 } },
        continuacao: { situacaoId: 'cadeia-ala-comunidade-responde', atrasoMeses: 2 },
        textoConsequencia:
          'O cheque caiu e o barracão comemorou. Mas nos ensaios, alas inteiras cantam baixo — gente que desfilou a vida toda pela {escola} agora assiste da arquibancada.'
      },
      {
        id: 'proteger-comunidade',
        label: 'Proteger as alas da comunidade',
        descricao: 'Recusa a agência e garante fantasia subsidiada para quem é da casa. O caixa que se vire.',
        efeitos: { budget: -70000, fanBaseMorale: 8, attributes: { harmonia: 2, evolucao: 1 } },
        continuacao: { situacaoId: 'cadeia-comunidade-abraca-escola', atrasoMeses: 2 },
        defineFlags: ['comunidade-protegida'],
        textoConsequencia:
          'A notícia correu o bairro {bairro} antes do ensaio começar: "aqui, quem desfila é o povo". A quadra cantou como há tempos não cantava — e o financeiro que lute.'
      },
      {
        id: 'meio-termo',
        label: 'Vender só parte e criar ala de visitantes separada',
        descricao: 'Metade do dinheiro, metade do desgaste. Exige redesenhar a distribuição das alas.',
        efeitos: { budget: 90000, fanBaseMorale: -2, barracaoProgress: -3 },
        textoConsequencia:
          'A ala de visitantes entrou no fim do cortejo, longe das alas tradicionais. Não foi perfeito, mas a comunidade manteve seu lugar e o caixa ganhou um fôlego bem-vindo.'
      }
    ]
  },
  {
    id: 'quadra-esvaziando',
    categoria: 'comunidade',
    titulo: 'A quadra está esvaziando',
    texto:
      'Os ensaios da {escola} andam mornos: arquibancada pela metade, canto tímido e a sensação de que o bairro {bairro} se afastou. A diretoria se divide entre investir num grande evento para chamar o povo de volta, baixar o preço da entrada dos ensaios ou simplesmente confiar que, perto do Carnaval, todo mundo aparece.',
    peso: 2,
    cooldownMeses: 6,
    condicao: { meses: ['setembro', 'outubro', 'novembro'], moralMax: 82 },
    escolhas: [
      {
        id: 'grande-evento',
        label: 'Produzir um grande evento na quadra',
        descricao: 'Show, convidados e divulgação pesada. Custa caro e pode não converter em ensaio cheio.',
        efeitos: { budget: -110000, fanBaseMorale: 8, rehearsalLevel: 4 },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: -110000, fanBaseMorale: -3, rehearsalLevel: -2 },
          textoFalha:
            'O evento lotou de gente de fora que nunca mais voltou. Na semana seguinte, o ensaio estava vazio do mesmo jeito — só que com o caixa mais leve.'
        },
        textoConsequencia:
          'O evento reacendeu o orgulho do bairro: nos ensaios seguintes, a arquibancada voltou a encher de gente conhecida, cantando o samba do começo ao fim.'
      },
      {
        id: 'entrada-popular',
        label: 'Baixar a entrada e abrir a quadra ao bairro',
        descricao: 'Menos receita de bilheteria, mais gente da casa dentro da quadra.',
        efeitos: { budget: -40000, fanBaseMorale: 6, attributes: { harmonia: 1 } },
        textoConsequencia:
          'Com a entrada a preço simbólico, as famílias do bairro voltaram a ocupar a quadra. A bilheteria caiu, mas o canto subiu — e canto, em fevereiro, vale nota.'
      },
      {
        id: 'confiar-calendario',
        label: 'Confiar no calendário',
        descricao: 'Não gastar nada: perto do Carnaval, a quadra sempre enche. Se não encher, é tarde demais.',
        efeitos: { fanBaseMorale: 2, rehearsalLevel: 3 },
        risco: {
          probabilidadeSucesso: 0.5,
          efeitosFalha: { fanBaseMorale: -7, attributes: { harmonia: -2, evolucao: -1 } },
          textoFalha:
            'O Carnaval chegou e a quadra continuou morna. A escola vai para a avenida com harmonia frágil e a sensação de que faltou abraçar o próprio bairro.'
        },
        textoConsequencia:
          'Como nos velhos tempos, foi só o Carnaval se aproximar que o bairro inteiro reapareceu. A quadra ferveu nos ensaios finais sem custar um real a mais.'
      }
    ]
  },

  // ------------------------------------------------------------------- CLIMA
  {
    id: 'calor-extremo-ensaio',
    categoria: 'clima',
    titulo: 'Calor extremo no dia do ensaio',
    texto:
      'A previsão marca sensação térmica acima dos 42°C justamente no sábado do ensaio mais importante do mês na {escola}. A bateria já ensaia no limite, as baianas rodam com fantasia pesada e a equipe médica alerta para desidratação. Cancelar perde ritmo; manter pode custar gente no posto médico — e manchete ruim.',
    peso: 3,
    cooldownMeses: 4,
    condicao: {
      meses: ['setembro', 'outubro', 'novembro', 'dezembro', 'janeiro'],
      // Quem transformou o plano contra o calor em política permanente
      // não volta a viver esta crise: a estrutura já está montada.
      semFlag: 'plano-calor-permanente'
    },
    escolhas: [
      {
        id: 'estrutura-calor',
        label: 'Montar estrutura contra o calor',
        descricao: 'Água gelada, sombra, ventiladores industriais e equipe médica reforçada. Caro, mas seguro.',
        efeitos: { budget: -55000, rehearsalLevel: 5, fanBaseMorale: 4 },
        continuacao: { situacaoId: 'cadeia-plano-calor-vira-tradicao', atrasoMeses: 3 },
        defineFlags: ['plano-calor'],
        textoConsequencia:
          'Com estrutura decente, o ensaio rendeu como poucos: bateria firme até o fim, baianas rodando sem cair e a comunidade elogiando o cuidado da diretoria com quem faz a escola.'
      },
      {
        id: 'ensaio-madrugada',
        label: 'Mudar o ensaio para o fim da noite',
        descricao: 'Foge do pico de calor, mas bagunça a rotina de quem trabalha cedo e da vizinhança.',
        efeitos: { rehearsalLevel: 3, fanBaseMorale: -2 },
        risco: {
          probabilidadeSucesso: 0.65,
          efeitosFalha: { rehearsalLevel: -4, fanBaseMorale: -5 },
          textoFalha:
            'O ensaio noturno esvaziou: metade da comunidade não pôde ficar até tarde e os vizinhos reclamaram do som. Rendeu menos que um ensaio normal — e ainda gerou desgaste.'
        },
        textoConsequencia:
          'Ensaio sob as estrelas, com a quadra cheia e o ar finalmente respirável. A bateria aproveitou para testar a paradinha nova sem ninguém passar mal.'
      },
      {
        id: 'manter-horario',
        label: 'Manter o horário e o ritmo normal',
        descricao: 'Não gastar e não mudar nada. O corpo da comunidade que aguente.',
        efeitos: { rehearsalLevel: 5 },
        risco: {
          probabilidadeSucesso: 0.45,
          efeitosFalha: { rehearsalLevel: -6, fanBaseMorale: -8, attributes: { bateria: -1, harmonia: -1 } },
          textoFalha:
            'Deu o que a equipe médica temia: ritmistas e baianas passando mal, ensaio interrompido e a foto do posto médico lotado circulando nas redes. A diretoria foi cobrada publicamente.'
        },
        textoConsequencia:
          'O calor castigou, mas a comunidade aguentou firme e o ensaio foi um dos mais intensos do ano. Sorte — e um pouco de teimosia — do lado da {escola}.'
      }
    ]
  },
  {
    id: 'chuva-ensaio-rua',
    categoria: 'clima',
    titulo: 'Temporal no ensaio de rua',
    texto:
      'O céu fechou sobre o bairro {bairro} horas antes do ensaio de rua da {escola}: alerta de temporal com vento forte. A logística já está montada, os instrumentos da bateria estão a caminho e a comunidade está se arrumando. Adiar custa o único fim de semana livre do mês; manter pode virar banho — ou pior, instrumento danificado.',
    peso: 2,
    cooldownMeses: 4,
    condicao: { meses: ['novembro', 'dezembro', 'janeiro'] },
    escolhas: [
      {
        id: 'adiar-ensaio',
        label: 'Adiar e proteger instrumentos e gente',
        descricao: 'Perde o treino de rua, mas ninguém se machuca e nenhum tamborim enferruja.',
        efeitos: { rehearsalLevel: -5, fanBaseMorale: -2 },
        textoConsequencia:
          'O temporal caiu com força e a decisão de adiar foi elogiada até pela imprensa. O preço é real, porém: um ensaio de rua a menos para ajustar evolução e espaçamento.'
      },
      {
        id: 'ensaio-quadra-coberta',
        label: 'Transferir para a quadra coberta',
        descricao: 'Salva o ensaio, mas perde o treino de marcha e evolução em avenida.',
        efeitos: { budget: -20000, rehearsalLevel: 2, attributes: { evolucao: -1 } },
        textoConsequencia:
          'Na quadra, o canto e a bateria renderam; a evolução, nem tanto. A escola ganhou um ensaio de harmonia disfarçado e adiou o problema do espaçamento das alas.'
      },
      {
        id: 'manter-rua',
        label: 'Manter o ensaio de rua mesmo assim',
        descricao: 'Escola que desfila na chuva treina na chuva. Se o temporal apertar, o prejuízo é seu.',
        efeitos: { rehearsalLevel: 7, fanBaseMorale: 5, attributes: { evolucao: 1 } },
        risco: {
          probabilidadeSucesso: 0.5,
          efeitosFalha: { budget: -70000, rehearsalLevel: -4, fanBaseMorale: -4, attributes: { bateria: -1 } },
          textoFalha:
            'O temporal desabou no meio do ensaio: instrumentos molhados, fantasias de ensaio arruinadas e gente escorregando na avenida. O conserto e a reposição saíram caro.'
        },
        textoConsequencia:
          'A chuva veio fraca e a comunidade cantou mais alto que o trovão. O ensaio virou vídeo viral e a escola ganhou fama de guerreira — evolução treinada em condição real.'
      }
    ]
  },

  // -------------------------------------------------------------------- LIGA
  {
    id: 'nova-obrigatoriedade-liga',
    categoria: 'liga',
    titulo: 'A liga apertou as obrigatoriedades',
    texto:
      'A liga publicou uma exigência nova de composição e documentação para o próximo desfile, com prazo curto para adequação. Para a {escola}, cumprir à risca significa remanejar alas e gastar com produção extra. Ignorar pode render penalidade automática na apuração — daquelas que decidem título e rebaixamento.',
    peso: 2,
    cooldownMeses: 8,
    condicao: { meses: ['marco', 'abril', 'maio', 'junho', 'julho'] },
    escolhas: [
      {
        id: 'cumprir-risca',
        label: 'Cumprir à risca, custe o que custar',
        descricao: 'Adequação completa e documentada. Sem risco de penalidade, com custo certo.',
        efeitos: { budget: -100000, barracaoProgress: -3, fanBaseMorale: 2 },
        textoConsequencia:
          'A {escola} foi uma das primeiras a entregar a adequação completa. O caixa reclamou, mas a diretoria dorme tranquila: nenhum envelope de penalidade com o nome da escola.'
      },
      {
        id: 'cumprir-minimo',
        label: 'Cumprir o mínimo e interpretar a regra a favor',
        descricao: 'Adequação enxuta, apostando numa leitura generosa do regulamento.',
        efeitos: { budget: -30000, barracaoProgress: 2 },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { budget: -90000, fanBaseMorale: -6 },
          textoFalha:
            'A liga não aceitou a interpretação e aplicou multa com ameaça de penalidade. A escola pagou duas vezes: a adequação correndo e a multa por ter tentado economizar.'
        },
        textoConsequencia:
          'A leitura enxuta foi aceita pela comissão da liga. A escola economizou uma boa verba e ainda ganhou fama de ter o departamento jurídico mais esperto do Carnaval.'
      },
      {
        id: 'protestar-coletivo',
        label: 'Liderar protesto coletivo das escolas',
        descricao: 'Articular as rivais contra a exigência. Se colar, a regra cai; se não, você vira o alvo.',
        efeitos: { budget: 60000, fanBaseMorale: 5 },
        risco: {
          probabilidadeSucesso: 0.45,
          efeitosFalha: { budget: -120000, fanBaseMorale: -4 },
          textoFalha:
            'As outras escolas recuaram na hora H e a {escola} ficou sozinha no protesto. A liga manteve a regra, cobrou a adequação integral e ainda marcou a escola como "difícil".'
        },
        textoConsequencia:
          'O protesto coletivo funcionou: a liga prorrogou o prazo e flexibilizou a exigência. Sua escola saiu como liderança política do Carnaval — e economizou a adequação apressada.'
      }
    ]
  },
  {
    id: 'polemica-ordem-desfile',
    categoria: 'liga',
    titulo: 'Polêmica com a ordem de desfile',
    texto:
      'O sorteio colocou a {escola} numa posição de desfile considerada ingrata, e parte da diretoria quer protestar publicamente, insinuando favorecimento a uma rival. A imprensa adora a polêmica. Silêncio mantém a relação com a liga; barulho mobiliza a torcida, mas pode fechar portas nos bastidores.',
    peso: 2,
    cooldownMeses: 8,
    condicao: { meses: ['julho', 'agosto'] },
    escolhas: [
      {
        id: 'protesto-publico',
        label: 'Protestar publicamente',
        descricao: 'Nota dura e entrevistas. Torcida mobilizada, liga irritada.',
        efeitos: { fanBaseMorale: 7, rehearsalLevel: 2 },
        risco: {
          probabilidadeSucesso: 0.5,
          efeitosFalha: { fanBaseMorale: -5, budget: -50000 },
          textoFalha:
            'O protesto soou como choro de perdedor: a liga respondeu com o regulamento na mão, a imprensa mudou de lado e a escola ainda pagou multa por declarações contra a organização.'
        },
        textoConsequencia:
          'A nota da {escola} pautou a semana e a torcida abraçou a causa. A ordem não mudou, mas a escola entra na avenida com a arquibancada em pé de guerra a seu favor.'
      },
      {
        id: 'diplomacia-bastidores',
        label: 'Diplomacia nos bastidores',
        descricao: 'Sem barulho: negociar compensações logísticas e de horário com a liga.',
        efeitos: { budget: 40000, fanBaseMorale: -2 },
        textoConsequencia:
          'Nos bastidores, a escola conseguiu ajustes de logística e concentração que valem ouro no dia do desfile. A torcida achou a diretoria mansa — até ver a operação funcionando.'
      },
      {
        id: 'transformar-em-motivacao',
        label: 'Transformar em motivação interna',
        descricao: '"Desfilamos onde for, do jeito que for." Usar a polêmica como combustível da comunidade.',
        efeitos: { fanBaseMorale: 5, rehearsalLevel: 5, barracaoProgress: -2, attributes: { harmonia: 1 } },
        textoConsequencia:
          'O discurso pegou: cada ensaio virou prova de que posição de desfile não ganha Carnaval — quem ganha é comunidade cantando. A harmonia agradeceu.'
      }
    ]
  },

  // ------------------------------------------------------------------- MÍDIA
  {
    id: 'samba-viraliza',
    categoria: 'midia',
    titulo: 'O samba-enredo viralizou',
    texto:
      'Um vídeo do ensaio da {escola} explodiu nas redes: o refrão do samba-enredo está em todo lugar, com gente de fora do Carnaval cantando junto. Marcas procuram a escola querendo surfar na onda, e a diretoria de marketing quer transformar o momento em receita — sem transformar a escola em outdoor.',
    peso: 2,
    cooldownMeses: 6,
    condicao: { meses: ['agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], exigeSambaConsagrado: true },
    escolhas: [
      {
        id: 'surfar-marcas',
        label: 'Fechar ações com as marcas interessadas',
        descricao: 'Receita rápida aproveitando o viral. Risco de parecer que a escola se vendeu.',
        efeitos: { budget: 160000, fanBaseMorale: -4 },
        continuacao: { situacaoId: 'cadeia-marca-quer-o-refrao', atrasoMeses: 3 },
        defineFlags: ['marca-no-viral'],
        textoConsequencia:
          'As ações renderam um aporte que desafogou o caixa. Parte da torcida torceu o nariz para tanto logo na quadra, mas o barracão agradeceu cada real.'
      },
      {
        id: 'viral-comunidade',
        label: 'Usar o viral para encher a quadra',
        descricao: 'Conteúdo com a comunidade, ensaio aberto e convite ao bairro. Receita indireta, moral alta.',
        efeitos: { budget: 50000, fanBaseMorale: 8, rehearsalLevel: 4, barracaoProgress: -2, attributes: { sambaEnredo: 1 } },
        textoConsequencia:
          'A quadra virou o lugar mais filmado do bairro {bairro}: gente nova chegando para conhecer a escola e saindo cantando o samba inteiro. O viral virou torcida de verdade.'
      },
      {
        id: 'nao-mexer',
        label: 'Não mexer: deixar o samba falar por si',
        descricao: 'Sem campanha, sem marca. O momento passa — e a oportunidade também.',
        efeitos: { fanBaseMorale: 3, attributes: { sambaEnredo: 1, harmonia: -1 } },
        textoConsequencia:
          'A escola deixou o samba crescer no boca a boca, como nos velhos tempos. Não entrou dinheiro novo, mas o respeito da comunidade pela postura foi imediato.'
      }
    ]
  },
  {
    id: 'vazamento-fantasia',
    categoria: 'midia',
    titulo: 'Vazou a fantasia do casal',
    texto:
      'Uma foto borrada da fantasia do primeiro casal da {escola} caiu nas redes e já circula com milhares de compartilhamentos. Parte da torcida amou; outra parte diz que o segredo era o trunfo do desfile. {carnavalesco} está furioso e quer uma resposta da presidência ainda hoje.',
    peso: 2,
    cooldownMeses: 6,
    condicao: { meses: ['outubro', 'novembro', 'dezembro', 'janeiro'], exigeEnredo: true },
    escolhas: [
      {
        id: 'assumir-revelacao',
        label: 'Assumir e fazer a revelação oficial',
        descricao: 'Transforma vazamento em evento: apresenta a fantasia com produção e imprensa.',
        efeitos: { budget: -45000, fanBaseMorale: 6, attributes: { mestreSalaPortaBandeira: 1 } },
        textoConsequencia:
          'A revelação oficial virou o assunto da semana e o casal ganhou torcida própria. O que era vazamento virou estratégia — pelo menos é o que a diretoria conta.'
      },
      {
        id: 'mudar-fantasia',
        label: 'Mudar a fantasia para recuperar o segredo',
        descricao: 'Refaz o figurino do casal às pressas. Caro e arriscado para o bailado ensaiado.',
        efeitos: { budget: -130000, barracaoProgress: -4, attributes: { fantasias: 1 } },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: -130000, attributes: { mestreSalaPortaBandeira: -2 }, fanBaseMorale: -4 },
          textoFalha:
            'A fantasia nova ficou linda parada — e pesada demais girando. O casal perdeu semanas de entrosamento com o figurino e o bailado sentiu.'
        },
        textoConsequencia:
          'A nova fantasia superou a vazada e o segredo voltou a ser segredo. O casal aprovou, o ateliê sobreviveu e a foto borrada virou só um rascunho do que vem aí.'
      },
      {
        id: 'ignorar-vazamento',
        label: 'Ignorar e seguir o plano',
        descricao: 'Sem gastar e sem comentar. A foto continua circulando por conta própria.',
        efeitos: { fanBaseMorale: -3, attributes: { fantasias: -1 } },
        textoConsequencia:
          'O silêncio não apagou a foto: ela seguiu circulando e parte do impacto da entrada do casal se perdeu. O carnavalesco guardou a mágoa para a próxima reunião.'
      }
    ]
  },
  // ------------------------------------------- CADEIAS (Ciclo G3)
  // Situações de continuação: somenteContinuacao, nunca entram no sorteio.
  // Surgem meses depois da decisão que as agendou (ver `continuacao` nas
  // escolhas de origem) e cobram — ou premiam — a escolha feita lá atrás.
  // Seis portadas adaptando da linha Rio; barracão e mídia são novas
  // neste ciclo. Nenhuma escolha grátis, no mesmo padrão do G2.
  {
    id: 'cadeia-mutirao-cobra-a-conta',
    categoria: 'barracao',
    titulo: 'A equipe do mutirão cobrou a conta',
    texto:
      'Meses depois do mutirão que salvou o carro principal da {escola}, a equipe extra de serralheiros e aderecistas bateu na porta da diretoria: as noites viradas viraram expectativa de efetivação. O chefe de barracão defende a turma — "sem eles, o carro não saía" —, mas o financeiro lembra que o orçamento não prevê folha nova. Dispensar todo mundo agora também tem preço: gente que conhece cada parafuso do carro indo parar no barracão da rival.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'efetivar-equipe',
        label: 'Efetivar a equipe do mutirão',
        descricao: 'Folha maior todo mês, barracão com memória e lealdade de quem salvou o desfile.',
        efeitos: { budget: -90000, barracaoProgress: 5, fanBaseMorale: 4 },
        removeFlags: ['mutirao-barracao'],
        textoConsequencia:
          'A equipe foi efetivada com foto no barracão e tudo. O custo mensal apertou o orçamento, mas a produção ganhou ritmo de gente que já sabe onde cada peça encaixa — e ninguém mais fala em sair.'
      },
      {
        id: 'dispensar-com-bonus',
        label: 'Dispensar com bônus e agradecimento público',
        descricao: 'Encerra o vínculo com dignidade e um cheque de despedida. A memória do carro vai embora junto.',
        efeitos: { budget: -45000, barracaoProgress: -4, fanBaseMorale: -3 },
        removeFlags: ['mutirao-barracao'],
        textoConsequencia:
          'O bônus foi pago e o agradecimento, sincero. Semanas depois, dois dos serralheiros apareceram trabalhando para uma rival — levando na cabeça o mapa inteiro do carro principal da {escola}.'
      },
      {
        id: 'prometer-proxima-temporada',
        label: 'Prometer vaga na próxima temporada',
        descricao: 'Segura a equipe na base da palavra, sem gastar agora. Se a palavra não colar, a turma debanda no pior momento.',
        efeitos: { barracaoProgress: 4, fanBaseMorale: 3 },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { barracaoProgress: -7, fanBaseMorale: -6, attributes: { alegorias: -1 } },
          textoFalha:
            'A promessa não segurou ninguém: metade da equipe aceitou proposta da rival no meio da produção e o barracão teve que reaprender o próprio carro correndo contra o calendário.'
        },
        textoConsequencia:
          'A palavra da presidência segurou a turma: ninguém saiu, a produção seguiu firme e a promessa virou compromisso assumido na frente de todo o barracão. Ano que vem, a conta volta — com juros de confiança.'
      }
    ]
  },
  {
    id: 'cadeia-escolinha-tamborim-formatura',
    categoria: 'bateria',
    titulo: 'A escolinha de tamborim quer desfilar',
    texto:
      'Meses depois de abrir a escolinha, os jovens tamborins da {escola} já tocam a levada inteira de olho fechado — e agora batem na sua porta com o pedido que todo mundo sabia que viria: desfilar com a bateria oficial. {mestreBateria} reconhece o talento, mas avisa que avenida não é quadra: um desenho errado no trecho difícil custa nota de Bateria. Os veteranos observam a sua decisão em silêncio.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'formandos-desfilam',
        label: 'Dar lugar aos formandos na bateria oficial',
        descricao: 'A escolinha cumpre a promessa. Se a mão tremer na avenida, a nota paga.',
        efeitos: { fanBaseMorale: 8, attributes: { bateria: 1 }, rehearsalLevel: 2 },
        risco: {
          probabilidadeSucesso: 0.65,
          efeitosFalha: { fanBaseMorale: 3, attributes: { bateria: -2 }, rehearsalLevel: -2 },
          textoFalha:
            'Na avenida, o nervosismo cobrou: um dos desenhos saiu atravessado bem na frente da cabine. A comunidade perdoou na hora — são os meninos da casa —, mas o jurado de Bateria, não.'
        },
        textoConsequencia:
          'Os formandos desfilaram como gente grande e a arquibancada reconheceu cada um pelo nome. A escolinha deixou de ser projeto social para virar fábrica de ritmista da {escola}.'
      },
      {
        id: 'so-veteranos',
        label: 'Manter só os veteranos este ano',
        descricao: 'Segurança máxima na avenida. Os jovens assistem da arquibancada — e lembram disso.',
        efeitos: { attributes: { bateria: 1 }, fanBaseMorale: -7, rehearsalLevel: 2 },
        textoConsequencia:
          'A bateria desfilou segura, sem um desenho fora do lugar. Mas os jovens da escolinha viram o desfile de fora, de baqueta na mão, e parte deles não voltou para a quadra na semana seguinte.'
      },
      {
        id: 'apresentacao-escolinha',
        label: 'Criar apresentação da escolinha antes do desfile',
        descricao: 'Palco próprio na concentração e na quadra, sem arriscar a nota. Custa produção.',
        efeitos: { budget: -40000, fanBaseMorale: 6, rehearsalLevel: 3 },
        textoConsequencia:
          'A apresentação da escolinha virou o aquecimento oficial da escola: famílias inteiras filmando, veteranos aplaudindo de pé. Os jovens ganharam palco, a bateria oficial manteve a segurança — e a promessa ficou para o ano que vem.'
      }
    ]
  },
  {
    id: 'cadeia-ponte-credito-vence',
    categoria: 'financas',
    titulo: 'A ponte de crédito venceu',
    texto:
      'A ponte que salvou o caixa da {escola} meses atrás chegou ao vencimento — com juros. O banco oferece rolar a dívida por mais um ciclo, cobrando mais caro, ou a escola aperta o orçamento agora para quitar de uma vez. O barracão está em plena produção e cada real cortado aparece na avenida.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'quitar-agora',
        label: 'Quitar agora e respirar sem dívida',
        descricao: 'Corte seco no caixa deste mês, liberdade nos próximos.',
        efeitos: { budget: -110000, fanBaseMorale: 3, barracaoProgress: -3 },
        removeFlags: ['ponte-credito'],
        textoConsequencia:
          'A dívida morreu e a escola voltou a mandar no próprio caixa. O barracão sentiu o corte nas semanas seguintes, mas fornecedor nenhum voltou a ouvir a palavra "atraso".'
      },
      {
        id: 'rolar-divida',
        label: 'Rolar a dívida e proteger a produção',
        descricao: 'O desfile não sente nada agora. A conta do ano que vem sente.',
        efeitos: { budget: -35000, barracaoProgress: 3, fanBaseMorale: -2 },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: -90000, fanBaseMorale: -5 },
          textoFalha:
            'A rolagem saiu mais cara que o prometido: taxas novas apareceram no contrato e a escola pagou quase o valor da quitação sem quitar nada. Dívida rolada é dívida que manda na diretoria.'
        },
        textoConsequencia:
          'A produção seguiu sem soluço e a dívida ficou para depois do Carnaval, quando a receita de premiação e patrocínio ajuda a pagar. Aposta calculada — desta vez, deu certo.'
      },
      {
        id: 'campanha-quitacao',
        label: 'Campanha da comunidade para quitar',
        descricao: 'Feijoada, rifa e vaquinha dos torcedores ilustres. Expõe o aperto, mobiliza o bairro.',
        efeitos: { budget: -30000, fanBaseMorale: 6, rehearsalLevel: -2 },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: -70000, fanBaseMorale: -3 },
          textoFalha:
            'A campanha arrecadou pouco e ainda espalhou pela cidade que a escola está apertada. Fornecedor ouviu, patrocinador ouviu — e a dívida continuou lá, agora com plateia.'
        },
        textoConsequencia:
          'A comunidade abraçou a causa e a vaquinha quitou a ponte com sobra para o material das fantasias. A história virou orgulho do bairro: "aqui ninguém deixa a escola cair".'
      }
    ]
  },
  {
    id: 'cadeia-patrocinador-cobra-contrapartida',
    categoria: 'financas',
    titulo: 'O patrocinador cobrou a contrapartida',
    texto:
      'Meses depois da cobrança pública que fez o repasse cair, o patrocinador da {escola} voltou — agora com uma lista de contrapartidas: logo maior na quadra, camarote com o nome da marca, ações em todo ensaio e um jingle "discreto" antes do samba. O financeiro lembra que o contrato não prevê nada disso. O patrocinador lembra, sorrindo, que a renovação do ano que vem também não está assinada.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'aceitar-ativacao',
        label: 'Aceitar a ativação completa',
        descricao: 'Renovação garantida e caixa reforçado. A quadra vira vitrine da marca.',
        efeitos: { budget: 150000, fanBaseMorale: -6, attributes: { harmonia: -1 } },
        textoConsequencia:
          'O dinheiro entrou e a renovação foi assinada com festa. Mas ensaio com jingle de patrocinador não desce bem na comunidade: o canto anda mais baixo justamente onde a marca aparece mais.'
      },
      {
        id: 'recusar-autonomia',
        label: 'Recusar e defender a autonomia da escola',
        descricao: 'Contrato é contrato. A renovação entra em risco de verdade.',
        efeitos: { fanBaseMorale: 7 },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { budget: -120000, fanBaseMorale: 2 },
          textoFalha:
            'O patrocinador não renovou. A escola manteve a dignidade e perdeu o aporte principal do ano que vem — agora a diretoria corre atrás de substituto com o calendário apertando.'
        },
        textoConsequencia:
          'A firmeza funcionou: o patrocinador recuou das exigências, renovou nos termos originais e ainda elogiou publicamente a "postura" da escola. Quem tem comunidade forte negocia de pé.'
      },
      {
        id: 'negociar-meio-termo',
        label: 'Negociar: logo sim, jingle não',
        descricao: 'Metade da ativação, metade do aporte extra. Ninguém sai totalmente feliz.',
        efeitos: { budget: 70000, fanBaseMorale: -2 },
        textoConsequencia:
          'Ficou o logo maior e o camarote, caiu o jingle e a ação em todo ensaio. O patrocinador aceitou resmungando, a comunidade aceitou resmungando — sinal clássico de negociação bem feita.'
      }
    ]
  },
  {
    id: 'cadeia-ala-comunidade-responde',
    categoria: 'comunidade',
    titulo: 'A comunidade cobrou a ala que perdeu',
    texto:
      'Meses depois da venda do bloco de fantasias para a agência, a conta chegou: presidentes de ala e velha guarda da {escola} entregaram uma carta aberta pedindo a ala da comunidade de volta — ou, no mínimo, uma reparação pública. O ensaio de ontem teve canto baixo e cartaz na arquibancada. A agência, por sua vez, já vendeu os pacotes e não aceita devolução sem multa.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'reparar-comunidade',
        label: 'Reparar: ala extra da comunidade, custe o que custar',
        descricao: 'Fantasia subsidiada e ala nova para quem é da casa. O caixa devolve parte do lucro.',
        efeitos: { budget: -120000, fanBaseMorale: 9, attributes: { harmonia: 2 }, barracaoProgress: -3 },
        textoConsequencia:
          'A ala de reparação entrou no cortejo com o bairro inteiro dentro dela, cantando como quem recuperou a própria casa. Custou caro — e valeu cada real em harmonia.'
      },
      {
        id: 'manter-contrato',
        label: 'Manter o contrato e bancar o desgaste',
        descricao: 'Multa evitada, caixa preservado. A mágoa da comunidade vai para a avenida.',
        efeitos: { budget: 30000, fanBaseMorale: -9, attributes: { harmonia: -2, evolucao: -1 } },
        textoConsequencia:
          'A diretoria manteve a palavra com a agência e perdeu a palavra com o bairro. Nos ensaios, o canto segue morno justamente nas alas que deveriam puxar a escola.'
      },
      {
        id: 'negociar-agencia',
        label: 'Negociar com a agência uma devolução parcial',
        descricao: 'Metade do bloco volta para a comunidade, metade da multa se paga.',
        efeitos: { budget: -60000, fanBaseMorale: 4, attributes: { harmonia: 1 } },
        risco: {
          probabilidadeSucesso: 0.55,
          efeitosFalha: { budget: -90000, fanBaseMorale: -4 },
          textoFalha:
            'A agência endureceu, cobrou a multa integral e ainda vazou a negociação para a imprensa. A escola pagou para continuar sem a ala — e com a polêmica renovada.'
        },
        textoConsequencia:
          'A negociação devolveu metade das fantasias para a comunidade sem quebrar o contrato. Não apagou a mágoa, mas o canto nos ensaios voltou a subir semana após semana.'
      }
    ]
  },
  {
    id: 'cadeia-comunidade-abraca-escola',
    categoria: 'comunidade',
    titulo: 'A comunidade abraçou a escola de volta',
    texto:
      'A decisão de proteger as alas da comunidade rendeu frutos: meses depois, os presidentes de ala da {escola} procuraram a diretoria com uma proposta — mutirão de costura, feijoada beneficente e rifa do bairro para ajudar a fechar o orçamento das fantasias. "A escola cuidou da gente; agora a gente cuida da escola." Só falta a sua assinatura — e decidir o tamanho do abraço.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'abraco-completo',
        label: 'Aceitar o abraço completo e botar a mão na massa',
        descricao: 'Mutirão, feijoada e rifa com a diretoria trabalhando junto. Receita e raiz.',
        efeitos: { budget: 80000, fanBaseMorale: 8, barracaoProgress: 4, rehearsalLevel: -2 },
        textoConsequencia:
          'O mutirão virou o evento mais bonito da temporada: costureira ensinando presidente de ala, velha guarda na panela, criança vendendo rifa. O caixa agradeceu — a harmonia, mais ainda.'
      },
      {
        id: 'aceitar-com-estrutura',
        label: 'Aceitar, mas com estrutura profissional por trás',
        descricao: 'A comunidade ajuda, a escola organiza e paga a logística. Menos improviso, menos lucro — e a diretoria sai do ensaio para gerenciar.',
        efeitos: { budget: 35000, fanBaseMorale: 5, barracaoProgress: 3, rehearsalLevel: -2 },
        textoConsequencia:
          'Com organização profissional, a ajuda da comunidade rendeu sem tumulto: fantasia entregue no prazo e feijoada sem fila quilométrica. Faltou um pouco do calor do improviso, sobrou eficiência.'
      },
      {
        id: 'agradecer-e-recusar',
        label: 'Agradecer e recusar: "a escola se vira"',
        descricao: 'Orgulho da diretoria acima de tudo. A comunidade entende — ou finge que entende.',
        efeitos: { fanBaseMorale: -5, attributes: { harmonia: -1 } },
        textoConsequencia:
          'A recusa caiu mal: quem ofereceu ajuda ouviu um "não precisa" que soou como distância. A escola seguiu sozinha no orçamento — e um pouco mais sozinha na quadra também.'
      }
    ]
  },
  {
    id: 'cadeia-plano-calor-vira-tradicao',
    categoria: 'clima',
    titulo: 'O plano contra o calor virou tradição — e custo',
    texto:
      'A estrutura de proteção contra o calor que a {escola} montou meses atrás virou referência: componente nenhum quer ensaiar sem água gelada, sombra e equipe de apoio, e escolas vizinhas já copiam o modelo. O problema é a conta: manter a estrutura todo mês custa caro, e o verão só está começando. A diretoria quer saber se o cuidado vira política permanente ou foi só emergência.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'politica-permanente',
        label: 'Virar política permanente da escola',
        descricao: 'Custo fixo no orçamento, componente protegido sempre. O caixa sente todo mês — e crise de calor não volta a pegar a escola desprevenida.',
        efeitos: { budget: -70000, fanBaseMorale: 7, rehearsalLevel: 5, attributes: { bateria: 1, harmonia: 1 } },
        defineFlags: ['plano-calor-permanente'],
        textoConsequencia:
          'A {escola} virou a escola que cuida de quem desfila: ensaio rende mais, ninguém passa mal e a comunidade defende a diretoria em qualquer roda de conversa. Tradição nova, daquelas que ficam.'
      },
      {
        id: 'so-dias-extremos',
        label: 'Manter só nos dias de calor extremo',
        descricao: 'Meio-termo econômico: estrutura aparece quando o termômetro aperta.',
        efeitos: { budget: -30000, fanBaseMorale: 2, rehearsalLevel: 2 },
        risco: {
          probabilidadeSucesso: 0.6,
          efeitosFalha: { budget: -30000, fanBaseMorale: -6, rehearsalLevel: -4 },
          textoFalha:
            'Justo no sábado em que a estrutura não foi montada, o calor apertou além da previsão e dois componentes passaram mal. A economia virou manchete — e a cobrança, dobrada.'
        },
        textoConsequencia:
          'O meio-termo funcionou: estrutura nos dias críticos, caixa preservado nos demais. A comunidade aceitou o critério porque ele foi explicado — e cumprido.'
      },
      {
        id: 'cortar-estrutura',
        label: 'Cortar a estrutura e voltar ao normal',
        descricao: 'Economia imediata. O componente que se acostume de novo com o forno.',
        efeitos: { budget: 40000, fanBaseMorale: -8, rehearsalLevel: -4 },
        removeFlags: ['plano-calor'],
        textoConsequencia:
          'O corte foi sentido no primeiro ensaio: quadra quente, canto baixo e a frase que nenhuma diretoria quer ouvir — "quando precisaram da gente, tinha água; agora, nem sombra".'
      }
    ]
  },
  {
    id: 'cadeia-marca-quer-o-refrao',
    categoria: 'midia',
    titulo: 'A marca quer o refrão para ela',
    texto:
      'Meses depois de surfar no viral com as marcas, a maior delas voltou com proposta grande — e perigosa: exclusividade sobre o refrão do samba da {escola} em campanha nacional, com o logo costurado na fantasia de uma ala inteira. O dinheiro pagaria o barracão do ano que vem. A velha guarda pergunta desde quando refrão de escola tem dono de fora, e a comunidade já ensaia o canto de protesto.',
    somenteContinuacao: true,
    escolhas: [
      {
        id: 'exclusividade-marca',
        label: 'Vender a exclusividade do refrão',
        descricao: 'Caixa do ano que vem garantido. O samba vira jingle e a ala vira outdoor.',
        efeitos: { budget: 220000, fanBaseMorale: -9, attributes: { sambaEnredo: -1, harmonia: -1 } },
        textoConsequencia:
          'O cheque foi o maior da história da escola — e o ensaio seguinte, o mais frio. O refrão toca em todo comercial da cidade, mas na quadra o povo canta baixinho, como quem devolveu o samba.'
      },
      {
        id: 'limitar-a-quadra',
        label: 'Limitar a marca à quadra, sem tocar no samba',
        descricao: 'Logo na quadra e nas redes, refrão intocado. Metade do dinheiro, metade da polêmica.',
        efeitos: { budget: 90000, fanBaseMorale: -3 },
        textoConsequencia:
          'A marca ficou na parede da quadra e longe da avenida. A comunidade aceitou o acordo como mal necessário — e o refrão continuou sendo de quem canta.'
      },
      {
        id: 'romper-com-marca',
        label: 'Romper e devolver parte do aporte',
        descricao: 'Devolve dinheiro para recuperar a autonomia. A torcida abraça, o financeiro chora.',
        efeitos: { budget: -80000, fanBaseMorale: 8, attributes: { harmonia: 1 } },
        removeFlags: ['marca-no-viral'],
        textoConsequencia:
          'A devolução virou manchete do bem: "escola devolve dinheiro para não vender o samba". A quadra lotou no ensaio seguinte e o refrão ganhou um dono só — o bairro {bairro}.'
      }
    ]
  }
];
