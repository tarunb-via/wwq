import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle } from 'lucide-react';

export default function EntryForm({ onSubmit, saving }) {
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');
  const [loggedAt, setLoggedAt] = useState(new Date().toISOString().slice(0, 10));

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({ weight, note, loggedAt });
    setWeight('');
    setNote('');
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-accent-100 p-3 text-accent-700">
          <PlusCircle className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink-700">Log a weigh-in</h2>
          <p className="text-sm text-slate-500">Keep it quick and easy.</p>
        </div>
      </div>
      <div className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-500">Weight (lb)</span>
          <input value={weight} onChange={(e) => setWeight(e.target.value)} type="number" step="0.1" required className="min-h-[44px] w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-400" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-500">Date</span>
          <input value={loggedAt} onChange={(e) => setLoggedAt(e.target.value)} type="date" className="min-h-[44px] w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-400" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink-500">Note</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows="3" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-400" placeholder="Optional: sleep, workout, meals, stress..." />
        </label>
        <button type="submit" disabled={saving} className="min-h-[48px] w-full rounded-2xl bg-ink-700 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60">
          {saving ? 'Saving...' : 'Save entry'}
        </button>
      </div>
    </motion.form>
  );
}
