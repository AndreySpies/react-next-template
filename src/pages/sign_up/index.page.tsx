import { Button, Heading, Text, TextInput } from '@spies-ui/react'
import { Container, Form, Header } from '@/components/auth'
import { UserPlus } from 'phosphor-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { api } from '@/services/api'
import { AxiosError } from 'axios'

const usernameRegex = /^(?:[a-zA-Z-]+)$/
const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/
const passwordRules =
  'Your password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character.'

const signUpFormSchema = z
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
    password: z
      .string()
      .min(8, { message: passwordRules })
      .regex(/[A-Z]/, { message: passwordRules })
      .regex(/[0-9]/, { message: passwordRules })
      .regex(/[!@#$%^&*(),.?":{}|<>]/, { message: passwordRules }),
    confirmPassword: z.string(),
  })
  .refine(
    (values) => {
      return values.password === values.confirmPassword
    },
    {
      message: 'Passwords must match',
      path: ['confirmPassword'],
    },
  )

type SignUpFormData = z.infer<typeof signUpFormSchema>

export default function SignUp() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpFormSchema),
  })

  const router = useRouter()

  useEffect(() => {
    if (router.query?.login) {
      const login = router.query?.login as string
      const isEmail = emailRegex.test(login)

      isEmail ? setValue('email', login) : setValue('username', login)
    }
  }, [router.query?.login, setValue])

  async function handleSignUp(data: SignUpFormData) {
    try {
      const response = await api.post('/v1/signup', {
        user: {
          email: data.email,
          username: data.username,
          password: data.password,
          password_confirmation: data.confirmPassword,
        },
      })

      if (response.status === 201) {
        router.push({
          pathname: '/sign_in',
          query: { newuser: true },
        })
      }
    } catch (err) {
      if (err instanceof AxiosError && err?.response?.data?.status?.message) {
        alert(err.response.data.status.message)
      } else {
        alert(
          'It was not possible to create your user at this moment, please, try again later',
        )
      }
    }
  }

  return (
    <Container>
      <Header>
        <Heading as="strong">Welcome to Doccer!</Heading>
        <Text>
          We need some information to create your account. Don&apos;t worry, you
          can edit it all later.
        </Text>
      </Header>

      <Form as="form" onSubmit={handleSubmit(handleSignUp)}>
        <Heading size="sm">Your information</Heading>
        <TextInput
          required
          size="small"
          label="Username"
          placeholder="Your username"
          {...register('username')}
          error={errors.username?.message}
        />
        <TextInput
          required
          size="small"
          label="Email"
          placeholder="Your email"
          {...register('email')}
          error={errors.email?.message}
        />
        <TextInput
          required
          type="password"
          size="small"
          label="Password"
          placeholder="Your password"
          {...register('password')}
          error={errors.password?.message}
        />
        <TextInput
          required
          type="password"
          size="small"
          label="Password Confirmation"
          placeholder="Your password"
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
        />
        <Button type="submit" size="fit" disabled={isSubmitting}>
          <UserPlus size={50} />
          Sign Up
        </Button>
      </Form>
    </Container>
  )
}
