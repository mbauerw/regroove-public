import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { Session } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { SpotifyScope, hasRequiredScopes, getMissingScopes } from './scopes';

export async function requireScopes(
  request: NextRequest,
  requiredScopes: SpotifyScope[]
): Promise<{ authorized: boolean; session: Session | null; response?: NextResponse }> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      authorized: false,
      session: null,
      response: NextResponse.json(
        { error: 'Unauthorized - Please sign in' },
        { status: 401 }
      ),
    };
  }

  const grantedScopes = session.user.spotifyScopes || [];
  
  if (!hasRequiredScopes(grantedScopes, requiredScopes)) {
    const missing = getMissingScopes(grantedScopes, requiredScopes);
    return {
      authorized: false,
      session,
      response: NextResponse.json(
        {
          error: 'Insufficient permissions',
          message: 'This action requires additional Spotify permissions',
          missingScopes: missing,
          reauthorizationRequired: true,
        },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    session,
  };
}

// Example usage in an API route:
// 
// export async function POST(request: Request) {
//   const scopeCheck = await requireScopes(
//     request as NextRequest,
//     [SPOTIFY_SCOPES.PLAYLIST_MODIFY_PRIVATE]
//   );
//   
//   if (!scopeCheck.authorized) {
//     return scopeCheck.response!;
//   }
//   
//   // Proceed with the request
//   const session = scopeCheck.session;
//   // ... your code
// }