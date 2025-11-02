'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  SpotifyScope, 
  hasRequiredScopes, 
  getMissingScopes,
  formatScopesForAuth,
  FEATURE_SCOPES,
  getScopesForFeatures
} from '@/lib/scopes';

interface UseScopesReturn {
  hasScopes: (requiredScopes: SpotifyScope[]) => boolean;
  hasFeature: (feature: keyof typeof FEATURE_SCOPES) => boolean;
  requestScopes: (requiredScopes: SpotifyScope[]) => Promise<void>;
  requestFeature: (feature: keyof typeof FEATURE_SCOPES) => Promise<void>;
  requestFeatures: (features: (keyof typeof FEATURE_SCOPES)[]) => Promise<void>;
  grantedScopes: string[];
  isRequesting: boolean;
}

export function useSpotifyScopes(): UseScopesReturn {
  const { data: session, update } = useSession();
  const [isRequesting, setIsRequesting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const grantedScopes = session?.user?.spotifyScopes || [];

  // Check if we just returned from reauth
  useEffect(() => {
    const reauth = searchParams?.get('reauth');
    if (reauth === 'success') {
      console.log('✅ Reauth successful, refreshing session');
      // Force session refresh
      update();
      // Clean up URL
      router.replace(window.location.pathname);
    }
  }, [searchParams, update, router]);

  const hasScopes = useCallback((requiredScopes: SpotifyScope[]): boolean => {
    return hasRequiredScopes(grantedScopes, requiredScopes);
  }, [grantedScopes]);

  const hasFeature = useCallback((feature: keyof typeof FEATURE_SCOPES): boolean => {
    const requiredScopes = FEATURE_SCOPES[feature];
    return hasRequiredScopes(grantedScopes, requiredScopes);
  }, [grantedScopes]);

  const requestScopes = useCallback(async (requiredScopes: SpotifyScope[]) => {
    // Check if user is signed in
    if (!session) {
      console.log('❌ No session found, redirecting to sign in');
      setIsRequesting(true);
      
      // Redirect to sign in with Spotify
      // After sign-in, they'll be redirected back and this will run again
      await signIn('spotify', {
        callbackUrl: window.location.pathname + window.location.search,
      });
      return;
    }

    if (hasRequiredScopes(grantedScopes, requiredScopes)) {
      console.log('✅ Already have all required scopes');
      return;
    }

    const missingScopes = getMissingScopes(grantedScopes, requiredScopes);
    console.log('📋 Missing scopes:', missingScopes);

    setIsRequesting(true);
    
    try {
      // Combine existing + new scopes
      const allScopes = [...new Set([...grantedScopes, ...requiredScopes])];
      const scopeString = formatScopesForAuth(allScopes as SpotifyScope[]);
      
      console.log('🔄 Requesting reauthorization with scopes:', scopeString);
      
      // Redirect to our custom reauth endpoint
      window.location.href = `/api/auth/spotify/reauth?scopes=${encodeURIComponent(scopeString)}`;
    } catch (error) {
      console.error('❌ Failed to request scopes:', error);
      setIsRequesting(false);
      throw error;
    }
  }, [grantedScopes, session]);

  const requestFeature = useCallback(async (feature: keyof typeof FEATURE_SCOPES) => {
    const requiredScopes = FEATURE_SCOPES[feature];
    await requestScopes(requiredScopes);
  }, [requestScopes]);

  const requestFeatures = useCallback(async (features: (keyof typeof FEATURE_SCOPES)[]) => {
    const requiredScopes = getScopesForFeatures(features);
    await requestScopes(requiredScopes);
  }, [requestScopes]);

  return {
    hasScopes,
    hasFeature,
    requestScopes,
    requestFeature,
    requestFeatures,
    grantedScopes,
    isRequesting,
  };
}

// Higher-order component remains the same
export function withSpotifyScopes<P extends object>(
  Component: React.ComponentType<P>,
  requiredFeature: keyof typeof FEATURE_SCOPES
): React.FC<P> {
  const ProtectedComponent: React.FC<P> = (props: P) => {
    const { hasFeature, requestFeature, isRequesting } = useSpotifyScopes();
    const [hasRequestedOnce, setHasRequestedOnce] = useState(false);

    if (!hasFeature(requiredFeature) && !hasRequestedOnce) {
      return (
        <div>
          <Component {...props} />
        
        <div className="p-8 text-center">
          <p className="text-gray-600 mb-6">
            Connect Spotify to download playlists
          </p>
          <button
            onClick={() => {
              setHasRequestedOnce(true);
              requestFeature(requiredFeature);
            }}
            disabled={isRequesting}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >
            {isRequesting ? 'Redirecting...' : 'Connect Spotify'}
          </button>
        </div>
        </div>
      );
    }

    return <Component {...props} />;
  };

  ProtectedComponent.displayName = `withSpotifyScopes(${
    Component.displayName || Component.name || 'Component'
  })`;

  return ProtectedComponent;
}