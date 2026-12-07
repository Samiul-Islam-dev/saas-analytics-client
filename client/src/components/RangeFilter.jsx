import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { setRange } from '../store/analyticsSlice.js';

const RANGES = ['7d', '30d', '90d'];

export default function RangeFilter() {
  const dispatch = useDispatch();
  const range = useSelector((state) => state.analytics.range);

  return (
    <div className="inline-flex rounded-xl border border-frost-border bg-slate-200/50 p-1 dark:border-polar-border dark:bg-polar-card">
      {RANGES.map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => dispatch(setRange(value))}
          className={`relative rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
            range === value
              ? 'text-slate-900 dark:text-white'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          {range === value && (
            <motion.span
              layoutId="range-pill"
              transition={{ type: 'spring', stiffness: 500, damping: 36 }}
              className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-polar-border"
            />
          )}
          <span className="relative">{value}</span>
        </button>
      ))}
    </div>
  );
}
