import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, login } from '../store/authSlice.js';
import Brand from '../components/Brand.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { ShieldIcon, UserIcon } from '../components/icons.jsx';

const DEMO_ACCOUNTS = {
  admin: { email: 'admin@demo.com', password: '123456' },
  user: { email: 'user@demo.com', password: '123456' },
};

export default function LoginPage() {
  const dispatch = useDispatch();
  const { token, status, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  if (token) return <Navigate to="/dashboard" replace />;

  const handleChange = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login(form));
  };

  const loading = status === 'loading';

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Brand />
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Sign in to view your SaaS analytics dashboard.
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••"
                className="input"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-rose-500">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wide text-slate-400">
            <span className="h-px flex-1 bg-frost-border dark:bg-polar-border" />
            Demo accounts
            <span className="h-px flex-1 bg-frost-border dark:bg-polar-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setForm(DEMO_ACCOUNTS.admin)} className="btn-ghost">
              <ShieldIcon width="16" height="16" />
              Demo Admin
            </button>
            <button type="button" onClick={() => setForm(DEMO_ACCOUNTS.user)} className="btn-ghost">
              <UserIcon width="16" height="16" />
              Demo User
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
