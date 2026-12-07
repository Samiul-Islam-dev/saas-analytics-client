import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartCard, { ChartSkeleton } from './ChartCard.jsx';
import ChartTooltip from './ChartTooltip.jsx';
import useChartTheme from '../../hooks/useChartTheme.js';
import { formatCompact, formatCurrency, formatShortDate } from '../../utils/format.js';

const AURORA = '#3DF5A6';

export default function MrrAreaChart({ data, loading }) {
  const theme = useChartTheme();

  return (
    <ChartCard title="Monthly Recurring Revenue" subtitle="Daily MRR across the selected range">
      {loading ? (
        <ChartSkeleton />
      ) : (
        <div className="glow-line h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={AURORA} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={AURORA} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.grid} />
              <XAxis
                dataKey="date"
                tickFormatter={formatShortDate}
                tick={{ fill: theme.tick, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                minTickGap={28}
              />
              <YAxis
                tickFormatter={(value) => `৳${formatCompact(value)}`}
                tick={{ fill: theme.tick, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={60}
                domain={[(min) => Math.floor(min * 0.97), (max) => Math.ceil(max * 1.02)]}
              />
              <Tooltip
                cursor={{ stroke: theme.grid }}
                content={<ChartTooltip name="MRR" formatter={formatCurrency} />}
              />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke={AURORA}
                strokeWidth={2.5}
                fill="url(#mrrFill)"
                activeDot={{ r: 5, fill: AURORA, stroke: theme.dotStroke, strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  );
}
