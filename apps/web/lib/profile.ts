import {
  updateProfileSchema,
  type UpdateProfileInput,
} from '@job-hunt-copilot/shared';
import { z } from 'zod';
import { apiFetch } from '@/lib/api';

export interface Profile {
  userId: string;
  headline: string;
  summary: string;
  skills: string[];
}

export const profileFormSchema = z
  .object({
    headline: z.string(),
    summary: z.string(),
    skills: z.array(z.object({ value: z.string() })),
  })
  .transform((form): UpdateProfileInput => ({
    ...form,
    skills: form.skills.map((skill) => skill.value),
  }))
  .pipe(updateProfileSchema);

export type ProfileFormValues = z.input<typeof profileFormSchema>;

export function toFormValues(profile: Profile): ProfileFormValues {
  return {
    headline: profile.headline,
    summary: profile.summary,
    skills: profile.skills.map((value) => ({ value })),
  };
}

export function getProfile(): Promise<Profile> {
  return apiFetch<Profile>('/profile');
}

export function updateProfile(input: UpdateProfileInput): Promise<Profile> {
  return apiFetch<Profile>('/profile', { method: 'PATCH', body: input });
}
