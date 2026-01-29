import { ReactNode, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import Navbar from './navbar'
import { Spacer } from './spacer'
import Sidebar from './sidebar'
import { OnlyDesktop, OnlyMobile } from './common'

type LayoutProps = {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter()
  const navbarRef = useRef<HTMLDivElement>(null)
  const [navbarHeight, setNavbarHeight] = useState(0)

  useEffect(() => {
    const updateHeights = () => {
      if (navbarRef.current) {
        const navbarHeight = navbarRef.current.offsetHeight
        setNavbarHeight(navbarHeight)
      }
    }

    updateHeights()

    window.addEventListener('resize', updateHeights)
    return () => {
      window.removeEventListener('resize', updateHeights)
    }
  }, [navbarRef])

  const showNavbarAndSidebar = !['/', '/sign_in', '/sign_up'].includes(
    router.pathname,
  )

  return (
    <>
      <OnlyMobile>
        {showNavbarAndSidebar && <Navbar ref={navbarRef} />}
        <Spacer style={{ height: navbarHeight }} />
        {children}
      </OnlyMobile>
      {showNavbarAndSidebar && (
        <OnlyDesktop>
          <Sidebar>{children}</Sidebar>
        </OnlyDesktop>
      )}
      {!showNavbarAndSidebar && <OnlyDesktop>{children}</OnlyDesktop>}
    </>
  )
}
