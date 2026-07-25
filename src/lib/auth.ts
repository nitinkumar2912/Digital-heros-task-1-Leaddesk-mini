import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { authConfig } from './auth.config'

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials.email as string
        const password = credentials.password as string

        if (email === 'admin@demo.com' && password === 'password123') {
          return {
            id: '1',
            name: 'Admin',
            email: 'admin@demo.com',
          }
        }

        return null
      },
    }),
  ],
})
