import { TextInput, Button } from '@spies-ui/react'
import { Form } from './styles'
import { ArrowRight } from 'phosphor-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { api } from '@/services/api'

const usernameOrEmailRegex =
  /^(?:[a-zA-Z-]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b)$/

const claimUserFormSchema = z.object({
  login: z
    .string()
    .min(2, { message: 'Username needs to be at least 2 characters' })
    .regex(usernameOrEmailRegex, {
      message: 'Username can only have letters and hyphens (-)',
    })
    .transform((value) => value.toLowerCase()),
})

type ClaimUserFormData = z.infer<typeof claimUserFormSchema>

export const ClaimUserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClaimUserFormData>({
    resolver: zodResolver(claimUserFormSchema),
  })

  const router = useRouter()

  async function handleUserClaim(data: ClaimUserFormData) {
    try {
      const response = await api.post('v1/users/claim', {
        user: {
          login: data.login,
        },
      })

      if (response.status === 200) {
        router.push({
          pathname: '/sign_in',
          query: { login: data.login },
        })
      }
    } catch (err) {
      router.push({
        pathname: '/sign_up',
        query: { login: data.login },
      })
    }
  }

  return (
    <Form as="form" onSubmit={handleSubmit(handleUserClaim)}>
      <TextInput
        label="Type your username or email to login or sign up"
        placeholder="Username or email"
        {...register('login')}
        error={errors.login?.message}
      />
      <Button
        variant="primary"
        type="submit"
        radius="small"
        disabled={isSubmitting}
      >
        Continue
        <ArrowRight />
      </Button>
    </Form>
  )
}
