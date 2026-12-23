import { School, StaffMember, YearHistory } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { getTopDivisionMetadata } from './carnavalescosRankingService';

export type InterpreteEntryType = 'individual' | 'unknown';

export interface ChampionInterpreteRecord {
  year: number;
  schoolId: string;
  schoolName: string;
  interpretes: string[];
  entryType: InterpreteEntryType;
  leagueOrRound?: string;
  notes?: string;
}

/**
 * Catálogo histórico integral de intérpretes campeões da 1ª divisão do Rio de Janeiro (1932–2026).
 * Edições sem julgamento/canceladas: 1938, 1952 e 2021.
 * Registros marcados com `*` nos arquivos históricos permanecem como 'unknown'.
 * Em 1984, a Mangueira venceu Segunda-Feira e o Supercampeonato, contabilizado como 1 título da edição para Jamelão.
 */
export const INTERPRETES_CAMPEOES_HISTORICO: ChampionInterpreteRecord[] = [
  { year: 1932, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Cartola', 'Carlos Cachaça'], entryType: 'individual', leagueOrRound: 'Mundo Sportivo' },
  { year: 1933, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Cartola', 'Carlos Cachaça'], entryType: 'individual', leagueOrRound: 'Diário Carioca' },
  { year: 1934, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Cartola', 'Carlos Cachaça'], entryType: 'individual', leagueOrRound: 'O País' },
  { year: 1934, schoolId: 'recreio_de_ramos', schoolName: 'Recreio de Ramos', interpretes: [], entryType: 'unknown', leagueOrRound: 'A Hora', notes: 'Intérprete não registrado nos arquivos históricos do concurso do jornal A Hora (*).' },
  { year: 1935, schoolId: 'portela', schoolName: 'Vai Como Pode (Portela)', interpretes: ['Paulo da Portela'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1936, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', interpretes: ['Alceu Maranhão'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1937, schoolId: 'vizinha_faladeira', schoolName: 'Vizinha Faladeira', interpretes: [], entryType: 'unknown', leagueOrRound: 'UGESB', notes: 'Intérprete não registrado nos arquivos históricos (*).' },
  // 1938: As escolas desfilaram, mas não foram julgadas
  { year: 1939, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Chatim', 'Bibi'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1940, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Cartola', 'Carlos Cachaça'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1941, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Alvaiade', 'Chatim'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1942, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Alvaiade', 'Chatim'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1943, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Alvaiade', 'Chatim'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1944, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Ventura'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1945, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Ventura'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1946, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Ventura'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1947, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Ventura'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1948, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Altamiro Maia (Cumprido)'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1949, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Mano Décio da Viola', 'Penteado', 'Estanislau Silva'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1949, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'UGESB' },
  { year: 1950, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Mano Décio da Viola', 'Penteado', 'Silas de Oliveira'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1950, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'UCES' },
  { year: 1950, schoolId: 'prazer_da_serrinha', schoolName: 'Prazer da Serrinha', interpretes: [], entryType: 'unknown', leagueOrRound: 'UGESB', notes: 'Intérprete não registrado nos arquivos do desfile da UGESB (*).' },
  { year: 1950, schoolId: 'unidos_da_capela', schoolName: 'Unidos da Capela', interpretes: [], entryType: 'unknown', leagueOrRound: 'UGESB', notes: 'Intérprete não registrado nos arquivos do desfile da UGESB (*).' },
  { year: 1951, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Mano Décio da Viola', 'Penteado', 'Silas de Oliveira'], entryType: 'individual', leagueOrRound: 'FBES' },
  { year: 1951, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Chatim'], entryType: 'individual', leagueOrRound: 'UGESB' },
  // 1952: A apuração não foi realizada
  { year: 1953, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Candeia'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1954, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1955, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Silas de Oliveira', 'Mano Décio da Viola', 'João Fabrício'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1956, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Sebastião Molequinho', 'Tia Eulália'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1957, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Candeia'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1958, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Candeia'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1959, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Candeia'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Silvinho da Portela'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'unidos_da_capela', schoolName: 'Unidos da Capela', interpretes: ['João Moleque'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1960, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Abílio Martins'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1961, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESB' },
  { year: 1962, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Silvinho da Portela'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1963, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1964, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Abílio Martins'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1965, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Jorge Goulart'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1966, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Catoni'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1967, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1968, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1969, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1970, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Silvinho da Portela'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1971, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1972, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Damasceno'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1973, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1974, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1975, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Noel Rosa de Oliveira'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1976, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1977, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1978, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'AESEG' },
  { year: 1979, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Ney Vianna'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Dominguinhos do Estácio'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1980, schoolId: 'portela', schoolName: 'Portela', interpretes: ['David Corrêa', 'Silvinho da Portela'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1981, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Dominguinhos do Estácio'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1982, schoolId: 'imperio_serrano', schoolName: 'Império Serrano', interpretes: ['Quinzinho'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1983, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'AESCRJ' },
  { year: 1984, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Silvinho da Portela'], entryType: 'individual', leagueOrRound: 'Domingo (AESCRJ)' },
  { year: 1984, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'Segunda-Feira / Supercampeonato (AESCRJ)', notes: 'Campeã de Segunda-Feira e Supercampeã no Sábado das Campeãs (contabilizado como 1 título da edição 1984 para o intérprete).' },
  { year: 1985, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Ney Vianna'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1986, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1987, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1988, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', interpretes: ['Gera'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1989, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Dominguinhos do Estácio'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1990, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Paulinho Mocidade'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1991, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Paulinho Mocidade'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1992, schoolId: 'estacio_de_sa', schoolName: 'Estácio de Sá', interpretes: ['Dominguinhos do Estácio'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1993, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Quinho'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1994, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Preto Joia'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1995, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Preto Joia'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1996, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Wander Pires'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1997, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', interpretes: ['Dominguinhos do Estácio'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1998, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1998, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 1999, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Preto Joia'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2000, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Paulinho Mocidade'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2001, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Paulinho Mocidade'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2002, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Jamelão'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2003, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2004, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2005, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2006, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', interpretes: ['Tinga'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2007, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2008, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2009, schoolId: 'salgueiro', schoolName: 'Acadêmicos do Salgueiro', interpretes: ['Quinho'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2010, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', interpretes: ['Bruno Ribas'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2011, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2012, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', interpretes: ['Bruno Ribas'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2013, schoolId: 'vila_isabel', schoolName: 'Unidos de Vila Isabel', interpretes: ['Tinga'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2014, schoolId: 'tijuca', schoolName: 'Unidos da Tijuca', interpretes: ['Tinga'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2015, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2016, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ['Ciganerey'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2017, schoolId: 'portela', schoolName: 'Portela', interpretes: ['Gilsinho'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2017, schoolId: 'mocidade', schoolName: 'Mocidade Independente de Padre Miguel', interpretes: ['Wander Pires'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2018, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2019, schoolId: 'mangueira', schoolName: 'Estação Primeira de Mangueira', interpretes: ["Marquinhos Art'Samba"], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2020, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', interpretes: ['Zé Paulo Sierra'], entryType: 'individual', leagueOrRound: 'LIESA' },
  // 2021: Cancelado devido à pandemia de Covid-19
  { year: 2022, schoolId: 'grande_rio', schoolName: 'Acadêmicos do Grande Rio', interpretes: ['Evandro Malandro'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2023, schoolId: 'imperatriz', schoolName: 'Imperatriz Leopoldinense', interpretes: ['Pitty de Menezes'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2024, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', interpretes: ['Wander Pires'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2025, schoolId: 'beija_flor', schoolName: 'Beija-Flor', interpretes: ['Neguinho da Beija-Flor'], entryType: 'individual', leagueOrRound: 'LIESA' },
  { year: 2026, schoolId: 'viradouro', schoolName: 'Unidos do Viradouro', interpretes: ['Wander Pires'], entryType: 'individual', leagueOrRound: 'LIESA' }
];

const INTERPRETE_ALIASES: Record<string, string> = {
  'paulo da porte': 'Paulo da Portela',
  'paulo da portela': 'Paulo da Portela',
  'alceu maranhai': 'Alceu Maranhão',
  'alceu maranhao': 'Alceu Maranhão',
  'silvinha da portela': 'Silvinho da Portela',
  'silvinho da portela': 'Silvinho da Portela',
  'abilio martins': 'Abílio Martins',
  'mano decio': 'Mano Décio da Viola',
  'mano decio da viola': 'Mano Décio da Viola',
  'preto joia': 'Preto Joia',
  'carlos cachaca': 'Carlos Cachaça',
  'jamelao': 'Jamelão',
  'dominguinhos do estacio': 'Dominguinhos do Estácio',
  'david correa': 'David Corrêa',
  'sebastiao molequinho': 'Sebastião Molequinho',
  'tia eulalia': 'Tia Eulália',
  'joao fabricio': 'João Fabrício',
  'joao moleque': 'João Moleque',
  'ze paulo sierra': 'Zé Paulo Sierra',
  'neguinho da beija-flor': 'Neguinho da Beija-Flor',
  "marquinhos art'samba": "Marquinhos Art'Samba",
  'marquinhos art’samba': "Marquinhos Art'Samba",
  'marquinhos artsamba': "Marquinhos Art'Samba",
  'anderson antonio dos santos (tinga)': 'Tinga',
  'tinga do samba': 'Tinga',
  'tinga': 'Tinga',
  'roosevelt martins gomes da cunha (pixule)': 'Pixulé',
  'pixule': 'Pixulé'
};

function stripDiacritics(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’`´]/g, "'")
    .toLowerCase()
    .trim();
}

export function canonicalizeInterpreteName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const key = stripDiacritics(cleaned);
  return INTERPRETE_ALIASES[key] || cleaned;
}

/**
 * Extrai nomes individuais de intérpretes de um StaffMember (suporta duplas separadas por "e", "&" ou vírgula).
 */
export function extractInterpreteNamesFromStaff(staffMember?: StaffMember | null): string[] {
  if (!staffMember?.name) return [];
  const raw = staffMember.name.trim();
  if (!raw || raw.toLowerCase() === 'a definir') return [];

  const parts = raw
    .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
    .map((p) => canonicalizeInterpreteName(p))
    .filter(Boolean);

  if (staffMember.isDupla && staffMember.partnerName) {
    const partnerParts = staffMember.partnerName
      .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
      .map((p) => canonicalizeInterpreteName(p))
      .filter(Boolean);
    partnerParts.forEach((p) => {
      if (!parts.includes(p)) parts.push(p);
    });
  }

  return Array.from(new Set(parts));
}

export interface YearChampionInterpreteInfo {
  year: number;
  schoolId: string;
  schoolName: string;
  interpretes: string[];
  displayLabel: string;
  entryType: InterpreteEntryType;
  leagueOrRound?: string;
  notes?: string;
  isInGame?: boolean;
}

/**
 * Retorna os intérpretes campeões da 1ª divisão para um ano específico (histórico 1932–2026 + anos simulados >= 2027).
 */
export function getChampionInterpretesByYear(
  year: number,
  inGameHistory: YearHistory[] = [],
  schools: School[] = []
): YearChampionInterpreteInfo[] {
  const histRecords = INTERPRETES_CAMPEOES_HISTORICO.filter((r) => r.year === year);
  if (histRecords.length > 0 && year <= 2026) {
    return histRecords.map((r) => ({
      year: r.year,
      schoolId: r.schoolId,
      schoolName: r.schoolName,
      interpretes: r.interpretes,
      displayLabel:
        r.entryType === 'unknown' || r.interpretes.length === 0
          ? 'Não registrado'
          : r.interpretes.join(' e '),
      entryType: r.entryType,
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
    if (simRecord.especialChampionInterpreteNames && simRecord.especialChampionInterpreteNames.length > 0) {
      names = simRecord.especialChampionInterpreteNames.map(canonicalizeInterpreteName).filter(Boolean);
    } else if (simRecord.especialChampionInterprete) {
      names = simRecord.especialChampionInterprete
        .split(/\s*,\s*|\s+&\s+|\s+e\s+/)
        .map(canonicalizeInterpreteName)
        .filter(Boolean);
    } else {
      const matchedSchool = schools.find(
        (sch) =>
          (st.schoolId && sch.id === st.schoolId) ||
          cleanSchoolName(sch).toLowerCase() === st.schoolName.toLowerCase()
      );
      if (matchedSchool?.staff?.interprete) {
        names = extractInterpreteNamesFromStaff(matchedSchool.staff.interprete);
      }
    }

    return {
      year,
      schoolId: st.schoolId || '',
      schoolName: st.schoolName,
      interpretes: names,
      displayLabel: names.length > 0 ? names.join(' e ') : 'Intérprete não registrado',
      entryType: names.length > 0 ? 'individual' : 'unknown',
      leagueOrRound: 'LIESA',
      isInGame: true
    };
  });
}

export interface InterpreteTitleDetail {
  year: number;
  schoolId: string;
  schoolName: string;
  schoolColors?: { primary: string; secondary: string };
  enredo?: string;
  coInterpretes: string[];
  isSolo: boolean;
  divisionName: string;
  organizer: string;
  leagueOrRound?: string;
  isInGame: boolean;
  note?: string;
}

export interface InterpreteRankingEntry {
  position: number;
  name: string;
  canonicalKey: string;
  totalTitles: number;
  soloTitles: number;
  sharedTitles: number;
  firstYear: number;
  lastYear: number;
  schools: { schoolId: string; schoolName: string; count: number; colors?: { primary: string; secondary: string } }[];
  titles: InterpreteTitleDetail[];
}

export interface InterpretesRankingSummary {
  entries: InterpreteRankingEntry[];
  totalCatalogedEditions: number;
  totalChampionRecords: number;
  unregisteredRecordsCount: number;
  leader: InterpreteRankingEntry | null;
}

function resolveHistoricalEnredoForSchool(
  year: number,
  schoolId: string,
  schoolName: string,
  schoolsMap: Map<string, School>,
  inGameHistory: YearHistory[]
): string | undefined {
  const simYear = inGameHistory.find((h) => h.year === year);
  if (simYear?.schoolEnredos) {
    if (simYear.schoolEnredos[schoolId]) return simYear.schoolEnredos[schoolId];
    if (simYear.schoolEnredos[schoolName]) return simYear.schoolEnredos[schoolName];
  }
  const school =
    schoolsMap.get(schoolId) ||
    Array.from(schoolsMap.values()).find(
      (s) => cleanSchoolName(s).toLowerCase() === schoolName.toLowerCase()
    );
  if (school?.enredoHistory) {
    const hit = school.enredoHistory.find((e) => e.year === year);
    if (hit?.enredo) return hit.enredo;
  }
  return undefined;
}

/**
 * Calcula o Ranking Histórico de Intérpretes Campeões da 1ª Divisão do Rio de Janeiro (1932–2026 + anos simulados >= 2027).
 */
export function computeInterpretesRanking(
  schools: School[] = [],
  inGameHistory: YearHistory[] = []
): InterpretesRankingSummary {
  const schoolsMap = new Map<string, School>();
  schools.forEach((s) => schoolsMap.set(s.id, s));

  const allChampionRecords: YearChampionInterpreteInfo[] = INTERPRETES_CAMPEOES_HISTORICO.map((r) => ({
    year: r.year,
    schoolId: r.schoolId,
    schoolName: r.schoolName,
    interpretes: r.interpretes.map(canonicalizeInterpreteName),
    displayLabel: r.interpretes.join(' e '),
    entryType: r.entryType,
    leagueOrRound: r.leagueOrRound,
    notes: r.notes,
    isInGame: false
  }));

  const simulatedYearsAdded = new Set<number>();
  inGameHistory.forEach((h) => {
    if (!h.year || h.year <= 2026 || simulatedYearsAdded.has(h.year)) return;
    const simEntries = getChampionInterpretesByYear(h.year, inGameHistory, schools);
    if (simEntries.length > 0) {
      simulatedYearsAdded.add(h.year);
      allChampionRecords.push(...simEntries);
    }
  });

  const aggregator = new Map<
    string,
    {
      name: string;
      canonicalKey: string;
      titles: InterpreteTitleDetail[];
      seenEditionKeys: Set<string>;
    }
  >();

  let unregisteredRecordsCount = 0;
  const catalogedYearsSet = new Set<number>();

  allChampionRecords.forEach((rec) => {
    catalogedYearsSet.add(rec.year);
    if (rec.entryType === 'unknown' || rec.interpretes.length === 0) {
      unregisteredRecordsCount += 1;
      return;
    }

    const divMeta = getTopDivisionMetadata(rec.year);
    const schoolObj =
      schoolsMap.get(rec.schoolId) ||
      schools.find((s) => cleanSchoolName(s).toLowerCase() === rec.schoolName.toLowerCase());
    const enredo = resolveHistoricalEnredoForSchool(
      rec.year,
      rec.schoolId,
      rec.schoolName,
      schoolsMap,
      inGameHistory
    );

    const isSolo = rec.interpretes.length === 1;

    rec.interpretes.forEach((rawName) => {
      const canonicalName = canonicalizeInterpreteName(rawName);
      if (!canonicalName) return;
      const canonicalKey = stripDiacritics(canonicalName);

      if (!aggregator.has(canonicalKey)) {
        aggregator.set(canonicalKey, {
          name: canonicalName,
          canonicalKey,
          titles: [],
          seenEditionKeys: new Set()
        });
      }

      const bucket = aggregator.get(canonicalKey)!;
      const dedupeKey = `${rec.year}::${rec.schoolId || rec.schoolName}::${rec.leagueOrRound || ''}`;
      if (bucket.seenEditionKeys.has(dedupeKey)) return;
      bucket.seenEditionKeys.add(dedupeKey);

      const coInterpretes = rec.interpretes
        .map(canonicalizeInterpreteName)
        .filter((other) => stripDiacritics(other) !== canonicalKey);

      bucket.titles.push({
        year: rec.year,
        schoolId: rec.schoolId,
        schoolName: schoolObj ? cleanSchoolName(schoolObj) : rec.schoolName,
        schoolColors: schoolObj?.colors,
        enredo,
        coInterpretes,
        isSolo,
        divisionName: divMeta.divisionName,
        organizer: divMeta.organizer,
        leagueOrRound: rec.leagueOrRound,
        isInGame: Boolean(rec.isInGame),
        note: rec.notes
      });
    });
  });

  const unsortedEntries: Omit<InterpreteRankingEntry, 'position'>[] = Array.from(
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
    if (b.totalTitles !== a.totalTitles) return b.totalTitles - a.totalTitles;
    if (b.soloTitles !== a.soloTitles) return b.soloTitles - a.soloTitles;
    if (b.lastYear !== a.lastYear) return b.lastYear - a.lastYear;
    return a.name.localeCompare(b.name, 'pt-BR');
  });

  const entries: InterpreteRankingEntry[] = unsortedEntries.map((entry, idx) => ({
    ...entry,
    position: idx + 1
  }));

  return {
    entries,
    totalCatalogedEditions: catalogedYearsSet.size,
    totalChampionRecords: allChampionRecords.length,
    unregisteredRecordsCount,
    leader: entries[0] || null
  };
}
