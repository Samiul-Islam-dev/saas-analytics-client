import { motion } from 'framer-motion';
import AnimatedNumber from './AnimatedNumber.jsx';
import { ArrowDownIcon, ArrowUpIcon } from './icons.jsx';

function DeltaChip({ change, invertTrend }) {
  if (change === null || change === undefined) {
    return <span className="text-xs text-slate-400">No prior period</span>;
  }

  const isFlat = change === 0;
  const isGood = invertTrend ? change < 0 : change > 0;
  const tone = isFlat
    ? 'bg-slate-500/10 text-slate-500 dark:text-slate-400'
    : isGood
      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400';
  const Arrow = change < 0 ? ArrowDownIcon : ArrowUpIcon;

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${tone}`}>
      {!isFlat && <Arrow width="12" height="12" strokeWidth="2.4" />}
      {Math.abs(change).toFixed(1)}%
    </span>
  );
}

export default function KpiCard({ label, value, change, format, invertTrend, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className="card p-5"
    >
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight">
        <AnimatedNumber value={value} format={format} />
      </p>
      <div className="mt-3 flex items-center gap-2">
        <DeltaChip change={change} invertTrend={invertTrend} />
        {change !== null && change !== undefined && (
          <span className="text-xs text-slate-400">vs previous period</span>
        )}
      </div>
    </motion.div>
  );
}

export function KpiSkeleton() {
  return (
    <div className="card animate-pulse p-5">
      <div className="h-3 w-24 rounded bg-slate-200 dark:bg-polar-border" />
      <div className="mt-4 h-8 w-32 rounded bg-slate-200 dark:bg-polar-border" />
      <div className="mt-4 h-4 w-20 rounded bg-slate-200 dark:bg-polar-border" />
    </div>
  );
}
