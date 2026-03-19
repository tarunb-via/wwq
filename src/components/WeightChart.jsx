import { motion } from 'framer-motion';

export default function WeightChart({ entries }) {
  if (!entries.length) {
    return <div className="rounded-3xl bg-white p-6 shadow-sm">No entries yet.</div>;
  }

  const weights = entries.map((entry) => entry.weight);
  const min = Math.min(...weights) - 1;
  const max = Math.max(...weights) + 1;
  const points = entries
    .map((entry, index) => {
      const x = (index / Math.max(entries.length - 1, 1)) * 100;
      const y = 100 - ((entry.weight - min) / (max - min || 1)) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-3xl bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-ink-700">Trend line</h2>
          <p className="text-sm text-slate-500">A simple view of your recent direction.</p>
        </div>
        <div className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">{entries.length} logs</div>
      </div>
      <div className="rounded-3xl bg-gradient-to-b from-brand-50 to-white p-4">
        <svg viewBox="0 0 100 100" className="h-56 w-full overflow-visible">
          {[0, 25, 50, 75, 100].map((line) => (
            <line key={line} x1="0" y1={line} x2="100" y2={line} stroke="#d8efff" strokeWidth="0.6" />
          ))}
          <polyline fill="none" stroke="#2497f5" strokeWidth="2.5" points={points} strokeLinecap="round" strokeLinejoin="round" />
          {entries.map((entry, index) => {
            const x = (index / Math.max(entries.length - 1, 1)) * 100;
            const y = 100 - ((entry.weight - min) / (max - min || 1)) * 100;
            return <circle key={entry.id} cx={x} cy={y} r="2.2" fill="#46a95f" />;
          })}
        </svg>
        <div className="mt-3 flex justify-between text-sm text-slate-500">
          <span>{entries[0]?.displayDate}</span>
          <span>{entries.at(-1)?.displayDate}</span>
        </div>
      </div>
    </motion.section>
  );
}
