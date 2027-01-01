import React from 'react';
import { School } from '../types/carnaval';
import { Situacao, SituacaoContexto, SITUACAO_CATEGORIA_LABEL } from '../types/situacoes';
import { SituacoesService } from '../services/situacoesService';
import {
  AlertTriangle,
  Link2,
  CloudRainWind,
  Drum,
  Hammer,
  Landmark,
  Newspaper,
  Users,
  Wallet
} from 'lucide-react';

interface SituacaoModalProps {
  situacao: Situacao;
  school: School;
  contexto: SituacaoContexto;
  onChoose: (escolhaId: string) => void;
}

const CATEGORIA_ICONE: Record<Situacao['categoria'], React.ReactNode> = {
  barracao: <Hammer className="w-6 h-6" />,
  bateria: <Drum className="w-6 h-6" />,
  financas: <Wallet className="w-6 h-6" />,
  comunidade: <Users className="w-6 h-6" />,
  clima: <CloudRainWind className="w-6 h-6" />,
  liga: <Landmark className="w-6 h-6" />,
  midia: <Newspaper className="w-6 h-6" />
};

const CAMPO_LABEL: Record<string, string> = {
  budget: 'Caixa',
  fanBaseMorale: 'Moral da comunidade',
  barracaoProgress: 'Barracão',
  rehearsalLevel: 'Ensaios',
  patrocinioReputacao: 'Reputação c/ patrocinadores',
  'attributes.bateria': 'Quesito Bateria',
  'attributes.comissaoDeFrente': 'Quesito Comissão de Frente',
  'attributes.evolucao': 'Quesito Evolução',
  'attributes.harmonia': 'Quesito Harmonia',
  'attributes.enredo': 'Quesito Enredo',
  'attributes.fantasias': 'Quesito Fantasias',
  'attributes.alegorias': 'Quesito Alegorias',
  'attributes.sambaEnredo': 'Quesito Samba-Enredo',
  'attributes.mestreSalaPortaBandeira': 'Quesito MS e PB'
};

function formatarValor(campo: string, valor: number): string {
  if (campo === 'budget') {
    const sinal = valor > 0 ? '+' : valor < 0 ? '−' : '';
    return `${sinal}R$ ${Math.abs(valor).toLocaleString('pt-BR')}`;
  }
  return valor > 0 ? `+${valor}` : `${valor}`;
}

/**
 * Modal de decisão de uma situação dinâmica.
 * Sem botão de fechar de propósito: a temporada espera a decisão do
 * presidente (a situação fica pendente no save até ser resolvida).
 * Os efeitos são mostrados como faixa honesta quando há risco envolvido.
 */
export const SituacaoModal: React.FC<SituacaoModalProps> = ({
  situacao,
  school,
  contexto,
  onChoose
}) => {
  const texto = SituacoesService.preencherTexto(situacao.texto, school, contexto);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Cabeçalho */}
        <div className="flex items-start gap-3 pb-4 border-b border-slate-800">
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            {CATEGORIA_ICONE[situacao.categoria]}
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              Situação da temporada • {SITUACAO_CATEGORIA_LABEL[situacao.categoria]}
            </div>
            <h3 className="text-xl font-bold text-white leading-snug">{situacao.titulo}</h3>
            <p className="text-xs text-slate-400">
              {school.name} • decisão do presidente
              {situacao.somenteContinuacao && (
                <span className="ml-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-full px-2 py-0.5">
                  <Link2 className="w-3 h-3" />
                  Consequência de decisão anterior
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Texto da situação */}
        <div className="py-4 overflow-y-auto">
          <p className="text-sm text-slate-200 leading-relaxed">{texto}</p>

          {/* Escolhas */}
          <div className="mt-5 space-y-3">
            {situacao.escolhas.map((escolha) => {
              const preview = SituacoesService.previewEfeitos(escolha, school.division);
              return (
                <button
                  key={escolha.id}
                  onClick={() => onChoose(escolha.id)}
                  className="w-full text-left p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-amber-500/60 hover:bg-slate-900 transition cursor-pointer group"
                >
                  <div className="font-bold text-white group-hover:text-amber-300 transition">
                    {escolha.label}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{escolha.descricao}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {preview.map(({ campo, min, max }) => {
                      const positivo = min > 0;
                      const negativo = max < 0;
                      return (
                        <span
                          key={campo}
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                            positivo
                              ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
                              : negativo
                                ? 'text-rose-300 bg-rose-500/10 border-rose-500/25'
                                : 'text-amber-200 bg-amber-500/10 border-amber-500/25'
                          }`}
                        >
                          {CAMPO_LABEL[campo] || campo}:{' '}
                          {min === max
                            ? formatarValor(campo, min)
                            : `${formatarValor(campo, min)} a ${formatarValor(campo, max)}`}
                        </span>
                      );
                    })}
                    {escolha.continuacao && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border text-sky-200 bg-sky-500/10 border-sky-500/25">
                        <Link2 className="w-3 h-3" />
                        Decisão com memória: volta em ~{escolha.continuacao.atrasoMeses}{' '}
                        {escolha.continuacao.atrasoMeses === 1 ? 'mês' : 'meses'}
                        {escolha.continuacao.quando === 'sucesso' && ' se der certo'}
                        {escolha.continuacao.quando === 'falha' && ' se der errado'}
                      </span>
                    )}
                    {escolha.risco && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border text-amber-200 bg-amber-500/10 border-amber-500/25">
                        <AlertTriangle className="w-3 h-3" />
                        Aposta: {Math.round(escolha.risco.probabilidadeSucesso * 100)}% de dar certo
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
            Os valores são estimativas para a sua divisão; em escolhas de aposta, o resultado
            final pode cair em qualquer ponto da faixa. A decisão fica registrada no histórico
            da escola e na imprensa do Carnaval.
          </p>
        </div>
      </div>
    </div>
  );
};
