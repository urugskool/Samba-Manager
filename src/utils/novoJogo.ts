import { ESCOLAS_INICIAIS } from '../data/carnavalData';
import { DemonstrativoFinanceiroService } from '../services/demonstrativoFinanceiroService';
import { initializeFreshSeasonForAllSchools } from '../services/enredoLifecycleService';
import { School } from '../types/carnaval';

// Ao inicializar o novo jogo:
export function criarNovoJogo(_escolaEscolhidaId: string) {
  // Todas as escolas ativas iniciam a temporada sem enredo definido para o próximo Carnaval
  const escolasSemEnredo = initializeFreshSeasonForAllSchools(
    ESCOLAS_INICIAIS as School[],
    2027
  );

  // Aplica valores igualitários de abertura de temporada por divisão (LIESA / LIGA-RJ / Superliga)
  const escolasComOrcamentoIgualitario = DemonstrativoFinanceiroService.inicializarOrcamentosIgualitarios(
    escolasSemEnredo,
    2027
  );

  return {
    ano: 2027,
    escolas: escolasComOrcamentoIgualitario,
    // ...demais dados do save
  };
}

export function iniciarNovaTemporada(estadoAtual: any) {
  const proximoAno = (estadoAtual.ano || 2027) + 1;
  // Todas as escolas ativas iniciam o novo ciclo sem enredo definido para o próximo Carnaval,
  // mantendo preservados os enredos dos Carnavais anteriores no histórico.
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

