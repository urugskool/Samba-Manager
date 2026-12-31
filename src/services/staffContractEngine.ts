import { CarnavalescoSpecialAttributes, QuesitoId, School, StaffMember } from '../types/carnaval';
import {
  CarnavalProfessional,
  HiringShowdownBrief,
  MarketPostEventXRay,
  NegotiationOfferOption,
  NegotiationStanceId,
  ProfessionalRole,
  RivalBidderInfo,
  RivalPoachingAlert,
  StaffSeasonImpactSummary
} from '../types/professionals';
import { SeasonMonthId } from '../types/seasonCycle';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { TransferMarketService } from './transferMarketService';
import { estimateJudgeNoteFromEffective } from './laboratorioEnredoService';
import { NewsService } from './newsService';
import { INITIAL_PROFESSIONALS_DATABASE } from '../data/professionalsDatabase';

const ROLE_LABELS: Record<ProfessionalRole, string> = {
  carnavalesco: 'Carnavalesco',
  mestreBateria: 'Mestre de Bateria',
  interprete: 'Intérprete Oficial',
  mestreSalaPortaBandeira: '1º Casal MS/PB',
  coreografo: 'Coreógrafo Comissão',
  harmonia: 'Direção de Harmonia',
  direcaoCarnaval: 'Direção de Carnaval'
};

const ROLE_KEYS: ProfessionalRole[] = [
  'carnavalesco',
  'mestreBateria',
  'interprete',
  'mestreSalaPortaBandeira',
  'coreografo',
  'harmonia',
  'direcaoCarnaval'
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function roundToThousand(val: number): number {
  return Math.max(1000, Math.round(val / 1000) * 1000);
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function formatBRL(value: number): string {
  return Math.abs(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });
}

export class StaffContractEngine {
  /**
   * Obtém com segurança qualquer cargo da comissão (incluindo direcaoCarnaval em saves antigos).
   */
  public static getStaffMember(school: School, roleKey: ProfessionalRole): StaffMember {
    const existing = school?.staff?.[roleKey];
    if (existing && typeof existing.name === 'string' && existing.name.trim().length > 0) {
      return {
        ...existing,
        salary: typeof existing.salary === 'number' && !Number.isNaN(existing.salary) ? existing.salary : 28000,
        rating: typeof existing.rating === 'number' && !Number.isNaN(existing.rating) ? existing.rating : 76,
        reputation: existing.reputation || 'Equipe Técnica'
      };
    }
    return {
      id: `fallback_${school?.id || 'school'}_${roleKey}`,
      name: `Comissão de ${ROLE_LABELS[roleKey]}`,
      role: roleKey,
      roleName: ROLE_LABELS[roleKey],
      rating: typeof existing?.rating === 'number' ? existing.rating : 76,
      salary: typeof existing?.salary === 'number' ? existing.salary : 28000,
      reputation: existing?.reputation || 'Equipe Interna da Comunidade',
      isDupla: Boolean(existing?.isDupla),
      contractStatus: existing?.contractStatus || 'renovacao_pendente',
      chemistry: typeof existing?.chemistry === 'number' ? existing.chemistry : 72
    };
  }

  /**
   * Normaliza campos contratuais e de entrosamento para compatibilidade com saves anteriores.
   */
  public static getMemberContractSnapshot(
    member: StaffMember | undefined,
    currentYear: number,
    isPoached = false
  ): {
    contractStatus: 'ativo' | 'renovacao_pendente' | 'assediado_rival' | 'renovado';
    chemistry: number;
    satisfaction: number;
    buyoutClause: number;
    performanceBonusClause: string;
    seasonsAtSchool: number;
  } {
    const safeName = (member?.name || '').toLowerCase();
    const safeSalary = typeof member?.salary === 'number' && !Number.isNaN(member.salary) ? member.salary : 28000;
    const isInterim = !safeName || safeName.includes('comissão interina') || safeName.includes('comissão de ');
    const alreadyRenewed =
      member?.contractSeasonYear === currentYear ||
      member?.contractStatus === 'renovado' ||
      (member?.reputation || '').includes(`Contrato Renovado ${currentYear}`);

    const contractStatus: 'ativo' | 'renovacao_pendente' | 'assediado_rival' | 'renovado' = isPoached
      ? 'assediado_rival'
      : alreadyRenewed
      ? 'renovado'
      : member?.contractStatus || 'renovacao_pendente';

    const chemistry =
      typeof member?.chemistry === 'number'
        ? clamp(member.chemistry, 50, 100)
        : isInterim
        ? 64
        : alreadyRenewed
        ? 85
        : 76;

    const satisfaction =
      typeof member?.satisfaction === 'number'
        ? clamp(member.satisfaction, 40, 100)
        : isPoached
        ? 62
        : alreadyRenewed
        ? 88
        : 75;

    const buyoutClause = member?.buyoutClause || roundToThousand(safeSalary * 1.45);
    const performanceBonusClause = member?.performanceBonusClause || 'Contrato Anual Padrão';
    const seasonsAtSchool = member?.seasonsAtSchool || 1;

    return {
      contractStatus,
      chemistry,
      satisfaction,
      buyoutClause,
      performanceBonusClause,
      seasonsAtSchool
    };
  }

  /**
   * Resolve atributos especiais de Acabamento e Harmonia para qualquer carnavalesco
   * (suporta saves antigos e escolas com comissão padrão sem perda de compatibilidade).
   */
  public static getCarnavalescoAttributes(
    member?: Pick<StaffMember, 'id' | 'name' | 'rating' | 'reputation' | 'carnavalescoAttributes'> | CarnavalProfessional | null
  ): CarnavalescoSpecialAttributes {
    if (member?.carnavalescoAttributes) {
      return member.carnavalescoAttributes;
    }

    if (member) {
      const normalizedName = (member.name || '').toLowerCase().trim();
      const matched = INITIAL_PROFESSIONALS_DATABASE.find(
        (p) =>
          p.role === 'carnavalesco' &&
          p.carnavalescoAttributes &&
          (p.id === member.id || p.name.toLowerCase() === normalizedName)
      );
      if (matched?.carnavalescoAttributes) {
        return matched.carnavalescoAttributes;
      }
    }

    const baseRating = clamp(Math.round(member?.rating ?? 78), 55, 99);
    const seed = hashString(`${member?.id || 'carn'}_${member?.name || 'padrao'}`);
    const rep = (member?.reputation || '').toLowerCase();
    const isAcabamentoProfile =
      rep.includes('acabamento') || rep.includes('luxo') || rep.includes('estética') || rep.includes('barroco') || seed % 3 === 0;
    const isHarmoniaProfile =
      rep.includes('harmonia') || rep.includes('comunidade') || rep.includes('popular') || rep.includes('quadra') || seed % 3 === 1;

    const acabamento = clamp(baseRating + (isAcabamentoProfile ? 2 : isHarmoniaProfile ? -2 : 0), 55, 98);
    const harmonia = clamp(baseRating + (isHarmoniaProfile ? 2 : isAcabamentoProfile ? -2 : 0), 55, 98);

    if (acabamento >= harmonia + 2) {
      return {
        acabamento,
        harmonia,
        signatureTrait: {
          id: 'padrao_acabamento',
          name: 'Refino de Barracão',
          focus: 'acabamento',
          summary: 'Atenção técnica ao detalhamento visual de alegorias e fantasias.',
          alegoriasBonus: 0.5,
          fantasiasBonus: 0.5,
          harmoniaBonus: 0.1,
          evolucaoBonus: 0.1
        }
      };
    }

    if (harmonia >= acabamento + 2) {
      return {
        acabamento,
        harmonia,
        signatureTrait: {
          id: 'padrao_harmonia',
          name: 'Leitura de Pista & Canto',
          focus: 'harmonia',
          summary: 'Alas bem distribuídas que facilitam a fluidez e o canto dos componentes.',
          alegoriasBonus: 0.1,
          fantasiasBonus: 0.2,
          harmoniaBonus: 0.5,
          evolucaoBonus: 0.4
        }
      };
    }

    return {
      acabamento,
      harmonia,
      signatureTrait: {
        id: 'padrao_hibrido',
        name: 'Equilíbrio de Avenida',
        focus: 'hibrido',
        summary: 'Projeto balanceado entre acabamento de barracão e conforto de evolução.',
        alegoriasBonus: 0.3,
        fantasiasBonus: 0.3,
        harmoniaBonus: 0.3,
        evolucaoBonus: 0.3
      }
    };
  }

  /**
   * Calcula os bônus reais dos atributos especiais de Acabamento e Harmonia do Carnavalesco.
   */
  public static computeCarnavalescoSpecialModifiers(
    member?: Pick<StaffMember, 'id' | 'name' | 'rating' | 'reputation' | 'carnavalescoAttributes'> | CarnavalProfessional | null
  ): {
    acabamento: number;
    harmonia: number;
    traitName: string;
    focus: 'acabamento' | 'harmonia' | 'hibrido';
    alegoriasDelta: number;
    fantasiasDelta: number;
    harmoniaDelta: number;
    evolucaoDelta: number;
  } {
    const attrs = this.getCarnavalescoAttributes(member);
    const trait = attrs.signatureTrait;

    const acabBase = (attrs.acabamento - 84) * 0.085;
    const harmBase = (attrs.harmonia - 84) * 0.085;

    const alegoriasDelta = round1(clamp(acabBase + trait.alegoriasBonus * 0.65, -1.2, 2.3));
    const fantasiasDelta = round1(clamp(acabBase + trait.fantasiasBonus * 0.65, -1.2, 2.3));
    const harmoniaDelta = round1(clamp(harmBase + trait.harmoniaBonus * 0.65, -1.2, 2.1));
    const evolucaoDelta = round1(clamp(harmBase * 0.7 + trait.evolucaoBonus * 0.55, -1.0, 1.7));

    return {
      acabamento: attrs.acabamento,
      harmonia: attrs.harmonia,
      traitName: trait.name,
      focus: trait.focus,
      alegoriasDelta,
      fantasiasDelta,
      harmoniaDelta,
      evolucaoDelta
    };
  }

  /**
   * Calcula o impacto real do elenco (entrosamento + estabilidade contratual + direção de carnaval + atributos especiais do carnavalesco)
   * diretamente nos 9 quesitos da apuração, no Barracão, Enredo e Samba-Enredo.
   */
  public static computeStaffContractModifiers(
    school: School,
    currentYear = 2027,
    poachedRoles: Set<ProfessionalRole> = new Set()
  ): StaffSeasonImpactSummary['quesitoModifiers'] {
    const roleDelta = (roleKey: ProfessionalRole): number => {
      const member = school.staff[roleKey];
      if (!member) return -0.6;
      const snap = this.getMemberContractSnapshot(member, currentYear, poachedRoles.has(roleKey));
      const chemMod = (snap.chemistry - 76) * 0.065; // -1.7 a +1.56
      const statusMod =
        snap.contractStatus === 'renovado'
          ? 0.45
          : snap.contractStatus === 'assediado_rival'
          ? -0.75
          : snap.contractStatus === 'renovacao_pendente'
          ? -0.25
          : 0;
      const duplaMod = member.isDupla ? 0.25 : 0;
      return round1(clamp(chemMod + statusMod + duplaMod, -1.8, 2.2));
    };

    const carnavalescoMod = roleDelta('carnavalesco');
    const carnSpecial = this.computeCarnavalescoSpecialModifiers(school.staff.carnavalesco);
    const bateriaMod = roleDelta('mestreBateria');
    const interpreteMod = roleDelta('interprete');
    const casalMod = roleDelta('mestreSalaPortaBandeira');
    const coreografoMod = roleDelta('coreografo');
    const harmoniaMod = roleDelta('harmonia');

    // Direção de Carnaval influencia Barracão (Alegorias/Fantasias), Evolução e Enredo
    const dirMember = school.staff.direcaoCarnaval;
    const dirBaseRatingMod = dirMember ? (dirMember.rating - 83) * 0.08 : -0.4;
    const dirContractMod = roleDelta('direcaoCarnaval') * 0.55;
    const dirImpact = round1(clamp(dirBaseRatingMod + dirContractMod, -1.2, 1.5));

    return {
      bateria: round1(bateriaMod),
      comissaoDeFrente: round1(coreografoMod),
      evolucao: round1(harmoniaMod * 0.75 + dirImpact * 0.45 + carnSpecial.evolucaoDelta),
      harmonia: round1(harmoniaMod * 0.85 + interpreteMod * 0.2 + carnSpecial.harmoniaDelta),
      enredo: round1(carnavalescoMod * 0.85 + dirImpact * 0.35),
      fantasias: round1(carnavalescoMod * 0.7 + dirImpact * 0.5 + carnSpecial.fantasiasDelta),
      alegorias: round1(carnavalescoMod * 0.7 + dirImpact * 0.6 + carnSpecial.alegoriasDelta),
      sambaEnredo: round1(interpreteMod * 0.85 + bateriaMod * 0.15),
      mestreSalaPortaBandeira: round1(casalMod)
    };
  }

  /**
   * Estima nota total da escola (0-270) incorporando atributos, staff, contratos e enredo.
   */
  public static estimateProjectedTotalScore(
    school: School,
    currentYear = 2027,
    poachedRoles: Set<ProfessionalRole> = new Set()
  ): number {
    const contractMods = this.computeStaffContractModifiers(school, currentYear, poachedRoles);
    const quesitos: QuesitoId[] = [
      'bateria',
      'comissaoDeFrente',
      'evolucao',
      'harmonia',
      'enredo',
      'fantasias',
      'alegorias',
      'sambaEnredo',
      'mestreSalaPortaBandeira'
    ];

    let total = 0;
    for (const q of quesitos) {
      const attr = school.attributes[q] || 82;
      let mod = contractMods[q] || 0;

      if (q === 'bateria') mod += (this.getStaffMember(school, 'mestreBateria').rating - 85) * 0.18 + ((school.rehearsalLevel || 80) - 80) * 0.08;
      else if (q === 'comissaoDeFrente') mod += (this.getStaffMember(school, 'coreografo').rating - 85) * 0.18 + ((school.rehearsalLevel || 80) - 80) * 0.08;
      else if (q === 'evolucao' || q === 'harmonia') mod += (this.getStaffMember(school, 'harmonia').rating - 85) * 0.15 + ((school.rehearsalLevel || 80) - 80) * 0.12;
      else if (q === 'enredo') {
        mod += (this.getStaffMember(school, 'carnavalesco').rating - 85) * 0.15;
        if (school.currentEnredo) mod += (school.currentEnredo.qualityBoost - 8) * 0.5;
      } else if (q === 'fantasias' || q === 'alegorias') {
        mod += (this.getStaffMember(school, 'carnavalesco').rating - 85) * 0.15 + ((school.barracaoProgress || 80) - 80) * 0.18;
      } else if (q === 'sambaEnredo') {
        mod += (this.getStaffMember(school, 'interprete').rating - 85) * 0.18;
        if (school.currentEnredo) mod += (school.currentEnredo.qualityBoost - 8) * 0.3;
      } else if (q === 'mestreSalaPortaBandeira') {
        mod += (this.getStaffMember(school, 'mestreSalaPortaBandeira').rating - 85) * 0.2 + ((school.rehearsalLevel || 80) - 80) * 0.08;
      }

      if (school.currentEnredo?.labScoreImpact?.[q]) {
        mod += school.currentEnredo.labScoreImpact[q] || 0;
      }

      total += estimateJudgeNoteFromEffective(attr + mod) * 3;
    }

    return round1(total);
  }

  /**
   * Raio-X consolidado do elenco atual frente aos rivais da divisão e impacto na temporada.
   */
  public static buildStaffSeasonImpact(
    school: School,
    currentYear: number,
    allSchools: School[] = [],
    poachingAlerts: RivalPoachingAlert[] = []
  ): StaffSeasonImpactSummary {
    const poachedRoles = new Set<ProfessionalRole>(poachingAlerts.map((a) => a.roleKey));
    const quesitoModifiers = this.computeStaffContractModifiers(school, currentYear, poachedRoles);

    const divisionSchools = allSchools.filter(
      (s) => s.division === school.division && !s.isInactive && !s.inactive
    );
    const comparisonPool = divisionSchools.length > 0 ? divisionSchools : [school];

    const getSchoolAvgRating = (s: School) => {
      const vals = ROLE_KEYS.map((k) => s.staff[k]?.rating || 75);
      return vals.reduce((a, b) => a + b, 0) / vals.length;
    };

    const sortedByStaff = [...comparisonPool].sort((a, b) => getSchoolAvgRating(b) - getSchoolAvgRating(a));
    const staffRankInDivision = Math.max(1, sortedByStaff.findIndex((s) => s.id === school.id) + 1);
    const divisionAverageRating = round1(
      comparisonPool.reduce((acc, s) => acc + getSchoolAvgRating(s), 0) / comparisonPool.length
    );

    let renewedCount = 0;
    let pendingCount = 0;
    let poachedThreatCount = 0;
    let totalChem = 0;
    let totalRating = 0;
    let totalAnnualPayroll = 0;

    const roleBreakdown = ROLE_KEYS.map((roleKey) => {
      const member = this.getStaffMember(school, roleKey);
      const snap = this.getMemberContractSnapshot(member, currentYear, poachedRoles.has(roleKey));
      if (snap.contractStatus === 'renovado') renewedCount += 1;
      else if (snap.contractStatus === 'assediado_rival') poachedThreatCount += 1;
      else pendingCount += 1;

      totalChem += snap.chemistry;
      totalRating += member.rating;
      totalAnnualPayroll += member.salary;

      const divisionAvgRoleRating = round1(
        comparisonPool.reduce((acc, s) => acc + (s.staff[roleKey]?.rating || 75), 0) / comparisonPool.length
      );

      let quesitoDelta = 0;
      let seasonImpactLabel = '';
      if (roleKey === 'carnavalesco') {
        quesitoDelta = round1(
          (quesitoModifiers.enredo + quesitoModifiers.alegorias + quesitoModifiers.fantasias + quesitoModifiers.harmonia) / 4
        );
        seasonImpactLabel = 'Enredo, Acabamento (Aleg/Fant) e Harmonia';
      } else if (roleKey === 'mestreBateria') {
        quesitoDelta = quesitoModifiers.bateria;
        seasonImpactLabel = 'Bateria e Disputa de Samba';
      } else if (roleKey === 'interprete') {
        quesitoDelta = quesitoModifiers.sambaEnredo;
        seasonImpactLabel = 'Samba-Enredo e Canto da Quadra';
      } else if (roleKey === 'mestreSalaPortaBandeira') {
        quesitoDelta = quesitoModifiers.mestreSalaPortaBandeira;
        seasonImpactLabel = '1º Casal MS/PB';
      } else if (roleKey === 'coreografo') {
        quesitoDelta = quesitoModifiers.comissaoDeFrente;
        seasonImpactLabel = 'Comissão de Frente';
      } else if (roleKey === 'harmonia') {
        quesitoDelta = round1((quesitoModifiers.harmonia + quesitoModifiers.evolucao) / 2);
        seasonImpactLabel = 'Harmonia e Evolução';
      } else {
        quesitoDelta = round1((quesitoModifiers.alegorias + quesitoModifiers.fantasias + quesitoModifiers.evolucao) / 3);
        seasonImpactLabel = 'Barracão, Pista e Logística';
      }

      return {
        roleKey,
        roleLabel: ROLE_LABELS[roleKey],
        name: member.name,
        rating: member.rating,
        divisionAvgRoleRating,
        chemistry: snap.chemistry,
        contractStatus: snap.contractStatus,
        salary: member.salary,
        seasonImpactLabel,
        quesitoDelta
      };
    });

    const baselineNeutralScore = this.estimateProjectedTotalScore(
      {
        ...school,
        staff: Object.fromEntries(
          ROLE_KEYS.map((k) => [
            k,
            {
              ...this.getStaffMember(school, k),
              chemistry: 76,
              contractStatus: 'ativo',
              contractSeasonYear: undefined
            }
          ])
        ) as School['staff']
      },
      currentYear
    );
    const currentScore = this.estimateProjectedTotalScore(school, currentYear, poachedRoles);

    return {
      averageRating: round1(totalRating / ROLE_KEYS.length),
      averageChemistry: Math.round(totalChem / ROLE_KEYS.length),
      renewedCount,
      pendingCount,
      poachedThreatCount,
      totalAnnualPayroll,
      enredoModifier: quesitoModifiers.enredo,
      barracaoModifier: round1((quesitoModifiers.alegorias + quesitoModifiers.fantasias) / 2),
      sambaModifier: round1((quesitoModifiers.sambaEnredo + quesitoModifiers.bateria) / 2),
      avenidaModifier: round1(
        (quesitoModifiers.harmonia + quesitoModifiers.evolucao + quesitoModifiers.comissaoDeFrente) / 3
      ),
      totalProjectedScoreDelta: round1(currentScore - baselineNeutralScore),
      quesitoModifiers,
      divisionAverageRating,
      staffRankInDivision,
      totalDivisionSchools: comparisonPool.length,
      roleBreakdown
    };
  }

  /**
   * Detecta assédios reais de escolas rivais a profissionais de destaque com contrato pendente na janela.
   */
  public static generateActivePoachingAlerts(
    school: School,
    currentYear: number,
    monthId: SeasonMonthId,
    allSchools: School[] = []
  ): RivalPoachingAlert[] {
    const windowStatus = TransferMarketService.getWindowStatus(monthId);
    if (!windowStatus.isOpen) return [];

    const rivals = allSchools.filter(
      (s) =>
        s.id !== school.id &&
        !s.isInactive &&
        !s.inactive &&
        (s.division === school.division || s.division === 'especial')
    );
    if (rivals.length === 0) return [];

    const candidates = ROLE_KEYS.map((roleKey) => ({
      roleKey,
      member: this.getStaffMember(school, roleKey)
    })).filter(({ member }) => {
      const isInterim = member.name.toLowerCase().includes('comissão');
      if (isInterim) return false;
      const snap = this.getMemberContractSnapshot(member, currentYear);
      return snap.contractStatus !== 'renovado' && member.rating >= 83;
    });

    if (candidates.length === 0) return [];

    // Ordena por maior rating e seleciona até 2 assédios determinísticos para o mês/temporada
    const sorted = [...candidates].sort((a, b) => b.member.rating - a.member.rating);
    const selected = sorted.slice(0, monthId === 'maio' || monthId === 'junho' ? 2 : 1);

    return selected.map(({ roleKey, member }, idx) => {
      const seed = hashString(`${school.id}_${currentYear}_${monthId}_${roleKey}_${member.id}`);
      const needyRivals = rivals
        .filter((r) => (r.staff[roleKey]?.rating || 75) <= member.rating)
        .sort((a, b) => b.budget - a.budget);
      const rivalPool = needyRivals.length > 0 ? needyRivals : rivals;
      const rival = rivalPool[(seed + idx) % rivalPool.length];

      const raiseFactor = 1.16 + ((seed % 9) * 0.015); // +16% a +28%
      const rivalOfferSalary = roundToThousand(member.salary * raiseFactor);
      const buyoutCompensation = member.buyoutClause || roundToThousand(member.salary * 1.4);

      const aggSalary = roundToThousand(Math.max(rivalOfferSalary * 1.04, member.salary * 1.2));
      const aggBonus = roundToThousand(member.salary * 0.25);

      const midSalary = roundToThousand(member.salary * 1.09);
      const midBonus = roundToThousand(member.salary * 0.12);

      return {
        id: `poach_${currentYear}_${monthId}_${roleKey}`,
        roleKey,
        roleLabel: ROLE_LABELS[roleKey],
        memberName: member.name,
        memberRating: member.rating,
        currentSalary: member.salary,
        rivalSchoolId: rival.id,
        rivalSchoolName: cleanSchoolName(rival),
        rivalDivision: rival.division.toUpperCase(),
        rivalOfferSalary,
        buyoutCompensation,
        urgencyNote: `${cleanSchoolName(rival)} apresentou proposta de ${formatBRL(rivalOfferSalary)}/ano e pressiona por resposta nesta janela.`,
        options: [
          {
            id: 'agressivo',
            label: 'Cobrir Oferta e Blindar',
            tagline: 'Iguala o poder de fogo rival e trava o contrato anual',
            newSalary: aggSalary,
            upfrontBonus: aggBonus,
            performanceClause: 'Cláusula de Exclusividade + Bônus por Título (+15%)',
            retentionProbability: 94,
            riskLabel: 'Baixo',
            chemistryDelta: 10,
            riskSummary: 'Quase garante permanência e eleva o entrosamento, mas pesa no caixa imediato.'
          },
          {
            id: 'mercado',
            label: 'Projeto + Bônus por Meta',
            tagline: 'Reajuste moderado compensado por premiação nas notas',
            newSalary: midSalary,
            upfrontBonus: midBonus,
            performanceClause: 'Bônus por G6 / Nota 10 no Quesito (+12%)',
            retentionProbability: 72,
            riskLabel: 'Moderado',
            chemistryDelta: 6,
            riskSummary: 'Protege o orçamento do Barracão, mas mantém 28% de chance de saída para o rival.'
          },
          {
            id: 'conservador',
            label: 'Manter Teto Salarial',
            tagline: 'Recusa aumento e exige pagamento integral da multa',
            newSalary: member.salary,
            upfrontBonus: 0,
            performanceClause: 'Sem alteração contratual',
            retentionProbability: 42,
            riskLabel: 'Alto',
            chemistryDelta: -4,
            riskSummary: 'Alto risco (58%) de perder o profissional agora; se sair, entra a multa de rescisão no caixa.'
          }
        ]
      };
    });
  }

  /**
   * Monta o dossiê de disputa de mercado para contratar um alvo com 3 posturas de risco/retorno.
   */
  public static buildHiringShowdown(
    school: School,
    professional: CarnavalProfessional,
    mode: 'solo' | 'dupla',
    currentYear: number,
    allSchools: School[] = []
  ): HiringShowdownBrief {
    const exclusivity = TransferMarketService.checkExclusivityRule(professional, school, allSchools);
    const buyoutClause = exclusivity.requiresBuyout
      ? professional.buyoutClause || roundToThousand(professional.salary * 1.2)
      : 0;

    const rivalsPool = allSchools.filter(
      (s) =>
        s.id !== school.id &&
        s.id !== professional.currentSchoolId &&
        !s.isInactive &&
        !s.inactive &&
        (s.division === school.division || s.division === 'especial')
    );

    const seed = hashString(`${school.id}_${professional.id}_${currentYear}`);
    const numRivals =
      professional.marketDemand === 'alta' || professional.rating >= 90
        ? Math.min(2, rivalsPool.length)
        : professional.marketDemand === 'media' || professional.rating >= 82
        ? Math.min(1, rivalsPool.length)
        : 0;

    const competingRivals: RivalBidderInfo[] = [];
    const sortedRivals = [...rivalsPool].sort(
      (a, b) => (a.staff[professional.role]?.rating || 80) - (b.staff[professional.role]?.rating || 80)
    );

    for (let i = 0; i < numRivals; i++) {
      const rival = sortedRivals[(seed + i) % sortedRivals.length];
      if (!rival || competingRivals.some((r) => r.schoolId === rival.id)) continue;
      const bidSalary = roundToThousand(professional.salary * (1.03 + i * 0.05));
      competingRivals.push({
        schoolId: rival.id,
        schoolName: cleanSchoolName(rival),
        division: rival.division.toUpperCase(),
        estimatedOfferSalary: bidSalary,
        aggressionLabel: i === 0 ? 'Proposta firme na mesa' : 'Sondagem avançada'
      });
    }

    const rivalPenalty = competingRivals.length * 10;
    const divisionBonus =
      school.division === 'especial' ? 8 : school.division === 'ouro' ? 3 : -4;
    const baseBonus = professional.signingBonus || roundToThousand(professional.salary * 0.35);

    const consSalary = roundToThousand(professional.salary * 0.88);
    const consBonus = roundToThousand(baseBonus * 0.7);
    const consProb = clamp(58 + divisionBonus - rivalPenalty, 28, 72);

    const midSalary = roundToThousand(professional.salary);
    const midBonus = roundToThousand(baseBonus);
    const midProb = clamp(82 + divisionBonus - Math.round(rivalPenalty * 0.6), 56, 90);

    const aggSalary = roundToThousand(professional.salary * 1.15);
    const aggBonus = roundToThousand(baseBonus * 1.35);
    const aggProb = clamp(95 + Math.max(0, divisionBonus - 3) - Math.round(rivalPenalty * 0.25), 86, 98);

    const options: NegotiationOfferOption[] = [
      {
        id: 'conservador',
        label: 'Oferta Enxuta',
        tagline: 'Salário abaixo da pedida para preservar caixa do Barracão',
        proposedSalary: consSalary,
        proposedSigningBonus: consBonus,
        buyoutClause,
        totalUpfrontCash: consBonus + buyoutClause,
        performanceClause: 'Bônus apenas em caso de título (+10%)',
        successProbability: consProb,
        riskLabel: 'Alto',
        chemistryOnSign: 72,
        riskSummary:
          competingRivals.length > 0
            ? `Alto risco de ${competingRivals[0].schoolName} atravessar e fechar o negócio.`
            : 'Pode ser recusada pelo empresário, encerrando a conversa nesta rodada.'
      },
      {
        id: 'mercado',
        label: 'Proposta de Mercado',
        tagline: 'Pacote equilibrado com metas claras de desempenho na pista',
        proposedSalary: midSalary,
        proposedSigningBonus: midBonus,
        buyoutClause,
        totalUpfrontCash: midBonus + buyoutClause,
        performanceClause: 'Bônus por Nota 10 / Desfile das Campeãs (+12%)',
        successProbability: midProb,
        riskLabel: 'Moderado',
        chemistryOnSign: 80,
        riskSummary: 'Equilíbrio ideal entre orçamento e competitividade na disputa.'
      },
      {
        id: 'agressivo',
        label: 'Cartada Agressiva',
        tagline: 'Cobre rivais imediatamente com luvas reforçadas',
        proposedSalary: aggSalary,
        proposedSigningBonus: aggBonus,
        buyoutClause,
        totalUpfrontCash: aggBonus + buyoutClause,
        performanceClause: 'Cláusula de Blindagem + Bônus de Prestígio (+18%)',
        successProbability: aggProb,
        riskLabel: 'Baixo',
        chemistryOnSign: 86,
        riskSummary: 'Quase fecha na hora e eleva o moral da comunidade, mas reduz a folga no caixa.'
      }
    ];

    const currentHolder = school.staff[professional.role];

    return {
      professional,
      mode,
      competingRivals,
      exclusivity,
      currentRoleHolderName: currentHolder?.name || 'Cargo Vago',
      currentRoleHolderRating: currentHolder?.rating || 70,
      options
    };
  }

  /**
   * Resolve a negociação de contratação com risco real e gera o Relatório Raio-X Pós-Evento.
   */
  public static resolveHiringShowdown(
    school: School,
    brief: HiringShowdownBrief,
    stanceId: NegotiationStanceId,
    currentYear: number,
    monthId: SeasonMonthId,
    allSchools: School[] = []
  ): {
    success: boolean;
    updatedSchool: School;
    updatedAllSchools: School[];
    xray: MarketPostEventXRay;
  } {
    const chosen = brief.options.find((o) => o.id === stanceId) || brief.options[1];
    const roleKey = brief.professional.role;
    const prevHolder = this.getStaffMember(school, roleKey);
    const prevSnap = this.getMemberContractSnapshot(prevHolder, currentYear);
    const projectedBefore = this.estimateProjectedTotalScore(school, currentYear);

    const roll = Math.random() * 100;
    const won = roll <= chosen.successProbability;

    if (won) {
      // Ajusta salário/luvas no objeto profissional temporário para registrar no TransferMarketService
      const negotiatedProf: CarnavalProfessional = {
        ...brief.professional,
        salary: chosen.proposedSalary,
        signingBonus: chosen.proposedSigningBonus,
        buyoutClause: chosen.buyoutClause
      };

      const hireRes = TransferMarketService.hireProfessional(
        school,
        negotiatedProf,
        brief.mode,
        currentYear,
        monthId,
        allSchools
      );

      // Aplica metadados contratuais reais no novo membro (com ajuste leve se agente livre contratado fora da janela)
      const baseHired = this.getStaffMember(hireRes.updatedSchool, roleKey);
      const isOffWindowFreeAgent =
        !TransferMarketService.TRANSFER_WINDOW_MONTHS.includes(monthId) &&
        brief.professional.status === 'free_agent';
      const hiredMember: StaffMember = {
        ...baseHired,
        salary: chosen.proposedSalary,
        signingBonusPaid: chosen.proposedSigningBonus,
        buyoutClause: roundToThousand(chosen.proposedSalary * 1.5),
        contractStatus: 'renovado',
        contractSeasonYear: currentYear,
        chemistry: clamp(chosen.chemistryOnSign - (isOffWindowFreeAgent ? 6 : 0), 62, 95),
        satisfaction: stanceId === 'agressivo' ? 93 : stanceId === 'mercado' ? 84 : 75,
        performanceBonusClause: chosen.performanceClause,
        seasonsAtSchool: 1,
        carnavalescoAttributes:
          baseHired.carnavalescoAttributes || brief.professional.carnavalescoAttributes
      };

      const finalSchool: School = {
        ...hireRes.updatedSchool,
        staff: {
          ...hireRes.updatedSchool.staff,
          [roleKey]: hiredMember
        }
      };

      const updatedAllSchools =
        allSchools.length > 0
          ? allSchools.map((s) => {
              if (s.id === school.id) return finalSchool;
              if (hireRes.previousSchoolUpdated && s.id === hireRes.previousSchoolUpdated.id) {
                return hireRes.previousSchoolUpdated;
              }
              return s;
            })
          : [finalSchool];

      const projectedAfter = this.estimateProjectedTotalScore(finalSchool, currentYear);
      const xray = this.composePostEventXRay({
        eventType: 'contratacao_vencida',
        headline: `${hiredMember.name} fechado com ${cleanSchoolName(school)}`,
        summary:
          brief.competingRivals.length > 0
            ? `A diretoria superou a concorrência de ${brief.competingRivals.map((r) => r.schoolName).join(' e ')} com postura "${chosen.label}" (${chosen.successProbability}% de chance) e fechou contrato anual.`
            : `Negociação concluída com postura "${chosen.label}" (${chosen.successProbability}% de chance). Contrato blindado para o Carnaval ${currentYear}.`,
        roleKey,
        professionalName: hiredMember.name,
        stanceUsed: stanceId,
        probabilityAtDecision: chosen.successProbability,
        rivalInvolved: brief.competingRivals[0]?.schoolName,
        upfrontCashDelta: -chosen.totalUpfrontCash,
        annualSalaryBefore: prevHolder.salary,
        annualSalaryAfter: hiredMember.salary,
        buyoutPaidOrReceived: chosen.buyoutClause,
        performanceClause: chosen.performanceClause,
        previousHolderName: prevHolder.name,
        newHolderName: hiredMember.name,
        ratingBefore: prevHolder.rating,
        ratingAfter: hiredMember.rating,
        chemistryBefore: prevSnap.chemistry,
        chemistryAfter: hiredMember.chemistry || chosen.chemistryOnSign,
        projectedTotalBefore: projectedBefore,
        projectedTotalAfter: projectedAfter,
        updatedSchool: finalSchool,
        currentYear
      });

      return {
        success: true,
        updatedSchool: finalSchool,
        updatedAllSchools,
        xray
      };
    }

    // Negociação perdida — rival atravessa o negócio se houver interessado!
    let updatedAllSchools = allSchools.length > 0 ? [...allSchools] : [school];
    let winningRivalName: string | undefined = undefined;

    if (brief.competingRivals.length > 0) {
      const winnerInfo = brief.competingRivals[0];
      const rivalSchool = updatedAllSchools.find((s) => s.id === winnerInfo.schoolId);
      if (rivalSchool) {
        winningRivalName = cleanSchoolName(rivalSchool);
        const rivalHire = TransferMarketService.hireProfessional(
          rivalSchool,
          { ...brief.professional, salary: winnerInfo.estimatedOfferSalary },
          'solo',
          currentYear,
          monthId,
          updatedAllSchools
        );
        updatedAllSchools = updatedAllSchools.map((s) => {
          if (s.id === rivalSchool.id) return rivalHire.updatedSchool;
          if (rivalHire.previousSchoolUpdated && s.id === rivalHire.previousSchoolUpdated.id) {
            return rivalHire.previousSchoolUpdated;
          }
          return s;
        });
        const existingNews = NewsService.loadNews(currentYear, updatedAllSchools);
        NewsService.saveNews(currentYear, [rivalHire.newsArticle, ...existingNews]);
      }
    }

    const alternatives = TransferMarketService.getAllProfessionals(updatedAllSchools)
      .filter((p) => p.role === roleKey && p.id !== brief.professional.id && p.currentSchoolId !== school.id)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        name: p.name,
        rating: p.rating,
        salary: p.salary,
        status: p.status
      }));

    const xray = this.composePostEventXRay({
      eventType: 'contratacao_perdida',
      headline: winningRivalName
        ? `${winningRivalName} atravessou e levou ${brief.professional.name}`
        : `${brief.professional.name} recusou a proposta`,
      summary: winningRivalName
        ? `Sua proposta "${chosen.label}" (${chosen.successProbability}% de chance) não foi suficiente: ${winningRivalName} cobriu os valores e anunciou ${brief.professional.name}.`
        : `O estafe de ${brief.professional.name} considerou a postura "${chosen.label}" (${chosen.successProbability}% de chance) abaixo do mercado e encerrou a negociação.`,
      roleKey,
      professionalName: brief.professional.name,
      stanceUsed: stanceId,
      probabilityAtDecision: chosen.successProbability,
      rivalInvolved: winningRivalName,
      upfrontCashDelta: 0,
      annualSalaryBefore: prevHolder.salary,
      annualSalaryAfter: prevHolder.salary,
      buyoutPaidOrReceived: 0,
      performanceClause: 'Negociação não concluída',
      previousHolderName: prevHolder.name,
      newHolderName: prevHolder.name,
      ratingBefore: prevHolder.rating,
      ratingAfter: prevHolder.rating,
      chemistryBefore: prevSnap.chemistry,
      chemistryAfter: prevSnap.chemistry,
      projectedTotalBefore: projectedBefore,
      projectedTotalAfter: projectedBefore,
      updatedSchool: school,
      currentYear,
      alternativeTargets: alternatives
    });

    return {
      success: false,
      updatedSchool: school,
      updatedAllSchools,
      xray
    };
  }

  /**
   * Monta opções rápidas de renovação (mesmo sem assédio rival) para travar contrato com risco real.
   */
  public static buildProactiveRenewalAlert(
    school: School,
    roleKey: ProfessionalRole,
    currentYear: number
  ): RivalPoachingAlert {
    const member = this.getStaffMember(school, roleKey);
    const buyout = member.buyoutClause || roundToThousand(member.salary * 1.4);
    const aggSalary = roundToThousand(member.salary * 1.12);
    const aggBonus = roundToThousand(member.salary * 0.18);
    const midSalary = roundToThousand(member.salary * 1.05);
    const midBonus = roundToThousand(member.salary * 0.08);

    return {
      id: `renew_${currentYear}_${roleKey}`,
      roleKey,
      roleLabel: ROLE_LABELS[roleKey],
      memberName: member.name,
      memberRating: member.rating,
      currentSalary: member.salary,
      rivalSchoolId: '',
      rivalSchoolName: 'Mercado Aberto',
      rivalDivision: school.division.toUpperCase(),
      rivalOfferSalary: roundToThousand(member.salary * 1.1),
      buyoutCompensation: buyout,
      urgencyNote: `Contrato pendente para o Carnaval ${currentYear}. Blindar agora eleva entrosamento e impede assédios na janela.`,
      options: [
        {
          id: 'agressivo',
          label: 'Valorização e Blindagem',
          tagline: 'Reajuste acima da inflação + multa reforçada',
          newSalary: aggSalary,
          upfrontBonus: aggBonus,
          performanceClause: 'Blindagem Total + Bônus por Título (+15%)',
          retentionProbability: 96,
          riskLabel: 'Baixo',
          chemistryDelta: 10,
          riskSummary: 'Garante clima excelente e máximo entrosamento nos ensaios e barracão.'
        },
        {
          id: 'mercado',
          label: 'Renovação Equilibrada',
          tagline: 'Reajuste moderado com bônus por desempenho',
          newSalary: midSalary,
          upfrontBonus: midBonus,
          performanceClause: 'Bônus por Nota 10 no Quesito (+10%)',
          retentionProbability: 84,
          riskLabel: 'Moderado',
          chemistryDelta: 6,
          riskSummary: 'Boa relação custo-benefício; pequeno risco de impasse salarial.'
        },
        {
          id: 'conservador',
          label: 'Congelar Salário',
          tagline: 'Mantém exatamente o valor atual sem luvas',
          newSalary: member.salary,
          upfrontBonus: 0,
          performanceClause: 'Contrato Padrão sem Reajuste',
          retentionProbability: 58,
          riskLabel: 'Alto',
          chemistryDelta: 1,
          riskSummary: 'Economiza no caixa, mas há 42% de chance de o profissional pedir saída para o mercado.'
        }
      ]
    };
  }

  /**
   * Resolve renovação ou defesa contra assédio rival com risco real e gera Relatório Raio-X.
   */
  public static resolveRenewalOrPoaching(
    school: School,
    alert: RivalPoachingAlert,
    stanceId: NegotiationStanceId,
    currentYear: number,
    monthId: SeasonMonthId,
    allSchools: School[] = []
  ): {
    retained: boolean;
    updatedSchool: School;
    updatedAllSchools: School[];
    xray: MarketPostEventXRay;
  } {
    const chosen = alert.options.find((o) => o.id === stanceId) || alert.options[1];
    const roleKey = alert.roleKey;
    const member = this.getStaffMember(school, roleKey);
    const prevSnap = this.getMemberContractSnapshot(member, currentYear, Boolean(alert.rivalSchoolId));
    const projectedBefore = this.estimateProjectedTotalScore(
      school,
      currentYear,
      alert.rivalSchoolId ? new Set([roleKey]) : new Set()
    );

    const roll = Math.random() * 100;
    const retained = roll <= chosen.retentionProbability;

    if (retained) {
      const nextChem = clamp(prevSnap.chemistry + chosen.chemistryDelta, 55, 100);
      const updatedMember: StaffMember = {
        ...member,
        salary: chosen.newSalary,
        signingBonusPaid: chosen.upfrontBonus,
        buyoutClause: roundToThousand(chosen.newSalary * 1.55),
        contractStatus: 'renovado',
        contractSeasonYear: currentYear,
        chemistry: nextChem,
        satisfaction: stanceId === 'agressivo' ? 95 : stanceId === 'mercado' ? 86 : 74,
        performanceBonusClause: chosen.performanceClause,
        seasonsAtSchool: prevSnap.seasonsAtSchool + 1,
        reputation: member.reputation.includes('Contrato Renovado')
          ? member.reputation
          : `${member.reputation} · Renovado ${currentYear}`
      };

      const updatedSchool: School = {
        ...school,
        budget: Math.max(0, school.budget - chosen.upfrontBonus),
        fanBaseMorale: Math.min(100, school.fanBaseMorale + (alert.rivalSchoolId ? 4 : 2)),
        staff: {
          ...school.staff,
          [roleKey]: updatedMember
        }
      };

      const updatedAllSchools =
        allSchools.length > 0
          ? allSchools.map((s) => (s.id === school.id ? updatedSchool : s))
          : [updatedSchool];

      const projectedAfter = this.estimateProjectedTotalScore(updatedSchool, currentYear);
      const xray = this.composePostEventXRay({
        eventType: 'renovacao_fechada',
        headline: alert.rivalSchoolId
          ? `${member.name} rejeitou ${alert.rivalSchoolName} e renovou`
          : `Contrato de ${member.name} blindado para ${currentYear}`,
        summary: alert.rivalSchoolId
          ? `Com postura "${chosen.label}" (${chosen.retentionProbability}% de chance), a diretoria segurou o assédio de ${alert.rivalSchoolName} e ampliou o entrosamento para ${nextChem}%.`
          : `Renovação anual concluída com "${chosen.label}" (${chosen.retentionProbability}% de chance), garantindo estabilidade no ciclo do Carnaval ${currentYear}.`,
        roleKey,
        professionalName: member.name,
        stanceUsed: stanceId,
        probabilityAtDecision: chosen.retentionProbability,
        rivalInvolved: alert.rivalSchoolId ? alert.rivalSchoolName : undefined,
        upfrontCashDelta: -chosen.upfrontBonus,
        annualSalaryBefore: member.salary,
        annualSalaryAfter: updatedMember.salary,
        buyoutPaidOrReceived: 0,
        performanceClause: chosen.performanceClause,
        previousHolderName: member.name,
        newHolderName: updatedMember.name,
        ratingBefore: member.rating,
        ratingAfter: updatedMember.rating,
        chemistryBefore: prevSnap.chemistry,
        chemistryAfter: nextChem,
        projectedTotalBefore: projectedBefore,
        projectedTotalAfter: projectedAfter,
        updatedSchool,
        currentYear
      });

      return { retained: true, updatedSchool, updatedAllSchools, xray };
    }

    // Perdeu o profissional! Se houve rival, rival leva e paga multa; caso contrário vira Free Agent.
    const buyoutReceived = alert.rivalSchoolId ? alert.buyoutCompensation : 0;
    const interimMember: StaffMember = {
      id: `interim_${Date.now()}_${roleKey}`,
      name: `Comissão Interina de ${ROLE_LABELS[roleKey]}`,
      role: roleKey,
      roleName: ROLE_LABELS[roleKey],
      rating: Math.max(70, member.rating - 9),
      salary: roundToThousand(member.salary * 0.55),
      reputation: 'Equipe Interina da Comunidade',
      isDupla: false,
      contractStatus: 'ativo',
      contractSeasonYear: currentYear,
      chemistry: 66,
      satisfaction: 75,
      performanceBonusClause: 'Solução Interina'
    };

    const updatedSchool: School = {
      ...school,
      budget: school.budget + buyoutReceived,
      fanBaseMorale: Math.max(20, school.fanBaseMorale - 6),
      staff: {
        ...school.staff,
        [roleKey]: interimMember
      }
    };

    let updatedAllSchools =
      allSchools.length > 0
        ? allSchools.map((s) => (s.id === school.id ? updatedSchool : s))
        : [updatedSchool];

    // Atualiza base de profissionais e escola rival se aplicável
    const allProfs = TransferMarketService.getAllProfessionals(updatedAllSchools);
    const profIdx = allProfs.findIndex(
      (p) => p.id === member.id || p.name.toLowerCase() === member.name.toLowerCase()
    );

    if (alert.rivalSchoolId) {
      const rivalSchool = updatedAllSchools.find((s) => s.id === alert.rivalSchoolId);
      if (rivalSchool) {
        const movedMember: StaffMember = {
          ...member,
          salary: alert.rivalOfferSalary,
          contractStatus: 'renovado',
          contractSeasonYear: currentYear,
          chemistry: 78,
          previousSchoolName: cleanSchoolName(school)
        };
        const updatedRival: School = {
          ...rivalSchool,
          budget: Math.max(0, rivalSchool.budget - buyoutReceived),
          staff: {
            ...rivalSchool.staff,
            [roleKey]: movedMember
          }
        };
        updatedAllSchools = updatedAllSchools.map((s) => (s.id === updatedRival.id ? updatedRival : s));
        if (profIdx !== -1) {
          allProfs[profIdx] = {
            ...allProfs[profIdx],
            status: 'em_escola',
            currentSchoolId: updatedRival.id,
            currentSchoolName: cleanSchoolName(updatedRival),
            currentSchoolDivision: updatedRival.division,
            salary: alert.rivalOfferSalary
          };
          TransferMarketService.saveProfessionals(allProfs);
        }
      }
    } else if (profIdx !== -1) {
      allProfs[profIdx] = {
        ...allProfs[profIdx],
        status: 'free_agent',
        currentSchoolId: undefined,
        currentSchoolName: undefined,
        contractYearsLeft: 0
      };
      TransferMarketService.saveProfessionals(allProfs);
    }

    const projectedAfter = this.estimateProjectedTotalScore(updatedSchool, currentYear);
    const alternatives = TransferMarketService.getAllProfessionals(updatedAllSchools)
      .filter((p) => p.role === roleKey && p.currentSchoolId !== school.id)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        name: p.name,
        rating: p.rating,
        salary: p.salary,
        status: p.status
      }));

    const xray = this.composePostEventXRay({
      eventType: 'perda_para_rival',
      headline: alert.rivalSchoolId
        ? `${member.name} aceitou proposta da ${alert.rivalSchoolName}`
        : `${member.name} não renovou e deixou a escola`,
      summary: alert.rivalSchoolId
        ? `A postura "${chosen.label}" (${chosen.retentionProbability}% de chance) falhou diante da investida rival. ${alert.rivalSchoolName} pagou ${formatBRL(buyoutReceived)} de multa e levou o profissional; uma comissão interina assumiu temporariamente.`
        : `Sem acordo salarial na postura "${chosen.label}" (${chosen.retentionProbability}% de chance), ${member.name} foi ao mercado livre e a escola precisará repor o cargo.`,
      roleKey,
      professionalName: member.name,
      stanceUsed: stanceId,
      probabilityAtDecision: chosen.retentionProbability,
      rivalInvolved: alert.rivalSchoolId ? alert.rivalSchoolName : undefined,
      upfrontCashDelta: buyoutReceived,
      annualSalaryBefore: member.salary,
      annualSalaryAfter: interimMember.salary,
      buyoutPaidOrReceived: buyoutReceived,
      performanceClause: alert.rivalSchoolId ? 'Multa rescisória recebida no caixa' : 'Encerramento de vínculo',
      previousHolderName: member.name,
      newHolderName: interimMember.name,
      ratingBefore: member.rating,
      ratingAfter: interimMember.rating,
      chemistryBefore: prevSnap.chemistry,
      chemistryAfter: 66,
      projectedTotalBefore: projectedBefore,
      projectedTotalAfter: projectedAfter,
      updatedSchool,
      currentYear,
      alternativeTargets: alternatives
    });

    return { retained: false, updatedSchool, updatedAllSchools, xray };
  }

  private static composePostEventXRay(params: {
    eventType: MarketPostEventXRay['eventType'];
    headline: string;
    summary: string;
    roleKey: ProfessionalRole;
    professionalName: string;
    stanceUsed?: NegotiationStanceId;
    probabilityAtDecision?: number;
    rivalInvolved?: string;
    upfrontCashDelta: number;
    annualSalaryBefore: number;
    annualSalaryAfter: number;
    buyoutPaidOrReceived: number;
    performanceClause: string;
    previousHolderName: string;
    newHolderName: string;
    ratingBefore: number;
    ratingAfter: number;
    chemistryBefore: number;
    chemistryAfter: number;
    projectedTotalBefore: number;
    projectedTotalAfter: number;
    updatedSchool: School;
    currentYear: number;
    alternativeTargets?: MarketPostEventXRay['alternativeTargets'];
  }): MarketPostEventXRay {
    const mods = this.computeStaffContractModifiers(params.updatedSchool, params.currentYear);
    const totalDelta = round1(params.projectedTotalAfter - params.projectedTotalBefore);

    const quesitoImpacts = [
      { label: 'Enredo', delta: mods.enredo },
      { label: 'Alegorias', delta: mods.alegorias },
      { label: 'Fantasias', delta: mods.fantasias },
      { label: 'Samba-Enredo', delta: mods.sambaEnredo },
      { label: 'Bateria', delta: mods.bateria },
      { label: 'Harmonia', delta: mods.harmonia },
      { label: 'Evolução', delta: mods.evolucao },
      { label: 'Comissão de Frente', delta: mods.comissaoDeFrente },
      { label: '1º Casal MS/PB', delta: mods.mestreSalaPortaBandeira }
    ];

    const fmt = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}`;

    return {
      id: `xray_${Date.now()}`,
      eventType: params.eventType,
      headline: params.headline,
      summary: params.summary,
      roleKey: params.roleKey,
      roleLabel: ROLE_LABELS[params.roleKey],
      professionalName: params.professionalName,
      stanceUsed: params.stanceUsed,
      probabilityAtDecision: params.probabilityAtDecision,
      rivalInvolved: params.rivalInvolved,
      financials: {
        upfrontCashDelta: params.upfrontCashDelta,
        annualSalaryBefore: params.annualSalaryBefore,
        annualSalaryAfter: params.annualSalaryAfter,
        annualPayrollDelta: params.annualSalaryAfter - params.annualSalaryBefore,
        buyoutPaidOrReceived: params.buyoutPaidOrReceived,
        performanceClause: params.performanceClause
      },
      beforeAfter: {
        previousHolderName: params.previousHolderName,
        newHolderName: params.newHolderName,
        ratingBefore: params.ratingBefore,
        ratingAfter: params.ratingAfter,
        chemistryBefore: params.chemistryBefore,
        chemistryAfter: params.chemistryAfter,
        projectedTotalBefore: params.projectedTotalBefore,
        projectedTotalAfter: params.projectedTotalAfter,
        projectedTotalDelta: totalDelta
      },
      seasonConnections: {
        enredo: `Impacto líquido atual em Enredo: ${fmt(mods.enredo)} pts efetivos (Carnavalesco + Direção de Carnaval).`,
        samba:
          params.roleKey === 'carnavalesco'
            ? (() => {
                const carnSpec = this.computeCarnavalescoSpecialModifiers(params.updatedSchool.staff.carnavalesco);
                return `Harmonia do Carnavalesco (${carnSpec.harmonia}) + especialidade "${carnSpec.traitName}" geram ${fmt(carnSpec.harmoniaDelta)} em Harmonia e ${fmt(carnSpec.evolucaoDelta)} em Evolução.`;
              })()
            : `Samba-Enredo ${fmt(mods.sambaEnredo)} e Bateria ${fmt(mods.bateria)} refletidos diretamente na Disputa de Quadra.`,
        barracao:
          params.roleKey === 'carnavalesco'
            ? (() => {
                const carnSpec = this.computeCarnavalescoSpecialModifiers(params.updatedSchool.staff.carnavalesco);
                return `Acabamento (${carnSpec.acabamento}) entrega ${fmt(carnSpec.alegoriasDelta)} em Alegorias e ${fmt(carnSpec.fantasiasDelta)} em Fantasias · Folha ${
                  params.annualSalaryAfter - params.annualSalaryBefore >= 0 ? '+' : '-'
                }${formatBRL(params.annualSalaryAfter - params.annualSalaryBefore)}.`;
              })()
            : `Alegorias ${fmt(mods.alegorias)} e Fantasias ${fmt(mods.fantasias)} com folha anual ajustada em ${
                params.annualSalaryAfter - params.annualSalaryBefore >= 0 ? '+' : '-'
              }${formatBRL(params.annualSalaryAfter - params.annualSalaryBefore)}.`,
        notasFinais: `Projeção global da escola passou de ${params.projectedTotalBefore.toFixed(1)} para ${params.projectedTotalAfter.toFixed(1)} / 270.0 (${fmt(totalDelta)} pts).`
      },
      quesitoImpacts,
      alternativeTargets: params.alternativeTargets,
      createdAt: new Date().toISOString()
    };
  }
}
