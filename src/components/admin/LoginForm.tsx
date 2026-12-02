'use client';

import { useActionState } from 'react';
import { LoaderCircle, LogIn } from 'lucide-react';
import { signIn, type SignInState } from '@/lib/admin-actions';
import { card, input, primaryButton } from './styles';

const INITIAL_STATE: SignInState = { error: null, email: '' };

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, INITIAL_STATE);

  return (
    <form action={formAction} className={`${card} grid gap-4 shadow-soft`}>
      <div>
        <h1 className="text-[1.7rem]">Sign in</h1>
        <p className="mt-1 text-[0.92rem] text-muted">Inquiries and bookings for Apartman Breza.</p>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-[0.88rem] font-bold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          className={input}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-[0.88rem] font-bold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={input}
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-xl bg-[#fbe9e4] px-4 py-3 text-[0.92rem] font-semibold text-danger"
        >
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className={`${primaryButton} w-full`}>
        {pending ? (
          <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />
        ) : (
          <LogIn size={18} aria-hidden="true" />
        )}
        Sign in
      </button>
    </form>
  );
}
