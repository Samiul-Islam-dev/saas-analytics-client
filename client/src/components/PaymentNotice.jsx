import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { refreshUser } from '../store/authSlice.js';
import { CloseIcon } from './icons.jsx';

const MESSAGES = {
  success: 'Payment confirmed. Your account is now on the Pro plan.',
  failed: 'Payment failed. You have not been charged.',
  cancelled: 'Payment cancelled. Your plan has not changed.',
};

export default function PaymentNotice() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const [notice, setNotice] = useState(null);
  const status = params.get('payment');

  useEffect(() => {
    if (!status || !MESSAGES[status]) return;
    setNotice(status);
    setParams({}, { replace: true });
    if (status === 'success') dispatch(refreshUser());
  }, [status, dispatch, setParams]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), 8000);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          role="status"
          className="card flex items-center justify-between gap-3 px-4 py-3"
        >
          <p className="flex items-center gap-2.5 text-sm font-medium">
            <span
              className={`h-2 w-2 rounded-full ${notice === 'success' ? 'bg-aurora' : 'bg-rose-500'}`}
            />
            {MESSAGES[notice]}
          </p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <CloseIcon width="16" height="16" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
