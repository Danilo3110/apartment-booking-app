// `npm run db:seed`: creates the admin account from .env and adds demo inquiries.
import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { PrismaPg } from '@prisma/adapter-pg';
import { hashPassword } from 'better-auth/crypto';
import { PrismaClient } from '../src/generated/prisma/client';
import type { InquiryStatus } from '../src/generated/prisma/enums';
import { addDays, estimateStay, toIsoDate } from '../src/utils/stay';

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function seedAdmin() {
  const { ADMIN_NAME = 'Owner', ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in .env first.');
  }

  const user = await db.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { name: ADMIN_NAME },
    create: { id: randomUUID(), name: ADMIN_NAME, email: ADMIN_EMAIL, emailVerified: true },
  });

  // Better Auth keeps the password hash on a "credential" account linked to the user,
  // the same way its own sign-up does.
  const password = await hashPassword(ADMIN_PASSWORD);
  const account = await db.account.findFirst({
    where: { userId: user.id, providerId: 'credential' },
  });
  if (account) {
    await db.account.update({ where: { id: account.id }, data: { password } });
  } else {
    await db.account.create({
      data: {
        id: randomUUID(),
        accountId: user.id,
        providerId: 'credential',
        userId: user.id,
        password,
      },
    });
  }
  console.log(`Admin account ready: ${ADMIN_EMAIL}`);
}

type DemoInquiry = {
  name: string;
  guests: number;
  language: 'sr' | 'en';
  status: InquiryStatus;
  receivedDaysAgo: number;
  arrivalInDays: number;
  nights: number;
  phone?: string;
  message?: string;
};

const DEMO_INQUIRIES: DemoInquiry[] = [
  {
    name: 'Jelena Marković',
    guests: 2,
    language: 'sr',
    status: 'NEW',
    receivedDaysAgo: 0,
    arrivalInDays: 12,
    nights: 3,
    message: 'Da li je moguć raniji dolazak, oko podneva?',
  },
  {
    name: 'Lukas Weber',
    guests: 4,
    language: 'en',
    status: 'NEW',
    receivedDaysAgo: 1,
    arrivalInDays: 45,
    nights: 7,
    message: 'We are two families with small kids. Is there a baby cot?',
  },
  {
    name: 'Milica Jovanović',
    guests: 3,
    language: 'sr',
    status: 'NEW',
    receivedDaysAgo: 2,
    arrivalInDays: 20,
    nights: 2,
    phone: '+381 64 111 2233',
  },
  {
    name: 'Nikola Petrović',
    guests: 2,
    language: 'sr',
    status: 'ANSWERED',
    receivedDaysAgo: 4,
    arrivalInDays: 30,
    nights: 4,
  },
  {
    name: 'Sarah Collins',
    guests: 2,
    language: 'en',
    status: 'ANSWERED',
    receivedDaysAgo: 6,
    arrivalInDays: 60,
    nights: 5,
    message: 'Is the terrace covered? We hope to work from there.',
  },
  {
    name: 'Marko i Ivana Ilić',
    guests: 2,
    language: 'sr',
    status: 'ANSWERED',
    receivedDaysAgo: 9,
    arrivalInDays: 25,
    nights: 3,
    message: 'Dolazimo sa psom (mali, 6 kg).',
  },
  {
    name: 'Stefan Đorđević',
    guests: 4,
    language: 'sr',
    status: 'CONFIRMED',
    receivedDaysAgo: 12,
    arrivalInDays: 18,
    nights: 5,
    phone: '+381 63 555 0101',
  },
  {
    name: 'Anna Kowalska',
    guests: 3,
    language: 'en',
    status: 'CONFIRMED',
    receivedDaysAgo: 15,
    arrivalInDays: 35,
    nights: 4,
  },
  {
    name: 'Dragana Stojanović',
    guests: 2,
    language: 'sr',
    status: 'CONFIRMED',
    receivedDaysAgo: 21,
    arrivalInDays: 8,
    nights: 2,
  },
  {
    name: 'Tomás García',
    guests: 2,
    language: 'en',
    status: 'CONFIRMED',
    receivedDaysAgo: 28,
    arrivalInDays: 70,
    nights: 6,
    message: 'Honeymoon trip, any restaurant tips are welcome!',
  },
];

// Demo addresses end in @example.org, so running the seed again doesn't add them twice.
const DEMO_DOMAIN = '@example.org';

function demoEmail(name: string) {
  const ascii = name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'dj').toLowerCase();
  return `${ascii
    .split(' ')
    .filter((word) => word !== 'i')
    .join('.')}${DEMO_DOMAIN}`;
}

async function seedInquiries() {
  const existing = await db.inquiry.count({ where: { email: { endsWith: DEMO_DOMAIN } } });
  if (existing > 0) {
    console.log('Demo inquiries already exist, skipping.');
    return;
  }

  const today = toIsoDate(new Date());
  const DAY_MS = 24 * 60 * 60 * 1000;

  await db.inquiry.createMany({
    data: DEMO_INQUIRIES.map((demo) => {
      const arrival = addDays(today, demo.arrivalInDays);
      const departure = addDays(arrival, demo.nights);
      return {
        name: demo.name,
        email: demoEmail(demo.name),
        phone: demo.phone ?? null,
        arrival: new Date(arrival),
        departure: new Date(departure),
        guests: demo.guests,
        message: demo.message ?? null,
        estimatedPrice: estimateStay(arrival, departure)?.total ?? 0,
        language: demo.language,
        status: demo.status,
        createdAt: new Date(Date.now() - demo.receivedDaysAgo * DAY_MS - 3 * 60 * 60 * 1000),
      };
    }),
  });
  console.log(`Added ${DEMO_INQUIRIES.length} demo inquiries.`);
}

seedAdmin()
  .then(seedInquiries)
  .finally(() => db.$disconnect());
