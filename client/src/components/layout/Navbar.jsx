import { useSelector } from 'react-redux';
import ThemeToggle from '../ThemeToggle.jsx';
import { MenuIcon, ShieldIcon, UserIcon } from '../icons.jsx';
import { formatTime } from '../../utils/format.js';

function LiveIndicator({ updatedAt }) {
  return (
    <div className="hidden items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:flex">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora" />
      </span>
      <span>Live{updatedAt ? ` · ${formatTime(updatedAt)}` : ''}</span>
    </div>
  );
}

export default function Navbar({ onMenu }) {
  const user = useSelector((state) => state.auth.user);
  const generatedAt = useSelector((state) => state.analytics.data?.generatedAt);
  const isAdmin = user?.role === 'admin';
  const isPro = user?.plan === 'pro';

  return (
    <header className="sticky top-0 z-20 border-b border-frost-border bg-frost/80 backdrop-blur dark:border-polar-border dark:bg-polar/80">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-frost-border text-slate-600 dark:border-polar-border dark:text-slate-300 lg:hidden"
        >
          <MenuIcon />
        </button>

        <div className="hidden lg:block">
          <LiveIndicator updatedAt={generatedAt} />
        </div>

        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5 rounded-full border border-frost-border px-2.5 py-1 text-xs font-semibold capitalize text-slate-600 dark:border-polar-border dark:text-slate-300">
            {isAdmin ? <ShieldIcon width="13" height="13" /> : <UserIcon width="13" height="13" />}
            {user?.role}
          </span>

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${
              isPro
                ? 'bg-aurora text-polar'
                : 'bg-slate-200 text-slate-600 dark:bg-polar-border dark:text-slate-300'
            }`}
          >
            {user?.plan}
          </span>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
