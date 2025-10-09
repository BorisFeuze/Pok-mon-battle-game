import { z } from 'zod/v4';
import { dbEntrySchema } from './shared.ts';

export const userInputSchema = z.strictObject({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string(),
  password: z.string().min(8).max(12)
});

export const userSchema = z.strictObject({
  ...userInputSchema.shape,
  ...dbEntrySchema.shape
});

export const signInSchema = z.strictObject({
  email: z.string(),
  password: z.string().min(8).max(12)
});
