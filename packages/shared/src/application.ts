import { z } from 'zod';
import { dateField } from './date';

export const stageSchema = z.enum([
  'WISHLIST',
  'APPLIED',
  'SCREENING',
  'INTERVIEW',
  'OFFER',
  'REJECTED',
]);

const salaryField = z
  .number('Salary must be a number')
  .int('Salary must be a whole number')
  .min(0, 'Salary cannot be negative')
  .max(10_000_000, 'Salary is too large');

const applicationFields = z.object({
  company: z.string().trim().min(1, 'Company is required').max(100),
  role: z.string().trim().min(1, 'Role is required').max(100),
  jdText: z
    .string()
    .trim()
    .min(1, 'Job description is required')
    .max(20000, 'Job description is too long'),
  jobUrl: z
    .httpUrl('Enter a valid web address')
    .max(2000)
    .nullable()
    .optional(),
  stage: stageSchema.optional(),
  salaryMin: salaryField.nullable().optional(),
  salaryMax: salaryField.nullable().optional(),
  deadline: dateField.nullable().optional(),
  notes: z
    .string()
    .trim()
    .max(5000, 'Notes are too long')
    .nullable()
    .optional(),
});

const maxNotBelowMin = (data: {
  salaryMin?: number | null;
  salaryMax?: number | null;
}) =>
  data.salaryMin == null ||
  data.salaryMax == null ||
  data.salaryMax >= data.salaryMin;

const salaryOrderError = {
  message: 'Maximum salary cannot be below the minimum',
  path: ['salaryMax'],
};

export const createApplicationSchema = applicationFields.refine(
  maxNotBelowMin,
  salaryOrderError,
);

export const updateApplicationSchema = applicationFields
  .partial()
  .refine(maxNotBelowMin, salaryOrderError);

export type Stage = z.infer<typeof stageSchema>;
export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
