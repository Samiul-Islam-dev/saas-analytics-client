import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/themeSlice.js';
import { MoonIcon, SunIcon } from './icons.jsx';

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
      className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-frost-border text-slate-600 transition hover:bg-slate-100 dark:border-polar-border dark:text-slate-300 dark:hover:bg-polar-border/60"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mode}
          initial={{ y: -14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.18 }}
          className="flex"
        >
          {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
