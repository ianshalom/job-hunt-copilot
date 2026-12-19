import { z } from 'zod';

export const dateField = z.iso
  .date('Use the format YYYY-MM-DD')
  .pipe(z.coerce.date());
