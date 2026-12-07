import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartCard, { ChartSkeleton } from './ChartCard.jsx';
import ChartTooltip from './ChartTooltip.jsx';
import useChartTheme from '../../hooks/useChartTheme.js';
import { formatCompact, formatNumber, formatPercent, formatShortDate } from '../../utils/format.js';

const AURORA = '#3DF5A6';

const METRICS = [
  { key: 'activeUsers', label: 'Active users', format: formatNumber, tick: formatCompact },
  { key: 'churnRate', label: 'Churn', format: formatPercent, tick: (v) => `${v}%` },
  { key: 'conversion', label: 'Conversion', format: formatPercent, tick: (v) => `${v}%` },
];

export default function MetricBarChart({ data, loading }) {
  const theme = useChartTheme();
  const [metricKey, setMetricKey] = useState('activeUsers');
  const metric = METRICS.find((item) => item.key === metricKey);

  const tabs = (
    <div className="inline-flex rounded-lg border border-frost-border p-0.5 dark:border-polar-border">
      {METRICS.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => setMetricKey(item.key)}
          className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
            metricKey === item.key
              ? 'bg-slate-200 text-slate-900 dark:bg-polar-border dark:text-white'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  return (
    <ChartCard title="User Metrics" subtitle="Daily values, latest day highlighted" actions={tabs}>
      {loading ? (
        <ChartSkeleton />
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
                tickFormatter={metric.tick}
                tick={{ fill: theme.tick, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={52}
              />
              <Tooltip
                cursor={{ fill: theme.cursor }}
                content={<ChartTooltip name={metric.label} formatter={metric.format} />}
              />
              <Bar dataKey={metric.key} radius={[4, 4, 0, 0]} maxBarSize={28}>
                {data.map((entry, index) => (
                  <Cell key={entry.date} fill={index === data.length - 1 ? AURORA : theme.bar} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  );
}
