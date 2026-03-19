import { motion } from 'framer-motion';
import { Scale, Sparkles } from 'lucide-react';

export default function HeroCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-[28px] bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 p-6 text-white shadow-xl"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
            <Sparkles className="h-4 w-4" /> Daily momentum
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Weight Wave</h1>
          <p className="mt-3 max-w-md text-base text-white/85">
            Track your progress, spot trends, and celebrate the small wins that add up.
          </p>
        </div>
        <div className="hidden rounded-3xl bg-white/15 p-4 md:block">
          <Scale className="h-12 w-12" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ['Consistency beats intensity', 'Log once a day or a few times a week.'],
          ['Trend over noise', 'See your average instead of stressing over one weigh-in.'],
          ['Notes matter', 'Capture sleep, workouts, or meals alongside the number.'],
        ].map(([title, text], index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="rounded-2xl bg-white/12 p-4 backdrop-blur"
          >
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-white/80">{text}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
