import { formatShortDate } from '../../utils/format.js';

export default function ChartTooltip({ active, payload, label, formatter, name }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-frost-border bg-frost-card px-3 py-2 shadow-lg dark:border-polar-border dark:bg-polar-card">
      <p className="text-xs text-slate-500 dark:text-slate-400">{formatShortDate(label)}</p>
      <p className="mt-0.5 text-sm font-semibold">
        {name}: <span className="tabular-nums">{formatter(payload[0].value)}</span>
      </p>
    </div>
  );
}
