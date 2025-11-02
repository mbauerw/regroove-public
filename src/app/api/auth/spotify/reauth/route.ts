import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { randomBytes } from 'crypto';

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const requestedScopes = searchParams.get('scopes');

  if (!requestedScopes) {
    return NextResponse.json({ error: 'Scopes required' }, { status: 400 });
  }

  console.log('🔄 Reauth requested with scopes:', requestedScopes);

  // Generate OAuth state for CSRF protection
  const state = randomBytes(32).toString('hex');
  
  // Build the Spotify authorization URL with OUR callback
  const params = new URLSearchParams({
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    response_type: 'code',
    redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/spotify/reauth/callback`, // Our custom callback
    scope: requestedScopes,
    show_dialog: 'true',
    state: state,
  });

  const authUrl = `https://accounts.spotify.com/authorize?${params}`;
  
  // Store state in cookie for verification
  const response = NextResponse.redirect(authUrl);
  
  response.cookies.set('spotify_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 15, // 15 minutes
  });

  // Store user ID to update the right user
  response.cookies.set('spotify_reauth_user', session.user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 15,
  });
  
  console.log('✅ Redirecting to Spotify');
  
  return response;
}