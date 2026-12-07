import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import KpiCard, { KpiSkeleton } from '../components/KpiCard.jsx';
import RangeFilter from '../components/RangeFilter.jsx';
import MrrAreaChart from '../components/charts/MrrAreaChart.jsx';
import MetricBarChart from '../components/charts/MetricBarChart.jsx';
import AdminPanel from '../components/AdminPanel.jsx';
import UpgradeCard from '../components/UpgradeCard.jsx';
import PaymentNotice from '../components/PaymentNotice.jsx';
import { fetchAnalytics } from '../store/analyticsSlice.js';
import { refreshUser } from '../store/authSlice.js';
import { formatCurrency, formatNumber, formatPercent } from '../utils/format.js';

const REFRESH_INTERVAL_MS = 30000;

const KPI_CONFIG = [
  { key: 'mrr', label: 'Monthly Recurring Revenue', format: formatCurrency },
  { key: 'activeUsers', label: 'Active Users', format: formatNumber },
  { key: 'churnRate', label: 'Churn Rate', format: formatPercent, invertTrend: true },
  { key: 'conversion', label: 'Conversion', format: formatPercent },
];

export default function DashboardPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { range, data, status, fetching, error } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchAnalytics(range));
    const timer = setInterval(() => dispatch(fetchAnalytics(range)), REFRESH_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [dispatch, range]);

  const loading = !data && status !== 'failed';
  const chart = data?.chart ?? [];
  const kpis = data?.kpis;

  return (
    <DashboardLayout>
      <PaymentNotice />

      <section id="overview" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Welcome back, {user?.name}. Here&apos;s how your product is performing.
            </p>
          </div>
          <RangeFilter />
        </div>
      </section>

      {user?.plan === 'free' && <UpgradeCard />}

      {status === 'failed' && (
        <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
          <p className="text-sm text-rose-500">{error}</p>
          <button type="button" onClick={() => dispatch(fetchAnalytics(range))} className="btn-ghost">
            Retry
          </button>
        </div>
      )}

      <div className={`space-y-8 transition-opacity duration-300 ${fetching && data ? 'opacity-60' : 'opacity-100'}`}>
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {loading && KPI_CONFIG.map((item) => <KpiSkeleton key={item.key} />)}
          {kpis &&
            KPI_CONFIG.map((item, index) => (
              <KpiCard
                key={item.key}
                index={index}
                label={item.label}
                value={kpis[item.key].value}
                change={kpis[item.key].change}
                format={item.format}
                invertTrend={item.invertTrend}
              />
            ))}
          {data && !kpis && (
            <p className="card col-span-full p-5 text-sm text-slate-500 dark:text-slate-400">
              No metrics found for this range. Run the seed script to generate sample data.
            </p>
          )}
        </section>

        <section id="charts" className="grid scroll-mt-24 gap-4 lg:grid-cols-2">
          <MrrAreaChart data={chart} loading={loading} />
          <MetricBarChart data={chart} loading={loading} />
        </section>
      </div>

      {user?.role === 'admin' && <AdminPanel rows={chart} range={range} />}
    </DashboardLayout>
  );
}
