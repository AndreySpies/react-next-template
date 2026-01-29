import { Avatar, Dropdown, Text } from '@spies-ui/react'
import {
  SidebarContainer,
  LogoBox,
  NavigationBox,
  NavigationItem,
  PageContainer,
  UserInfo,
  UserInfoBox,
  ContentContainer,
} from './styles'
import Logo from '../logo'
import { Gear, SquaresFour } from 'phosphor-react'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react'
import { api } from '@/services/api'
import type { Option } from '@spies-ui/react'
import { useEffect, useRef, useState } from 'react'
import { Spacer } from '../spacer'

interface SidebarProps {
  children: React.ReactNode
}

const Sidebar = ({ children }: SidebarProps) => {
  const router = useRouter()
  const { data: session } = useSession()
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarWidth, setSidebarWidth] = useState(0)

  async function handleLogout() {
    try {
      await api.delete('v1/logout')

      signOut({ callbackUrl: '/' })
    } catch {
      alert('There was an error logging you out, please try again.')
    }
  }

  const dropdownOptions: Option[] = [
    {
      text: 'My Account',
      onSelect: () => {
        router.push('user/settings')
      },
    },
    {
      text: 'Logout',
      onSelect: () => {
        handleLogout()
      },
      variant: 'danger',
    },
  ]

  useEffect(() => {
    const updateHeights = () => {
      if (sidebarRef.current) {
        const sidebarWidth = sidebarRef.current.offsetWidth
        setSidebarWidth(sidebarWidth)
      }
    }

    updateHeights()

    window.addEventListener('resize', updateHeights)
    return () => {
      window.removeEventListener('resize', updateHeights)
    }
  }, [sidebarRef.current?.offsetWidth])

  return (
    <PageContainer>
      <SidebarContainer ref={sidebarRef}>
        <LogoBox>
          <Logo />
        </LogoBox>
        <NavigationBox>
          <NavigationItem
            onClick={() => {
              router.push('/dashboard')
            }}
            active={router.pathname === '/dashboard'}
          >
            <SquaresFour size={26} />
            <Text size={'lg'}>Dashboard</Text>
          </NavigationItem>
          <NavigationItem
            onClick={() => {
              router.push('/user/settings')
            }}
            active={router.pathname === '/user/settings'}
          >
            <Gear size={26} />
            <Text size={'lg'}>Settings</Text>
          </NavigationItem>
        </NavigationBox>
        <UserInfoBox>
          <Dropdown options={dropdownOptions}>
            <UserInfo>
              {session?.user.username}
              <Avatar
                src={session?.user.avatar_url}
                size="default"
                border="none"
              />
            </UserInfo>
          </Dropdown>
        </UserInfoBox>
      </SidebarContainer>
      <Spacer
        style={{
          minWidth: sidebarWidth ? `${sidebarWidth}px` : '280px',
        }}
      />
      <ContentContainer>{children}</ContentContainer>
    </PageContainer>
  )
}

Sidebar.displayName = 'Sidebar'

export default Sidebar
