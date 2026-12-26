import { DivisionId, School } from '../types/carnaval';
import {
  AuthoredMelodyChoiceId,
  AuthoredSambaDecisionSelections,
  SambaLyricSection,
  SambaStyleProfile
} from '../types/sambaDispute';
import { DIVISION_REGULATIONS } from '../config/obrigatoriedadesConfig';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { ParadeScriptService } from './paradeScriptService';
import { VenueEconomyService } from './venueEconomyService';
import { CustomSambaDraft } from './customSambaService';

export type AiSambaCreativeMode =
  | 'fiel_ao_roteiro'
  | 'poetico_autoral'
  | 'explosao_quadra';

export interface AiSambaSuggestion {
  title: string;
  composers: string;
  profile: SambaStyleProfile;
  profileLabel: string;
  narrativeAngle: string;
  enredoConnectionNote: string;
  melodicDirection: string;
  juryNotes: string;
  recommendedDecisions: AuthoredSambaDecisionSelections;
  refrain: string;
  sections: SambaLyricSection[];
  fullLyrics: string;
}

export interface AiSambaSuggestionRequest {
  school: School;
  division?: DivisionId;
  creativeMode: AiSambaCreativeMode;
  enredoTitle: string;
  musicalFocus: string;
  melodyStyle: AuthoredMelodyChoiceId | 'auto';
  synopsisReference: string;
  scriptReference: string;
  avoidTitles?: string[];
}

export interface AiSambaSuggestionResponse {
  model: string;
  curationSummary: string;
  suggestions: AiSambaSuggestion[];
}

export class SambaAiSuggestionService {
  /**
   * Extrai automaticamente o tema, a sinopse e o roteiro oficial do enredo da escola
   * para alimentar o sistema de sugestões de IA de Samba-Enredo.
   */
  public static extractSchoolSambaContext(
    school: School,
    division?: DivisionId
  ): {
    enredoTitle: string;
    enredoThemeType: string;
    currentSynopsis: string;
    currentScriptSummary: string;
    previousTitles: string[];
  } {
    const enredo = school.currentEnredo;
    const enredoTitle = enredo?.title || '';
    const enredoThemeType = enredo?.themeType || 'Cultural';
    const currentSynopsis = enredo?.synopsis || '';

    let currentScriptSummary = '';
    if (enredo) {
      try {
        const script = ParadeScriptService.getOrGenerateParadeScript(
          school,
          division || school.division
        );
        const sectorLines = (script.setores || []).map(
          (s) =>
            `Setor ${s.sectorNumber}: ${s.title}${s.themeSynopsis ? ` — ${s.themeSynopsis}` : ''}`
        );
        const allegoryLines = (script.elements || [])
          .filter(
            (el) =>
              el.isAllegoryOrTripod || el.type === 'abre_alas' || el.type === 'alegoria'
          )
          .slice(0, 5)
          .map(
            (el) =>
              `Alegoria: ${el.name}${el.visualConcept ? ` (${el.visualConcept})` : ''}`
          );

        currentScriptSummary = [...sectorLines, ...allegoryLines].join('\n');
      } catch {
        currentScriptSummary = '';
      }
    }

    const previousTitles = Array.from(
      new Set(
        [
          ...(school.sambaEnredoHistory || []).map((h) => h.titleLabel),
          ...(school.sambaDispute?.entries || [])
            .map((e) => e.title || '')
            .filter(Boolean)
        ].filter(Boolean)
      )
    );

    return {
      enredoTitle,
      enredoThemeType,
      currentSynopsis,
      currentScriptSummary,
      previousTitles
    };
  }

  /**
   * Chama o endpoint server-side `/api/samba/sugerir-ia` (Gemini Interactions API).
   * Propaga erros reais do servidor sem mascarar com gerações falsas.
   */
  public static async requestAiSambaSuggestions(
    params: AiSambaSuggestionRequest
  ): Promise<AiSambaSuggestionResponse> {
    const effectiveDivision = params.division || params.school.division;
    const reg = DIVISION_REGULATIONS[effectiveDivision];
    const venue = VenueEconomyService.getVenueProfile(effectiveDivision);

    const response = await fetch('/api/samba/sugerir-ia', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        schoolName: cleanSchoolName(params.school),
        division: effectiveDivision,
        divisionLabel: reg?.divisionLabel || effectiveDivision,
        venueName: venue.fullName,
        neighborhood: params.school.neighborhood || '',
        colors: params.school.colors || [],
        interpreteName: params.school.staff?.interprete?.name || 'Intérprete Oficial',
        mestreBateriaName: params.school.staff?.mestreBateria?.name || 'Mestre de Bateria',
        creativeMode: params.creativeMode,
        enredoTitle: params.enredoTitle,
        enredoThemeType: params.school.currentEnredo?.themeType || 'Cultural',
        musicalFocus: params.musicalFocus,
        melodyStyle: params.melodyStyle,
        synopsisReference: params.synopsisReference,
        scriptReference: params.scriptReference,
        avoidTitles: params.avoidTitles || []
      })
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.error || `Falha ao gerar sugestões de samba-enredo com IA (HTTP ${response.status}).`
      );
    }

    if (!data || !Array.isArray(data.suggestions) || data.suggestions.length === 0) {
      throw new Error('A IA não retornou sugestões válidas de samba-enredo. Tente novamente.');
    }

    return data as AiSambaSuggestionResponse;
  }

  /**
   * Converte uma sugestão de Samba-Enredo da IA (com eventuais edições do jogador)
   * em um `CustomSambaDraft` pronto para oficialização direta, inscrição nas eliminatórias
   * ou refinamento no Estúdio Manual.
   */
  public static buildCustomSambaDraftFromSuggestion(
    school: School,
    suggestion: AiSambaSuggestion,
    overrides?: {
      titleLabel?: string;
      composers?: string;
      freeLyrics?: string;
    }
  ): CustomSambaDraft {
    const schoolName = cleanSchoolName(school);
    const formattedFromSections = (suggestion.sections || [])
      .map((sec) => (sec.lines || []).join('\n'))
      .filter(Boolean)
      .join('\n\n');

    const freeLyrics = (
      overrides?.freeLyrics ??
      suggestion.fullLyrics ??
      formattedFromSections
    ).trim();

    return {
      titleLabel:
        (overrides?.titleLabel ?? suggestion.title ?? '').trim() ||
        `Samba-Enredo IA · ${schoolName}`,
      composers:
        (overrides?.composers ?? suggestion.composers ?? '').trim() ||
        `Curadoria Musical IA · ${schoolName}`,
      freeLyrics,
      decisions: suggestion.recommendedDecisions || {
        melody: 'cadencia_classica',
        tempo: 'andamento_equilibrado',
        enredoApproach: 'enredo_cirurgico'
      }
    };
  }
}
