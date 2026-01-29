import { Container, Form, Header } from '@/components/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Heading, Text, TextInput } from '@spies-ui/react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/router'
import { SignIn as SignInIcon } from 'phosphor-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const signInFormSchema = z.object({
  login: z.string().min(2, { message: 'Please, type your username' }),
  password: z.string().min(2, { message: 'Please, type your password' }),
})

export type SignInFormData = z.infer<typeof signInFormSchema>

export default function SignIn() {
  const [loginFailed, setLoginFailed] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInFormSchema),
  })
  const router = useRouter()

  useEffect(() => {
    if (router.query?.login) {
      const login = router.query.login as string
      setValue('login', login)
    }
  }, [router.query?.login, setValue])

  async function handleSignIn(data: SignInFormData) {
    const result = await signIn('credentials', {
      ...data,
      redirect: false,
      callbackUrl: '/dashboard',
    })

    if (result?.error) {
      setLoginFailed(true)
      return
    }

    router.push('/dashboard')
  }

  return (
    <Container>
      <Header>
        <Heading as="strong">Login to Doccer</Heading>
        <Text>
          {router.query?.newuser
            ? 'Your account was successfully created, please signin to start using Doccer'
            : 'Welcome back! Please, sign in to keep using doccer'}
        </Text>
      </Header>
      <Form as="form" onSubmit={handleSubmit(handleSignIn)}>
        <TextInput
          required
          size="small"
          label="Username"
          placeholder="Your username"
          {...register('login')}
          error={errors.login?.message}
        />
        <TextInput
          required
          type="password"
          size="small"
          label="Password"
          placeholder="Your password"
          {...register('password')}
          error={errors.password?.message}
          autoFocus
        />
        {loginFailed && (
          <Text size="sm" variant="danger">
            Wrong username/email or password
          </Text>
        )}
        <Button type="submit" size="fit" disabled={isSubmitting}>
          <SignInIcon size={50} />
          Sign In
        </Button>
      </Form>
    </Container>
  )
}
