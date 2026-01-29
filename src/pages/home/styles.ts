import { styled } from '@spies-ui/react'

export const Container = styled('div', {
  height: '100vh',
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
})

export const Hero = styled('div', {
  padding: '32px',
  display: 'flex',
  flexDirection: 'column',
  gap: '$10',
  borderRadius: '$md',
  textAlign: 'center',
  alignItems: 'center',
})
