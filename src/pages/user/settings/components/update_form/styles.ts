import { styled, Box, Text, Heading, Button } from '@spies-ui/react'

export const Container = styled('main', {
  maxWidth: '32rem',
})

export const Header = styled('div', {
  padding: '0 $6',
  paddingTop: '$4',
  display: 'flex',
  flexDirection: 'column',

  [`> ${Heading}`]: {
    lineHeight: '$base',
  },

  [`> ${Text}`]: {
    color: '$gray200',
  },
})

export const Form = styled(Box, {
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

export const ImageInputBox = styled('div', {
  display: 'flex',
  gap: '$6',
  alignItems: 'center',
  fontSize: '$xs',
  cursor: 'pointer',
  margin: '$4 0',
  justifyContent: 'space-between',
})

export const ImageInput = styled('input', {
  width: '0.1px',
  height: '0.1px',
  opacity: '0',
  overflow: 'hidden',
  position: 'absolute',
  zIndex: '-1',
})
