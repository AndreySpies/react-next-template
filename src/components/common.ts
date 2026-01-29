import { styled } from '@spies-ui/react'

export const OnlyDesktop = styled('dev', {
  '@media (max-width: 1280px)': {
    display: 'none',
  },
})

export const OnlyMobile = styled('dev', {
  '@media (min-width: 1280px)': {
    display: 'none',
  },
})
