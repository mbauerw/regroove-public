import NextAuth, { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import SpotifyProvider from 'next-auth/providers/spotify'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { SPOTIFY_SCOPES, formatScopesForAuth, parseScopesFromString } from '@/lib/scopes'

// Minimal required scopes for basic authentication
const BASIC_SCOPES = formatScopesForAuth([
  SPOTIFY_SCOPES.USER_READ_EMAIL,
  SPOTIFY_SCOPES.USER_READ_PRIVATE,
]);

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    SpotifyProvider({
      clientId: process.env.SPOTIFY_CLIENT_ID!,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: BASIC_SCOPES,
        }
      }
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        if (credentials?.email === "user@example.com" && credentials?.password === "password") {
          return {
            id: "1",
            email: "user@example.com",
            name: "Test User"
          }
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          })

          if (!user) {
            throw new Error('No account found with this email address')
          }

          if (!user.password) {
            throw new Error('This account was created with Google. Please sign in with Google.')
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          )

          if (!isPasswordValid) {
            throw new Error('Incorrect password')
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image || null
          }
        } catch (error) {
          throw error
        }
      }
    })
  ],
  debug: true,
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      try {
        if (account?.provider === 'spotify') {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          // Parse the granted scopes from the account
          const grantedScopes = account.scope ? 
            parseScopesFromString(account.scope) : [];

          console.log("THE GRANTED SCOPES ARE: " + grantedScopes);

          if (!existingUser) {
            const newUser = await prisma.user.create({
              data: {
                email: user.email!,
                name: user.name,
                image: user.image,
                spotifyId: account.providerAccountId,
                spotifyAccessToken: account.access_token,
                spotifyRefreshToken: account.refresh_token,
                spotifyTokenExpiry: account.expires_at ? new Date(account.expires_at * 1000) : null,
                spotifyScopes: grantedScopes, // Store granted scopes
              }
            })
            user.id = newUser.id
          } else {
            await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                spotifyId: account.providerAccountId,
                spotifyAccessToken: account.access_token,
                spotifyRefreshToken: account.refresh_token,
                spotifyTokenExpiry: account.expires_at ? new Date(account.expires_at * 1000) : null,
                spotifyScopes: grantedScopes, // Update granted scopes
                name: user.name,
                image: user.image,
              }
            })
            user.id = existingUser.id
          }
        } else if (account?.provider === 'google') {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          if (!existingUser) {
            const newUser = await prisma.user.create({
              data: {
                email: user.email!,
                name: user.name,
                image: user.image,
              }
            })
            console.log('✅ Created new Google user:', newUser.email)
            user.id = newUser.id
          } else {
            await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                name: user.name,
                image: user.image,
              }
            })
            user.id = existingUser.id
          }
        }

        return true
      } catch (error) {
        console.error('Error in signIn callback:', error)
        return false
      }
    },
    async jwt({ token, user, account }) {
      // If user object exists (sign in), add id to token
      if (user) {
        token.id = user.id
      }

      // Store Spotify tokens and scopes in JWT when user signs in with Spotify
      if (account?.provider === 'spotify') {
        token.spotifyAccessToken = account.access_token
        token.spotifyRefreshToken = account.refresh_token
        token.spotifyTokenExpires = account.expires_at
        token.spotifyScopes = account.scope ? parseScopesFromString(account.scope) : []
      }

      // On subsequent requests, load scopes from database if not in token
      if (!token.spotifyScopes && token.id) {
        try {
          const user = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: { spotifyScopes: true }
          });
          token.spotifyScopes = user?.spotifyScopes || [];
        } catch (error) {
          console.error('Error loading scopes:', error);
        }
      }

      return token
    },
    async session({ session, token }) {
      // Add user id to session
      if (session.user && token.id) {
        session.user.id = token.id as string
      }
      
      // Add Spotify info to session
      session.spotifyAccessToken = token.spotifyAccessToken as string | undefined
      session.spotifyTokenExpires = token.spotifyTokenExpires as number | undefined
      session.user.spotifyScopes = token.spotifyScopes as string[] || []
      
      return session
    }
  }
}


