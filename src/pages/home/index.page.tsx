'use client'

import { Heading, Text } from '@spies-ui/react'
import { Container, Hero } from './styles'
import { ClaimUserForm } from './components/ClaimUserForm'

export default function Home() {
  return (
    <Container>
      <Hero>
        <Heading size="2xl">Welcome to Doccer!</Heading>
        <Text>
          Your place to manage finances, tasks, <br /> shopping lists and
          everything you need
        </Text>
        <ClaimUserForm />
      </Hero>
    </Container>
  )
}
