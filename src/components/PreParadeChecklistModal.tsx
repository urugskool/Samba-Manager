import React, { useMemo } from 'react';
import {
  X,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  Wrench,
  Scale,
  Play
} from 'lucide-react';
import { School } from '../types/carnaval';
import { ParadeScriptService } from '../services/paradeScriptService';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { getOriginBadgeStyle } from './ParadeScriptReviewEditor';

interface PreParadeChecklistModalProps {
  school: School;
  onClose: () => void;
  onProceedToParade?: () => void;
}

export const PreParadeChecklistModal: React.FC<PreParadeChecklistModalProps> = ({
  school,
  onClose,
  onProceedToParade
}) => {
  const script = useMemo(
    () => ParadeScriptService.getOrGenerateParadeScript(school, school.division),
    [school]
  );

  const report = useMemo(
    () => ParadeScriptService.buildPreParadeChecklist(script, school),
    [script, school]
  );

  const schoolName = cleanSchoolName(school);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-950 flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase flex items-center gap-1">
                <ClipboardCheck className="w-3.5 h-3.5" />
                Conferência Pré-Desfile
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  report.isConfirmed
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {report.isConfirmed ? 'Roteiro Confirmado' : 'Roteiro em Rascunho'}
              </span>
              <span className="text-xs text-slate-400 font-mono">{report.divisionLabel}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              {schoolName} — Ordem de Apresentação na Avenida
            </h3>
            <p className="text-xs text-amber-300/90 italic">"{report.enredoTitle}"</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 text-xs">
          {/* Resumo do Barracão */}
          <div className="space-y-2.5">
            <h4 className="font-black text-white flex items-center gap-1.5 text-sm">
              <Wrench className="w-4 h-4 text-amber-400" />
              <span>Situação dos Elementos no Barracão</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Na Ordem do Desfile</span>
                <strong className="text-lg font-black text-white font-mono">{report.barracaoSummary.total}</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30">
                <span className="text-[10px] text-emerald-400 uppercase font-bold block">Concluídos</span>
                <strong className="text-lg font-black text-emerald-300 font-mono">
                  {report.barracaoSummary.concluido}
                </strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-sky-500/30">
                <span className="text-[10px] text-sky-400 uppercase font-bold block">Em Construção</span>
                <strong className="text-lg font-black text-sky-300 font-mono">
                  {report.barracaoSummary.em_construcao}
                </strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/30">
                <span className="text-[10px] text-amber-400 uppercase font-bold block">Planejados / Pendentes</span>
                <strong className="text-lg font-black text-amber-300 font-mono">
                  {report.barracaoSummary.planejado}
                </strong>
              </div>
            </div>

            {report.barracaoSummary.pendingElements.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/30 text-amber-200 text-[11px]">
                <strong>Itens ainda não concluídos no barracão ({report.barracaoSummary.pendingElements.length}):</strong>{' '}
                {report.barracaoSummary.pendingElements
                  .slice(0, 6)
                  .map((e) => `#${e.orderNumber} ${e.name}`)
                  .join(' • ')}
                {report.barracaoSummary.pendingElements.length > 6
                  ? ` (+${report.barracaoSummary.pendingElements.length - 6} outros)`
                  : ''}
              </div>
            )}
          </div>

          {/* Alertas de Regulamento e Consistência */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-black text-white flex items-center gap-1.5 text-sm">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>Regulamento ({report.divisionLabel})</span>
              </h4>
              {report.regulationAlerts.length === 0 ? (
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Nenhum alerta de limite ou item obrigatório detectado no roteiro.</span>
                </div>
              ) : (
                <div className="space-y-2">
                  {report.regulationAlerts.map((a) => (
                    <div
                      key={a.id}
                      className={`p-3 rounded-xl border space-y-0.5 ${
                        a.severity === 'error'
                          ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                          : 'bg-amber-950/25 border-amber-500/40 text-amber-200'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{a.title}</span>
                      </div>
                      <div className="text-[11px] opacity-85">{a.detail}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-white flex items-center gap-1.5 text-sm">
                <AlertTriangle className="w-4 h-4 text-sky-400" />
                <span>Ordem & Consistência</span>
              </h4>
              {report.consistencyAlerts.length === 0 ? (
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Ordem dos setores e descrições dos elementos consistentes.</span>
                </div>
              ) : (
                <div className="space-y-2">
                  {report.consistencyAlerts.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-xl bg-slate-950 border border-amber-500/35 text-slate-200 space-y-0.5"
                    >
                      <div className="font-bold text-amber-300">{a.title}</div>
                      <div className="text-[11px] text-slate-400">{a.detail}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sequência Completa de Setores e Elementos na Avenida */}
          <div className="space-y-3">
            <h4 className="font-black text-white flex items-center gap-1.5 text-sm">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Sequência Oficial de Apresentação ({report.orderedElements.length} elementos)</span>
            </h4>

            <div className="space-y-3">
              {report.sectors.map(({ sector, elements }) => (
                <div key={sector.sectorNumber} className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-black text-[11px] flex items-center justify-center">
                        {sector.sectorNumber}
                      </span>
                      <span className="font-black text-white">{sector.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {elements.length} elemento(s)
                    </span>
                  </div>

                  {elements.length === 0 ? (
                    <div className="text-[11px] text-slate-500 italic">Nenhum elemento ativo vinculado a este setor.</div>
                  ) : (
                    <div className="space-y-1.5">
                      {elements.map((el) => {
                        const prodStatus = el.barracaoProduction?.status || 'planejado';
                        const originBadge = getOriginBadgeStyle(el.sourceOrigin);
                        return (
                          <div
                            key={el.id}
                            className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                                <span className="font-mono font-black text-amber-400">#{el.orderNumber}</span>
                                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 font-bold">
                                  {el.categoryLabel}
                                </span>
                                <span className={`px-1.5 py-0.5 rounded font-bold ${originBadge.className}`}>
                                  {originBadge.label}
                                </span>
                                {el.isAllegoryOrTripod && (
                                  <span className="font-mono text-slate-400">
                                    Dimensões: {el.dimensions || 'A definir'}
                                  </span>
                                )}
                              </div>
                              <div className="font-bold text-white text-xs">{el.name}</div>
                              <div className="text-[11px] text-slate-400 line-clamp-1">
                                {el.description || el.defesaEnredo || 'Sem descrição narrativa.'}
                              </div>
                            </div>

                            <span
                              className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase shrink-0 self-start sm:self-center border ${
                                prodStatus === 'concluido'
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : prodStatus === 'em_construcao'
                                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              }`}
                            >
                              {prodStatus === 'concluido'
                                ? 'Concluído'
                                : prodStatus === 'em_construcao'
                                ? 'Em construção'
                                : 'Planejado'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Nota de limites técnicos */}
          <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <span>{report.noteOnSpatialLimits}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
          >
            Fechar Conferência
          </button>

          {onProceedToParade && (
            <button
              type="button"
              onClick={onProceedToParade}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:brightness-110 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Confirmar Ordem e Entrar na Avenida</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
