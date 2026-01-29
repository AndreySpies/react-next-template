import { List } from 'phosphor-react'
import {
  Container,
  NavbarContent,
  MenuTrigger,
  MenuContainer,
  Link,
} from './styles'
import { Text } from '@spies-ui/react'
import { forwardRef, useState } from 'react'
import { OnlyDesktop } from '../common'
import { api } from '@/services/api'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/router'
import Logo from '../logo'

interface NavbarProps {}

const Navbar = forwardRef<HTMLDivElement, NavbarProps>((props, ref) => {
  const [menuContainerOpened, setMenuContainerOpened] = useState(false)

  const router = useRouter()

  async function handleLogout() {
    try {
      await api.delete('v1/logout')

      signOut({ callbackUrl: '/' })
    } catch {
      alert('There was an error logging you out, please try again.')
    }
  }

  return (
    <Container ref={ref}>
      <NavbarContent>
        <Logo />
        <OnlyDesktop></OnlyDesktop>
        <MenuTrigger onClick={() => setMenuContainerOpened((prev) => !prev)}>
          <List size={22} />
        </MenuTrigger>
      </NavbarContent>
      <MenuContainer open={menuContainerOpened}>
        <Link
          onClick={() => {
            router.push('user/settings')
          }}
        >
          <Text size="xl">My Account</Text>
        </Link>
        <Link
          onClick={() => {
            handleLogout()
          }}
        >
          <Text size="xl" variant="danger">
            Logout
          </Text>
        </Link>
      </MenuContainer>
    </Container>
  )
})

Navbar.displayName = 'Navbar'

export default Navbar
