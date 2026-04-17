import { z } from 'zod'

export const register = z.object({
  name: z
    .string()
    .min(2, 'Name must be atleast 2 characters')
    .max(50, 'Name is too long')
    .trim(),
  email: z.email('Invalid email address').toLowerCase().trim(),
  password: z
    .string()
    .min(8, 'Password must be atleast 8 characters')
    .regex(/[0-9]/, 'Password must contain atleast one number')
})

export type Register = z.infer<typeof register>

export const login = z.object({
  email: z.email('Invalid email address').toLowerCase().trim(),
  password: z
    .string()
    .min(8, 'Password must be atleast 8 characters')
    .regex(/[0-9]/, 'Password must contain atleast one number'),
})

export type Login = z.infer<typeof login>

export const refreshToken = z.strictObject({
  refreshToken: z.string().min(10, "Token can't be empty"),
  accessToken: z.string().optional(),
})


export type RefreshToken = z.infer<typeof refreshToken>