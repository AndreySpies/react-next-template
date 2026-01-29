import { styled } from '@spies-ui/react'

export const PageContainer = styled('div', {
  display: 'flex',
})

export const ContentContainer = styled('div', {
  margin: '$10',
  width: '100%',
})

export const SidebarContainer = styled('div', {
  height: '100vh',
  minWidth: '$64',
  width: 'fit-content',
  backgroundColor: '$black',
  display: 'flex',
  flexDirection: 'column',
  gap: '$1',
  position: 'fixed',
})

export const LogoBox = styled('div', {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$8',
})

export const NavigationBox = styled('div', {
  width: '100%',
  marginTop: '$6',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$4',
})

export const NavigationItem = styled('a', {
  all: 'unset',
  cursor: 'pointer',
  maxWidth: '100%',
  width: '-webkit-fill-available',
  display: 'flex',
  alignItems: 'center',
  paddingLeft: '$8',
  gap: '$5',
  borderRight: '2px solid transparent',

  transition: 'border-color 0s, background-color 0.3s, transform 0.2s',

  '&:hover': {
    transform: 'scale(0.97)',
  },

  variants: {
    active: {
      true: {
        borderColor: '$smokedWhite',
        '&:hover': {
          borderColor: 'transparent',
        },
      },
    },
  },
})

export const UserInfoBox = styled('div', {
  marginTop: 'auto',
  paddingBottom: '$6',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const UserInfo = styled('div', {
  display: 'flex',
  gap: '$4',
  alignItems: 'center',
  fontFamily: '$heading',
  fontWeight: '$medium',
  color: '$smokedWhite',
  fontSize: '$md',
  cursor: 'pointer',

  transition: 'border-color 0s, background-color 0.3s, transform 0.2s',

  '&:hover': {
    transform: 'scale(0.97)',
  },
})
