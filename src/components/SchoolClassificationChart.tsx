import React, { useMemo, useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  ReferenceLine,
  Brush
} from 'recharts';
import { TrendingUp, TrendingDown, Trophy, LineChart as LineChartIcon } from 'lucide-react';
import type { School, YearHistory } from '../types/carnaval';
import {
  buildSchoolTrajectorySeries,
  DIVISION_META_BY_ID,
  ORDERED_TRAJECTORY_DIVISIONS,
  SchoolTrajectoryPoint,
  TrajectoryDivisionId
} from '../services/schoolTrajectoryService';

interface SchoolClassificationChartProps {
  school: School;
  allSchools: School[];
  history?: YearHistory[];
}

type PeriodFilter = 'all' | 'sambodromo' | 'last20' | 'last10';

interface ChartRow {
  year: number;
  point: SchoolTrajectoryPoint;
  yValue: number;
  promoA: number | null;
  promoB: number | null;
  relegA: number | null;
  relegB: number | null;
}

const BAND_HEIGHT = 100;
const BAND_TOP_PAD = 15;
const BAND_BOTTOM_PAD = 15;
const BAND_INNER_SPAN = BAND_HEIGHT - BAND_TOP_PAD - BAND_BOTTOM_PAD;

const CustomTooltip: React.FC<{
  active?: boolean;
  payload?: Array<{ payload?: ChartRow }>;
}> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row?.point) return null;

  const p = row.point;
  const divMeta = DIVISION_META_BY_ID[p.division];
  const hasRealEnredo =
    Boolean(p.enredo) &&
    p.enredo!.trim().toLowerCase() !== 'sem enredo registrado' &&
    p.enredo!.trim().toLowerCase() !== 'enredo não registrado';

  return (
    <div className="bg-slate-950/95 border border-slate-700/90 rounded-xl px-3.5 py-3 shadow-2xl max-w-[300px] space-y-2 backdrop-blur-md">
      {/* Cabeçalho Ano + Divisão */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-1.5">
        <span className="font-mono font-black text-white text-sm tabular-nums">
          Carnaval {p.year}
        </span>
        <span className={`text-xs font-bold ${divMeta.textClass}`}>
          {p.divisionLabel}
        </span>
      </div>

      {/* Classificação e Pontuação */}
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-sm font-extrabold text-white tabular-nums">
          {p.rank > 0 ? `${p.rank}º Lugar` : p.isHorsConcours ? 'Hors-Concours' : 'Sem classificação'}
          {p.rank > 0 && p.totalInDivision > 1 && (
            <span className="text-[11px] font-normal text-slate-400 ml-1">
              de {p.totalInDivision}
            </span>
          )}
        </div>
        {typeof p.totalScore === 'number' && p.totalScore > 0 && (
          <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
            {p.totalScore.toFixed(1)} pts
          </span>
        )}
      </div>

      {/* Sinalização explícita de movimento (cor + ícone + texto) */}
      {p.movement === 'promoted' && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
          <TrendingUp className="w-3.5 h-3.5 shrink-0" />
          <span>
            Subiu de grupo
            {p.movementTargetLabel ? ` → ${p.movementTargetLabel}` : ''}
          </span>
        </div>
      )}

      {p.movement === 'relegated' && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
          <TrendingDown className="w-3.5 h-3.5 shrink-0" />
          <span>
            Rebaixamento
            {p.movementTargetLabel ? ` → ${p.movementTargetLabel}` : ''}
          </span>
        </div>
      )}

      {p.isChampion && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
          <Trophy className="w-3.5 h-3.5 shrink-0" />
          <span>Campeã ({p.divisionShortLabel})</span>
        </div>
      )}

      {!p.isChampion && p.isVice && p.movement === 'stayed' && (
        <div className="text-xs font-semibold text-slate-300">
          Vice-Campeã ({p.divisionShortLabel})
        </div>
      )}

      {/* Enredo */}
      {hasRealEnredo && (
        <div className="text-[11px] text-slate-300 italic leading-snug pt-1 border-t border-slate-800/80">
          &ldquo;{p.enredo}&rdquo;
        </div>
      )}

      {/* Nota oficial complementar */}
      {p.statusDescription && (
        <div className="text-[11px] text-slate-400 leading-snug">
          {p.statusDescription}
        </div>
      )}
    </div>
  );
};

export const SchoolClassificationChart: React.FC<SchoolClassificationChartProps> = ({
  school,
  allSchools,
  history = []
}) => {
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [divisionMode, setDivisionMode] = useState<'all' | TrajectoryDivisionId>('all');

  const trajectory = useMemo(
    () => buildSchoolTrajectorySeries(school, allSchools, history),
    [school, allSchools, history]
  );

  // Ao trocar de escola, redefine filtros para o modo geral caso a divisão filtrada não exista na nova escola
  useEffect(() => {
    setDivisionMode('all');
    setPeriodFilter('all');
  }, [school.id]);

  // Pontos filtrados por período e por divisão
  const filteredPoints = useMemo(() => {
    if (trajectory.points.length === 0) return [];
    const latestYear = trajectory.lastYear || 2026;

    return trajectory.points.filter((p) => {
      if (divisionMode !== 'all' && p.division !== divisionMode) return false;
      if (periodFilter === 'sambodromo' && p.year < 1984) return false;
      if (periodFilter === 'last20' && p.year < latestYear - 19) return false;
      if (periodFilter === 'last10' && p.year < latestYear - 9) return false;
      return true;
    });
  }, [trajectory, divisionMode, periodFilter]);

  // Divisões exibidas no eixo Y (faixas empilhadas da mais alta à mais baixa)
  const displayedDivisions = useMemo<TrajectoryDivisionId[]>(() => {
    if (divisionMode !== 'all') return [divisionMode];
    if (filteredPoints.length === 0) return trajectory.divisionsPresent;

    const tiers = filteredPoints.map((p) => p.divisionTier);
    const minTier = Math.min(...tiers);
    const maxTier = Math.max(...tiers);

    return ORDERED_TRAJECTORY_DIVISIONS.filter((d) => {
      const t = DIVISION_META_BY_ID[d].tier;
      return t >= minTier && t <= maxTier;
    });
  }, [divisionMode, filteredPoints, trajectory.divisionsPresent]);

  const isMultiDivisionMode = displayedDivisions.length > 1;

  // Máximo de colocações por divisão dentro do conjunto visível (para normalização precisa)
  const maxRankByDivision = useMemo(() => {
    const map: Record<TrajectoryDivisionId, number> = {
      especial: 14,
      ouro: 16,
      prata: 16,
      bronze: 16,
      avaliacao: 16,
      grupo_e: 16
    };

    filteredPoints.forEach((p) => {
      const ceiling = Math.max(p.totalInDivision || 12, p.rank || 1);
      if (ceiling > map[p.division]) {
        map[p.division] = ceiling;
      }
    });

    // Ajusta limites mais limpos no modo de divisão única
    if (!isMultiDivisionMode && displayedDivisions.length === 1) {
      const onlyDiv = displayedDivisions[0];
      const maxSeen = filteredPoints.reduce(
        (acc, p) => Math.max(acc, p.rank > 0 ? p.rank : p.totalInDivision),
        10
      );
      map[onlyDiv] = Math.max(10, maxSeen);
    }

    return map;
  }, [filteredPoints, isMultiDivisionMode, displayedDivisions]);

  // Constrói as linhas do Recharts com canais alternados para segmentos verdes (acesso) e vermelhos (rebaixamento)
  const chartData = useMemo<ChartRow[]>(() => {
    if (filteredPoints.length === 0) return [];

    const bandIndexMap = new Map<TrajectoryDivisionId, number>();
    displayedDivisions.forEach((div, idx) => bandIndexMap.set(div, idx));

    const computeY = (p: SchoolTrajectoryPoint): number => {
      if (!isMultiDivisionMode) {
        const maxRank = maxRankByDivision[p.division];
        return p.rank > 0 ? p.rank : maxRank;
      }
      const bandIdx = bandIndexMap.get(p.division) ?? 0;
      const maxRank = Math.max(2, maxRankByDivision[p.division]);
      const effectiveRank = p.rank > 0 ? Math.min(p.rank, maxRank) : maxRank;
      const ratio = (effectiveRank - 1) / Math.max(1, maxRank - 1);
      return Number((bandIdx * BAND_HEIGHT + BAND_TOP_PAD + ratio * BAND_INNER_SPAN).toFixed(2));
    };

    const rows: ChartRow[] = filteredPoints.map((point) => ({
      year: point.year,
      point,
      yValue: computeY(point),
      promoA: null,
      promoB: null,
      relegA: null,
      relegB: null
    }));

    // Preenche segmentos coloridos de transição entre ano[i] -> ano[i+1] usando canais alternados (A/B)
    // para garantir que transições não-adjacentes nunca se conectem indevidamente.
    let promoToggle = 0;
    let relegToggle = 0;

    for (let i = 0; i < rows.length - 1; i++) {
      const curr = rows[i];
      const next = rows[i + 1];
      const gap = next.year - curr.year;
      const isCloseEnough = gap <= 3;

      if (!isCloseEnough) continue;

      if (curr.point.movement === 'promoted') {
        if (promoToggle % 2 === 0) {
          curr.promoA = curr.yValue;
          next.promoA = next.yValue;
        } else {
          curr.promoB = curr.yValue;
          next.promoB = next.yValue;
        }
        promoToggle++;
      } else if (curr.point.movement === 'relegated') {
        if (relegToggle % 2 === 0) {
          curr.relegA = curr.yValue;
          next.relegA = next.yValue;
        } else {
          curr.relegB = curr.yValue;
          next.relegB = next.yValue;
        }
        relegToggle++;
      }
    }

    return rows;
  }, [filteredPoints, displayedDivisions, isMultiDivisionMode, maxRankByDivision]);

  // Configuração de domínio e ticks do eixo Y
  const yAxisConfig = useMemo(() => {
    if (!isMultiDivisionMode) {
      const onlyDiv = displayedDivisions[0] || 'especial';
      const maxRank = maxRankByDivision[onlyDiv] || 14;
      const step = maxRank <= 12 ? 2 : maxRank <= 20 ? 3 : 5;
      const ticks: number[] = [1];
      for (let v = step; v < maxRank; v += step) {
        if (v !== 1) ticks.push(v);
      }
      if (ticks[ticks.length - 1] !== maxRank) ticks.push(maxRank);
      return {
        domain: [1, maxRank] as [number, number],
        ticks
      };
    }

    const ticks: number[] = [];
    displayedDivisions.forEach((_, idx) => {
      ticks.push(idx * BAND_HEIGHT + BAND_TOP_PAD); // 1º da faixa
      ticks.push(idx * BAND_HEIGHT + BAND_HEIGHT / 2); // Nome da divisão
      ticks.push(idx * BAND_HEIGHT + BAND_HEIGHT - BAND_BOTTOM_PAD); // Base da faixa
    });

    return {
      domain: [0, displayedDivisions.length * BAND_HEIGHT] as [number, number],
      ticks
    };
  }, [isMultiDivisionMode, displayedDivisions, maxRankByDivision]);

  // Resumo filtrado para métricas e linha de acessos/rebaixamentos
  const visibleSummary = useMemo(() => {
    const promotions = filteredPoints.filter((p) => p.movement === 'promoted');
    const relegations = filteredPoints.filter((p) => p.movement === 'relegated');
    const titles = filteredPoints.filter((p) => p.isChampion);
    return {
      count: filteredPoints.length,
      promotions,
      relegations,
      titles,
      startYear: filteredPoints[0]?.year ?? null,
      endYear: filteredPoints[filteredPoints.length - 1]?.year ?? null
    };
  }, [filteredPoints]);

  // Verifica quais filtros de período fazem sentido para esta escola
  const availablePeriods = useMemo(() => {
    const minYr = trajectory.firstYear ?? 2026;
    const maxYr = trajectory.lastYear ?? 2026;
    const span = maxYr - minYr;
    const items: { id: PeriodFilter; label: string }[] = [{ id: 'all', label: 'Completo' }];
    if (minYr < 1984 && maxYr >= 1984) {
      items.push({ id: 'sambodromo', label: '1984+' });
    }
    if (span >= 20) {
      items.push({ id: 'last20', label: '20 anos' });
    }
    if (span >= 10) {
      items.push({ id: 'last10', label: '10 anos' });
    }
    return items;
  }, [trajectory.firstYear, trajectory.lastYear]);

  // Altura adaptativa conforme quantidade de faixas de divisão
  const chartHeight = useMemo(() => {
    if (!isMultiDivisionMode) return 320;
    const count = displayedDivisions.length;
    if (count === 2) return 360;
    if (count === 3) return 420;
    if (count === 4) return 470;
    return 520;
  }, [isMultiDivisionMode, displayedDivisions.length]);

  const isDense = chartData.length > 42;

  // Renderizador customizado do eixo Y para destacar claramente cada divisão separada
  const renderCustomYAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const val = Number(payload?.value);

    if (!isMultiDivisionMode) {
      return (
        <text
          x={x - 8}
          y={y + 4}
          textAnchor="end"
          fill={val === 1 ? '#fbbf24' : '#94a3b8'}
          fontSize={11}
          fontWeight={val === 1 ? 700 : 500}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        >
          {val}º
        </text>
      );
    }

    const bandIdx = Math.min(
      displayedDivisions.length - 1,
      Math.max(0, Math.floor(val / BAND_HEIGHT))
    );
    const localOffset = val - bandIdx * BAND_HEIGHT;
    const divId = displayedDivisions[bandIdx];
    const meta = DIVISION_META_BY_ID[divId];
    const maxRank = maxRankByDivision[divId];

    // Centro da faixa: nome da divisão
    if (Math.abs(localOffset - BAND_HEIGHT / 2) < 4) {
      return (
        <text
          x={x - 8}
          y={y + 4}
          textAnchor="end"
          fill={meta.accentColor}
          fontSize={11}
          fontWeight={700}
        >
          {meta.shortLabel}
        </text>
      );
    }

    // Topo da faixa: 1º lugar
    if (Math.abs(localOffset - BAND_TOP_PAD) < 4) {
      return (
        <text
          x={x - 8}
          y={y + 3}
          textAnchor="end"
          fill="#cbd5e1"
          fontSize={10}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        >
          1º
        </text>
      );
    }

    // Base da faixa: última posição aproximada
    return (
      <text
        x={x - 8}
        y={y + 3}
        textAnchor="end"
        fill="#64748b"
        fontSize={10}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
      >
        {maxRank}º
      </text>
    );
  };

  // Renderizador customizado dos pontos com verde para acesso, vermelho para rebaixamento e dourado para título
  const renderCustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (typeof cx !== 'number' || typeof cy !== 'number' || !payload?.point) return null;

    const p: SchoolTrajectoryPoint = payload.point;
    const divMeta = DIVISION_META_BY_ID[p.division];

    if (p.movement === 'promoted') {
      const r = isDense ? 4.5 : 5.5;
      return (
        <g key={`dot-${p.year}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r + 2.5}
            fill="rgba(34, 197, 94, 0.22)"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#22c55e"
            stroke={p.isChampion ? '#fde047' : '#ecfdf5'}
            strokeWidth={p.isChampion ? 2 : 1.5}
          />
          <path
            d={`M ${cx} ${cy - r - 6.5} L ${cx - 3.2} ${cy - r - 2} L ${cx + 3.2} ${cy - r - 2} Z`}
            fill="#4ade80"
          />
        </g>
      );
    }

    if (p.movement === 'relegated') {
      const r = isDense ? 4.5 : 5.5;
      return (
        <g key={`dot-${p.year}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r + 2.5}
            fill="rgba(239, 68, 68, 0.22)"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#ef4444"
            stroke="#fef2f2"
            strokeWidth={1.5}
          />
          <path
            d={`M ${cx} ${cy + r + 6.5} L ${cx - 3.2} ${cy + r + 2} L ${cx + 3.2} ${cy + r + 2} Z`}
            fill="#f87171"
          />
        </g>
      );
    }

    if (p.isChampion) {
      const r = isDense ? 3.8 : 4.8;
      return (
        <g key={`dot-${p.year}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r + 2}
            fill="rgba(245, 158, 11, 0.2)"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#f59e0b"
            stroke="#fef3c7"
            strokeWidth={1.3}
          />
        </g>
      );
    }

    return (
      <circle
        key={`dot-${p.year}`}
        cx={cx}
        cy={cy}
        r={isDense ? 2.4 : 3.4}
        fill={divMeta.accentColor}
        stroke="#0f172a"
        strokeWidth={1}
      />
    );
  };

  // Ponto ativo no hover
  const renderActiveDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (typeof cx !== 'number' || typeof cy !== 'number' || !payload?.point) return null;
    const p: SchoolTrajectoryPoint = payload.point;

    const fill =
      p.movement === 'promoted'
        ? '#22c55e'
        : p.movement === 'relegated'
        ? '#ef4444'
        : p.isChampion
        ? '#f59e0b'
        : DIVISION_META_BY_ID[p.division].accentColor;

    return (
      <g>
        <circle cx={cx} cy={cy} r={10} fill={fill} fillOpacity={0.22} />
        <circle cx={cx} cy={cy} r={6} fill={fill} stroke="#ffffff" strokeWidth={2} />
      </g>
    );
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
      {/* Cabeçalho + Filtros interativos */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-3 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <LineChartIcon className="w-5 h-5 text-amber-400 shrink-0" />
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Evolução das Classificações por Divisão
            </h3>
          </div>
          {visibleSummary.count > 0 ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400 tabular-nums">
              <span>
                {visibleSummary.startYear === visibleSummary.endYear
                  ? `Carnaval ${visibleSummary.startYear}`
                  : `${visibleSummary.startYear}–${visibleSummary.endYear}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {visibleSummary.count} {visibleSummary.count === 1 ? 'desfile' : 'desfiles'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400 font-semibold">
                {visibleSummary.promotions.length}{' '}
                {visibleSummary.promotions.length === 1 ? 'acesso' : 'acessos'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-rose-400 font-semibold">
                {visibleSummary.relegations.length}{' '}
                {visibleSummary.relegations.length === 1 ? 'rebaixamento' : 'rebaixamentos'}
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Trajetória histórica de colocações, acessos e rebaixamentos por divisão.
            </p>
          )}
        </div>

        {/* Controles de Divisão e Período */}
        {trajectory.points.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {trajectory.divisionsPresent.length > 1 && (
              <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setDivisionMode('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    divisionMode === 'all'
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Todas as Divisões
                </button>
                {trajectory.divisionsPresent.map((divId) => {
                  const meta = DIVISION_META_BY_ID[divId];
                  const active = divisionMode === divId;
                  return (
                    <button
                      key={divId}
                      type="button"
                      onClick={() => setDivisionMode(divId)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-slate-800 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className={active ? meta.textClass : ''}>{meta.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {availablePeriods.length > 1 && (
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                {availablePeriods.map((period) => (
                  <button
                    key={period.id}
                    type="button"
                    onClick={() => setPeriodFilter(period.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                      periodFilter === period.id
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {period.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Estado vazio ou gráfico Recharts */}
      {chartData.length === 0 ? (
        <div className="py-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-300">
            Nenhuma classificação registrada para este recorte.
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {trajectory.points.length === 0
              ? 'Ainda não há classificações históricas catalogadas para esta agremiação. Os resultados disputados no modo carreira aparecerão automaticamente aqui.'
              : 'Ajuste o filtro de divisão ou período acima para visualizar os carnavais catalogados.'}
          </p>
          {trajectory.points.length > 0 && (periodFilter !== 'all' || divisionMode !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setPeriodFilter('all');
                setDivisionMode('all');
              }}
              className="mt-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition cursor-pointer"
            >
              Ver Histórico Completo
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Gráfico Interativo Recharts */}
          <div className="w-full" style={{ height: chartHeight }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 16,
                  right: 20,
                  left: isMultiDivisionMode ? 18 : 4,
                  bottom: chartData.length > 26 ? 12 : 6
                }}
              >
                <CartesianGrid
                  stroke="#1e293b"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                {/* Faixas visuais separando cada divisão */}
                {isMultiDivisionMode ? (
                  displayedDivisions.map((divId, idx) => {
                    const meta = DIVISION_META_BY_ID[divId];
                    const yStart = idx * BAND_HEIGHT;
                    const yEnd = (idx + 1) * BAND_HEIGHT;
                    return (
                      <React.Fragment key={divId}>
                        <ReferenceArea
                          y1={yStart}
                          y2={yEnd}
                          fill={meta.bandFill}
                          fillOpacity={1}
                          ifOverflow="extendDomain"
                        />
                        {idx > 0 && (
                          <ReferenceLine
                            y={yStart}
                            stroke="#334155"
                            strokeWidth={1.5}
                            strokeDasharray="5 4"
                          />
                        )}
                      </React.Fragment>
                    );
                  })
                ) : (
                  <ReferenceArea
                    y1={1}
                    y2={yAxisConfig.domain[1]}
                    fill={DIVISION_META_BY_ID[displayedDivisions[0] || 'especial'].bandFill}
                    fillOpacity={0.65}
                  />
                )}

                <XAxis
                  dataKey="year"
                  stroke="#64748b"
                  tick={{
                    fill: '#94a3b8',
                    fontSize: 11,
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
                  }}
                  tickMargin={8}
                  minTickGap={24}
                />

                <YAxis
                  reversed
                  domain={yAxisConfig.domain}
                  ticks={yAxisConfig.ticks}
                  tick={renderCustomYAxisTick}
                  width={isMultiDivisionMode ? 76 : 40}
                  axisLine={{ stroke: '#334155' }}
                  tickLine={false}
                />

                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4' }}
                />

                {/* Linha base de evolução */}
                <Line
                  type="monotone"
                  dataKey="yValue"
                  stroke="#cbd5e1"
                  strokeOpacity={0.78}
                  strokeWidth={2}
                  dot={renderCustomDot}
                  activeDot={renderActiveDot}
                  isAnimationActive={false}
                  connectNulls={false}
                />

                {/* Segmentos destacados em VERDE quando a escola subiu de grupo */}
                <Line
                  type="monotone"
                  dataKey="promoA"
                  stroke="#22c55e"
                  strokeWidth={3.25}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                  tooltipType="none"
                />
                <Line
                  type="monotone"
                  dataKey="promoB"
                  stroke="#22c55e"
                  strokeWidth={3.25}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                  tooltipType="none"
                />

                {/* Segmentos destacados em VERMELHO quando a escola foi rebaixada */}
                <Line
                  type="monotone"
                  dataKey="relegA"
                  stroke="#ef4444"
                  strokeWidth={3.25}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                  tooltipType="none"
                />
                <Line
                  type="monotone"
                  dataKey="relegB"
                  stroke="#ef4444"
                  strokeWidth={3.25}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                  tooltipType="none"
                />

                {/* Zoom interativo de janela temporal para históricos extensos */}
                {chartData.length > 26 && (
                  <Brush
                    dataKey="year"
                    height={22}
                    stroke="#475569"
                    fill="#020617"
                    travellerWidth={10}
                    tickFormatter={(v) => String(v)}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Legenda limpa + Resumo de Acessos e Rebaixamentos */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Subiu de grupo (Acesso)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>Rebaixamento</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Campeã da divisão</span>
                </span>
              </div>

              {isMultiDivisionMode && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                  {displayedDivisions.map((divId) => {
                    const meta = DIVISION_META_BY_ID[divId];
                    return (
                      <span key={divId} className={`font-semibold ${meta.textClass}`}>
                        {meta.shortLabel}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            {(visibleSummary.promotions.length > 0 || visibleSummary.relegations.length > 0) && (
              <div className="space-y-1.5 text-xs pt-1">
                {visibleSummary.promotions.length > 0 && (
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-relaxed">
                    <span className="font-bold text-emerald-400 shrink-0">
                      Acessos ({visibleSummary.promotions.length}):
                    </span>
                    <span className="text-slate-300 font-mono text-[11px] tabular-nums">
                      {visibleSummary.promotions
                        .map((p) =>
                          p.movementTargetLabel
                            ? `${p.year} (${p.divisionShortLabel} → ${p.movementTargetLabel.replace('Grupo ', '').replace('Série ', '')})`
                            : `${p.year} (${p.divisionShortLabel})`
                        )
                        .join(' · ')}
                    </span>
                  </div>
                )}

                {visibleSummary.relegations.length > 0 && (
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-relaxed">
                    <span className="font-bold text-rose-400 shrink-0">
                      Rebaixamentos ({visibleSummary.relegations.length}):
                    </span>
                    <span className="text-slate-300 font-mono text-[11px] tabular-nums">
                      {visibleSummary.relegations
                        .map((p) =>
                          p.movementTargetLabel
                            ? `${p.year} (${p.divisionShortLabel} → ${p.movementTargetLabel.replace('Grupo ', '').replace('Série ', '')})`
                            : `${p.year} (${p.divisionShortLabel})`
                        )
                        .join(' · ')}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
