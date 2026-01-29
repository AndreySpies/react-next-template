import { styled } from '@spies-ui/react'

export const Container = styled('a', {
  display: 'flex',
  gap: '$1',
  alignItems: 'center',
  fontFamily: '$heading',
  fontWeight: '$medium',
  color: '$smokedWhite',
  textDecoration: 'none',

  '@media (max-width: 479px)': {
    fontSize: '$2xl',
  },
  '@media (min-width: 480px) and (max-width: 767px)': {
    fontSize: '$2xl',
  },
  '@media (min-width: 768px) and (max-width: 1023px)': {
    fontSize: '$4xl',
  },
  '@media (min-width: 1024px) and (max-width: 1279px)': {
    fontSize: '$4xl',
  },
  '@media (min-width: 1280px) and (max-width: 1439px)': {
    fontSize: '$6xl',

    svg: {
      width: '$10',
      height: '$10',
    },
  },
  '@media (min-width: 1440px) and (max-width: 1919px)': {
    fontSize: '$6xl',

    svg: {
      width: '$10',
      height: '$10',
    },
  },
  '@media (min-width: 1920px)': {
    fontSize: '$6xl',

    svg: {
      width: '$10',
      height: '$10',
    },
  },
})
