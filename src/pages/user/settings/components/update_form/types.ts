import { z } from 'zod'

const usernameRegex = /^(?:[a-zA-Z-]+)$/
const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/
const passwordRules =
  'Your password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character.'

export const UpdateFormSchema = z
  .object({
    username: z
      .string()
      .min(2, { message: 'Your username must be at least 2 characters long' })
      .regex(usernameRegex, {
        message: 'Username can only have letters and hyphens (-)',
      })
      .transform((value) => value.toLowerCase()),
    email: z.string().regex(emailRegex, {
      message: 'Your email must be a valid email address',
    }),
    current_password: z
      .string()
      .min(8, { message: 'You need to provide your current password' }),
    password: z
      .string()
      .min(8, { message: passwordRules })
      .regex(/[A-Z]/, { message: passwordRules })
      .regex(/[0-9]/, { message: passwordRules })
      .regex(/[!@#$%^&*(),.?":{}|<>]/, { message: passwordRules })
      .optional()
      .or(
        z
          .string()
          .min(0, { message: passwordRules })
          .max(0, { message: passwordRules }),
      ),
    password_confirmation: z.string(),
    avatar: z.any().optional(),
  })
  .refine(
    (values) => {
      return values.password === values.password_confirmation
    },
    {
      message: 'Passwords must match',
      path: ['password_confirmation'],
    },
  )

export type SignUpFormData = z.infer<typeof UpdateFormSchema>
