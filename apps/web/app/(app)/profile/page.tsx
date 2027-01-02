'use client';

import { useQuery } from '@tanstack/react-query';
import { ProfileForm } from '@/components/profile-form';
import { getProfile } from '@/lib/profile';

export default function ProfilePage() {
  const { data, isPending, error } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  });

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">Profile</h1>
      {isPending && <p className="text-muted-foreground">Loading profile...</p>}
      {error && (
        <p role="alert" className="text-destructive">
          {error.message}
        </p>
      )}
      {data && <ProfileForm profile={data} />}
    </main>
  );
}
