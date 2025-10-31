'use client';

import React, { useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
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
  const { data: session } = useSession();
  const [isRequesting, setIsRequesting] = useState(false);

  // Get user's currently granted scopes from session or database
  const grantedScopes = session?.user?.spotifyScopes || [];

  const hasScopes = useCallback((requiredScopes: SpotifyScope[]): boolean => {
    return hasRequiredScopes(grantedScopes, requiredScopes);
  }, [grantedScopes]);

  const hasFeature = useCallback((feature: keyof typeof FEATURE_SCOPES): boolean => {
    const requiredScopes = FEATURE_SCOPES[feature];
    return hasRequiredScopes(grantedScopes, requiredScopes);
  }, [grantedScopes]);

  const requestScopes = useCallback(async (requiredScopes: SpotifyScope[]) => {
    if (hasRequiredScopes(grantedScopes, requiredScopes)) {
      // Already have all required scopes
      return;
    }

    setIsRequesting(true);
    
    try {
      // Get all scopes (existing + new ones)
      const allScopes = [...new Set([...grantedScopes, ...requiredScopes])];
      const scopeString = formatScopesForAuth(allScopes as SpotifyScope[]);
      
      // Store the current URL to return to after auth
      const returnUrl = window.location.pathname + window.location.search;
      sessionStorage.setItem('spotify_auth_return_url', returnUrl);
      
      // Redirect to re-authorization with show_dialog=true to force consent screen
      const authUrl = `/api/auth/spotify/reauthorize?scopes=${encodeURIComponent(scopeString)}`;
      window.location.href = authUrl;
    } catch (error) {
      console.error('Failed to request scopes:', error);
      setIsRequesting(false);
      throw error;
    }
  }, [grantedScopes]);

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

// Higher-order component to protect features that require specific scopes
export function withSpotifyScopes<P extends object>(
  Component: React.ComponentType<P>,
  requiredFeature: keyof typeof FEATURE_SCOPES
): React.FC<P> {
  const ProtectedComponent: React.FC<P> = (props: P) => {
    const { hasFeature, requestFeature, isRequesting } = useSpotifyScopes();
    const [hasRequestedOnce, setHasRequestedOnce] = useState(false);

    if (!hasFeature(requiredFeature) && !hasRequestedOnce) {
      return (
        <div className="p-8 text-center">
          <h3 className="text-xl font-semibold mb-4">
            Additional Permission Required
          </h3>
          <p className="text-gray-600 mb-6">
            This feature requires additional Spotify permissions.
          </p>
          <button
            onClick={() => {
              setHasRequestedOnce(true);
              requestFeature(requiredFeature);
            }}
            disabled={isRequesting}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >
            {isRequesting ? 'Redirecting...' : 'Grant Permission'}
          </button>
        </div>
      );
    }

    return <Component {...props} />;
  };

  // Set display name for better debugging
  ProtectedComponent.displayName = `withSpotifyScopes(${
    Component.displayName || Component.name || 'Component'
  })`;

  return ProtectedComponent;
}