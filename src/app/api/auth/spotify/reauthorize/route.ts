import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    // Redirect to NextAuth sign-in with a callback URL
    const url = new URL('/api/auth/signin/spotify', request.url);
    url.searchParams.set('callbackUrl', request.url); // Return here after signin
    return NextResponse.redirect(url);
  }

  const { searchParams } = new URL(request.url);
  const requestedScopes = searchParams.get('scopes');

  if (!requestedScopes) {
    return NextResponse.json(
      { error: 'Scopes parameter required' },
      { status: 400 }
    );
  }

  // Build Spotify authorization URL with show_dialog=true to force re-consent
  const params = new URLSearchParams({
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    response_type: 'code',
    redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/spotify`,
    scope: requestedScopes,
    show_dialog: 'true', // Force consent screen to show
  });

  const authUrl = `https://accounts.spotify.com/authorize?${params}`;
  
  return NextResponse.redirect(authUrl);
}