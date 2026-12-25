export type AlegoriaArchetype =
  | 'trono_coroa'
  | 'terreiro_orixa'
  | 'floresta_amazonia'
  | 'caravela_oceano'
  | 'templo_barroco'
  | 'cosmo_fantasia';

export interface Alegoria3DBlueprint {
  id: string;
  floatOrder: number; // 1 = Abre-Alas, 2 = 2ª Alegoria, etc.
  elementType: 'abre_alas' | 'alegoria' | 'tripe';
  name: string;
  sectorNumber: number;
  sectorTitle: string;
  archetype: AlegoriaArchetype;
  archetypeLabel: string;
  conceptSummary: string;
  sculpturesSummary: string;
  lightingNote: string;
  paletteHex: [string, string, string]; // [primary, secondary, accent/gold]
  schoolId: string;
  schoolName: string;
  schoolShortName: string;
  enredoTitle: string;
  year: number;
  finishQuality: number; // 0-100 derived from barracao + carnavalesco + script detail
  seed: number;
  venueId?: 'sapucai' | 'intendente';
  venueName?: string;
}

export interface ParadeAlegoriaSnapshot extends Alegoria3DBlueprint {
  imageDataUrl: string;
  caption: string;
  criticVerdict: string;
  plasticRating: number; // 9.0 to 10.0 visual estimate
}

export interface ParadeEditorialReport {
  schoolId: string;
  schoolName: string;
  divisionLabel: string;
  venueId?: 'sapucai' | 'intendente';
  venueName?: string;
  year: number;
  enredoTitle: string;
  carnavalesco: string;
  interprete: string;
  paradeTimeMinutes: number;
  timeStatus: 'regular' | 'estouro' | 'abaixo';
  overallAtmosphere: 'apoteotico' | 'empolgante' | 'tecnico' | 'tenso';
  atmosphereLabel: string;
  leadChronicle: string;
  plasticAnalysis: string;
  standoutMoment: string;
  alegoriasScoreEstimate: number; // e.g. 9.9
  enredoScoreEstimate: number; // e.g. 9.9
  alegoriaBonusApplied: number; // e.g. +1.4 effective pts
  enredoBonusApplied: number; // e.g. +0.8 effective pts
  totalFloatsCount: number;
  snapshots: ParadeAlegoriaSnapshot[];
}

export interface SchoolParadeAlegoriaArchive {
  id: string;
  year: number;
  divisionLabel: string;
  venueId?: 'sapucai' | 'intendente';
  venueName?: string;
  enredoTitle: string;
  carnavalesco: string;
  atmosphereLabel: string;
  alegoriasScoreEstimate: number;
  enredoScoreEstimate: number;
  leadChronicle: string;
  snapshots: ParadeAlegoriaSnapshot[];
  recordedAt: string;
}
