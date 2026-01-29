import { styled } from '@spies-ui/react'

export const NotificationContainer = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$3',
  position: 'fixed',
  paddingTop: '$3',
  paddingBottom: '$3',
  paddingLeft: '$4',
  paddingRight: '$6',
  borderRadius: '$md',

  top: '$12',
  right: '$8',
  minWidth: '16rem',
  width: 'fit-content',
  maxWidth: '22rem',
  color: '$smokedWhite',
  zIndex: '1000',

  fontFamily: '$default',
  lineHeight: '$base',
  fontSize: '$sm',

  backgroundColor: '$gray700',

  variants: {
    type: {
      default: {
        svg: {
          color: '$smokedWhite',
        },
      },
      success: {
        svg: {
          color: '$success',
        },
      },
      error: {
        svg: {
          color: '$danger',
        },
      },
      warning: {
        svg: {
          color: '$warning',
        },
      },
    },
    visible: {
      true: {
        opacity: 1,
        transition: 'opacity 0.2s ease-in-out',
      },
      false: {
        transition: 'opacity 0.5s ease-in-out',
        opacity: 0,
      },
    },
  },

  defaultVariants: {
    visible: false,
  },
})
