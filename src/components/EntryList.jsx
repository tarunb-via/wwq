import { motion } from 'framer-motion';
import { NotebookPen } from 'lucide-react';

export default function EntryList({ entries }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-3xl bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-blush-100 p-3 text-rose-500">
          <NotebookPen className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink-700">Recent entries</h2>
          <p className="text-sm text-slate-500">Your latest notes and weigh-ins.</p>
        </div>
      </div>
      <div className="space-y-3">
        {entries.slice().reverse().map((entry, index) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-2xl bg-slate-50 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-ink-700">{entry.weight.toFixed(1)} lb</p>
                <p className="text-sm text-slate-500">{entry.displayDate}</p>
              </div>
              {entry.note ? <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500">Note saved</span> : null}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{entry.note || 'No note for this entry.'}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
