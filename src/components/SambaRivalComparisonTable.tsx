import React from 'react';
import { RivalQuesitoComparisonRow } from '../services/customSambaService';

interface SambaRivalComparisonTableProps {
  rows: RivalQuesitoComparisonRow[];
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

const fmtDelta = (val: number): string => {
  const r = Math.round(val * 10) / 10;
  return r > 0 ? `+${r.toFixed(1)}` : r.toFixed(1);
};

const deltaTone = (val: number): string => {
  if (val > 0.05) return 'text-emerald-400';
  if (val < -0.05) return 'text-rose-400';
  return 'text-slate-400';
};

export const SambaRivalComparisonTable: React.FC<SambaRivalComparisonTableProps> = ({
  rows,
  title = 'Tabela Comparativa Quesito a Quesito vs Rivais da Divisão',
  subtitle,
  compact = false
}) => {
  return (
    <div className="rounded-xl bg-slate-950/85 border border-slate-800 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-black text-white">{title}</div>
          {subtitle && <div className="text-[11px] text-slate-400 mt-0.5">{subtitle}</div>}
        </div>
        <div className="text-[11px] font-mono tabular-nums text-slate-500">
          Base + Samba + Alusivo
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse font-mono tabular-nums">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] uppercase tracking-wider text-slate-500">
              <th className={compact ? 'py-2 px-3' : 'py-2.5 px-4'}>Quesito</th>
              <th className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>Sua Escola</th>
              <th className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>Méd. Rivais</th>
              <th className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>vs Média</th>
              <th className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>Líder Divisão</th>
              <th className={`${compact ? 'py-2 px-3' : 'py-2.5 px-4'} text-right`}>Rank</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-xs">
            {rows.map((row) => {
              const isTotal = row.quesitoId === 'total';
              const totalBonus = Math.round((row.sambaDelta + row.alusivoDelta) * 10) / 10;

              return (
                <tr
                  key={row.quesitoId}
                  className={isTotal ? 'bg-slate-900/90 font-bold' : 'hover:bg-slate-900/40'}
                >
                  <td className={`${compact ? 'py-2 px-3' : 'py-2.5 px-4'} font-sans`}>
                    <div className={isTotal ? 'text-white font-black' : 'text-slate-200 font-semibold'}>
                      {row.label}
                    </div>
                    {!isTotal && (row.sambaDelta !== 0 || row.alusivoDelta !== 0) && (
                      <div className="text-[10px] font-mono text-slate-500">
                        Base {row.schoolBase}
                        {row.sambaDelta !== 0 && (
                          <span className={deltaTone(row.sambaDelta)}>
                            {' '}· Samba {fmtDelta(row.sambaDelta)}
                          </span>
                        )}
                        {row.alusivoDelta !== 0 && (
                          <span className={deltaTone(row.alusivoDelta)}>
                            {' '}· Alusivo {fmtDelta(row.alusivoDelta)}
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  <td className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>
                    <div className="text-white font-black">{row.schoolEffective.toFixed(1)}</div>
                    {isTotal && totalBonus !== 0 && (
                      <div className={`text-[10px] ${deltaTone(totalBonus)}`}>
                        {fmtDelta(totalBonus)} impacto
                      </div>
                    )}
                  </td>

                  <td className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right text-slate-400`}>
                    {row.rivalAvg.toFixed(1)}
                  </td>

                  <td className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right font-bold ${deltaTone(row.diffVsAvg)}`}>
                    {fmtDelta(row.diffVsAvg)}
                  </td>

                  <td className={`${compact ? 'py-2 px-2.5' : 'py-2.5 px-3'} text-right`}>
                    <div className="text-slate-300 truncate max-w-[140px] ml-auto font-sans text-[11px]">
                      {row.leaderName}
                    </div>
                    <div className="text-[11px]">
                      <span className="text-slate-400">{row.leaderScore.toFixed(1)}</span>{' '}
                      <span className={deltaTone(row.diffVsLeader)}>
                        ({fmtDelta(row.diffVsLeader)})
                      </span>
                    </div>
                  </td>

                  <td className={`${compact ? 'py-2 px-3' : 'py-2.5 px-4'} text-right`}>
                    <span
                      className={`font-black ${
                        row.projectedRank === 1
                          ? 'text-amber-400'
                          : row.projectedRank <= 3
                          ? 'text-emerald-400'
                          : 'text-slate-300'
                      }`}
                    >
                      {row.projectedRank}º
                    </span>
                    <span className="text-slate-500 text-[10px]">/{row.totalSchools}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
