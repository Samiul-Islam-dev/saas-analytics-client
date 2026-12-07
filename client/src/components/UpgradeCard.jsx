import { motion } from 'framer-motion';
import UpgradeButton from './UpgradeButton.jsx';

export default function UpgradeCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h2 className="text-base font-semibold">You&apos;re on the Free plan</h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Upgrade to Pro to unlock the full analytics suite. Payments are processed securely by SSLCommerz.
        </p>
      </div>
      <UpgradeButton />
    </motion.section>
  );
}
