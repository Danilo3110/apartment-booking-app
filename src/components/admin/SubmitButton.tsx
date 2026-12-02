'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { LoaderCircle } from 'lucide-react';

type Props = {
  className: string;
  children: ReactNode;
};

// useFormStatus reads the state of the <form> around it, so a server-rendered form
// gets a "saving" state without becoming a Client Component itself.
export default function SubmitButton({ className, children }: Props) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={className}>
      {pending && <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  );
}
