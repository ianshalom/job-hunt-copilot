import { z } from 'zod';

export const updateProfileSchema = z.object({
  headline: z.string().trim().max(120, 'Headline is too long').optional(),
  summary: z.string().trim().max(2000, 'Summary is too long').optional(),
  skills: z
    .array(z.string().trim().min(1, 'Skill cannot be empty').max(50))
    .max(50, 'Too many skills')
    .optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
