import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Activity, AlertCircle, RefreshCcw } from 'lucide-react';
import HeroCard from './components/HeroCard';
import SummaryCard from './components/SummaryCard';
import WeightChart from './components/WeightChart';
import EntryForm from './components/EntryForm';
import EntryList from './components/EntryList';

const formatEntries = (entries) =>
  entries.map((entry) => ({
    ...entry,
    loggedAt: new Date(entry.loggedAt),
    displayDate: format(new Date(entry.loggedAt), 'MMM d'),
  }));

export default function App() {
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [entriesResponse, summaryResponse] = await Promise.all([
        axios.get('/api/weights'),
        axios.get('/api/summary'),
      ]);
      setEntries(formatEntries(entriesResponse.data));
      setSummary(summaryResponse.data);
    } catch (err) {
      setError('Could not load your tracker right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (payload) => {
    try {
      setSaving(true);
      setError('');
      await axios.post('/api/weights', payload);
      await loadData();
    } catch (err) {
      setError('Your entry could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const summaryCards = useMemo(() => {
    if (!summary) return [];
    return [
      {
        label: 'Current weight',
        value: summary.current ? `${summary.current.toFixed(1)} lb` : '--',
        hint: 'Latest logged weigh-in',
        positive: true,
      },
      {
        label: 'Change since first log',
        value: `${summary.change > 0 ? '+' : ''}${summary.change.toFixed(1)} lb`,
        hint: summary.change <= 0 ? 'Moving in your target direction' : 'Up from your starting point',
        positive: summary.change <= 0,
      },
      {
        label: '7-day average',
        value: `${summary.weeklyAverage.toFixed(1)} lb`,
        hint: `Logging streak: ${summary.streak} entries`,
        positive: true,
      },
    ];
  }, [summary]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(36,151,245,0.12),_transparent_35%),linear-gradient(180deg,_#f8fbff_0%,_#f8fafc_100%)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:px-6 md:py-10">
        <HeroCard />

        {loading ? (
          <section className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 text-ink-500">
              <Activity className="h-5 w-5 animate-pulse" />
              <p className="text-base">Loading your progress...</p>
            </div>
          </section>
        ) : error ? (
          <section className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-rose-500">
                <AlertCircle className="h-5 w-5" />
                <p className="text-base font-medium">{error}</p>
              </div>
              <button onClick={loadData} className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-ink-700 px-5 py-3 text-white">
                <RefreshCcw className="h-4 w-4" /> Retry
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="grid gap-4 md:grid-cols-3">
              {summaryCards.map((card) => (
                <SummaryCard key={card.label} {...card} />
              ))}
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
              <WeightChart entries={entries} />
              <EntryForm onSubmit={handleSubmit} saving={saving} />
            </section>

            <EntryList entries={entries} />
          </>
        )}
      </div>
    </main>
  );
}
