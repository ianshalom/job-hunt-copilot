'use client';

import { useQuery } from '@tanstack/react-query';
import { getApplications } from '@/lib/applications';

export default function DashboardPage() {
  const { data, isPending, error } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplications,
  });

  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      {isPending ? (
        <p className="mt-2 text-muted-foreground">Loading applications...</p>
      ) : error ? (
        <p role="alert" className="mt-2 text-destructive">
          {error.message}
        </p>
      ) : (
        <p className="mt-2 text-muted-foreground">
          You have {data.length}{' '}
          {data.length === 1 ? 'application' : 'applications'}.
        </p>
      )}
    </main>
  );
}
