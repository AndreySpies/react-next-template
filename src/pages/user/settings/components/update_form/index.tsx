import { useSession } from 'next-auth/react'
import { Avatar, Button, Heading, Text, TextInput } from '@spies-ui/react'
import { Form, Header, Container, ImageInput, ImageInputBox } from './styles'
import { FloppyDisk, PencilSimple } from 'phosphor-react'
import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { api } from '@/services/api'
import { AxiosError } from 'axios'
import { Notifications } from '@/components/notification'
import { NotificationProps } from '@/components/notification/components/item'
import { SignUpFormData, UpdateFormSchema } from './types'

export default function UpdateForm() {
  const { data: session, update } = useSession()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(UpdateFormSchema),
  })
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<NotificationProps[]>([])

  useEffect(() => {
    async function fetchUserData() {
      try {
        const response = await api.get('/v1/users/current')
        const userData = response.data

        setValue('username', userData.username)
        setValue('email', userData.email)
      } catch (err) {
        console.error('Failed to fetch user data:', err)
      }
    }

    fetchUserData()
  }, [setValue])

  function removeEmptyFields(obj: SignUpFormData) {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value !== ''),
    )
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    const maxFileSize = 10 * 1024 * 1024
    const allowedExtensions = ['image/jpeg', 'image/png']
    if (
      file &&
      file.size <= maxFileSize &&
      allowedExtensions.includes(file.type)
    ) {
      setValue('avatar', file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      e.target.value = ''
      setNotifications((previousNotifications) => [
        ...previousNotifications,
        {
          type: 'error',
          text: 'Your image needs to be jpeg or png and smaller than 10MB',
          duration: 5000,
        },
      ])
    }
  }

  async function handleSignUp(data: SignUpFormData) {
    try {
      const cleanedData = removeEmptyFields(data)

      const response = await api.put(
        '/v1/users',
        {
          user: {
            ...cleanedData,
          },
        },
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )

      if (response.status === 200) {
        await update({
          ...session,
          user: {
            ...session?.user,
            ...response.data,
          },
        })

        setNotifications((previousNotifications) => [
          ...previousNotifications,
          { type: 'success', text: 'Your account was successfully updated' },
        ])
      }
    } catch (err) {
      if (
        err instanceof AxiosError &&
        err.response?.statusText === 'Unauthorized'
      ) {
        setNotifications((previousNotifications) => [
          ...previousNotifications,
          {
            type: 'error',
            text: 'Please, provide the right password in order to update your account',
          },
        ])
      } else {
        setNotifications((previousNotifications) => [
          ...previousNotifications,
          {
            type: 'error',
            text: 'It was not possible to update your user at this moment, please, try again later',
          },
        ])
      }
    }
  }

  useEffect(() => {
    if (session) {
      setAvatarPreview(session?.user.avatar_url)
    }
  }, [session])

  return (
    <Container>
      <Header>
        <Heading as="strong">User Settings</Heading>
        <Text>
          Here you can update everything related to your personal data.
        </Text>
      </Header>

      <Form as="form" onSubmit={handleSubmit(handleSignUp)}>
        <ImageInputBox as="label">
          <ImageInput
            type="file"
            id="avatar"
            accept="image/*"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              handleAvatarChange(e)
            }}
          />
          <Avatar
            border={'default'}
            size={'large'}
            src={avatarPreview}
            alt="Avatar Preview"
          />
          <Button as="div" size="small">
            <PencilSimple size={22} /> Update profile picture
          </Button>
        </ImageInputBox>
        <TextInput
          size="small"
          label="Username"
          placeholder="Your username"
          {...register('username')}
          error={errors.username?.message}
        />
        <TextInput
          size="small"
          label="Email"
          placeholder="Your email"
          {...register('email')}
          error={errors.email?.message}
        />
        <TextInput
          type="password"
          size="small"
          label="New password"
          placeholder="Your new password"
          {...register('password')}
          error={errors.password?.message}
        />
        <TextInput
          type="password"
          size="small"
          label="New password Confirmation"
          placeholder="Your new password"
          {...register('password_confirmation')}
          error={errors.password_confirmation?.message}
        />
        <TextInput
          required
          type="password"
          size="small"
          label="Your current password"
          placeholder="Your current password"
          {...register('current_password')}
          error={errors.current_password?.message}
        />
        <Button type="submit" size="fit" disabled={isSubmitting}>
          <FloppyDisk size={50} />
          Update
        </Button>
      </Form>
      <Notifications notifications={notifications} />
    </Container>
  )
}
