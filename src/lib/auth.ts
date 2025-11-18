import NextAuth, { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import SpotifyProvider from 'next-auth/providers/spotify'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { FEATURE_SCOPES, SPOTIFY_SCOPES, formatScopesForAuth, parseScopesFromString } from '@/lib/scopes'

// Minimal required scopes for basic authentication
const BASIC_SCOPES = formatScopesForAuth([
  SPOTIFY_SCOPES.USER_READ_EMAIL,
  SPOTIFY_SCOPES.PLAYLIST_MODIFY_PRIVATE,
  SPOTIFY_SCOPES.PLAYLIST_MODIFY_PUBLIC,
  SPOTIFY_SCOPES.PLAYLIST_READ_COLLABORATIVE,
  SPOTIFY_SCOPES.PLAYLIST_READ_PRIVATE
]);

const TOTAL_ACCESS_SCOPES = formatScopesForAuth(FEATURE_SCOPES.totalAccess);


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
      },
      async profile(profile, tokens) {
        return {
          id: profile.id,
          name: profile.display_name,
          email: profile.email,
          image: profile.images?.[0]?.url,
        }
      },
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
          // Parse the granted scopes from the account
          const grantedScopes = account.scope ?
            parseScopesFromString(account.scope) : [];

  

          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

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
                spotifyScopes: grantedScopes,
              }
            })
            user.id = newUser.id
          } else {

            // MERGE SCOPES: Keep all unique scopes from both existing and newly granted
            const existingScopes = existingUser.spotifyScopes || [];
            const allScopes = [...new Set([...existingScopes, ...grantedScopes])];


            const updatedUser = await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                spotifyId: account.providerAccountId,
                spotifyAccessToken: account.access_token,
                spotifyRefreshToken: account.refresh_token,
                spotifyTokenExpiry: account.expires_at ? new Date(account.expires_at * 1000) : null,
                spotifyScopes: allScopes, // Merged scopes - never lose permissions
                name: user.name,
                image: user.image,
              }
            })
            user.id = existingUser.id

            // Verify the update actually persisted
            const verifyUser = await prisma.user.findUnique({
              where: { id: existingUser.id },
              select: { spotifyScopes: true }
            });
            console.log('🔍 Verification - scopes in DB:', verifyUser?.spotifyScopes);
          }
        } else if (account?.provider === 'google') {
          console.log('🔵 Google sign-in detected');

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
        console.error('❌ Error in signIn callback:', error)
        return false
      }
    },

    async jwt({ token, user, account, trigger, session }) {

      // If user object exists (sign in), add id to token
      if (user) {
        token.id = user.id
      }

      // Store Spotify tokens and scopes in JWT when user signs in with Spotify
      if (account?.provider === 'spotify') {
        const newScopes = account.scope ? parseScopesFromString(account.scope) : [];

        token.spotifyAccessToken = account.access_token
        token.spotifyRefreshToken = account.refresh_token
        token.spotifyTokenExpires = account.expires_at
        token.spotifyScopes = newScopes
        token.spotifyId = account.providerAccountId

      }

      // ✨ NEW: Check if token needs refresh (before handling updates)
      const TEN_MINUTES_MS = 10 * 60 * 1000;
      const now = Date.now();

      if (token.spotifyTokenExpires && token.id) {
        const expiresAt = (token.spotifyTokenExpires as number) * 1000; // Convert to ms

        // If token expires in less than 10 minutes, refresh it
        if (expiresAt < now + TEN_MINUTES_MS) {
          try {
            const { refreshSpotifyToken } = await import('@/lib/spotify');
            const refreshedTokens = await refreshSpotifyToken(token.id as string);

            token.spotifyAccessToken = refreshedTokens.accessToken;
            token.spotifyTokenExpires = Math.floor(refreshedTokens.expiresAt.getTime() / 1000);

          } catch (error) {
            console.error('❌ Error refreshing token:', error);
            token.error = 'RefreshAccessTokenError';
          }
        }
      }

      // CRITICAL FIX: Always reload from database when update is triggered
      if (trigger === 'update' && token.id) {
        try {
          const user = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: {
              spotifyScopes: true,
              spotifyAccessToken: true,
              spotifyTokenExpiry: true,
              spotifyId: true
            }
          });

          if (user) {
            token.spotifyScopes = user.spotifyScopes || [];
            token.spotifyAccessToken = user.spotifyAccessToken || undefined;
            token.spotifyId = user.spotifyId || undefined;  // ← ADD THIS LINE
            if (user.spotifyTokenExpiry) {
              token.spotifyTokenExpires = Math.floor(user.spotifyTokenExpiry.getTime() / 1000);
            }
          }
        } catch (error) {
          console.error('❌ Error reloading scopes from database:', error);
        }
      }


      if (token.id && token.spotifyScopes) {
        try {
          const user = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: { spotifyScopes: true }
          });

          const dbScopes = user?.spotifyScopes || [];
          const tokenScopes = token.spotifyScopes as string[];

          // Check if scopes are different
          const scopesChanged = JSON.stringify(dbScopes.sort()) !== JSON.stringify(tokenScopes.sort());

          if (scopesChanged) {
            token.spotifyScopes = dbScopes;

          }
        } catch (error) {
          console.error('❌ Error checking scope mismatch:', error);
        }
      }

      if ((!token.spotifyScopes || !token.spotifyId) && token.id) {
        try {
          const user = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: {
              spotifyScopes: true,
              spotifyId: true  // Add this
            }
          });
          token.spotifyScopes = user?.spotifyScopes || [];
          token.spotifyId = user?.spotifyId || undefined;  // Add this

        } catch (error) {
          console.error('❌ Error loading data from database:', error);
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
      session.spotifyRefreshToken = token.spotifyRefreshToken as string | undefined
      session.spotifyTokenExpires = token.spotifyTokenExpires as number | undefined
      session.user.spotifyScopes = token.spotifyScopes as string[] || []
      session.user.spotifyId = token.spotifyId as string | undefined  // Add this

      // Add error if token refresh failed
      if (token.error) {
        session.error = token.error as string
      }

      console.log('📋 Session scopes:', session.user.spotifyScopes);

      return session
    }
  },
}