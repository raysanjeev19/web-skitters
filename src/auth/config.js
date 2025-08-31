import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { connectDB, getUserByEmail } from '../lib/db'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        try {
          await connectDB()
          
          // User find karo database se
          const user = await getUserByEmail(credentials.email)
          
          if (!user) {
            console.log('User not found:', credentials.email)
            return null
          }
          
          // Password verify karo
          const isValidPassword = await bcrypt.compare(
            credentials.password, 
            user.password
          )
          
          if (!isValidPassword) {
            console.log('Invalid password for user:', credentials.email)
            return null
          }
          
          console.log('User logged in successfully:', user.email)
          
          return {
            id: user._id,
            email: user.email,
            name: user.name,
          }
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.id
      return session
    },
  },
  pages: {
    signIn: '/login',
    signUp: '/register'
  },
  secret: process.env.NEXTAUTH_SECRET,
}

export default NextAuth(authOptions)