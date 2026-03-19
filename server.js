import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { subDays } from 'date-fns';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/weights', async (req, res) => {
  try {
    const entries = await prisma.weightEntry.findMany({ orderBy: { loggedAt: 'asc' } });
    res.json(entries);
  } catch (error) {
    console.error('Failed to fetch weights', error.message);
    res.status(500).json({ error: 'Unable to load weight entries.' });
  }
});

app.post('/api/weights', async (req, res) => {
  try {
    const { weight, note, loggedAt } = req.body;
    if (!weight || Number.isNaN(Number(weight))) {
      return res.status(400).json({ error: 'Weight is required.' });
    }

    const entry = await prisma.weightEntry.create({
      data: {
        weight: Number(weight),
        note: note?.trim() || null,
        loggedAt: loggedAt ? new Date(loggedAt) : new Date(),
      },
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Failed to create weight entry', error.message);
    res.status(500).json({ error: 'Unable to save weight entry.' });
  }
});

app.get('/api/summary', async (req, res) => {
  try {
    const entries = await prisma.weightEntry.findMany({ orderBy: { loggedAt: 'asc' } });
    if (!entries.length) {
      return res.json({ current: null, change: 0, weeklyAverage: 0, streak: 0 });
    }

    const current = entries.at(-1).weight;
    const change = Number((current - entries[0].weight).toFixed(1));
    const recent = entries.filter((entry) => entry.loggedAt >= subDays(new Date(), 7));
    const weeklyAverage = recent.length
      ? Number((recent.reduce((sum, entry) => sum + entry.weight, 0) / recent.length).toFixed(1))
      : current;

    let streak = 1;
    for (let i = entries.length - 1; i > 0; i -= 1) {
      const diff = Math.abs(entries[i].loggedAt - entries[i - 1].loggedAt) / (1000 * 60 * 60 * 24);
      if (diff <= 8) streak += 1;
      else break;
    }

    res.json({ current, change, weeklyAverage, streak });
  } catch (error) {
    console.error('Failed to build summary', error.message);
    res.status(500).json({ error: 'Unable to load summary.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening on port 3001');
});
