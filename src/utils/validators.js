import { z } from 'zod'

// ── Auth ──────────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email:    z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export const signupSchema = z
  .object({
    name:     z.string().min(1, 'Full name is required').trim(),
    email:    z.string().min(1, 'Email is required').email('Enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm:  z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Passwords do not match',
    path:    ['confirm'],
  })

// ── Prescription review ───────────────────────────────────────────────────────

export const drugNameSchema = z
  .string()
  .min(1, 'Enter a medicine name or remove this row')
  .max(120, 'Name is too long')

export const reviewSchema = z.object({
  lines: z
    .array(z.object({ value: drugNameSchema }))
    .min(1, 'Add at least one medicine'),
})
