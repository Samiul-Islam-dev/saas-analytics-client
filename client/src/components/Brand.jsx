export default function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-aurora text-polar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M5 18v-5M12 18V6M19 18v-8" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight">Pulse</span>
    </div>
  );
}
