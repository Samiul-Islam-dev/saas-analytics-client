export default function ChartCard({ title, subtitle, actions, children }) {
  return (
    <section className="card p-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function ChartSkeleton() {
  return <div className="h-72 animate-pulse rounded-xl bg-slate-100 dark:bg-polar-border/50" />;
}
