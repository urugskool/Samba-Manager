import { School, EnredoThemeType } from '../types/carnaval';
import {
  Alegoria3DBlueprint,
  AlegoriaArchetype,
  ParadeAlegoriaSnapshot,
  ParadeEditorialReport,
  SchoolParadeAlegoriaArchive
} from '../types/alegoria3d';
import { ParadeScript, ParadeScriptElement, ParadeScriptService } from './paradeScriptService';
import { renderAlegoriaSnapshotDataUrl } from './alegoria3DBuilder';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { VenueEconomyService } from './venueEconomyService';

export interface AlegoriaVisualScoreImpact {
  alegoriasBonus: number; // effective modifier points in SimulationEngine (-2.0 to +2.8)
  enredoBonus: number; // effective modifier points in SimulationEngine (-1.0 to +1.8)
  finishQuality: number; // 0-100
  scriptFidelityPercent: number; // 0-100
  plasticGradeLabel: string;
  summary: string;
  floatsCount: number;
}

const ARCHETYPE_LABELS: Record<AlegoriaArchetype, string> = {
  trono_coroa: 'Trono Monumental & Coroa Imperial',
  terreiro_orixa: 'Altar Ancestral & Terreiro Sagrado',
  floresta_amazonia: 'Floresta Encantada & Fauna Tropical',
  caravela_oceano: 'Caravela Alegórica & Marés',
  templo_barroco: 'Templo Barroco & Cúpula Dourada',
  cosmo_fantasia: 'Cosmo Onírico & Fantasia Espacial'
};

function hashText(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Classifies a carnival float's 3D sculptural archetype directly from its script text,
 * sector narrative, sculptures, symbols, and enredo theme.
 */
function classifyFloatArchetype(
  element: ParadeScriptElement,
  enredoTitle: string,
  enredoTheme: EnredoThemeType | undefined,
  floatOrder: number
): AlegoriaArchetype {
  const combined = normalizeSearch(
    [
      element.name,
      element.sectorTitle,
      element.description || '',
      element.personagemOuConceito || '',
      element.detalhesPlasticos?.esculturas || '',
      element.detalhesPlasticos?.elementosVisuais || '',
      element.detalhesPlasticos?.significadoSimbolico || '',
      (element.symbols || []).join(' '),
      enredoTitle
    ].join(' ')
  );

  if (
    /orixa|terreiro|axe|xango|oxum|ogum|iemanja|iansa|oxala|atabaque|africa|quilombo|ancestral|baiana|candomble|umbanda|tambor|ketu|bantu|nagô|nago/.test(
      combined
    )
  ) {
    return 'terreiro_orixa';
  }
  if (
    /floresta|amazon|mata|indigena|arara|aguia|passaro|rio|cachoeira|selva|fauna|flora|natureza|jaguar|onca|tupi|verde|ecolog|arvore|samauma|pantanal/.test(
      combined
    )
  ) {
    return 'floresta_amazonia';
  }
  if (
    /mar|oceano|caravela|navio|barco|praia|litoral|pescador|baia|guanabara|naveg|porto|onda|sereia|nau|atlantico|ilha/.test(
      combined
    )
  ) {
    return 'caravela_oceano';
  }
  if (
    /barroco|igreja|templo|catedral|ouro preto|sertao|nordeste|castelo|palacio|cidade|arquitetura|praca|teatro|museu|historia|imperio|republica|lapa|arcos/.test(
      combined
    )
  ) {
    return 'templo_barroco';
  }
  if (
    /estrela|cosmos|universo|lua|galaxia|futuro|sonho|circo|magia|fantasia|tempo|relogio|musica|carnaval|festa|ilusao|tecnologia|espaco/.test(
      combined
    )
  ) {
    return 'cosmo_fantasia';
  }
  if (
    /coroa|trono|rei|rainha|majestade|homenagem|mestre|gloria|ouro|sol|sagrado|realeza|abre-alas|abertura/.test(
      combined
    ) ||
    element.type === 'abre_alas'
  ) {
    return 'trono_coroa';
  }

  // Fallback by EnredoThemeType + floatOrder variation so every float in a parade looks distinct
  if (enredoTheme === 'Afro-Brasileiro') {
    const cycle: AlegoriaArchetype[] = ['terreiro_orixa', 'trono_coroa', 'caravela_oceano', 'floresta_amazonia'];
    return cycle[(floatOrder - 1) % cycle.length];
  }
  if (enredoTheme === 'Natureza' || enredoTheme === 'Indígena') {
    const cycle: AlegoriaArchetype[] = ['floresta_amazonia', 'caravela_oceano', 'terreiro_orixa', 'cosmo_fantasia'];
    return cycle[(floatOrder - 1) % cycle.length];
  }
  if (enredoTheme === 'Histórico' || enredoTheme === 'Cultural') {
    const cycle: AlegoriaArchetype[] = ['templo_barroco', 'caravela_oceano', 'trono_coroa', 'terreiro_orixa'];
    return cycle[(floatOrder - 1) % cycle.length];
  }
  if (enredoTheme === 'Fantasia' || enredoTheme === 'Crítica Social') {
    const cycle: AlegoriaArchetype[] = ['cosmo_fantasia', 'templo_barroco', 'trono_coroa', 'floresta_amazonia'];
    return cycle[(floatOrder - 1) % cycle.length];
  }
  const defaultCycle: AlegoriaArchetype[] = [
    'trono_coroa',
    'templo_barroco',
    'terreiro_orixa',
    'floresta_amazonia',
    'caravela_oceano',
    'cosmo_fantasia'
  ];
  return defaultCycle[(floatOrder - 1) % defaultCycle.length];
}

/**
 * Extracts a vivid, harmonious 3-color palette [primary, secondary, gold/accent]
 * grounded in school colors and archetype accents.
 */
function resolveFloatPalette(
  school: School,
  archetype: AlegoriaArchetype,
  floatOrder: number
): [string, string, string] {
  const schoolPrimary = school.colors?.primary || '#b91c1c';
  const schoolSecondary = school.colors?.secondary || '#f8fafc';
  const schoolAccent = school.colors?.accent || '#f59e0b';

  // Abre-Alas always honors the school's canonical flag colors + carnival gold
  if (floatOrder === 1) {
    return [schoolPrimary, schoolSecondary, '#f59e0b'];
  }

  // Subsequent floats blend school identity with thematic accents for rich editorial variety
  const thematicAccents: Record<AlegoriaArchetype, [string, string]> = {
    trono_coroa: [schoolPrimary, '#fbbf24'],
    terreiro_orixa: ['#b45309', '#f59e0b'],
    floresta_amazonia: ['#047857', '#fbbf24'],
    caravela_oceano: ['#0369a1', '#38bdf8'],
    templo_barroco: ['#7c2d12', '#f59e0b'],
    cosmo_fantasia: ['#6d28d9', '#f472b6']
  };

  const [themePrimary, themeGold] = thematicAccents[archetype];
  return [
    floatOrder % 2 === 0 ? themePrimary : schoolPrimary,
    schoolSecondary,
    schoolAccent && schoolAccent !== schoolPrimary ? schoolAccent : themeGold
  ];
}

export class AlegoriaVisualService {
  /**
   * Computes the official parade score impact of a school's 3D alegoria realization
   * (barracão execution + script plastic detail + carnavalesco artistry).
   */
  public static computeAlegoriaVisualScoreImpact(
    school: School,
    providedScript?: ParadeScript
  ): AlegoriaVisualScoreImpact {
    const script: ParadeScript =
      providedScript ||
      school.customParadeScript ||
      ParadeScriptService.getOrGenerateParadeScript(school, school.division);

    const floatElements = script.elements.filter(
      (el) =>
        el.reviewStatus !== 'rejeitado' &&
        (el.type === 'abre_alas' || el.type === 'alegoria' || el.type === 'tripe')
    );

    const barracao = Math.max(0, Math.min(100, school.barracaoProgress ?? 75));
    const carnavalescoRating = school.staff?.carnavalesco?.rating ?? 82;

    // Script fidelity: how rich & completed the float specifications are
    let detailedFloats = 0;
    let completedInBarracao = 0;
    floatElements.forEach((el) => {
      const hasDetails = Boolean(
        el.detalhesPlasticos?.esculturas ||
          el.detalhesPlasticos?.elementosVisuais ||
          el.visualConcept ||
          (el.description && el.description.length > 35)
      );
      if (hasDetails) detailedFloats += 1;
      if (el.barracaoProduction?.status === 'concluido') completedInBarracao += 1;
    });

    const totalFloats = Math.max(1, floatElements.length);
    const detailRatio = detailedFloats / totalFloats;
    const confirmedBonus = script.status === 'confirmado' ? 12 : 0;
    const prodRatio = completedInBarracao / totalFloats;

    const scriptFidelityPercent = Math.round(
      Math.min(100, detailRatio * 70 + prodRatio * 18 + confirmedBonus)
    );

    const finishQuality = Math.round(
      Math.max(
        35,
        Math.min(
          100,
          barracao * 0.52 + carnavalescoRating * 0.3 + scriptFidelityPercent * 0.18
        )
      )
    );

    // Translates into meaningful SimulationEngine modifiers for 'alegorias' and 'enredo'
    // Range: -1.8 (rushed/incomplete) up to +2.4 (monumental finished floats)
    const rawDelta = (finishQuality - 76) * 0.095;
    const alegoriasBonus = Math.round(Math.max(-1.8, Math.min(2.4, rawDelta)) * 100) / 100;
    const enredoBonus = Math.round(Math.max(-0.9, Math.min(1.5, rawDelta * 0.62)) * 100) / 100;

    let plasticGradeLabel = 'Plástica Regular';
    let summary = 'Acabamento funcional com leitura clara do roteiro, mas sem impacto monumental nos módulos.';
    if (finishQuality >= 92) {
      plasticGradeLabel = 'Obra-Prima Monumental';
      summary = 'Acabamento impecável, iluminação cênica e leitura plástica imediata do enredo arrancam aplausos de pé.';
    } else if (finishQuality >= 84) {
      plasticGradeLabel = 'Luxo & Fidelidade ao Enredo';
      summary = 'Alegorias bem proporcionadas, esculturas expressivas e ótimo casamento entre sinopse e ferro/isopor.';
    } else if (finishQuality < 66) {
      plasticGradeLabel = 'Acabamento Apressado';
      summary = 'Correria no barracão deixou emendas aparentes e iluminação irregular, expondo a escola a descontos.';
    }

    return {
      alegoriasBonus,
      enredoBonus,
      finishQuality,
      scriptFidelityPercent,
      plasticGradeLabel,
      summary,
      floatsCount: floatElements.length
    };
  }

  /**
   * Builds structured 3D blueprints for every float (Abre-Alas, Alegorias, Tripés) in a school's parade script.
   */
  public static buildBlueprintsForSchool(
    school: School,
    year: number,
    providedScript?: ParadeScript
  ): Alegoria3DBlueprint[] {
    const script: ParadeScript =
      providedScript ||
      school.customParadeScript ||
      ParadeScriptService.getOrGenerateParadeScript(school, school.division);

    const impact = this.computeAlegoriaVisualScoreImpact(school, script);
    const schoolName = cleanSchoolName(school);
    const schoolShortName = school.shortName || schoolName;
    const enredoTitle = school.currentEnredo?.title || script.enredoTitle || 'Enredo Oficial';
    const enredoTheme = school.currentEnredo?.themeType || script.enredoTheme;

    const floatElements = script.elements.filter(
      (el) =>
        el.reviewStatus !== 'rejeitado' &&
        (el.type === 'abre_alas' || el.type === 'alegoria' || el.type === 'tripe')
    );

    const usedFloats: ParadeScriptElement[] =
      floatElements.length > 0
        ? floatElements
        : [
            {
              id: `${school.id}-fallback-abre-alas`,
              orderNumber: 1,
              type: 'abre_alas',
              name: `Abre-Alas: ${enredoTitle}`,
              categoryLabel: 'Carro Abre-Alas',
              sectorNumber: 1,
              sectorTitle: 'Setor 1 · Abertura',
              description: `Alegoria monumental de abertura apresentando o universo de "${enredoTitle}".`,
              componentsCount: 40
            }
          ];

    const venueProfile = VenueEconomyService.getVenueProfile(school.division);

    return usedFloats.map((el, idx) => {
      const floatOrder = idx + 1;
      const archetype = classifyFloatArchetype(el, enredoTitle, enredoTheme, floatOrder);
      const paletteHex = resolveFloatPalette(school, archetype, floatOrder);
      const seed = hashText(`${school.id}::${year}::${el.id}::${el.name}`);

      const sculpturesSummary =
        el.detalhesPlasticos?.esculturas ||
        el.detalhesPlasticos?.elementosVisuais ||
        el.visualConcept ||
        `Esculturas monumentais em alto-relevo inspiradas em ${el.sectorTitle || enredoTitle}.`;

      const conceptSummary =
        el.defesaEnredo ||
        el.description ||
        `Alegoria do ${el.sectorTitle || `Setor ${el.sectorNumber}`} traduzindo o enredo "${enredoTitle}" na avenida.`;

      const lightingNote =
        el.detalhesPlasticos?.iluminacaoEEfeitos ||
        (venueProfile.venueId === 'sapucai'
          ? impact.finishQuality >= 85
            ? 'Iluminação cênica em LED quente e refletores cruzados destacando o dourado na Marquês de Sapucaí.'
            : 'Iluminação tradicional de contorno sob os holofotes da Marquês de Sapucaí.'
          : impact.finishQuality >= 85
          ? 'Iluminação cênica vibrante e contornos luminosos brilhando sob o Pórtico da Intendente Magalhães.'
          : 'Iluminação de pista valorizando as cores da escola na passarela popular da Intendente Magalhães.');

      return {
        id: `${school.id}-${year}-float-${floatOrder}`,
        floatOrder,
        elementType: el.type === 'abre_alas' ? 'abre_alas' : el.type === 'tripe' ? 'tripe' : 'alegoria',
        name: el.name,
        sectorNumber: el.sectorNumber || floatOrder,
        sectorTitle: el.sectorTitle || `Setor ${floatOrder}`,
        archetype,
        archetypeLabel: ARCHETYPE_LABELS[archetype],
        conceptSummary,
        sculpturesSummary,
        lightingNote,
        paletteHex,
        schoolId: school.id,
        schoolName,
        schoolShortName,
        enredoTitle,
        year,
        finishQuality: impact.finishQuality,
        seed,
        venueId: venueProfile.venueId,
        venueName: venueProfile.shortName
      };
    });
  }

  /**
   * Renders 3D snapshots for the key floats of a school (Abre-Alas + main middle & closing floats)
   * and builds the full post-parade "Caderno de Carnaval" Editorial Report.
   */
  public static generatePostParadeEditorialReport(
    school: School,
    year: number,
    options?: {
      paradeTimeMinutes?: number;
      timeStatus?: 'regular' | 'estouro' | 'abaixo';
      maxSnapshots?: number;
    }
  ): ParadeEditorialReport {
    const script: ParadeScript =
      school.customParadeScript ||
      ParadeScriptService.getOrGenerateParadeScript(school, school.division);
    const impact = this.computeAlegoriaVisualScoreImpact(school, script);
    const allBlueprints = this.buildBlueprintsForSchool(school, year, script);

    const maxSnapshots = Math.max(1, Math.min(3, options?.maxSnapshots ?? 3));
    const selectedBlueprints: Alegoria3DBlueprint[] = [];
    if (allBlueprints.length <= maxSnapshots) {
      selectedBlueprints.push(...allBlueprints);
    } else {
      // Pick Abre-Alas (first), key central float, and grand closing float
      selectedBlueprints.push(allBlueprints[0]);
      selectedBlueprints.push(allBlueprints[Math.floor(allBlueprints.length / 2)]);
      if (maxSnapshots >= 3) {
        selectedBlueprints.push(allBlueprints[allBlueprints.length - 1]);
      }
    }

    const venueProfile = VenueEconomyService.getVenueProfile(school.division);
    const isSapucai = venueProfile.venueId === 'sapucai';

    const snapshots: ParadeAlegoriaSnapshot[] = selectedBlueprints.map((bp, idx) => {
      const imageDataUrl = renderAlegoriaSnapshotDataUrl(bp, {
        width: 640,
        height: 360,
        angleIndex: idx % 3
      });

      const floatPlasticBase = 9.0 + (bp.finishQuality / 100) * 1.0;
      const plasticRating = Math.round(Math.min(10.0, Math.max(9.2, floatPlasticBase - idx * 0.03)) * 10) / 10;

      const caption =
        bp.elementType === 'abre_alas'
          ? isSapucai
            ? `Abre-Alas "${bp.name}" na entrada do Setor 1 da Marquês de Sapucaí.`
            : `Abre-Alas "${bp.name}" cruzando o Pórtico da Estrada Intendente Magalhães.`
          : bp.elementType === 'tripe'
          ? `Tripé cênico "${bp.name}" reforçando a narrativa do ${bp.sectorTitle} (${venueProfile.shortName}).`
          : `${bp.floatOrder}ª Alegoria "${bp.name}" sob os refletores da ${venueProfile.shortName} (${bp.sectorTitle}).`;

      const criticVerdict =
        plasticRating >= 9.9
          ? `Impacto visual de nota máxima: ${bp.archetypeLabel.toLowerCase()} com leitura imediata das arquibancadas e acabamento de gala.`
          : plasticRating >= 9.7
          ? `Bom volume escultórico e cores equilibradas, cumprindo com segurança a proposta do roteiro de desfile.`
          : `Conjunto esforçado, porém com pequenos pontos de acabamento que podem chamar a atenção das cabines de Alegorias.`;

      return {
        ...bp,
        imageDataUrl,
        caption,
        criticVerdict,
        plasticRating
      };
    });

    const paradeTimeMinutes = options?.paradeTimeMinutes ?? (isSapucai ? 74 : 36);
    const timeStatus = options?.timeStatus ?? 'regular';
    const alegoriasScoreEstimate =
      Math.round(Math.min(10.0, Math.max(9.2, 9.15 + (impact.finishQuality / 100) * 0.85)) * 10) / 10;
    const enredoScoreEstimate =
      Math.round(Math.min(10.0, Math.max(9.3, 9.2 + (impact.scriptFidelityPercent / 100) * 0.8)) * 10) / 10;

    let overallAtmosphere: ParadeEditorialReport['overallAtmosphere'] = 'tecnico';
    let atmosphereLabel = 'Desfile Técnico & Regular';
    if (timeStatus !== 'regular') {
      overallAtmosphere = 'tenso';
      atmosphereLabel = 'Tensão no Cronômetro';
    } else if (impact.finishQuality >= 90) {
      overallAtmosphere = 'apoteotico';
      atmosphereLabel = isSapucai
        ? 'Noite Apoteótica na Sapucaí'
        : 'Explosão Popular na Intendente Magalhães';
    } else if (impact.finishQuality >= 80) {
      overallAtmosphere = 'empolgante';
      atmosphereLabel = isSapucai
        ? 'Arquibancada Empolgada na Sapucaí'
        : 'Grade em Festa na Intendente';
    }

    const schoolName = cleanSchoolName(school);
    const carnavalesco = school.staff?.carnavalesco?.name || 'Comissão de Carnaval';
    const interprete = school.staff?.interprete?.name || 'Carro de Som Oficial';
    const enredoTitle = school.currentEnredo?.title || script.enredoTitle;

    const leadChronicle =
      overallAtmosphere === 'apoteotico'
        ? `Sob chuva de aplausos e luzes estourando na ${venueProfile.fullName}, a ${schoolName} transformou "${enredoTitle}" em um espetáculo plástico memorável. Assinadas por ${carnavalesco}, as ${allBlueprints.length} alegorias desfilaram com acabamento primoroso e fidelidade cirúrgica ao roteiro, empurradas pela voz de ${interprete} em ${paradeTimeMinutes} minutos de apresentação.`
        : overallAtmosphere === 'empolgante'
        ? `A ${schoolName} cruzou a ${venueProfile.shortName} em ${paradeTimeMinutes} minutos com um conjunto alegórico vibrante para defender "${enredoTitle}". O trabalho de ${carnavalesco} entregou boa leitura de enredo nas ${allBlueprints.length} alegorias e garantiu forte resposta do público ao canto comandado por ${interprete}.`
        : overallAtmosphere === 'tenso'
        ? `Apesar da beleza plástica apresentada nas alegorias de "${enredoTitle}", a ${schoolName} viveu minutos de apreensão no fechamento do desfile na ${venueProfile.shortName} (${paradeTimeMinutes} min). O conjunto concebido por ${carnavalesco} exibiu momentos de brilho, mas a correria no cronômetro pode pesar no fechamento das notas.`
        : `Em apresentação correta de ${paradeTimeMinutes} minutos na ${venueProfile.shortName}, a ${schoolName} levou para a pista o projeto plástico de "${enredoTitle}" assinado por ${carnavalesco}. As ${allBlueprints.length} alegorias cumpriram a linha narrativa proposta, com destaque para a abertura e a regularidade visual dos setores.`;

    const standoutFloat = snapshots[0];
    const standoutMoment = standoutFloat
      ? isSapucai
        ? `A passagem do ${standoutFloat.elementType === 'abre_alas' ? 'Abre-Alas' : `carro "${standoutFloat.name}"`} (${standoutFloat.archetypeLabel}) arrancou gritos de "é campeã!" ao acender os refletores em frente ao primeiro módulo de jurados da Sapucaí.`
        : `A passagem do ${standoutFloat.elementType === 'abre_alas' ? 'Abre-Alas' : `carro "${standoutFloat.name}"`} (${standoutFloat.archetypeLabel}) incendiou o público colado na grade ao atravessar o Pórtico da Intendente Magalhães.`
      : `A comissão e o carro abre-alas marcaram o ponto alto visual da apresentação na ${venueProfile.shortName}.`;

    const divisionLabel =
      school.division === 'especial'
        ? 'Grupo Especial'
        : school.division === 'ouro'
        ? 'Série Ouro'
        : school.division === 'prata'
        ? 'Série Prata'
        : school.division === 'bronze'
        ? 'Série Bronze'
        : 'Grupo de Avaliação';

    return {
      schoolId: school.id,
      schoolName,
      divisionLabel,
      venueId: venueProfile.venueId,
      venueName: venueProfile.shortName,
      year,
      enredoTitle,
      carnavalesco,
      interprete,
      paradeTimeMinutes,
      timeStatus,
      overallAtmosphere,
      atmosphereLabel,
      leadChronicle,
      plasticAnalysis: `${impact.plasticGradeLabel} (${impact.finishQuality}/100): ${impact.summary}`,
      standoutMoment,
      alegoriasScoreEstimate,
      enredoScoreEstimate,
      alegoriaBonusApplied: impact.alegoriasBonus,
      enredoBonusApplied: impact.enredoBonus,
      totalFloatsCount: allBlueprints.length,
      snapshots
    };
  }

  /**
   * Builds a persistent school history entry for Sala de Glórias.
   */
  public static createHistoryArchiveFromReport(
    report: ParadeEditorialReport
  ): SchoolParadeAlegoriaArchive {
    return {
      id: `aleg-archive-${report.schoolId}-${report.year}`,
      year: report.year,
      divisionLabel: report.divisionLabel,
      venueId: report.venueId,
      venueName: report.venueName,
      enredoTitle: report.enredoTitle,
      carnavalesco: report.carnavalesco,
      atmosphereLabel: report.atmosphereLabel,
      alegoriasScoreEstimate: report.alegoriasScoreEstimate,
      enredoScoreEstimate: report.enredoScoreEstimate,
      leadChronicle: report.leadChronicle,
      snapshots: report.snapshots,
      recordedAt: new Date().toISOString()
    };
  }
}
