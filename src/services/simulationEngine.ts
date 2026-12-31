import {
  DivisionId,
  Enredo,
  JuradoScores,
  QuesitoId,
  School,
  SchoolParadeScores,
  DivisionResult,
  YearHistory
} from '../types/carnaval';
import { QUESITOS, getSchoolConsolidatedStats, generateRandomCarnavalSchool, SchoolHistoryRecord } from '../data/carnavalData';
import { PARADE_CONFIG } from '../config/paradeConfig';
import { evaluateSchoolParadeObrigatoriedades } from '../config/obrigatoriedadesConfig';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { createStaggeredScheduleForSchool } from './enredoLifecycleService';
import { LogisticsService, SchoolLogisticsReport } from './logisticsService';
import { CarnavalSorteio, SorteioSlot, CarnavalQuesitosDrawState } from '../types/sorteio';
import { SorteioEngine } from './sorteioEngine';
import { LigaFinancialService } from './ligaFinancialService';
import { RepassesFinanceirosService } from './repassesFinanceirosService';
import { calcularTotalComPenalizacao } from './financasFMService';
import { extractCarnavalescoNamesFromStaff } from './carnavalescosRankingService';
import { extractInterpreteNamesFromStaff } from './interpretesRankingService';
import { DemonstrativoFinanceiroService } from './demonstrativoFinanceiroService';
import { StaffContractEngine } from './staffContractEngine';
import { BarracaoSponsorService } from './barracaoSponsorService';
import { AlegoriaVisualService } from './alegoriaVisualService';

export { calcularTotalComPenalizacao };

// Reverse order of quesitos for tiebreaking as required by user prompt:
// "Em caso de empate o desempate ocorrerá pela soma maior no último quesito e assim sucessivamente"
export const TIEBREAKER_QUESITO_ORDER: QuesitoId[] = [
  'mestreSalaPortaBandeira', // 9º quesito (último)
  'sambaEnredo',              // 8º quesito
  'alegorias',                // 7º quesito
  'fantasias',                // 6º quesito
  'enredo',                   // 5º quesito
  'harmonia',                 // 4º quesito
  'evolucao',                 // 3º quesito
  'comissaoDeFrente',         // 2º quesito
  'bateria'                   // 1º quesito
];

export class SimulationEngine {
  /**
   * Generates authentic judge scores for a school in a specific quesito.
   * Regras Oficiais de Julgamento do Carnaval Carioca:
   * - Escala de Notas: 9,0 a 10,0.
   * - Nota Mínima: 9,0 (igual a zero técnico / desastre no quesito).
   * - Nota Máxima: 10,0 (plenitude e perfeição técnica/artística).
   * - Fracionamento estritamente em décimos (0,1): 10.0, 9.9, 9.8, 9.7, 9.6, 9.5, 9.4, 9.3, 9.2, 9.1, 9.0.
   * - Para cada erro, imprecisão ou desconto identificado na cabine, o jurado deduz 0,1.
   * - 4 jurados avaliam cada quesito de forma independente; a menor nota é descartada e somam-se as 3 maiores.
   */
  private static generateScoresForQuesito(
    school: School,
    quesitoId: QuesitoId,
    slot?: SorteioSlot
  ): JuradoScores {
    const attr = school.attributes[quesitoId] || 85;
    
    // Influência de profissionais (staff), barracão, ensaios e enredo
    let modifier = 0;
    if (quesitoId === 'bateria') {
      modifier += (school.staff.mestreBateria.rating - 85) * 0.18;
      modifier += (school.rehearsalLevel - 80) * 0.08;
    } else if (quesitoId === 'comissaoDeFrente') {
      modifier += (school.staff.coreografo.rating - 85) * 0.18;
      modifier += (school.rehearsalLevel - 80) * 0.08;
    } else if (quesitoId === 'evolucao' || quesitoId === 'harmonia') {
      modifier += (school.staff.harmonia.rating - 85) * 0.15;
      modifier += (school.rehearsalLevel - 80) * 0.12;
    } else if (quesitoId === 'enredo') {
      modifier += (school.staff.carnavalesco.rating - 85) * 0.15;
      if (school.currentEnredo) modifier += (school.currentEnredo.qualityBoost - 8) * 0.5;
    } else if (quesitoId === 'fantasias' || quesitoId === 'alegorias') {
      modifier += (school.staff.carnavalesco.rating - 85) * 0.15;
      modifier += (school.barracaoProgress - 80) * 0.18;
    } else if (quesitoId === 'sambaEnredo') {
      modifier += (school.staff.interprete.rating - 85) * 0.18;
      if (school.currentEnredo) modifier += (school.currentEnredo.qualityBoost - 8) * 0.3;
    } else if (quesitoId === 'mestreSalaPortaBandeira') {
      modifier += (school.staff.mestreSalaPortaBandeira.rating - 85) * 0.20;
      modifier += (school.rehearsalLevel - 80) * 0.08;
    }

    // Impacto da Disputa de Samba-Enredo consagrada na quadra (inclui fidelidade narrativa ao Enredo)
    if (school.sambaDispute?.stage === 'consagrado' && school.sambaDispute.championBonuses) {
      const sb = school.sambaDispute.championBonuses;
      if (quesitoId === 'sambaEnredo') {
        modifier += sb.sambaEnredo;
      } else if (quesitoId === 'enredo' && typeof sb.enredo === 'number') {
        modifier += sb.enredo;
      } else if (quesitoId === 'harmonia') {
        modifier += sb.harmonia;
      } else if (quesitoId === 'bateria') {
        modifier += sb.bateria;
      } else if (quesitoId === 'evolucao') {
        modifier += sb.evolucao;
      }
    }

    // Impacto do Alusivo / Esquenta de Concentração (composto separadamente do Samba-Enredo)
    if (school.currentAlusivo?.paradeBonuses) {
      const ab = school.currentAlusivo.paradeBonuses;
      if (quesitoId === 'harmonia') {
        modifier += ab.harmonia;
      } else if (quesitoId === 'bateria') {
        modifier += ab.bateria;
      } else if (quesitoId === 'evolucao') {
        modifier += ab.evolucao;
      }
    }

    // Impacto real das decisões de estilo e direção do Laboratório de Enredos
    if (school.currentEnredo?.labScoreImpact) {
      const labDelta = school.currentEnredo.labScoreImpact[quesitoId];
      if (typeof labDelta === 'number' && !Number.isNaN(labDelta)) {
        modifier += labDelta;
      }
    }

    // Impacto real de contratos, entrosamento do elenco e Direção de Carnaval
    const staffContractMods = StaffContractEngine.computeStaffContractModifiers(school);
    const staffContractDelta = staffContractMods[quesitoId];
    if (typeof staffContractDelta === 'number' && !Number.isNaN(staffContractDelta)) {
      modifier += staffContractDelta;
    }

    // Impacto real das cotas extras de patrocínio negociadas para o Barracão (marcas & turismo)
    if (school.barracaoSponsorQuotas && school.barracaoSponsorQuotas.length > 0) {
      const sponsorSummary = BarracaoSponsorService.getSeasonSummary(school);
      if (quesitoId === 'alegorias' && sponsorSummary.alegoriasQualityBonus > 0) {
        modifier += sponsorSummary.alegoriasQualityBonus * 3.5;
      } else if (quesitoId === 'fantasias' && sponsorSummary.fantasiasQualityBonus > 0) {
        modifier += sponsorSummary.fantasiasQualityBonus * 3.5;
      } else if (quesitoId === 'enredo' && sponsorSummary.totalEnredoCommercialPenalty < 0) {
        modifier += sponsorSummary.totalEnredoCommercialPenalty * 4.0;
      }
    }

    // Impacto real da realização plástica das Alegorias 3D baseadas no roteiro do enredo
    if (quesitoId === 'alegorias' || quesitoId === 'enredo') {
      const visualImpact = AlegoriaVisualService.computeAlegoriaVisualScoreImpact(school);
      if (quesitoId === 'alegorias') {
        modifier += visualImpact.alegoriasBonus;
      } else if (quesitoId === 'enredo') {
        modifier += visualImpact.enredoBonus;
      }
    }

    // Impacto de Logística e Posição de Desfile
    if (slot) {
      const logistics = LogisticsService.calculateSchoolLogistics(school, slot);
      if (quesitoId === 'evolucao') {
        modifier += logistics.performanceModifiers.evolucaoMod;
      } else if (quesitoId === 'harmonia') {
        modifier += logistics.performanceModifiers.harmoniaMod;
      } else if (quesitoId === 'bateria') {
        modifier += logistics.performanceModifiers.bateriaMod;
      }
      modifier += logistics.performanceModifiers.judgeStrictnessMod;
    }

    const effectiveScore = attr + modifier; // Typical range: 50 to 105+

    // Regras de Julgamento:
    // A nota inicial de partida é 10.0 (nota máxima).
    // Cada falha, oscilação ou erro detectado acarreta desconto em frações de 0,1 (ex: 9.9, 9.8, 9.7...).
    // A nota mínima é 9.0 (equivalente a zero técnico / desastre no quesito).
    // 4 jurados avaliam de forma independente no módulo/cabine.
    const jurados: number[] = [];
    for (let j = 0; j < 4; j++) {
      // Variação de rigor e ângulo de visão de cada jurado
      const judgeSubjectivity = (Math.random() - 0.5) * 0.3;
      const judgeEffective = effectiveScore + judgeSubjectivity * 10;

      // Base de erro esperado (em número de décimos descontados de 0 a 10)
      let expectedDeductionTenths = 0;

      if (judgeEffective >= 96) {
        // Altíssimo nível: 75% 10.0, 20% 9.9 (-0.1), 5% 9.8 (-0.2)
        const roll = Math.random();
        if (roll < 0.75) expectedDeductionTenths = 0;
        else if (roll < 0.95) expectedDeductionTenths = 1;
        else expectedDeductionTenths = 2;
      } else if (judgeEffective >= 91) {
        // Excelente: 55% 10.0, 30% 9.9 (-0.1), 12% 9.8 (-0.2), 3% 9.7 (-0.3)
        const roll = Math.random();
        if (roll < 0.55) expectedDeductionTenths = 0;
        else if (roll < 0.85) expectedDeductionTenths = 1;
        else if (roll < 0.97) expectedDeductionTenths = 2;
        else expectedDeductionTenths = 3;
      } else if (judgeEffective >= 85) {
        // Bom / Regular forte: 30% 10.0, 38% 9.9, 22% 9.8, 8% 9.7, 2% 9.6
        const roll = Math.random();
        if (roll < 0.30) expectedDeductionTenths = 0;
        else if (roll < 0.68) expectedDeductionTenths = 1;
        else if (roll < 0.90) expectedDeductionTenths = 2;
        else if (roll < 0.98) expectedDeductionTenths = 3;
        else expectedDeductionTenths = 4;
      } else if (judgeEffective >= 78) {
        // Regular intermediário: 12% 10.0, 30% 9.9, 32% 9.8, 16% 9.7, 8% 9.6, 2% 9.5
        const roll = Math.random();
        if (roll < 0.12) expectedDeductionTenths = 0;
        else if (roll < 0.42) expectedDeductionTenths = 1;
        else if (roll < 0.74) expectedDeductionTenths = 2;
        else if (roll < 0.90) expectedDeductionTenths = 3;
        else if (roll < 0.98) expectedDeductionTenths = 4;
        else expectedDeductionTenths = 5;
      } else if (judgeEffective >= 70) {
        // Dificuldades visíveis: notas de 9.8 a 9.3
        const roll = Math.random();
        if (roll < 0.05) expectedDeductionTenths = 1;
        else if (roll < 0.25) expectedDeductionTenths = 2;
        else if (roll < 0.55) expectedDeductionTenths = 3;
        else if (roll < 0.78) expectedDeductionTenths = 4;
        else if (roll < 0.92) expectedDeductionTenths = 5;
        else if (roll < 0.98) expectedDeductionTenths = 6;
        else expectedDeductionTenths = 7;
      } else if (judgeEffective >= 60) {
        // Problemas graves: notas de 9.5 a 9.1
        const roll = Math.random();
        if (roll < 0.10) expectedDeductionTenths = 3;
        else if (roll < 0.30) expectedDeductionTenths = 4;
        else if (roll < 0.55) expectedDeductionTenths = 5;
        else if (roll < 0.75) expectedDeductionTenths = 6;
        else if (roll < 0.90) expectedDeductionTenths = 7;
        else if (roll < 0.97) expectedDeductionTenths = 8;
        else expectedDeductionTenths = 9;
      } else {
        // Desastre técnico / colapso (nota mínima 9.0 igual a zero)
        const roll = Math.random();
        if (roll < 0.15) expectedDeductionTenths = 6;
        else if (roll < 0.35) expectedDeductionTenths = 7;
        else if (roll < 0.60) expectedDeductionTenths = 8;
        else if (roll < 0.85) expectedDeductionTenths = 9;
        else expectedDeductionTenths = 10; // 9.0 (nota mínima)
      }

      // Possibilidade de incidente ou falha pontual perante o módulo do jurado
      const incidentRisk = (100 - (school.rehearsalLevel ?? 80)) * 0.001 + (100 - (school.barracaoProgress ?? 80)) * 0.001;
      if (Math.random() < incidentRisk) {
        expectedDeductionTenths += Math.floor(Math.random() * 3) + 1; // +1 a +3 décimos de desconto
      }

      // A nota mínima é estritamente 9.0 (equivalente a zero) e a máxima é 10.0
      // Fracionamento em 0,1
      expectedDeductionTenths = Math.max(0, Math.min(10, expectedDeductionTenths));
      const score = Math.round((10.0 - expectedDeductionTenths * 0.1) * 10) / 10;

      jurados.push(score);
    }

    return [jurados[0], jurados[1], jurados[2], jurados[3]];
  }

  /**
   * Simulates dynamic parade time for a school based on andamento, evolução, harmonia,
   * allegories, barracão progress and rehearsal level.
   * Regra oficial: cada minuto que a escola exceder o tempo máximo ou ficar abaixo do tempo mínimo
   * acarreta uma punição de -0,1 pontos por minuto fora do limite.
   */
  public static simulateSchoolParadeTime(school: School, slot?: SorteioSlot): {
    timeMinutes: number;
    timePenalty: number;
    timeStatus: 'regular' | 'estouro' | 'abaixo';
    diffMinutes: number;
  } {
    const config = PARADE_CONFIG[school.division] || { minMinutes: 70, maxMinutes: 80 };
    const { minMinutes, maxMinutes } = config;
    const targetIdeal = Math.round((minMinutes + maxMinutes) / 2);

    // Factors: Harmonia, Evolução, Bateria, Alegorias, Barracão, Rehearsal
    const harmonia = school.attributes.harmonia ?? 80;
    const evolucao = school.attributes.evolucao ?? 80;
    const rehearsal = school.rehearsalLevel ?? 70;
    const barracao = school.barracaoProgress ?? 70;

    // Quality factor roughly from -15 to +15
    const qualityFactor = ((harmonia + evolucao) / 2 - 80) * 0.4 + (rehearsal - 75) * 0.2 + (barracao - 75) * 0.1;

    // Variance spread: higher variance for schools with lower preparation
    const varianceSpread = qualityFactor > 5 ? 2 : qualityFactor < -5 ? 5.5 : 3.5;
    let randOffset = (Math.random() - 0.5) * varianceSpread * 2;

    // Pacing incidents during parade (buracos, alegorias emperradas, correria)
    let incidentDelay = 0;
    const incidentRoll = Math.random();
    if (barracao < 70 && incidentRoll < 0.28) {
      // Float problem: delay +2 to +4 minutes
      incidentDelay += Math.floor(Math.random() * 3) + 2;
    } else if (rehearsal < 65 && incidentRoll < 0.25) {
      // Big hole in evolution: delay +1 to +3 minutes
      incidentDelay += Math.floor(Math.random() * 3) + 1;
    } else if (rehearsal < 60 && incidentRoll > 0.82) {
      // Panicked rush through runway: finishes early (-1 to -3 min)
      incidentDelay -= (Math.floor(Math.random() * 3) + 1);
    }

    // Impacto de Logística e Fadiga na pontualidade
    if (slot) {
      const logistics = LogisticsService.calculateSchoolLogistics(school, slot);
      randOffset += (Math.random() - 0.5) * logistics.performanceModifiers.timeRiskMod;
      if (logistics.fatigueRisk === 'alto' && Math.random() < 0.25) {
        incidentDelay += Math.floor(Math.random() * 2) + 1; // Canseira na concentração
      }
    }

    let simulatedMinutes = Math.round(targetIdeal + randOffset + incidentDelay);

    let timePenalty = 0;
    let timeStatus: 'regular' | 'estouro' | 'abaixo' = 'regular';
    let diffMinutes = 0;

    if (simulatedMinutes > maxMinutes) {
      diffMinutes = simulatedMinutes - maxMinutes;
      timePenalty = Math.round(diffMinutes * 0.1 * 10) / 10;
      timeStatus = 'estouro';
    } else if (simulatedMinutes < minMinutes) {
      diffMinutes = minMinutes - simulatedMinutes;
      timePenalty = Math.round(diffMinutes * 0.1 * 10) / 10;
      timeStatus = 'abaixo';
    }

    return {
      timeMinutes: simulatedMinutes,
      timePenalty,
      timeStatus,
      diffMinutes
    };
  }

  /**
   * Pre-calculates the entire parade scoring for a division.
   */
  public static simulateDivisionParades(schools: School[], sorteio?: CarnavalSorteio): SchoolParadeScores[] {
    const results: SchoolParadeScores[] = [];

    schools.forEach((school) => {
      const slot = sorteio?.divisions[school.division]?.slots.find((s) => s.schoolId === school.id);
      const logisticsReport = slot ? LogisticsService.calculateSchoolLogistics(school, slot) : undefined;

      const scoresByQuesito: Record<QuesitoId, JuradoScores> = {
        bateria: this.generateScoresForQuesito(school, 'bateria', slot),
        comissaoDeFrente: this.generateScoresForQuesito(school, 'comissaoDeFrente', slot),
        evolucao: this.generateScoresForQuesito(school, 'evolucao', slot),
        harmonia: this.generateScoresForQuesito(school, 'harmonia', slot),
        enredo: this.generateScoresForQuesito(school, 'enredo', slot),
        fantasias: this.generateScoresForQuesito(school, 'fantasias', slot),
        alegorias: this.generateScoresForQuesito(school, 'alegorias', slot),
        sambaEnredo: this.generateScoresForQuesito(school, 'sambaEnredo', slot),
        mestreSalaPortaBandeira: this.generateScoresForQuesito(school, 'mestreSalaPortaBandeira', slot)
      };

      // Regulamento Oficial do Carnaval Carioca (LIESA / Superliga):
      // A menor nota de cada um dos 9 quesitos é descartada!
      // Cada quesito possui 4 jurados; a menor nota é eliminada e somam-se as 3 maiores notas (máximo 30.0 por quesito, total máximo 270.0).
      let sum = 0;
      QUESITOS.forEach((q) => {
        const scores = scoresByQuesito[q.id];
        const minScore = Math.min(...scores);
        const validSum = scores[0] + scores[1] + scores[2] + scores[3] - minScore;
        sum += validSum;
      });

      // Round to 1 decimal place to prevent JS floating point inaccuracies
      sum = Math.round(sum * 10) / 10;

      // Dynamic parade time simulation
      const timeSim = this.simulateSchoolParadeTime(school, slot);

      // Technical obrigatoriedades evaluation based on official regulations
      const techEval = evaluateSchoolParadeObrigatoriedades(school);

      // Penalizações financeiras da Liga / Prestação de contas / Comitê Econômico
      const prestacao = (school as any).financas?.prestacaoContasUltimoAno || (school as any).prestacaoContas;
      const calcPenalidade = calcularTotalComPenalizacao(sum, prestacao);
      const comitePenalty = school.comiteEconomico?.pontosPenalizacaoProximoCarnaval || 0;
      const financialPenalty = Math.max(calcPenalidade.penalidadeAplicada, comitePenalty);
      const financialPenaltyJustificativa =
        comitePenalty > 0 && comitePenalty >= calcPenalidade.penalidadeAplicada
          ? `Comitê Econômico (${DemonstrativoFinanceiroService.getRegraDivisao(school.division).liga}): perda de ${comitePenalty.toFixed(1)} pt por descumprimento do orçamento mínimo / déficit na temporada anterior.`
          : calcPenalidade.justificativa;

      const totalPenalties = Math.round((timeSim.timePenalty + techEval.technicalPenalty + financialPenalty) * 10) / 10;
      const finalScore = Math.max(0, Math.round((sum - totalPenalties) * 10) / 10);

      // Assign a consistent sorteioRandomValue for transparent tie-breaking draw if needed
      const sorteioRandomValue = Math.random();

      results.push({
        schoolId: school.id,
        scoresByQuesito,
        totalScore: sum,
        penalties: totalPenalties,
        finalScore,
        sorteioRandomValue,
        paradeTimeMinutes: timeSim.timeMinutes,
        timePenalty: timeSim.timePenalty,
        timeStatus: timeSim.timeStatus,
        timeDifferenceMinutes: timeSim.diffMinutes,
        technicalPenalty: techEval.technicalPenalty,
        financialPenalty: financialPenalty > 0 ? financialPenalty : undefined,
        financialPenaltyJustificativa,
        infractions: techEval.infractions,
        paradeComposition: techEval.composition,
        logisticsReport
      });
    });

    return results;
  }

  /**
   * Calculates real-time standings up to a certain quesito and judge.
   * Applies the exact tiebreaker rule specified by the user:
   * 1. Higher total score
   * 2. Sum of scores in the last quesito (Mestre-Sala e Porta-Bandeira)
   * 3. Successively backwards through quesitos (Samba Enredo -> Alegorias -> Fantasias -> Enredo -> Harmonia -> Evolução -> Comissão -> Bateria)
   * 4. Sorteio (transparent random draw) if complete tie persists.
   */
  public static calculateStandings(
    schools: School[],
    paradeScores: SchoolParadeScores[],
    revealedUpToQuesitoIndex = 8, // 0 to 8
    revealedUpToJudgeIndex = 3, // 0 to 3
    revealedUpToSchoolIndex?: number,
    hasStarted = true,
    quesitoOrder?: QuesitoId[]
  ): {
    rankedList: {
      school: School;
      scores: SchoolParadeScores;
      currentScore: number;
      rank: number;
      tiebreakerNote?: string;
      quesitoSums: Record<QuesitoId, number>;
    }[];
  } {
    const schoolIndexMap = new Map(schools.map((s, idx) => [s.id, idx]));
    const scoresMap = new Map(paradeScores.map((ps) => [ps.schoolId, ps]));

    // Use drawn quesito order if available, or default order
    const effectiveQuesitoOrder: QuesitoId[] =
      quesitoOrder && quesitoOrder.length === 9
        ? quesitoOrder
        : QUESITOS.map((q) => q.id);

    const effectiveQuesitoObjs = effectiveQuesitoOrder.map(
      (id) => QUESITOS.find((q) => q.id === id) || QUESITOS[0]
    );

    // Ordem inversa estrita para critério de desempate do regulamento
    const effectiveTiebreakerOrder: QuesitoId[] = [...effectiveQuesitoOrder].reverse();

    // Compute running score for each school in this division
    const computed = schools.map((school) => {
      const sIdx = schoolIndexMap.get(school.id) ?? 0;
      let ps = scoresMap.get(school.id);
      if (!ps) {
        // Fallback dinâmico autêntico: simula as notas reais da agremiação baseadas em seus atributos e equipe
        const [simulated] = SimulationEngine.simulateDivisionParades([school]);
        ps = simulated;
      }
      let runningTotal = 0;
      const quesitoSums: Record<QuesitoId, number> = {
        bateria: 0,
        comissaoDeFrente: 0,
        evolucao: 0,
        harmonia: 0,
        enredo: 0,
        fantasias: 0,
        alegorias: 0,
        sambaEnredo: 0,
        mestreSalaPortaBandeira: 0
      };

      if (hasStarted) {
        effectiveQuesitoObjs.forEach((q, qIdx) => {
          if (qIdx < revealedUpToQuesitoIndex) {
            // Fully revealed quesito (all 4 judges): discard lowest note!
            const jurados = ps.scoresByQuesito[q.id];
            const minScore = Math.min(...jurados);
            const qSum = jurados[0] + jurados[1] + jurados[2] + jurados[3] - minScore;
            quesitoSums[q.id] = Math.round(qSum * 10) / 10;
            runningTotal += quesitoSums[q.id];
          } else if (qIdx === revealedUpToQuesitoIndex) {
            // Partially revealed quesito up to current judge
            const jurados = ps.scoresByQuesito[q.id];
            const revealedScores: number[] = [];
            for (let j = 0; j <= revealedUpToJudgeIndex; j++) {
              if (j < revealedUpToJudgeIndex) {
                revealedScores.push(jurados[j]);
              } else if (j === revealedUpToJudgeIndex) {
                // Current judge: only awarded if school's envelope has been opened
                if (revealedUpToSchoolIndex === undefined || sIdx <= revealedUpToSchoolIndex) {
                  revealedScores.push(jurados[j]);
                }
              }
            }

            if (revealedScores.length === 4) {
              // All 4 judges revealed for this school: discard lowest note!
              const minScore = Math.min(...revealedScores);
              const qSum = revealedScores[0] + revealedScores[1] + revealedScores[2] + revealedScores[3] - minScore;
              quesitoSums[q.id] = Math.round(qSum * 10) / 10;
              runningTotal += quesitoSums[q.id];
            } else if (revealedScores.length > 0) {
              // During reading of judges 1, 2, 3:
              const qSum = revealedScores.reduce((a, b) => a + b, 0);
              quesitoSums[q.id] = Math.round(qSum * 10) / 10;
              runningTotal += quesitoSums[q.id];
            }
          }
        });

        // Deduct penalties if fully revealed
        if (
          revealedUpToQuesitoIndex === 8 &&
          revealedUpToJudgeIndex === 3 &&
          (revealedUpToSchoolIndex === undefined || revealedUpToSchoolIndex >= schools.length - 1)
        ) {
          runningTotal -= ps.penalties;
        }
      }

      runningTotal = Math.round(runningTotal * 10) / 10;
      if (revealedUpToQuesitoIndex === 8 && revealedUpToJudgeIndex === 3) {
        ps.finalScore = runningTotal;
      }

      return {
        school,
        scores: ps,
        currentScore: runningTotal,
        rank: 1,
        quesitoSums,
        tiebreakerNote: undefined as string | undefined
      };
    });

    if (!hasStarted) {
      // Before start of apuração: preserve default order, no tiebreaker notes, all 0.0
      computed.sort((a, b) => {
        const idxA = schoolIndexMap.get(a.school.id) ?? 0;
        const idxB = schoolIndexMap.get(b.school.id) ?? 0;
        return idxA - idxB;
      });
      computed.forEach((item, index) => {
        item.rank = index + 1;
      });
      return { rankedList: computed };
    }

    // Sort according to user specification:
    // "Em caso de empate o desempate ocorrerá pela soma maior no último quesito e assim sucessivamente"
    // "até para definir a ordem dos quesitos de desempate (que é a ordem inversa)"
    computed.sort((a, b) => {
      // 1. Overall Score
      if (Math.abs(b.currentScore - a.currentScore) > 0.001) {
        return b.currentScore - a.currentScore;
      }

      // If tied, check quesitos backwards starting with the last drawn quesito (reverse order)
      for (let tbIdx = 0; tbIdx < effectiveTiebreakerOrder.length; tbIdx++) {
        const quesitoId = effectiveTiebreakerOrder[tbIdx];
        const sumA = a.quesitoSums[quesitoId] || 0;
        const sumB = b.quesitoSums[quesitoId] || 0;
        if (Math.abs(sumB - sumA) > 0.001) {
          const quesitoConfig = QUESITOS.find((q) => q.id === quesitoId);
          const qName = quesitoConfig ? quesitoConfig.name : quesitoId;
          const critLabel =
            tbIdx === 0
              ? '1º Desempate (Último quesito lido)'
              : `${tbIdx + 1}º Desempate`;
          if (sumA > sumB) {
            a.tiebreakerNote = `Desempate (${critLabel}): Maior pontuação em ${qName} (${sumA.toFixed(1)} vs ${sumB.toFixed(1)})`;
          } else {
            b.tiebreakerNote = `Desempate (${critLabel}): Maior pontuação em ${qName} (${sumB.toFixed(1)} vs ${sumA.toFixed(1)})`;
          }
          return sumB - sumA;
        }
      }

      // If still tied on all quesitos: transparent Sorteio (raffle)
      const sorteioA = a.scores.sorteioRandomValue ?? 0;
      const sorteioB = b.scores.sorteioRandomValue ?? 0;
      if (Math.abs(sorteioB - sorteioA) > 0.00001) {
        if (sorteioA > sorteioB) {
          a.tiebreakerNote = 'Desempate por Sorteio Oficial da Liga/Entidade';
        } else {
          b.tiebreakerNote = 'Desempate por Sorteio Oficial da Liga/Entidade';
        }
        return sorteioB - sorteioA;
      }
      return a.school.id.localeCompare(b.school.id);
    });

    // Assign rank numbers (1, 2, 3...)
    computed.forEach((item, index) => {
      item.rank = index + 1;
    });

    return { rankedList: computed };
  }

  /**
   * Returns the canonical, official standings of Grupo Especial.
   * Single source of truth for Apuração, Desfile das Campeãs, and Season Finalization.
   * Prevents any position swapping or discrepancies between views.
   */
  public static getOfficialEspecialStandings(
    especialSchools: School[],
    especialScores: SchoolParadeScores[],
    sorteio?: CarnavalSorteio,
    currentYear?: number,
    history?: YearHistory[],
    quesitosDraw?: CarnavalQuesitosDrawState
  ): {
    school: School;
    scores: SchoolParadeScores;
    currentScore: number;
    rank: number;
    tiebreakerNote?: string;
  }[] {
    if (!especialSchools || especialSchools.length === 0) return [];

    const espParadeOrdered = SorteioEngine.getDivisionOfficialParadeOrder(
      'especial',
      especialSchools,
      sorteio,
      currentYear,
      history
    ).map((item) => item.school);

    const scoresMap = new Map((especialScores || []).map((s) => [s.schoolId, s]));
    const guaranteedScores = espParadeOrdered.map((school) => {
      const existing = scoresMap.get(school.id);
      if (existing && existing.scoresByQuesito) return existing;
      const [generated] = SimulationEngine.simulateDivisionParades([school], sorteio);
      return generated;
    });

    const espQuesitosOrder = SorteioEngine.getQuesitosOrderForDivision('especial', quesitosDraw);
    const { rankedList } = SimulationEngine.calculateStandings(
      espParadeOrdered,
      guaranteedScores,
      8,
      3,
      espParadeOrdered.length - 1,
      true,
      espQuesitosOrder
    );

    return rankedList;
  }

  /**
   * Calcula de forma centralizada o fluxo oficial de acessos e rebaixamentos entre as 5 divisões.
   *
   * Acordo LIESA + Prefeitura do Rio (Abril/2026) — Ampliação gradual do Grupo Especial:
   * - 2027: 12 escolas -> ao fim de 2027 sobem 2 da Série Ouro e cai 1 do Especial -> 2028: 13 escolas
   * - 2028: 13 escolas -> sobem 2 da Série Ouro e cai 1 do Especial -> 2029: 14 escolas
   * - 2029: 14 escolas -> sobem 2 da Série Ouro e cai 1 do Especial -> 2030: 15 escolas
   * - 2030 em diante (15 escolas): estabiliza em 1 sobe da Série Ouro e 1 cai do Especial
   */
  public static getDivisionFlowCounts(
    especialCount: number = 12,
    ouroCount: number = 17,
    prataCount: number = 24,
    bronzeCount: number = 22,
    avaliacaoCount: number = 16
  ): {
    especialTargetCount: number;
    especialIsExpanding: boolean;
    especialRelegatedCount: number;
    ouroPromotedCount: number;
    ouroRelegatedCount: number;
    prataPromotedCount: number;
    prataRelegatedCount: number;
    bronzePromotedCount: number;
    bronzeRelegatedCount: number;
    avaliacaoPromotedCount: number;
    avaliacaoAfastadasCount: number;
    nextEspecialCount: number;
    nextOuroCount: number;
    nextPrataCount: number;
    nextBronzeCount: number;
  } {
    const especialTargetCount = 15;
    const especialIsExpanding = especialCount < especialTargetCount;
    const especialRelegatedCount = 1;
    const ouroPromotedCount = especialIsExpanding ? 2 : 1;

    // Série Ouro tem meta de estabilização em 14 escolas, considerando o saldo vindo do Grupo Especial
    const ouroAfterEspecial = ouroCount + especialRelegatedCount - ouroPromotedCount;
    let ouroRelegatedCount = 2;
    let prataPromotedCount = 2;

    if (ouroAfterEspecial > 14) {
      // Enquanto acima de 14 escolas, rebaixa 2 da Ouro e sobe apenas 1 (Campeã) da Prata
      ouroRelegatedCount = 2;
      prataPromotedCount = 1;
    } else if (ouroAfterEspecial < 14) {
      // Na transição em que a Ouro (já em 14) cede 2 escolas ao Especial e recebe 1 (saldo -1),
      // rebaixa apenas 1 para a Prata enquanto sobem 2 da Prata, mantendo a Ouro estabilizada em 14.
      ouroRelegatedCount = Math.max(1, 2 - (14 - ouroAfterEspecial));
      prataPromotedCount = 2;
    } else {
      // Estabilizada em 14 escolas: caem 2 da Ouro e sobem 2 da Prata
      ouroRelegatedCount = 2;
      prataPromotedCount = 2;
    }

    // Série Prata (meta de estabilização em 16 escolas)
    let prataRelegatedCount = 3;
    let bronzePromotedCount = 3;
    if (prataCount > 16) {
      prataRelegatedCount = 4;
      bronzePromotedCount = 1;
    } else if (prataCount === 15) {
      prataRelegatedCount = 2;
      bronzePromotedCount = 3;
    } else if (prataCount < 15) {
      prataRelegatedCount = 1;
      bronzePromotedCount = 3;
    } else {
      prataRelegatedCount = 3;
      bronzePromotedCount = 3;
    }

    // Série Bronze (meta de estabilização em 18 escolas) ⇄ Grupo de Avaliação
    const netFromPrata = prataRelegatedCount - bronzePromotedCount;
    let avaliacaoPromotedCount: number;
    let bronzeRelegatedCount: number;
    if (bronzeCount > 18) {
      avaliacaoPromotedCount = 2;
      const targetReduction = Math.min(2, bronzeCount - 18);
      bronzeRelegatedCount = netFromPrata + avaliacaoPromotedCount + targetReduction;
    } else {
      avaliacaoPromotedCount = 3;
      bronzeRelegatedCount = Math.max(0, 3 + netFromPrata);
    }

    // Grupo de Avaliação: mínimo de 5 últimas colocadas afastadas (teto de 20 com 5 ingressantes)
    const avaliacaoAfastadasCount = Math.max(
      5,
      (avaliacaoCount - avaliacaoPromotedCount + bronzeRelegatedCount + 5) - 20
    );

    const nextEspecialCount = especialCount - especialRelegatedCount + ouroPromotedCount;
    const nextOuroCount = ouroAfterEspecial - ouroRelegatedCount + prataPromotedCount;
    const nextPrataCount =
      prataCount + ouroRelegatedCount - prataPromotedCount - prataRelegatedCount + bronzePromotedCount;
    const nextBronzeCount =
      bronzeCount + prataRelegatedCount - bronzePromotedCount - bronzeRelegatedCount + avaliacaoPromotedCount;

    return {
      especialTargetCount,
      especialIsExpanding,
      especialRelegatedCount,
      ouroPromotedCount,
      ouroRelegatedCount,
      prataPromotedCount,
      prataRelegatedCount,
      bronzePromotedCount,
      bronzeRelegatedCount,
      avaliacaoPromotedCount,
      avaliacaoAfastadasCount,
      nextEspecialCount,
      nextOuroCount,
      nextPrataCount,
      nextBronzeCount
    };
  }

  /**
   * Finalizes division results, determines champion, promotion, and relegation.
   */
  public static finalizeSeasonDivision(
    division: DivisionId,
    year: number,
    schools: School[],
    paradeScores: SchoolParadeScores[],
    ouroCountThisSeason: number = 17,
    prataCountThisSeason: number = 24,
    bronzeCountThisSeason: number = 22,
    quesitoOrder?: QuesitoId[],
    especialCountThisSeason: number = 12
  ): DivisionResult {
    const { rankedList } = this.calculateStandings(schools, paradeScores, 8, 3, undefined, true, quesitoOrder);
    const championId = rankedList[0]?.school.id || '';

    const promotedSchoolIds: string[] = [];
    const relegatedSchoolIds: string[] = [];
    const tiebreakersApplied: { schoolAId: string; schoolBId: string; reason: string }[] = [];

    const flow = this.getDivisionFlowCounts(
      especialCountThisSeason,
      ouroCountThisSeason,
      prataCountThisSeason,
      bronzeCountThisSeason,
      division === 'avaliacao' ? rankedList.length : 16
    );

    // Check tiebreakers applied in final table
    for (let i = 0; i < rankedList.length - 1; i++) {
      const a = rankedList[i];
      const b = rankedList[i + 1];
      if (Math.abs(a.currentScore - b.currentScore) < 0.001) {
        tiebreakersApplied.push({
          schoolAId: a.school.id,
          schoolBId: b.school.id,
          reason: a.tiebreakerNote || 'Critério de desempate nos quesitos'
        });
      }
    }

    if (division === 'especial') {
      // Última colocada do Grupo Especial é rebaixada para a Série Ouro (1 escola/ano)
      if (rankedList.length > 0) {
        const relegatedSchool = rankedList[rankedList.length - 1].school;
        relegatedSchoolIds.push(relegatedSchool.id);
      }
    } else if (division === 'ouro') {
      // Na transição 2027->2030 (enquanto Especial < 15), sobem 2 escolas (Campeã e Vice).
      // Após atingir 15 escolas no Especial, sobe apenas a Campeã.
      rankedList.slice(0, flow.ouroPromotedCount).forEach((item) => {
        promotedSchoolIds.push(item.school.id);
      });
      // Rebaixamento para a Série Prata (2 escolas, ou 1 no ano de ajuste fino para preservar 14 escolas na Ouro)
      if (flow.ouroRelegatedCount > 0) {
        rankedList.slice(-flow.ouroRelegatedCount).forEach((item) => {
          relegatedSchoolIds.push(item.school.id);
        });
      }
    } else if (division === 'prata') {
      rankedList.slice(0, flow.prataPromotedCount).forEach((item) => {
        promotedSchoolIds.push(item.school.id);
      });
      const relegatedSlice = rankedList.slice(-flow.prataRelegatedCount);
      relegatedSlice.forEach((item) => relegatedSchoolIds.push(item.school.id));
    } else if (division === 'bronze') {
      const promotedSlice = rankedList.slice(0, flow.bronzePromotedCount);
      promotedSlice.forEach((item) => promotedSchoolIds.push(item.school.id));

      const relegatedSlice = flow.bronzeRelegatedCount > 0 ? rankedList.slice(-flow.bronzeRelegatedCount) : [];
      relegatedSlice.forEach((item) => relegatedSchoolIds.push(item.school.id));
    } else if (division === 'avaliacao') {
      const promotedSlice = rankedList.slice(0, flow.avaliacaoPromotedCount);
      promotedSlice.forEach((item) => promotedSchoolIds.push(item.school.id));

      const afastadasSlice = flow.avaliacaoAfastadasCount > 0 ? rankedList.slice(-flow.avaliacaoAfastadasCount) : [];
      afastadasSlice.forEach((item) => relegatedSchoolIds.push(item.school.id));
    }

    return {
      division,
      year,
      schoolResults: paradeScores,
      championId,
      promotedSchoolIds,
      relegatedSchoolIds,
      tiebreakersApplied
    };
  }

  /**
   * Advances the game to the next year:
   * - Swaps promoted Série Ouro champion into Grupo Especial.
   * - Moves relegated Grupo Especial bottom school into Série Ouro.
   * - Dynamic between Série Ouro and Série Prata:
   *   "a Série Ouro deve ficar em 14 escolas. Então da primeira temporada até o numero
   *   de escolas da Série Ouro chegar nesse número rebaixe 2 escolas da Série Ouro e suba 1 da Prata
   *   após isso o rebaixamento entre eles deve ficar em 2 sendo rebaixadas da Série Ouro e 2 subindo da Prata."
   * - Distributes prize money & league payouts.
   * - Resets parade flags and updates history.
   */
  public static advanceToNextYear(
    allSchools: School[],
    especialResult: DivisionResult,
    ouroResult: DivisionResult,
    prataResult: DivisionResult,
    bronzeResult: DivisionResult,
    currentYear: number,
    history: YearHistory[],
    avaliacaoResult?: DivisionResult,
    quesitoOrders?: Partial<Record<DivisionId, QuesitoId[]>>,
    userSchoolId?: string | null
  ): {
    nextSchools: School[];
    nextYear: number;
    newHistory: YearHistory[];
    summary: {
      especialChampionName: string;
      especialRelegatedName: string;
      ouroChampionName: string;
      ouroPromotedNames: string[];
      ouroRelegatedNames: string[];
      prataChampionName: string;
      prataPromotedNames: string[];
      prataRelegatedNames: string[];
      bronzeChampionName: string;
      bronzePromotedNames: string[];
      bronzeRelegatedNames: string[];
      avaliacaoChampionName: string;
      avaliacaoPromotedNames: string[];
      avaliacaoAfastadasNames: string[];
      reactivatedSchoolNames: string[];
      newSchoolNames: string[];
      especialCountNextSeason: number;
      ouroCountNextSeason: number;
      prataCountNextSeason: number;
      bronzeCountNextSeason: number;
      avaliacaoCountNextSeason: number;
    };
  } {
    // Registra a divisão e status ativo de cada escola NA TEMPORADA ENCERRADA antes de acessos/rebaixamentos
    const previousDivisionById = new Map<string, DivisionId>(allSchools.map((s) => [s.id, s.division]));
    const wasActiveInEndedSeason = new Set<string>(
      allSchools.filter((s) => !s.isInactive && !s.inactive).map((s) => s.id)
    );

    const schoolMap = new Map(allSchools.map(s => [s.id, {
      ...s,
      honors: {
        ...s.honors,
        inGameAchievements: [...(s.honors?.inGameAchievements || [])]
      }
    }]));

    // Calculate final standings of all 5 divisions with custom drawn quesito order if available
    const isSchoolActive = (s: School) => !s.isInactive && !s.inactive;

    const espSchools = allSchools.filter(s => s.division === 'especial' && isSchoolActive(s));
    const espRanked = this.calculateStandings(espSchools, especialResult.schoolResults, 8, 3, undefined, true, quesitoOrders?.especial).rankedList;

    const ouroSchools = allSchools.filter(s => s.division === 'ouro' && isSchoolActive(s));
    const ouroRanked = this.calculateStandings(ouroSchools, ouroResult.schoolResults, 8, 3, undefined, true, quesitoOrders?.ouro).rankedList;

    const prataSchools = allSchools.filter(s => s.division === 'prata' && isSchoolActive(s));
    const prataRanked = this.calculateStandings(prataSchools, prataResult.schoolResults, 8, 3, undefined, true, quesitoOrders?.prata).rankedList;

    const bronzeSchools = allSchools.filter(s => s.division === 'bronze' && isSchoolActive(s));
    const bronzeRanked = this.calculateStandings(bronzeSchools, bronzeResult.schoolResults, 8, 3, undefined, true, quesitoOrders?.bronze).rankedList;

    const avaliacaoSchools = allSchools.filter(s => s.division === 'avaliacao' && isSchoolActive(s));
    const avaResult =
      avaliacaoResult ||
      this.finalizeSeasonDivision(
        'avaliacao',
        currentYear,
        avaliacaoSchools,
        this.simulateDivisionParades(avaliacaoSchools),
        ouroSchools.length,
        prataSchools.length,
        bronzeSchools.length,
        quesitoOrders?.avaliacao,
        espSchools.length
      );
    const avaliacaoRanked = this.calculateStandings(avaliacaoSchools, avaResult.schoolResults, 8, 3, undefined, true, quesitoOrders?.avaliacao).rankedList;

    const currentEspecialCount = espSchools.length;
    const currentOuroCount = ouroSchools.length;
    const currentPrataCount = prataSchools.length;
    const currentBronzeCount = bronzeSchools.length;
    const currentAvaliacaoCountInitial = avaliacaoSchools.length;

    const flow = this.getDivisionFlowCounts(
      currentEspecialCount,
      currentOuroCount,
      currentPrataCount,
      currentBronzeCount,
      currentAvaliacaoCountInitial
    );

    const ouroPromotedCount = flow.ouroPromotedCount;
    const ouroRelegatedCount = flow.ouroRelegatedCount;
    const prataPromotedCount = flow.prataPromotedCount;
    const prataRelegatedCount = flow.prataRelegatedCount;
    const bronzePromotedCount = flow.bronzePromotedCount;
    const bronzeRelegatedCount = flow.bronzeRelegatedCount;
    const avaliacaoPromotedCount = flow.avaliacaoPromotedCount;

    // Record In-Game achievements for Grupo Especial (2027 onwards)
    espRanked.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (!sch) return;

      if (item.rank === 1) {
        sch.championshipsEspecial = (sch.championshipsEspecial || 0) + 1;
        // Premiação financeira da campeã (R$ 4.4M classificação + R$ 5.72M Campeãs) é repassada integralmente via LigaFinancialService
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 10);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'especial',
          placement: 1,
          titleName: `Campeã do Grupo Especial ${currentYear}`,
          badgeType: 'champion_especial',
          totalScore: item.currentScore
        });
      } else if (item.rank === 2) {
        sch.runnerUpsEspecial = (sch.runnerUpsEspecial || 0) + 1;
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'especial',
          placement: 2,
          titleName: `Vice-Campeã do Grupo Especial ${currentYear}`,
          badgeType: 'vice_especial',
          totalScore: item.currentScore
        });
      } else if (item.rank <= 6) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'especial',
          placement: item.rank,
          titleName: `${item.rank}º Lugar - Desfile das Campeãs (G6) ${currentYear}`,
          badgeType: 'g6',
          totalScore: item.currentScore
        });
      } else if (item.rank === espRanked.length) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'especial',
          placement: item.rank,
          titleName: `Rebaixada para a Série Ouro (${currentYear})`,
          badgeType: 'relegated',
          totalScore: item.currentScore
        });
      } else {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'especial',
          placement: item.rank,
          titleName: `${item.rank}º Lugar no Grupo Especial ${currentYear}`,
          badgeType: 'regular',
          totalScore: item.currentScore
        });
      }
    });

    // Record In-Game achievements for Série Ouro
    const ouroRelegatedThreshold = ouroRanked.length - ouroRelegatedCount;
    ouroRanked.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (!sch) return;

      if (item.rank === 1) {
        sch.championshipsOuro = (sch.championshipsOuro || 0) + 1;
        // Premiação financeira da campeã da Série Ouro (R$ 2.000.000) e base fixa (R$ 1.8M) repassados via RepassesFinanceirosService
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 12);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'ouro',
          placement: 1,
          titleName: `Campeã da Série Ouro & Acesso ao Especial ${currentYear}`,
          badgeType: 'champion_ouro',
          totalScore: item.currentScore
        });
      } else if (item.rank === 2) {
        sch.runnerUpsOuro = (sch.runnerUpsOuro || 0) + 1;
        if (ouroPromotedCount >= 2) {
          sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 10);
        }
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'ouro',
          placement: 2,
          titleName: ouroPromotedCount >= 2
            ? `Vice-Campeã da Série Ouro & Acesso ao Especial ${currentYear}`
            : `Vice-Campeã da Série Ouro ${currentYear}`,
          badgeType: 'vice_ouro',
          totalScore: item.currentScore
        });
      } else if (item.rank > ouroRelegatedThreshold) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'ouro',
          placement: item.rank,
          titleName: `${item.rank}º Lugar - Rebaixada para a Série Prata (${currentYear})`,
          badgeType: 'relegated',
          totalScore: item.currentScore
        });
      } else {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'ouro',
          placement: item.rank,
          titleName: `${item.rank}º Lugar na Série Ouro ${currentYear}`,
          badgeType: 'regular',
          totalScore: item.currentScore
        });
      }
    });

    // Record In-Game achievements for Série Prata
    const prataRelegatedThreshold = prataRanked.length - prataRelegatedCount;
    prataRanked.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (!sch) return;

      if (item.rank === 1) {
        sch.championshipsPrata = (sch.championshipsPrata || 0) + 1;
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'prata',
          placement: 1,
          titleName: `Campeã da Série Prata & Acesso à Série Ouro ${currentYear}`,
          badgeType: 'champion_prata',
          totalScore: item.currentScore
        });
      } else if (item.rank === 2) {
        sch.runnerUpsPrata = (sch.runnerUpsPrata || 0) + 1;
        if (prataPromotedCount >= 2) {
          sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 10);
        }
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'prata',
          placement: 2,
          titleName: prataPromotedCount >= 2
            ? `Vice-Campeã da Série Prata & Acesso à Série Ouro ${currentYear}`
            : `Vice-Campeã da Série Prata ${currentYear}`,
          badgeType: 'vice_prata',
          totalScore: item.currentScore
        });
      } else if (item.rank > prataRelegatedThreshold) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'prata',
          placement: item.rank,
          titleName: `${item.rank}º Lugar - Rebaixada para a Série Bronze (${currentYear})`,
          badgeType: 'relegated',
          totalScore: item.currentScore
        });
      } else {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'prata',
          placement: item.rank,
          titleName: `${item.rank}º Lugar na Série Prata ${currentYear}`,
          badgeType: 'regular',
          totalScore: item.currentScore
        });
      }
    });

    // Record In-Game achievements for Série Bronze
    const bronzeRelegatedThreshold = bronzeRelegatedCount > 0 ? bronzeRanked.length - bronzeRelegatedCount : Infinity;
    bronzeRanked.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (!sch) return;

      if (item.rank === 1) {
        sch.championshipsBronze = (sch.championshipsBronze || 0) + 1;
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'bronze',
          placement: 1,
          titleName: `Campeã da Série Bronze & Acesso à Série Prata ${currentYear}`,
          badgeType: 'champion_bronze',
          totalScore: item.currentScore
        });
      } else if (item.rank === 2) {
        sch.runnerUpsBronze = (sch.runnerUpsBronze || 0) + 1;
        if (bronzePromotedCount >= 2) {
          sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 10);
        }
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'bronze',
          placement: 2,
          titleName: bronzePromotedCount >= 2
            ? `Vice-Campeã da Série Bronze & Acesso à Série Prata ${currentYear}`
            : `Vice-Campeã da Série Bronze ${currentYear}`,
          badgeType: 'vice_bronze',
          totalScore: item.currentScore
        });
      } else if (item.rank === 3) {
        if (bronzePromotedCount >= 3) {
          sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 8);
          sch.honors.inGameAchievements.push({
            year: currentYear,
            division: 'bronze',
            placement: 3,
            titleName: `3º Lugar da Série Bronze & Acesso à Série Prata ${currentYear}`,
            badgeType: 'promoted_bronze',
            totalScore: item.currentScore
          });
        } else {
          sch.honors.inGameAchievements.push({
            year: currentYear,
            division: 'bronze',
            placement: 3,
            titleName: `3º Lugar na Série Bronze ${currentYear}`,
            badgeType: 'regular',
            totalScore: item.currentScore
          });
        }
      } else if (item.rank > bronzeRelegatedThreshold) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'bronze',
          placement: item.rank,
          titleName: `${item.rank}º Lugar - Rebaixada para o Grupo de Avaliação (${currentYear})`,
          badgeType: 'relegated',
          totalScore: item.currentScore
        });
      } else {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'bronze',
          placement: item.rank,
          titleName: `${item.rank}º Lugar na Série Bronze ${currentYear}`,
          badgeType: 'regular',
          totalScore: item.currentScore
        });
      }
    });

    // Record In-Game achievements for Grupo de Avaliação
    // Number of bottom schools suspended / afastadas: no mínimo 5 últimas colocadas são afastadas a cada carnaval
    const currentAvaliacaoCount = avaliacaoSchools.length;
    const neededAfastadas = Math.max(5, (currentAvaliacaoCount - avaliacaoPromotedCount + bronzeRelegatedCount + 5) - 20);
    const avaliacaoAfastadasThreshold = avaliacaoRanked.length - neededAfastadas;

    avaliacaoRanked.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (!sch) return;

      if (item.rank === 1) {
        sch.championshipsAvaliacao = (sch.championshipsAvaliacao || 0) + 1;
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'avaliacao',
          placement: 1,
          titleName: `Campeã do Grupo de Avaliação & Acesso à Série Bronze ${currentYear}`,
          badgeType: 'champion_avaliacao',
          totalScore: item.currentScore
        });
      } else if (item.rank === 2) {
        sch.runnerUpsAvaliacao = (sch.runnerUpsAvaliacao || 0) + 1;
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 10);
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'avaliacao',
          placement: 2,
          titleName: `Vice-Campeã do Grupo de Avaliação & Acesso à Série Bronze ${currentYear}`,
          badgeType: 'vice_avaliacao',
          totalScore: item.currentScore
        });
      } else if (item.rank === 3) {
        if (avaliacaoPromotedCount >= 3) {
          sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 8);
          sch.honors.inGameAchievements.push({
            year: currentYear,
            division: 'avaliacao',
            placement: 3,
            titleName: `3º Lugar no Grupo de Avaliação & Acesso à Série Bronze ${currentYear}`,
            badgeType: 'promoted_avaliacao',
            totalScore: item.currentScore
          });
        } else {
          sch.honors.inGameAchievements.push({
            year: currentYear,
            division: 'avaliacao',
            placement: 3,
            titleName: `3º Lugar no Grupo de Avaliação ${currentYear}`,
            badgeType: 'regular',
            totalScore: item.currentScore
          });
        }
      } else if (item.rank > avaliacaoAfastadasThreshold) {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'avaliacao',
          placement: item.rank,
          titleName: `${item.rank}º Lugar - Afastada temporariamente do Carnaval (${currentYear})`,
          badgeType: 'suspended',
          totalScore: item.currentScore
        });
      } else {
        sch.honors.inGameAchievements.push({
          year: currentYear,
          division: 'avaliacao',
          placement: item.rank,
          titleName: `${item.rank}º Lugar no Grupo de Avaliação ${currentYear}`,
          badgeType: 'regular',
          totalScore: item.currentScore
        });
      }
    });

    // 1. Move Especial relegated school (last place) to Série Ouro
    const especialRelegatedId = especialResult.relegatedSchoolIds[0] || espRanked[espRanked.length - 1]?.school.id;
    const especialRelegated = schoolMap.get(especialRelegatedId);
    if (especialRelegated) {
      especialRelegated.division = 'ouro';
      especialRelegated.fanBaseMorale = Math.max(50, especialRelegated.fanBaseMorale - 15);
    }

    // 2. Promote Série Ouro top schools to Grupo Especial (2 while Especial < 15: 2027->2030, then 1)
    const ouroChamp = schoolMap.get(ouroResult.championId) || ouroRanked[0]?.school;
    const ouroPromotedItems = ouroRanked.slice(0, ouroPromotedCount);
    const ouroPromotedNames: string[] = [];
    ouroPromotedItems.forEach((item) => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'especial';
        ouroPromotedNames.push(sch.name);
      }
    });

    // 3. Relegate bottom schools from Série Ouro to Série Prata (2 normalmente; 1 no ajuste fino de 2029)
    const ouroRelegatedItems = ouroRelegatedCount > 0 ? ouroRanked.slice(-ouroRelegatedCount) : [];
    const ouroRelegatedNames: string[] = [];
    ouroRelegatedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'prata';
        sch.fanBaseMorale = Math.max(50, sch.fanBaseMorale - 15);
        ouroRelegatedNames.push(sch.name);
      }
    });

    // 4. Promote 1 (or 2) schools from Série Prata to Série Ouro
    const prataPromotedItems = prataRanked.slice(0, prataPromotedCount);
    const prataPromotedNames: string[] = [];
    prataPromotedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'ouro';
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        prataPromotedNames.push(sch.name);
      }
    });

    // 5. Relegate bottom schools from Série Prata to Série Bronze (4 while >16, then 3 when 16)
    const prataRelegatedItems = prataRanked.slice(-prataRelegatedCount);
    const prataRelegatedNames: string[] = [];
    prataRelegatedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'bronze';
        sch.fanBaseMorale = Math.max(50, sch.fanBaseMorale - 12);
        prataRelegatedNames.push(sch.name);
      }
    });

    // 6. Promote schools from Série Bronze to Série Prata (1 while Prata >16, then 3 when 16)
    const bronzePromotedItems = bronzeRanked.slice(0, bronzePromotedCount);
    const bronzePromotedNames: string[] = [];
    bronzePromotedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'prata';
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        bronzePromotedNames.push(sch.name);
      }
    });

    // 7. Relegate bottom schools from Série Bronze to Grupo de Avaliação (until Bronze reaches 18, then 3 when 18)
    const bronzeRelegatedItems = bronzeRelegatedCount > 0 ? bronzeRanked.slice(-bronzeRelegatedCount) : [];
    const bronzeRelegatedNames: string[] = [];
    bronzeRelegatedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'avaliacao';
        sch.isInactive = false;
        sch.inactive = false;
        sch.fanBaseMorale = Math.max(50, sch.fanBaseMorale - 12);
        bronzeRelegatedNames.push(sch.name);
      }
    });

    // 8. Promote top schools from Grupo de Avaliação to Série Bronze (2 while Bronze >18, then 3 when 18)
    const avaliacaoPromotedItems = avaliacaoRanked.slice(0, avaliacaoPromotedCount);
    const avaliacaoPromotedNames: string[] = [];
    avaliacaoPromotedItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.division = 'bronze';
        sch.isInactive = false;
        sch.inactive = false;
        sch.fanBaseMorale = Math.min(100, sch.fanBaseMorale + 15);
        avaliacaoPromotedNames.push(sch.name);
      }
    });

    // 9. Afastamento in Grupo de Avaliação (bottom schools, minimum 1 year out)
    const avaliacaoAfastadasItems = neededAfastadas > 0 ? avaliacaoRanked.slice(-neededAfastadas) : [];
    const avaliacaoAfastadasNames: string[] = [];
    avaliacaoAfastadasItems.forEach(item => {
      const sch = schoolMap.get(item.school.id);
      if (sch) {
        sch.isInactive = true;
        sch.inactive = true;
        sch.inactiveYearsCount = 0;
        sch.suspensionReason = 'Afastada pelo regulamento da LIGA para reestruturação financeira e institucional (mínimo 1 ano fora)';
        sch.fanBaseMorale = Math.max(45, sch.fanBaseMorale - 15);
        avaliacaoAfastadasNames.push(sch.name);
      }
    });

    // 10. Increment inactive years for other inactive schools (minimum 1 year out enforced)
    schoolMap.forEach(sch => {
      if ((sch.isInactive || sch.inactive) && !avaliacaoAfastadasNames.includes(sch.name)) {
        sch.inactiveYearsCount = (sch.inactiveYearsCount || 0) + 1;
      }
    });

    // 11. Reativação e Criação de Escolas no Grupo de Avaliação:
    // Regulamento: 5 escolas são reativadas ou criadas por ano para disputar o Grupo de Avaliação (mínimo de 5 agremiações ingressantes, respeitando o teto de 20).
    const activeAvaliacaoAfterMovements = currentAvaliacaoCount - avaliacaoPromotedCount + bronzeRelegatedCount - neededAfastadas;
    const remainingSlots = Math.max(0, 20 - activeAvaliacaoAfterMovements);
    const targetIngressantes = Math.min(remainingSlots, Math.max(5, 20 - activeAvaliacaoAfterMovements));

    const eligibleInactive = Array.from(schoolMap.values()).filter(
      (s) => (s.isInactive || s.inactive) && (s.inactiveYearsCount || 0) >= 1 && !avaliacaoAfastadasNames.includes(s.name)
    );

    const reactivatedSchoolNames: string[] = [];
    const newSchoolNames: string[] = [];

    // Prioriza reativar escolas afastadas/históricas com elegibilidade e, caso faltem, cria novas agremiações fundadas
    for (let i = 0; i < targetIngressantes; i++) {
      if (eligibleInactive.length > 0) {
        // Escolhe uma inativa elegível
        const randomIndex = Math.floor(Math.random() * eligibleInactive.length);
        const [chosen] = eligibleInactive.splice(randomIndex, 1);
        const wasBloco = Boolean(
          chosen.isBlocoCarnavalesco ||
          chosen.federation === 'FBCERJ' ||
          (chosen.denomination && chosen.denomination !== 'G.R.E.S.')
        );
        chosen.isInactive = false;
        chosen.inactive = false;
        chosen.inactiveYearsCount = 0;
        chosen.suspensionReason = undefined;
        chosen.inactiveReason = undefined;
        chosen.isBlocoCarnavalesco = false;
        chosen.federation = 'SUPERLIGA';
        if (wasBloco) {
          chosen.denomination = 'G.R.E.S.';
          const rawCorp = chosen.corporateName || chosen.name;
          let updatedCorp = rawCorp
            .replace(/Grêmio Recreativo Bloco Carnavalesco e Cultural/gi, 'Grêmio Recreativo Escola de Samba')
            .replace(/Grêmio Recreativo Bloco Carnavalesco/gi, 'Grêmio Recreativo Escola de Samba')
            .replace(/Centro Cultural Bloco Carnavalesco/gi, 'Grêmio Recreativo Escola de Samba')
            .replace(/Bloco Carnavalesco Cultural e Recreativo/gi, 'Grêmio Recreativo Escola de Samba')
            .replace(/^GRBCC\s+/gi, 'GRES ')
            .replace(/^GRBC\s+/gi, 'GRES ')
            .replace(/^CCBC\s+/gi, 'GRES ')
            .replace(/^BCCR\s+/gi, 'GRES ');
          if (!updatedCorp.startsWith('GRES') && !updatedCorp.startsWith('Grêmio Recreativo Escola de Samba')) {
            updatedCorp = `Grêmio Recreativo Escola de Samba ${chosen.name}`;
          }
          chosen.corporateName = updatedCorp;
        }
        chosen.division = 'avaliacao';
        chosen.budget = DemonstrativoFinanceiroService.calcularReceitasIgualitariasAbertura('avaliacao').totalIgualitarioBruto; // Ajuda de custo igualitária do Grupo de Avaliação (G7)
        chosen.fanBaseMorale = 80;
        chosen.rehearsalLevel = 72;
        chosen.barracaoProgress = 70;
        reactivatedSchoolNames.push(chosen.name);
      } else {
        // Sem inativas elegíveis disponíveis: funda uma nova escola aleatória
        const newSchool = generateRandomCarnavalSchool(currentYear + 1, Array.from(schoolMap.keys()));
        newSchool.budget = DemonstrativoFinanceiroService.calcularReceitasIgualitariasAbertura('avaliacao').totalIgualitarioBruto; // Ajuda de custo igualitária (G7)
        schoolMap.set(newSchool.id, newSchool);
        newSchoolNames.push(newSchool.name);
      }
    }

    const prataChamp = schoolMap.get(prataResult.championId) || prataRanked[0]?.school;
    const bronzeChamp = schoolMap.get(bronzeResult.championId) || bronzeRanked[0]?.school;
    const avaliacaoChamp = schoolMap.get(avaResult?.championId || '') || avaliacaoRanked[0]?.school;
    const avaliacaoVice = avaliacaoRanked[1]?.school;

    const nextEspecialCount = flow.nextEspecialCount;
    const nextOuroCount = flow.nextOuroCount;
    const nextPrataCount = flow.nextPrataCount;
    const nextBronzeCount = flow.nextBronzeCount;
    const nextAvaliacaoCount = activeAvaliacaoAfterMovements + reactivatedSchoolNames.length + newSchoolNames.length;

    // Resolve o título oficial do enredo desfilado por cada agremiação na temporada encerrada
    const endedSeasonEnredoById = new Map<string, string>();
    allSchools.forEach((s: School) => {
      if (!wasActiveInEndedSeason.has(s.id)) return;
      const title =
        s.currentEnredo?.title ||
        (s as any).enredo ||
        (s as any).tituloEnredo;
      if (title && !title.includes('SAMPLE')) {
        endedSeasonEnredoById.set(s.id, title);
      }
    });

    const getEndedSeasonEnredo = (school: School): string | undefined => {
      return (
        endedSeasonEnredoById.get(school.id) ||
        school.currentEnredo?.title ||
        (school as any).enredo ||
        (school as any).tituloEnredo
      );
    };

    // Compute standings summary for history and Liga financial distribution (preserving each school's enredo)
    const espStandings = espRanked.map(r => ({
      rank: r.rank,
      schoolId: r.school.id,
      schoolName: cleanSchoolName(r.school),
      totalScore: r.currentScore,
      enredo: getEndedSeasonEnredo(r.school)
    }));

    const ouroStandings = ouroRanked.map(r => ({
      rank: r.rank,
      schoolId: r.school.id,
      schoolName: cleanSchoolName(r.school),
      totalScore: r.currentScore,
      enredo: getEndedSeasonEnredo(r.school)
    }));

    const prataStandings = prataRanked.map(r => ({
      rank: r.rank,
      schoolId: r.school.id,
      schoolName: cleanSchoolName(r.school),
      totalScore: r.currentScore,
      enredo: getEndedSeasonEnredo(r.school)
    }));

    const bronzeStandings = bronzeRanked.map(r => ({
      rank: r.rank,
      schoolId: r.school.id,
      schoolName: cleanSchoolName(r.school),
      totalScore: r.currentScore,
      enredo: getEndedSeasonEnredo(r.school)
    }));

    const avaliacaoStandings = avaliacaoRanked.map(r => ({
      rank: r.rank,
      schoolId: r.school.id,
      schoolName: cleanSchoolName(r.school),
      totalScore: r.currentScore,
      enredo: getEndedSeasonEnredo(r.school)
    }));

    // Calculate official LIGA financial report for Grupo Especial
    const espLigaReport = LigaFinancialService.calculateSeasonFinancials(currentYear, espStandings, allSchools);

    // Calculate official repasses for Série Ouro (Base fixa R$ 1.8M + Premiação de Classificação e rateio R$ 800k)
    const ouroExtratos = RepassesFinanceirosService.calcularRepassesSerieOuro(
      ouroStandings.map((s) => ({ escolaId: s.schoolId, nomeEscola: s.schoolName, posicao: s.rank }))
    );

    // Calculate official repasses for Série Prata (R$ 1.5M dividido igualmente + R$ 80k TV + Premiações Top 3)
    const prataExtratos = RepassesFinanceirosService.calcularRepassesSeriePrata(
      prataStandings.map((s) => ({ escolaId: s.schoolId, nomeEscola: s.schoolName, posicao: s.rank }))
    );

    // Calculate official repasses for Série Bronze (R$ 80k para todas + Premiações Top 3)
    const bronzeExtratos = RepassesFinanceirosService.calcularRepassesSerieBronze(
      bronzeStandings.map((s) => ({ escolaId: s.schoolId, nomeEscola: s.schoolName, posicao: s.rank }))
    );

    // Calculate official repasses for Grupo de Avaliação (R$ 0 repasse fixo + Premiações Top 3)
    const avaliacaoExtratos = RepassesFinanceirosService.calcularRepassesGrupoAvaliacao(
      avaliacaoStandings.map((s) => ({ escolaId: s.schoolId, nomeEscola: s.schoolName, posicao: s.rank }))
    );

    // Reset parade flags, process Economic Committee close + next-season equalitarian opening, and assign unique enredos
    const usedEnredoTitlesThisSeason = new Set<string>();
    const updatedSchools: School[] = Array.from(schoolMap.values()).map((s) => {
      let isInactive = Boolean(s.isInactive || s.inactive);
      let suspensionReason = s.suspensionReason;
      let inactiveYearsCount = s.inactiveYearsCount;

      const ligaPayout = LigaFinancialService.getSchoolPayout(espLigaReport, s.id);
      const ouroPayout = ouroExtratos.find(
        (ext) => ext.escolaId === s.id || ext.nomeEscola.toLowerCase() === s.name.toLowerCase()
      );
      const prataPayout = prataExtratos.find(
        (ext) => ext.escolaId === s.id || ext.nomeEscola.toLowerCase() === s.name.toLowerCase()
      );
      const bronzePayout = bronzeExtratos.find(
        (ext) => ext.escolaId === s.id || ext.nomeEscola.toLowerCase() === s.name.toLowerCase()
      );
      const avaliacaoPayout = avaliacaoExtratos.find(
        (ext) => ext.escolaId === s.id || ext.nomeEscola.toLowerCase() === s.name.toLowerCase()
      );

      // Premiações decorrentes de classificação e Desfile das Campeãs (entregues estritamente pós-Carnaval)
      let premioPosCarnaval = 0;
      if (ligaPayout) {
        premioPosCarnaval = ligaPayout.classificationPrize + ligaPayout.totalBonusCampeas;
      } else if (ouroPayout) {
        premioPosCarnaval = ouroPayout.premiacaoClassificacao;
      } else if (prataPayout) {
        premioPosCarnaval = prataPayout.premiacaoClassificacao;
      } else if (bronzePayout) {
        premioPosCarnaval = bronzePayout.premiacaoClassificacao;
      } else if (avaliacaoPayout) {
        premioPosCarnaval = avaliacaoPayout.premiacaoClassificacao;
      }

      // Staff expenses
      const staffTotalSalary = isInactive ? 0 : Object.values(s.staff).reduce((acc, member) => acc + member.salary, 0);

      let nextBudget = s.budget;
      let nextComiteEconomico = s.comiteEconomico;
      let nextFinancas = s.financas;

      if (!isInactive) {
        if (wasActiveInEndedSeason.has(s.id)) {
          const divisaoTemporadaEncerrada = previousDivisionById.get(s.id) || s.division;
          const fechamento = DemonstrativoFinanceiroService.processarFechamentoEAberturaTemporada({
            school: s,
            divisaoTemporadaEncerrada,
            divisaoProximaTemporada: s.division,
            anoEncerrado: currentYear,
            premioPosCarnaval,
            folhaEquipeAnual: staffTotalSalary,
            totalEscolasPrataProximaTemporada: Math.max(1, nextPrataCount),
            isPlayerSchool: Boolean(userSchoolId && s.id === userSchoolId)
          });

          nextBudget = fechamento.budgetFinal;
          nextComiteEconomico = fechamento.comiteEconomico;
          nextFinancas = s.financas
            ? {
                ...s.financas,
                saldoCaixa: fechamento.budgetFinal,
                prestacaoContasUltimoAno: fechamento.prestacaoContas
              }
            : undefined;

          if (fechamento.impedidaAvaliacao) {
            isInactive = true;
            inactiveYearsCount = 0;
            suspensionReason = fechamento.suspensionReason;
            if (!avaliacaoAfastadasNames.includes(s.name)) {
              avaliacaoAfastadasNames.push(s.name);
            }
          }
        } else {
          // Escola recém-reativada ou fundada para a nova temporada: inicia com valores igualitários da divisão
          const abertura = DemonstrativoFinanceiroService.calcularReceitasIgualitariasAbertura(
            s.division,
            Math.max(1, nextPrataCount)
          );
          nextBudget = abertura.totalIgualitarioBruto;
          nextComiteEconomico = DemonstrativoFinanceiroService.getOrInitEstadoComite(s, currentYear + 1);
          nextComiteEconomico.receitasIniciaisCreditadasAno = currentYear + 1;
        }
      }

      // Slight natural attribute evolution (+/- 1-2 points)
      const evolveAttr = (val: number) => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
        return Math.min(99, Math.max(68, val + delta));
      };

      const cons = getSchoolConsolidatedStats(s);

      let updatedPastTitles = s.pastEnredoTitles ? [...s.pastEnredoTitles] : [];
      let updatedEnredoHistory = s.enredoHistory ? [...s.enredoHistory] : [];

      // 1) Arquiva o enredo da temporada encerrada (currentYear) ESTRITAMENTE para agremiações
      // que realmente desfilaram em `currentYear` — inclusive aquelas que acabaram afastadas/suspensas
      // ao fim da apuração, e NUNCA para escolas recém-criadas ou reativadas para `currentYear + 1`.
      if (wasActiveInEndedSeason.has(s.id)) {
        const priorTitle = endedSeasonEnredoById.get(s.id) || s.currentEnredo?.title;
        if (priorTitle && !priorTitle.includes('SAMPLE')) {
          if (!updatedPastTitles.includes(priorTitle)) {
            updatedPastTitles = [...updatedPastTitles, priorTitle];
          }
          if (!updatedEnredoHistory.some(h => h.year === currentYear)) {
            updatedEnredoHistory = [...updatedEnredoHistory, { year: currentYear, enredo: priorTitle }];
          }
        }
      }

      // 2) Novo ciclo de enredo para a próxima temporada (currentYear + 1):
      // Todas as escolas ativas começam sem enredo definido para o próximo Carnaval e recebem
      // cronograma escalonado de 1º de março a 31 de julho (regra do Samba Manager).
      // O enredo da temporada encerrada já foi preservado acima em pastEnredoTitles e enredoHistory.
      const nextEnredo: Enredo | undefined = undefined;
      let nextLifecycle = undefined;

      if (!isInactive) {
        suspensionReason = undefined;
        nextLifecycle = {
          seasonYear: currentYear + 1,
          stage: 'sem_enredo' as const,
          schedule: createStaggeredScheduleForSchool(s.id, currentYear + 1),
          synopsisApproved: false,
          announcementNewsPublished: false
        };
      }

      return {
        ...s,
        isInactive,
        inactive: isInactive,
        inactiveYearsCount,
        suspensionReason,
        inactiveReason: isInactive ? s.inactiveReason : undefined,
        championshipsEspecial: cons.totalEspecialTitles,
        runnerUpsEspecial: cons.totalEspecialVices,
        championshipsOuro: cons.totalOuroTitles,
        runnerUpsOuro: cons.totalOuroVices,
        championshipsPrata: cons.totalPrataTitles,
        runnerUpsPrata: cons.totalPrataVices,
        championshipsBronze: cons.totalBronzeTitles,
        runnerUpsBronze: cons.totalBronzeVices,
        championshipsAvaliacao: cons.totalAvaliacaoTitles,
        runnerUpsAvaliacao: cons.totalAvaliacaoVices,
        budget: nextBudget,
        comiteEconomico: nextComiteEconomico,
        ...(nextFinancas ? { financas: nextFinancas } : {}),
        rehearsalLevel: 70,
        barracaoProgress: 70,
        technicalParadeDone: false,
        currentEnredo: nextEnredo,
        enredoLifecycle: nextLifecycle,
        customParadeScript: undefined,
        enredo: undefined,
        tituloEnredo: undefined,
        temaEnredo: undefined,
        sinopseEnredo: undefined,
        complexidadeEnredo: undefined,
        pastEnredoTitles: updatedPastTitles,
        enredoHistory: updatedEnredoHistory,
        attributes: {
          bateria: evolveAttr(s.attributes.bateria),
          comissaoDeFrente: evolveAttr(s.attributes.comissaoDeFrente),
          evolucao: evolveAttr(s.attributes.evolucao),
          harmonia: evolveAttr(s.attributes.harmonia),
          enredo: evolveAttr(s.attributes.enredo),
          fantasias: evolveAttr(s.attributes.fantasias),
          alegorias: evolveAttr(s.attributes.alegorias),
          sambaEnredo: evolveAttr(s.attributes.sambaEnredo),
          mestreSalaPortaBandeira: evolveAttr(s.attributes.mestreSalaPortaBandeira)
        }
      };
    });

    // Registra os enredos da temporada encerrada sob todas as chaves de identificação (id, nome completo, nome limpo e nome curto)
    // garantindo consulta confiável para escolas originais, reativadas e recém-criadas em todos os históricos e tabelas.
    const schoolEnredosRecord: Record<string, string> = {};
    allSchools.forEach((s: School) => {
      if (!wasActiveInEndedSeason.has(s.id)) return;
      const title = endedSeasonEnredoById.get(s.id) || s.currentEnredo?.title || (s as any).enredo || (s as any).tituloEnredo;
      if (title) {
        schoolEnredosRecord[s.id] = title;
        schoolEnredosRecord[s.name] = title;
        const cleaned = cleanSchoolName(s);
        if (cleaned) schoolEnredosRecord[cleaned] = title;
        if (s.shortName) schoolEnredosRecord[s.shortName] = title;
      }
    });

    const espChampStaffCarnavalesco = espRanked[0]?.school?.staff?.carnavalesco;
    const espChampCarnavalescoNames = extractCarnavalescoNamesFromStaff(espChampStaffCarnavalesco);
    const espChampStaffInterprete = espRanked[0]?.school?.staff?.interprete;
    const espChampInterpreteNames = extractInterpreteNamesFromStaff(espChampStaffInterprete);

    const ouroChampStaffCarnavalesco = ouroChamp?.staff?.carnavalesco;
    const ouroChampCarnavalescoNames = extractCarnavalescoNamesFromStaff(ouroChampStaffCarnavalesco);
    const ouroChampStaffInterprete = ouroChamp?.staff?.interprete;
    const ouroChampInterpreteNames = extractInterpreteNamesFromStaff(ouroChampStaffInterprete);

    const prataChampStaffCarnavalesco = prataChamp?.staff?.carnavalesco;
    const prataChampCarnavalescoNames = extractCarnavalescoNamesFromStaff(prataChampStaffCarnavalesco);
    const prataChampStaffInterprete = prataChamp?.staff?.interprete;
    const prataChampInterpreteNames = extractInterpreteNamesFromStaff(prataChampStaffInterprete);

    const bronzeChampStaffCarnavalesco = bronzeChamp?.staff?.carnavalesco;
    const bronzeChampCarnavalescoNames = extractCarnavalescoNamesFromStaff(bronzeChampStaffCarnavalesco);
    const bronzeChampStaffInterprete = bronzeChamp?.staff?.interprete;
    const bronzeChampInterpreteNames = extractInterpreteNamesFromStaff(bronzeChampStaffInterprete);

    const avaliacaoChampStaffCarnavalesco = avaliacaoChamp?.staff?.carnavalesco;
    const avaliacaoChampCarnavalescoNames = extractCarnavalescoNamesFromStaff(avaliacaoChampStaffCarnavalesco);
    const avaliacaoChampStaffInterprete = avaliacaoChamp?.staff?.interprete;
    const avaliacaoChampInterpreteNames = extractInterpreteNamesFromStaff(avaliacaoChampStaffInterprete);

    const cleanedNewSchoolNames = newSchoolNames.map(n => cleanSchoolName(n));

    const historyRecord: YearHistory = {
      year: currentYear,
      especialChampion: cleanSchoolName(espRanked[0]?.school) || 'Desconhecida',
      especialChampionCarnavalesco:
        espChampCarnavalescoNames.length > 0
          ? espChampCarnavalescoNames.join(', ')
          : espChampStaffCarnavalesco?.name,
      especialChampionCarnavalescoNames: espChampCarnavalescoNames,
      especialChampionInterprete:
        espChampInterpreteNames.length > 0
          ? espChampInterpreteNames.join(' e ')
          : espChampStaffInterprete?.name,
      especialChampionInterpreteNames: espChampInterpreteNames,
      especialRelegated: especialRelegated ? [cleanSchoolName(especialRelegated)] : [],
      ouroChampion: ouroChamp ? cleanSchoolName(ouroChamp) : 'Desconhecida',
      ouroPromoted: ouroPromotedNames.map(n => cleanSchoolName(n)),
      ouroChampionCarnavalesco:
        ouroChampCarnavalescoNames.length > 0
          ? ouroChampCarnavalescoNames.join(', ')
          : ouroChampStaffCarnavalesco?.name,
      ouroChampionCarnavalescoNames: ouroChampCarnavalescoNames,
      ouroChampionInterprete:
        ouroChampInterpreteNames.length > 0
          ? ouroChampInterpreteNames.join(' e ')
          : ouroChampStaffInterprete?.name,
      ouroChampionInterpreteNames: ouroChampInterpreteNames,
      ouroRelegated: ouroRelegatedNames.map(n => cleanSchoolName(n)),
      prataChampion: prataChamp ? cleanSchoolName(prataChamp) : 'Desconhecida',
      prataPromoted: prataPromotedNames.map(n => cleanSchoolName(n)),
      prataChampionCarnavalesco:
        prataChampCarnavalescoNames.length > 0
          ? prataChampCarnavalescoNames.join(', ')
          : prataChampStaffCarnavalesco?.name,
      prataChampionCarnavalescoNames: prataChampCarnavalescoNames,
      prataChampionInterprete:
        prataChampInterpreteNames.length > 0
          ? prataChampInterpreteNames.join(' e ')
          : prataChampStaffInterprete?.name,
      prataChampionInterpreteNames: prataChampInterpreteNames,
      prataRelegated: prataRelegatedNames.map(n => cleanSchoolName(n)),
      bronzeChampion: bronzeChamp ? cleanSchoolName(bronzeChamp) : 'Desconhecida',
      bronzePromoted: bronzePromotedNames.map(n => cleanSchoolName(n)),
      bronzeChampionCarnavalesco:
        bronzeChampCarnavalescoNames.length > 0
          ? bronzeChampCarnavalescoNames.join(', ')
          : bronzeChampStaffCarnavalesco?.name,
      bronzeChampionCarnavalescoNames: bronzeChampCarnavalescoNames,
      bronzeChampionInterprete:
        bronzeChampInterpreteNames.length > 0
          ? bronzeChampInterpreteNames.join(' e ')
          : bronzeChampStaffInterprete?.name,
      bronzeChampionInterpreteNames: bronzeChampInterpreteNames,
      bronzeRelegated: bronzeRelegatedNames.map(n => cleanSchoolName(n)),
      avaliacaoChampion: avaliacaoChamp ? cleanSchoolName(avaliacaoChamp) : 'Desconhecida',
      avaliacaoRunnerUp: avaliacaoVice ? cleanSchoolName(avaliacaoVice) : (avaliacaoStandings.length > 1 ? avaliacaoStandings[1]?.schoolName : undefined),
      avaliacaoPromoted: avaliacaoPromotedNames.map(n => cleanSchoolName(n)),
      avaliacaoChampionCarnavalesco:
        avaliacaoChampCarnavalescoNames.length > 0
          ? avaliacaoChampCarnavalescoNames.join(', ')
          : avaliacaoChampStaffCarnavalesco?.name,
      avaliacaoChampionCarnavalescoNames: avaliacaoChampCarnavalescoNames,
      avaliacaoChampionInterprete:
        avaliacaoChampInterpreteNames.length > 0
          ? avaliacaoChampInterpreteNames.join(' e ')
          : avaliacaoChampStaffInterprete?.name,
      avaliacaoChampionInterpreteNames: avaliacaoChampInterpreteNames,
      avaliacaoRelegated: avaliacaoAfastadasNames.map(n => cleanSchoolName(n)),
      avaliacaoSuspended: avaliacaoAfastadasNames.map(n => cleanSchoolName(n)),
      especialStandings: espStandings,
      ouroStandings: ouroStandings,
      prataStandings: prataStandings,
      bronzeStandings: bronzeStandings,
      avaliacaoStandings: avaliacaoStandings,
      schoolEnredos: schoolEnredosRecord,
      reactivatedSchools: reactivatedSchoolNames.map(n => cleanSchoolName(n)),
      newSchoolsCreated: cleanedNewSchoolNames,
      newSchools: cleanedNewSchoolNames,
      ligaFinancialReport: espLigaReport,
      ouroFinancialReport: ouroExtratos,
      prataFinancialReport: prataExtratos,
      bronzeFinancialReport: bronzeExtratos,
      avaliacaoFinancialReport: avaliacaoExtratos
    };

    return {
      nextSchools: updatedSchools,
      nextYear: currentYear + 1,
      newHistory: [historyRecord, ...history],
      summary: {
        especialChampionName: cleanSchoolName(espRanked[0]?.school) || '',
        especialRelegatedName: cleanSchoolName(especialRelegated) || '',
        ouroChampionName: cleanSchoolName(ouroChamp) || '',
        ouroPromotedNames: ouroPromotedNames.map(n => cleanSchoolName(n)),
        ouroRelegatedNames: ouroRelegatedNames.map(n => cleanSchoolName(n)),
        prataChampionName: cleanSchoolName(prataChamp) || '',
        prataPromotedNames: prataPromotedNames.map(n => cleanSchoolName(n)),
        prataRelegatedNames: prataRelegatedNames.map(n => cleanSchoolName(n)),
        bronzeChampionName: cleanSchoolName(bronzeChamp) || '',
        bronzePromotedNames: bronzePromotedNames.map(n => cleanSchoolName(n)),
        bronzeRelegatedNames: bronzeRelegatedNames.map(n => cleanSchoolName(n)),
        avaliacaoChampionName: cleanSchoolName(avaliacaoChamp) || '',
        avaliacaoPromotedNames: avaliacaoPromotedNames.map(n => cleanSchoolName(n)),
        avaliacaoAfastadasNames: avaliacaoAfastadasNames.map(n => cleanSchoolName(n)),
        reactivatedSchoolNames,
        newSchoolNames,
        especialCountNextSeason: nextEspecialCount,
        ouroCountNextSeason: nextOuroCount,
        prataCountNextSeason: nextPrataCount,
        bronzeCountNextSeason: nextBronzeCount,
        avaliacaoCountNextSeason: nextAvaliacaoCount
      }
    };
  }
}
