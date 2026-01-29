import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  let sessionToken = request.cookies.get(
    '__Secure-next-auth.session-token',
  )?.value

  if (process.env.NODE_ENV === 'development') {
    sessionToken = request.cookies.get('next-auth.session-token')?.value
  }

  const homepageUrl = new URL('/', request.url)
  const loginPages = ['/sign_in', '/sign_up', '/']
  const pathname = new URL(request.url).pathname

  if (loginPages.includes(pathname) && !!sessionToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (!sessionToken && !loginPages.includes(pathname)) {
    return NextResponse.redirect(homepageUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)', '/'],
}
