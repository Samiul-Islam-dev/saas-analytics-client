import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import Brand from '../Brand.jsx';
import { ChartIcon, CloseIcon, GridIcon, LogoutIcon, ShieldIcon } from '../icons.jsx';

const baseLinks = [
  { id: 'overview', label: 'Overview', icon: GridIcon },
  { id: 'charts', label: 'Charts', icon: ChartIcon },
];

const adminLinks = [{ id: 'admin', label: 'Admin Audit', icon: ShieldIcon }];

function SidebarContent({ onNavigate, onClose, showClose }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [active, setActive] = useState('overview');

  const links = user?.role === 'admin' ? [...baseLinks, ...adminLinks] : baseLinks;

  const handleClick = (id) => {
    setActive(id);
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <Brand />
        {showClose && (
          <button type="button" onClick={onClose} aria-label="Close menu" className="text-slate-500">
            <CloseIcon />
          </button>
        )}
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {links.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => handleClick(id)}
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active === id
                ? 'bg-slate-100 text-slate-900 dark:bg-polar-border dark:text-white'
                : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-polar-border/50'
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon width="18" height="18" />
              {label}
            </span>
            {active === id && <span className="h-1.5 w-1.5 rounded-full bg-aurora" />}
          </a>
        ))}
      </nav>

      <div className="border-t border-frost-border pt-4 dark:border-polar-border">
        <div className="mb-3 px-1">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
        </div>
        <button type="button" onClick={() => dispatch(logout())} className="btn-ghost w-full">
          <LogoutIcon width="16" height="16" />
          Sign out
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-frost-border bg-frost-card dark:border-polar-border dark:bg-polar-card lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="fixed inset-y-0 left-0 z-50 w-64 border-r border-frost-border bg-frost-card dark:border-polar-border dark:bg-polar-card lg:hidden"
            >
              <SidebarContent showClose onClose={onClose} onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
