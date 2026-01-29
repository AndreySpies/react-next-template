import { keyframes, styled } from '@spies-ui/react'

export const Container = styled('div', {
  width: '100%',
  position: 'fixed',
  top: 0,
  backgroundColor: '$night',
  color: '$smokedWhite',
  zIndex: 1000,
})

export const NavbarContent = styled('div', {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingTop: '$2',
  paddingBottom: '$2',
  paddingLeft: '$4',
  paddingRight: '$4',

  '@media (min-width: 1440px)': {
    paddingLeft: '$40',
    paddingRight: '$40',
  },
})

export const MenuTrigger = styled('a', {
  all: 'unset',
  display: 'flex',
  gap: '$2',
  alignItems: 'center',
  fontFamily: '$heading',
  fontWeight: '$medium',
  color: '$smokedWhite',
  fontSize: '$md',
  cursor: 'pointer',

  '@media (min-width: 1280px)': {
    display: 'none',
  },
})

const slideDown = keyframes({
  '0%': { maxHeight: 0, transform: 'translateY(-20px)', opacity: 0 },
  '100%': { maxHeight: '500px', transform: 'translateY(0)', opacity: 1 },
})

export const MenuContainer = styled('div', {
  width: '100%',
  display: 'none',
  flexDirection: 'column',
  paddingTop: '$4',
  gap: '$1',
  alignItems: 'center',
  textAlign: 'center',
  fontSize: '$2xl',

  variants: {
    open: {
      true: {
        '@media (max-width: 1280px)': {
          display: 'flex',
          animation: `${slideDown} 0.2s ease forwards`,
        },
      },
    },
  },
})

export const Link = styled('a', {
  all: 'unset',
  cursor: 'pointer',
})
