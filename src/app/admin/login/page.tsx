import type { Metadata } from 'next';
import LoginForm from '@/components/admin/LoginForm';
import Logo from '@/components/Logo';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage() {
  return (
    <main className="grid min-h-svh place-items-center px-5 py-12">
      <div className="grid w-full max-w-sm gap-6">
        <div className="flex justify-center">
          <Logo href="/sr" />
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
