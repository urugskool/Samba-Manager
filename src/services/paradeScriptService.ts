import { School, DivisionId, Enredo, EnredoThemeType } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { DIVISION_REGULATIONS, generateDefaultParadeComposition } from '../config/obrigatoriedadesConfig';
import { EnredoArtisticInterpreter, EnredoArtisticContext, SectorBlueprint } from './enredoArtisticInterpreter';
import { OriginalSambaComposer } from './originalSambaComposer';

export type ParadeElementType =
  | 'comissao_frente'
  | 'casal_mspb'
  | 'abre_alas'
  | 'ala'
  | 'tripe'
  | 'baianas'
  | 'bateria'
  | 'alegoria'
  | 'passistas'
  | 'velha_guarda'
  | 'apoteose'
  | 'musa_destaque_chao';

export type IdeaOrigin = 'pesquisa' | 'sinopse' | 'sugestao_criativa';
export type ScriptReviewStatus = 'pendente' | 'aceito' | 'rejeitado';
export type ParadeScriptLifecycleStatus = 'rascunho' | 'confirmado';
export type NarrativeStage = 'abertura' | 'desenvolvimento' | 'encerramento';
export type BarracaoProductionStatus = 'planejado' | 'em_construcao' | 'concluido';
export type BarracaoFieldSource = 'definido' | 'estimativa' | 'a_definir';

export interface BarracaoElementProduction {
  status: BarracaoProductionStatus;
  cost?: number;
  costSource: BarracaoFieldSource;
  deadline?: string;
  deadlineSource: BarracaoFieldSource;
  responsible?: string;
  notes?: string;
  updatedAt?: string;
}

export interface NarrativeInterpretation {
  centralTheme: string;
  centralMessage: string;
  openingArc: string;
  developmentArc: string;
  closingArc: string;
  researchedReferences: {
    characters: string[];
    places: string[];
    events: string[];
    symbols: string[];
    notes: string[];
  };
  hasResearchSource: boolean;
}

export interface ChecklistAlert {
  id: string;
  severity: 'info' | 'warning' | 'error';
  category: 'regulamento' | 'consistencia' | 'barracao';
  title: string;
  detail: string;
}

export interface PreParadeChecklistReport {
  scriptStatus: ParadeScriptLifecycleStatus;
  isConfirmed: boolean;
  enredoTitle: string;
  divisionLabel: string;
  sectors: {
    sector: ParadeSector;
    elements: ParadeScriptElement[];
  }[];
  orderedElements: ParadeScriptElement[];
  totalAcceptedElements: number;
  totalRejectedElements: number;
  barracaoSummary: {
    total: number;
    planejado: number;
    em_construcao: number;
    concluido: number;
    pendingElements: ParadeScriptElement[];
  };
  regulationAlerts: ChecklistAlert[];
  consistencyAlerts: ChecklistAlert[];
  noteOnSpatialLimits: string;
}

export interface ParadeScriptElement {
  id: string;
  orderNumber: number;
  type: ParadeElementType;
  name: string;
  categoryLabel: string;
  sectorNumber: number;
  sectorTitle: string;
  description?: string;
  costumeDetails?: string;
  highlightPeople?: string;
  componentsCount: number;
  isAllegoryOrTripod?: boolean;

  // Detalhes plásticos e de defesa canônica da LIESA
  personagemOuConceito?: string;
  defesaEnredo?: string;
  responsavelAla?: string;
  detalhesPlasticos?: {
    paletaCores?: string[];
    elementosVisuais?: string;
    destaquesComposicoes?: string;
    chassiOuModulos?: string;
    aderecos?: string;
    esculturas?: string;
    estruturaFantasia?: string;
    iluminacaoEEfeitos?: string;
    significadoSimbolico?: string;
  };

  // Campos opcionais do novo fluxo de criação, revisão e barracão (compatíveis com saves antigos)
  sourceOrigin?: IdeaOrigin;
  sourceReference?: string;
  reviewStatus?: ScriptReviewStatus;
  isManual?: boolean;
  dimensions?: string;
  visualConcept?: string;
  colorPalette?: string[];
  suggestedMaterials?: string[];
  symbols?: string[];
  characters?: string[];
  choreographyIdea?: string;
  barracaoProduction?: BarracaoElementProduction;
}

export interface ParadeSector {
  sectorNumber: number;
  title: string;
  themeSynopsis: string;
  resumoConceitual?: string;
  narrativeStage?: NarrativeStage;
  sourceOrigin?: IdeaOrigin;
  sourceExcerpt?: string;
}

export interface FichaBateriaBossa {
  numero: number;
  nome: string;
  trechoSamba: string;
  sinal: string;
  defesa: string;
}

export interface FichaBateria {
  mestreGeral: string;
  diretores: string;
  totalRitmistas: number;
  instrumentos: { [instrumento: string]: number };
  particularidades: string;
  bossas: FichaBateriaBossa[];
}

export interface FichaSambaEnredo {
  compositores: string[];
  interprete: string;
  letra: string;
  defesaLetra: { versoOuEstrofe: string; explicacao: string }[];
  defesaMelodia: string;
}

export interface FichaComissaoFrente {
  coreografo: string;
  nomeApresentacao: string;
  elementoCenografico?: string;
  totalComponentes: number;
  sinopseAcao: string;
  atos: { ato: string; descricao: string }[];
}

export interface FichaCasalMSPB {
  numeroCasal: 1 | 2 | 3;
  portaBandeira: string;
  mestreSala: string;
  fantasiaCasal: string;
  fantasiaGuardioes?: string;
  defesaDança: string;
}

export interface ParadeScript {
  schoolId: string;
  schoolName: string;
  shortName: string;
  division: DivisionId;
  divisionLabel: string;
  enredoTitle: string;
  enredoTheme: EnredoThemeType;
  synopsis: string;
  carnavalesco: string;
  presidente?: string;
  enredistas?: string[];
  justificativaEnredo?: string;
  pesquisaBibliografica?: string[];

  // Obrigatoriedades Homologadas
  obrigatoriedades: {
    totalComponentes: number;
    totalAlas: number;
    totalAlegorias: number;
    totalTripes: number;
    ritmistasCount: number;
    baianasCount: number;
    comissaoDeFrenteCount: number;
    componentesPorAla: number;
    casaisCount: number;
  };

  setores: ParadeSector[];
  elements: ParadeScriptElement[];

  fichaBateria?: FichaBateria;
  fichaSambaEnredo?: FichaSambaEnredo;
  fichaComissaoFrente?: FichaComissaoFrente;
  casaisMSPB?: FichaCasalMSPB[];
  profissionaisEscola?: {
    diretorCarnaval?: string;
    diretorBarracao?: string;
    diretorHarmonia?: string;
    diretorEvolucao?: string;
    chefeCostura?: string;
    chefeEscultura?: string;
    chefeIluminacao?: string;
  };

  // Metadados opcionais do novo ciclo de criação, revisão e barracão (compatíveis com saves antigos)
  status?: ParadeScriptLifecycleStatus;
  generationMode?: 'ia' | 'local_estruturado' | 'manual';
  aiAvailable?: boolean;
  aiNotice?: string;
  narrativeInterpretation?: NarrativeInterpretation;
  updatedAt?: string;
  confirmedAt?: string;
}

export class ParadeScriptService {
  private static scriptCache: Map<string, ParadeScript> = new Map();

  /**
   * Limpa o cache para forçar regeração caso enredo ou agremiação seja atualizada
   */
  public static clearCache(schoolId?: string): void {
    if (schoolId) {
      for (const key of this.scriptCache.keys()) {
        if (key.startsWith(`${schoolId}_`)) {
          this.scriptCache.delete(key);
        }
      }
    } else {
      this.scriptCache.clear();
    }
  }

  /**
   * Obtém ou gera o Roteiro Oficial do Desfile (Livro Abre-Alas) para uma escola.
   * O roteiro é 100% derivado e construído a partir do enredo e sinopse da escola.
   */
  public static getOrGenerateParadeScript(school: School, division?: DivisionId): ParadeScript {
    const div = division || school.division;

    // Se a agremiação possui um roteiro personalizado salvo (rascunho ou confirmado)
    if (school.customParadeScript) {
      const custom = school.customParadeScript as ParadeScript;
      if (custom.schoolId === school.id && (!division || custom.division === div)) {
        const normalized = this.normalizeParadeScript(custom, school);
        // Sincroniza o samba-enredo oficial caso a escola já tenha consagrado seu hino na disputa
        if (
          school.sambaDispute?.stage === 'consagrado' &&
          school.sambaDispute.championFullLyrics &&
          normalized.fichaSambaEnredo?.letra !== school.sambaDispute.championFullLyrics &&
          school.currentEnredo
        ) {
          return {
            ...normalized,
            fichaSambaEnredo: this.generateFichaSambaEnredo(school, school.currentEnredo, normalized.setores)
          };
        }
        return normalized;
      }
    }

    const enredoTitle = school.currentEnredo?.title || 'O Canto Sagrado da Passarela';
    const enredoId = school.currentEnredo?.id || 'default_enr';
    const championKey = school.sambaDispute?.stage === 'consagrado'
      ? `${school.sambaDispute.championId || 'champ'}_${school.sambaDispute.isJunctionChampion ? 'j' : 'p'}_rev${school.sambaDispute.postSelectionRevisions?.length || 0}_len${school.sambaDispute.championFullLyrics?.length || 0}`
      : 'no_champ';
    const cacheKey = `${school.id}_${div}_${enredoId}_${enredoTitle}_${championKey}`;

    if (this.scriptCache.has(cacheKey)) {
      return this.scriptCache.get(cacheKey)!;
    }

    const script = this.normalizeParadeScript(this.generateScriptFromSynopsis(school, div), school);
    this.scriptCache.set(cacheKey, script);
    return script;
  }

  /**
   * Armazena um roteiro personalizado no cache do serviço
   */
  public static registerCustomScript(schoolId: string, script: ParadeScript): void {
    const enredoTitle = script.enredoTitle || 'Custom';
    const cacheKey = `${schoolId}_${script.division}_custom_${enredoTitle}`;
    this.scriptCache.set(cacheKey, script);
  }

  /**
   * Consulta no servidor se a IA está disponível (sem expor chaves).
   */
  public static async checkAiStatus(): Promise<{ aiAvailable: boolean; reason: string }> {
    try {
      const response = await fetch('/api/enredo/ai-status');
      if (response.ok) {
        const data = await response.json();
        return {
          aiAvailable: Boolean(data?.aiAvailable),
          reason:
            data?.reason ||
            (data?.aiAvailable
              ? 'Serviço de IA disponível.'
              : 'Serviço de IA indisponível. O modo manual continua totalmente funcional.')
        };
      }
    } catch {
      // Sem servidor ou offline
    }
    return {
      aiAvailable: false,
      reason: 'Serviço de IA indisponível. Você pode criar e editar todo o roteiro manualmente.'
    };
  }

  /**
   * Normaliza com segurança roteiros de saves antigos ou parciais sem perder edições do jogador
   * e sem marcar nenhum item do barracão como concluído automaticamente.
   */
  public static normalizeParadeScript(rawScript: ParadeScript, school?: School): ParadeScript {
    const division = rawScript.division || school?.division || 'especial';
    const reg = DIVISION_REGULATIONS[division];
    const safeSectors: ParadeSector[] = Array.isArray(rawScript.setores)
      ? rawScript.setores.map((sec, idx, arr) => {
          const fallbackStage: NarrativeStage =
            idx === 0 ? 'abertura' : idx === arr.length - 1 ? 'encerramento' : 'desenvolvimento';
          return {
            ...sec,
            sectorNumber: sec.sectorNumber || idx + 1,
            title: sec.title || `Setor ${idx + 1}`,
            themeSynopsis: sec.themeSynopsis || sec.resumoConceitual || '',
            narrativeStage: sec.narrativeStage || fallbackStage,
            sourceOrigin: sec.sourceOrigin || 'sinopse',
            sourceExcerpt: sec.sourceExcerpt || (sec.themeSynopsis ? sec.themeSynopsis.slice(0, 140) : '')
          };
        })
      : [];

    const sectorTitleByNum = new Map<number, string>();
    safeSectors.forEach((s) => sectorTitleByNum.set(s.sectorNumber, s.title));

    const safeElements: ParadeScriptElement[] = Array.isArray(rawScript.elements)
      ? rawScript.elements
          .slice()
          .sort((a, b) => (a.orderNumber ?? 0) - (b.orderNumber ?? 0))
          .map((el, idx) => {
            const isFloat =
              el.isAllegoryOrTripod ??
              (el.type === 'abre_alas' || el.type === 'alegoria' || el.type === 'tripe' || el.type === 'apoteose');
            const sectorNum = el.sectorNumber || 1;
            return {
              ...el,
              id: el.id || `el_${rawScript.schoolId || school?.id || 'sch'}_${idx + 1}`,
              orderNumber: idx + 1,
              sectorNumber: sectorNum,
              sectorTitle: el.sectorTitle || sectorTitleByNum.get(sectorNum) || `Setor ${sectorNum}`,
              isAllegoryOrTripod: isFloat,
              dimensions: isFloat ? el.dimensions || 'A definir' : el.dimensions,
              reviewStatus: el.reviewStatus || 'aceito',
              sourceOrigin: el.sourceOrigin || 'sinopse',
              description: el.description ?? el.defesaEnredo ?? el.personagemOuConceito ?? '',
              colorPalette: el.colorPalette || el.detalhesPlasticos?.paletaCores
            };
          })
      : [];

    const normalized: ParadeScript = {
      ...rawScript,
      division,
      divisionLabel: rawScript.divisionLabel || reg.divisionLabel,
      status: rawScript.status || 'confirmado',
      setores: safeSectors,
      elements: safeElements,
      narrativeInterpretation:
        rawScript.narrativeInterpretation ||
        this.interpretResearchAndSynopsis(
          {
            title: rawScript.enredoTitle || school?.currentEnredo?.title || 'Enredo Oficial',
            synopsis: rawScript.synopsis || school?.currentEnredo?.synopsis || '',
            themeType: rawScript.enredoTheme || school?.currentEnredo?.themeType || 'Cultural'
          },
          school?.currentEnredo?.researchDossier
        )
    };

    return this.recalculateObrigatoriedades(normalized);
  }

  /**
   * Recalcula os totais do roteiro com base apenas nos elementos aceitos/pendentes (exclui rejeitados).
   */
  public static recalculateObrigatoriedades(script: ParadeScript): ParadeScript {
    const active = (script.elements || []).filter((e) => e.reviewStatus !== 'rejeitado');
    const totalAlegorias = active.filter(
      (e) => e.type === 'abre_alas' || e.type === 'alegoria' || e.type === 'apoteose'
    ).length;
    const totalTripes = active.filter((e) => e.type === 'tripe').length;
    const comissaoDeFrenteCount = active
      .filter((e) => e.type === 'comissao_frente')
      .reduce((sum, e) => sum + (Number(e.componentsCount) || 0), 0);
    const baianasCount = active
      .filter((e) => e.type === 'baianas')
      .reduce((sum, e) => sum + (Number(e.componentsCount) || 0), 0);
    const ritmistasCount = active
      .filter((e) => e.type === 'bateria')
      .reduce((sum, e) => sum + (Number(e.componentsCount) || 0), 0);
    const alaItems = active.filter(
      (e) => e.type === 'ala' || e.type === 'baianas' || e.type === 'passistas' || e.type === 'velha_guarda'
    );
    const totalAlas = alaItems.length;
    const casaisCount = active.filter((e) => e.type === 'casal_mspb').length;
    const totalComponentes = active.reduce((sum, e) => sum + (Number(e.componentsCount) || 0), 0);
    const componentesPorAla =
      totalAlas > 0
        ? Math.round(alaItems.reduce((sum, e) => sum + (Number(e.componentsCount) || 0), 0) / totalAlas)
        : script.obrigatoriedades?.componentesPorAla || 35;

    return {
      ...script,
      obrigatoriedades: {
        totalComponentes,
        totalAlas,
        totalAlegorias,
        totalTripes,
        ritmistasCount,
        baianasCount,
        comissaoDeFrenteCount,
        componentesPorAla,
        casaisCount
      }
    };
  }

  /**
   * Etapa 1: Interpreta a pesquisa aprovada (quando existente) e a sinopse oficial.
   * Separa explicitamente o que vem da pesquisa/sinopse sem inventar fatos pesquisados.
   */
  public static interpretResearchAndSynopsis(
    enredo: Pick<Enredo, 'title' | 'synopsis' | 'themeType'>,
    researchDossier?: any
  ): NarrativeInterpretation {
    const cleanSynopsis = (enredo.synopsis || '').trim();
    const sentences = cleanSynopsis
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 15);

    const hasRealResearch = Boolean(
      researchDossier &&
        (researchDossier.historicalContext ||
          (Array.isArray(researchDossier.centralFigures) && researchDossier.centralFigures.length > 0) ||
          (Array.isArray(researchDossier.iconography) && researchDossier.iconography.length > 0) ||
          (Array.isArray(researchDossier.researchHighlights) && researchDossier.researchHighlights.length > 0))
    );

    const characters: string[] = Array.isArray(researchDossier?.centralFigures)
      ? researchDossier.centralFigures.filter(Boolean)
      : [];
    const symbols: string[] = Array.isArray(researchDossier?.iconography)
      ? researchDossier.iconography.filter(Boolean)
      : [];
    const notes: string[] = Array.isArray(researchDossier?.researchHighlights)
      ? researchDossier.researchHighlights.filter(Boolean)
      : [];

    // Extrai lugares/acontecimentos apenas se mencionados no texto da pesquisa ou sinopse
    const places: string[] = [];
    const events: string[] = [];
    const combinedText = `${researchDossier?.historicalContext || ''}\n${cleanSynopsis}`;
    const placeMatches = combinedText.match(
      /\b(?:Rio de Janeiro|Bahia|Salvador|Pernambuco|Recife|Minas Gerais|Amazônia|Sertão|Marquês de Sapucaí|Sapucaí|Intendente Magalhães|África|Brasil|Guanabara|Lapa|Madureira|Mangueira|Oswaldo Cruz|Pequena África|Cais do Valongo|Maranhão|Ceará|Pará|Belém|Pantanal|Nordeste|Subúrbio|Baixada)\b/gi
    );
    if (placeMatches) {
      Array.from(new Set(placeMatches.map((p) => p.trim()))).forEach((p) => places.push(p));
    }

    const eventMatches = combinedText.match(/\b(?:século\s+[IVX\d]+|\d{4}|abolição|independência|fundação|procissão|festa|ritual|romaria|resistência|revolução|cortejo)\b/gi);
    if (eventMatches) {
      Array.from(new Set(eventMatches.map((e) => e.trim())))
        .slice(0, 6)
        .forEach((e) => events.push(e));
    }

    const openingArc =
      sentences[0] ||
      `Abertura centrada na apresentação do tema "${enredo.title}" a partir da sinopse aprovada.`;
    const midIndex = Math.max(1, Math.floor(sentences.length / 2));
    const developmentArc =
      sentences.length >= 3
        ? sentences.slice(1, Math.max(2, sentences.length - 1)).join(' ')
        : sentences[midIndex] ||
          `Desenvolvimento das camadas históricas, simbólicas e humanas anunciadas na sinopse de "${enredo.title}".`;
    const closingArc =
      sentences.length >= 2
        ? sentences[sentences.length - 1]
        : `Encerramento celebrando o legado e a mensagem central de "${enredo.title}".`;

    const centralMessage =
      researchDossier?.dramaticTension ||
      (sentences.length > 0 ? sentences[sentences.length - 1] : `Celebrar e narrar "${enredo.title}" na Avenida.`);

    return {
      centralTheme: researchDossier?.theme || enredo.title,
      centralMessage,
      openingArc,
      developmentArc,
      closingArc,
      researchedReferences: {
        characters,
        places,
        events,
        symbols,
        notes
      },
      hasResearchSource: hasRealResearch
    };
  }

  /**
   * Etapa 2: Gera a proposta completa de roteiro (rascunho revisável) a partir da pesquisa e sinopse aprovadas.
   * Tenta usar a IA do servidor; se a IA não estiver disponível, informa claramente e monta uma proposta
   * estruturada local baseada estritamente na sinopse/pesquisa (marcando ideias novas como sugestao_criativa).
   */
  public static async generateScriptProposal(
    school: School,
    enredo: Enredo,
    researchDossier?: any,
    division?: DivisionId,
    options?: { forceOffline?: boolean }
  ): Promise<{ script: ParadeScript; aiAvailable: boolean; aiNotice?: string }> {
    const div = division || school.division;
    const reg = DIVISION_REGULATIONS[div];
    const dossier = researchDossier || enredo.researchDossier;
    const interpretation = this.interpretResearchAndSynopsis(enredo, dossier);

    let aiNotice: string | undefined;

    if (!options?.forceOffline) {
      try {
        const response = await fetch('/api/enredo/gerar-roteiro', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            schoolName: school.name,
            shortName: school.shortName,
            enredoTitle: enredo.title,
            synopsis: enredo.synopsis,
            themeType: enredo.themeType,
            division: div,
            divisionLabel: reg.divisionLabel,
            colors: [school.colors.primary, school.colors.secondary, school.colors.accent || '#eab308'],
            staff: school.staff,
            researchDossier: dossier || null,
            regulationLimits: {
              alegorias: reg.rules.alegorias,
              tripes: reg.rules.tripes,
              comissaoDeFrente: reg.rules.comissaoDeFrente,
              baianas: reg.rules.baianas,
              ritmistas: reg.rules.ritmistas,
              componentes: reg.rules.componentes
            }
          })
        });

        if (response.ok && response.status === 200) {
          const rawJson = await response.json();
          if (rawJson && rawJson.aiAvailable === true && Array.isArray(rawJson.setores) && Array.isArray(rawJson.elementos)) {
            const formatted = this.formatRawAiScriptToParadeScript(
              school,
              div,
              enredo.title,
              enredo.synopsis,
              enredo.themeType,
              rawJson,
              interpretation
            );
            formatted.status = 'rascunho';
            formatted.generationMode = 'ia';
            formatted.aiAvailable = true;
            formatted.aiNotice = undefined;
            formatted.updatedAt = new Date().toISOString();
            return { script: this.normalizeParadeScript(formatted, school), aiAvailable: true };
          }

          if (rawJson && rawJson.aiAvailable === false) {
            aiNotice =
              rawJson.error ||
              'IA indisponível no momento. A proposta inicial foi montada localmente a partir da sua sinopse/pesquisa (sem chamada de IA ou pesquisa externa). Você pode editar tudo manualmente.';
          }
        }
      } catch {
        aiNotice =
          'Não foi possível contatar o serviço de IA. A proposta inicial foi montada localmente a partir da sua sinopse/pesquisa (sem IA nem pesquisa externa). Você pode editar, adicionar ou remover elementos manualmente.';
      }
    } else {
      aiNotice =
        'Modo sem IA ativo: a estrutura inicial foi organizada localmente a partir da sinopse e pesquisa informadas, sem geração por IA nem pesquisa externa. Edite livremente cada setor e elemento.';
    }

    // Motor estruturado local (transparente, sem fingir IA nem pesquisa externa)
    const schoolWithEnredo: School = {
      ...school,
      currentEnredo: { ...enredo, researchDossier: dossier }
    };
    const baseScript = this.generateScriptFromSynopsis(schoolWithEnredo, div);
    const enriched = this.enrichLocalScriptWithProvenance(baseScript, school, enredo, dossier, interpretation);
    enriched.status = 'rascunho';
    enriched.generationMode = 'local_estruturado';
    enriched.aiAvailable = false;
    enriched.aiNotice =
      aiNotice ||
      'IA indisponível neste ambiente. Esta proposta foi estruturada localmente a partir da sinopse/pesquisa salva — não houve geração por IA nem pesquisa externa. Todas as elaborações novas estão marcadas como "Sugestão criativa".';
    enriched.updatedAt = new Date().toISOString();

    return {
      script: this.normalizeParadeScript(enriched, school),
      aiAvailable: false,
      aiNotice: enriched.aiNotice
    };
  }

  /**
   * Cria um roteiro manual mínimo (rascunho) para edição 100% autoral pelo jogador,
   * garantindo fluxo completo mesmo sem IA disponível.
   */
  public static createManualScriptTemplate(
    school: School,
    enredo: Enredo,
    researchDossier?: any,
    division?: DivisionId
  ): ParadeScript {
    const div = division || school.division;
    const reg = DIVISION_REGULATIONS[div];
    const dossier = researchDossier || enredo.researchDossier;
    const interpretation = this.interpretResearchAndSynopsis(enredo, dossier);

    const setores: ParadeSector[] = [
      {
        sectorNumber: 1,
        title: 'Setor 1 — Abertura do Enredo',
        themeSynopsis: interpretation.openingArc,
        narrativeStage: 'abertura',
        sourceOrigin: 'sinopse',
        sourceExcerpt: interpretation.openingArc.slice(0, 160)
      },
      {
        sectorNumber: 2,
        title: 'Setor 2 — Desenvolvimento da Narrativa',
        themeSynopsis: interpretation.developmentArc,
        narrativeStage: 'desenvolvimento',
        sourceOrigin: 'sinopse',
        sourceExcerpt: interpretation.developmentArc.slice(0, 160)
      },
      {
        sectorNumber: 3,
        title: 'Setor 3 — Encerramento e Legado',
        themeSynopsis: interpretation.closingArc,
        narrativeStage: 'encerramento',
        sourceOrigin: 'sinopse',
        sourceExcerpt: interpretation.closingArc.slice(0, 160)
      }
    ];

    const comissaoMin = reg.rules.comissaoDeFrente?.min || 10;
    const baianasMin = reg.rules.baianas?.min || 15;
    const bateriaMin = reg.rules.ritmistas?.min || 80;

    const elements: ParadeScriptElement[] = [
      {
        id: `manual_cdf_${Date.now()}`,
        orderNumber: 1,
        type: 'comissao_frente',
        categoryLabel: 'Comissão de Frente',
        name: `Comissão de Frente — Abertura de "${enredo.title}"`,
        sectorNumber: 1,
        sectorTitle: setores[0].title,
        description: `Apresentação inaugural conectada à abertura da sinopse: ${interpretation.openingArc}`,
        costumeDetails: 'Figurino e caracterização a definir pelo jogador.',
        choreographyIdea: 'Movimentação cênica de abertura introduzindo o tema às cabines.',
        characters: interpretation.researchedReferences.characters.slice(0, 2),
        componentsCount: comissaoMin,
        isAllegoryOrTripod: false,
        sourceOrigin: 'sinopse',
        sourceReference: 'Abertura da sinopse aprovada (estrutura manual).',
        reviewStatus: 'aceito',
        isManual: true
      },
      {
        id: `manual_casal1_${Date.now() + 1}`,
        orderNumber: 2,
        type: 'casal_mspb',
        categoryLabel: '1º Casal de MS & PB',
        name: '1º Casal de Mestre-Sala e Porta-Bandeira',
        sectorNumber: 1,
        sectorTitle: setores[0].title,
        description: `Condução do pavilhão oficial de ${cleanSchoolName(school)} integrando a abertura da narrativa.`,
        costumeDetails: 'Indumentária de gala vinculada à abertura do enredo.',
        componentsCount: 2,
        isAllegoryOrTripod: false,
        sourceOrigin: 'sugestao_criativa',
        sourceReference: 'Elemento obrigatório inserido no modelo manual.',
        reviewStatus: 'aceito',
        isManual: true
      },
      {
        id: `manual_abrealas_${Date.now() + 2}`,
        orderNumber: 3,
        type: 'abre_alas',
        categoryLabel: 'Carro Abre-Alas',
        name: `Abre-Alas — ${enredo.title}`,
        sectorNumber: 1,
        sectorTitle: setores[0].title,
        description: `Alegoria inaugural que materializa o universo da abertura do enredo.`,
        visualConcept: 'Conceito cenográfico inicial editável pelo jogador.',
        costumeDetails: 'Acabamentos e composições editáveis no roteiro.',
        symbols: interpretation.researchedReferences.symbols.slice(0, 3),
        dimensions: 'A definir',
        componentsCount: 25,
        isAllegoryOrTripod: true,
        sourceOrigin: 'sinopse',
        sourceReference: 'Abertura da sinopse aprovada.',
        reviewStatus: 'aceito',
        isManual: true
      },
      {
        id: `manual_baianas_${Date.now() + 3}`,
        orderNumber: 4,
        type: 'baianas',
        categoryLabel: 'Ala das Baianas',
        name: 'Ala das Baianas',
        sectorNumber: 2,
        sectorTitle: setores[1].title,
        description: `Ala tradicional das baianas representando a força simbólica do desenvolvimento do enredo.`,
        costumeDetails: 'Saia rodada e indumentária tradicional com cores da escola.',
        componentsCount: baianasMin,
        isAllegoryOrTripod: false,
        sourceOrigin: 'sugestao_criativa',
        sourceReference: 'Elemento obrigatório da divisão inserido no modelo manual.',
        reviewStatus: 'aceito',
        isManual: true
      },
      {
        id: `manual_bateria_${Date.now() + 4}`,
        orderNumber: 5,
        type: 'bateria',
        categoryLabel: 'Bateria',
        name: 'Bateria Oficial',
        sectorNumber: 2,
        sectorTitle: setores[1].title,
        description: `Ritmistas sustentando o canto e o pulso narrativo do desenvolvimento do desfile.`,
        costumeDetails: 'Fantasia ergonômica para os ritmistas em diálogo com o setor.',
        componentsCount: bateriaMin,
        isAllegoryOrTripod: false,
        sourceOrigin: 'sugestao_criativa',
        sourceReference: 'Elemento obrigatório da divisão inserido no modelo manual.',
        reviewStatus: 'aceito',
        isManual: true
      },
      {
        id: `manual_encerramento_${Date.now() + 5}`,
        orderNumber: 6,
        type: 'apoteose',
        categoryLabel: 'Encerramento / Apoteose',
        name: `Encerramento — Consagração de "${enredo.title}"`,
        sectorNumber: 3,
        sectorTitle: setores[2].title,
        description: `Conclusão do cortejo retomando a mensagem final: ${interpretation.closingArc}`,
        visualConcept: 'Conjunto alegórico de encerramento editável pelo jogador.',
        costumeDetails: 'Acabamentos e composições de encerramento a definir.',
        dimensions: 'A definir',
        componentsCount: 30,
        isAllegoryOrTripod: true,
        sourceOrigin: 'sinopse',
        sourceReference: 'Encerramento da sinopse aprovada.',
        reviewStatus: 'aceito',
        isManual: true
      }
    ];

    const manualScript: ParadeScript = {
      schoolId: school.id,
      schoolName: school.name,
      shortName: school.shortName,
      division: div,
      divisionLabel: reg.divisionLabel,
      enredoTitle: enredo.title,
      enredoTheme: enredo.themeType,
      synopsis: enredo.synopsis,
      carnavalesco: school.staff?.carnavalesco?.name || 'Comissão de Carnaval',
      obrigatoriedades: {
        totalComponentes: 0,
        totalAlas: 0,
        totalAlegorias: 0,
        totalTripes: 0,
        ritmistasCount: 0,
        baianasCount: 0,
        comissaoDeFrenteCount: 0,
        componentesPorAla: 35,
        casaisCount: 1
      },
      setores,
      elements,
      status: 'rascunho',
      generationMode: 'manual',
      aiAvailable: false,
      aiNotice:
        'Modo manual ativo: este roteiro foi criado como base editável pelo jogador, sem geração por IA nem pesquisa externa.',
      narrativeInterpretation: interpretation,
      updatedAt: new Date().toISOString()
    };

    return this.normalizeParadeScript(manualScript, school);
  }

  /**
   * Enriquece um roteiro estruturado localmente com proveniência explícita (pesquisa vs sinopse vs sugestao_criativa),
   * dimensões "A definir" em alegorias/tripés e detalhes visuais complementares sem repetir conceitos.
   */
  private static enrichLocalScriptWithProvenance(
    baseScript: ParadeScript,
    school: School,
    enredo: Enredo,
    researchDossier: any,
    interpretation: NarrativeInterpretation
  ): ParadeScript {
    const hasRealResearch = Boolean(
      researchDossier &&
        researchDossier.sourceType !== 'acervo_local' &&
        interpretation.hasResearchSource
    );
    const researchedFigures = interpretation.researchedReferences.characters;
    const researchedSymbols = interpretation.researchedReferences.symbols;
    const researchedNotes = interpretation.researchedReferences.notes;
    const paletteBase = [
      school.colors.primary,
      school.colors.secondary,
      school.colors.accent || '#eab308'
    ];
    const materialSets = [
      ['acetato leve', 'paetê fosco', 'organza estruturada', 'palha tratada'],
      ['veludo molhado', 'lamê metálico', 'espuma esculpida', 'pedraria acrílica'],
      ['linho rústico', 'rendas bordadas', 'fibra de vidro leve', 'fita de cetim'],
      ['tule ilusion', 'tecido metalizado', 'EVA modelado', 'plumas sintéticas'],
      ['algodão estampado', 'voil translúcido', 'vime trançado', 'espelho acrílico']
    ];

    const setores: ParadeSector[] = baseScript.setores.map((sec, idx, arr) => {
      const stage: NarrativeStage =
        idx === 0 ? 'abertura' : idx === arr.length - 1 ? 'encerramento' : 'desenvolvimento';
      const usedResearch = hasRealResearch && researchedNotes[idx];
      return {
        ...sec,
        narrativeStage: stage,
        sourceOrigin: usedResearch ? 'pesquisa' : 'sinopse',
        sourceExcerpt: usedResearch
          ? `Referência da pesquisa: ${researchedNotes[idx]}`
          : `Leitura artística do ${idx + 1}º arco narrativo da sinopse oficial.`
      };
    });

    const elements: ParadeScriptElement[] = baseScript.elements.map((el, idx) => {
      const isFloat =
        el.isAllegoryOrTripod ||
        el.type === 'abre_alas' ||
        el.type === 'alegoria' ||
        el.type === 'tripe' ||
        el.type === 'apoteose';
      const mats = el.suggestedMaterials && el.suggestedMaterials.length > 0
        ? el.suggestedMaterials
        : materialSets[idx % materialSets.length];
      const figureRef = researchedFigures[idx % Math.max(1, researchedFigures.length)];
      const symbolRef = researchedSymbols[idx % Math.max(1, researchedSymbols.length)];

      // Determina origem honesta: nunca marca sugestão nova como pesquisa nem cola texto cru
      let sourceOrigin: IdeaOrigin = 'sugestao_criativa';
      let sourceReference =
        'Elaboração artística local inspirada no arco narrativo e nos símbolos do setor.';

      if (hasRealResearch && (figureRef || symbolRef) && (el.type === 'comissao_frente' || el.type === 'abre_alas' || el.type === 'alegoria' || idx % 3 === 0)) {
        sourceOrigin = 'pesquisa';
        sourceReference = figureRef
          ? `Releitura artística da pesquisa aprovada: ${figureRef}${symbolRef ? ` e ${symbolRef}` : ''}.`
          : `Releitura simbólica da pesquisa aprovada: ${symbolRef}.`;
      } else if (el.type === 'comissao_frente' || el.type === 'abre_alas' || el.type === 'baianas' || el.type === 'bateria' || el.type === 'apoteose' || idx % 2 === 0) {
        sourceOrigin = 'sinopse';
        sourceReference = `Transposição estética do ${el.sectorNumber}º setor da sinopse oficial (“${el.sectorTitle.replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '')}”).`;
      }

      return {
        ...el,
        description: el.description || el.defesaEnredo || el.personagemOuConceito || '',
        isAllegoryOrTripod: isFloat,
        dimensions: isFloat ? 'A definir' : undefined,
        visualConcept: isFloat
          ? el.visualConcept || el.detalhesPlasticos?.esculturas || el.detalhesPlasticos?.elementosVisuais || el.costumeDetails
          : el.visualConcept,
        colorPalette: el.detalhesPlasticos?.paletaCores || paletteBase,
        suggestedMaterials: mats,
        symbols: el.symbols && el.symbols.length > 0
          ? el.symbols
          : isFloat
          ? symbolRef
            ? [symbolRef, `Emblema de ${el.sectorTitle}`]
            : [`Símbolo central de ${el.name}`]
          : undefined,
        characters:
          el.characters && el.characters.length > 0
            ? el.characters
            : el.type === 'comissao_frente'
            ? figureRef
              ? [figureRef, 'Guardiões da Abertura']
              : ['Narradores da Abertura', 'Figuras do Enredo']
            : undefined,
        choreographyIdea:
          el.choreographyIdea ||
          (el.type === 'comissao_frente'
            ? 'Coreografia de abertura em 4 movimentos cênicos diante das cabines, conectando os personagens inaugurais ao Carro Abre-Alas.'
            : undefined),
        sourceOrigin,
        sourceReference,
        reviewStatus: 'pendente',
        isManual: false
      };
    });

    return {
      ...baseScript,
      setores,
      elements,
      narrativeInterpretation: interpretation
    };
  }

  /**
   * Etapa 3: Regenera SOMENTE um elemento do roteiro, preservando integralmente todos os demais elementos e setores.
   * Nunca sobrescreve um elemento marcado como manual sem confirmação explícita (`allowOverwriteManual: true`).
   */
  public static async regenerateSingleElement(
    script: ParadeScript,
    elementId: string,
    school: School,
    researchDossier?: any,
    options?: { forceOffline?: boolean; allowOverwriteManual?: boolean }
  ): Promise<{
    script: ParadeScript;
    updatedElement: ParadeScriptElement;
    aiAvailable: boolean;
    notice: string;
  }> {
    const idx = script.elements.findIndex((e) => e.id === elementId);
    if (idx === -1) {
      throw new Error('Elemento não encontrado no roteiro.');
    }

    const target = script.elements[idx];
    if (target.isManual && !options?.allowOverwriteManual) {
      throw new Error(
        'Este elemento foi criado ou editado manualmente. Confirme explicitamente antes de regenerá-lo.'
      );
    }

    const sector = script.setores.find((s) => s.sectorNumber === target.sectorNumber);
    const otherElementsSummary = script.elements
      .filter((e) => e.id !== elementId)
      .map((e) => ({
        order: e.orderNumber,
        type: e.type,
        name: e.name,
        sectorNumber: e.sectorNumber
      }));
    const dossier = researchDossier || school.currentEnredo?.researchDossier;
    const isFloat =
      target.isAllegoryOrTripod ||
      target.type === 'abre_alas' ||
      target.type === 'alegoria' ||
      target.type === 'tripe' ||
      target.type === 'apoteose';

    if (!options?.forceOffline) {
      try {
        const response = await fetch('/api/enredo/regenerar-elemento', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            schoolName: school.name,
            enredoTitle: script.enredoTitle,
            synopsis: script.synopsis,
            researchDossier: dossier || null,
            sector,
            targetElement: target,
            otherElementsSummary
          })
        });

        if (response.ok && response.status === 200) {
          const data = await response.json();
          if (data && data.aiAvailable === true && data.element) {
            const aiEl = data.element;
            const updatedElement: ParadeScriptElement = {
              ...target,
              name: aiEl.name || target.name,
              description: aiEl.description || target.description,
              defesaEnredo: aiEl.description || target.defesaEnredo,
              visualConcept: aiEl.visualConcept || target.visualConcept,
              costumeDetails: aiEl.costumeDescription || target.costumeDetails,
              colorPalette: Array.isArray(aiEl.colorPalette) && aiEl.colorPalette.length > 0 ? aiEl.colorPalette : target.colorPalette,
              suggestedMaterials:
                Array.isArray(aiEl.suggestedMaterials) && aiEl.suggestedMaterials.length > 0
                  ? aiEl.suggestedMaterials
                  : target.suggestedMaterials,
              symbols: Array.isArray(aiEl.symbols) && aiEl.symbols.length > 0 ? aiEl.symbols : target.symbols,
              characters: Array.isArray(aiEl.characters) && aiEl.characters.length > 0 ? aiEl.characters : target.characters,
              choreographyIdea: aiEl.choreographyIdea || target.choreographyIdea,
              dimensions: isFloat ? 'A definir' : target.dimensions,
              sourceOrigin: aiEl.sourceOrigin || 'sugestao_criativa',
              sourceReference: aiEl.sourceReference || 'Nova proposta gerada pela IA para este elemento.',
              reviewStatus: 'pendente',
              isManual: false
            };

            const nextElements = script.elements.map((el, i) => (i === idx ? updatedElement : el));
            const nextScript = this.recalculateObrigatoriedades({
              ...script,
              elements: nextElements,
              updatedAt: new Date().toISOString()
            });

            return {
              script: nextScript,
              updatedElement,
              aiAvailable: true,
              notice: 'Elemento regenerado pela IA sem alterar os demais itens do roteiro.'
            };
          }
        }
      } catch {
        // Segue para variação local honesta
      }
    }

    // Variação local transparente quando IA está indisponível
    const existingNames = new Set(script.elements.map((e) => e.name.toLowerCase()));
    const sectorShort = (sector?.title || `Setor ${target.sectorNumber}`)
      .replace(/^Setor\s*\d+\s*[:\-–—]\s*/i, '')
      .replace(/["“”]/g, '')
      .trim();

    const anglePool = [
      {
        prefix: 'Vozes e Ofícios',
        angle: `destaca os saberes cotidianos e a expressão popular dentro de "${sectorShort}"`,
        materials: ['algodão cru tingido', 'palha trançada', 'bordado em cordão', 'acetato leve'],
        colors: [school.colors.primary, '#f59e0b', school.colors.secondary]
      },
      {
        prefix: 'Ritos e Símbolos',
        angle: `traduz em linguagem visual os ritos e emblemas ligados a "${sectorShort}"`,
        materials: ['organza estruturada', 'lamê fosco', 'resina leve', 'fitas de cetim'],
        colors: [school.colors.secondary, '#eab308', school.colors.primary]
      },
      {
        prefix: 'Memória em Movimento',
        angle: `apresenta um contraponto poético que amplia a leitura de "${sectorShort}" na Avenida`,
        materials: ['veludo leve', 'tule bordado', 'EVA esculpido', 'paetê reciclado'],
        colors: [school.colors.primary, '#38bdf8', '#f8fafc']
      },
      {
        prefix: 'Cores da Comunidade',
        angle: `valoriza a participação comunitária e os contrastes cromáticos de "${sectorShort}"`,
        materials: ['voil estampado', 'fibra leve', 'rendas artesanais', 'espelho acrílico'],
        colors: [school.colors.secondary, '#10b981', school.colors.primary]
      }
    ];

    let picked = anglePool[0];
    for (const candidate of anglePool) {
      const testName = `${target.categoryLabel}: “${candidate.prefix} — ${sectorShort}”`;
      if (!existingNames.has(testName.toLowerCase()) && testName !== target.name) {
        picked = candidate;
        break;
      }
    }

    const newName = `${target.categoryLabel}: “${picked.prefix} — ${sectorShort}”`;
    const updatedElement: ParadeScriptElement = {
      ...target,
      name: newName,
      description: `Nova proposta local para ${target.categoryLabel}: ${picked.angle}, complementando os demais elementos do ${sector?.title || `Setor ${target.sectorNumber}`}.`,
      defesaEnredo: `Nova proposta local para ${target.categoryLabel}: ${picked.angle}.`,
      costumeDetails: `Fantasia com paleta em ${picked.colors.join(', ')} utilizando ${picked.materials.join(', ')}, concebida para leitura clara na Avenida.`,
      visualConcept: isFloat
        ? `Cenografia alternativa destacando ${picked.prefix.toLowerCase()} em diálogo com ${sectorShort}.`
        : target.visualConcept,
      colorPalette: picked.colors,
      suggestedMaterials: picked.materials,
      dimensions: isFloat ? 'A definir' : target.dimensions,
      sourceOrigin: 'sugestao_criativa',
      sourceReference: 'Sugestão criativa gerada localmente (IA indisponível — sem pesquisa externa).',
      reviewStatus: 'pendente',
      isManual: false
    };

    const nextElements = script.elements.map((el, i) => (i === idx ? updatedElement : el));
    const nextScript = this.recalculateObrigatoriedades({
      ...script,
      elements: nextElements,
      updatedAt: new Date().toISOString()
    });

    return {
      script: nextScript,
      updatedElement,
      aiAvailable: false,
      notice:
        'IA indisponível no momento. Foi aplicada uma sugestão criativa local apenas neste elemento (sem alterar os outros); você pode editar o texto manualmente.'
    };
  }

  /**
   * Mapeia o responsável sugerido a partir da equipe já existente na escola.
   */
  public static getDefaultResponsibleForElement(elementType: ParadeElementType, school?: School): string {
    if (!school?.staff) return 'A definir pelo jogador';
    switch (elementType) {
      case 'comissao_frente':
        return school.staff.coreografo?.name ? `Coreógrafo(a): ${school.staff.coreografo.name}` : 'Coreografia';
      case 'bateria':
        return school.staff.mestreBateria?.name ? `Mestre: ${school.staff.mestreBateria.name}` : 'Direção de Bateria';
      case 'casal_mspb':
        return school.staff.mestreSalaPortaBandeira?.name
          ? `1º Casal / Coord.: ${school.staff.mestreSalaPortaBandeira.name}`
          : 'Coordenação de Casais';
      case 'abre_alas':
      case 'alegoria':
      case 'tripe':
      case 'apoteose':
        return school.staff.carnavalesco?.name
          ? `Carnavalesco(a): ${school.staff.carnavalesco.name}`
          : 'Direção de Barracão';
      case 'ala':
      case 'baianas':
      case 'passistas':
      case 'velha_guarda':
      case 'musa_destaque_chao':
      default:
        return school.staff.harmonia?.name
          ? `Harmonia / Ateliê: ${school.staff.harmonia.name}`
          : school.staff.carnavalesco?.name || 'Ateliê de Fantasias';
    }
  }

  /**
   * Fornece estimativas indicativas (sempre rotuladas como "Estimativa" na UI e editáveis pelo jogador).
   * Não altera finanças automaticamente nem substitui custos existentes do barracão.
   */
  public static getIndicativeProductionEstimate(
    element: ParadeScriptElement,
    division: DivisionId
  ): { cost: number; deadline: string } {
    const divMultiplier =
      division === 'especial'
        ? 1.0
        : division === 'ouro'
        ? 0.45
        : division === 'prata'
        ? 0.25
        : division === 'bronze'
        ? 0.16
        : 0.1;

    const isFloat =
      element.isAllegoryOrTripod ||
      element.type === 'abre_alas' ||
      element.type === 'alegoria' ||
      element.type === 'tripe' ||
      element.type === 'apoteose';

    if (element.type === 'tripe') {
      return { cost: Math.round(95000 * divMultiplier), deadline: 'Até Janeiro (estimativa)' };
    }
    if (isFloat) {
      return { cost: Math.round(420000 * divMultiplier), deadline: 'Até Janeiro (estimativa)' };
    }
    if (element.type === 'comissao_frente') {
      return { cost: Math.round(140000 * divMultiplier), deadline: 'Até Dezembro (estimativa)' };
    }
    if (element.type === 'casal_mspb') {
      return { cost: Math.round(65000 * divMultiplier), deadline: 'Até Dezembro (estimativa)' };
    }
    if (element.type === 'baianas' || element.type === 'bateria') {
      return { cost: Math.round(110000 * divMultiplier), deadline: 'Até Janeiro (estimativa)' };
    }
    const perComponent = Math.round(420 * divMultiplier);
    const count = Math.max(10, element.componentsCount || 30);
    return {
      cost: Math.max(4000, Math.round((count * perComponent) / 100) * 100),
      deadline: 'Até Janeiro (estimativa)'
    };
  }

  /**
   * Etapa 4: Confirma o roteiro revisado e disponibiliza os elementos aceitos no barracão.
   * - Preserva status/custo/prazo/responsável de itens já existentes no barracão (mesmo ID).
   * - Nunca marca elementos novos como "concluido" automaticamente (sempre inicia como "planejado").
   */
  public static confirmScriptForBarracao(
    script: ParadeScript,
    school: School,
    existingConfirmedScript?: ParadeScript | null
  ): ParadeScript {
    const existingById = new Map<string, BarracaoElementProduction>();
    if (existingConfirmedScript?.elements) {
      existingConfirmedScript.elements.forEach((el) => {
        if (el.barracaoProduction) {
          existingById.set(el.id, el.barracaoProduction);
        }
      });
    }

    const now = new Date().toISOString();
    const normalized = this.normalizeParadeScript(script, school);

    const elements = normalized.elements.map((el) => {
      if (el.reviewStatus === 'rejeitado') {
        return el;
      }

      const prevProd = el.barracaoProduction || existingById.get(el.id);
      if (prevProd) {
        return {
          ...el,
          reviewStatus: 'aceito' as ScriptReviewStatus,
          barracaoProduction: {
            ...prevProd,
            status: prevProd.status || 'planejado'
          }
        };
      }

      const estimate = this.getIndicativeProductionEstimate(el, normalized.division);
      return {
        ...el,
        reviewStatus: 'aceito' as ScriptReviewStatus,
        barracaoProduction: {
          status: 'planejado' as BarracaoProductionStatus,
          cost: estimate.cost,
          costSource: 'estimativa' as BarracaoFieldSource,
          deadline: estimate.deadline,
          deadlineSource: 'estimativa' as BarracaoFieldSource,
          responsible: this.getDefaultResponsibleForElement(el.type, school),
          notes: '',
          updatedAt: now
        }
      };
    });

    const confirmed: ParadeScript = {
      ...normalized,
      elements,
      status: 'confirmado',
      confirmedAt: now,
      updatedAt: now
    };

    return this.recalculateObrigatoriedades(confirmed);
  }

  /**
   * Atualiza os dados de produção no barracão de um único elemento vinculado ao roteiro.
   */
  public static updateBarracaoElementProduction(
    script: ParadeScript,
    elementId: string,
    patch: Partial<BarracaoElementProduction>
  ): ParadeScript {
    const now = new Date().toISOString();
    const elements = script.elements.map((el) => {
      if (el.id !== elementId) return el;
      const current: BarracaoElementProduction = el.barracaoProduction || {
        status: 'planejado',
        costSource: 'a_definir',
        deadlineSource: 'a_definir'
      };
      return {
        ...el,
        barracaoProduction: {
          ...current,
          ...patch,
          updatedAt: now
        }
      };
    });

    return {
      ...script,
      elements,
      updatedAt: now
    };
  }

  /**
   * Etapa 5: Retorna a ordem exata de apresentação na Avenida baseada no roteiro confirmado/salvo
   * (apenas elementos não rejeitados, respeitando estritamente `orderNumber`).
   */
  public static getOrderedAvenueElements(script: ParadeScript): ParadeScriptElement[] {
    return (script.elements || [])
      .filter((el) => el.reviewStatus !== 'rejeitado')
      .slice()
      .sort((a, b) => (a.orderNumber ?? 0) - (b.orderNumber ?? 0))
      .map((el, idx) => ({
        ...el,
        orderNumber: idx + 1
      }));
  }

  /**
   * Etapa 5: Monta a Conferência Pré-Desfile com:
   * - sequência completa por setor e elemento
   * - situação no barracão (concluído vs pendente)
   * - alertas de regulamento da divisão (informativos, sem alterar apuração nem aplicar penalidades novas)
   * - alertas de inconsistência na ordem ou elementos sem descrição
   */
  public static buildPreParadeChecklist(script: ParadeScript, school: School): PreParadeChecklistReport {
    const normalized = this.normalizeParadeScript(script, school);
    const orderedElements = this.getOrderedAvenueElements(normalized);
    const rejectedCount = normalized.elements.filter((e) => e.reviewStatus === 'rejeitado').length;
    const reg = DIVISION_REGULATIONS[school.division];

    const sectors = normalized.setores.map((sector) => ({
      sector,
      elements: orderedElements.filter((el) => el.sectorNumber === sector.sectorNumber)
    }));

    // Situação no barracão
    let planejado = 0;
    let emConstrucao = 0;
    let concluido = 0;
    const pendingElements: ParadeScriptElement[] = [];

    orderedElements.forEach((el) => {
      const st = el.barracaoProduction?.status || 'planejado';
      if (st === 'concluido') {
        concluido++;
      } else if (st === 'em_construcao') {
        emConstrucao++;
        pendingElements.push(el);
      } else {
        planejado++;
        pendingElements.push(el);
      }
    });

    // Alertas de regulamento da divisão (informativos)
    const regulationAlerts: ChecklistAlert[] = [];
    const totalAlegorias = orderedElements.filter(
      (e) => e.type === 'abre_alas' || e.type === 'alegoria' || e.type === 'apoteose'
    ).length;
    const totalTripes = orderedElements.filter((e) => e.type === 'tripe').length;
    const comissaoCount = orderedElements
      .filter((e) => e.type === 'comissao_frente')
      .reduce((s, e) => s + (e.componentsCount || 0), 0);
    const baianasCount = orderedElements
      .filter((e) => e.type === 'baianas')
      .reduce((s, e) => s + (e.componentsCount || 0), 0);
    const bateriaCount = orderedElements
      .filter((e) => e.type === 'bateria')
      .reduce((s, e) => s + (e.componentsCount || 0), 0);
    const casaisCount = orderedElements.filter((e) => e.type === 'casal_mspb').length;
    const totalComponentes = orderedElements.reduce((s, e) => s + (e.componentsCount || 0), 0);

    if (reg.rules.alegorias) {
      const alegMin = reg.rules.alegorias.min;
      const alegMax = reg.rules.alegorias.max;
      if (typeof alegMin === 'number' && totalAlegorias < alegMin) {
        regulationAlerts.push({
          id: 'reg_alegorias_min',
          severity: 'warning',
          category: 'regulamento',
          title: `Alegorias abaixo do mínimo (${totalAlegorias}/${alegMin})`,
          detail: `${reg.divisionLabel} prevê entre ${alegMin} e ${alegMax ?? alegMin} alegorias.`
        });
      } else if (typeof alegMax === 'number' && totalAlegorias > alegMax) {
        regulationAlerts.push({
          id: 'reg_alegorias_max',
          severity: 'warning',
          category: 'regulamento',
          title: `Alegorias acima do limite (${totalAlegorias}/${alegMax})`,
          detail: `${reg.divisionLabel} permite no máximo ${alegMax} alegorias.`
        });
      }
    }

    if (reg.rules.tripes && typeof reg.rules.tripes.max === 'number' && totalTripes > reg.rules.tripes.max) {
      regulationAlerts.push({
        id: 'reg_tripes_max',
        severity: 'warning',
        category: 'regulamento',
        title: `Tripés acima do limite (${totalTripes}/${reg.rules.tripes.max})`,
        detail: `${reg.divisionLabel} permite no máximo ${reg.rules.tripes.max} tripé(s).`
      });
    }

    if (reg.rules.comissaoDeFrente) {
      const cdfMin = reg.rules.comissaoDeFrente.min;
      const cdfMax = reg.rules.comissaoDeFrente.max;
      if (comissaoCount === 0) {
        regulationAlerts.push({
          id: 'reg_cdf_missing',
          severity: 'error',
          category: 'regulamento',
          title: 'Comissão de Frente ausente no roteiro',
          detail: `O regulamento de ${reg.divisionLabel} exige Comissão de Frente${typeof cdfMin === 'number' && typeof cdfMax === 'number' ? ` (${cdfMin} a ${cdfMax} componentes)` : ''}.`
        });
      } else if (
        (typeof cdfMin === 'number' && comissaoCount < cdfMin) ||
        (typeof cdfMax === 'number' && comissaoCount > cdfMax)
      ) {
        regulationAlerts.push({
          id: 'reg_cdf_range',
          severity: 'warning',
          category: 'regulamento',
          title: `Comissão de Frente fora da faixa (${comissaoCount} componentes)`,
          detail: `Regulamento prevê entre ${cdfMin ?? 10} e ${cdfMax ?? 15} bailarinos.`
        });
      }
    }

    if (reg.rules.baianas && typeof reg.rules.baianas.min === 'number' && baianasCount < reg.rules.baianas.min) {
      regulationAlerts.push({
        id: 'reg_baianas_min',
        severity: 'warning',
        category: 'regulamento',
        title: `Ala das Baianas abaixo do mínimo (${baianasCount}/${reg.rules.baianas.min})`,
        detail: `${reg.divisionLabel} exige mínimo de ${reg.rules.baianas.min} baianas.`
      });
    }

    if (reg.rules.ritmistas && typeof reg.rules.ritmistas.min === 'number' && bateriaCount < reg.rules.ritmistas.min) {
      regulationAlerts.push({
        id: 'reg_bateria_min',
        severity: 'warning',
        category: 'regulamento',
        title: `Bateria abaixo do mínimo (${bateriaCount}/${reg.rules.ritmistas.min})`,
        detail: `${reg.divisionLabel} exige mínimo de ${reg.rules.ritmistas.min} ritmistas.`
      });
    }

    if (casaisCount === 0) {
      regulationAlerts.push({
        id: 'reg_casal_missing',
        severity: 'error',
        category: 'regulamento',
        title: 'Casal de Mestre-Sala e Porta-Bandeira ausente',
        detail: 'É obrigatório ao menos o 1º Casal conduzindo o pavilhão oficial da agremiação.'
      });
    }

    if (reg.rules.componentes && typeof reg.rules.componentes.min === 'number' && totalComponentes < reg.rules.componentes.min) {
      regulationAlerts.push({
        id: 'reg_comp_min',
        severity: 'info',
        category: 'regulamento',
        title: `Soma de componentes sugeridos (${totalComponentes}) abaixo do mínimo regulamentar (${reg.rules.componentes.min})`,
        detail: 'Ajuste as quantidades sugeridas das alas no roteiro se desejar espelhar o contingente total.'
      });
    }

    // Alertas de consistência de ordem e descrições
    const consistencyAlerts: ChecklistAlert[] = [];
    const isConfirmed = normalized.status === 'confirmado';
    if (!isConfirmed) {
      consistencyAlerts.push({
        id: 'cons_not_confirmed',
        severity: 'warning',
        category: 'consistencia',
        title: 'Roteiro ainda salvo como Rascunho',
        detail: 'Confirme o roteiro no Barracão para vinculá-lo oficialmente à produção antes do desfile.'
      });
    }

    if (orderedElements.length > 0 && orderedElements[0].type !== 'comissao_frente') {
      consistencyAlerts.push({
        id: 'cons_cdf_not_first',
        severity: 'warning',
        category: 'consistencia',
        title: 'Comissão de Frente não está na 1ª posição',
        detail: `O primeiro elemento atual é "${orderedElements[0].name}". Tradicionalmente, a Comissão de Frente abre o cortejo.`
      });
    }

    const apoteoseIdx = orderedElements.findIndex((e) => e.type === 'apoteose');
    if (apoteoseIdx !== -1 && apoteoseIdx !== orderedElements.length - 1) {
      consistencyAlerts.push({
        id: 'cons_apoteose_not_last',
        severity: 'warning',
        category: 'consistencia',
        title: 'Elemento de encerramento (Apoteose) fora da última posição',
        detail: `O elemento "${orderedElements[apoteoseIdx].name}" está na posição ${apoteoseIdx + 1} de ${orderedElements.length}.`
      });
    }

    const missingDescription = orderedElements.filter(
      (e) => !(e.description && e.description.trim().length > 0) && !(e.defesaEnredo && e.defesaEnredo.trim().length > 0)
    );
    if (missingDescription.length > 0) {
      consistencyAlerts.push({
        id: 'cons_missing_desc',
        severity: 'warning',
        category: 'consistencia',
        title: `${missingDescription.length} elemento(s) sem descrição narrativa`,
        detail: `Preencha a descrição de: ${missingDescription
          .slice(0, 4)
          .map((e) => e.name)
          .join(', ')}${missingDescription.length > 4 ? '...' : ''}.`
      });
    }

    const emptySectors = sectors.filter((s) => s.elements.length === 0);
    if (emptySectors.length > 0) {
      consistencyAlerts.push({
        id: 'cons_empty_sector',
        severity: 'info',
        category: 'consistencia',
        title: `${emptySectors.length} setor(es) sem elementos vinculados`,
        detail: `Setores vazios: ${emptySectors.map((s) => s.sector.title).join(', ')}.`
      });
    }

    // Verifica inversão de setores na ordem de apresentação
    let lastSectorSeen = 0;
    let hasSectorOrderInversion = false;
    for (const el of orderedElements) {
      if (el.sectorNumber < lastSectorSeen) {
        hasSectorOrderInversion = true;
        break;
      }
      lastSectorSeen = el.sectorNumber;
    }
    if (hasSectorOrderInversion) {
      consistencyAlerts.push({
        id: 'cons_sector_inversion',
        severity: 'warning',
        category: 'consistencia',
        title: 'Sequência de setores fora de ordem',
        detail: 'Há elementos de um setor anterior posicionados após elementos de um setor posterior.'
      });
    }

    return {
      scriptStatus: normalized.status || 'confirmado',
      isConfirmed,
      enredoTitle: normalized.enredoTitle,
      divisionLabel: normalized.divisionLabel,
      sectors,
      orderedElements,
      totalAcceptedElements: orderedElements.length,
      totalRejectedElements: rejectedCount,
      barracaoSummary: {
        total: orderedElements.length,
        planejado,
        em_construcao: emConstrucao,
        concluido,
        pendingElements
      },
      regulationAlerts,
      consistencyAlerts,
      noteOnSpatialLimits:
        'Conferência informativa: não altera notas da apuração nem aplica novas penalidades nesta versão. Distâncias da avenida, tempos por trecho e capacidade dos recuos serão integrados em uma etapa futura, após o mapeamento das duas avenidas.'
    };
  }

  /**
   * Chamada à API para gerar Roteiro Oficial via IA Gemini (mantida por compatibilidade)
   */
  public static async gerarRoteiroAbreAlasIA(
    school: School,
    enredoTitle: string,
    synopsis: string,
    themeType: EnredoThemeType,
    division?: DivisionId,
    researchDossier?: any
  ): Promise<ParadeScript | null> {
    const enredo: Enredo = {
      id: school.currentEnredo?.id || `enr_${Date.now()}`,
      title: enredoTitle,
      synopsis,
      themeType,
      qualityBoost: school.currentEnredo?.qualityBoost || 10,
      cost: school.currentEnredo?.cost || 0,
      researchDossier
    };
    const result = await this.generateScriptProposal(school, enredo, researchDossier, division);
    return result.aiAvailable ? result.script : null;
  }

  /**
   * Transforma o JSON gerado pela IA (Interactions API) no objeto oficial ParadeScript da aplicação
   */
  private static formatRawAiScriptToParadeScript(
    school: School,
    division: DivisionId,
    enredoTitle: string,
    synopsis: string,
    themeType: EnredoThemeType,
    raw: any,
    fallbackInterpretation?: NarrativeInterpretation
  ): ParadeScript {
    const reg = DIVISION_REGULATIONS[division];
    const comp = school.paradeComposition || generateDefaultParadeComposition(school);

    const ritmistasCount = comp.ritmistas || (division === 'especial' ? 220 : division === 'ouro' ? 160 : division === 'prata' ? 130 : division === 'bronze' ? 95 : 80);
    const baianasCount = comp.baianas || (division === 'especial' ? 70 : division === 'ouro' ? 50 : division === 'prata' ? 40 : division === 'bronze' ? 30 : 15);
    const comissaoCount = comp.comissaoDeFrente || (division === 'especial' ? 14 : division === 'ouro' ? 14 : division === 'prata' ? 11 : 10);

    const rawSectors = Array.isArray(raw.setores) ? raw.setores : [];
    const setores: ParadeSector[] = rawSectors.map((s: any, idx: number, arr: any[]) => {
      const stage: NarrativeStage =
        s.narrativeStage === 'abertura' || s.narrativeStage === 'desenvolvimento' || s.narrativeStage === 'encerramento'
          ? s.narrativeStage
          : idx === 0
          ? 'abertura'
          : idx === arr.length - 1
          ? 'encerramento'
          : 'desenvolvimento';

      return {
        sectorNumber: s.sectorNumber || s.numeroSetor || idx + 1,
        title: s.title || s.tituloSetor || `Setor ${idx + 1}`,
        themeSynopsis: s.themeSynopsis || s.resumoConceitual || s.synopsis || '',
        resumoConceitual: s.themeSynopsis || s.resumoConceitual || s.synopsis || '',
        narrativeStage: stage,
        sourceOrigin: (s.sourceOrigin as IdeaOrigin) || 'sinopse',
        sourceExcerpt: s.sourceExcerpt || ''
      };
    });

    const rawElements = Array.isArray(raw.elementos) ? raw.elementos : [];
    const elements: ParadeScriptElement[] = rawElements.map((el: any, idx: number) => {
      const type: ParadeElementType = el.type || el.tipo || 'ala';
      const isFloat = type === 'abre_alas' || type === 'alegoria' || type === 'tripe' || type === 'apoteose';
      const sectorNum = el.sectorNumber || el.setorNumero || 1;
      const sectorObj = setores.find((s) => s.sectorNumber === sectorNum) || setores[0];

      return {
        id: `el_${school.id}_${Date.now()}_${idx + 1}`,
        orderNumber: el.orderNumber || el.ordem || idx + 1,
        type,
        name: el.name || el.nomeElemento || `Elemento ${idx + 1}`,
        categoryLabel: el.categoryLabel || this.getCategoryLabelForType(type, el.orderNumber || el.ordem || idx + 1),
        sectorNumber: sectorNum,
        sectorTitle: el.setorTitulo || sectorObj?.title || `Setor ${sectorNum}`,
        description: el.description || el.defesaEnredo || el.personagemOuConceito || '',
        costumeDetails: el.costumeDescription || el.detalhesPlasticos?.elementosVisuais || el.costumeDetails || '',
        highlightPeople: el.highlightPeople || el.detalhesPlasticos?.destaquesComposicoes || '',
        componentsCount:
          el.componentsCount ||
          (isFloat
            ? 30
            : type === 'bateria'
            ? ritmistasCount
            : type === 'baianas'
            ? baianasCount
            : type === 'comissao_frente'
            ? comissaoCount
            : 35),
        isAllegoryOrTripod: isFloat,
        dimensions: isFloat ? 'A definir' : undefined,
        visualConcept: el.visualConcept || (isFloat ? el.costumeDescription : undefined),
        colorPalette: Array.isArray(el.colorPalette) ? el.colorPalette : el.detalhesPlasticos?.paletaCores,
        suggestedMaterials: Array.isArray(el.suggestedMaterials) ? el.suggestedMaterials : undefined,
        symbols: Array.isArray(el.symbols) ? el.symbols : undefined,
        characters: Array.isArray(el.characters) ? el.characters : undefined,
        choreographyIdea: el.choreographyIdea || undefined,
        sourceOrigin: (el.sourceOrigin as IdeaOrigin) || 'sugestao_criativa',
        sourceReference: el.sourceReference || '',
        reviewStatus: 'pendente',
        isManual: false,
        personagemOuConceito: el.personagemOuConceito || el.description,
        defesaEnredo: el.defesaEnredo || el.description,
        responsavelAla: el.responsavelAla,
        detalhesPlasticos: {
          ...(el.detalhesPlasticos || {}),
          paletaCores: Array.isArray(el.colorPalette) ? el.colorPalette : el.detalhesPlasticos?.paletaCores,
          elementosVisuais: el.costumeDescription || el.detalhesPlasticos?.elementosVisuais
        }
      };
    });

    const narrativeInterpretation: NarrativeInterpretation | undefined = raw.narrativeInterpretation
      ? {
          centralTheme: raw.narrativeInterpretation.centralTheme || enredoTitle,
          centralMessage: raw.narrativeInterpretation.centralMessage || '',
          openingArc: raw.narrativeInterpretation.openingArc || '',
          developmentArc: raw.narrativeInterpretation.developmentArc || '',
          closingArc: raw.narrativeInterpretation.closingArc || '',
          researchedReferences: {
            characters: raw.narrativeInterpretation.researchedReferences?.characters || [],
            places: raw.narrativeInterpretation.researchedReferences?.places || [],
            events: raw.narrativeInterpretation.researchedReferences?.events || [],
            symbols: raw.narrativeInterpretation.researchedReferences?.symbols || [],
            notes: raw.narrativeInterpretation.researchedReferences?.notes || []
          },
          hasResearchSource: Boolean(fallbackInterpretation?.hasResearchSource)
        }
      : fallbackInterpretation;

    const draft: ParadeScript = {
      schoolId: school.id,
      schoolName: school.name,
      shortName: school.shortName,
      division,
      divisionLabel: reg.divisionLabel,
      enredoTitle: raw.tituloEnredo || enredoTitle,
      enredoTheme: themeType,
      synopsis,
      carnavalesco: school.staff?.carnavalesco?.name || 'Comissão de Carnaval',
      presidente: 'Presidência da Agremiação',
      justificativaEnredo: raw.justificativaEnredo,
      pesquisaBibliografica: raw.pesquisaBibliografica,
      obrigatoriedades: {
        totalComponentes: 0,
        totalAlas: 0,
        totalAlegorias: 0,
        totalTripes: 0,
        ritmistasCount,
        baianasCount,
        comissaoDeFrenteCount: comissaoCount,
        componentesPorAla: 35,
        casaisCount: division === 'especial' ? 4 : 3
      },
      setores,
      elements,
      narrativeInterpretation,
      fichaBateria: raw.fichaBateria,
      fichaSambaEnredo: raw.fichaSambaEnredo,
      fichaComissaoFrente: raw.fichaComissaoFrente,
      casaisMSPB: raw.casaisMSPB
    };

    return this.recalculateObrigatoriedades(draft);
  }

  /**
   * MOTOR OFFLINE-FIRST NARRATIVO CANÔNICO DA LIESA:
   * Constrói o Roteiro Oficial SEM nenhuma pré-definição fixa de setores.
   * Analisa gramatical e poeticamente a sinopse e o tema da agremiação.
   */
  public static generateScriptFromSynopsis(school: School, division: DivisionId): ParadeScript {
    const reg = DIVISION_REGULATIONS[division];
    const comp = school.paradeComposition || generateDefaultParadeComposition(school);

    const enredo = school.currentEnredo || {
      id: 'default_enr',
      title: 'O Canto Sagrado da Passarela',
      themeType: 'Cultural' as EnredoThemeType,
      synopsis: 'Sob as bênçãos dos baluartes ancestrais e o toque soberano dos tambores, a agremiação desfila sua raiz mais profunda na passarela do samba.',
      qualityBoost: 10,
      cost: 150000
    };

    const divisionLabel = reg.divisionLabel;
    const alegoriasCount = comp.alegorias || (division === 'especial' ? 5 : division === 'ouro' ? 3 : division === 'prata' ? 3 : division === 'bronze' ? 2 : 1);
    const tripesCount = comp.tripes || (division === 'especial' ? 2 : division === 'ouro' ? 1 : 0);
    const ritmistasCount = comp.ritmistas || (division === 'especial' ? 240 : division === 'ouro' ? 180 : division === 'prata' ? 140 : division === 'bronze' ? 100 : 80);
    const baianasCount = comp.baianas || (division === 'especial' ? 70 : division === 'ouro' ? 50 : division === 'prata' ? 40 : division === 'bronze' ? 30 : 15);
    const comissaoCount = comp.comissaoDeFrente || (division === 'especial' ? 15 : division === 'ouro' ? 15 : division === 'prata' ? 12 : 10);

    const totalAlas = division === 'especial' ? 25 : division === 'ouro' ? 18 : division === 'prata' ? 14 : division === 'bronze' ? 11 : 8;
    const componentesTotal = comp.componentes || (division === 'especial' ? 2900 : division === 'ouro' ? 1200 : division === 'prata' ? 800 : division === 'bronze' ? 600 : 400);
    const componentesPorAla = Math.max(25, Math.round((componentesTotal - ritmistasCount - baianasCount - comissaoCount - 160) / totalAlas));

    // Determina a quantidade de setores canônica (5 para Especial, 4 para outras divisões)
    const numSectors = division === 'especial' ? 5 : 4;

    // 1. INTERPRETAÇÃO ARTÍSTICA PROFUNDA DA PESQUISA E DA SINOPSE (SEM RECORTES CRUS)
    const artCtx: EnredoArtisticContext = EnredoArtisticInterpreter.buildContext(
      school,
      enredo,
      enredo.researchDossier
    );
    const blueprints: SectorBlueprint[] = EnredoArtisticInterpreter.buildSectorBlueprints(artCtx, numSectors);
    const setores: ParadeSector[] = blueprints.map((bp) => ({
      sectorNumber: bp.sectorNumber,
      title: bp.fullTitle,
      themeSynopsis: bp.curatorialThesis,
      resumoConceitual: bp.conceptualSummary,
      narrativeStage: bp.narrativeStage,
      sourceOrigin: artCtx.hasResearch ? 'pesquisa' : 'sinopse',
      sourceExcerpt: `Curadoria visual do ${bp.sectorNumber}º setor — atmosfera: ${bp.dominantMood}.`
    }));

    // 2. CONSTRUÇÃO ARTÍSTICA DO CORTEJO OFICIAL SETOR POR SETOR
    const elements: ParadeScriptElement[] = [];
    let orderSeq = 1;
    let alaCounter = 1;
    let tripeCounter = 1;

    // --- SETOR 1: ABERTURA DO DESFILE ---
    const bp1 = blueprints[0];
    const s1 = setores[0];

    // Comissão de Frente
    const cdfArt = EnredoArtisticInterpreter.buildComissaoDeFrente(artCtx, bp1, comissaoCount);
    elements.push({
      id: `cdf_${school.id}`,
      orderNumber: orderSeq++,
      type: 'comissao_frente',
      name: cdfArt.name,
      categoryLabel: 'Comissão de Frente',
      sectorNumber: 1,
      sectorTitle: s1.title,
      personagemOuConceito: cdfArt.personagemOuConceito,
      description: cdfArt.defesaEnredo,
      defesaEnredo: cdfArt.defesaEnredo,
      costumeDetails: cdfArt.costumeDetails,
      highlightPeople: `Coreógrafo(a): ${school.staff?.coreografo?.name || 'Direção Coreográfica'}`,
      componentsCount: comissaoCount,
      isAllegoryOrTripod: false,
      characters: cdfArt.characters,
      choreographyIdea: cdfArt.choreographyIdea,
      suggestedMaterials: cdfArt.suggestedMaterials,
      symbols: cdfArt.symbols,
      colorPalette: cdfArt.detalhesPlasticos.paletaCores,
      detalhesPlasticos: cdfArt.detalhesPlasticos
    });

    // 1º Casal de Mestre-Sala e Porta-Bandeira
    const casal1Art = EnredoArtisticInterpreter.buildCasalMSPB(artCtx, bp1, 1);
    elements.push({
      id: `casal_1_${school.id}`,
      orderNumber: orderSeq++,
      type: 'casal_mspb',
      name: casal1Art.name,
      categoryLabel: '1º Casal de MS & PB',
      sectorNumber: 1,
      sectorTitle: s1.title,
      personagemOuConceito: casal1Art.personagemOuConceito,
      description: casal1Art.defesaEnredo,
      defesaEnredo: casal1Art.defesaEnredo,
      costumeDetails: casal1Art.costumeDetails,
      highlightPeople: `1º Casal Oficial: ${school.staff?.mestreSalaPortaBandeira?.name || 'Casal Soberano'}`,
      componentsCount: 2,
      isAllegoryOrTripod: false,
      suggestedMaterials: casal1Art.suggestedMaterials,
      symbols: casal1Art.symbols,
      colorPalette: casal1Art.detalhesPlasticos.paletaCores,
      detalhesPlasticos: casal1Art.detalhesPlasticos
    });

    // Destaque de Chão Setor 1
    const destaque1Art = EnredoArtisticInterpreter.buildDestaqueDeChao(artCtx, bp1, 'abertura');
    elements.push({
      id: `destaque_chao_1_${school.id}`,
      orderNumber: orderSeq++,
      type: 'musa_destaque_chao',
      name: destaque1Art.name,
      categoryLabel: 'Destaque de Chão',
      sectorNumber: 1,
      sectorTitle: s1.title,
      personagemOuConceito: destaque1Art.personagemOuConceito,
      description: destaque1Art.defesaEnredo,
      defesaEnredo: destaque1Art.defesaEnredo,
      costumeDetails: destaque1Art.costumeDetails,
      highlightPeople: 'Musa / Destaque de Chão',
      componentsCount: 1,
      isAllegoryOrTripod: false,
      colorPalette: destaque1Art.detalhesPlasticos.paletaCores,
      detalhesPlasticos: destaque1Art.detalhesPlasticos
    });

    // Alas do Setor 1
    const alasPerSector = Math.ceil((totalAlas - 4) / numSectors);
    for (let i = 0; i < alasPerSector; i++) {
      const alaArt = EnredoArtisticInterpreter.buildArtisticAla(artCtx, bp1, alaCounter, i);
      elements.push({
        id: `ala_${alaCounter}_${school.id}`,
        orderNumber: orderSeq++,
        type: 'ala',
        name: alaArt.name,
        categoryLabel: `Ala ${String(alaCounter).padStart(2, '0')}`,
        sectorNumber: 1,
        sectorTitle: s1.title,
        personagemOuConceito: alaArt.personagemOuConceito,
        description: alaArt.defesaEnredo,
        defesaEnredo: alaArt.defesaEnredo,
        costumeDetails: alaArt.costumeDetails,
        responsavelAla: 'Direção de Harmonia & Ateliê de Fantasias',
        componentsCount: componentesPorAla,
        isAllegoryOrTripod: false,
        suggestedMaterials: alaArt.suggestedMaterials,
        symbols: alaArt.symbols,
        colorPalette: alaArt.detalhesPlasticos.paletaCores,
        detalhesPlasticos: alaArt.detalhesPlasticos
      });
      alaCounter++;
    }

    // Carro Abre-Alas (1ª Alegoria)
    const abreAlasArt = EnredoArtisticInterpreter.buildAllegoryOrTripod(artCtx, bp1, 'abre_alas', 1);
    elements.push({
      id: `alegoria_1_${school.id}`,
      orderNumber: orderSeq++,
      type: 'abre_alas',
      name: abreAlasArt.name,
      categoryLabel: 'Carro Abre-Alas',
      sectorNumber: 1,
      sectorTitle: s1.title,
      personagemOuConceito: abreAlasArt.personagemOuConceito,
      description: abreAlasArt.defesaEnredo,
      defesaEnredo: abreAlasArt.defesaEnredo,
      costumeDetails: abreAlasArt.costumeDetails,
      visualConcept: abreAlasArt.visualConcept,
      highlightPeople: abreAlasArt.highlightPeople,
      componentsCount: 35,
      isAllegoryOrTripod: true,
      suggestedMaterials: abreAlasArt.suggestedMaterials,
      symbols: abreAlasArt.symbols,
      colorPalette: abreAlasArt.detalhesPlasticos.paletaCores,
      detalhesPlasticos: abreAlasArt.detalhesPlasticos
    });

    // Tripé 1 (se a escola possuir)
    if (tripesCount >= 1) {
      const tripe1Art = EnredoArtisticInterpreter.buildAllegoryOrTripod(artCtx, bp1, 'tripe', tripeCounter);
      elements.push({
        id: `tripe_${tripeCounter}_${school.id}`,
        orderNumber: orderSeq++,
        type: 'tripe',
        name: tripe1Art.name,
        categoryLabel: `Elemento Cenográfico (Tripé ${tripeCounter})`,
        sectorNumber: 1,
        sectorTitle: s1.title,
        personagemOuConceito: tripe1Art.personagemOuConceito,
        description: tripe1Art.defesaEnredo,
        defesaEnredo: tripe1Art.defesaEnredo,
        costumeDetails: tripe1Art.costumeDetails,
        visualConcept: tripe1Art.visualConcept,
        componentsCount: 2,
        isAllegoryOrTripod: true,
        suggestedMaterials: tripe1Art.suggestedMaterials,
        symbols: tripe1Art.symbols,
        colorPalette: tripe1Art.detalhesPlasticos.paletaCores,
        detalhesPlasticos: tripe1Art.detalhesPlasticos
      });
      tripeCounter++;
    }

    // --- SETORES INTERMEDIÁRIOS (2 a N-1) ---
    let bateriaArtForFicha: ReturnType<typeof EnredoArtisticInterpreter.buildBateria> | null = null;
    let casal2ArtForFicha: ReturnType<typeof EnredoArtisticInterpreter.buildCasalMSPB> | null = null;

    for (let sIdx = 1; sIdx < numSectors - 1; sIdx++) {
      const bp = blueprints[sIdx];
      const sector = setores[sIdx];
      const sectorNum = sector.sectorNumber;

      // Ala das Baianas no Setor 2
      if (sIdx === 1) {
        const baianasArt = EnredoArtisticInterpreter.buildBaianas(artCtx, bp, baianasCount);
        elements.push({
          id: `baianas_${school.id}`,
          orderNumber: orderSeq++,
          type: 'baianas',
          name: baianasArt.name,
          categoryLabel: 'Ala das Baianas',
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: baianasArt.personagemOuConceito,
          description: baianasArt.defesaEnredo,
          defesaEnredo: baianasArt.defesaEnredo,
          costumeDetails: baianasArt.costumeDetails,
          highlightPeople: 'Tias Baianas e Matriarcas da Comunidade',
          componentsCount: baianasCount,
          isAllegoryOrTripod: false,
          suggestedMaterials: baianasArt.suggestedMaterials,
          symbols: baianasArt.symbols,
          colorPalette: baianasArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: baianasArt.detalhesPlasticos
        });
      }

      // Rainha de Bateria, Bateria Oficial e Passistas no Setor 2 ou 3
      if ((numSectors === 5 && sIdx === 2) || (numSectors === 4 && sIdx === 1)) {
        const rainhaArt = EnredoArtisticInterpreter.buildDestaqueDeChao(artCtx, bp, 'rainha_bateria');
        const bateriaArt = EnredoArtisticInterpreter.buildBateria(artCtx, bp, ritmistasCount);
        const passistasArt = EnredoArtisticInterpreter.buildPassistas(artCtx, bp);
        bateriaArtForFicha = bateriaArt;

        elements.push({
          id: `rainha_bateria_${school.id}`,
          orderNumber: orderSeq++,
          type: 'musa_destaque_chao',
          name: rainhaArt.name,
          categoryLabel: 'Rainha de Bateria',
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: rainhaArt.personagemOuConceito,
          description: rainhaArt.defesaEnredo,
          defesaEnredo: rainhaArt.defesaEnredo,
          costumeDetails: rainhaArt.costumeDetails,
          highlightPeople: 'Rainha de Bateria Oficial',
          componentsCount: 1,
          isAllegoryOrTripod: false,
          colorPalette: rainhaArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: rainhaArt.detalhesPlasticos
        });

        elements.push({
          id: `bateria_${school.id}`,
          orderNumber: orderSeq++,
          type: 'bateria',
          name: bateriaArt.name,
          categoryLabel: 'Ala da Bateria',
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: bateriaArt.personagemOuConceito,
          description: bateriaArt.defesaEnredo,
          defesaEnredo: bateriaArt.defesaEnredo,
          costumeDetails: bateriaArt.costumeDetails,
          highlightPeople: `Mestre de Bateria: ${school.staff?.mestreBateria?.name || 'Mestre da Bateria'}`,
          componentsCount: ritmistasCount,
          isAllegoryOrTripod: false,
          suggestedMaterials: bateriaArt.suggestedMaterials,
          symbols: bateriaArt.symbols,
          colorPalette: bateriaArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: bateriaArt.detalhesPlasticos
        });

        elements.push({
          id: `passistas_${school.id}`,
          orderNumber: orderSeq++,
          type: 'passistas',
          name: passistasArt.name,
          categoryLabel: 'Ala de Passistas',
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: passistasArt.personagemOuConceito,
          description: passistasArt.defesaEnredo,
          defesaEnredo: passistasArt.defesaEnredo,
          costumeDetails: passistasArt.costumeDetails,
          highlightPeople: 'Direção da Ala de Passistas',
          componentsCount: 35,
          isAllegoryOrTripod: false,
          colorPalette: passistasArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: passistasArt.detalhesPlasticos
        });
      }

      // 2º Casal de MS e PB
      if (sIdx === 2) {
        const casal2Art = EnredoArtisticInterpreter.buildCasalMSPB(artCtx, bp, 2);
        casal2ArtForFicha = casal2Art;
        elements.push({
          id: `casal_2_${school.id}`,
          orderNumber: orderSeq++,
          type: 'casal_mspb',
          name: casal2Art.name,
          categoryLabel: '2º Casal de MS & PB',
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: casal2Art.personagemOuConceito,
          description: casal2Art.defesaEnredo,
          defesaEnredo: casal2Art.defesaEnredo,
          costumeDetails: casal2Art.costumeDetails,
          highlightPeople: '2º Casal Oficial da Agremiação',
          componentsCount: 2,
          isAllegoryOrTripod: false,
          suggestedMaterials: casal2Art.suggestedMaterials,
          symbols: casal2Art.symbols,
          colorPalette: casal2Art.detalhesPlasticos.paletaCores,
          detalhesPlasticos: casal2Art.detalhesPlasticos
        });
      }

      // Alas do Setor Intermediário
      for (let a = 0; a < alasPerSector; a++) {
        const alaArt = EnredoArtisticInterpreter.buildArtisticAla(artCtx, bp, alaCounter, a);
        elements.push({
          id: `ala_${alaCounter}_${school.id}`,
          orderNumber: orderSeq++,
          type: 'ala',
          name: alaArt.name,
          categoryLabel: `Ala ${String(alaCounter).padStart(2, '0')}`,
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: alaArt.personagemOuConceito,
          description: alaArt.defesaEnredo,
          defesaEnredo: alaArt.defesaEnredo,
          costumeDetails: alaArt.costumeDetails,
          responsavelAla: 'Harmonia & Ateliê da Escola',
          componentsCount: componentesPorAla,
          isAllegoryOrTripod: false,
          suggestedMaterials: alaArt.suggestedMaterials,
          symbols: alaArt.symbols,
          colorPalette: alaArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: alaArt.detalhesPlasticos
        });
        alaCounter++;
      }

      // Carro Alegórico do Setor
      const floatNum = sIdx + 1;
      if (floatNum < alegoriasCount) {
        const floatArt = EnredoArtisticInterpreter.buildAllegoryOrTripod(artCtx, bp, 'alegoria', floatNum);
        elements.push({
          id: `alegoria_${floatNum}_${school.id}`,
          orderNumber: orderSeq++,
          type: 'alegoria',
          name: floatArt.name,
          categoryLabel: `Carro Alegórico ${floatNum}`,
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: floatArt.personagemOuConceito,
          description: floatArt.defesaEnredo,
          defesaEnredo: floatArt.defesaEnredo,
          costumeDetails: floatArt.costumeDetails,
          visualConcept: floatArt.visualConcept,
          highlightPeople: floatArt.highlightPeople,
          componentsCount: 30,
          isAllegoryOrTripod: true,
          suggestedMaterials: floatArt.suggestedMaterials,
          symbols: floatArt.symbols,
          colorPalette: floatArt.detalhesPlasticos.paletaCores,
          detalhesPlasticos: floatArt.detalhesPlasticos
        });
      }

      // Tripé adicional em setor intermediário se previsto na composição
      if (tripeCounter <= tripesCount && sIdx === numSectors - 2) {
        const tripeExtra = EnredoArtisticInterpreter.buildAllegoryOrTripod(artCtx, bp, 'tripe', tripeCounter);
        elements.push({
          id: `tripe_${tripeCounter}_${school.id}`,
          orderNumber: orderSeq++,
          type: 'tripe',
          name: tripeExtra.name,
          categoryLabel: `Elemento Cenográfico (Tripé ${tripeCounter})`,
          sectorNumber: sectorNum,
          sectorTitle: sector.title,
          personagemOuConceito: tripeExtra.personagemOuConceito,
          description: tripeExtra.defesaEnredo,
          defesaEnredo: tripeExtra.defesaEnredo,
          costumeDetails: tripeExtra.costumeDetails,
          visualConcept: tripeExtra.visualConcept,
          componentsCount: 2,
          isAllegoryOrTripod: true,
          suggestedMaterials: tripeExtra.suggestedMaterials,
          symbols: tripeExtra.symbols,
          colorPalette: tripeExtra.detalhesPlasticos.paletaCores,
          detalhesPlasticos: tripeExtra.detalhesPlasticos
        });
        tripeCounter++;
      }
    }

    // --- ÚLTIMO SETOR: APOTEOSE & CONSAGRAÇÃO DO ENREDO ---
    const lastBp = blueprints[blueprints.length - 1];
    const lastSector = setores[setores.length - 1];
    const lastSectorNum = lastSector.sectorNumber;

    const remainingAlas = Math.max(2, totalAlas - alaCounter - 1);
    for (let a = 0; a < remainingAlas; a++) {
      const alaArt = EnredoArtisticInterpreter.buildArtisticAla(artCtx, lastBp, alaCounter, a);
      elements.push({
        id: `ala_${alaCounter}_${school.id}`,
        orderNumber: orderSeq++,
        type: 'ala',
        name: alaArt.name,
        categoryLabel: `Ala ${String(alaCounter).padStart(2, '0')}`,
        sectorNumber: lastSectorNum,
        sectorTitle: lastSector.title,
        personagemOuConceito: alaArt.personagemOuConceito,
        description: alaArt.defesaEnredo,
        defesaEnredo: alaArt.defesaEnredo,
        costumeDetails: alaArt.costumeDetails,
        responsavelAla: 'Direção de Harmonia',
        componentsCount: componentesPorAla,
        isAllegoryOrTripod: false,
        suggestedMaterials: alaArt.suggestedMaterials,
        symbols: alaArt.symbols,
        colorPalette: alaArt.detalhesPlasticos.paletaCores,
        detalhesPlasticos: alaArt.detalhesPlasticos
      });
      alaCounter++;
    }

    // Velha Guarda da Escola no Setor Final
    const vgArt = EnredoArtisticInterpreter.buildVelhaGuarda(artCtx, lastBp);
    elements.push({
      id: `velha_guarda_${school.id}`,
      orderNumber: orderSeq++,
      type: 'velha_guarda',
      name: vgArt.name,
      categoryLabel: 'Velha Guarda',
      sectorNumber: lastSectorNum,
      sectorTitle: lastSector.title,
      personagemOuConceito: vgArt.personagemOuConceito,
      description: vgArt.defesaEnredo,
      defesaEnredo: vgArt.defesaEnredo,
      costumeDetails: vgArt.costumeDetails,
      highlightPeople: 'Patriarcas e Matriarcas da Velha Guarda',
      componentsCount: 30,
      isAllegoryOrTripod: false,
      colorPalette: vgArt.detalhesPlasticos.paletaCores,
      detalhesPlasticos: vgArt.detalhesPlasticos
    });

    // Última Alegoria (Carro da Apoteose)
    const apoteoseArt = EnredoArtisticInterpreter.buildAllegoryOrTripod(artCtx, lastBp, 'apoteose', alegoriasCount);
    elements.push({
      id: `alegoria_apoteose_${school.id}`,
      orderNumber: orderSeq++,
      type: 'apoteose',
      name: apoteoseArt.name,
      categoryLabel: `Última Alegoria (Carro ${alegoriasCount})`,
      sectorNumber: lastSectorNum,
      sectorTitle: lastSector.title,
      personagemOuConceito: apoteoseArt.personagemOuConceito,
      description: apoteoseArt.defesaEnredo,
      defesaEnredo: apoteoseArt.defesaEnredo,
      costumeDetails: apoteoseArt.costumeDetails,
      visualConcept: apoteoseArt.visualConcept,
      highlightPeople: apoteoseArt.highlightPeople,
      componentsCount: 40,
      isAllegoryOrTripod: true,
      suggestedMaterials: apoteoseArt.suggestedMaterials,
      symbols: apoteoseArt.symbols,
      colorPalette: apoteoseArt.detalhesPlasticos.paletaCores,
      detalhesPlasticos: apoteoseArt.detalhesPlasticos
    });

    // 3. FICHAS TÉCNICAS OFICIAIS CANÔNICAS (INTEGRADAS AO MOTOR ARTÍSTICO E AO SAMBA CONSAGRADO)
    const fichaBateria = this.generateFichaBateria(
      school,
      enredo,
      ritmistasCount,
      setores,
      bateriaArtForFicha?.percussionFlavor
    );
    const fichaSambaEnredo = this.generateFichaSambaEnredo(school, enredo, setores);
    const fichaComissaoFrente = this.generateFichaComissaoFrente(school, enredo, comissaoCount, s1, cdfArt);
    const casaisMSPB = this.generateFichaCasais(school, enredo, setores, casal1Art, casal2ArtForFicha);
    const justificativaEnredo = this.generateJustificativaEnredo(school, enredo, setores);
    const pesquisaBibliografica = this.generatePesquisaBibliografica(enredo);

    return {
      schoolId: school.id,
      schoolName: school.name,
      shortName: school.shortName,
      division,
      divisionLabel,
      enredoTitle: enredo.title,
      enredoTheme: enredo.themeType,
      synopsis: enredo.synopsis,
      carnavalesco: school.staff?.carnavalesco?.name || 'Comissão de Carnaval',
      presidente: 'Presidência da Agremiação',
      justificativaEnredo,
      pesquisaBibliografica,
      obrigatoriedades: {
        totalComponentes: componentesTotal,
        totalAlas: elements.filter(e => e.type === 'ala' || e.type === 'baianas' || e.type === 'passistas' || e.type === 'velha_guarda').length,
        totalAlegorias: elements.filter(e => e.type === 'abre_alas' || e.type === 'alegoria' || e.type === 'apoteose').length,
        totalTripes: elements.filter(e => e.type === 'tripe').length,
        ritmistasCount,
        baianasCount,
        comissaoDeFrenteCount: comissaoCount,
        componentesPorAla,
        casaisCount: division === 'especial' ? 4 : 3
      },
      setores,
      elements,
      fichaBateria,
      fichaSambaEnredo,
      fichaComissaoFrente,
      casaisMSPB,
      profissionaisEscola: {
        diretorCarnaval: 'Direção Executiva de Carnaval',
        diretorBarracao: 'Diretoria de Barracão & Produção',
        diretorHarmonia: school.staff?.harmonia?.name || 'Direção Geral de Harmonia',
        diretorEvolucao: 'Diretoria de Evolução na Pista',
        chefeCostura: 'Ateliê Central de Fantasias',
        chefeEscultura: 'Equipe de Escultura e Formas',
        chefeIluminacao: 'Equipe de Iluminação Cenográfica e LED'
      }
    };
  }

  private static getCategoryLabelForType(type: ParadeElementType, order: number): string {
    switch (type) {
      case 'comissao_frente': return 'Comissão de Frente';
      case 'casal_mspb': return 'Casal de MS e PB';
      case 'abre_alas': return 'Carro Abre-Alas';
      case 'alegoria': return 'Carro Alegórico';
      case 'tripe': return 'Tripé Cenográfico';
      case 'baianas': return 'Ala das Baianas';
      case 'bateria': return 'Ala da Bateria';
      case 'passistas': return 'Ala de Passistas';
      case 'velha_guarda': return 'Velha Guarda';
      case 'apoteose': return 'Última Alegoria';
      case 'musa_destaque_chao': return 'Destaque de Chão';
      default: return `Ala ${String(order).padStart(2, '0')}`;
    }
  }

  /**
   * Constrói a Ficha Técnica da Bateria (com 4 bossas conectadas à identidade sonora do enredo)
   */
  private static generateFichaBateria(
    school: School,
    enredo: Enredo,
    ritmistasCount: number,
    setores: ParadeSector[],
    percussionFlavor?: string
  ): FichaBateria {
    const mestreGeral = school.staff?.mestreBateria?.name || 'Mestre Comandante dos Tambores';
    const s1Clean = (setores[0]?.title || enredo.title).replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '').trim();
    const sMidClean = (setores[Math.floor(setores.length / 2)]?.title || 'clímax do enredo').replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '').trim();
    const sLastClean = (setores[setores.length - 1]?.title || 'apoteose').replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '').trim();

    return {
      mestreGeral,
      diretores: 'Diretoria de Tamborins, Caixas, Repiques, Agogôs, Cuícas e Marcações',
      totalRitmistas: ritmistasCount,
      instrumentos: {
        '1ª Marcação (Surdos de Resposta)': Math.round(ritmistasCount * 0.05),
        '2ª Marcação (Surdos de Centro)': Math.round(ritmistasCount * 0.05),
        '3ª Marcação (Surdos de Corte/Cortejo)': Math.round(ritmistasCount * 0.06),
        'Caixas de Guerra & Taróis': Math.round(ritmistasCount * 0.40),
        'Repiniques de Bossa': Math.round(ritmistasCount * 0.15),
        'Tamborins (Desenho Rítmico)': Math.round(ritmistasCount * 0.14),
        'Cuícas & Chocalhos': Math.round(ritmistasCount * 0.08),
        'Agogôs de Duas e Quatro Bocas': Math.round(ritmistasCount * 0.07)
      },
      particularidades: `A bateria de ${cleanSchoolName(school)} alinha sua pulsação ao enredo "${enredo.title}", executando ${percussionFlavor || 'convenções rítmicas tradicionais integradas à dramaturgia da sinopse'}. Quatro bossas cirúrgicas realçam os momentos de mistério, virada e apoteose diante dos julgadores.`,
      bossas: [
        {
          numero: 1,
          nome: `Bossa de Abertura — “${s1Clean}”`,
          trechoSamba: 'Abertura / Alusivo do samba-enredo: o chamado inaugural na avenida',
          sinal: 'Punhos cruzados no peito e gesto apontando para a frente da pista',
          defesa: 'Convenção rítmica inicial em uníssono dos repiques, seguida de ataque sincronizado dos surdos de 3ª e rufada envolvente das caixas, abrindo o cortejo com solenidade.'
        },
        {
          numero: 2,
          nome: 'Bossa do Refrão do Meio — Virada Dramática',
          trechoSamba: 'Refrão do meio (Bis): o giro narrativo que eleva a emoção da pista',
          sinal: 'Mão erguida em punho cerrado balançando no compasso do surdo-mor',
          defesa: 'Apagão rítmico dos surdos de 1ª e 2ª, sustentado pela levada contínua dos tamborins e caixas dobradas, culminando em crescente explosiva dos graves.'
        },
        {
          numero: 3,
          nome: `Bossa da Segunda Parte — “${sMidClean}”`,
          trechoSamba: 'Segunda parte do samba: desenho melódico sobre o clímax da história',
          sinal: 'Toque de baqueta no ar e sinal circular com o dedo indicador',
          defesa: `Diálogo percussivo entre agogôs, cuícas e tamborins inspirado em ${percussionFlavor || 'cadência de terreiro'}, destacando a riqueza poética da letra.`
        },
        {
          numero: 4,
          nome: `Bossa da Apoteose — “${sLastClean}”`,
          trechoSamba: 'Refrão Principal (Cabeça): o coro uníssono que levanta as arquibancadas',
          sinal: 'Mão no coração e gesto de explosão com ambas as mãos abertas',
          defesa: 'Parada cirúrgica de um compasso inteiro para que apenas o canto da escola ecoe na Sapucaí, seguida de resposta estrondosa de todos os naipes no tempo um.'
        }
      ]
    };
  }

  /**
   * Constrói a Ficha Técnica do Samba-Enredo.
   * Prioriza o Hino Oficial consagrado na Disputa de Samba-Enredo da escola; caso ainda não haja campeão,
   * compõe um samba completo e poético fundamentado na leitura artística do enredo e seus setores.
   */
  private static generateFichaSambaEnredo(school: School, enredo: Enredo, setores: ParadeSector[]): FichaSambaEnredo {
    const interprete = school.staff?.interprete?.name || 'Intérprete Oficial da Escola';
    const dispute = school.sambaDispute;

    // 1. Se a escola já consagrou o hino oficial na quadra, usa integralmente o samba campeão!
    if (dispute && dispute.stage === 'consagrado' && dispute.championFullLyrics) {
      const sections = dispute.championSections || [];
      const ctx = EnredoArtisticInterpreter.buildContext(school, enredo);
      const defenseFromSections = sections.map((sec) => {
        const sample = sec.lines.slice(0, 2).join(' / ');
        const originTag = sec.sourceLabel ? ` (${sec.sourceLabel})` : '';
        switch (sec.kind) {
          case 'abertura':
            return {
              versoOuEstrofe: sample,
              explicacao: `Alusivo oficial${originTag}: abre a narrativa apresentando o universo de "${ctx.coreSubject}" e convocando o canto da comunidade.`
            };
          case 'primeira_parte':
            return {
              versoOuEstrofe: sample,
              explicacao: `Primeira Parte${originTag}: traduz poeticamente os primeiros setores do roteiro, evocando as raízes, personagens e símbolos da pesquisa.`
            };
          case 'refrao_meio':
            return {
              versoOuEstrofe: sample,
              explicacao: `Refrão do Meio${originTag}: ponto de explosão intermediário desenhado para as convenções da bateria e virada dramática do desfile.`
            };
          case 'segunda_parte':
            return {
              versoOuEstrofe: sample,
              explicacao: `Segunda Parte${originTag}: conduz a narrativa do clímax até a apoteose, entrelaçando a estética dos setores finais com as cores do pavilhão.`
            };
          case 'refrao_principal':
          default:
            return {
              versoOuEstrofe: sample,
              explicacao: `Refrão Principal — Cabeça${originTag}: síntese arrebatadora do hino oficial consagrado na quadra de ${ctx.schoolName}.`
            };
        }
      });

      const composersList = (dispute.championComposers || 'Ala dos Compositores')
        .split(/[,&]/)
        .map((c) => c.trim())
        .filter(Boolean);

      return {
        compositores: composersList.length > 0 ? composersList : ['Ala dos Compositores Oficial'],
        interprete,
        letra: dispute.championFullLyrics,
        defesaLetra: defenseFromSections.length > 0
          ? defenseFromSections
          : [
              {
                versoOuEstrofe: dispute.championRefrain || enredo.title,
                explicacao: `Hino oficial eleito pela comunidade de ${cleanSchoolName(school)} para defender "${enredo.title}".`
              }
            ],
        defesaMelodia:
          dispute.championMelodicDirection ||
          `Obra consagrada nas eliminatórias da quadra de ${cleanSchoolName(school)}, equilibrando riqueza melódica, fidelidade poética ao roteiro e explosão de canto na passarela.`
      };
    }

    // 2. Caso ainda não tenha ocorrido a consagração na disputa, compõe uma obra original ancorada no tema, sinopse e setores
    const minimalScript: ParadeScript = {
      schoolId: school.id,
      schoolName: cleanSchoolName(school),
      shortName: school.shortName || cleanSchoolName(school),
      division: school.division,
      divisionLabel: school.division,
      enredoTitle: enredo.title,
      enredoTheme: enredo.themeType,
      synopsis: enredo.synopsis || '',
      carnavalesco: school.staff?.carnavalesco?.name || 'Carnavalesco',
      obrigatoriedades: {
        totalComponentes: 0,
        totalAlas: 0,
        totalAlegorias: 0,
        totalTripes: 0,
        ritmistasCount: 0,
        baianasCount: 0,
        comissaoDeFrenteCount: 0,
        componentesPorAla: 0,
        casaisCount: 0
      },
      setores,
      elements: []
    };
    const composed = OriginalSambaComposer.composeOriginalCandidate(
      school,
      enredo,
      minimalScript,
      0,
      0
    );

    return {
      compositores: [`Ala dos Compositores de ${cleanSchoolName(school)} (Obra Original de Referência)`],
      interprete,
      letra: composed.fullLyrics,
      defesaLetra: composed.verseDefense,
      defesaMelodia: composed.melodicDirection
    };
  }

  /**
   * Constrói a Ficha Técnica da Comissão de Frente em 4 Atos Coreográficos
   */
  private static generateFichaComissaoFrente(
    school: School,
    enredo: Enredo,
    comissaoCount: number,
    s1: ParadeSector,
    cdfArt?: ReturnType<typeof EnredoArtisticInterpreter.buildComissaoDeFrente>
  ): FichaComissaoFrente {
    const coreografo = school.staff?.coreografo?.name || 'Direção Cênica e Coreografia';
    if (cdfArt) {
      return {
        coreografo,
        nomeApresentacao: cdfArt.name.replace(/^Comissão de Frente:\s*/i, '').replace(/[“”"]/g, ''),
        elementoCenografico: cdfArt.elementoCenografico,
        totalComponentes: comissaoCount,
        sinopseAcao: cdfArt.defesaEnredo,
        atos: cdfArt.atos
      };
    }

    return {
      coreografo,
      nomeApresentacao: `O Despertar de ${enredo.title}`,
      elementoCenografico: 'Tripé Cênico de Efeitos Teatrais',
      totalComponentes: comissaoCount,
      sinopseAcao: `A comissão de frente introduz "${s1.title}" através de coreografia teatral em 4 atos diante das cabines julgadoras.`,
      atos: [
        { ato: 'Ato 1 — O Chamado Inaugural', descricao: 'Os intérpretes abrem o portal narrativo sob névoa cenográfica anunciando a essência do enredo.' },
        { ato: 'Ato 2 — A Revelação dos Personagens', descricao: 'Interação direta com o elemento cenográfico revelando figuras e símbolos da pesquisa.' },
        { ato: 'Ato 3 — A Metamorfose Cênica', descricao: 'Troca sincronizada de mantos revelando as cores da agremiação no ápice da coreografia.' },
        { ato: 'Ato 4 — Saudação às Cabines', descricao: 'Reverência final aos julgadores abrindo passagem para o 1º Casal de MS e PB.' }
      ]
    };
  }

  /**
   * Constrói a Ficha Técnica dos Casais de MS & PB
   */
  private static generateFichaCasais(
    school: School,
    enredo: Enredo,
    setores: ParadeSector[],
    casal1Art?: ReturnType<typeof EnredoArtisticInterpreter.buildCasalMSPB>,
    casal2Art?: ReturnType<typeof EnredoArtisticInterpreter.buildCasalMSPB> | null
  ): FichaCasalMSPB[] {
    const casal1Name = school.staff?.mestreSalaPortaBandeira?.name || 'Casal de Ouro';
    const parts = casal1Name.includes('&') ? casal1Name.split('&') : casal1Name.includes('e') ? casal1Name.split(' e ') : [casal1Name, 'Dama Soberana'];

    return [
      {
        numeroCasal: 1,
        mestreSala: parts[0]?.trim() || 'Mestre-Sala Oficial',
        portaBandeira: parts[1]?.trim() || 'Porta-Bandeira Oficial',
        fantasiaCasal: casal1Art?.fantasiaTitulo || `Soberanos do Manto de ${enredo.title}`,
        fantasiaGuardioes: casal1Art?.detalhesPlasticos.destaquesComposicoes || 'Guardiões do Pavilhão Ancestral',
        defesaDança: casal1Art?.defesaEnredo || `O 1º Casal conduz o pavilhão oficial de ${cleanSchoolName(school)} no Setor 1, unindo técnica clássica do bailado e reverência ao enredo.`
      },
      {
        numeroCasal: 2,
        mestreSala: '2º Mestre-Sala',
        portaBandeira: '2ª Porta-Bandeira',
        fantasiaCasal: casal2Art?.fantasiaTitulo || `Guardiões da Memória de ${setores[1]?.title.replace(/^\d+[ºªo]?\s*Setor\s*[-–—:]\s*/i, '').replace(/["“”]/g, '') || enredo.title}`,
        fantasiaGuardioes: casal2Art?.detalhesPlasticos.destaquesComposicoes || 'Sentinelas do Pavilhão',
        defesaDança: casal2Art?.defesaEnredo || `O 2º Casal atua no coração do desfile garantindo elegância, giros precisos e continuidade simbólica ao quesito.`
      }
    ];
  }

  /**
   * Constrói o texto formal e denso de Justificativa do Enredo para os jurados da LIESA
   */
  private static generateJustificativaEnredo(school: School, enredo: Enredo, setores: ParadeSector[]): string {
    return `O Grêmio Recreativo Escola de Samba ${cleanSchoolName(school)} apresenta, para o Carnaval Oficial, o enredo "${enredo.title}". 

Antes de detalhar o desdobramento cenográfico e figurinista desta obra, pedimos gentilmente ao egrégio corpo de julgadores que analise a nossa proposta a partir de uma leitura técnica, sensível e desprovida de pré-concepções. O Carnaval é, antes de tudo, linguagem artística e popular, construída com corpo, ritmo, narrativa e imagem. Quando a escola pisa a passarela, carrega símbolos que traduzem as lutas, a memória e a imaginação do povo brasileiro.

Com "${enredo.title}", a agremiação recusa fórmulas engessadas e adota uma narrativa dramatúrgica rigorosamente estruturada a partir da sinopse oficial. Dividido em ${setores.length} setores encadeados com organicidade poética, o desfile parte do berço de sua temática, mergulha nas transformações e conflitos que forjaram sua essência, e culmina em uma apoteose de afirmação identitária.

Cada ala, cada alegoria e cada personagem deste Livro Abre-Alas foi concebido como uma transposição visual direta de passagens da sinopse. A riqueza dos tecidos, a escolha cromática e os acabamentos de barracão dialogam diretamente com a pesquisa histórica e cultural empreendida pela nossa equipe. Defender este enredo na Marquês de Sapucaí é reafirmar o Carnaval como palco vivo de memória, beleza e transformação social.`;
  }

  /**
   * Constrói lista bibliográfica e documental para o Livro Abre-Alas
   */
  private static generatePesquisaBibliografica(enredo: Enredo): string[] {
    return [
      `Pesquisa de Campo e Coleta de Relatos Orais junto a mestres, griôs e comunidades tradicionais vinculadas ao tema "${enredo.title}".`,
      `Dossiês do Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN) e registros iconográficos da Biblioteca Nacional.`,
      `Artigos acadêmicos, teses e dissertações contemporâneas sobre as manifestações culturais e sociológicas abordadas na sinopse.`,
      `Acervos memorialistas, imprensa periódica e registros fotográficos do cancioneiro e da tradição popular brasileira.`
    ];
  }
}
