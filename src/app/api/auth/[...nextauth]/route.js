// src/app/api/auth/[...nextauth]/route.js
// Updated to read real user data from Firebase

import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { userOperations } from '@/lib/firebaseAdmin'

const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        console.log('=== AUTHORIZE FUNCTION CALLED ===');
        console.log('Email received:', credentials?.email);
        
        try {
          if (!credentials?.email || !credentials?.password) {
            console.log('❌ Missing email or password');
            throw new Error('Email and password are required');
          }

          // Find user in Firebase using the same method as registration
          const user = await userOperations.findUserByEmail(credentials.email);
          
          if (!user) {
            console.log('❌ No user found with email:', credentials.email);
            throw new Error('No account found with this email address');
          }

          console.log('✅ User found in Firebase:', `${user.firstName} ${user.lastName} (${user.email})`);

          // Check if account is active
          if (user.accountStatus !== 'active') {
            console.log('❌ Account not active:', user.accountStatus);
            throw new Error('Your account has been suspended');
          }

          // Verify password
          const isPasswordValid = await bcrypt.compare(
            credentials.password, 
            user.password
          );

          if (!isPasswordValid) {
            console.log('❌ Invalid password for user:', credentials.email);
            throw new Error('Invalid email or password');
          }

          // Update last login in Firebase
          await userOperations.updateLastLogin(user.id);
          console.log('✅ Login successful for:', `${user.firstName} ${user.lastName}`);

          // Return user object with REAL data from Firebase registration
          return {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            name: `${user.firstName} ${user.lastName}`,
            role: user.role,
            avatar: user.avatar
          };

        } catch (error) {
          console.error('❌ Authentication error:', error.message);
          throw new Error(error.message);
        }
      }
    })
  ],
  callbacks: {
    async signIn({ user }) {
      console.log('=== SIGNIN CALLBACK ===');
      console.log('User signed in:', `${user.name} (${user.email})`);
      return true;
    },
    async jwt({ token, user }) {
      console.log('=== JWT CALLBACK ===');
      
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.role = user.role;
        token.avatar = user.avatar;
        // console.log('✅ JWT token updated for:', `${user.firstName} ${user.lastName}`);
        console.log('✅ JWT token updated for:', `${user.firstName}`);
      }
      
      return token;
    },
    async session({ session, token }) {
      console.log('=== SESSION CALLBACK ===');
      
      if (token) {
        session.user.id = token.id;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.name = `${token.firstName} ${token.lastName}`;
        session.user.role = token.role;
        session.user.avatar = token.avatar;
        console.log('✅ Session updated for user:', session.user.name);
      }
      
      return session;
    },
  },
  session: { 
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: { 
    signIn: '/signin',
    signUp: '/signup',
  },
  secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-development',
  debug: process.env.NODE_ENV === 'development',
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }