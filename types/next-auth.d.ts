// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth, { SessionBase, UserBase } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      accessToken: string
      username: string
      email: string
      avatar_url: string
    }
  }

  interface User {
    accessToken: string
    username: string
    email: string
    avatar_url: string
  }
}
