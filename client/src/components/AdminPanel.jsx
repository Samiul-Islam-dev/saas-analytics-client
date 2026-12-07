import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DownloadIcon, ShieldIcon } from './icons.jsx';
import { downloadCsv } from '../utils/csv.js';
import { formatCurrency, formatNumber, formatPercent, formatShortDate } from '../utils/format.js';

const CSV_COLUMNS = [
  { label: 'Date', value: (row) => row.date },
  { label: 'MRR', value: (row) => row.mrr },
  { label: 'Active Users', value: (row) => row.activeUsers },
  { label: 'Churn Rate (%)', value: (row) => row.churnRate },
  { label: 'Conversion (%)', value: (row) => row.conversion },
];

const average = (rows, key) =>
  rows.length ? rows.reduce((sum, row) => sum + row[key], 0) / rows.length : 0;

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-frost-border px-4 py-3 dark:border-polar-border">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

export default function AdminPanel({ rows, range }) {
  const audit = useMemo(() => {
    const avgChurn = average(rows, 'churnRate');
    const avgConversion = average(rows, 'conversion');
    const flagged = (row) => row.churnRate > avgChurn * 1.25 || row.conversion < avgConversion * 0.75;

    return {
      avgChurn,
      entries: rows.map((row) => ({ ...row, flagged: flagged(row) })),
    };
  }, [rows]);

  const flaggedCount = audit.entries.filter((entry) => entry.flagged).length;
  const recent = [...audit.entries].reverse().slice(0, 10);

  const handleExport = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`analytics-${range}-${stamp}.csv`, rows, CSV_COLUMNS);
  };

  return (
    <motion.section
      id="admin"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card scroll-mt-24 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-polar-border dark:text-slate-300">
            <ShieldIcon width="18" height="18" />
          </span>
          <div>
            <h2 className="text-base font-semibold">Admin Audit &amp; CSV Export</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Days with churn 25% above the range average or conversion 25% below it are flagged for review.
            </p>
          </div>
        </div>
        <button type="button" onClick={handleExport} disabled={!rows.length} className="btn-primary">
          <DownloadIcon width="16" height="16" />
          Export CSV
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Stat label="Days audited" value={rows.length} />
        <Stat label="Flagged days" value={flaggedCount} />
        <Stat label="Average daily churn" value={formatPercent(audit.avgChurn)} />
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-frost-border text-xs uppercase tracking-wide text-slate-500 dark:border-polar-border dark:text-slate-400">
              <th className="py-2.5 pr-4 font-semibold">Date</th>
              <th className="py-2.5 pr-4 font-semibold">MRR</th>
              <th className="py-2.5 pr-4 font-semibold">Active users</th>
              <th className="py-2.5 pr-4 font-semibold">Churn</th>
              <th className="py-2.5 pr-4 font-semibold">Conversion</th>
              <th className="py-2.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((entry) => (
              <tr
                key={entry.date}
                className="border-b border-frost-border/70 last:border-0 dark:border-polar-border/70"
              >
                <td className="py-2.5 pr-4 font-medium">{formatShortDate(entry.date)}</td>
                <td className="py-2.5 pr-4 tabular-nums">{formatCurrency(entry.mrr)}</td>
                <td className="py-2.5 pr-4 tabular-nums">{formatNumber(entry.activeUsers)}</td>
                <td className="py-2.5 pr-4 tabular-nums">{formatPercent(entry.churnRate)}</td>
                <td className="py-2.5 pr-4 tabular-nums">{formatPercent(entry.conversion)}</td>
                <td className="py-2.5">
                  {entry.flagged ? (
                    <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Review
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-aurora" />
                      Normal
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!recent.length && (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">No rows in this range.</p>
        )}
      </div>
    </motion.section>
  );
}
