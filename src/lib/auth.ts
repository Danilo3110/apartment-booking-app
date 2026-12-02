import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { db } from './db';

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  emailAndPassword: {
    enabled: true,
    // The owner is the only user, created with `npm run db:seed`. Nobody can sign up.
    disableSignUp: true,
  },
  // Lets Server Actions set the session cookie (sign in, sign out).
  plugins: [nextCookies()],
});
