import { initializeFreshSeasonForAllSchools } from './enredoLifecycleService';
import { School } from '../types/carnaval';

export function iniciarNovaTemporada(estadoAtual: any) {
  const proximoAno = (estadoAtual.ano || 2027) + 1;
  // Todas as escolas ativas iniciam a nova temporada sem enredo definido
  const escolasAtualizadas = initializeFreshSeasonForAllSchools(
    (estadoAtual.escolas || []) as School[],
    proximoAno
  );

  return {
    ...estadoAtual,
    ano: proximoAno,
    faseTemporada: 'escolha_enredo',
    escolas: escolasAtualizadas
  };
}
