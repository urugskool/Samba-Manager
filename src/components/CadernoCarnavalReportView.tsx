import React, { useState } from 'react';
import { ParadeEditorialReport, ParadeAlegoriaSnapshot } from '../types/alegoria3d';
import { Alegoria3DViewerModal } from './Alegoria3DViewerModal';
import { Box, BookOpen, Sparkles, Clock, Award, Eye } from 'lucide-react';

interface CadernoCarnavalReportViewProps {
  report: ParadeEditorialReport;
  compact?: boolean;
}

export const CadernoCarnavalReportView: React.FC<CadernoCarnavalReportViewProps> = ({
  report,
  compact = false
}) => {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const leadSnapshot: ParadeAlegoriaSnapshot | null = report.snapshots[0] || null;
  const secondarySnapshots: ParadeAlegoriaSnapshot[] = report.snapshots.slice(1);

  return (
    <div className="space-y-5">
      {/* Editorial Masthead — Estilo Caderno de Carnaval */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900/70">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-400">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Caderno de Carnaval · Edição Pós-Desfile</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-slate-400">
            <span>{report.divisionLabel}</span>
            <span>·</span>
            <span>{report.venueName || 'Marquês de Sapucaí'} {report.year}</span>
            <span>·</span>
            <span className="text-slate-200 font-bold">{report.atmosphereLabel}</span>
          </div>
        </div>

        {/* Hero 3D Photograph Plate */}
        {leadSnapshot && (
          <div className="relative border-b border-slate-800 bg-slate-950">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950 relative group">
              <img
                src={leadSnapshot.imageDataUrl}
                alt={leadSnapshot.caption}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setViewerIndex(0)}
                className="absolute bottom-3 right-3 px-3.5 py-2 rounded-xl bg-slate-950/90 hover:bg-amber-500 text-white hover:text-slate-950 border border-slate-700 hover:border-amber-400 text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Inspecionar em 3D Interativo</span>
              </button>
            </div>
            <div className="px-5 py-3 bg-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5 min-w-0">
                <div className="font-bold text-white">
                  {leadSnapshot.caption}
                </div>
                <div className="text-[11px] text-slate-400">
                  {leadSnapshot.archetypeLabel} · {leadSnapshot.sculpturesSummary}
                </div>
              </div>
              <div className="shrink-0 font-mono tabular-nums text-right">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Crítica Plástica
                </span>
                <span className="text-base font-black text-amber-300">
                  {leadSnapshot.plasticRating.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Editorial Two-Column Chronicle + Score Impact Box */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Editorial Column: Chronicle & Standout Moment */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1">
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                Crônica da Passarela · Enredo "{report.enredoTitle}"
              </div>
              <p className="text-sm text-slate-200 leading-relaxed first-letter:text-3xl first-letter:font-black first-letter:text-amber-400 first-letter:mr-1.5">
                {report.leadChronicle}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <div className="text-[10px] uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>Momento-Chave na Avenida</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed italic">
                "{report.standoutMoment}"
              </p>
            </div>

            {!compact && (
              <div className="text-xs text-slate-400 leading-relaxed space-y-1">
                <div className="font-bold text-slate-300">Análise do Conjunto Alegórico</div>
                <p>{report.plasticAnalysis}</p>
              </div>
            )}
          </div>

          {/* Right Editorial Column: Ficha Técnica & Impacto Oficial nas Notas */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Boletim Plástico Oficial</span>
                </span>
                <span className="text-[11px] font-mono tabular-nums text-slate-400">
                  {report.totalFloatsCount} alegorias
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 font-bold">
                    Termômetro Alegorias
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-lg font-black font-mono tabular-nums text-amber-300">
                      {report.alegoriasScoreEstimate.toFixed(1)}
                    </span>
                    <span
                      className={`text-[11px] font-mono tabular-nums font-bold ${
                        report.alegoriaBonusApplied >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {report.alegoriaBonusApplied >= 0
                        ? `+${report.alegoriaBonusApplied.toFixed(1)}`
                        : report.alegoriaBonusApplied.toFixed(1)}{' '}
                      pts
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 font-bold">
                    Leitura de Enredo
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-lg font-black font-mono tabular-nums text-sky-300">
                      {report.enredoScoreEstimate.toFixed(1)}
                    </span>
                    <span
                      className={`text-[11px] font-mono tabular-nums font-bold ${
                        report.enredoBonusApplied >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {report.enredoBonusApplied >= 0
                        ? `+${report.enredoBonusApplied.toFixed(1)}`
                        : report.enredoBonusApplied.toFixed(1)}{' '}
                      pts
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs pt-1 border-t border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Carnavalesco</span>
                  <span className="font-semibold text-white truncate">{report.carnavalesco}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Intérprete</span>
                  <span className="font-semibold text-white truncate">{report.interprete}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Cronômetro</span>
                  </span>
                  <span
                    className={`font-mono tabular-nums font-bold ${
                      report.timeStatus === 'regular' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {report.paradeTimeMinutes} min ({report.timeStatus === 'regular' ? 'Regular' : report.timeStatus === 'estouro' ? 'Estouro' : 'Abaixo'})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary 3D Float Gallery Strip */}
      {secondarySnapshots.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-300">
              Galeria Fotográfica 3D do Desfile ({report.snapshots.length} carros registrados)
            </span>
            <span className="text-[11px] text-slate-400">
              Clique em qualquer alegoria para abrir em 3D
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {secondarySnapshots.map((snap, idx) => {
              const globalIdx = idx + 1;
              return (
                <div
                  key={snap.id}
                  onClick={() => setViewerIndex(globalIdx)}
                  className="rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition overflow-hidden cursor-pointer group flex flex-col"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950 relative">
                    <img
                      src={snap.imageDataUrl}
                      alt={snap.caption}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-700 text-[11px] font-bold text-amber-300 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      <span>Ver 3D</span>
                    </div>
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-white truncate">
                          {snap.floatOrder}ª Alegoria · {snap.name}
                        </span>
                        <span className="text-xs font-mono tabular-nums font-black text-amber-300 shrink-0">
                          {snap.plasticRating.toFixed(1)}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {snap.sectorTitle} · {snap.archetypeLabel}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed pt-1 border-t border-slate-800/80">
                      {snap.criticVerdict}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive 3D Viewer Modal */}
      <Alegoria3DViewerModal
        isOpen={viewerIndex !== null}
        onClose={() => setViewerIndex(null)}
        blueprints={report.snapshots}
        initialIndex={viewerIndex ?? 0}
      />
    </div>
  );
};
