import { DivisionId, Enredo, EnredoThemeType, School } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';
import { ParadeScript, ParadeScriptService, ParadeSector } from './paradeScriptService';
import { VenueEconomyService } from './venueEconomyService';

export type AiEnredoCreativeMode =
  | 'explorar_do_zero'
  | 'evoluir_sinopse_roteiro'
  | 'surpresa_autoral';

export interface AiEnredoSectorSuggestion {
  sectorNumber: number;
  title: string;
  narrativeStage: 'abertura' | 'desenvolvimento' | 'encerramento';
  summary: string;
  visualHighlight: string;
}

export interface AiEnredoVisualPlan {
  comissaoDeFrente: string;
  abreAlas: string;
  alegoriasPrincipais: string[];
  bateriaConcept: string;
  colorPalette: string[];
}

export interface AiEnredoSuggestion {
  title: string;
  subTitle: string;
  themeType: EnredoThemeType;
  creativePitch: string;
  connectionToInput: string;
  synopsis: string;
  justificativa: string;
  qualityBoost: number;
  juryRiskLevel: 'baixo' | 'medio' | 'alto';
  juryRiskNote: string;
  setores: AiEnredoSectorSuggestion[];
  visualPlan: AiEnredoVisualPlan;
}

export interface AiEnredoSuggestionRequest {
  school: School;
  division?: DivisionId;
  creativeMode: AiEnredoCreativeMode;
  themeInput: string;
  preferredGenre: EnredoThemeType | 'auto';
  synopsisReference: string;
  scriptReference: string;
  avoidTitles?: string[];
}

export interface AiEnredoSuggestionResponse {
  model: string;
  curationSummary: string;
  suggestions: AiEnredoSuggestion[];
}

const getDivisionCostBase = (division: DivisionId): number => {
  switch (division) {
    case 'especial':
      return 190000;
    case 'ouro':
      return 115000;
    case 'prata':
      return 58000;
    case 'bronze':
      return 34000;
    default:
      return 20000;
  }
};

export class EnredoAiSuggestionService {
  /**
   * Extrai automaticamente o contexto atual da escola (tema, sinopse e roteiro resumido)
   * para alimentar o gerador de sugestões com IA.
   */
  public static extractSchoolReferenceContext(school: School, division?: DivisionId): {
    currentTheme: string;
    currentGenre: EnredoThemeType | 'auto';
    currentSynopsis: string;
    currentScriptSummary: string;
    previousTitles: string[];
  } {
    const enredo = school.currentEnredo;
    const currentTheme = enredo?.title || '';
    const currentGenre: EnredoThemeType | 'auto' = enredo?.themeType || 'auto';
    const currentSynopsis = enredo?.synopsis || '';

    let currentScriptSummary = '';
    if (enredo) {
      try {
        const script = ParadeScriptService.getOrGenerateParadeScript(school, division || school.division);
        const sectorLines = (script.setores || []).map(
          (s) => `Setor ${s.sectorNumber}: ${s.title}${s.themeSynopsis ? ` — ${s.themeSynopsis}` : ''}`
        );
        const allegoryLines = (script.elements || [])
          .filter((el) => el.isAllegoryOrTripod || el.type === 'abre_alas' || el.type === 'alegoria')
          .slice(0, 5)
          .map((el) => `Alegoria: ${el.name}${el.visualConcept ? ` (${el.visualConcept})` : ''}`);

        currentScriptSummary = [...sectorLines, ...allegoryLines].join('\n');
      } catch {
        currentScriptSummary = '';
      }
    }

    const previousTitles = Array.from(
      new Set(
        [
          ...(school.sambaEnredoHistory || []).map((h) => h.enredoTitle),
          ...(school.currentEnredo?.title ? [school.currentEnredo.title] : [])
        ].filter(Boolean)
      )
    );

    return {
      currentTheme,
      currentGenre,
      currentSynopsis,
      currentScriptSummary,
      previousTitles
    };
  }

  /**
   * Calcula o custo proporcional à divisão para adotar uma sugestão de enredo da IA.
   */
  public static computeProposalCost(division: DivisionId, qualityBoost: number): number {
    const base = getDivisionCostBase(division);
    const boostFactor = 1 + Math.max(0, qualityBoost - 10) * 0.08;
    return Math.round((base * boostFactor) / 1000) * 1000;
  }

  /**
   * Chama o endpoint server-side `/api/enredo/sugerir-ia` (Gemini Interactions API).
   * Propaga erros reais do servidor sem mascarar com dados simulados.
   */
  public static async requestAiSuggestions(
    params: AiEnredoSuggestionRequest
  ): Promise<AiEnredoSuggestionResponse> {
    const effectiveDivision = params.division || params.school.division;
    const reg = DIVISION_REGULATIONS[effectiveDivision];
    const venue = VenueEconomyService.getVenueProfile(effectiveDivision);

    const response = await fetch('/api/enredo/sugerir-ia', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        schoolName: cleanSchoolName(params.school),
        division: effectiveDivision,
        divisionLabel: reg?.divisionLabel || effectiveDivision,
        venueName: venue.fullName,
        neighborhood: params.school.neighborhood || '',
        colors: params.school.colors || [],
        carnavalescoName: params.school.staff?.carnavalesco?.name || 'Comissão de Carnaval',
        creativeMode: params.creativeMode,
        themeInput: params.themeInput,
        preferredGenre: params.preferredGenre,
        synopsisReference: params.synopsisReference,
        scriptReference: params.scriptReference,
        avoidTitles: params.avoidTitles || []
      })
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.error || `Falha ao gerar sugestões de enredo com IA (HTTP ${response.status}).`
      );
    }

    if (!data || !Array.isArray(data.suggestions) || data.suggestions.length === 0) {
      throw new Error('A IA não retornou sugestões válidas de enredo. Tente novamente.');
    }

    return data as AiEnredoSuggestionResponse;
  }

  /**
   * Converte uma sugestão aprovada da IA em um objeto `Enredo` oficial e em um `ParadeScript`
   * sincronizado com os setores e conceitos plásticos da proposta (pronto para Livro Abre-Alas,
   * Alegorias 3D e Composição Original de Samba-Enredo).
   */
  public static buildEnredoAndScriptFromSuggestion(
    school: School,
    suggestion: AiEnredoSuggestion,
    editedSynopsis: string,
    division?: DivisionId
  ): { enredo: Enredo; script: ParadeScript } {
    const effectiveDiv = division || school.division;
    const clampedBoost = Math.max(10, Math.min(15, Math.round(suggestion.qualityBoost || 12)));
    const cost = this.computeProposalCost(effectiveDiv, clampedBoost);
    const finalSynopsis = editedSynopsis.trim() || suggestion.synopsis;

    const enredo: Enredo = {
      id: `enr_ai_${Date.now()}`,
      title: suggestion.title.trim(),
      themeType: suggestion.themeType,
      synopsis: finalSynopsis,
      qualityBoost: clampedBoost,
      cost,
      proponent: 'Curadoria de Enredo · IA',
      isSponsored: false
    };

    // Gera a estrutura oficial completa respeitando obrigatoriedades da divisão
    const tempSchool: School = {
      ...school,
      currentEnredo: enredo,
      customParadeScript: undefined
    };
    ParadeScriptService.clearCache(school.id);
    const baseScript = ParadeScriptService.getOrGenerateParadeScript(tempSchool, effectiveDiv);

    // Injeta os setores e conceitos visuais da sugestão da IA no roteiro oficial
    const aiSectors: ParadeSector[] =
      suggestion.setores && suggestion.setores.length > 0
        ? suggestion.setores.map((s, idx) => ({
            sectorNumber: s.sectorNumber || idx + 1,
            title: s.title,
            themeSynopsis: s.summary,
            resumoConceitual: `${s.summary} Destaque visual: ${s.visualHighlight}`,
            narrativeStage: s.narrativeStage || (idx === 0 ? 'abertura' : idx === suggestion.setores.length - 1 ? 'encerramento' : 'desenvolvimento'),
            sourceOrigin: 'sugestao_criativa',
            sourceExcerpt: s.visualHighlight
          }))
        : baseScript.setores;

    let alegoriaCursor = 0;
    const enrichedElements = baseScript.elements.map((el) => {
      const matchedSector = aiSectors[Math.min(Math.max(0, el.sectorNumber - 1), aiSectors.length - 1)];
      const sectorTitle = matchedSector ? matchedSector.title : el.sectorTitle;

      if (el.type === 'comissao_frente' && suggestion.visualPlan?.comissaoDeFrente) {
        return {
          ...el,
          sectorTitle,
          description: suggestion.visualPlan.comissaoDeFrente,
          visualConcept: suggestion.visualPlan.comissaoDeFrente,
          colorPalette: suggestion.visualPlan.colorPalette || el.colorPalette,
          sourceOrigin: 'sugestao_criativa' as const
        };
      }

      if (el.type === 'abre_alas' && suggestion.visualPlan?.abreAlas) {
        return {
          ...el,
          sectorTitle,
          description: suggestion.visualPlan.abreAlas,
          visualConcept: suggestion.visualPlan.abreAlas,
          colorPalette: suggestion.visualPlan.colorPalette || el.colorPalette,
          sourceOrigin: 'sugestao_criativa' as const
        };
      }

      if (el.type === 'bateria' && suggestion.visualPlan?.bateriaConcept) {
        return {
          ...el,
          sectorTitle,
          description: suggestion.visualPlan.bateriaConcept,
          costumeDetails: suggestion.visualPlan.bateriaConcept,
          colorPalette: suggestion.visualPlan.colorPalette || el.colorPalette,
          sourceOrigin: 'sugestao_criativa' as const
        };
      }

      if (el.type === 'alegoria' && suggestion.visualPlan?.alegoriasPrincipais?.length) {
        const concept = suggestion.visualPlan.alegoriasPrincipais[alegoriaCursor % suggestion.visualPlan.alegoriasPrincipais.length];
        alegoriaCursor += 1;
        return {
          ...el,
          sectorTitle,
          description: concept,
          visualConcept: concept,
          colorPalette: suggestion.visualPlan.colorPalette || el.colorPalette,
          sourceOrigin: 'sugestao_criativa' as const
        };
      }

      return {
        ...el,
        sectorTitle
      };
    });

    const synchronizedScript: ParadeScript = {
      ...baseScript,
      enredoTitle: enredo.title,
      enredoTheme: enredo.themeType,
      synopsis: enredo.synopsis,
      justificativaEnredo: suggestion.justificativa || baseScript.justificativaEnredo,
      setores: aiSectors,
      elements: enrichedElements,
      generationMode: 'ia',
      aiAvailable: true,
      status: 'confirmado',
      updatedAt: new Date().toISOString(),
      confirmedAt: new Date().toISOString()
    };

    return { enredo, script: synchronizedScript };
  }
}
