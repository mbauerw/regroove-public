import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseScopesFromString } from '@/lib/scopes';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  console.log('🔵 Reauth callback triggered');

  // Check for errors
  if (error) {
    console.error('❌ Spotify OAuth error:', error);
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=spotify_reauth_failed`);
  }

  if (!code || !state) {
    console.error('❌ Missing code or state');
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=invalid_callback`);
  }

  // Verify state cookie
  const stateCookie = request.cookies.get('spotify_oauth_state')?.value;
  const userId = request.cookies.get('spotify_reauth_user')?.value;

  if (!stateCookie || stateCookie !== state) {
    console.error('❌ State mismatch');
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=state_mismatch`);
  }

  if (!userId) {
    console.error('❌ No user ID in cookie');
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=no_user`);
  }

  console.log('✅ State verified for user:', userId);

  try {
    // Exchange code for tokens
    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${Buffer.from(
          `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
        ).toString('base64')}`,
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/spotify/reauth/callback`,
      }),
    });

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.text();
      console.error('❌ Token exchange failed:', errorData);
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=token_exchange_failed`);
    }

    const tokens = await tokenResponse.json();
    console.log('✅ Tokens received');

    // Parse scopes
    const grantedScopes = parseScopesFromString(tokens.scope);
    console.log('📋 Granted scopes:', grantedScopes);

    // Update user in database
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        spotifyAccessToken: tokens.access_token,
        spotifyRefreshToken: tokens.refresh_token,
        spotifyTokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
        spotifyScopes: grantedScopes,
      },
    });

    console.log('✅ User updated in database:', {
      id: updatedUser.id,
      email: updatedUser.email,
      scopes: updatedUser.spotifyScopes,
    });

    // Clear cookies and redirect to homepage
    const response = NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?reauth=success`);
    response.cookies.delete('spotify_oauth_state');
    response.cookies.delete('spotify_reauth_user');

    return response;
  } catch (error) {
    console.error('❌ Reauth error:', error);
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/?error=reauth_failed`);
  }
}