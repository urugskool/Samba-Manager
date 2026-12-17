import { ESCOLAS_INICIAIS } from '../data/carnavalData';
import { DemonstrativoFinanceiroService } from './demonstrativoFinanceiroService';
import { initializeFreshSeasonForAllSchools } from './enredoLifecycleService';
import { School } from '../types/carnaval';

// Ao inicializar o novo jogo:
export function criarNovoJogo(_escolaEscolhidaId: string) {
  // Todas as escolas ativas iniciam o ano 1 sem enredo definido para o próximo Carnaval
  const escolasSemEnredo = initializeFreshSeasonForAllSchools(
    ESCOLAS_INICIAIS as School[],
    2027
  );

  const escolasComOrcamentoIgualitario = DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(
    escolasSemEnredo,
    2027
  );

  return {
    ano: 2027,
    escolas: escolasComOrcamentoIgualitario,
  };
}

export function iniciarNovaTemporada(estadoAtual: any) {
  const proximoAno = (estadoAtual.ano || 2027) + 1;
  // Todas as escolas ativas iniciam a próxima temporada sem enredo definido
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

