import { School, StaffMember, YearHistory } from '../types/carnaval';
import { OFFICIAL_OURO_HISTORICAL_STANDINGS } from '../data/ouroHistoricalData';
import { OFFICIAL_PRATA_HISTORICAL_STANDINGS } from '../data/prataHistoricalData';
import { OFFICIAL_BRONZE_HISTORICAL_STANDINGS } from '../data/bronzeHistoricalData';
import { OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS } from '../data/avaliacaoHistoricalData';
import { OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS } from '../data/grupoEHistoricalData';
import { cleanSchoolName } from '../utils/schoolNameUtils';

export interface TopDivisionMetadata {
  periodLabel: string;
  startYear: number;
  endYear: number | null; // null = presente
  divisionName: string;
  organizer: string;
  organizerFull: string;
  badgeText: string;
  notes: string;
}

/**
 * Linha do tempo oficial da nomenclatura da 1ª Divisão do Carnaval Carioca
 * e suas respectivas entidades organizadoras (1932–Presente).
 */
export const HISTORICAL_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1932–1934',
    startYear: 1932,
    endYear: 1934,
    divisionName: 'Pré-oficialização',
    organizer: 'Jornais Cariocas',
    organizerFull: 'Periódicos Cariocas (Mundo Sportivo, Diário Carioca, O País e A Hora)',
    badgeText: 'PRÉ-OFICIALIZAÇÃO • JORNAIS CARIOCAS',
    notes: 'Primeiros concursos competitivos de escolas de samba realizados na Praça Onze com patrocínio e organização da imprensa carioca.'
  },
  {
    periodLabel: '1935–1948',
    startYear: 1935,
    endYear: 1948,
    divisionName: 'Desfile Oficial',
    organizer: 'UGESB',
    organizerFull: 'União Geral das Escolas de Samba do Brasil (UGES / UGESB)',
    badgeText: 'DESFILE OFICIAL • UGESB',
    notes: 'Oficialização dos desfiles no calendário municipal pela UGES/UGESB com subvenção pública e regulamento unificado.'
  },
  {
    periodLabel: '1949–1951',
    startYear: 1949,
    endYear: 1951,
    divisionName: 'Oficiais e Não-oficiais',
    organizer: 'FBES, UCES e UGESB',
    organizerFull: 'FBES (Federação), UCES (União Cívica) e UGESB (União Geral)',
    badgeText: 'DESFILES PARALELOS • FBES / UCES / UGESB',
    notes: 'Período de cisão entre ligas paralelas (desfiles oficiais e não-oficiais) até a fusão institucional em 1952.'
  },
  {
    periodLabel: '1952–1961',
    startYear: 1952,
    endYear: 1961,
    divisionName: 'Supercampeonato',
    organizer: 'AESB',
    organizerFull: 'Associação das Escolas de Samba do Brasil (AESB)',
    badgeText: 'SUPERCAMPEONATO • AESB',
    notes: 'Unificação dos desfiles com a criação do Supercampeonato (1ª divisão) e do Campeonato (2ª divisão / atual Série Ouro) em 1952.'
  },
  {
    periodLabel: '1962–1978',
    startYear: 1962,
    endYear: 1978,
    divisionName: 'Grupo 1',
    organizer: 'AESEG',
    organizerFull: 'Associação das Escolas de Samba do Estado da Guanabara (AESEG)',
    badgeText: 'GRUPO 1 • AESEG',
    notes: 'Nomenclatura Grupo 1 sob administração da AESEG durante a existência do Estado da Guanabara e transição pós-fusão.'
  },
  {
    periodLabel: '1979–1984',
    startYear: 1979,
    endYear: 1984,
    divisionName: 'Grupo 1-A',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 1-A • AESCRJ',
    notes: 'Subdivisão do Grupo 1 com criação do Grupo 1-A na Marquês de Sapucaí, culminando na inauguração do Sambódromo em 1984.'
  },
  {
    periodLabel: '1985–1986',
    startYear: 1985,
    endYear: 1986,
    divisionName: 'Grupo 1-A',
    organizer: 'LIESA',
    organizerFull: 'Liga Independente das Escolas de Samba do Rio de Janeiro (LIESA)',
    badgeText: 'GRUPO 1-A • LIESA',
    notes: 'Primeiros carnavais sob administração da LIESA (fundada em 24 de julho de 1984), mantendo a nomenclatura Grupo 1-A.'
  },
  {
    periodLabel: '1987–1989',
    startYear: 1987,
    endYear: 1989,
    divisionName: 'Grupo 1',
    organizer: 'LIESA',
    organizerFull: 'Liga Independente das Escolas de Samba do Rio de Janeiro (LIESA)',
    badgeText: 'GRUPO 1 • LIESA',
    notes: 'Retomada do nome simplificado Grupo 1 pela LIESA no triênio que antecedeu a adoção definitiva de Grupo Especial.'
  },
  {
    periodLabel: '1990–Presente',
    startYear: 1990,
    endYear: null,
    divisionName: 'Grupo Especial',
    organizer: 'LIESA',
    organizerFull: 'Liga Independente das Escolas de Samba do Rio de Janeiro (LIESA)',
    badgeText: 'GRUPO ESPECIAL • LIESA',
    notes: 'Nomenclatura consolidada em 1990 que permanece vigente até os dias atuais para a elite do Carnaval Carioca.'
  }
];

/**
 * Retorna a nomenclatura exata da 1ª divisão e o organizador oficial para determinado ano.
 */
export function getTopDivisionMetadata(year: number): TopDivisionMetadata {
  const found = HISTORICAL_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_DIVISION_TIMELINE[HISTORICAL_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getTopDivisionDisplayLabel(year: number): string {
  const meta = getTopDivisionMetadata(year);
  if (year === 1932) return `${meta.divisionName} • Mundo Sportivo`;
  if (year === 1933) return `${meta.divisionName} • Jornais Cariocas`;
  if (year === 1934) return `${meta.divisionName} • O País / A Hora`;
  if (year === 1950) return `${meta.divisionName} • FBES / UCES / UGESB`;
  if (year === 1949 || year === 1951) return `${meta.divisionName} • FBES / UGESB`;
  if (year === 1984) return `${meta.divisionName} • AESCRJ (Sambódromo)`;
  return `${meta.divisionName} • ${meta.organizer}`;
}

/**
 * Linha do tempo oficial da nomenclatura da 2ª Divisão (atual Série Ouro)
 * e suas respectivas entidades organizadoras (1952–Presente).
 */
export const HISTORICAL_OURO_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1952–1961',
    startYear: 1952,
    endYear: 1961,
    divisionName: 'Desfile Intermediário / Campeonato',
    organizer: 'AESB',
    organizerFull: 'Associação das Escolas de Samba do Brasil (AESB)',
    badgeText: 'DESFILE INTERMEDIÁRIO / CAMPEONATO • AESB',
    notes: 'Criação da segunda divisão do Carnaval Carioca em 1952 sob organização da AESB, originalmente chamada de Desfile Intermediário ou Campeonato.'
  },
  {
    periodLabel: '1962–1978',
    startYear: 1962,
    endYear: 1978,
    divisionName: 'Grupo 2',
    organizer: 'AESEG',
    organizerFull: 'Associação das Escolas de Samba do Estado da Guanabara (AESEG)',
    badgeText: 'GRUPO 2 • AESEG',
    notes: 'A segunda divisão passa a se chamar Grupo 2 sob administração da AESEG durante o Estado da Guanabara e pós-fusão.'
  },
  {
    periodLabel: '1979–1986',
    startYear: 1979,
    endYear: 1986,
    divisionName: 'Grupo 1-B',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 1-B • AESCRJ',
    notes: 'Com a criação dos Grupos 1-A e 1-B pela AESCRJ, a divisão de acesso recebe o nome de Grupo 1-B e passa a desfilar no Sambódromo em 1984.'
  },
  {
    periodLabel: '1987–1989',
    startYear: 1987,
    endYear: 1989,
    divisionName: 'Grupo 2',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 2 • AESCRJ',
    notes: 'Retomada da nomenclatura Grupo 2 pela AESCRJ no triênio final da década de 1980.'
  },
  {
    periodLabel: '1990–1994',
    startYear: 1990,
    endYear: 1994,
    divisionName: 'Grupo A',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO A • AESCRJ',
    notes: 'Em sintonia com a criação do Grupo Especial, a segunda divisão passa a se chamar Grupo A sob tutela da AESCRJ.'
  },
  {
    periodLabel: '1995',
    startYear: 1995,
    endYear: 1995,
    divisionName: 'Grupo A',
    organizer: 'LIESGA',
    organizerFull: 'Liga Independente das Escolas de Samba do Grupo A (LIESGA)',
    badgeText: 'GRUPO A • LIESGA',
    notes: 'Em 1995, o Grupo A foi administrado pela liga dissidente LIESGA em experiência isolada antes do retorno à AESCRJ.'
  },
  {
    periodLabel: '1996–2008',
    startYear: 1996,
    endYear: 2008,
    divisionName: 'Grupo A',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO A • AESCRJ',
    notes: 'Retorno do Grupo A à administração da AESCRJ por treze carnavais consecutivos.'
  },
  {
    periodLabel: '2009–2012',
    startYear: 2009,
    endYear: 2012,
    divisionName: 'Grupo A',
    organizer: 'LESGA',
    organizerFull: 'Liga das Escolas de Samba do Grupo de Acesso (LESGA)',
    badgeText: 'GRUPO A • LESGA',
    notes: 'Criação da LESGA para organizar o Grupo A na Marquês de Sapucaí entre 2009 e 2012.'
  },
  {
    periodLabel: '2013–2020',
    startYear: 2013,
    endYear: 2020,
    divisionName: 'Série A',
    organizer: 'LIERJ',
    organizerFull: 'Liga das Escolas de Samba do Rio de Janeiro (LIERJ)',
    badgeText: 'SÉRIE A • LIERJ',
    notes: 'Rebranding da segunda divisão para Série A sob gestão da LIERJ, com desfiles na sexta e no sábado de Carnaval.'
  },
  {
    periodLabel: '2022–Presente',
    startYear: 2022,
    endYear: null,
    divisionName: 'Série Ouro',
    organizer: 'LIGA RJ',
    organizerFull: 'Liga Independente das Escolas de Samba do Rio de Janeiro (LIGA-RJ)',
    badgeText: 'SÉRIE OURO • LIGA RJ',
    notes: 'Consolidação da nomenclatura Série Ouro e fundação da LIGA-RJ após a paralisação pandêmica de 2021.'
  }
];

/**
 * Retorna a nomenclatura exata da 2ª divisão (Série Ouro) e o organizador oficial para determinado ano.
 */
export function getOuroDivisionMetadata(year: number): TopDivisionMetadata {
  if (year < 1952) {
    return {
      periodLabel: 'Pré-1952',
      startYear: 1932,
      endYear: 1951,
      divisionName: 'Segunda Divisão Inexistente',
      organizer: '—',
      organizerFull: 'Divisão de acesso criada apenas em 1952',
      badgeText: 'DIVISÃO CRIADA EM 1952',
      notes: 'Nos anos anteriores a 1952, todas as escolas competiam exclusivamente na divisão principal.'
    };
  }
  if (year === 2021) {
    return HISTORICAL_OURO_DIVISION_TIMELINE[HISTORICAL_OURO_DIVISION_TIMELINE.length - 1];
  }
  const found = HISTORICAL_OURO_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_OURO_DIVISION_TIMELINE[HISTORICAL_OURO_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da 2ª divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getOuroDivisionDisplayLabel(year: number): string {
  if (year < 1952) return 'Divisão criada em 1952';
  const meta = getOuroDivisionMetadata(year);
  return `${meta.divisionName} • ${meta.organizer}`;
}

/**
 * Linha do tempo oficial da nomenclatura da 3ª Divisão (atual Série Prata)
 * e suas respectivas entidades organizadoras (1960–Presente).
 */
export const HISTORICAL_PRATA_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1960',
    startYear: 1960,
    endYear: 1960,
    divisionName: 'Campeonato Dep. de Turismo e Certames',
    organizer: 'AESB',
    organizerFull: 'Associação das Escolas de Samba do Brasil (AESB)',
    badgeText: 'CAMPEONATO DEP. DE TURISMO E CERTAMES • AESB',
    notes: 'Criação e primeiro desfile oficial da terceira divisão do Carnaval Carioca em 1960, organizado pela AESB.'
  },
  {
    periodLabel: '1961',
    startYear: 1961,
    endYear: 1961,
    divisionName: 'Desfile Preliminar',
    organizer: 'AESB',
    organizerFull: 'Associação das Escolas de Samba do Brasil (AESB)',
    badgeText: 'DESFILE PRELIMINAR • AESB',
    notes: 'Segunda edição da terceira divisão, denominada Desfile Preliminar sob organização da AESB.'
  },
  {
    periodLabel: '1962–1978',
    startYear: 1962,
    endYear: 1978,
    divisionName: 'Grupo 3',
    organizer: 'AESEG',
    organizerFull: 'Associação das Escolas de Samba do Estado da Guanabara (AESEG)',
    badgeText: 'GRUPO 3 • AESEG',
    notes: 'Nomenclatura Grupo 3 sob administração da AESEG durante o Estado da Guanabara e transição pós-fusão.'
  },
  {
    periodLabel: '1979–1986',
    startYear: 1979,
    endYear: 1986,
    divisionName: 'Grupo 2A',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 2A • AESCRJ',
    notes: 'Com a reestruturação das divisões de acesso pela AESCRJ, a terceira divisão recebe o nome de Grupo 2A.'
  },
  {
    periodLabel: '1987–1989',
    startYear: 1987,
    endYear: 1989,
    divisionName: 'Grupo 3',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 3 • AESCRJ',
    notes: 'Retomada da nomenclatura Grupo 3 pela AESCRJ entre 1987 e 1989.'
  },
  {
    periodLabel: '1990–1994',
    startYear: 1990,
    endYear: 1994,
    divisionName: 'Grupo B',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO B • AESCRJ',
    notes: 'Adoção da nomenclatura Grupo B sob administração da AESCRJ em paralelo à consolidação do Grupo Especial e do Grupo A.'
  },
  {
    periodLabel: '1995',
    startYear: 1995,
    endYear: 1995,
    divisionName: 'Grupo B',
    organizer: 'LIESGA',
    organizerFull: 'Liga Independente das Escolas de Samba do Grupo A (LIESGA)',
    badgeText: 'GRUPO B • LIESGA',
    notes: 'Em 1995, o Grupo B foi administrado pela liga dissidente LIESGA em experiência isolada antes do retorno à AESCRJ.'
  },
  {
    periodLabel: '1996–2008',
    startYear: 1996,
    endYear: 2008,
    divisionName: 'Grupo B',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO B • AESCRJ',
    notes: 'Retorno do Grupo B à administração da AESCRJ por treze carnavais consecutivos.'
  },
  {
    periodLabel: '2009–2010',
    startYear: 2009,
    endYear: 2010,
    divisionName: 'Grupo Rio de Janeiro 1',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO RIO DE JANEIRO 1 • AESCRJ',
    notes: 'Durante o biênio 2009–2010, a terceira divisão passou a se chamar Grupo Rio de Janeiro 1 sob gestão da AESCRJ.'
  },
  {
    periodLabel: '2011–2012',
    startYear: 2011,
    endYear: 2012,
    divisionName: 'Grupo B',
    organizer: 'LESGA',
    organizerFull: 'Liga das Escolas de Samba do Grupo de Acesso (LESGA)',
    badgeText: 'GRUPO B • LESGA',
    notes: 'Retomada do nome Grupo B sob organização da LESGA nos carnavais de 2011 e 2012.'
  },
  {
    periodLabel: '2013–2014',
    startYear: 2013,
    endYear: 2014,
    divisionName: 'Grupo B',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO B • AESCRJ',
    notes: 'Desfiles do Grupo B na Estrada Intendente Magalhães sob organização da AESCRJ.'
  },
  {
    periodLabel: '2015',
    startYear: 2015,
    endYear: 2015,
    divisionName: 'Série B',
    organizer: 'LIERJ',
    organizerFull: 'Liga das Escolas de Samba do Rio de Janeiro (LIERJ)',
    badgeText: 'SÉRIE B • LIERJ',
    notes: 'Rebranding para Série B em 2015 sob organização da LIERJ.'
  },
  {
    periodLabel: '2016–2019',
    startYear: 2016,
    endYear: 2019,
    divisionName: 'Série B',
    organizer: 'LIESB',
    organizerFull: 'Liga Independente das Escolas de Samba do Brasil (LIESB)',
    badgeText: 'SÉRIE B • LIESB',
    notes: 'Administração da Série B na Intendente Magalhães pela LIESB entre 2016 e 2019.'
  },
  {
    periodLabel: '2020',
    startYear: 2020,
    endYear: 2020,
    divisionName: 'Grupo Especial da Intendente Magalhães',
    organizer: 'LIESB / LIVRES',
    organizerFull: 'LIESB (Liga Independente das Escolas de Samba do Brasil) e LIVRES (Liga Independente Verdadeira Raízes das Escolas de Samba)',
    badgeText: 'GRUPO ESPECIAL DA INTENDENTE • LIESB / LIVRES',
    notes: 'Em 2020, a terceira divisão adotou o nome Grupo Especial da Intendente Magalhães sob organização da LIESB, com desfile paralelo organizado pela liga LIVRES.'
  },
  {
    periodLabel: '2022–Presente',
    startYear: 2022,
    endYear: null,
    divisionName: 'Série Prata',
    organizer: 'Superliga',
    organizerFull: 'Superliga Carnavalesca do Brasil',
    badgeText: 'SÉRIE PRATA • SUPERLIGA',
    notes: 'Consolidação da nomenclatura Série Prata sob gestão da Superliga Carnavalesca do Brasil a partir de 2022 (com desfiles paralelos da LIVRES em 2022 e 2023).'
  }
];

/**
 * Retorna a nomenclatura exata da 3ª divisão (Série Prata) e o organizador oficial para determinado ano.
 */
export function getPrataDivisionMetadata(year: number): TopDivisionMetadata {
  if (year < 1960) {
    return {
      periodLabel: 'Pré-1960',
      startYear: 1932,
      endYear: 1959,
      divisionName: 'Terceira Divisão Inexistente',
      organizer: '—',
      organizerFull: 'Divisão criada apenas em 1960',
      badgeText: 'DIVISÃO CRIADA EM 1960',
      notes: 'A Série Prata (terceira divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1960.'
    };
  }
  if (year === 2021) {
    return HISTORICAL_PRATA_DIVISION_TIMELINE[HISTORICAL_PRATA_DIVISION_TIMELINE.length - 1];
  }
  const found = HISTORICAL_PRATA_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_PRATA_DIVISION_TIMELINE[HISTORICAL_PRATA_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da 3ª divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getPrataDivisionDisplayLabel(year: number): string {
  if (year < 1960) return 'Divisão criada em 1960';
  const meta = getPrataDivisionMetadata(year);
  return `${meta.divisionName} • ${meta.organizer}`;
}

/**
 * Linha do tempo oficial da nomenclatura da 4ª Divisão (atual Série Bronze)
 * e suas respectivas entidades organizadoras (1979–Presente).
 */
export const HISTORICAL_BRONZE_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1979–1986',
    startYear: 1979,
    endYear: 1986,
    divisionName: 'Grupo 2-B',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 2-B • AESCRJ',
    notes: 'Criação da quarta divisão do Carnaval Carioca em 1979 pela AESCRJ, denominada Grupo 2-B até 1986.'
  },
  {
    periodLabel: '1987–1989',
    startYear: 1987,
    endYear: 1989,
    divisionName: 'Grupo 4',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 4 • AESCRJ',
    notes: 'Reorganização numérica dos grupos pela AESCRJ, passando a quarta divisão a se chamar Grupo 4.'
  },
  {
    periodLabel: '1990–1994',
    startYear: 1990,
    endYear: 1994,
    divisionName: 'Grupo C',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO C • AESCRJ',
    notes: 'Adoção da nomenclatura alfabética Grupo C pela AESCRJ em alinhamento com Grupo Especial, Grupo A e Grupo B.'
  },
  {
    periodLabel: '1995',
    startYear: 1995,
    endYear: 1995,
    divisionName: 'Grupo 1',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 1 • AESCRJ',
    notes: 'Em 1995, com a cisão da LIESGA administrando os grupos A e B, a AESCRJ rebatizou temporariamente a quarta divisão como Grupo 1.'
  },
  {
    periodLabel: '1996–2008',
    startYear: 1996,
    endYear: 2008,
    divisionName: 'Grupo C',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO C • AESCRJ',
    notes: 'Retorno da nomenclatura Grupo C sob administração da AESCRJ por treze carnavais consecutivos.'
  },
  {
    periodLabel: '2009–2010',
    startYear: 2009,
    endYear: 2010,
    divisionName: 'Grupo Rio de Janeiro 2',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO RIO DE JANEIRO 2 • AESCRJ',
    notes: 'Durante o biênio 2009–2010, a quarta divisão passou a ser denominada Grupo Rio de Janeiro 2 pela AESCRJ.'
  },
  {
    periodLabel: '2011–2014',
    startYear: 2011,
    endYear: 2014,
    divisionName: 'Grupo C',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO C • AESCRJ',
    notes: 'Retomada do nome Grupo C nos desfiles da Estrada Intendente Magalhães sob organização da AESCRJ.'
  },
  {
    periodLabel: '2015',
    startYear: 2015,
    endYear: 2015,
    divisionName: 'Série C',
    organizer: 'LIERJ',
    organizerFull: 'Liga das Escolas de Samba do Rio de Janeiro (LIERJ)',
    badgeText: 'SÉRIE C • LIERJ',
    notes: 'Rebranding da quarta divisão para Série C em 2015 sob gestão da LIERJ.'
  },
  {
    periodLabel: '2016',
    startYear: 2016,
    endYear: 2016,
    divisionName: 'Grupo C',
    organizer: 'ACSN',
    organizerFull: 'Associação Cultural Samba é Nosso (ACSN)',
    badgeText: 'GRUPO C • ACSN',
    notes: 'Em 2016, os desfiles da quarta divisão receberam o nome de Grupo C sob organização da ACSN.'
  },
  {
    periodLabel: '2017–2019',
    startYear: 2017,
    endYear: 2019,
    divisionName: 'Série C',
    organizer: 'LIESB',
    organizerFull: 'Liga Independente das Escolas de Samba do Brasil (LIESB)',
    badgeText: 'SÉRIE C • LIESB',
    notes: 'Retorno do nome Série C sob organização da LIESB na Estrada Intendente Magalhães entre 2017 e 2019.'
  },
  {
    periodLabel: '2020',
    startYear: 2020,
    endYear: 2020,
    divisionName: 'Grupo de Acesso da Intendente Magalhães',
    organizer: 'LIESB',
    organizerFull: 'Liga Independente das Escolas de Samba do Brasil (LIESB)',
    badgeText: 'GRUPO DE ACESSO DA INTENDENTE • LIESB',
    notes: 'Em 2020, a quarta divisão adotou a nomenclatura Grupo de Acesso da Intendente Magalhães sob organização da LIESB.'
  },
  {
    periodLabel: '2022',
    startYear: 2022,
    endYear: 2022,
    divisionName: 'Grupo C',
    organizer: 'LIVRES',
    organizerFull: 'Liga Independente Verdadeira Raízes das Escolas de Samba (LIVRES)',
    badgeText: 'GRUPO C • LIVRES',
    notes: 'Em 2022, a liga dissidente LIVRES organizou um desfile paralelo da quarta divisão denominado Grupo C, vencido pelo Boi da Ilha do Governador.'
  },
  {
    periodLabel: '2022–Presente',
    startYear: 2022,
    endYear: null,
    divisionName: 'Série Bronze',
    organizer: 'Superliga',
    organizerFull: 'Superliga Carnavalesca do Brasil',
    badgeText: 'SÉRIE BRONZE • SUPERLIGA',
    notes: 'Consolidação da nomenclatura Série Bronze sob gestão da Superliga Carnavalesca do Brasil a partir de 2022 (com desfile paralelo do Grupo C da LIVRES em 2022).'
  }
];

/**
 * Retorna a nomenclatura exata da 4ª divisão (Série Bronze) e o organizador oficial para determinado ano.
 */
export function getBronzeDivisionMetadata(year: number): TopDivisionMetadata {
  if (year < 1979) {
    return {
      periodLabel: 'Pré-1979',
      startYear: 1932,
      endYear: 1978,
      divisionName: 'Quarta Divisão Inexistente',
      organizer: '—',
      organizerFull: 'Divisão criada apenas em 1979',
      badgeText: 'DIVISÃO CRIADA EM 1979',
      notes: 'A Série Bronze (quarta divisão) ainda não havia sido criada. Seu primeiro desfile oficial ocorreu apenas em 1979.'
    };
  }
  if (year === 2021) {
    return HISTORICAL_BRONZE_DIVISION_TIMELINE[HISTORICAL_BRONZE_DIVISION_TIMELINE.length - 1];
  }
  if (year === 2022) {
    return {
      periodLabel: '2022',
      startYear: 2022,
      endYear: 2022,
      divisionName: 'Série Bronze / Grupo C',
      organizer: 'Superliga / LIVRES',
      organizerFull: 'Superliga Carnavalesca do Brasil (Série Bronze) e LIVRES (Grupo C)',
      badgeText: 'SÉRIE BRONZE / GRUPO C • SUPERLIGA / LIVRES',
      notes: 'Em 2022, a quarta divisão contou com o desfile oficial da Série Bronze (Superliga) e o desfile paralelo do Grupo C (LIVRES).'
    };
  }
  const found = HISTORICAL_BRONZE_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_BRONZE_DIVISION_TIMELINE[HISTORICAL_BRONZE_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da 4ª divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getBronzeDivisionDisplayLabel(year: number): string {
  if (year < 1979) return 'Divisão criada em 1979';
  const meta = getBronzeDivisionMetadata(year);
  return `${meta.divisionName} • ${meta.organizer}`;
}

/**
 * Linha do tempo oficial da nomenclatura da 5ª Divisão (atual Grupo de Avaliação)
 * e suas respectivas entidades organizadoras (1989–Presente).
 */
export const HISTORICAL_AVALIACAO_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1989–1994',
    startYear: 1989,
    endYear: 1994,
    divisionName: 'Desfile de Avaliação',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'DESFILE DE AVALIAÇÃO • AESCRJ',
    notes: 'Criação da quinta divisão do Carnaval Carioca em 1989 sob organização da AESCRJ, servindo de porta de entrada para escolas emergentes e reestreantes.'
  },
  {
    periodLabel: '1995',
    startYear: 1995,
    endYear: 1995,
    divisionName: 'Grupo 2',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO 2 • AESCRJ',
    notes: 'Em 1995, com a cisão da LIESGA administrando as divisões superiores de acesso, a AESCRJ rebatizou temporariamente a quinta divisão como Grupo 2.'
  },
  {
    periodLabel: '1996–2008',
    startYear: 1996,
    endYear: 2008,
    divisionName: 'Grupo D',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO D • AESCRJ',
    notes: 'Consolidação da nomenclatura alfabética Grupo D sob administração da AESCRJ durante treze carnavais consecutivos.'
  },
  {
    periodLabel: '2009–2010',
    startYear: 2009,
    endYear: 2010,
    divisionName: 'Grupo Rio de Janeiro 3',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO RIO DE JANEIRO 3 • AESCRJ',
    notes: 'No biênio 2009–2010, a quinta divisão passou a ser denominada Grupo Rio de Janeiro 3 sob organização da AESCRJ.'
  },
  {
    periodLabel: '2011–2014',
    startYear: 2011,
    endYear: 2014,
    divisionName: 'Grupo D',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO D • AESCRJ',
    notes: 'Retomada do nome Grupo D nos desfiles da Estrada Intendente Magalhães sob gestão da AESCRJ.'
  },
  {
    periodLabel: '2015',
    startYear: 2015,
    endYear: 2015,
    divisionName: 'Série D',
    organizer: 'LIERJ',
    organizerFull: 'Liga das Escolas de Samba do Rio de Janeiro (LIERJ)',
    badgeText: 'SÉRIE D • LIERJ',
    notes: 'Rebranding da quinta divisão para Série D em 2015 sob organização da LIERJ.'
  },
  {
    periodLabel: '2016',
    startYear: 2016,
    endYear: 2016,
    divisionName: 'Grupo D',
    organizer: 'ACSN',
    organizerFull: 'Associação Cultural Samba é Nosso (ACSN)',
    badgeText: 'GRUPO D • ACSN',
    notes: 'Em 2016, os desfiles da quinta divisão receberam a nomenclatura Grupo D sob organização da ACSN.'
  },
  {
    periodLabel: '2017–2019',
    startYear: 2017,
    endYear: 2019,
    divisionName: 'Série D',
    organizer: 'LIESB',
    organizerFull: 'Liga Independente das Escolas de Samba do Brasil (LIESB)',
    badgeText: 'SÉRIE D • LIESB',
    notes: 'Retorno do nome Série D sob administração da LIESB na Estrada Intendente Magalhães entre 2017 e 2019.'
  },
  {
    periodLabel: '2020',
    startYear: 2020,
    endYear: 2020,
    divisionName: 'Grupo de Avaliação',
    organizer: 'ACAS',
    organizerFull: 'Associação Cultural Amigos do Samba (ACAS)',
    badgeText: 'GRUPO DE AVALIAÇÃO • ACAS',
    notes: 'Em 2020, com a reorganização dos grupos de acesso e desativação do Grupo E, a quinta divisão passou a se chamar Grupo de Avaliação sob organização da ACAS.'
  },
  {
    periodLabel: '2022–Presente',
    startYear: 2022,
    endYear: null,
    divisionName: 'Grupo de Avaliação',
    organizer: 'Superliga',
    organizerFull: 'Superliga Carnavalesca do Brasil',
    badgeText: 'GRUPO DE AVALIAÇÃO • SUPERLIGA',
    notes: 'Consolidação definitiva da nomenclatura Grupo de Avaliação sob organização da Superliga Carnavalesca do Brasil a partir de 2022.'
  }
];

/**
 * Retorna a nomenclatura exata da 5ª divisão (Grupo de Avaliação) e o organizador oficial para determinado ano.
 */
export function getAvaliacaoDivisionMetadata(year: number): TopDivisionMetadata {
  if (year < 1989) {
    return {
      periodLabel: 'Pré-1989',
      startYear: 1932,
      endYear: 1988,
      divisionName: 'Quinta Divisão Inexistente',
      organizer: '—',
      organizerFull: 'Divisão criada apenas em 1989',
      badgeText: 'DIVISÃO CRIADA EM 1989',
      notes: 'O Grupo de Avaliação (quinta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1989.'
    };
  }
  if (year === 2021) {
    return HISTORICAL_AVALIACAO_DIVISION_TIMELINE[HISTORICAL_AVALIACAO_DIVISION_TIMELINE.length - 1];
  }
  const found = HISTORICAL_AVALIACAO_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_AVALIACAO_DIVISION_TIMELINE[HISTORICAL_AVALIACAO_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da 5ª divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getAvaliacaoDivisionDisplayLabel(year: number): string {
  if (year < 1989) return 'Divisão criada em 1989';
  const meta = getAvaliacaoDivisionMetadata(year);
  return `${meta.divisionName} • ${meta.organizer}`;
}

/**
 * Linha do tempo oficial da nomenclatura da 6ª Divisão do Carnaval Carioca (Grupo E • 1996–2019, extinta desde 2020)
 * e suas respectivas entidades organizadoras.
 */
export const HISTORICAL_GRUPO_E_DIVISION_TIMELINE: TopDivisionMetadata[] = [
  {
    periodLabel: '1996–2008',
    startYear: 1996,
    endYear: 2008,
    divisionName: 'Grupo E',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO E • AESCRJ',
    notes: 'Criação e consolidação da 6ª divisão do Carnaval Carioca como Grupo E sob organização da AESCRJ.'
  },
  {
    periodLabel: '2009–2010',
    startYear: 2009,
    endYear: 2010,
    divisionName: 'Grupo Rio de Janeiro 4',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO RIO DE JANEIRO 4 • AESCRJ',
    notes: 'Rebatismo temporário das divisões de acesso pela AESCRJ, adotando a nomenclatura Grupo Rio de Janeiro 4.'
  },
  {
    periodLabel: '2011–2012',
    startYear: 2011,
    endYear: 2012,
    divisionName: 'Grupo E',
    organizer: 'AESCRJ',
    organizerFull: 'Associação das Escolas de Samba da Cidade do Rio de Janeiro (AESCRJ)',
    badgeText: 'GRUPO E • AESCRJ',
    notes: 'Retorno à nomenclatura tradicional Grupo E sob organização da AESCRJ antes da suspensão temporária da divisão.'
  },
  {
    periodLabel: '2013–2014',
    startYear: 2013,
    endYear: 2014,
    divisionName: 'Sem desfiles',
    organizer: '—',
    organizerFull: 'Não houve desfiles nesta divisão em 2013 e 2014',
    badgeText: 'SEM DESFILES (2013–2014)',
    notes: 'Não houve desfiles da 6ª divisão nos carnavais de 2013 e 2014 após a reestruturação das séries de acesso.'
  },
  {
    periodLabel: '2015',
    startYear: 2015,
    endYear: 2015,
    divisionName: 'Série E',
    organizer: 'LIERJ',
    organizerFull: 'Liga das Escolas de Samba do Rio de Janeiro (LIERJ)',
    badgeText: 'SÉRIE E • LIERJ',
    notes: 'Retomada oficial da 6ª divisão em 2015 sob a nomenclatura Série E, organizada pela LIERJ.'
  },
  {
    periodLabel: '2016',
    startYear: 2016,
    endYear: 2016,
    divisionName: 'Grupo E',
    organizer: 'ACSN',
    organizerFull: 'Associação Cultural Samba é Nosso (ACSN)',
    badgeText: 'GRUPO E • ACSN',
    notes: 'Em 2016, a divisão retornou ao nome Grupo E sob organização da Associação Cultural Samba é Nosso (ACSN).'
  },
  {
    periodLabel: '2017–2018',
    startYear: 2017,
    endYear: 2018,
    divisionName: 'Série E',
    organizer: 'LIESB',
    organizerFull: 'Liga Independente das Escolas de Samba do Brasil (LIESB)',
    badgeText: 'SÉRIE E • LIESB',
    notes: 'Organização da 6ª divisão pela LIESB sob a nomenclatura Série E na Estrada Intendente Magalhães.'
  },
  {
    periodLabel: '2019',
    startYear: 2019,
    endYear: 2019,
    divisionName: 'Série E',
    organizer: 'ACAS',
    organizerFull: 'Associação Cultural Amigos do Samba (ACAS)',
    badgeText: 'SÉRIE E • ACAS',
    notes: 'Última edição oficial da 6ª divisão, organizada pela ACAS em 2019. A divisão foi extinta/inativada a partir de 2020.'
  }
];

/**
 * Retorna a nomenclatura exata da 6ª divisão (Grupo E • 1996–2019) e o organizador oficial para determinado ano.
 */
export function getGrupoEDivisionMetadata(year: number): TopDivisionMetadata {
  if (year < 1996) {
    return {
      periodLabel: 'Pré-1996',
      startYear: 1932,
      endYear: 1995,
      divisionName: 'Sexta Divisão Inexistente',
      organizer: '—',
      organizerFull: 'Divisão criada apenas em 1996',
      badgeText: 'DIVISÃO CRIADA EM 1996',
      notes: 'O Grupo E (sexta divisão) ainda não havia sido criado. Seu primeiro desfile oficial ocorreu apenas em 1996.'
    };
  }
  if (year >= 2020) {
    return {
      periodLabel: '2020–Presente',
      startYear: 2020,
      endYear: null,
      divisionName: 'Divisão Inativa / Extinta',
      organizer: '—',
      organizerFull: 'Sexta divisão extinta a partir de 2020',
      badgeText: 'DIVISÃO INATIVA DESDE 2020',
      notes: 'A sexta divisão (Grupo E / Série E) foi extinta após o Carnaval de 2019, não havendo mais desfiles desde 2020.'
    };
  }
  const found = HISTORICAL_GRUPO_E_DIVISION_TIMELINE.find(
    (entry) => year >= entry.startYear && (entry.endYear === null || year <= entry.endYear)
  );
  return found || HISTORICAL_GRUPO_E_DIVISION_TIMELINE[HISTORICAL_GRUPO_E_DIVISION_TIMELINE.length - 1];
}

/**
 * Rótulo curto da 6ª divisão + organizador para exibição em cards cronológicos e badges.
 */
export function getGrupoEDivisionDisplayLabel(year: number): string {
  if (year < 1996) return 'Divisão criada em 1996';
  if (year >= 2020) return 'Grupo E • Inativo desde 2020';
  if (year === 2013 || year === 2014) return 'Sem desfiles (2013–2014)';
  const meta = getGrupoEDivisionMetadata(year);
  return `${meta.divisionName} • ${meta.organizer}`;
}

export type CarnavalescoEntryType = 'individual' | 'institutional' | 'unknown';

export interface ChampionCarnavalescoRecord {
  year: number;
  schoolId: string;
  schoolName: string;
  carnavalescos: string[];
  entryType: CarnavalescoEntryType;
  leagueOrRound?: string;
  enredoOverride?: string;
  notes?: string;
}

/**
 * Catálogo histórico integral de carnavalescos campeões da 1ª divisão do Rio de Janeiro (1932–2026).
 * Sem duplicações de reimpressão (ex.: 1962, 2001) e contabilizando 1984 (Mangueira: Segunda + Supercampeonato)
 * como 1 conquista de carnavalesco na edição para Max Lopes.
 */
export const CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1932, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Sr. Armando'], entryType: 'individual', leagueOrRound: 'Mundo Sportivo' },
  { year: 1933, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Pedro Palheta', 'Maçu da Mangueira'], entryType: 'individual', leagueOrRound: 'Diário Carioca' },
  { year: 1934, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Sr. Armando'], entryType: 'individual', leagueOrRound: 'O País' },
  { year: 1934, schoolId: 'recreio_de_ramos', schoolName: 'Recreio de Ramos', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'A Hora', notes: 'Carnavalesco não registrado nos arquivos históricos do concurso do jornal A Hora (**).' },
  { year: 1935, schoolId: 'portela', schoolName: 'Vai Como Pode (Portela)', carnavalescos: ['Antônio Caetano'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1936, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Departamento de Carnaval'], entryType: 'institutional', leagueOrRound: 'UGESB' },
  { year: 1937, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Irmãos Garido'], entryType: 'individual', leagueOrRound: 'UGESB', notes: 'Dupla dos Irmãos Garido' },
  // 1938: Sem apuração oficial devido às fortes chuvas
  { year: 1939, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Paulo da Portela'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1940, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Sr. Armando'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1941, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Paulo da Portela', 'Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1942, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1943, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Liga da Defesa Nacional'], entryType: 'institutional', leagueOrRound: 'UGESB' },
  { year: 1944, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Liga da Defesa Nacional'], entryType: 'institutional', leagueOrRound: 'UGESB' },
  { year: 1945, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Liga da Defesa Nacional'], entryType: 'institutional', leagueOrRound: 'UGESB' },
  { year: 1946, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1947, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Euzébio', 'Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1948, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Sebastião Molequinho', 'Eulália do Nascimento'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1949, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Antônio Caetano'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1949, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Sr. Armando'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1950, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Antônio Caetano'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1950, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Funcionários da Casa da Moeda'], entryType: 'institutional', leagueOrRound: 'UCES' },
  { year: 1950, schoolId: 'prazer_da_serrinha', schoolName: 'Prazer da Serrinha', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'UGESB', notes: 'Carnavalesco não registrado nos arquivos do desfile da UGESB (*).' },
  { year: 1950, schoolId: 'unidos_da_capela', schoolName: 'Unidos da Capela', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'UGESB', notes: 'Carnavalesco não registrado nos arquivos do desfile da UGESB (*).' },
  { year: 1951, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Frederico Ferreira'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1951, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'UGESB' },
  // 1952: Sem julgamento oficial devido às chuvas (Supercampeonato AESB)
  { year: 1953, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Lino Manoel dos Reis'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1954, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Funcionários da Casa da Moeda'], entryType: 'institutional', leagueOrRound: 'AESB' },
  { year: 1955, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Direção de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESB' },
  { year: 1956, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Direção de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESB' },
  { year: 1957, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Djalma Vogue', 'Candeia', 'Joacir'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1958, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Djalma Vogue'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1959, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Djalma Vogue'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Djalma Vogue'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Roberto Paulino', 'Darque Dias Moreira'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Fernando Pamplona', 'Arlindo Rodrigues', 'Newton de Sá'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'unidos_da_capela', schoolName: 'Unidos da Capela', carnavalescos: ['João Moleque'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Direção de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESB' },
  { year: 1961, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Roberto Paulino', 'Darque Dias Moreira'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1962, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Nelson de Andrade'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1963, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Arlindo Rodrigues'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1964, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Nelson de Andrade'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1965, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Arlindo Rodrigues', 'Fernando Pamplona'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1966, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Nelson de Andrade'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1967, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1968, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1969, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Arlindo Rodrigues', 'Fernando Pamplona'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1970, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Clóvis Bornay', 'Arnaldo Pederneiras'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1971, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Arlindo Rodrigues', 'Fernando Pamplona', 'Maria Augusta', 'Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1972, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Fernando Pinto'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1973, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1974, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Joãosinho Trinta', 'Maria Augusta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1975, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1976, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1977, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1978, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1979, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Arlindo Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Arlindo Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Viriato Ferreira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1981, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Arlindo Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1982, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Rosa Magalhães', 'Lícia Lacerda'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1983, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1984, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Edmundo Braga', 'Paulino Espírito Santo'], entryType: 'individual', leagueOrRound: 'Domingo (AESCRJ)' },
  { year: 1984, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Max Lopes'], entryType: 'individual', leagueOrRound: 'Segunda-Feira / Supercampeonato (AESCRJ)', notes: 'Campeã de Segunda-Feira e Supercampeã no Sábado das Campeãs (contabilizado como 1 título da edição 1984 para o carnavalesco).' },
  { year: 1985, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Fernando Pinto'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1986, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1987, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1988, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['Paulo César Cardoso', 'Milton Siqueira', 'Ilvamar Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1989, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Max Lopes'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1990, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Renato Lage', 'Lilian Rabello'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1991, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Renato Lage', 'Lilian Rabello'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1992, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', carnavalescos: ['Chico Spinoza', 'Mário Monteiro'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1993, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Mário Borriello'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1994, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1995, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1996, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Renato Lage'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1997, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1998, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Cid Carvalho', 'Amarildo de Mello', 'Anderson Müller', 'Fran Sérgio', 'Ubiratan Silva', 'Nelson Ricardo', 'Paulo Führo', 'Victor Santos'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1998, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Alexandre Louzada'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1999, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2000, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2001, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2002, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Max Lopes'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2003, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Cid Carvalho', 'Fran Sérgio', 'Ubiratan Silva', 'Shangai'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2004, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Cid Carvalho', 'Fran Sérgio', 'Ubiratan Silva', 'Shangai'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2005, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Cid Carvalho', 'Fran Sérgio', 'Ubiratan Silva', 'Shangai'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2006, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['Alexandre Louzada'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2007, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Alexandre Louzada', 'Fran Sérgio', 'Ubiratan Silva', 'Shangai'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2008, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Alexandre Louzada', 'Fran Sérgio', 'Ubiratan Silva', 'Shangai'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2009, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', carnavalescos: ['Renato Lage'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2010, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Paulo Barros'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2011, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Alexandre Louzada', 'Fran Sérgio', 'Ubiratan Silva', 'Victor Santos'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2012, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Paulo Barros'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2013, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['Rosa Magalhães'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2014, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Paulo Barros'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2015, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Fran Sérgio', 'Ubiratan Silva', 'Victor Santos', 'André Cezari', 'Bianca Behrends', 'Cláudio Russo'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2016, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2017, schoolId: 'portela', schoolName: 'Portela', carnavalescos: ['Paulo Barros'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2017, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Alexandre Louzada'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2018, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['Laíla', 'Cid Carvalho', 'Victor Santos', 'Bianca Behrends', 'Rodrigo Pacheco', 'Léo Mídia'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2019, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2020, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Marcus Ferreira', 'Tarcísio Zanon'], entryType: 'individual', leagueOrRound: 'LIESA' },
  // 2021: Sem desfile oficial devido à pandemia de COVID-19
  { year: 2022, schoolId: 'grande_rio', schoolName: 'Acadêmicos do Grande Rio', carnavalescos: ['Gabriel Haddad', 'Leonardo Bora'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2023, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2024, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Tarcísio Zanon'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2025, schoolId: 'beija_flor', schoolName: 'Beija-Flor', carnavalescos: ['João Vitor Araújo'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2026, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Tarcísio Zanon'], entryType: 'individual', leagueOrRound: 'LIESA' }
];

/**
 * Catálogo histórico integral de carnavalescos campeões da 2ª divisão (Série Ouro) do Rio de Janeiro (1952–2026).
 * Registros marcados com `*` nos arquivos históricos (1952, 1953, 1955, 1956, 1960, 1961, 1963) permanecem
 * como 'unknown' sem atribuição artificial de autoria.
 */
export const OURO_CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1952, schoolId: 'unidos_do_indaia', schoolName: 'Unidos do Indaiá', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1953, schoolId: 'engenho_da_rainha', schoolName: 'Acadêmicos do Engenho da Rainha', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1954, schoolId: 'beija_flor', schoolName: 'Beija-Flor de Nilópolis', carnavalescos: ['Cabana'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1955, schoolId: 'coracoes_unidos_jacarepagua', schoolName: 'Corações Unidos de Jacarepaguá', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Campeã empatada; carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1955, schoolId: 'paz_e_amor', schoolName: 'Paz e Amor', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Campeã empatada; carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1956, schoolId: 'flor_do_lins', schoolName: 'Flor do Lins', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Campeã empatada; carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1956, schoolId: 'uniao_do_centenario', schoolName: 'União do Centenário', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Campeã empatada; carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1957, schoolId: 'unidos_de_bangu', schoolName: 'Unidos de Bangu', carnavalescos: ['Maza'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1958, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', carnavalescos: ['Ari de Lima'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1959, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Valter Monteiro'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'caprichosos_de_pilares', schoolName: 'Caprichosos de Pilares', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1961, schoolId: 'cabucu', schoolName: 'Unidos do Cabuçu', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESB', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1962, schoolId: 'unidos_de_bangu', schoolName: 'Unidos de Bangu', carnavalescos: ['Darcy de Jesus'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1963, schoolId: 'unidos_da_capela', schoolName: 'Unidos da Capela', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1964, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['João Quadrado', 'Mário Pereira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1965, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Abílio Correia de Souza'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1966, schoolId: 'sao_clemente', schoolName: 'São Clemente', carnavalescos: ['Ivo Rocha Gomes'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1967, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['José Coelho'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1968, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Ney Roriz'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1969, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Wilson Paixão', 'Abílio Correia de Souza'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1970, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['Jorge Melodia', 'Chicão'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1971, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Sebastião Souza de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1972, schoolId: 'tupy_bras_de_pina', schoolName: 'Tupy de Brás de Pina', carnavalescos: ['Jairo de Souza'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1973, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['Walter Belisário'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1974, schoolId: 'uniao_da_ilha', schoolName: 'União da Ilha do Governador', carnavalescos: ['Mário Barcellos'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1975, schoolId: 'lins_imperial', schoolName: 'Lins Imperial', carnavalescos: ['José Félix'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1976, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1977, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Luiz Fernandes', 'Ricardo Aquino'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1978, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['Roberto Nascimento', 'Célia de Oliveira', 'Beth Filipecki', 'Paulo Luís'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1979, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['Fernando Costa', 'Sílvio Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Renato Lage'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1981, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['Ney Ayan', 'Gil Costa'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1982, schoolId: 'caprichosos_de_pilares', schoolName: 'Caprichosos de Pilares', carnavalescos: ['Luiz Fernando Reis'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1983, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['Sílvio Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1984, schoolId: 'cabucu', schoolName: 'Unidos do Cabuçu', carnavalescos: ['Sidelson'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1985, schoolId: 'unidos_da_ponte', schoolName: 'Unidos da Ponte', carnavalescos: ['Geraldo Cavalcanti'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1986, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Flávio Tavares'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1987, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Sílvio Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1988, schoolId: 'arranco', schoolName: 'Arranco', carnavalescos: ['Carlinhos de Andrade', 'Roberto Costa', 'César Azevedo'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1989, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['José Félix'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1990, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Max Lopes', 'Mauro Quintaes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1991, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Jorge Luiz Vilela'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1992, schoolId: 'grande_rio', schoolName: 'Acadêmicos do Grande Rio', carnavalescos: ['Lucas Pinto', 'Sônia Regina'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1993, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Lícia Lacerda'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1994, schoolId: 'villa_rica', schoolName: 'Unidos da Villa Rica', carnavalescos: ['Antônio Sérgio', 'Maria José (Zezé)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1995, schoolId: 'porto_da_pedra', schoolName: 'Unidos do Porto da Pedra', carnavalescos: ['Mauro Quintaes'], entryType: 'individual', leagueOrRound: 'LIESGA' },
  { year: 1996, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Albeci Pereira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1997, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Orlando Júnior'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1998, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['João Luís de Moura'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1999, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', carnavalescos: ['Oswaldo Jardim'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2000, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Sílvio Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2001, schoolId: 'porto_da_pedra', schoolName: 'Unidos do Porto da Pedra', carnavalescos: ['Cahê Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2002, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Fernando Alvarez'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2003, schoolId: 'sao_clemente', schoolName: 'São Clemente', carnavalescos: ['Lane Santana'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2004, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['João Luís de Moura'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2005, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Alex de Souza'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2006, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', carnavalescos: ['Paulo Barros', 'Sandro Carvalho', 'Edgley Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2007, schoolId: 'sao_clemente', schoolName: 'São Clemente', carnavalescos: ['Edward Moraes', 'Fábio Santos'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2008, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Renato Lage', 'Márcia Lage'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2009, schoolId: 'uniao_da_ilha', schoolName: 'União da Ilha do Governador', carnavalescos: ['Jack Vasconcelos'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2010, schoolId: 'sao_clemente', schoolName: 'São Clemente', carnavalescos: ['Mauro Quintaes'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2011, schoolId: 'renascer_jacarepagua', schoolName: 'Renascer de Jacarepaguá', carnavalescos: ['Edson Pereira', 'Paulo Barros'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2012, schoolId: 'inocentes', schoolName: 'Inocentes de Belford Roxo', carnavalescos: ['Wagner Gonçalves'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2013, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['Júnior Pernambucano'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2014, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['João Vitor Araújo'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2015, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', carnavalescos: ['Amauri Santos', 'Tarcísio Zanon'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2016, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Jack Vasconcelos'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2017, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Marcus Ferreira'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2018, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Edson Pereira'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2019, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', carnavalescos: ['Tarcísio Zanon'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2020, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  // 2021: Sem desfile oficial devido à pandemia de COVID-19
  { year: 2022, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIGA RJ' },
  { year: 2023, schoolId: 'porto_da_pedra', schoolName: 'Unidos do Porto da Pedra', carnavalescos: ['Mauro Quintaes'], entryType: 'individual', leagueOrRound: 'LIGA RJ' },
  { year: 2024, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Edson Pereira', 'Lucas Milato'], entryType: 'individual', leagueOrRound: 'LIGA RJ' },
  { year: 2025, schoolId: 'niteroi', schoolName: 'Acadêmicos de Niterói', carnavalescos: ['Tiago Martins'], entryType: 'individual', leagueOrRound: 'LIGA RJ' },
  { year: 2026, schoolId: 'marica', schoolName: 'União de Maricá', carnavalescos: ['Leandro Vieira'], entryType: 'individual', leagueOrRound: 'LIGA RJ' }
];

/**
 * Catálogo histórico integral de carnavalescos campeões da 3ª divisão (Série Prata) do Rio de Janeiro (1960–2026).
 * Registros marcados com `*` ou sem registro nos arquivos históricos (1962, 1969, 1970, 1971, 1972, 1975, 1982)
 * permanecem como 'unknown' sem atribuição artificial de autoria.
 */
export const PRATA_CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1960, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', carnavalescos: ['Gabriel do Nascimento'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1961, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', carnavalescos: ['Amaury Jório'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1962, schoolId: 'independentes_cordovil', schoolName: 'Independentes do Leblon (Independentes de Cordovil)', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1963, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Abílio Correia de Souza'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1964, schoolId: 'sao_clemente', schoolName: 'São Clemente', carnavalescos: ['Ivo da Rocha Gomes'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1965, schoolId: 'estacio_de_sa', schoolName: 'Unidos de São Carlos (Estácio de Sá)', carnavalescos: ['José Coelho'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1966, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Sebastião Souza de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1967, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Ney Gaspar Gonçalves'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1968, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1969, schoolId: 'cabucu', schoolName: 'Unidos do Cabuçu', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1970, schoolId: 'cartolinhas_de_caxias', schoolName: 'Cartolinhas de Caxias', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1971, schoolId: 'caprichosos_de_pilares', schoolName: 'Caprichosos de Pilares', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1972, schoolId: 'imperio_de_campo_grande', schoolName: 'Império de Campo Grande', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos.' },
  { year: 1973, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Wilson Paixão'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1974, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Luiz Caetano'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1975, schoolId: 'arranco', schoolName: 'Arranco', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESEG', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1976, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Luiz Fernandes', 'Ricardo Aquino'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1977, schoolId: 'engenho_da_rainha', schoolName: 'Acadêmicos do Engenho da Rainha', carnavalescos: ['Hércules de Lima'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1978, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Ney Roriz'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1979, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['Mário Barcellos'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['José Lima Galvão'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1981, schoolId: 'unidos_da_ponte', schoolName: 'Unidos da Ponte', carnavalescos: ['Mário Barcellos'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1982, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Carnavalesco não registrado nos arquivos históricos (*).' },
  { year: 1983, schoolId: 'engenho_da_rainha', schoolName: 'Acadêmicos do Engenho da Rainha', carnavalescos: ['Edson Silva Mendes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1984, schoolId: 'arranco', schoolName: 'Arranco', carnavalescos: ['Hector Higino'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada no 1º lugar.' },
  { year: 1984, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Arlindo Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada no 1º lugar.' },
  { year: 1985, schoolId: 'independentes_cordovil', schoolName: 'Independentes de Cordovil', carnavalescos: ['Paulo César Cardoso'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1986, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Viriato Ferreira', 'Maria Augusta', 'Paulino Espírito Santo'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1987, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1988, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Joãozinho de Deus'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1989, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', carnavalescos: ['Júlio Mattos'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1990, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Lilian Rabello'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1991, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1992, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Joãozinho de Deus'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1993, schoolId: 'villa_rica', schoolName: 'Unidos da Villa Rica', carnavalescos: ['Antônio Sérgio Carvalho'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1994, schoolId: 'dificil_e_o_nome', schoolName: 'Difícil é o Nome', carnavalescos: ['Paulo Menezes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1995, schoolId: 'academicos_do_dende', schoolName: 'Acadêmicos do Dendê', carnavalescos: ['Amarildo de Mello'], entryType: 'individual', leagueOrRound: 'LIESGA' },
  { year: 1996, schoolId: 'arranco', schoolName: 'Arranco', carnavalescos: ['Jorge Freitas'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1997, schoolId: 'lins_imperial', schoolName: 'Lins Imperial', carnavalescos: ['Eduardo Minucci'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1998, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 1999, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 2000, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Jaime Cezário'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2001, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Luciano Costa'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2002, schoolId: 'cubango', schoolName: 'Acadêmicos do Cubango', carnavalescos: ['Beto Reis'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2003, schoolId: 'lins_imperial', schoolName: 'Lins Imperial', carnavalescos: ['Jorge Caribé'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2004, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Flávio Policarpo'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2005, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', carnavalescos: ['Sílvio Cunha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2006, schoolId: 'imperio_da_tijuca', schoolName: 'Império da Tijuca', carnavalescos: ['Sandro Gomes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2007, schoolId: 'lins_imperial', schoolName: 'Lins Imperial', carnavalescos: ['Eduardo Gonçalves'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2008, schoolId: 'inocentes', schoolName: 'Inocentes de Belford Roxo', carnavalescos: ['Jorge Caribé'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2009, schoolId: 'cubango', schoolName: 'Acadêmicos do Cubango', carnavalescos: ['Sérgio Silva', 'Léo Morais'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada no 1º lugar.' },
  { year: 2009, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Edward Moraes', 'Guilherme Alexandre'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada no 1º lugar.' },
  { year: 2010, schoolId: 'alegria_da_zona_sul', schoolName: 'Alegria da Zona Sul', carnavalescos: ['Lane Santana'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2011, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Eduardo Gonçalves'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2012, schoolId: 'caprichosos_de_pilares', schoolName: 'Caprichosos de Pilares', carnavalescos: ['Amauri Santos'], entryType: 'individual', leagueOrRound: 'LESGA' },
  { year: 2013, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Marco Antônio Falleiros'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2014, schoolId: 'unidos_de_bangu', schoolName: 'Unidos de Bangu', carnavalescos: ['Ney Júnior'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2015, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Alex Oliveira', 'Christine Moutinho'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2016, schoolId: 'academicos_do_sossego', schoolName: 'Acadêmicos do Sossego', carnavalescos: ['Gabriel Haddad', 'Leonardo Bora'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2017, schoolId: 'unidos_de_bangu', schoolName: 'Unidos de Bangu', carnavalescos: ['Guilherme Diniz', 'Rodrigo Marques'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2018, schoolId: 'unidos_da_ponte', schoolName: 'Unidos da Ponte', carnavalescos: ['Lucas Milato'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2019, schoolId: 'vigario_geral', schoolName: 'Acadêmicos de Vigário Geral', carnavalescos: ['Alexandre Costa', 'Marcus Vinícius do Val', 'Lino Sales'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2020, schoolId: 'lins_imperial', schoolName: 'Lins Imperial', carnavalescos: ['Eduardo Minucci', 'Raí Menezes'], entryType: 'individual', leagueOrRound: 'Especial da Intendente (LIESB)' },
  { year: 2020, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Adenil Silva'], entryType: 'individual', leagueOrRound: 'LIVRES' },
  // 2021: Sem desfile oficial devido à pandemia de COVID-19
  { year: 2022, schoolId: 'uniao_de_jacarepagua', schoolName: 'União de Jacarepaguá', carnavalescos: ['Lucas Lopes'], entryType: 'individual', leagueOrRound: 'Série Prata (Superliga)' },
  { year: 2022, schoolId: 'engenho_da_rainha', schoolName: 'Acadêmicos do Engenho da Rainha', carnavalescos: ['Leo Jesus'], entryType: 'individual', leagueOrRound: 'LIVRES' },
  { year: 2023, schoolId: 'sereno_campo_grande', schoolName: 'Sereno de Campo Grande', carnavalescos: ['Thiago Avhis'], entryType: 'individual', leagueOrRound: 'Série Prata (Superliga)' },
  { year: 2023, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Jean Rodrigues'], entryType: 'individual', leagueOrRound: 'LIVRES' },
  { year: 2024, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Leandro Valente'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2025, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Carlos Eduardo'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2026, schoolId: 'santa_cruz', schoolName: 'Acadêmicos de Santa Cruz', carnavalescos: ['Lane Santana', 'Rodrigo Bonan', 'Márcio Pessoah', 'Maria Clara Vianna'], entryType: 'individual', leagueOrRound: 'Superliga' }
];

/**
 * Registro histórico oficial dos Carnavalescos Campeões da 4ª Divisão (Série Bronze) — 1979 a 2026.
 * Observações oficiais:
 * - 1980: Empate pelo título entre Mocidade Unida da Cidade de Deus (então Acadêmicos da Cidade de Deus) e Paraíso do Tuiuti.
 * - 1995 e 1998: Registrados como Comissão de Carnaval (entidade institucional).
 * - 2021: Não houve desfiles em função da pandemia de COVID-19.
 * - 2022: Desfile da Série Bronze (Superliga) e desfile paralelo do Grupo C (LIVRES).
 * - Registros marcados com "*" (1980 Cidade de Deus, 1981, 1987, 1989 e 1996) não possuem carnavalesco documentado.
 */
export const BRONZE_CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1979, schoolId: 'folioes_de_botafogo', schoolName: 'Foliões de Botafogo', carnavalescos: ['Jorge Fontoura'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'mocidade_cidade_de_deus', schoolName: 'Mocidade Unida da Cidade de Deus', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada (desfilou como Acadêmicos da Cidade de Deus); carnavalesco não documentado (*)' },
  { year: 1980, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Maria Augusta'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Campeã empatada em 1980' },
  { year: 1981, schoolId: 'unidos_de_nilopolis', schoolName: 'Unidos de Nilópolis', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Carnavalesco não documentado (*)' },
  { year: 1982, schoolId: 'vila_santa_tereza', schoolName: 'Unidos da Vila Santa Tereza', carnavalescos: ['Aírton Silva'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1983, schoolId: 'mocidade_cidade_de_deus', schoolName: 'Mocidade Unida da Cidade de Deus', carnavalescos: ['Antônio Carbonelli', 'Gibi', 'Agnaldo', 'Wanderley Caramba'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Desfilou sob o nome Mocidade Unida de Jacarepaguá / Cidade de Deus' },
  { year: 1984, schoolId: 'uniao_vaz_lobo', schoolName: 'União de Vaz Lobo', carnavalescos: ['Jorge Bithencourt'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1985, schoolId: 'tradicao', schoolName: 'Tradição', carnavalescos: ['Maria Augusta', 'Paulino Espírito Santo'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1986, schoolId: 'imperio_do_maranga', schoolName: 'Império do Marangá', carnavalescos: ['Armando Martins', 'Sérgio Kautzmann'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1987, schoolId: 'mocidade_cidade_de_deus', schoolName: 'Mocidade Unida da Cidade de Deus', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Carnavalesco não documentado (*)' },
  { year: 1988, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Ivan Carneiro', 'Haroldo Cohen'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1989, schoolId: 'uniao_de_rocha_miranda', schoolName: 'União de Rocha Miranda', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Carnavalesco não documentado (*)' },
  { year: 1990, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1991, schoolId: 'canarios_laranjeiras', schoolName: 'Canários das Laranjeiras', carnavalescos: ['Armando Martins'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1992, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Jorge Nova'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1993, schoolId: 'boi_da_ilha', schoolName: 'Boi da Ilha do Governador', carnavalescos: ['Amarildo de Mello'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1994, schoolId: 'academicos_do_dende', schoolName: 'Acadêmicos do Dendê', carnavalescos: ['Amarildo de Mello'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1995, schoolId: 'flor_da_mina', schoolName: 'Flor da Mina do Andaraí', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 1996, schoolId: 'boi_da_ilha', schoolName: 'Boi da Ilha do Governador', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Carnavalesco não documentado (*)' },
  { year: 1997, schoolId: 'tuiuti', schoolName: 'Paraíso do Tuiuti', carnavalescos: ['Sérgio Marimba'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1998, schoolId: 'inocentes', schoolName: 'Inocentes de Belford Roxo', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 1999, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Jaime Cezário'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2000, schoolId: 'unidos_da_vila_kennedy', schoolName: 'Unidos da Vila Kennedy', carnavalescos: ['Edson Siqueira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2001, schoolId: 'alegria_da_zona_sul', schoolName: 'Alegria da Zona Sul', carnavalescos: ['Oswaldo Luiz Corrêa de Araújo (Deco)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2002, schoolId: 'academicos_da_barra_da_tijuca', schoolName: 'Acadêmicos da Barra da Tijuca', carnavalescos: ['Paulo Roberto'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2003, schoolId: 'unidos_de_lucas', schoolName: 'Unidos de Lucas', carnavalescos: ['Jairo de Souza'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2004, schoolId: 'praca_da_bandeira', schoolName: 'Independente da Praça da Bandeira', carnavalescos: ['Soler Vianna'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2005, schoolId: 'curicica', schoolName: 'União do Parque Curicica', carnavalescos: ['Jorge Caribé'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2006, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['Edson Pereira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2007, schoolId: 'vicente_de_carvalho', schoolName: 'Mocidade de Vicente de Carvalho', carnavalescos: ['Antônio Carlos Cerezzo'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2008, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Eduardo Gonçalves', 'Carlos Feijó'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2009, schoolId: 'academicos_do_sossego', schoolName: 'Acadêmicos do Sossego', carnavalescos: ['Eduardo Pinho', 'Roberto Bezerra'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2010, schoolId: 'praca_da_bandeira', schoolName: 'Independente da Praça da Bandeira', carnavalescos: ['Robson Goulart'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Desfilou em 2010 como Independente de São João de Meriti' },
  { year: 2011, schoolId: 'vila_santa_tereza', schoolName: 'Unidos da Vila Santa Tereza', carnavalescos: ['Sandro Gomes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2012, schoolId: 'jacarezinho', schoolName: 'Unidos do Jacarezinho', carnavalescos: ['Eduardo Gonçalves'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2013, schoolId: 'cabucu', schoolName: 'Unidos do Cabuçu', carnavalescos: ['Laerte Gulini', 'Clebson Prates'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2014, schoolId: 'santa_marta', schoolName: 'Mocidade Unida do Santa Marta', carnavalescos: ['Gabriel Haddad', 'Leonardo Bora', 'Rafael Gonçalves', 'Vítor Saraiva'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2015, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Ivan Carneiro'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2016, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Jean Rodrigues'], entryType: 'individual', leagueOrRound: 'ACSN' },
  { year: 2017, schoolId: 'unidos_das_vargens', schoolName: 'Unidos das Vargens', carnavalescos: ['Lane Santana'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2018, schoolId: 'marica', schoolName: 'União de Maricá', carnavalescos: ['Renato Figueiredo'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2019, schoolId: 'imperio_da_uva', schoolName: 'Império da Uva', carnavalescos: ['Marco Antônio Falleiros'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2020, schoolId: 'caprichosos_de_pilares', schoolName: 'Caprichosos de Pilares', carnavalescos: ['Bruno de Oliveira'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2022, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Sandro Gomes', 'Alan Porfirio'], entryType: 'individual', leagueOrRound: 'Superliga (Série Bronze)' },
  { year: 2022, schoolId: 'boi_da_ilha', schoolName: 'Boi da Ilha do Governador', carnavalescos: ['Luiz Guilherme Alexandre'], entryType: 'individual', leagueOrRound: 'LIVRES (Grupo C)' },
  { year: 2023, schoolId: 'fla_manguaca', schoolName: 'Fla Manguaça', carnavalescos: ['Amarildo de Mello'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2024, schoolId: 'boi_da_ilha', schoolName: 'Boi da Ilha do Governador', carnavalescos: ['Cahê Rodrigues', 'Ramon Erbiste'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2025, schoolId: 'curicica', schoolName: 'União do Parque Curicica', carnavalescos: ['Plínio Santos'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2026, schoolId: 'sereno_campo_grande', schoolName: 'Sereno de Campo Grande', carnavalescos: ['André Morim', 'Gael Cardoso'], entryType: 'individual', leagueOrRound: 'Superliga' }
];

/**
 * Base oficial completa de carnavalescos campeões da 5ª divisão (Grupo de Avaliação • 1989–2026).
 */
export const AVALIACAO_CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1989, schoolId: 'rocinha', schoolName: 'Acadêmicos da Rocinha', carnavalescos: ['Joãosinho Trinta'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1990, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Jorge Nova'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1991, schoolId: 'villa_rica', schoolName: 'Unidos da Villa Rica', carnavalescos: ['Antônio Sérgio'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1992, schoolId: 'vigario_geral', schoolName: 'Acadêmicos de Vigário Geral', carnavalescos: ['Cid Franco'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1993, schoolId: 'flor_da_mina', schoolName: 'Flor da Mina do Andaraí', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas' },
  { year: 1993, schoolId: 'santa_marta', schoolName: 'Mocidade Unida do Santa Marta', carnavalescos: ['Carlinhos de Andrade'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas' },
  { year: 1994, schoolId: 'alegria_da_zona_sul', schoolName: 'Alegria da Zona Sul', carnavalescos: ['Oswaldo Luiz (Deco)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1995, schoolId: 'uniao_vaz_lobo', schoolName: 'União de Vaz Lobo', carnavalescos: ['Ananguê'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1996, schoolId: 'unidos_do_campinho', schoolName: 'Unidos do Campinho', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 1997, schoolId: 'academicos_do_sossego', schoolName: 'Acadêmicos do Sossego', carnavalescos: ['Mauro Quintaes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1998, schoolId: 'uniao_de_jacarepagua', schoolName: 'União de Jacarepaguá', carnavalescos: ['Jorge Mendes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1999, schoolId: 'renascer_jacarepagua', schoolName: 'Renascer de Jacarepaguá', carnavalescos: ['Sandro Gomes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2000, schoolId: 'alegria_da_zona_sul', schoolName: 'Alegria da Zona Sul', carnavalescos: ['Oswaldo Luiz (Deco)', 'Carlos André'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2001, schoolId: 'academicos_da_barra_da_tijuca', schoolName: 'Acadêmicos da Barra da Tijuca', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 2002, schoolId: 'vicente_de_carvalho', schoolName: 'Mocidade de Vicente de Carvalho', carnavalescos: ['Altamiro Duarte Moreira (Bia)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2003, schoolId: 'praca_da_bandeira', schoolName: 'Independente da Praça da Bandeira', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 2004, schoolId: 'flor_da_mina', schoolName: 'Flor da Mina do Andaraí', carnavalescos: ["Clóvis Costha Sant'ana"], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2005, schoolId: 'unidos_padre_miguel', schoolName: 'Unidos de Padre Miguel', carnavalescos: ['André Cezari'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2006, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Jorge Caribé'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2007, schoolId: 'amarelinho', schoolName: 'Corações Unidos do Amarelinho', carnavalescos: ['Nelson Costa'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2008, schoolId: 'academicos_do_sossego', schoolName: 'Acadêmicos do Sossego', carnavalescos: ['Almir Jhúnior', 'Cahê Rodrigues'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2009, schoolId: 'engenho_da_rainha', schoolName: 'Acadêmicos do Engenho da Rainha', carnavalescos: ['Waldo Rocha'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2010, schoolId: 'em_cima_da_hora', schoolName: 'Em Cima da Hora', carnavalescos: ['Sandro Gomes'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2011, schoolId: 'imperio_da_praca_seca', schoolName: 'Império da Praça Seca', carnavalescos: ['Marco Antônio', 'Raphael Heide'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2012, schoolId: 'unidos_de_lucas', schoolName: 'Unidos de Lucas', carnavalescos: ['Leandro de Paula (Lelê)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2013, schoolId: 'santa_marta', schoolName: 'Mocidade Unida do Santa Marta', carnavalescos: ['Eduardo Gonçalves', 'Rafael Gonçalves', 'Vítor Saraiva', 'Gabriel Haddad', 'Leonardo Bora'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2014, schoolId: 'unidos_das_vargens', schoolName: 'Unidos das Vargens', carnavalescos: ['Thiago Avhis'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2015, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', carnavalescos: ['Jean Rodrigues'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2016, schoolId: 'flor_da_mina', schoolName: 'Flor da Mina do Andaraí', carnavalescos: ["Clóvis Costha Sant'ana"], entryType: 'individual', leagueOrRound: 'ACSN' },
  { year: 2017, schoolId: 'imperio_da_uva', schoolName: 'Império da Uva', carnavalescos: ['Miro Freitas'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2018, schoolId: 'villa_rica', schoolName: 'Unidos da Villa Rica', carnavalescos: ['Juniel Dias'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2019, schoolId: 'uniao_de_jacarepagua', schoolName: 'União de Jacarepaguá', carnavalescos: ['Jorge Caribé', 'Elvis Luiz'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2020, schoolId: 'arrastao_cascadura', schoolName: 'Arrastão de Cascadura', carnavalescos: ['Sandro Gomes'], entryType: 'individual', leagueOrRound: 'ACAS' },
  { year: 2022, schoolId: 'fla_manguaca', schoolName: 'Fla Manguaça', carnavalescos: ['Amarildo de Mello'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2023, schoolId: 'alegria_do_vilar', schoolName: 'Alegria do Vilar', carnavalescos: ['Júnior Reis'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2024, schoolId: 'unidos_da_vila_kennedy', schoolName: 'Unidos da Vila Kennedy', carnavalescos: ['Lucas Lopes'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2025, schoolId: 'rosa_de_ouro', schoolName: 'Rosa de Ouro', carnavalescos: ['Cátia Calixto', 'Deo Carlos'], entryType: 'individual', leagueOrRound: 'Superliga' },
  { year: 2026, schoolId: 'casa_de_malandro', schoolName: 'Casa de Malandro', carnavalescos: ['Marcus Ferreira'], entryType: 'individual', leagueOrRound: 'Superliga' }
];

/**
 * Catálogo histórico integral de carnavalescos campeões da 6ª divisão do Rio de Janeiro (Grupo E / Série E • 1996–2019).
 * Inclui anos com duas campeãs (1997 e 2002), Comissão de Carnaval (2002 e 2003), registro sem autoria documentada (1997 Cachambi *)
 * e respeita o hiato sem desfiles em 2013–2014 bem como a extinção a partir de 2020.
 */
export const GRUPO_E_CARNAVALESCOS_CAMPEOES_HISTORICO: ChampionCarnavalescoRecord[] = [
  { year: 1996, schoolId: 'alegria_da_zona_sul', schoolName: 'Alegria da Zona Sul', carnavalescos: ['Oswaldo Luiz Corrêa de Araújo (Deco)'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1997, schoolId: 'academicos_do_cachambi', schoolName: 'Acadêmicos do Cachambi', carnavalescos: [], entryType: 'unknown', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas • Carnavalesco sem registro' },
  { year: 1997, schoolId: 'mocidade_de_inhauma', schoolName: 'Mocidade Independente de Inhaúma', carnavalescos: ['Oswaldo Nascimento'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas' },
  { year: 1998, schoolId: 'boemios_de_inhauma', schoolName: 'Boêmios de Inhaúma', carnavalescos: ['Márcio Marins'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1999, schoolId: 'curicica', schoolName: 'União do Parque Curicica', carnavalescos: ['José Marcos Bonsucesso'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2000, schoolId: 'academicos_da_barra_da_tijuca', schoolName: 'Acadêmicos da Barra da Tijuca', carnavalescos: ['Marcos Roza', 'Ronaldo Souza'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2001, schoolId: 'academicos_do_dende', schoolName: 'Acadêmicos do Dendê', carnavalescos: ['Antônio Carlos da Costa'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2002, schoolId: 'praca_da_bandeira', schoolName: 'Independente da Praça da Bandeira', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas' },
  { year: 2002, schoolId: 'sereno_campo_grande', schoolName: 'Sereno de Campo Grande', carnavalescos: ['Gil Pinto'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Ano com duas campeãs oficiais declaradas' },
  { year: 2003, schoolId: 'flor_da_mina', schoolName: 'Flor da Mina do Andaraí', carnavalescos: ['Comissão de Carnaval'], entryType: 'institutional', leagueOrRound: 'AESCRJ' },
  { year: 2004, schoolId: 'mocidade_cidade_de_deus', schoolName: 'Mocidade Unida da Cidade de Deus', carnavalescos: ['Luiz Cavalcante', 'Marinaldo Bezerra'], entryType: 'individual', leagueOrRound: 'AESCRJ', notes: 'Desfilou sob a denominação histórica Mocidade Unida de Jacarepaguá' },
  { year: 2005, schoolId: 'unidos_do_uraiti', schoolName: 'Unidos do Uraiti', carnavalescos: ['Walmir Oliveira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2006, schoolId: 'rosa_de_ouro', schoolName: 'Rosa de Ouro', carnavalescos: ['Humberto Abrantes', 'Osmar Costa', 'Gilberto Barros'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2007, schoolId: 'mocidade_de_inhauma', schoolName: 'Mocidade Independente de Inhaúma', carnavalescos: ['Edson Siqueira'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2008, schoolId: 'imperial_de_nova_iguacu', schoolName: 'Imperial de Nova Iguaçu', carnavalescos: ['Juninho'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2009, schoolId: 'favo_de_acari', schoolName: 'Favo de Acari', carnavalescos: ['Nelson Costa'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2010, schoolId: 'leao_de_nova_iguacu', schoolName: 'Leão de Nova Iguaçu', carnavalescos: ['Léo Mídia'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2011, schoolId: 'unidos_de_lucas', schoolName: 'Unidos de Lucas', carnavalescos: ['Leandro Mourão'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2012, schoolId: 'siri_de_ramos', schoolName: 'Boca de Siri (Siri de Ramos)', carnavalescos: ['Valério Guidinelle'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 2015, schoolId: 'imperio_da_uva', schoolName: 'Império da Uva', carnavalescos: ['Sílvio César'], entryType: 'individual', leagueOrRound: 'LIERJ' },
  { year: 2016, schoolId: 'nacao_insulana', schoolName: 'Nação Insulana', carnavalescos: ['Manoel Júnior'], entryType: 'individual', leagueOrRound: 'ACSN' },
  { year: 2017, schoolId: 'imperio_ricardense', schoolName: 'Império Ricardense', carnavalescos: ['Arilton Smith', 'Fabio Giampietro'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2018, schoolId: 'independentes_olaria', schoolName: 'Independentes de Olaria', carnavalescos: ['Guilherme Diniz', 'Rodrigo Marques', 'Vinícius do Nascimento'], entryType: 'individual', leagueOrRound: 'LIESB' },
  { year: 2019, schoolId: 'academicos_da_diversidade', schoolName: 'Acadêmicos da Diversidade', carnavalescos: ['André Araújo', 'Ismael Costa Silva'], entryType: 'individual', leagueOrRound: 'ACAS' }
];

const CARNAVALESCO_ALIASES: Record<string, string> = {
  'tarcisio zanon': 'Tarcísio Zanon',
  'nelson de andrade': 'Nelson de Andrade',
  'joao vitor de araujo': 'João Vitor Araújo',
  'joao vitor araujo': 'João Vitor Araújo',
  'depertamento de carnaval': 'Departamento de Carnaval',
  'irmaos garido': 'Irmãos Garido',
  'mário borriello': 'Mário Borriello',
  'mario borriello': 'Mário Borriello',
  'mario monteiro': 'Mário Monteiro',
  'julio mattos': 'Júlio Mattos',
  'antonio caetano': 'Antônio Caetano',
  'sebastiao molequinho': 'Sebastião Molequinho',
  'eulalia do nascimento': 'Eulália do Nascimento',
  'joao moleque': 'João Moleque',
  'euzebio': 'Euzébio',
  'clovis bornay': 'Clóvis Bornay',
  'joaosinho trinta': 'Joãosinho Trinta',
  'licia lacerda': 'Lícia Lacerda',
  'paulo cesar cardoso': 'Paulo César Cardoso',
  'paulo fuhro': 'Paulo Führo',
  'anderson muller': 'Anderson Müller',
  'fran sergio': 'Fran Sérgio',
  'andre cezari': 'André Cezari',
  'claudio russo': 'Cláudio Russo',
  'leo midia': 'Léo Mídia',
  'laila': 'Laíla',
  'rosa magalhaes': 'Rosa Magalhães',
  'silvio cunha': 'Sílvio Cunha',
  'sylvio cunha': 'Sílvio Cunha',
  'joao quadrado': 'João Quadrado',
  'mario pereira': 'Mário Pereira',
  'abilio correia de souza': 'Abílio Correia de Souza',
  'ivo rocha gomes': 'Ivo da Rocha Gomes',
  'ivo da rocha gomes': 'Ivo da Rocha Gomes',
  'jose coelho': 'José Coelho',
  'chicao': 'Chicão',
  'sebastiao souza de oliveira': 'Sebastião Souza de Oliveira',
  'walter belisario': 'Walter Belisário',
  'mario barcellos': 'Mário Barcellos',
  'mario barcelos': 'Mário Barcellos',
  'luis fernandes': 'Luiz Fernandes',
  'luiz fernandes': 'Luiz Fernandes',
  'jose felix': 'José Félix',
  'celia de oliveira': 'Célia de Oliveira',
  'paulo luis': 'Paulo Luís',
  'cesar azevedo': 'César Azevedo',
  'sonia regina': 'Sônia Regina',
  'antonio sergio': 'Antônio Sérgio Carvalho',
  'antonio sergio carvalho': 'Antônio Sérgio Carvalho',
  'maria jose (zeze)': 'Maria José (Zezé)',
  'orlando junior': 'Orlando Júnior',
  'joao luis de moura': 'João Luís de Moura',
  'cahe rodrigues': 'Cahê Rodrigues',
  'fabio santos': 'Fábio Santos',
  'marcia lage': 'Márcia Lage',
  'wagner goncalves': 'Wagner Gonçalves',
  'junior pernambucano': 'Júnior Pernambucano',
  'amaury jorio': 'Amaury Jório',
  'ney gaspar goncalves': 'Ney Gaspar Gonçalves',
  'wilson paixao': 'Wilson Paixão',
  'hercules de lima': 'Hércules de Lima',
  'jose lima galvao': 'José Lima Galvão',
  'joaozinho de deus': 'Joãozinho de Deus',
  'jaime cezario': 'Jaime Cezário',
  'jorge caribe': 'Jorge Caribé',
  'flavio policarpo': 'Flávio Policarpo',
  'eduardo goncalves': 'Eduardo Gonçalves',
  'sergio silva': 'Sérgio Silva',
  'leo morais': 'Léo Morais',
  'marco antonio falleiros': 'Marco Antônio Falleiros',
  'ney junior': 'Ney Júnior',
  'marcus vinicius do val': 'Marcus Vinícius do Val',
  'rai menezes': 'Raí Menezes',
  'marcio pessoah': 'Márcio Pessoah',
  'airton silva': 'Aírton Silva',
  'antonio carbonelli': 'Antônio Carbonelli',
  'sergio kautzmann': 'Sérgio Kautzmann',
  'sergio marimba': 'Sérgio Marimba',
  'oswaldo luiz correa de araujo (deco)': 'Oswaldo Luiz Corrêa de Araújo (Deco)',
  'oswaldo luis correa de araujo (deco)': 'Oswaldo Luiz Corrêa de Araújo (Deco)',
  'oswaldo luiz (deco)': 'Oswaldo Luiz Corrêa de Araújo (Deco)',
  'anangue': 'Ananguê',
  'carlos andre': 'Carlos André',
  "clovis costha sant'ana": "Clóvis Costha Sant'ana",
  'almir jhunior': 'Almir Jhúnior',
  'marco antonio': 'Marco Antônio',
  'leandro de paula (lele)': 'Leandro de Paula (Lelê)',
  'junior reis': 'Júnior Reis',
  'catia calixto': 'Cátia Calixto',
  'antonio carlos cerezzo': 'Antônio Carlos Cerezzo',
  'carlos feijo': 'Carlos Feijó',
  'rafael goncalves': 'Rafael Gonçalves',
  'vitor saraiva': 'Vítor Saraiva',
  'alan porfirio': 'Alan Porfirio',
  'plinio santos': 'Plínio Santos',
  'andre morim': 'André Morim',
  'marcio marins': 'Márcio Marins',
  'jose marcos bonsucesso': 'José Marcos Bonsucesso',
  'antonio carlos da costa': 'Antônio Carlos da Costa',
  'valerio guidinelle': 'Valério Guidinelle',
  'silvio cesar': 'Sílvio César',
  'manoel junior': 'Manoel Júnior',
  'vinicius do nascimento': 'Vinícius do Nascimento',
  'andre araujo': 'André Araújo',
  'comissao de carnaval': 'Comissão de Carnaval',
  'direcao de carnaval': 'Direção de Carnaval',
  'funcionarios da casa da moeda': 'Funcionários da Casa da Moeda',
  'liga da defesa nacional': 'Liga da Defesa Nacional'
};

function stripDiacritics(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function canonicalizeCarnavalescoName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const key = stripDiacritics(cleaned);
  return CARNAVALESCO_ALIASES[key] || cleaned;
}

/**
 * Extrai nomes individuais de um StaffMember (inclusive duplas separadas por "e", "&" ou vírgula).
 */
export function extractCarnavalescoNamesFromStaff(staffMember?: StaffMember | null): string[] {
  if (!staffMember?.name) return [];
  const raw = staffMember.name.trim();
  if (!raw || raw.toLowerCase() === 'comissão de carnaval') return [];

  const parts = raw
    .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
    .map((p) => canonicalizeCarnavalescoName(p))
    .filter(Boolean);

  if (staffMember.isDupla && staffMember.partnerName) {
    const partnerParts = staffMember.partnerName
      .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
      .map((p) => canonicalizeCarnavalescoName(p))
      .filter(Boolean);
    partnerParts.forEach((p) => {
      if (!parts.includes(p)) parts.push(p);
    });
  }

  return Array.from(new Set(parts));
}

export interface YearChampionCarnavalescoInfo {
  year: number;
  schoolId: string;
  schoolName: string;
  carnavalescos: string[];
  displayLabel: string;
  entryType: CarnavalescoEntryType;
  divisionTier?: 'especial' | 'ouro' | 'prata' | 'bronze' | 'avaliacao' | 'grupo_e';
  leagueOrRound?: string;
  notes?: string;
  isInGame?: boolean;
}

/**
 * Retorna os carnavalescos campeões da 1ª divisão para um ano específico (histórico 1932–2026 + anos simulados >= 2027).
 */
export function getChampionCarnavalescosByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionCarnavalescoInfo[] {
  const histRecords = CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      carnavalescos: r.carnavalescos,
      displayLabel:
        r.entryType === 'unknown'
          ? 'Não registrado'
          : r.carnavalescos.join(', '),
      entryType: r.entryType,
      divisionTier: 'especial',
      leagueOrRound: r.leagueOrRound,
      notes: r.notes,
      isInGame: false
    }));
  }

  const simRecord = inGameHistory.find((h) => h.year === year);
  if (!simRecord || !simRecord.especialStandings || simRecord.especialStandings.length === 0) {
    return [];
  }

  const champStandings = simRecord.especialStandings.filter((s) => s.rank === 1);
  if (champStandings.length === 0) return [];

  return champStandings.map((st) => {
    let names: string[] = [];
    if (simRecord.especialChampionCarnavalescoNames && simRecord.especialChampionCarnavalescoNames.length > 0) {
      names = simRecord.especialChampionCarnavalescoNames.map(canonicalizeCarnavalescoName).filter(Boolean);
    } else if (simRecord.especialChampionCarnavalesco) {
      names = simRecord.especialChampionCarnavalesco
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeCarnavalescoName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.carnavalesco) {
        names = extractCarnavalescoNamesFromStaff(matchedSchool.staff.carnavalesco);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      carnavalescos: names,
      displayLabel: names.length > 0 ? names.join(', ') : 'Carnavalesco não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      divisionTier: 'especial',
      leagueOrRound: 'LIESA',
      isInGame: true
    };
  });
}

/**
 * Retorna os carnavalescos campeões da 2ª divisão (Série Ouro) para um ano específico (1952–2026 + anos simulados >= 2027).
 */
export function getOuroChampionCarnavalescosByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionCarnavalescoInfo[] {
  const histRecords = OURO_CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      carnavalescos: r.carnavalescos,
      displayLabel:
        r.entryType === 'unknown'
          ? 'Não registrado'
          : r.carnavalescos.join(', '),
      entryType: r.entryType,
      divisionTier: 'ouro',
      leagueOrRound: r.leagueOrRound,
      notes: r.notes,
      isInGame: false
    }));
  }

  const simRecord = inGameHistory.find((h) => h.year === year);
  if (!simRecord || !simRecord.ouroStandings || simRecord.ouroStandings.length === 0) {
    return [];
  }

  const champStandings = simRecord.ouroStandings.filter((s) => s.rank === 1);
  if (champStandings.length === 0) return [];

  return champStandings.map((st) => {
    let names: string[] = [];
    if (simRecord.ouroChampionCarnavalescoNames && simRecord.ouroChampionCarnavalescoNames.length > 0) {
      names = simRecord.ouroChampionCarnavalescoNames.map(canonicalizeCarnavalescoName).filter(Boolean);
    } else if (simRecord.ouroChampionCarnavalesco) {
      names = simRecord.ouroChampionCarnavalesco
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeCarnavalescoName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.carnavalesco) {
        names = extractCarnavalescoNamesFromStaff(matchedSchool.staff.carnavalesco);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      carnavalescos: names,
      displayLabel: names.length > 0 ? names.join(', ') : 'Carnavalesco não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      divisionTier: 'ouro',
      leagueOrRound: 'LIGA RJ',
      isInGame: true
    };
  });
}

/**
 * Retorna os carnavalescos campeões da 3ª divisão (Série Prata) para um ano específico (1960–2026 + anos simulados >= 2027).
 */
export function getPrataChampionCarnavalescosByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionCarnavalescoInfo[] {
  const histRecords = PRATA_CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      carnavalescos: r.carnavalescos,
      displayLabel:
        r.entryType === 'unknown'
          ? 'Não registrado'
          : r.carnavalescos.join(', '),
      entryType: r.entryType,
      divisionTier: 'prata',
      leagueOrRound: r.leagueOrRound,
      notes: r.notes,
      isInGame: false
    }));
  }

  const simRecord = inGameHistory.find((h) => h.year === year);
  if (!simRecord || !simRecord.prataStandings || simRecord.prataStandings.length === 0) {
    return [];
  }

  const champStandings = simRecord.prataStandings.filter((s) => s.rank === 1);
  if (champStandings.length === 0) return [];

  return champStandings.map((st) => {
    let names: string[] = [];
    if (simRecord.prataChampionCarnavalescoNames && simRecord.prataChampionCarnavalescoNames.length > 0) {
      names = simRecord.prataChampionCarnavalescoNames.map(canonicalizeCarnavalescoName).filter(Boolean);
    } else if (simRecord.prataChampionCarnavalesco) {
      names = simRecord.prataChampionCarnavalesco
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeCarnavalescoName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.carnavalesco) {
        names = extractCarnavalescoNamesFromStaff(matchedSchool.staff.carnavalesco);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      carnavalescos: names,
      displayLabel: names.length > 0 ? names.join(', ') : 'Carnavalesco não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      divisionTier: 'prata',
      leagueOrRound: 'Superliga',
      isInGame: true
    };
  });
}

/**
 * Retorna os carnavalescos campeões da 4ª divisão (Série Bronze) para um ano específico (1979–2026 + anos simulados >= 2027).
 */
export function getBronzeChampionCarnavalescosByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionCarnavalescoInfo[] {
  const histRecords = BRONZE_CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      carnavalescos: r.carnavalescos,
      displayLabel:
        r.entryType === 'unknown'
          ? 'Não registrado'
          : r.carnavalescos.join(', '),
      entryType: r.entryType,
      divisionTier: 'bronze',
      leagueOrRound: r.leagueOrRound,
      notes: r.notes,
      isInGame: false
    }));
  }

  const simRecord = inGameHistory.find((h) => h.year === year);
  if (!simRecord || !simRecord.bronzeStandings || simRecord.bronzeStandings.length === 0) {
    return [];
  }

  const champStandings = simRecord.bronzeStandings.filter((s) => s.rank === 1);
  if (champStandings.length === 0) return [];

  return champStandings.map((st) => {
    let names: string[] = [];
    if (simRecord.bronzeChampionCarnavalescoNames && simRecord.bronzeChampionCarnavalescoNames.length > 0) {
      names = simRecord.bronzeChampionCarnavalescoNames.map(canonicalizeCarnavalescoName).filter(Boolean);
    } else if (simRecord.bronzeChampionCarnavalesco) {
      names = simRecord.bronzeChampionCarnavalesco
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeCarnavalescoName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.carnavalesco) {
        names = extractCarnavalescoNamesFromStaff(matchedSchool.staff.carnavalesco);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      carnavalescos: names,
      displayLabel: names.length > 0 ? names.join(', ') : 'Carnavalesco não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      divisionTier: 'bronze',
      leagueOrRound: 'Superliga',
      isInGame: true
    };
  });
}

/**
 * Retorna os carnavalescos campeões da 5ª divisão (Grupo de Avaliação) para um ano específico (1989–2026 + anos simulados >= 2027).
 */
export function getAvaliacaoChampionCarnavalescosByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionCarnavalescoInfo[] {
  const histRecords = AVALIACAO_CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      carnavalescos: r.carnavalescos,
      displayLabel:
        r.entryType === 'unknown'
          ? 'Não registrado'
          : r.carnavalescos.join(', '),
      entryType: r.entryType,
      divisionTier: 'avaliacao',
      leagueOrRound: r.leagueOrRound,
      notes: r.notes,
      isInGame: false
    }));
  }

  const simRecord = inGameHistory.find((h) => h.year === year);
  if (!simRecord || !simRecord.avaliacaoStandings || simRecord.avaliacaoStandings.length === 0) {
    return [];
  }

  const champStandings = simRecord.avaliacaoStandings.filter((s) => s.rank === 1);
  if (champStandings.length === 0) return [];

  return champStandings.map((st) => {
    let names: string[] = [];
    if (simRecord.avaliacaoChampionCarnavalescoNames && simRecord.avaliacaoChampionCarnavalescoNames.length > 0) {
      names = simRecord.avaliacaoChampionCarnavalescoNames.map(canonicalizeCarnavalescoName).filter(Boolean);
    } else if (simRecord.avaliacaoChampionCarnavalesco) {
      names = simRecord.avaliacaoChampionCarnavalesco
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeCarnavalescoName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.carnavalesco) {
        names = extractCarnavalescoNamesFromStaff(matchedSchool.staff.carnavalesco);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      carnavalescos: names,
      displayLabel: names.length > 0 ? names.join(', ') : 'Carnavalesco não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      divisionTier: 'avaliacao',
      leagueOrRound: 'Superliga',
      isInGame: true
    };
  });
}

/**
 * Retorna os carnavalescos campeões da 6ª divisão (Grupo E / Série E • 1996–2019, divisão inativa desde 2020).
 */
export function getGrupoEChampionCarnavalescosByYear(
  year: number
): YearChampionCarnavalescoInfo[] {
  const histRecords = GRUPO_E_CARNAVALESCOS_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length === 0) return [];
  return histRecords.map((r) => ({
    year: r.year,
    schoolId: r.schoolId,
    schoolName: r.schoolName,
    carnavalescos: r.carnavalescos,
    displayLabel:
      r.entryType === 'unknown'
        ? 'Não registrado'
        : r.carnavalescos.join(', '),
    entryType: r.entryType,
    divisionTier: 'grupo_e',
    leagueOrRound: r.leagueOrRound,
    notes: r.notes,
    isInGame: false
  }));
}

export type CarnavalescosRankingScope = 'especial' | 'ouro' | 'prata' | 'bronze' | 'avaliacao' | 'grupo_e' | 'all';

export interface CarnavalescoTitleDetail {
  year: number;
  schoolId: string;
  schoolName: string;
  schoolColors?: { primary: string; secondary: string };
  enredo?: string;
  coCreators: string[];
  isSolo: boolean;
  divisionTier: 'especial' | 'ouro' | 'prata' | 'bronze' | 'avaliacao' | 'grupo_e';
  divisionName: string;
  organizer: string;
  leagueOrRound?: string;
  isInGame: boolean;
  note?: string;
}

export interface CarnavalescoRankingEntry {
  position: number;
  name: string;
  canonicalKey: string;
  entryType: 'individual' | 'institutional';
  totalTitles: number;
  soloTitles: number;
  sharedTitles: number;
  firstYear: number;
  lastYear: number;
  schools: { schoolId: string; schoolName: string; count: number; colors?: { primary: string; secondary: string } }[];
  titles: CarnavalescoTitleDetail[];
}

export interface CarnavalescosRankingSummary {
  entries: CarnavalescoRankingEntry[];
  totalCatalogedEditions: number;
  totalChampionRecords: number;
  unregisteredRecordsCount: number;
  leader: CarnavalescoRankingEntry | null;
}

/**
 * Resolve o enredo de uma escola em um determinado ano usando YearHistory, standings da Série Ouro ou school.enredoHistory.
 */
function resolveHistoricalEnredoForSchool(
  year: number,
  schoolId: string,
  schoolName: string,
  schoolsMap: Map<string, School>,
  inGameHistory: YearHistory[],
  divisionTier: 'especial' | 'ouro' | 'prata' | 'bronze' | 'avaliacao' | 'grupo_e'
): string | undefined {
  const simYear = inGameHistory.find((h) => h.year === year);
  if (simYear?.schoolEnredos) {
    if (simYear.schoolEnredos[schoolId]) return simYear.schoolEnredos[schoolId];
    if (simYear.schoolEnredos[schoolName]) return simYear.schoolEnredos[schoolName];
  }
  if (divisionTier === 'ouro' && OFFICIAL_OURO_HISTORICAL_STANDINGS[year]) {
    const ouroRow = OFFICIAL_OURO_HISTORICAL_STANDINGS[year].find(
      (r) => r.schoolId === schoolId || r.schoolName.toLowerCase() === schoolName.toLowerCase()
    );
    if (ouroRow?.enredo) return ouroRow.enredo;
  }
  if (divisionTier === 'prata' && OFFICIAL_PRATA_HISTORICAL_STANDINGS[year]) {
    const prataRow = OFFICIAL_PRATA_HISTORICAL_STANDINGS[year].find(
      (r) => r.schoolId === schoolId || r.schoolName.toLowerCase() === schoolName.toLowerCase()
    );
    if (prataRow?.enredo) return prataRow.enredo;
  }
  if (divisionTier === 'bronze' && OFFICIAL_BRONZE_HISTORICAL_STANDINGS[year]) {
    const bronzeRow = OFFICIAL_BRONZE_HISTORICAL_STANDINGS[year].find(
      (r) => r.schoolId === schoolId || r.schoolName.toLowerCase() === schoolName.toLowerCase()
    );
    if (bronzeRow?.enredo) return bronzeRow.enredo;
  }
  if (divisionTier === 'avaliacao' && OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS[year]) {
    const avalRow = OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS[year].find(
      (r) => r.schoolId === schoolId || r.schoolName.toLowerCase() === schoolName.toLowerCase()
    );
    if (avalRow?.enredo) return avalRow.enredo;
  }
  if (divisionTier === 'grupo_e' && OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS[year]) {
    const grupoERow = OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS[year].find(
      (r) => r.schoolId === schoolId || r.schoolName.toLowerCase() === schoolName.toLowerCase()
    );
    if (grupoERow?.enredo) return grupoERow.enredo;
  }
  const school = schoolsMap.get(schoolId) || Array.from(schoolsMap.values()).find(
    (s) => cleanSchoolName(s).toLowerCase() === schoolName.toLowerCase()
  );
  if (school?.enredoHistory) {
    const hit = school.enredoHistory.find((e) => e.year === year);
    if (hit?.enredo) return hit.enredo;
  }
  return undefined;
}

/**
 * Calcula o Ranking Geral de Carnavalescos Campeões do Rio de Janeiro (1ª Divisão, Série Ouro ou Unificado).
 * Soma os registros históricos oficiais (até 2026) com todas as edições concluídas in-game (>= 2027).
 */
export function computeCarnavalescosRanking(
  schools: School[] = [],
  inGameHistory: YearHistory[] = [],
  scope: CarnavalescosRankingScope = 'especial'
): CarnavalescosRankingSummary {
  const schoolsMap = new Map<string, School>();
  schools.forEach((s) => schoolsMap.set(s.id, s));

  const allChampionRecords: YearChampionCarnavalescoInfo[] = [];

  if (scope === 'especial' || scope === 'all') {
    CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'especial',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });

    const simulatedEspecialYearsAdded = new Set<number>();
    inGameHistory.forEach((h) => {
      if (!h.year || h.year <= 2026 || simulatedEspecialYearsAdded.has(h.year)) return;
      const simEntries = getChampionCarnavalescosByYear(h.year, inGameHistory, schools);
      if (simEntries.length > 0) {
        simulatedEspecialYearsAdded.add(h.year);
        allChampionRecords.push(...simEntries);
      }
    });
  }

  if (scope === 'ouro' || scope === 'all') {
    OURO_CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'ouro',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });

    const simulatedOuroYearsAdded = new Set<number>();
    inGameHistory.forEach((h) => {
      if (!h.year || h.year <= 2026 || simulatedOuroYearsAdded.has(h.year)) return;
      const simEntries = getOuroChampionCarnavalescosByYear(h.year, inGameHistory, schools);
      if (simEntries.length > 0) {
        simulatedOuroYearsAdded.add(h.year);
        allChampionRecords.push(...simEntries);
      }
    });
  }

  if (scope === 'prata' || scope === 'all') {
    PRATA_CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'prata',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });

    const simulatedPrataYearsAdded = new Set<number>();
    inGameHistory.forEach((h) => {
      if (!h.year || h.year <= 2026 || simulatedPrataYearsAdded.has(h.year)) return;
      const simEntries = getPrataChampionCarnavalescosByYear(h.year, inGameHistory, schools);
      if (simEntries.length > 0) {
        simulatedPrataYearsAdded.add(h.year);
        allChampionRecords.push(...simEntries);
      }
    });
  }

  if (scope === 'bronze' || scope === 'all') {
    BRONZE_CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'bronze',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });

    const simulatedBronzeYearsAdded = new Set<number>();
    inGameHistory.forEach((h) => {
      if (!h.year || h.year <= 2026 || simulatedBronzeYearsAdded.has(h.year)) return;
      const simEntries = getBronzeChampionCarnavalescosByYear(h.year, inGameHistory, schools);
      if (simEntries.length > 0) {
        simulatedBronzeYearsAdded.add(h.year);
        allChampionRecords.push(...simEntries);
      }
    });
  }

  if (scope === 'avaliacao' || scope === 'all') {
    AVALIACAO_CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'avaliacao',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });

    const simulatedAvaliacaoYearsAdded = new Set<number>();
    inGameHistory.forEach((h) => {
      if (!h.year || h.year <= 2026 || simulatedAvaliacaoYearsAdded.has(h.year)) return;
      const simEntries = getAvaliacaoChampionCarnavalescosByYear(h.year, inGameHistory, schools);
      if (simEntries.length > 0) {
        simulatedAvaliacaoYearsAdded.add(h.year);
        allChampionRecords.push(...simEntries);
      }
    });
  }

  if (scope === 'grupo_e' || scope === 'all') {
    GRUPO_E_CARNAVALESCOS_CAMPEOES_HISTORICO.forEach((r) => {
      allChampionRecords.push({
        year: r.year,
        schoolId: r.schoolId,
        schoolName: r.schoolName,
        carnavalescos: r.carnavalescos.map(canonicalizeCarnavalescoName),
        displayLabel: r.carnavalescos.join(', '),
        entryType: r.entryType,
        divisionTier: 'grupo_e',
        leagueOrRound: r.leagueOrRound,
        notes: r.notes,
        isInGame: false
      });
    });
  }

  const aggregator = new Map<
    string,
    {
      name: string;
      canonicalKey: string;
      entryType: 'individual' | 'institutional';
      titles: CarnavalescoTitleDetail[];
      seenEditionKeys: Set<string>;
    }
  >();

  let unregisteredRecordsCount = 0;
  const catalogedYearsSet = new Set<string>();

  allChampionRecords.forEach((rec) => {
    const tier: 'especial' | 'ouro' | 'prata' | 'bronze' | 'avaliacao' | 'grupo_e' =
      rec.divisionTier === 'grupo_e'
        ? 'grupo_e'
        : rec.divisionTier === 'avaliacao'
        ? 'avaliacao'
        : rec.divisionTier === 'bronze'
        ? 'bronze'
        : rec.divisionTier === 'prata'
        ? 'prata'
        : rec.divisionTier === 'ouro'
        ? 'ouro'
        : 'especial';
    catalogedYearsSet.add(`${tier}::${rec.year}`);
    if (rec.entryType === 'unknown' || rec.carnavalescos.length === 0) {
      unregisteredRecordsCount += 1;
      return;
    }

    const divMeta =
      tier === 'grupo_e'
        ? getGrupoEDivisionMetadata(rec.year)
        : tier === 'avaliacao'
        ? getAvaliacaoDivisionMetadata(rec.year)
        : tier === 'bronze'
        ? getBronzeDivisionMetadata(rec.year)
        : tier === 'prata'
        ? getPrataDivisionMetadata(rec.year)
        : tier === 'ouro'
        ? getOuroDivisionMetadata(rec.year)
        : getTopDivisionMetadata(rec.year);
    const schoolObj =
      schoolsMap.get(rec.schoolId) ||
      schools.find((s) => cleanSchoolName(s).toLowerCase() === rec.schoolName.toLowerCase());
    const enredo = resolveHistoricalEnredoForSchool(
      rec.year,
      rec.schoolId,
      rec.schoolName,
      schoolsMap,
      inGameHistory,
      tier
    );

    const isSolo = rec.carnavalescos.length === 1;

    rec.carnavalescos.forEach((rawName) => {
      const canonicalName = canonicalizeCarnavalescoName(rawName);
      if (!canonicalName) return;
      const canonicalKey = stripDiacritics(canonicalName);

      if (!aggregator.has(canonicalKey)) {
        aggregator.set(canonicalKey, {
          name: canonicalName,
          canonicalKey,
          entryType: rec.entryType === 'institutional' ? 'institutional' : 'individual',
          titles: [],
          seenEditionKeys: new Set()
        });
      }

      const bucket = aggregator.get(canonicalKey)!;
      // Garante no máximo 1 título por edição+divisão+escola (evita duplicatas de PDF ou recontagem)
      const dedupeKey = `${tier}::${rec.year}::${rec.schoolId || rec.schoolName}::${rec.leagueOrRound || ''}`;
      if (bucket.seenEditionKeys.has(dedupeKey)) return;
      bucket.seenEditionKeys.add(dedupeKey);

      const coCreators = rec.carnavalescos
        .map(canonicalizeCarnavalescoName)
        .filter((other) => stripDiacritics(other) !== canonicalKey);

      bucket.titles.push({
        year: rec.year,
        schoolId: rec.schoolId,
        schoolName: schoolObj ? cleanSchoolName(schoolObj) : rec.schoolName,
        schoolColors: schoolObj?.colors,
        enredo,
        coCreators,
        isSolo,
        divisionTier: tier,
        divisionName: divMeta.divisionName,
        organizer: divMeta.organizer,
        leagueOrRound: rec.leagueOrRound,
        isInGame: Boolean(rec.isInGame),
        note: rec.notes
      });
    });
  });

  const unsortedEntries: Omit<CarnavalescoRankingEntry, 'position'>[] = Array.from(
    aggregator.values()
  ).map((bucket) => {
    const sortedTitles = [...bucket.titles].sort((a, b) => b.year - a.year);
    const soloTitles = sortedTitles.filter((t) => t.isSolo).length;
    const totalTitles = sortedTitles.length;
    const sharedTitles = totalTitles - soloTitles;
    const years = sortedTitles.map((t) => t.year);

    const schoolCounts = new Map<
      string,
      { schoolId: string; schoolName: string; count: number; colors?: { primary: string; secondary: string } }
    >();
    sortedTitles.forEach((t) => {
      const sKey = t.schoolId || t.schoolName;
      if (!schoolCounts.has(sKey)) {
        schoolCounts.set(sKey, {
          schoolId: t.schoolId,
          schoolName: t.schoolName,
          count: 0,
          colors: t.schoolColors
        });
      }
      schoolCounts.get(sKey)!.count += 1;
    });

    const schoolsList = Array.from(schoolCounts.values()).sort(
      (a, b) => b.count - a.count || a.schoolName.localeCompare(b.schoolName, 'pt-BR')
    );

    return {
      name: bucket.name,
      canonicalKey: bucket.canonicalKey,
      entryType: bucket.entryType,
      totalTitles,
      soloTitles,
      sharedTitles,
      firstYear: Math.min(...years),
      lastYear: Math.max(...years),
      schools: schoolsList,
      titles: sortedTitles
    };
  });

  unsortedEntries.sort((a, b) => {
    if (a.entryType !== b.entryType) {
      return a.entryType === 'individual' ? -1 : 1;
    }
    if (b.totalTitles !== a.totalTitles) return b.totalTitles - a.totalTitles;
    if (b.soloTitles !== a.soloTitles) return b.soloTitles - a.soloTitles;
    if (b.lastYear !== a.lastYear) return b.lastYear - a.lastYear;
    return a.name.localeCompare(b.name, 'pt-BR');
  });

  const entries: CarnavalescoRankingEntry[] = unsortedEntries.map((entry, idx) => ({
    ...entry,
    position: idx + 1
  }));

  const individualLeader = entries.find((e) => e.entryType === 'individual') || null;

  return {
    entries,
    totalCatalogedEditions: catalogedYearsSet.size,
    totalChampionRecords: allChampionRecords.length,
    unregisteredRecordsCount,
    leader: individualLeader
  };
}
