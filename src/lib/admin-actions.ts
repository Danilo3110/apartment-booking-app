'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { APIError } from 'better-auth/api';
import { isStatus, requireAdmin } from './admin';
import { auth } from './auth';
import { db } from './db';

// `email` is sent back so the form can show it again, the password never is.
export type SignInState = { error: string | null; email: string };

export async function signIn(_previous: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return { error: 'Enter your email and password.', email };

  try {
    // The nextCookies plugin (lib/auth.ts) sets the session cookie on this response.
    await auth.api.signInEmail({ body: { email, password }, headers: await headers() });
  } catch (error) {
    // Same message for a wrong email and a wrong password, so it doesn't reveal which accounts exist.
    if (error instanceof APIError) return { error: 'Wrong email or password.', email };
    throw error;
  }
  redirect('/admin');
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect('/admin/login');
}

// Server Actions can be called directly with a POST request, so this one checks the session too.
export async function updateInquiryStatus(id: number, formData: FormData) {
  await requireAdmin();
  const status = formData.get('status');
  if (!isStatus(status)) return;

  await db.inquiry.update({ where: { id }, data: { status } });
  revalidatePath('/admin', 'layout');
}
