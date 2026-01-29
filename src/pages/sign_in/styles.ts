import { styled, Heading, Box, Text, Button } from '@spies-ui/react'

export const Container = styled('main', {
  maxWidth: 572,
  margin: '$20 auto $4',
  padding: '$10 $10',

  border: '1px solid',
  borderRadius: '$lg',
})

export const Header = styled('div', {
  padding: '0 $6',
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',

  [`> ${Heading}`]: {
    lineHeight: '$base',
  },

  [`> ${Text}`]: {
    color: '$gray200',
  },
})

export const Form = styled(Box, {
  marginTop: '$4',
  display: 'flex',
  flexDirection: 'column',
  gap: '$2',

  [`> ${Button}`]: {
    marginTop: '$3',
    svg: {
      width: '$4',
      height: '$4',
    },
  },
})
