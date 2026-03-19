import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function SummaryCard({ label, value, hint, positive }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl bg-white p-5 shadow-sm"
    >
      <p className="text-sm font-medium text-ink-500">{label}</p>
      <p className="mt-3 text-3xl font-bold tracking-tight text-ink-700">{value}</p>
      <p className={clsx('mt-2 text-sm', positive ? 'text-accent-600' : 'text-rose-500')}>{hint}</p>
    </motion.div>
  );
}
