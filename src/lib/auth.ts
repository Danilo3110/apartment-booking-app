import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { db } from './db';
import { SITE_URL } from './site';

export const auth = betterAuth({
  // Same address as the website, so on Vercel BETTER_AUTH_URL doesn't have to be set by hand.
  baseURL: process.env.BETTER_AUTH_URL ?? SITE_URL,
  database: prismaAdapter(db, { provider: 'postgresql' }),
  emailAndPassword: {
    enabled: true,
    // The owner is the only user, created with `npm run db:seed`. Nobody can sign up.
    disableSignUp: true,
  },
  // Lets Server Actions set the session cookie (sign in, sign out).
  plugins: [nextCookies()],
});
