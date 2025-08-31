import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { connectDB } from './db';
import User from './models/User';
import { getServerSession } from 'next-auth/next';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          await connectDB();
          
          console.log('🔍 Looking for user:', credentials.email);
          
          // Find user by email
          const user = await User.findOne({ 
            email: credentials.email.toLowerCase() 
          });

          if (!user) {
            console.log('❌ User not found:', credentials.email);
            throw new Error('Invalid email or password');
          }

          console.log('✅ User found:', user.email);

          // Verify password
          const isPasswordValid = await bcrypt.compare(
            credentials.password, 
            user.password
          );

          if (!isPasswordValid) {
            console.log('❌ Invalid password for:', credentials.email);
            throw new Error('Invalid email or password');
          }

          // Check if user account is suspended
          if (user.accountStatus === 'suspended') {
            console.log('❌ Account suspended:', credentials.email);
            throw new Error('Account suspended. Contact administrator.');
          }

          if (user.accountStatus === 'deleted') {
            console.log('❌ Account deleted:', credentials.email);
            throw new Error('Account not found.');
          }

          console.log('✅ Login successful:', user.email);

          // Update last login and activity
          await user.updateLastLogin();

          return {
            id: user._id.toString(),
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            name: user.name || `${user.firstName} ${user.lastName}`,
            avatar: user.avatar,
            bio: user.bio,
            role: user.role || 'user',
            status: user.accountStatus || 'active',
            tasksCount: user.tasksCount || 0,
            completedTasksCount: user.completedTasksCount || 0,
          };

        } catch (error) {
          console.error('🚫 Auth error:', error.message);
          throw new Error(error.message || 'Authentication failed');
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.avatar = user.avatar;
        token.bio = user.bio;
        token.role = user.role || 'user';
        token.status = user.status || 'active';
        token.tasksCount = user.tasksCount || 0;
        token.completedTasksCount = user.completedTasksCount || 0;
      }

      // Update token if session update triggered
      if (trigger === 'update' && session) {
        token = { ...token, ...session };
      }

      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.avatar = token.avatar;
        session.user.bio = token.bio;
        session.user.role = token.role || 'user';
        session.user.status = token.status || 'active';
        session.user.tasksCount = token.tasksCount || 0;
        session.user.completedTasksCount = token.completedTasksCount || 0;
      }
      return session;
    },
    async signIn({ user }) {
      // Check if user is suspended (double-check)
      if (user.status === 'suspended') {
        throw new Error('Account suspended. Contact administrator.');
      }
      return true;
    },
  },
  pages: {
    signIn: '/signin',
    error: '/signin',
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};

// Helper functions for role checking
export async function requireAuth(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error('Authentication required');
  }
  return session;
}

export async function requireAdmin(request) {
  const session = await requireAuth(request);
  if (session.user.role !== 'admin') {
    throw new Error('Admin access required');
  }
  return session;
}

// Helper function to check if current user is admin
export async function isAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user?.role === 'admin';
}

// Helper function to get current user session
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };