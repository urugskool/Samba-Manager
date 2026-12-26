import { DivisionId, School } from '../types/carnaval';
import {
  DIVISION_REGULATIONS,
  generateDefaultParadeComposition
} from '../config/obrigatoriedadesConfig';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import {
  BarracaoElementProduction,
  FichaBateria,
  FichaCasalMSPB,
  FichaComissaoFrente,
  ParadeScript,
  ParadeScriptElement,
  ParadeScriptService,
  ParadeSector
} from './paradeScriptService';
import { VenueEconomyService } from './venueEconomyService';

export type AiRoteiroCreativeMode =
  | 'narrativa_imersiva'
  | 'epico_monumental'
  | 'raiz_comunidade';

export interface AiRoteiroPaletteItem {
  hex: string;
  name: string;
}

export interface AiRoteiroSectorSuggestion {
  sectorNumber: number;
  title: string;
  narrativeStage: 'abertura' | 'desenvolvimento' | 'encerramento';
  themeSynopsis: string;
  resumoConceitual: string;
  atmosphereNote: string;
}

export interface AiRoteiroAllegorySuggestion {
  sectorNumber: number;
  name: string;
  defesaEnredo: string;
  esculturas: string;
  chassiOuModulos: string;
  aderecos: string;
  iluminacaoEEfeitos: string;
  destaquesComposicoes: string;
  significadoSimbolico: string;
}

export interface AiRoteiroAlaSuggestion {
  sectorNumber: number;
  name: string;
  defesaEnredo: string;
  estruturaFantasia: string;
  aderecos: string;
  significadoSimbolico: string;
}

export interface AiRoteiroSuggestion {
  conceptTitle: string;
  aestheticStyle: string;
  editorialPitch: string;
  justificativaEnredo: string;
  colorPalette: AiRoteiroPaletteItem[];
  pesquisaBibliografica: string[];
  setores: AiRoteiroSectorSuggestion[];
  comissaoDeFrente: {
    nomeApresentacao: string;
    elementoCenografico: string;
    sinopseAcao: string;
    atos: { ato: string; descricao: string }[];
  };
  casalMspb: {
    fantasiaCasal: string;
    fantasiaGuardioes: string;
    defesaDanca: string;
  };
  abreAlas: AiRoteiroAllegorySuggestion;
  alegorias: AiRoteiroAllegorySuggestion[];
  alasDestaque: AiRoteiroAlaSuggestion[];
  baianasConcept: {
    name: string;
    defesaEnredo: string;
    estruturaFantasia: string;
    significadoSimbolico: string;
  };
  bateriaConcept: {
    name: string;
    fantasiaRitmistas: string;
    particularidades: string;
    bossas: {
      numero: number;
      nome: string;
      trechoSamba: string;
      sinal: string;
      defesa: string;
    }[];
  };
  velhaGuardaConcept: {
    name: string;
    defesaEnredo: string;
    estruturaFantasia: string;
  };
}

export interface AiRoteiroSuggestionRequest {
  school: School;
  division?: DivisionId;
  creativeMode: AiRoteiroCreativeMode;
  enredoTitle: string;
  artisticDirective: string;
  synopsisReference: string;
  sambaLyricsReference: string;
  avoidConcepts?: string[];
}

export interface AiRoteiroSuggestionResponse {
  model: string;
  curationSummary: string;
  suggestions: AiRoteiroSuggestion[];
}

export class RoteiroAiSuggestionService {
  /**
   * Extrai automaticamente Enredo, Sinopse, Samba-Enredo (se houver) e limites regulamentares
   * da divisão para alimentar o gerador de Livro Abre-Alas com IA.
   */
  public static extractSchoolRoteiroContext(
    school: School,
    division?: DivisionId
  ): {
    enredoTitle: string;
    enredoThemeType: string;
    currentSynopsis: string;
    currentSambaLyrics: string;
    regulationSummary: {
      governingBody: string;
      divisionLabel: string;
      venueName: string;
      alegoriasCount: number;
      tripesCount: number;
      alasCount: number;
      comissaoDeFrenteCount: number;
      baianasCount: number;
      ritmistasCount: number;
    };
  } {
    const effectiveDiv = division || school.division;
    const reg = DIVISION_REGULATIONS[effectiveDiv];
    const venue = VenueEconomyService.getVenueProfile(effectiveDiv);
    const comp = school.paradeComposition || generateDefaultParadeComposition(school);

    const sambaLyrics =
      school.sambaDispute?.championFullLyrics ||
      (school.sambaDispute?.championSections || [])
        .map((s) => s.lines.join('\n'))
        .join('\n\n') ||
      school.sambaEnredoHistory?.[0]?.lyrics ||
      '';

    return {
      enredoTitle: school.currentEnredo?.title || '',
      enredoThemeType: school.currentEnredo?.themeType || 'Cultural',
      currentSynopsis: school.currentEnredo?.synopsis || '',
      currentSambaLyrics: sambaLyrics.trim(),
      regulationSummary: {
        governingBody: reg?.governingBody || 'LIESA',
        divisionLabel: reg?.divisionLabel || effectiveDiv,
        venueName: venue.fullName,
        alegoriasCount: Math.max(2, comp.alegorias || reg?.rules?.alegorias?.min || 4),
        tripesCount: comp.tripes ?? reg?.rules?.tripes?.max ?? 0,
        alasCount: Math.max(8, Math.round((comp.componentes || 1200) / Math.max(25, comp.componentesPorAla || 40)) - 3),
        comissaoDeFrenteCount: comp.comissaoDeFrente || reg?.rules?.comissaoDeFrente?.min || 12,
        baianasCount: comp.baianas || reg?.rules?.baianas?.min || 40,
        ritmistasCount: comp.ritmistas || reg?.rules?.ritmistas?.min || 180
      }
    };
  }

  /**
   * Chama o endpoint server-side `/api/roteiro/sugerir-ia` (Gemini Interactions API).
   * Propaga erros reais do servidor sem mascarar falhas com conteúdo simulado.
   */
  public static async requestAiRoteiroSuggestions(
    params: AiRoteiroSuggestionRequest
  ): Promise<AiRoteiroSuggestionResponse> {
    const effectiveDiv = params.division || params.school.division;
    const ctx = this.extractSchoolRoteiroContext(params.school, effectiveDiv);

    const response = await fetch('/api/roteiro/sugerir-ia', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        schoolName: cleanSchoolName(params.school),
        division: effectiveDiv,
        divisionLabel: ctx.regulationSummary.divisionLabel,
        governingBody: ctx.regulationSummary.governingBody,
        venueName: ctx.regulationSummary.venueName,
        neighborhood: params.school.neighborhood || '',
        colors: [params.school.colors?.primary, params.school.colors?.secondary].filter(Boolean),
        carnavalescoName: params.school.staff?.carnavalesco?.name || 'Comissão de Carnaval',
        coreografoName: params.school.staff?.coreografo?.name || 'Coreógrafo Oficial',
        mestreBateriaName: params.school.staff?.mestreBateria?.name || 'Mestre de Bateria',
        interpreteName: params.school.staff?.interprete?.name || 'Intérprete Oficial',
        casalName:
          params.school.staff?.mestreSalaPortaBandeira?.name ||
          '1º Casal de Mestre-Sala e Porta-Bandeira',
        creativeMode: params.creativeMode,
        enredoTitle: params.enredoTitle,
        enredoThemeType: params.school.currentEnredo?.themeType || 'Cultural',
        artisticDirective: params.artisticDirective,
        synopsisReference: params.synopsisReference,
        sambaLyricsReference: params.sambaLyricsReference,
        regulationLimits: {
          alegoriasCount: ctx.regulationSummary.alegoriasCount,
          tripesCount: ctx.regulationSummary.tripesCount,
          alasCount: ctx.regulationSummary.alasCount,
          comissaoDeFrenteCount: ctx.regulationSummary.comissaoDeFrenteCount,
          baianasCount: ctx.regulationSummary.baianasCount,
          ritmistasCount: ctx.regulationSummary.ritmistasCount
        },
        avoidConcepts: params.avoidConcepts || []
      })
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.error || `Falha ao gerar sugestões de roteiro com IA (HTTP ${response.status}).`
      );
    }

    if (!data || !Array.isArray(data.suggestions) || data.suggestions.length === 0) {
      throw new Error('A IA não retornou propostas válidas de roteiro. Tente novamente.');
    }

    return data as AiRoteiroSuggestionResponse;
  }

  /**
   * Converte uma proposta aprovada da IA em um `ParadeScript` completo, regulamentado
   * e pronto para o Livro Abre-Alas, Barracão e Alegorias 3D — preservando custos/prazos
   * já salvos no Barracão quando houver um roteiro anterior.
   */
  public static buildParadeScriptFromAiSuggestion(
    school: School,
    suggestion: AiRoteiroSuggestion,
    overrides?: {
      justificativaEnredo?: string;
      status?: 'rascunho' | 'confirmado';
    },
    division?: DivisionId
  ): ParadeScript {
    const effectiveDiv = division || school.division;

    // Preserva dados de produção do Barracão (custos, prazos, status) se já existirem
    const existingProdByTypeOrder = new Map<string, BarracaoElementProduction>();
    if (school.customParadeScript?.elements) {
      school.customParadeScript.elements.forEach((el: ParadeScriptElement) => {
        if (el.barracaoProduction) {
          existingProdByTypeOrder.set(`${el.type}_${el.orderNumber}`, el.barracaoProduction);
        }
      });
    }

    // Gera o esqueleto regulamentar oficial para a divisão
    const tempSchool: School = {
      ...school,
      customParadeScript: undefined
    };
    ParadeScriptService.clearCache(school.id);
    const baseScript = ParadeScriptService.getOrGenerateParadeScript(tempSchool, effectiveDiv);

    const paletteHexes = (suggestion.colorPalette || [])
      .map((c) => c.hex)
      .filter((h) => /^#[0-9a-fA-F]{3,8}$/.test(h));
    const paletteNames = (suggestion.colorPalette || []).map((c) => c.name).filter(Boolean);

    // 1. Setores dramatúrgicos completos
    const aiSectors: ParadeSector[] =
      suggestion.setores && suggestion.setores.length > 0
        ? suggestion.setores.map((sec, idx) => ({
            sectorNumber: sec.sectorNumber || idx + 1,
            title: sec.title,
            themeSynopsis: sec.themeSynopsis,
            resumoConceitual: sec.atmosphereNote
              ? `${sec.resumoConceitual} Atmosfera na pista: ${sec.atmosphereNote}`
              : sec.resumoConceitual,
            narrativeStage:
              sec.narrativeStage ||
              (idx === 0
                ? 'abertura'
                : idx === suggestion.setores.length - 1
                ? 'encerramento'
                : 'desenvolvimento'),
            sourceOrigin: 'sugestao_criativa',
            sourceExcerpt: sec.atmosphereNote || sec.themeSynopsis
          }))
        : baseScript.setores;

    // 2. Elementos do cortejo enriquecidos mantendo conformidade regulamentar
    let alegoriaIdx = 0;
    let alaIdx = 0;
    let casalIdx = 0;

    const enrichedElements: ParadeScriptElement[] = baseScript.elements.map((el) => {
      const matchedSector =
        aiSectors[Math.min(Math.max(0, (el.sectorNumber || 1) - 1), aiSectors.length - 1)];
      const sectorTitle = matchedSector ? matchedSector.title : el.sectorTitle;
      const preservedProd =
        existingProdByTypeOrder.get(`${el.type}_${el.orderNumber}`) || el.barracaoProduction;

      // Comissão de Frente
      if (el.type === 'comissao_frente' && suggestion.comissaoDeFrente) {
        const cf = suggestion.comissaoDeFrente;
        return {
          ...el,
          name: cf.nomeApresentacao || el.name,
          sectorTitle,
          description: cf.sinopseAcao,
          defesaEnredo: cf.sinopseAcao,
          visualConcept: `${cf.elementoCenografico} — ${cf.sinopseAcao}`,
          choreographyIdea: cf.atos.map((a) => `${a.ato}: ${a.descricao}`).join(' | '),
          costumeDetails: cf.elementoCenografico,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            estruturaFantasia: cf.elementoCenografico,
            iluminacaoEEfeitos: cf.atos[2]?.descricao || el.detalhesPlasticos?.iluminacaoEEfeitos,
            significadoSimbolico: cf.sinopseAcao
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // 1º Casal MSPB
      if (el.type === 'casal_mspb' && suggestion.casalMspb) {
        casalIdx += 1;
        if (casalIdx === 1) {
          const cm = suggestion.casalMspb;
          return {
            ...el,
            sectorTitle,
            description: cm.defesaDanca,
            defesaEnredo: cm.defesaDanca,
            costumeDetails: cm.fantasiaCasal,
            colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
            detalhesPlasticos: {
              ...el.detalhesPlasticos,
              paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
              estruturaFantasia: cm.fantasiaCasal,
              destaquesComposicoes: cm.fantasiaGuardioes,
              significadoSimbolico: cm.defesaDanca
            },
            sourceOrigin: 'sugestao_criativa',
            sourceReference: suggestion.conceptTitle,
            reviewStatus: 'aceito',
            barracaoProduction: preservedProd
          };
        }
      }

      // Carro Abre-Alas
      if (el.type === 'abre_alas' && suggestion.abreAlas) {
        const aa = suggestion.abreAlas;
        return {
          ...el,
          name: aa.name || el.name,
          sectorNumber: 1,
          sectorTitle: aiSectors[0]?.title || sectorTitle,
          description: aa.defesaEnredo,
          defesaEnredo: aa.defesaEnredo,
          visualConcept: `${aa.esculturas} ${aa.iluminacaoEEfeitos}`.trim(),
          costumeDetails: aa.chassiOuModulos,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            esculturas: aa.esculturas,
            chassiOuModulos: aa.chassiOuModulos,
            aderecos: aa.aderecos,
            iluminacaoEEfeitos: aa.iluminacaoEEfeitos,
            destaquesComposicoes: aa.destaquesComposicoes,
            significadoSimbolico: aa.significadoSimbolico
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // Alegorias / Apoteose
      if ((el.type === 'alegoria' || el.type === 'apoteose') && suggestion.alegorias?.length) {
        const alg = suggestion.alegorias[alegoriaIdx % suggestion.alegorias.length];
        alegoriaIdx += 1;
        const targetSector =
          aiSectors.find((s) => s.sectorNumber === alg.sectorNumber) || matchedSector;
        return {
          ...el,
          name: alg.name || el.name,
          sectorNumber: targetSector?.sectorNumber || el.sectorNumber,
          sectorTitle: targetSector?.title || sectorTitle,
          description: alg.defesaEnredo,
          defesaEnredo: alg.defesaEnredo,
          visualConcept: `${alg.esculturas} ${alg.iluminacaoEEfeitos}`.trim(),
          costumeDetails: alg.chassiOuModulos,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            esculturas: alg.esculturas,
            chassiOuModulos: alg.chassiOuModulos,
            aderecos: alg.aderecos,
            iluminacaoEEfeitos: alg.iluminacaoEEfeitos,
            destaquesComposicoes: alg.destaquesComposicoes,
            significadoSimbolico: alg.significadoSimbolico
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // Baianas
      if (el.type === 'baianas' && suggestion.baianasConcept) {
        const b = suggestion.baianasConcept;
        return {
          ...el,
          name: b.name || el.name,
          sectorTitle,
          description: b.defesaEnredo,
          defesaEnredo: b.defesaEnredo,
          costumeDetails: b.estruturaFantasia,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            estruturaFantasia: b.estruturaFantasia,
            significadoSimbolico: b.significadoSimbolico
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // Bateria
      if (el.type === 'bateria' && suggestion.bateriaConcept) {
        const bat = suggestion.bateriaConcept;
        return {
          ...el,
          name: bat.name || el.name,
          sectorTitle,
          description: bat.particularidades,
          defesaEnredo: bat.particularidades,
          costumeDetails: bat.fantasiaRitmistas,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            estruturaFantasia: bat.fantasiaRitmistas,
            significadoSimbolico: bat.particularidades
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // Velha Guarda
      if (el.type === 'velha_guarda' && suggestion.velhaGuardaConcept) {
        const vg = suggestion.velhaGuardaConcept;
        return {
          ...el,
          name: vg.name || el.name,
          sectorTitle,
          description: vg.defesaEnredo,
          defesaEnredo: vg.defesaEnredo,
          costumeDetails: vg.estruturaFantasia,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            estruturaFantasia: vg.estruturaFantasia,
            significadoSimbolico: vg.defesaEnredo
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      // Alas Temáticas
      if (el.type === 'ala' && suggestion.alasDestaque?.length) {
        const matchingSectorAlas = suggestion.alasDestaque.filter(
          (a) => a.sectorNumber === el.sectorNumber
        );
        const pool = matchingSectorAlas.length > 0 ? matchingSectorAlas : suggestion.alasDestaque;
        const alaData = pool[alaIdx % pool.length];
        alaIdx += 1;
        return {
          ...el,
          name: alaIdx <= suggestion.alasDestaque.length ? alaData.name : `${alaData.name} (${el.orderNumber})`,
          sectorTitle,
          description: alaData.defesaEnredo,
          defesaEnredo: alaData.defesaEnredo,
          costumeDetails: `${alaData.estruturaFantasia} Adereços: ${alaData.aderecos}`,
          colorPalette: paletteNames.length ? paletteNames : el.colorPalette,
          detalhesPlasticos: {
            ...el.detalhesPlasticos,
            paletaCores: paletteHexes.length ? paletteHexes : el.detalhesPlasticos?.paletaCores,
            estruturaFantasia: alaData.estruturaFantasia,
            aderecos: alaData.aderecos,
            significadoSimbolico: alaData.significadoSimbolico
          },
          sourceOrigin: 'sugestao_criativa',
          sourceReference: suggestion.conceptTitle,
          reviewStatus: 'aceito',
          barracaoProduction: preservedProd
        };
      }

      return {
        ...el,
        sectorTitle,
        barracaoProduction: preservedProd
      };
    });

    // 3. Fichas Técnicas Oficiais do Livro Abre-Alas
    const fichaComissaoFrente: FichaComissaoFrente | undefined = suggestion.comissaoDeFrente
      ? {
          coreografo:
            school.staff?.coreografo?.name ||
            baseScript.fichaComissaoFrente?.coreografo ||
            'Coreógrafo Oficial',
          nomeApresentacao: suggestion.comissaoDeFrente.nomeApresentacao,
          elementoCenografico: suggestion.comissaoDeFrente.elementoCenografico,
          totalComponentes: baseScript.obrigatoriedades.comissaoDeFrenteCount,
          sinopseAcao: suggestion.comissaoDeFrente.sinopseAcao,
          atos: suggestion.comissaoDeFrente.atos || []
        }
      : baseScript.fichaComissaoFrente;

    const casaisMSPB: FichaCasalMSPB[] | undefined =
      baseScript.casaisMSPB && suggestion.casalMspb
        ? baseScript.casaisMSPB.map((casal, idx) =>
            idx === 0
              ? {
                  ...casal,
                  fantasiaCasal: suggestion.casalMspb.fantasiaCasal,
                  fantasiaGuardioes: suggestion.casalMspb.fantasiaGuardioes,
                  defesaDança: suggestion.casalMspb.defesaDanca
                }
              : casal
          )
        : baseScript.casaisMSPB;

    const fichaBateria: FichaBateria | undefined =
      baseScript.fichaBateria && suggestion.bateriaConcept
        ? {
            ...baseScript.fichaBateria,
            particularidades: suggestion.bateriaConcept.particularidades,
            bossas:
              suggestion.bateriaConcept.bossas?.length > 0
                ? suggestion.bateriaConcept.bossas
                : baseScript.fichaBateria.bossas
          }
        : baseScript.fichaBateria;

    const status = overrides?.status || 'confirmado';

    return {
      ...baseScript,
      justificativaEnredo:
        overrides?.justificativaEnredo?.trim() ||
        suggestion.justificativaEnredo ||
        baseScript.justificativaEnredo,
      pesquisaBibliografica:
        suggestion.pesquisaBibliografica?.length > 0
          ? suggestion.pesquisaBibliografica
          : baseScript.pesquisaBibliografica,
      setores: aiSectors,
      elements: enrichedElements,
      fichaComissaoFrente,
      casaisMSPB,
      fichaBateria,
      generationMode: 'ia',
      aiAvailable: true,
      aiNotice: `Concepção "${suggestion.conceptTitle}" (${suggestion.aestheticStyle}) gerada por IA.`,
      status,
      updatedAt: new Date().toISOString(),
      confirmedAt: status === 'confirmado' ? new Date().toISOString() : undefined
    };
  }
}
