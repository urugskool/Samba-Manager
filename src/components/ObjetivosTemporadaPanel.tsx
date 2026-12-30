import React, { useState } from 'react';
import { School } from '../types/carnaval';
import { ObjetivoEstado } from '../types/objetivos';
import { ObjetivosService } from '../services/objetivosService';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Flag,
  Hammer,
  Music,
  Target,
  Trophy,
  Wallet,
  X
} from 'lucide-react';

interface ObjetivosTemporadaPanelProps {
  school: School;
  allSchools: School[];
  currentYear: number;
  /** Guia da primeira temporada (calculado no App a partir do save). */
  mostrarGuia: boolean;
  onDismissGuia?: () => void;
  onNavigateTab: (tab: string) => void;
}

const ESTADO_LABEL: Record<ObjetivoEstado, { texto: string; classe: string }> = {
  cumprido: { texto: 'Cumprido por enquanto', classe: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
  no_ritmo: { texto: 'No ritmo', classe: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
  em_andamento: { texto: 'Em andamento', classe: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
  em_risco: { texto: 'Em risco', classe: 'text-rose-300 border-rose-500/40 bg-rose-500/10' },
  aguardando_apuracao: { texto: 'Aguardando apuração', classe: 'text-slate-300 border-slate-600 bg-slate-800/60' }
};

const PASSOS_GUIA: { titulo: string; descricao: string; tab: string; icone: React.ReactNode }[] = [
  {
    titulo: 'Conheça a sua escola',
    descricao: 'Veja moral, caixa, barracão e ensaios aqui no painel — e as metas que a diretoria traçou para a temporada.',
    tab: 'dashboard',
    icone: <Compass className="w-4 h-4" />
  },
  {
    titulo: 'Defina o enredo no Barracão',
    descricao: 'Pesquise e anuncie o enredo, acompanhe alegorias e fantasias e cuide do progresso da produção.',
    tab: 'barracao',
    icone: <Hammer className="w-4 h-4" />
  },
  {
    titulo: 'Eleja o samba e ensaie',
    descricao: 'Disputa de samba-enredo na quadra, ensaios de rua e ensaio técnico sobem harmonia e evolução.',
    tab: 'ensaios',
    icone: <Music className="w-4 h-4" />
  },
  {
    titulo: 'Cuide das Finanças',
    descricao: 'Patrocínios, feijoada, bilheteria e a reserva de caixa dos objetivos passam pela Tesouraria.',
    tab: 'financas',
    icone: <Wallet className="w-4 h-4" />
  },
  {
    titulo: 'Avance o mês e decida',
    descricao: 'Ao avançar o mês surgem situações da temporada — crises e oportunidades com consequência real. Fevereiro é desfile e apuração.',
    tab: 'dashboard',
    icone: <Calendar className="w-4 h-4" />
  }
];

/**
 * Objetivos da temporada (G4): metas da diretoria com progresso honesto,
 * balanço da temporada anterior e, na primeira temporada, um guia curto e
 * dispensável dos próximos passos. Não bloqueia nada do jogo.
 */
export const ObjetivosTemporadaPanel: React.FC<ObjetivosTemporadaPanelProps> = ({
  school,
  allSchools,
  currentYear,
  mostrarGuia,
  onDismissGuia,
  onNavigateTab
}) => {
  const [aberto, setAberto] = useState(true);
  const state = ObjetivosService.normalizeState(school.objetivosTemporada);
  const stateVigente =
    state && state.ano === currentYear
      ? state
      : {
          ano: currentYear,
          objetivos: ObjetivosService.gerarObjetivos(school, allSchools, currentYear),
          balancoAnterior: state?.balancoAnterior ?? null
        };
  const progressos = ObjetivosService.progresso(school, allSchools, stateVigente);
  const balanco = stateVigente.balancoAnterior;

  return (
    <div className="space-y-4">
      {mostrarGuia && (
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-xl p-5 shadow space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Flag className="w-4 h-4" />
                <span>
                  Guia da primeira temporada
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                O caminho de março até a apuração de fevereiro, em cinco passos. Sem pressa: nada aqui trava o jogo.
              </p>
            </div>
            {onDismissGuia && (
              <button
                type="button"
                onClick={onDismissGuia}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer shrink-0"
                title="Dispensar o guia"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {PASSOS_GUIA.map((passo, idx) => (
              <button
                key={passo.titulo}
                type="button"
                onClick={() => onNavigateTab(passo.tab)}
                className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 hover:border-amber-500/50 text-left transition cursor-pointer space-y-1.5"
              >
                <span className="flex items-center gap-1.5 text-amber-300 text-xs font-bold">
                  {passo.icone}
                  {idx + 1}. {passo.titulo}
                </span>
                <span className="block text-[11px] text-slate-400 leading-relaxed">
                  {passo.descricao}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow">
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          className="w-full flex items-center justify-between text-amber-400 font-bold text-sm cursor-pointer"
          title="Ver os objetivos da temporada"
        >
          <span className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Objetivos da temporada {currentYear}
            <span className="text-[11px] font-semibold text-slate-400">
              metas da diretoria e da comunidade
            </span>
          </span>
          {aberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {aberto && (
          <div className="space-y-3 pt-4">
            {balanco && (
              <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/30 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-amber-300">
                  <Trophy className="w-3.5 h-3.5" />
                  Balanço de {balanco.ano}: {balanco.cumpridos} de {balanco.total} objetivos
                  {balanco.moralDelta !== 0 &&
                    ` • moral ${balanco.moralDelta > 0 ? '+' : ''}${balanco.moralDelta} nesta temporada`}
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">{balanco.texto}</p>
                <div className="space-y-0.5">
                  {balanco.resultados.map((r) => (
                    <p key={r.objetivoId} className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      {r.cumprido === true ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      ) : (
                        <X className="w-3 h-3 text-rose-400 shrink-0" />
                      )}
                      <span>
                        <strong className="text-slate-200">{r.titulo}</strong> — {r.detalhe}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {progressos.map(({ objetivo, percentual, estado, rotuloAtual, rotuloMeta }) => (
                <div
                  key={objetivo.id}
                  className="p-3.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-white">{objetivo.titulo}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border shrink-0 ${ESTADO_LABEL[estado].classe}`}
                    >
                      {ESTADO_LABEL[estado].texto}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{objetivo.descricao}</p>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        estado === 'em_risco'
                          ? 'bg-rose-500'
                          : estado === 'cumprido' || estado === 'no_ritmo'
                            ? 'bg-emerald-500'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${percentual}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] tabular-nums">
                    <span className="text-slate-300">{rotuloAtual}</span>
                    <span className="text-amber-300 font-semibold">{rotuloMeta}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-500">
              A posição é projeção pela força atual das concorrentes — quem decide é a apuração de
              fevereiro. O balanço final entra no portal de notícias e mexe um pouco na moral da
              temporada seguinte.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
