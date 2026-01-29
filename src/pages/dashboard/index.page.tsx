import { api } from '@/services/api'
import { Box, Button, Heading } from '@spies-ui/react'
import Head from 'next/head'

export default function Dashboard() {
  async function getCurrentUser() {
    try {
      const response = await api.get('v1/users/current', {})

      console.log(response)
    } catch (error) {
      console.log('error: ', error)
    }
  }

  return (
    <>
      <Head>
        <title>Dashboard</title>
      </Head>
      <Box>
        <Heading>Dashboard</Heading>

        <Button onClick={getCurrentUser}>Get current user</Button>
      </Box>
    </>
  )
}
