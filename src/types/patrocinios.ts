// src/types/patrocinios.ts
// Patrocínios com contrapartida (ciclo G8). Campo opcional na escola:
// saves antigos sem o campo normalizam para estado vazio na leitura.

import { SeasonMonthId } from './seasonCycle';

export type TipoContrapartida =
  | 'marca_quadra'
  | 'acao_comunidade'
  | 'ativacao_ensaio';

export interface ContrapartidaPatrocinio {
  tipo: TipoContrapartida;
  titulo: string;
  descricao: string;
  /** Custo em caixa para cumprir (produção, estrutura, equipe). */
  custo: number;
  /** Moral ao cumprir (pode ser negativa: marca na quadra incomoda). */
  moralCumprir: number;
  /** Moral ao falhar (sempre negativa). */
  moralFalhar: number;
  /** Reputação com patrocinadores ao cumprir/falhar (-100..100 no estado). */
  reputacaoCumprir: number;
  reputacaoFalhar: number;
  /** Multa/devolução ao falhar, em % do valor total do contrato. */
  multaPercentual: number;
}

export interface ParcelaPatrocinio {
  rotulo: string;
  mes: SeasonMonthId;
  valor: number;
  status: 'paga' | 'pendente' | 'perdida';
}

export interface OfertaPatrocinioContrapartida {
  id: string;
  patrocinador: string;
  setor: string;
  ano: number;
  valorTotal: number;
  duracaoMeses: number;
  /** Parcelas se assinar no mês atual: 40% assinatura, 40% meio, 20% na entrega. */
  parcelas: ParcelaPatrocinio[];
  contrapartida: ContrapartidaPatrocinio;
  mesVencimento: SeasonMonthId;
}

export type StatusContratoPatrocinio = 'ativo' | 'cumprido' | 'falhou';

export interface ContratoPatrocinioContrapartida {
  id: string;
  ofertaId: string;
  patrocinador: string;
  setor: string;
  ano: number;
  mesAssinatura: SeasonMonthId;
  mesVencimento: SeasonMonthId;
  duracaoMeses: number;
  valorTotal: number;
  parcelas: ParcelaPatrocinio[];
  contrapartida: ContrapartidaPatrocinio;
  status: StatusContratoPatrocinio;
  mesResolucao?: SeasonMonthId;
}

export interface PatrociniosContrapartidaState {
  contratos: ContratoPatrocinioContrapartida[];
  recusadas: { ano: number; ofertaId: string }[];
  /** Reputação com patrocinadores, 0-100 (começa em 50). Afeta ofertas futuras. */
  reputacao: number;
}
