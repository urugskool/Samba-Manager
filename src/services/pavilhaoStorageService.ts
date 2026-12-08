/**
 * PERSISTÊNCIA GLOBAL DOS PAVILHÕES DAS ESCOLAS (Dexie / IndexedDB)
 *
 * Salva os pavilhões enviados e suas versões bordadas/artesanais por schoolId,
 * garantindo que permaneçam disponíveis em todas as telas, divisões e saves.
 */

import Dexie, { Table } from 'dexie';
import type { School } from '../types/carnaval';
import type { PavilhaoCraftStyle } from './pavilhaoBordadoService';

export interface StoredPavilhaoRecord {
  schoolId: string;
  originalDataUrl: string;
  embroideredDataUrl: string;
  style: PavilhaoCraftStyle;
  activeView: 'embroidered' | 'original';
  updatedAt: string;
}

class PavilhoesDatabase extends Dexie {
  pavilhoes!: Table<StoredPavilhaoRecord, string>;

  constructor() {
    super('SambaFootPavilhoesDB');
    this.version(1).stores({
      pavilhoes: '&schoolId, updatedAt'
    });
  }
}

const pavilhoesDb = new PavilhoesDatabase();

export const pavilhaoStorageService = {
  async savePavilhao(record: StoredPavilhaoRecord): Promise<void> {
    try {
      await pavilhoesDb.pavilhoes.put(record);
    } catch (err) {
      console.warn('Não foi possível persistir o pavilhão no IndexedDB:', err);
    }
  },

  async removePavilhao(schoolId: string): Promise<void> {
    try {
      await pavilhoesDb.pavilhoes.delete(schoolId);
    } catch (err) {
      console.warn('Não foi possível remover o pavilhão do IndexedDB:', err);
    }
  },

  async getAllPavilhoesMap(): Promise<Record<string, StoredPavilhaoRecord>> {
    try {
      const all = await pavilhoesDb.pavilhoes.toArray();
      const map: Record<string, StoredPavilhaoRecord> = {};
      for (const item of all) {
        map[item.schoolId] = item;
      }
      return map;
    } catch (err) {
      console.warn('Erro ao ler pavilhões do IndexedDB:', err);
      return {};
    }
  }
};

/**
 * Aplica os pavilhões persistidos em IndexedDB sobre uma lista de escolas,
 * preservando qualquer pavilhão já salvo no objeto da escola.
 */
export function applyPavilhoesToSchools(
  schools: School[],
  pavilhoesMap: Record<string, StoredPavilhaoRecord>
): School[] {
  if (!pavilhoesMap || Object.keys(pavilhoesMap).length === 0) return schools;
  let changed = false;
  const next = schools.map((school) => {
    const stored = pavilhoesMap[school.id];
    if (!stored) return school;
    if (
      school.customPavilhaoEmbroidered === stored.embroideredDataUrl &&
      school.customPavilhaoOriginal === stored.originalDataUrl &&
      school.customPavilhaoActiveView === stored.activeView &&
      school.customPavilhaoStyle === stored.style
    ) {
      return school;
    }
    changed = true;
    return {
      ...school,
      customPavilhaoOriginal: stored.originalDataUrl,
      customPavilhaoEmbroidered: stored.embroideredDataUrl,
      customPavilhaoStyle: stored.style,
      customPavilhaoActiveView: stored.activeView,
      customPavilhaoUpdatedAt: stored.updatedAt
    };
  });
  return changed ? next : schools;
}

/**
 * Retorna o dataURL ativo do pavilhão da escola (priorizando a versão bordada/artesanato)
 */
export function getActiveSchoolPavilhaoImage(school?: School | null): string | undefined {
  if (!school) return undefined;
  if (school.customPavilhaoActiveView === 'original') {
    return school.customPavilhaoOriginal || school.customPavilhaoEmbroidered;
  }
  return school.customPavilhaoEmbroidered || school.customPavilhaoOriginal;
}
