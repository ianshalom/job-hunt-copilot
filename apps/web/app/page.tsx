'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from '@/lib/auth';
import { useAuthStore } from '@/stores/auth-store';

export default function HomePage() {
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">Job Hunt Copilot</h1>

      {status === 'loading' ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : user ? (
        <>
          <p className="text-muted-foreground">
            Logged in as {user.name} ({user.email})
          </p>
          <Button variant="outline" onClick={() => logout()}>
            Log out
          </Button>
        </>
      ) : (
        <>
          <p className="text-muted-foreground">
            Track your job applications and prepare for interviews.
          </p>
          <Button asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Create an account</Link>
          </Button>
        </>
      )}
    </main>
  );
}
