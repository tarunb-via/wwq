import { PrismaClient } from '@prisma/client';
import { subDays } from 'date-fns';

const prisma = new PrismaClient();

const entries = [
  { weight: 188.4, note: 'Started focusing on protein and daily walks.', loggedAt: subDays(new Date(), 28) },
  { weight: 187.6, note: 'Good sleep this week.', loggedAt: subDays(new Date(), 21) },
  { weight: 186.9, note: 'Added two strength sessions.', loggedAt: subDays(new Date(), 14) },
  { weight: 186.1, note: 'Weekend travel, still stayed consistent.', loggedAt: subDays(new Date(), 7) },
  { weight: 185.4, note: 'Hydration goal hit every day.', loggedAt: subDays(new Date(), 2) }
];

async function main() {
  const count = await prisma.weightEntry.count();
  if (count > 0) return;
  await prisma.weightEntry.createMany({ data: entries });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
