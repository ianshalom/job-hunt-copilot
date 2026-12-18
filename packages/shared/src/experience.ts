import { z } from 'zod';

const dateField = z.iso.date('Use the format YYYY-MM-DD').pipe(z.coerce.date());

const experienceFields = z.object({
  company: z.string().trim().min(1, 'Company is required').max(100),
  role: z.string().trim().min(1, 'Role is required').max(100),
  startDate: dateField,
  endDate: dateField.nullable().optional(),
  bullets: z
    .array(z.string().trim().min(1, 'Bullet cannot be empty').max(300))
    .max(10, 'Too many bullets')
    .optional(),
});

const endsAfterStart = (data: { startDate?: Date; endDate?: Date | null }) =>
  !data.startDate || !data.endDate || data.endDate >= data.startDate;

const dateOrderError = {
  message: 'End date cannot be before start date',
  path: ['endDate'],
};

export const createExperienceSchema = experienceFields.refine(
  endsAfterStart,
  dateOrderError,
);

export const updateExperienceSchema = experienceFields
  .partial()
  .refine(endsAfterStart, dateOrderError);

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
