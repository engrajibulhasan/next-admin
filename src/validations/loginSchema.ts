import z from 'zod';

export const loginSchema = z.object({
  email: z.email({ message: 'Email is required' }),
  password: z.string().min(8, { message: 'Password is too short' }),
});

export type LoginFormType = z.infer<typeof loginSchema>;
