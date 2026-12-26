import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { classifyFinishedEnredo } from './src/services/laboratorioEnredoService';

dotenv.config();

const distPath = path.resolve(process.cwd(), 'dist');

const app = express();
const isProduction = process.env.NODE_ENV === 'production';

function resolveServerPort(): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  if (!isProduction) {
    const envPort = Number(process.env.PORT);
    const nginxPort = Number(process.env.NGINX_PORT);
    if (Number.isFinite(envPort) && envPort > 0 && envPort !== nginxPort) {
      return envPort;
    }
    return Number(process.env.DEFAULT_APP_PORT) || 3000;
  }
  return Number(process.env.PORT) || 3000;
}

const PORT = resolveServerPort();

app.use(express.json());

// Inicialização sob demanda do cliente Gemini (evita erro/aviso no boot quando GEMINI_API_KEY não está definida)
let cachedGeminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedGeminiClient) {
    cachedGeminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return cachedGeminiClient;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

/**
 * Endpoint de Pesquisa Temática Integrada com IA & Busca
 */
app.post('/api/enredo/pesquisar', async (req: Request, res: Response) => {
  const { theme, notes, genre, schoolName, division } = req.body;

  if (!theme || typeof theme !== 'string') {
    res.status(400).json({ error: 'Tema não fornecido' });
    return;
  }

  // Se houver chave Gemini, tenta realizar pesquisa aprofundada com Gemini
  const ai = getGeminiClient();
  if (ai) {
    try {
      const prompt = `Você é um renomado carnavalesco e pesquisador de enredos do Carnaval do Rio de Janeiro (LIESA e Superliga).
Realize uma pesquisa aprofundada para estruturar um enredo de escola de samba baseado nas informações:
- Escola de Samba: ${schoolName || 'Escola de Samba'}
- Divisão: ${division || 'especial'}
- Tema indicado pelo jogador: "${theme}"
- Resumo / Ideias preliminares: "${notes || 'Apenas o tema fornecido'}"
- Vertente temática: ${genre || 'A definir na pesquisa'}

Retorne APENAS um objeto JSON com a seguinte estrutura:
{
  "theme": "${theme}",
  "detectedGenre": "Histórico" | "Afro-Brasileiro" | "Regional" | "Mitológico" | "Crítica Social" | "Cultural" | "Lúdico" | "Homenagem" | "Ciência e Tecnologia",
  "historicalContext": "resumo conciso de 3 a 5 linhas da pesquisa histórica e cultural real",
  "centralFigures": ["figura 1", "figura 2", "figura 3"],
  "iconography": ["símbolo 1", "símbolo 2", "símbolo 3"],
  "dramaticTension": "a mensagem dramática ou conflito que levantará a Sapucaí",
  "recommendedPalette": {
    "name": "Nome da Paleta",
    "colors": ["#hex1", "#hex2", "#hex3", "#hex4"],
    "concept": "explicação da paleta"
  },
  "researchHighlights": ["destaque 1", "destaque 2", "destaque 3"],
  "approaches": [
    {
      "id": "approach_1",
      "name": "Abordagem 1 (ex: Mística)",
      "badge": "Mítica",
      "tagline": "frase de efeito",
      "suggestedTitle": "Título oficial poético do enredo",
      "subTitle": "Subtítulo do enredo",
      "themeType": "Mitológico",
      "narrativeAxis": "tese narrativa",
      "synopsis": "sinopse carnavalesca poética com 3 parágrafos",
      "aestheticStyle": "estilo plástico",
      "dominatColors": ["#hex1", "#hex2"],
      "qualityBoost": 15,
      "cost": 210000,
      "setorizacaoPreview": [
        { "sectorNumber": 1, "title": "Setor 1: ...", "synopsis": "..." },
        { "sectorNumber": 2, "title": "Setor 2: ...", "synopsis": "..." },
        { "sectorNumber": 3, "title": "Setor 3: ...", "synopsis": "..." },
        { "sectorNumber": 4, "title": "Setor 4: ...", "synopsis": "..." }
      ],
      "elementsPreview": {
        "comissaoDeFrente": { "name": "...", "concept": "...", "costume": "..." },
        "casal1": { "name": "...", "costume": "...", "representation": "..." },
        "abreAlas": { "name": "...", "concept": "...", "materials": "..." },
        "baianas": { "name": "...", "costume": "...", "symbolism": "..." },
        "bateria": { "name": "...", "costume": "...", "bossas": "..." },
        "allegories": [{ "number": 2, "name": "...", "concept": "..." }],
        "alasHighlights": [{ "name": "...", "sector": 1, "concept": "..." }]
      }
    }
  ]
}`;

      // Usa gemini-3.1-flash-lite para resposta ultrarrápida e confiável
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed && parsed.approaches && parsed.approaches.length > 0) {
          res.json(parsed);
          return;
        }
      }
    } catch {
      // Se houver 429 ou erro na API externa, o fluxo responde 204 para acionar o motor procedural
    }
  }

  // Retorna status 204 para que o cliente use o motor enciclopédico procedural instantâneo
  res.status(204).end();
});

app.get('/api/enredo/ai-status', (_req: Request, res: Response) => {
  const aiAvailable = Boolean(getGeminiClient());
  res.json({
    aiAvailable,
    reason: aiAvailable
      ? 'Serviço de IA disponível no servidor.'
      : 'Serviço de IA indisponível neste ambiente. O sistema funciona integralmente em modo manual e estruturado local.'
  });
});

/**
 * Endpoint de Geração do Roteiro Narrativo de Desfile com IA (Gemini Interactions API)
 * Interpreta pesquisa aprovada + sinopse oficial e distingue origem: pesquisa, sinopse ou sugestao_criativa.
 */
app.post('/api/enredo/gerar-roteiro', async (req: Request, res: Response) => {
  const {
    schoolName,
    enredoTitle,
    synopsis,
    themeType,
    division,
    divisionLabel,
    colors,
    staff,
    researchDossier,
    regulationLimits
  } = req.body || {};

  if (!synopsis || typeof synopsis !== 'string') {
    res.status(400).json({ aiAvailable: false, error: 'Sinopse não fornecida.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.json({
      aiAvailable: false,
      error: 'IA indisponível no servidor. Utilize o modo manual ou a estruturação local a partir da sua sinopse.'
    });
    return;
  }

  try {
    const researchBlock = researchDossier
      ? JSON.stringify(
          {
            theme: researchDossier.theme,
            historicalContext: researchDossier.historicalContext,
            centralFigures: researchDossier.centralFigures,
            iconography: researchDossier.iconography,
            dramaticTension: researchDossier.dramaticTension,
            researchHighlights: researchDossier.researchHighlights
          },
          null,
          2
        )
      : 'Nenhum dossiê de pesquisa formal anexado (utilize exclusivamente a sinopse como fonte e marque elaborações novas como "sugestao_criativa").';

    const limitsBlock = regulationLimits
      ? JSON.stringify(regulationLimits, null, 2)
      : 'Respeitar os limites padrão da divisão informada.';

    const systemInstruction = `Você é um carnavalesco e enredista experiente do Carnaval carioca.
Regras inegociáveis:
1. Interprete fielmente a PESQUISA APROVADA (quando fornecida) e a SINOPSE OFICIAL.
2. NUNCA apresente uma invenção como fato pesquisado. Para cada setor e cada elemento, classifique "sourceOrigin" estritamente como:
   - "pesquisa": apenas quando diretamente baseado em fato, personagem, símbolo ou nota presente na pesquisa fornecida.
   - "sinopse": quando diretamente derivado do texto da sinopse aprovada.
   - "sugestao_criativa": sempre que propuser uma ideia visual, alegórica, coreográfica ou narrativa nova que não esteja explícita na pesquisa/sinopse.
3. Evite clichês genéricos e repetições: comissão de frente, alas, fantasias, tripés, alegorias, casais de MS/PB, bateria e encerramento devem contar partes DIFERENTES e COMPLEMENTARES da história (abertura -> desenvolvimento -> encerramento).
4. Para todas as alegorias e tripés, defina "dimensions": "A definir". Nunca invente medidas, distâncias de avenida, tempos de setor ou capacidades de recuo.
5. Responda estritamente no JSON estruturado solicitado, em português do Brasil.`;

    const prompt = `Gere uma proposta completa de roteiro narrativo de desfile para revisão do jogador:
- Escola: ${schoolName || 'Escola de Samba'} (Cores: ${Array.isArray(colors) ? colors.join(', ') : 'Tradicionais'})
- Divisão: ${divisionLabel || division || 'Grupo Especial'}
- Título do Enredo: "${enredoTitle || 'Enredo Oficial'}"
- Vertente: ${themeType || 'Cultural'}
- Equipe: Carnavalesco=${staff?.carnavalesco?.name || 'A definir'}, Coreógrafo=${staff?.coreografo?.name || 'A definir'}, Mestre de Bateria=${staff?.mestreBateria?.name || 'A definir'}, 1º Casal=${staff?.mestreSalaPortaBandeira?.name || 'A definir'}
- Parâmetros do Regulamento da Divisão:
${limitsBlock}

PESQUISA APROVADA:
${researchBlock}

SINOPSE APROVADA:
"""
${synopsis}
"""

Estruture em 3 a 5 setores narrativos cobrindo abertura, desenvolvimento e encerramento, com:
- Comissão de frente (conceito, personagens, figurino, coreografia sugerida e ligação com a abertura)
- 1º Casal de Mestre-Sala e Porta-Bandeira (e 2º casal se compatível)
- Carro Abre-Alas e demais alegorias/tripés dentro dos limites do regulamento (todos com dimensions: "A definir", visualConcept e symbols)
- Ala das Baianas, Bateria, Passistas, Velha Guarda e alas temáticas complementares (cada uma com função narrativa própria, descrição de fantasia, cores e materiais sugeridos)
- Elemento/conjunto de Encerramento (apoteose ou ala final) concluindo a história.`;

    const scriptSchema = {
      type: 'object',
      properties: {
        narrativeInterpretation: {
          type: 'object',
          properties: {
            centralTheme: { type: 'string' },
            centralMessage: { type: 'string' },
            openingArc: { type: 'string' },
            developmentArc: { type: 'string' },
            closingArc: { type: 'string' },
            researchedReferences: {
              type: 'object',
              properties: {
                characters: { type: 'array', items: { type: 'string' } },
                places: { type: 'array', items: { type: 'string' } },
                events: { type: 'array', items: { type: 'string' } },
                symbols: { type: 'array', items: { type: 'string' } },
                notes: { type: 'array', items: { type: 'string' } }
              },
              required: ['characters', 'places', 'events', 'symbols', 'notes']
            }
          },
          required: ['centralTheme', 'centralMessage', 'openingArc', 'developmentArc', 'closingArc', 'researchedReferences']
        },
        justificativaEnredo: { type: 'string' },
        setores: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              sectorNumber: { type: 'integer' },
              title: { type: 'string' },
              themeSynopsis: { type: 'string' },
              narrativeStage: { type: 'string', enum: ['abertura', 'desenvolvimento', 'encerramento'] },
              sourceOrigin: { type: 'string', enum: ['pesquisa', 'sinopse', 'sugestao_criativa'] },
              sourceExcerpt: { type: 'string' }
            },
            required: ['sectorNumber', 'title', 'themeSynopsis', 'narrativeStage', 'sourceOrigin', 'sourceExcerpt']
          }
        },
        elementos: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              type: {
                type: 'string',
                enum: [
                  'comissao_frente',
                  'casal_mspb',
                  'ala',
                  'baianas',
                  'bateria',
                  'passistas',
                  'velha_guarda',
                  'tripe',
                  'abre_alas',
                  'alegoria',
                  'apoteose',
                  'musa_destaque_chao'
                ]
              },
              orderNumber: { type: 'integer' },
              sectorNumber: { type: 'integer' },
              categoryLabel: { type: 'string' },
              name: { type: 'string' },
              description: { type: 'string' },
              visualConcept: { type: 'string' },
              costumeDescription: { type: 'string' },
              componentsCount: { type: 'integer' },
              colorPalette: { type: 'array', items: { type: 'string' } },
              suggestedMaterials: { type: 'array', items: { type: 'string' } },
              symbols: { type: 'array', items: { type: 'string' } },
              characters: { type: 'array', items: { type: 'string' } },
              choreographyIdea: { type: 'string' },
              dimensions: { type: 'string' },
              sourceOrigin: { type: 'string', enum: ['pesquisa', 'sinopse', 'sugestao_criativa'] },
              sourceReference: { type: 'string' }
            },
            required: [
              'type',
              'orderNumber',
              'sectorNumber',
              'categoryLabel',
              'name',
              'description',
              'costumeDescription',
              'componentsCount',
              'sourceOrigin',
              'sourceReference'
            ]
          }
        }
      },
      required: ['narrativeInterpretation', 'setores', 'elementos']
    };

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction: systemInstruction,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: scriptSchema
      },
      store: false
    });

    const rawText = interaction.output_text;
    if (rawText) {
      const parsed = JSON.parse(rawText);
      if (parsed && Array.isArray(parsed.setores) && Array.isArray(parsed.elementos) && parsed.elementos.length > 0) {
        res.json({
          aiAvailable: true,
          ...parsed
        });
        return;
      }
    }

    res.json({
      aiAvailable: false,
      error: 'A IA retornou uma resposta incompleta. Você pode criar e editar o roteiro manualmente.'
    });
  } catch (err: any) {
    console.warn('[gerar-roteiro] Falha na chamada Gemini:', err?.message || err);
    res.json({
      aiAvailable: false,
      error: 'Não foi possível conectar à IA para gerar o roteiro. Modo manual e estruturação local disponíveis.'
    });
  }
});

/**
 * Endpoint para regenerar APENAS UM elemento do roteiro sem alterar os demais.
 */
app.post('/api/enredo/regenerar-elemento', async (req: Request, res: Response) => {
  const {
    schoolName,
    enredoTitle,
    synopsis,
    researchDossier,
    sector,
    targetElement,
    otherElementsSummary
  } = req.body || {};

  if (!targetElement || !synopsis) {
    res.status(400).json({ aiAvailable: false, error: 'Elemento alvo ou sinopse não informados.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.json({
      aiAvailable: false,
      error: 'IA indisponível no servidor. Edite este elemento manualmente ou gere uma variação local.'
    });
    return;
  }

  try {
    const systemInstruction = `Você é um carnavalesco revisando APENAS UM elemento específico de um roteiro de desfile.
Regras:
1. Gere uma nova proposta criativa e específica para o elemento alvo, complementar aos demais elementos já existentes (SEM repetir nomes nem ideias dos outros elementos).
2. Classifique "sourceOrigin" honestamente como "pesquisa", "sinopse" ou "sugestao_criativa" (nunca trate invenção como fato pesquisado).
3. Se for alegoria, abre_alas, apoteose ou tripe, mantenha "dimensions": "A definir".
4. Responda apenas no JSON estruturado solicitado em português do Brasil.`;

    const prompt = `Regenere SOMENTE este elemento do desfile da escola ${schoolName || 'Escola de Samba'}:
- Enredo: "${enredoTitle || 'Enredo Oficial'}"
- Sinopse: """${synopsis}"""
- Pesquisa disponível: ${researchDossier ? JSON.stringify({ theme: researchDossier.theme, centralFigures: researchDossier.centralFigures, iconography: researchDossier.iconography, researchHighlights: researchDossier.researchHighlights }) : 'Nenhuma pesquisa formal anexada.'}
- Setor do elemento: Setor ${sector?.sectorNumber || targetElement.sectorNumber} — ${sector?.title || ''} (${sector?.themeSynopsis || ''})
- Elemento atual a substituir: ${JSON.stringify({ type: targetElement.type, categoryLabel: targetElement.categoryLabel, name: targetElement.name, description: targetElement.description, componentsCount: targetElement.componentsCount })}
- Outros elementos já presentes no roteiro (NÃO repetir estes conceitos): ${JSON.stringify(otherElementsSummary || [])}`;

    const elementSchema = {
      type: 'object',
      properties: {
        name: { type: 'string' },
        description: { type: 'string' },
        visualConcept: { type: 'string' },
        costumeDescription: { type: 'string' },
        colorPalette: { type: 'array', items: { type: 'string' } },
        suggestedMaterials: { type: 'array', items: { type: 'string' } },
        symbols: { type: 'array', items: { type: 'string' } },
        characters: { type: 'array', items: { type: 'string' } },
        choreographyIdea: { type: 'string' },
        dimensions: { type: 'string' },
        sourceOrigin: { type: 'string', enum: ['pesquisa', 'sinopse', 'sugestao_criativa'] },
        sourceReference: { type: 'string' }
      },
      required: ['name', 'description', 'costumeDescription', 'sourceOrigin', 'sourceReference']
    };

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction: systemInstruction,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: elementSchema
      },
      store: false
    });

    const rawText = interaction.output_text;
    if (rawText) {
      const parsed = JSON.parse(rawText);
      if (parsed && parsed.name && parsed.description) {
        res.json({
          aiAvailable: true,
          element: parsed
        });
        return;
      }
    }

    res.json({
      aiAvailable: false,
      error: 'A IA não retornou uma proposta válida para este elemento.'
    });
  } catch (err: any) {
    console.warn('[regenerar-elemento] Falha na chamada Gemini:', err?.message || err);
    res.json({
      aiAvailable: false,
      error: 'Falha ao contatar a IA. Você pode editar este elemento manualmente.'
    });
  }
});

/**
 * Endpoint do Laboratório de Enredo: Geração e ajuste de parâmetros com IA Gemini
 */
app.post('/api/enredo/laboratorio-gerar', async (req: Request, res: Response) => {
  const {
    themeType = 'Cultural',
    complexity = 3,
    tone = 'Poético & Lírico',
    customKeywords = '',
    schoolName = 'Escola de Samba',
    division = 'especial',
    colors = ['Verde', 'Rosa']
  } = req.body;

  const ai = getGeminiClient();
  if (ai) {
    try {
      const complexityDesc =
        complexity === 1
          ? 'Nível 1 (Leve): narrativa festiva e direta, leitura visual transparente, refrões populares'
          : complexity === 2
          ? 'Nível 2 (Acessível): enredo comunicativo, imagens claras e forte empatia com o público'
          : complexity === 3
          ? 'Nível 3 (Equilibrada): pesquisa histórica bem delineada, metáforas sólidas e dramaturgia bem estruturada'
          : complexity === 4
          ? 'Nível 4 (Densa): rigor bibliográfico, passagens místicas, simbologias profundas e iconografia rica'
          : 'Nível 5 (Monumental): epopeia lírica monumental, camadas conceituais complexas, ápice de ambição plástica e poética';

      const prompt = `Você é um consagrado carnavalesco e enredista premiado do Carnaval do Rio de Janeiro (padrão LIESA / Série Ouro na Marquês de Sapucaí).
Sua missão no "Laboratório de Enredo" é conceber uma sinopse e estrutura de enredo totalmente original, lírica e cativante para a agremiação:
- Escola de Samba: ${schoolName}
- Divisão Atual: ${division}
- Cores Oficiais: ${Array.isArray(colors) ? colors.join(' e ') : colors}

PARÂMETROS DEFINIDOS PELO JOGADOR:
- Vertente Temática: "${themeType}"
- Grau de Complexidade Narrativa: ${complexity}/5 (${complexityDesc})
- Tom e Atmosfera da Proposta: "${tone}"
- Motivo Central / Inspiração / Palavras-chave do Jogador: "${customKeywords || 'Inovação poética conectada à tradição e ao pulsar da comunidade'}"

DIRETRIZES DA REDAÇÃO:
1. TÍTULO: Um título oficial autêntico de escola de samba, poético e musical.
2. SUBTÍTULO: Epígrafe ou subtítulo lírico de 1 a 2 linhas.
3. SINOPSE: Redija entre 3 e 4 parágrafos densos, fluídos e poéticos no padrão dos cadernos oficiais da LIESA. Use linguagem rica em metáforas carnavalescas (o alvorecer, a travessia, os saberes e a apoteose na passarela).
4. SETORIZAÇÃO: Liste exatamente ${complexity >= 4 ? 5 : 4} setores numerados com título poético e resumo da função narrativa na avenida.
5. DESTAQUES VISUAIS: Descreva brevemente a ideia para a Comissão de Frente, Carro Abre-Alas e a fantasia da Bateria.
6. JUSTIFICATIVA: Defesa concisa do enredo perante a comissão de jurados da LIESA.

Retorne EXCLUSIVAMENTE um objeto JSON válido (sem tags markdown ou texto fora do JSON):
{
  "title": "Título Oficial do Enredo",
  "subTitle": "Subtítulo / Epígrafe lírica",
  "themeType": "${themeType}",
  "complexity": ${complexity},
  "complexityLabel": "${
    complexity === 1 ? 'Leve (Nível 1)' :
    complexity === 2 ? 'Acessível (Nível 2)' :
    complexity === 3 ? 'Equilibrada (Nível 3)' :
    complexity === 4 ? 'Densa (Nível 4)' : 'Monumental (Nível 5)'
  }",
  "tone": "${tone}",
  "synopsis": "Texto completo da sinopse em 3 a 4 parágrafos separados por duas quebras de linha...",
  "justificativa": "Texto de defesa para os jurados da LIESA...",
  "qualityBoost": ${Math.min(15, 8 + Math.floor(complexity * 1.4))},
  "cost": ${Math.max(60000, complexity * 32000)},
  "suggestedSectors": [
    { "sector": 1, "title": "Título do Setor 1", "description": "Resumo do que o setor narra" },
    { "sector": 2, "title": "Título do Setor 2", "description": "Resumo do que o setor narra" },
    { "sector": 3, "title": "Título do Setor 3", "description": "Resumo do que o setor narra" },
    { "sector": 4, "title": "Título do Setor 4", "description": "Resumo do que o setor narra" }
  ],
  "visualHighlights": {
    "comissaoDeFrente": "Descrição da comissão de frente",
    "abreAlas": "Descrição cenográfica do abre-alas",
    "bateria": "Descrição da indumentária e bossas"
  }
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed && parsed.title && parsed.synopsis) {
          res.json({
            ...parsed,
            id: `enr_gemini_${Date.now()}`,
            generatedWithAI: true
          });
          return;
        }
      }
    } catch (err) {
      console.warn('Erro ao chamar Gemini no Laboratório de Enredo, acionando fallback:', err);
    }
  }

  // Classificação pós-criação sem textos pré-programados
  const classified = classifyFinishedEnredo({
    themeIdea: String(customKeywords || ''),
    title: String(req.body?.title || customKeywords || 'Enredo Autoral'),
    synopsis: String(req.body?.synopsis || customKeywords || '')
  });
  res.json({
    id: `enr_lab_${Date.now()}`,
    themeType: classified.primaryCategory,
    classification: classified,
    generatedWithAI: false
  });
});

/**
 * Endpoint dedicado de IA para gerar 3 sugestões originais de enredos
 * a partir de Tema, Sinopse e Roteiro usando a Gemini Interactions API (gemini-helium).
 */
app.post('/api/enredo/sugerir-ia', async (req: Request, res: Response) => {
  const {
    schoolName = 'Escola de Samba',
    division = 'especial',
    divisionLabel = 'Grupo Especial',
    venueName = 'Marquês de Sapucaí',
    neighborhood = '',
    colors = [],
    carnavalescoName = 'Comissão de Carnaval',
    creativeMode = 'explorar_do_zero',
    themeInput = '',
    preferredGenre = 'auto',
    synopsisReference = '',
    scriptReference = '',
    avoidTitles = []
  } = req.body || {};

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Chave da API Gemini não configurada no servidor. Configure a chave em Settings > Secrets para gerar sugestões de enredos com IA.'
    });
    return;
  }

  const modeInstruction =
    creativeMode === 'evoluir_sinopse_roteiro'
      ? 'REIMAGINAR E ELEVAR: Utilize o tema, a sinopse e o roteiro de referência como matéria-prima para propor 3 caminhos originais, mais profundos e visualmente memoráveis, corrigindo clichês e enriquecendo o arco dramático.'
      : creativeMode === 'surpresa_autoral'
      ? 'CURADORIA SURPRESA AUTORAL: Surpreenda a diretoria com 3 enredos completamente inéditos e inesperados que dialoguem com a identidade da escola, evitando temas batidos ou óbvios.'
      : 'EXPLORAR DO ZERO COM BASE NO TEMA/REFERÊNCIAS: Crie 3 propostas originais e distintas entre si a partir do tema indicado e de qualquer sinopse ou roteiro fornecidos como inspiração.';

  const avoidList = Array.isArray(avoidTitles)
    ? avoidTitles.filter((t: unknown) => typeof t === 'string' && t.trim()).slice(0, 12)
    : [];

  const systemInstruction = `Você é um colegiado de carnavalescos e enredistas premiados do Carnaval do Rio de Janeiro (LIESA e Superliga).
Sua tarefa é criar EXATAMENTE 3 sugestões de enredos 100% ORIGINAIS, literários, visualmente fortes e viáveis para a escola informada.

Regras obrigatórias:
1. Cada uma das 3 sugestões deve ter abordagem narrativa, estética e tom claramente distintos entre si.
2. Sempre considere conjuntamente o TEMA, a SINOPSE DE REFERÊNCIA e o ROTEIRO DE REFERÊNCIA quando fornecidos, explicando no campo "connectionToInput" como cada proposta dialoga com esses três pilares.
3. Respeite o sambódromo oficial da escola (${venueName}) e a realidade da divisão (${divisionLabel}).
4. Evite clichês genéricos e nunca repita títulos presentes na lista de exclusão.
5. Escreva tudo em português do Brasil rico, claro e autêntico do universo do samba.
6. Retorne estritamente no formato JSON do schema definido.`;

  const prompt = `Gere 3 sugestões originais de enredo para a agremiação:
- Escola: ${String(schoolName)} (${neighborhood ? `Bairro: ${String(neighborhood)}, ` : ''}Cores: ${Array.isArray(colors) && colors.length > 0 ? colors.join(' e ') : 'Tradicionais'})
- Divisão e Passarela Oficial: ${String(divisionLabel)} (${String(division)}) — ${String(venueName)}
- Carnavalesco(a): ${String(carnavalescoName)}
- Modo Criativo: ${modeInstruction}
- Vertente Preferida: ${preferredGenre && preferredGenre !== 'auto' ? String(preferredGenre) : 'Livre (varie entre as 3 propostas)'}
- Tema / Ideia-Semente fornecida: ${String(themeInput).trim() || 'Não especificado — crie temas originais sob medida para a identidade da escola'}
- Sinopse de Referência:
"""
${String(synopsisReference).trim() || 'Nenhuma sinopse prévia fornecida.'}
"""
- Roteiro de Referência (setores/alegorias/diretrizes):
"""
${String(scriptReference).trim() || 'Nenhum roteiro prévio fornecido.'}
"""
${avoidList.length > 0 ? `- Títulos que NÃO devem ser repetidos: ${avoidList.join(' | ')}` : ''}

Para cada uma das 3 sugestões, entregue:
- Título poético oficial e subtítulo
- Vertente temática exata dentre: "Histórico", "Afro-Brasileiro", "Regional", "Mitológico", "Crítica Social", "Cultural", "Lúdico", "Homenagem", "Ciência e Tecnologia"
- Pitch criativo de 2 frases e explicação da conexão com Tema/Sinopse/Roteiro
- Sinopse completa em 3 parágrafos bem desenvolvidos (separados por \\n\\n)
- Justificativa para a banca de jurados
- 4 setores narrativos estruturados (abertura, desenvolvimento, desenvolvimento, encerramento) com título, resumo e destaque visual
- Plano plástico (Comissão de Frente, Abre-Alas, 2 a 3 Alegorias Principais, conceito de Bateria e paleta de 3 a 4 cores)
- Estimativa de potencial técnico (qualityBoost de 10 a 15), nível de risco perante jurados ("baixo", "medio", "alto") e nota de risco.`;

  const suggestionsSchema = {
    type: 'object',
    properties: {
      curationSummary: {
        type: 'string',
        description: 'Síntese editorial breve (1 a 2 frases) da curadoria feita pela IA para a escola.'
      },
      suggestions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            subTitle: { type: 'string' },
            themeType: {
              type: 'string',
              enum: [
                'Histórico',
                'Afro-Brasileiro',
                'Regional',
                'Mitológico',
                'Crítica Social',
                'Cultural',
                'Lúdico',
                'Homenagem',
                'Ciência e Tecnologia'
              ]
            },
            creativePitch: { type: 'string' },
            connectionToInput: { type: 'string' },
            synopsis: { type: 'string' },
            justificativa: { type: 'string' },
            qualityBoost: { type: 'integer' },
            juryRiskLevel: { type: 'string', enum: ['baixo', 'medio', 'alto'] },
            juryRiskNote: { type: 'string' },
            setores: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  sectorNumber: { type: 'integer' },
                  title: { type: 'string' },
                  narrativeStage: {
                    type: 'string',
                    enum: ['abertura', 'desenvolvimento', 'encerramento']
                  },
                  summary: { type: 'string' },
                  visualHighlight: { type: 'string' }
                },
                required: ['sectorNumber', 'title', 'narrativeStage', 'summary', 'visualHighlight']
              }
            },
            visualPlan: {
              type: 'object',
              properties: {
                comissaoDeFrente: { type: 'string' },
                abreAlas: { type: 'string' },
                alegoriasPrincipais: { type: 'array', items: { type: 'string' } },
                bateriaConcept: { type: 'string' },
                colorPalette: { type: 'array', items: { type: 'string' } }
              },
              required: [
                'comissaoDeFrente',
                'abreAlas',
                'alegoriasPrincipais',
                'bateriaConcept',
                'colorPalette'
              ]
            }
          },
          required: [
            'title',
            'subTitle',
            'themeType',
            'creativePitch',
            'connectionToInput',
            'synopsis',
            'justificativa',
            'qualityBoost',
            'juryRiskLevel',
            'juryRiskNote',
            'setores',
            'visualPlan'
          ]
        }
      }
    },
    required: ['curationSummary', 'suggestions']
  };

  const maxAttempts = 2;
  let lastError: any = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low'
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: suggestionsSchema
        },
        store: false
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error('A IA retornou uma resposta vazia.');
      }

      const parsed = JSON.parse(rawText);
      if (!parsed || !Array.isArray(parsed.suggestions) || parsed.suggestions.length === 0) {
        throw new Error('A IA não retornou sugestões estruturadas válidas.');
      }

      res.json({
        model: 'gemini-helium',
        curationSummary: String(parsed.curationSummary || ''),
        suggestions: parsed.suggestions.slice(0, 3)
      });
      return;
    } catch (err: any) {
      lastError = err;
      const status = Number(err?.status || err?.code || 0);
      const isRetryable = status === 429 || status === 503 || status === 500 || status === 0;
      if (attempt < maxAttempts - 1 && isRetryable) {
        await new Promise((resolve) => setTimeout(resolve, 900 * Math.pow(2, attempt)));
        continue;
      }
      break;
    }
  }

  console.warn('[sugerir-ia] Falha na chamada Gemini Interactions API:', lastError?.message || lastError);
  const status = Number(lastError?.status || 502);
  const rawMessage = String(lastError?.message || '');

  if (status === 403 || status === 400 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
    res.status(status === 403 ? 403 : 400).json({
      error:
        'A chave da API Gemini parece inválida ou sem permissão. Verifique sua chave em Settings > Secrets.'
    });
    return;
  }

  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    res.status(429).json({
      error:
        'Limite temporário de requisições da API Gemini atingido. Aguarde alguns instantes ou verifique sua cota em Settings > Secrets.'
    });
    return;
  }

  res.status(502).json({
    error: `Não foi possível gerar sugestões de enredo com a IA no momento (${rawMessage || 'erro de conexão'}). Tente novamente.`
  });
});

// Rota de IA (Gemini Interactions API) para gerar 3 sugestões originais de Samba-Enredo com base no tema, sinopse e roteiro
app.post('/api/samba/sugerir-ia', async (req, res) => {
  const {
    schoolName = 'Escola de Samba',
    division = 'especial',
    divisionLabel = 'Grupo Especial',
    venueName = 'Marquês de Sapucaí',
    neighborhood = '',
    colors = [],
    interpreteName = 'Intérprete Oficial',
    mestreBateriaName = 'Mestre de Bateria',
    creativeMode = 'fiel_ao_roteiro',
    enredoTitle = '',
    enredoThemeType = 'Cultural',
    musicalFocus = '',
    melodyStyle = 'auto',
    synopsisReference = '',
    scriptReference = '',
    avoidTitles = []
  } = req.body || {};

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Chave da API Gemini (GEMINI_API_KEY) não configurada no servidor. Verifique Settings > Secrets para ativar a composição de samba-enredo com IA.'
    });
    return;
  }

  const modeDirectives: Record<string, string> = {
    fiel_ao_roteiro:
      'Priorize fidelidade narrativa cirúrgica: cada estrofe deve percorrer claramente os setores do roteiro, imagens da sinopse e alegorias planejadas, garantindo nota máxima em Letra e Enredo.',
    poetico_autoral:
      'Priorize riqueza literária, metáforas originais e desenhos melódicos refinados que encantem os jurados técnicos sem abandonar a linha narrativa do tema, sinopse e roteiro.',
    explosao_quadra:
      'Priorize comunicação imediata, versos cantáveis pela comunidade e refrãos explosivos de arquibancada, sempre narrando o tema, a sinopse e os momentos-chave do roteiro.'
  };

  const melodyDirectives: Record<string, string> = {
    auto: 'Escolha a linha melódica ideal para cada uma das 3 propostas, variando entre cadência clássica, modulação ousada e refrão explosivo.',
    cadencia_classica: 'Dê preferência à cadência clássica em tom maior, fluida e fácil de sustentar na pista.',
    melodia_ousada: 'Dê preferência a modulações ousadas em tom menor e subidas dramáticas de alto impacto técnico.',
    refrao_explosivo: 'Dê preferência a curvas melódicas diretas com refrãos curtos e explosivos para levantar a arquibancada.'
  };

  const systemInstruction = `Você é um compositor consagrado de escolas de samba do Carnaval do Rio de Janeiro, especialista em criar sambas-enredo 100% originais, poéticos e cantáveis a partir de Tema, Sinopse e Roteiro de Desfile.

REGRAS CRÍTICAS DE COMPOSIÇÃO:
1. Produza EXATAMENTE 3 sugestões distintas e originais de Samba-Enredo para a escola "${schoolName}".
2. NUNCA inclua alusivo ou esquenta de concentração (o alusivo é composto à parte). Cada verso deve narrar exclusivamente o enredo, seus personagens, cenários, símbolos, sinopse e setores do roteiro.
3. NÃO use fórmulas genéricas ou clichês prontos. Cada uma das 3 propostas deve ter ângulo narrativo próprio, vocabulário autoral, rima natural e ritmo autêntico de samba-enredo carioca.
4. Estrutura obrigatória de cada samba em "sections" (4 blocos):
   - kind: "primeira_parte", label: "1ª Parte" (6 a 8 versos narrando abertura e primeiros setores)
   - kind: "refrao_meio", label: "Refrão do Meio", isBis: true (2 a 4 versos fortes ligando o desenvolvimento)
   - kind: "segunda_parte", label: "2ª Parte" (6 a 8 versos aprofundando o conflito/desenvolvimento e clímax do roteiro)
   - kind: "refrao_principal", label: "Refrão Principal", isBis: true (4 versos memoráveis em CAIXA ALTA que resumem a alma do enredo e o apogeu final)
5. Escreva integralmente em português do Brasil com métrica cantável e coerência com o sambódromo (${venueName}).
6. NÃO repita títulos listados em títulos anteriores.`;

  const prompt = [
    `ESCOLA: ${schoolName} (${divisionLabel} / ${division})`,
    `SAMBÓDROMO: ${venueName}`,
    neighborhood ? `BAIRRO / COMUNIDADE: ${neighborhood}` : '',
    Array.isArray(colors) && colors.length > 0 ? `CORES DO PAVILHÃO: ${colors.join(', ')}` : '',
    `INTÉRPRETE OFICIAL: ${interpreteName} | MESTRE DE BATERIA: ${mestreBateriaName}`,
    `ENREDO OFICIAL (TEMA): ${String(enredoTitle || '').trim() || '(não informado)'}`,
    `VERTENTE DO ENREDO: ${enredoThemeType}`,
    `MODO DE COMPOSIÇÃO: ${creativeMode} — ${modeDirectives[creativeMode] || modeDirectives.fiel_ao_roteiro}`,
    `ESTILO MELÓDICO: ${melodyStyle} — ${melodyDirectives[melodyStyle] || melodyDirectives.auto}`,
    String(musicalFocus || '').trim()
      ? `DIRETRIZ CRIATIVA / IDEIA DO JOGADOR:\n${String(musicalFocus).trim().slice(0, 600)}`
      : '',
    String(synopsisReference || '').trim()
      ? `SINOPSE DE REFERÊNCIA:\n${String(synopsisReference).trim().slice(0, 2600)}`
      : 'SINOPSE DE REFERÊNCIA: (não informada)',
    String(scriptReference || '').trim()
      ? `ROTEIRO DE DESFILE DE REFERÊNCIA (SETORES E ALEGORIAS):\n${String(scriptReference).trim().slice(0, 2200)}`
      : 'ROTEIRO DE DESFILE DE REFERÊNCIA: (não informado)',
    Array.isArray(avoidTitles) && avoidTitles.length > 0
      ? `TÍTULOS A EVITAR (NÃO REPETIR): ${avoidTitles.slice(0, 20).join(' | ')}`
      : '',
    `Crie 3 obras concorrentes originais e contrastantes entre si para a curadoria musical da ${schoolName}.`
  ]
    .filter(Boolean)
    .join('\n\n');

  const sambaSuggestionsSchema = {
    type: 'object',
    properties: {
      curationSummary: {
        type: 'string',
        description:
          'Parecer editorial curto (2 frases) explicando como as 3 composições traduzem o tema, a sinopse e o roteiro para a avenida.'
      },
      suggestions: {
        type: 'array',
        minItems: 3,
        maxItems: 3,
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Título poético original da obra de samba-enredo.' },
            composers: {
              type: 'string',
              description: 'Nome da parceria de compositores (ex.: "Mestre Dito, Júlia do Cavaco e cia.").'
            },
            profile: {
              type: 'string',
              enum: ['raiz', 'explosao', 'poetico', 'tecnico', 'popular', 'vanguarda']
            },
            profileLabel: {
              type: 'string',
              description: 'Rótulo curto do perfil musical (ex.: "Fiel ao Enredo", "Poético & Melódico", "Explosão de Arquibancada").'
            },
            narrativeAngle: {
              type: 'string',
              description: 'Resumo em 1 frase do ângulo criativo que diferencia esta letra das demais.'
            },
            enredoConnectionNote: {
              type: 'string',
              description: 'Explicação clara de como a letra costura o tema, a sinopse e os setores do roteiro.'
            },
            melodicDirection: {
              type: 'string',
              description: 'Indicação de tom, andamento (BPM), curvas melódicas e convenções de bateria.'
            },
            juryNotes: {
              type: 'string',
              description: 'Análise curta dos pontos fortes e cuidados diante dos jurados de Samba-Enredo e Enredo.'
            },
            recommendedDecisions: {
              type: 'object',
              properties: {
                melody: {
                  type: 'string',
                  enum: ['cadencia_classica', 'melodia_ousada', 'refrao_explosivo']
                },
                tempo: {
                  type: 'string',
                  enum: ['andamento_equilibrado', 'bossa_arrojada', 'pegada_acelerada']
                },
                enredoApproach: {
                  type: 'string',
                  enum: ['enredo_cirurgico', 'poesia_livre', 'compacto_direto']
                }
              },
              required: ['melody', 'tempo', 'enredoApproach']
            },
            refrain: {
              type: 'string',
              description: 'Os 2 versos mais marcantes do refrão principal separados por " / ".'
            },
            sections: {
              type: 'array',
              minItems: 4,
              maxItems: 4,
              items: {
                type: 'object',
                properties: {
                  kind: {
                    type: 'string',
                    enum: ['primeira_parte', 'refrao_meio', 'segunda_parte', 'refrao_principal']
                  },
                  label: { type: 'string' },
                  isBis: { type: 'boolean' },
                  lines: {
                    type: 'array',
                    minItems: 2,
                    maxItems: 10,
                    items: { type: 'string' }
                  }
                },
                required: ['kind', 'label', 'isBis', 'lines']
              }
            }
          },
          required: [
            'title',
            'composers',
            'profile',
            'profileLabel',
            'narrativeAngle',
            'enredoConnectionNote',
            'melodicDirection',
            'juryNotes',
            'recommendedDecisions',
            'refrain',
            'sections'
          ]
        }
      }
    },
    required: ['curationSummary', 'suggestions']
  };

  const maxAttempts = 2;
  let lastError: any = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low'
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: sambaSuggestionsSchema
        },
        store: false
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error('A IA retornou uma resposta vazia.');
      }

      const parsed = JSON.parse(rawText);
      if (!parsed || !Array.isArray(parsed.suggestions) || parsed.suggestions.length === 0) {
        throw new Error('A IA não retornou sugestões válidas de samba-enredo.');
      }

      const normalizedSuggestions = parsed.suggestions.slice(0, 3).map((item: any) => {
        const sections = Array.isArray(item.sections) ? item.sections : [];
        const fullLyrics = sections
          .map((sec: any) => (Array.isArray(sec.lines) ? sec.lines.join('\n') : ''))
          .filter(Boolean)
          .join('\n\n');
        return {
          ...item,
          fullLyrics
        };
      });

      res.json({
        model: 'gemini-helium',
        curationSummary: String(parsed.curationSummary || ''),
        suggestions: normalizedSuggestions
      });
      return;
    } catch (err: any) {
      lastError = err;
      const status = Number(err?.status || err?.code || 0);
      const isRetryable = status === 429 || status === 503 || status === 500 || status === 0;
      if (attempt < maxAttempts - 1 && isRetryable) {
        await new Promise((resolve) => setTimeout(resolve, 900 * Math.pow(2, attempt)));
        continue;
      }
      break;
    }
  }

  console.warn('[samba/sugerir-ia] Falha na chamada Gemini Interactions API:', lastError?.message || lastError);
  const status = Number(lastError?.status || 502);
  const rawMessage = String(lastError?.message || '');

  if (status === 403 || status === 400 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
    res.status(status === 403 ? 403 : 400).json({
      error:
        'A chave da API Gemini parece inválida ou sem permissão. Verifique sua chave em Settings > Secrets.'
    });
    return;
  }

  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    res.status(429).json({
      error:
        'Limite temporário de requisições da API Gemini atingido. Aguarde alguns instantes ou verifique sua cota em Settings > Secrets.'
    });
    return;
  }

  res.status(502).json({
    error: `Não foi possível gerar sugestões de samba-enredo com a IA no momento (${rawMessage || 'erro de conexão'}). Tente novamente.`
  });
});

// Rota de IA (Gemini Interactions API) para gerar 3 concepções completas e originais de Roteiro de Desfile (Livro Abre-Alas)
app.post('/api/roteiro/sugerir-ia', async (req, res) => {
  const {
    schoolName = 'Escola de Samba',
    division = 'especial',
    divisionLabel = 'Grupo Especial',
    governingBody = 'LIESA',
    venueName = 'Marquês de Sapucaí',
    neighborhood = '',
    colors = [],
    carnavalescoName = 'Comissão de Carnaval',
    coreografoName = 'Coreógrafo Oficial',
    mestreBateriaName = 'Mestre de Bateria',
    interpreteName = 'Intérprete Oficial',
    casalName = '1º Casal de Mestre-Sala e Porta-Bandeira',
    creativeMode = 'narrativa_imersiva',
    enredoTitle = '',
    enredoThemeType = 'Cultural',
    artisticDirective = '',
    synopsisReference = '',
    sambaLyricsReference = '',
    regulationLimits = {
      alegoriasCount: 4,
      tripesCount: 1,
      alasCount: 14,
      comissaoDeFrenteCount: 14,
      baianasCount: 55,
      ritmistasCount: 220
    },
    avoidConcepts = []
  } = req.body || {};

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Chave da API Gemini (GEMINI_API_KEY) não configurada no servidor. Verifique Settings > Secrets para ativar a curadoria de roteiro com IA.'
    });
    return;
  }

  const modeDirectives: Record<string, string> = {
    narrativa_imersiva:
      'Priorize leitura dramatúrgica cristalina, narrativa cinematográfica setor a setor e encadeamento orgânico entre Comissão de Frente, Abre-Alas, Alas, Alegorias e Samba-Enredo para encantar o júri do Livro Abre-Alas.',
    epico_monumental:
      'Priorize grandiosidade plástica, esculturas monumentais, arquitetura cênica impactante, iluminação teatral e efeitos especiais que elevem Alegorias, Fantasias e Conjunto.',
    raiz_comunidade:
      'Priorize identidade popular, simbolismo ancestral, leveza coreográfica nas alas de comunidade, protagonismo das Baianas, Bateria e Velha Guarda, e forte comunicação emocional com a arquibancada.'
  };

  const targetSecondaryAllegories = Math.max(
    1,
    Math.min(4, Number(regulationLimits?.alegoriasCount || 4) - 1)
  );

  const systemInstruction = `Você é um carnavalesco e diretor de carnaval premiado do Rio de Janeiro, autor de Livros Abre-Alas oficiais (${governingBody}).
Sua missão é criar EXATAMENTE 3 concepções originais, imersivas e distintas de Roteiro de Desfile (Livro Abre-Alas) para a escola "${schoolName}", coerentes com o enredo, a sinopse, o samba-enredo e o sambódromo (${venueName}).

REGRAS CRÍTICAS:
1. Produza EXATAMENTE 3 propostas contrastantes entre si (cada uma com título curatorial próprio, estilo estético próprio e paleta própria em códigos hex válidos).
2. Cada proposta deve estruturar o cortejo completo em 4 setores dramatúrgicos (abertura, desenvolvimento, desenvolvimento, encerramento), com textos ricos, autorais e específicos ao tema — nunca textos genéricos ou clichês.
3. Para cada proposta, detalhe:
   - Justificativa oficial do enredo (defesa perante o júri, 2 parágrafos)
   - 3 referências bibliográficas/documentais coerentes com o tema
   - Comissão de Frente (nome, elemento cenográfico, sinopse e 3 atos coreográficos)
   - 1º Casal de Mestre-Sala e Porta-Bandeira (fantasia, guardiões e defesa da dança)
   - Carro Abre-Alas completo (nome, defesa no enredo, esculturas, chassi/módulos, adereços, iluminação/efeitos, destaques/composições, significado simbólico)
   - ${targetSecondaryAllegories} Alegoria(s) adicionais distribuídas nos setores 2, 3 e 4, com o mesmo nível de detalhamento plástico do Abre-Alas
   - 6 Alas temáticas marcantes distribuídas pelos 4 setores (nome, defesa no enredo, estrutura da fantasia, adereços, simbolismo)
   - Ala das Baianas, Conceito da Bateria (fantasia, particularidades e 2 bossas ligadas a trechos do samba/tema) e Velha Guarda
4. Escreva integralmente em português do Brasil, em tom editorial autêntico de Livro Abre-Alas.
5. NÃO repita concepções ou títulos listados em concepções anteriores.`;

  const prompt = [
    `ESCOLA: ${schoolName} (${divisionLabel} / ${governingBody})`,
    `PASSARELA OFICIAL: ${venueName}`,
    neighborhood ? `BAIRRO / RAIZ: ${neighborhood}` : '',
    Array.isArray(colors) && colors.length > 0 ? `CORES DA ESCOLA: ${colors.join(', ')}` : '',
    `EQUIPE: Carnavalesco(a) ${carnavalescoName} | Coreógrafo(a) ${coreografoName} | Mestre de Bateria ${mestreBateriaName} | Intérprete ${interpreteName} | 1º Casal ${casalName}`,
    `REGULAMENTO DA DIVISÃO: ${regulationLimits.alegoriasCount} alegorias (incluindo Abre-Alas), ${regulationLimits.tripesCount} tripé(s), ${regulationLimits.alasCount} alas, ${regulationLimits.comissaoDeFrenteCount} integrantes na Comissão de Frente, ${regulationLimits.baianasCount} baianas, ${regulationLimits.ritmistasCount} ritmistas.`,
    `ENREDO OFICIAL: ${String(enredoTitle || '').trim() || '(não informado)'} (${enredoThemeType})`,
    `MODO CURATORIAL: ${creativeMode} — ${modeDirectives[creativeMode] || modeDirectives.narrativa_imersiva}`,
    String(artisticDirective || '').trim()
      ? `DIRETRIZ VISUAL / DESEJO DO JOGADOR:\n${String(artisticDirective).trim().slice(0, 700)}`
      : '',
    String(synopsisReference || '').trim()
      ? `SINOPSE OFICIAL DE REFERÊNCIA:\n${String(synopsisReference).trim().slice(0, 2600)}`
      : 'SINOPSE OFICIAL: (não informada)',
    String(sambaLyricsReference || '').trim()
      ? `SAMBA-ENREDO DE REFERÊNCIA (USE TRECHOS REAIS NAS BOSSAS E CONEXÕES):\n${String(sambaLyricsReference).trim().slice(0, 1800)}`
      : 'SAMBA-ENREDO: (ainda não consagrado — crie bossas integradas à dramaturgia do enredo)',
    Array.isArray(avoidConcepts) && avoidConcepts.length > 0
      ? `CONCEPÇÕES A EVITAR (NÃO REPETIR): ${avoidConcepts.slice(0, 18).join(' | ')}`
      : '',
    `Entregue 3 concepções completas, autorais e visualmente imersivas para o Livro Abre-Alas da ${schoolName}.`
  ]
    .filter(Boolean)
    .join('\n\n');

  const allegorySchema = {
    type: 'object',
    properties: {
      sectorNumber: { type: 'integer' },
      name: { type: 'string' },
      defesaEnredo: { type: 'string' },
      esculturas: { type: 'string' },
      chassiOuModulos: { type: 'string' },
      aderecos: { type: 'string' },
      iluminacaoEEfeitos: { type: 'string' },
      destaquesComposicoes: { type: 'string' },
      significadoSimbolico: { type: 'string' }
    },
    required: [
      'sectorNumber',
      'name',
      'defesaEnredo',
      'esculturas',
      'chassiOuModulos',
      'aderecos',
      'iluminacaoEEfeitos',
      'destaquesComposicoes',
      'significadoSimbolico'
    ]
  };

  const roteiroSuggestionsSchema = {
    type: 'object',
    properties: {
      curationSummary: {
        type: 'string',
        description:
          'Parecer editorial curto (2 frases) apresentando as 3 leituras cênicas propostas para o Livro Abre-Alas.'
      },
      suggestions: {
        type: 'array',
        minItems: 3,
        maxItems: 3,
        items: {
          type: 'object',
          properties: {
            conceptTitle: { type: 'string' },
            aestheticStyle: { type: 'string' },
            editorialPitch: { type: 'string' },
            justificativaEnredo: { type: 'string' },
            colorPalette: {
              type: 'array',
              minItems: 4,
              maxItems: 5,
              items: {
                type: 'object',
                properties: {
                  hex: { type: 'string', description: 'Código hexadecimal como #D97706' },
                  name: { type: 'string' }
                },
                required: ['hex', 'name']
              }
            },
            pesquisaBibliografica: {
              type: 'array',
              minItems: 3,
              maxItems: 4,
              items: { type: 'string' }
            },
            setores: {
              type: 'array',
              minItems: 4,
              maxItems: 4,
              items: {
                type: 'object',
                properties: {
                  sectorNumber: { type: 'integer' },
                  title: { type: 'string' },
                  narrativeStage: {
                    type: 'string',
                    enum: ['abertura', 'desenvolvimento', 'encerramento']
                  },
                  themeSynopsis: { type: 'string' },
                  resumoConceitual: { type: 'string' },
                  atmosphereNote: { type: 'string' }
                },
                required: [
                  'sectorNumber',
                  'title',
                  'narrativeStage',
                  'themeSynopsis',
                  'resumoConceitual',
                  'atmosphereNote'
                ]
              }
            },
            comissaoDeFrente: {
              type: 'object',
              properties: {
                nomeApresentacao: { type: 'string' },
                elementoCenografico: { type: 'string' },
                sinopseAcao: { type: 'string' },
                atos: {
                  type: 'array',
                  minItems: 3,
                  maxItems: 3,
                  items: {
                    type: 'object',
                    properties: {
                      ato: { type: 'string' },
                      descricao: { type: 'string' }
                    },
                    required: ['ato', 'descricao']
                  }
                }
              },
              required: ['nomeApresentacao', 'elementoCenografico', 'sinopseAcao', 'atos']
            },
            casalMspb: {
              type: 'object',
              properties: {
                fantasiaCasal: { type: 'string' },
                fantasiaGuardioes: { type: 'string' },
                defesaDanca: { type: 'string' }
              },
              required: ['fantasiaCasal', 'fantasiaGuardioes', 'defesaDanca']
            },
            abreAlas: allegorySchema,
            alegorias: {
              type: 'array',
              minItems: 1,
              maxItems: 4,
              items: allegorySchema
            },
            alasDestaque: {
              type: 'array',
              minItems: 6,
              maxItems: 8,
              items: {
                type: 'object',
                properties: {
                  sectorNumber: { type: 'integer' },
                  name: { type: 'string' },
                  defesaEnredo: { type: 'string' },
                  estruturaFantasia: { type: 'string' },
                  aderecos: { type: 'string' },
                  significadoSimbolico: { type: 'string' }
                },
                required: [
                  'sectorNumber',
                  'name',
                  'defesaEnredo',
                  'estruturaFantasia',
                  'aderecos',
                  'significadoSimbolico'
                ]
              }
            },
            baianasConcept: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                defesaEnredo: { type: 'string' },
                estruturaFantasia: { type: 'string' },
                significadoSimbolico: { type: 'string' }
              },
              required: ['name', 'defesaEnredo', 'estruturaFantasia', 'significadoSimbolico']
            },
            bateriaConcept: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                fantasiaRitmistas: { type: 'string' },
                particularidades: { type: 'string' },
                bossas: {
                  type: 'array',
                  minItems: 2,
                  maxItems: 2,
                  items: {
                    type: 'object',
                    properties: {
                      numero: { type: 'integer' },
                      nome: { type: 'string' },
                      trechoSamba: { type: 'string' },
                      sinal: { type: 'string' },
                      defesa: { type: 'string' }
                    },
                    required: ['numero', 'nome', 'trechoSamba', 'sinal', 'defesa']
                  }
                }
              },
              required: ['name', 'fantasiaRitmistas', 'particularidades', 'bossas']
            },
            velhaGuardaConcept: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                defesaEnredo: { type: 'string' },
                estruturaFantasia: { type: 'string' }
              },
              required: ['name', 'defesaEnredo', 'estruturaFantasia']
            }
          },
          required: [
            'conceptTitle',
            'aestheticStyle',
            'editorialPitch',
            'justificativaEnredo',
            'colorPalette',
            'pesquisaBibliografica',
            'setores',
            'comissaoDeFrente',
            'casalMspb',
            'abreAlas',
            'alegorias',
            'alasDestaque',
            'baianasConcept',
            'bateriaConcept',
            'velhaGuardaConcept'
          ]
        }
      }
    },
    required: ['curationSummary', 'suggestions']
  };

  const maxAttempts = 2;
  let lastError: any = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low'
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: roteiroSuggestionsSchema
        },
        store: false
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error('A IA retornou uma resposta vazia.');
      }

      const parsed = JSON.parse(rawText);
      if (!parsed || !Array.isArray(parsed.suggestions) || parsed.suggestions.length === 0) {
        throw new Error('A IA não retornou propostas válidas de roteiro.');
      }

      res.json({
        model: 'gemini-helium',
        curationSummary: String(parsed.curationSummary || ''),
        suggestions: parsed.suggestions.slice(0, 3)
      });
      return;
    } catch (err: any) {
      lastError = err;
      const status = Number(err?.status || err?.code || 0);
      const isRetryable = status === 429 || status === 503 || status === 500 || status === 0;
      if (attempt < maxAttempts - 1 && isRetryable) {
        await new Promise((resolve) => setTimeout(resolve, 900 * Math.pow(2, attempt)));
        continue;
      }
      break;
    }
  }

  console.warn('[roteiro/sugerir-ia] Falha na chamada Gemini Interactions API:', lastError?.message || lastError);
  const status = Number(lastError?.status || 502);
  const rawMessage = String(lastError?.message || '');

  if (status === 403 || status === 400 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
    res.status(status === 403 ? 403 : 400).json({
      error:
        'A chave da API Gemini parece inválida ou sem permissão. Verifique sua chave em Settings > Secrets.'
    });
    return;
  }

  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    res.status(429).json({
      error:
        'Limite temporário de requisições da API Gemini atingido. Aguarde alguns instantes ou verifique sua cota em Settings > Secrets.'
    });
    return;
  }

  res.status(502).json({
    error: `Não foi possível gerar sugestões de roteiro com a IA no momento (${rawMessage || 'erro de conexão'}). Tente novamente.`
  });
});

// Inicialização do Vite middleware (dev) ou arquivos estáticos (prod)
async function startServer() {
  if (!isProduction) {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: !disableHmr,
        ws: disableHmr ? false : undefined,
        watch: disableHmr ? null : undefined
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 SambaFoot Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Falha fatal ao iniciar o servidor SambaFoot:', err);
  process.exit(1);
});
