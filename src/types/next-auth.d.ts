import NextAuth, { DefaultSession, DefaultUser } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    spotifyAccessToken?: string
    spotifyRefreshToken?: string
    spotifyTokenExpires?: number
    error?: string
    user: {
      id: string
      spotifyId?: string  // Add this
      spotifyScopes?: string[] // Add scopes to user
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    id: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    spotifyId?: string  // Add this
    spotifyAccessToken?: string
    spotifyRefreshToken?: string
    spotifyTokenExpires?: number
    spotifyScopes?: string[] // Add scopes to JWT
  }
}