export const SPOTIFY_SCOPES = {
  // User Profile
  USER_READ_EMAIL: 'user-read-email',
  USER_READ_PRIVATE: 'user-read-private',
  
  // Playlists
  PLAYLIST_READ_PRIVATE: 'playlist-read-private',
  PLAYLIST_READ_COLLABORATIVE: 'playlist-read-collaborative',
  PLAYLIST_MODIFY_PRIVATE: 'playlist-modify-private',
  PLAYLIST_MODIFY_PUBLIC: 'playlist-modify-public',
  
  // Library
  USER_LIBRARY_READ: 'user-library-read',
  USER_LIBRARY_MODIFY: 'user-library-modify',
  
  // Follow
  USER_FOLLOW_READ: 'user-follow-read',
  USER_FOLLOW_MODIFY: 'user-follow-modify',
  
  // Playback
  USER_READ_PLAYBACK_STATE: 'user-read-playback-state',
  USER_MODIFY_PLAYBACK_STATE: 'user-modify-playback-state',
  USER_READ_CURRENTLY_PLAYING: 'user-read-currently-playing',
  
  // Listening History
  USER_READ_RECENTLY_PLAYED: 'user-read-recently-played',
  USER_TOP_READ: 'user-top-read',
  
  // Playback Position
  USER_READ_PLAYBACK_POSITION: 'user-read-playback-position',
  
  // Streaming (Web Playback SDK)
  STREAMING: 'streaming',
  
  // App Remote Control
  APP_REMOTE_CONTROL: 'app-remote-control',
} as const;

export type SpotifyScope = typeof SPOTIFY_SCOPES[keyof typeof SPOTIFY_SCOPES];

// Feature to scopes mapping
export const FEATURE_SCOPES: Record<string, SpotifyScope[]> = {

  totalAccess: [
    SPOTIFY_SCOPES.APP_REMOTE_CONTROL,
    SPOTIFY_SCOPES.PLAYLIST_MODIFY_PRIVATE,
    SPOTIFY_SCOPES.PLAYLIST_MODIFY_PUBLIC,
    SPOTIFY_SCOPES.PLAYLIST_READ_COLLABORATIVE,
    SPOTIFY_SCOPES.PLAYLIST_READ_PRIVATE,
    SPOTIFY_SCOPES.STREAMING,
    SPOTIFY_SCOPES.USER_FOLLOW_MODIFY,
    SPOTIFY_SCOPES.USER_FOLLOW_READ,
    SPOTIFY_SCOPES.USER_LIBRARY_MODIFY,
    SPOTIFY_SCOPES.USER_LIBRARY_READ,
    SPOTIFY_SCOPES.USER_MODIFY_PLAYBACK_STATE,
    SPOTIFY_SCOPES.USER_READ_CURRENTLY_PLAYING,
    SPOTIFY_SCOPES.USER_READ_EMAIL,
    SPOTIFY_SCOPES.USER_READ_PLAYBACK_POSITION,
    SPOTIFY_SCOPES.USER_READ_PLAYBACK_STATE,
    SPOTIFY_SCOPES.USER_READ_PRIVATE,
    SPOTIFY_SCOPES.USER_READ_RECENTLY_PLAYED,
    SPOTIFY_SCOPES.USER_TOP_READ

  ],
  // Basic profile access (always required)
  basic: [
    SPOTIFY_SCOPES.USER_READ_EMAIL,
    SPOTIFY_SCOPES.USER_READ_PRIVATE,
  ],
  
  // View playlists
  viewPlaylists: [
    SPOTIFY_SCOPES.PLAYLIST_READ_PRIVATE,
    SPOTIFY_SCOPES.PLAYLIST_READ_COLLABORATIVE,
  ],
  
  // Create/edit playlists
  managePlaylists: [
    SPOTIFY_SCOPES.PLAYLIST_READ_PRIVATE,
    SPOTIFY_SCOPES.PLAYLIST_MODIFY_PRIVATE,
    SPOTIFY_SCOPES.PLAYLIST_MODIFY_PUBLIC,
  ],
  
  // View saved tracks/albums
  viewLibrary: [
    SPOTIFY_SCOPES.USER_LIBRARY_READ,
  ],
  
  // Save tracks/albums
  manageLibrary: [
    SPOTIFY_SCOPES.USER_LIBRARY_READ,
    SPOTIFY_SCOPES.USER_LIBRARY_MODIFY,
  ],
  
  // View followed artists
  viewFollowing: [
    SPOTIFY_SCOPES.USER_FOLLOW_READ,
  ],
  
  // Follow/unfollow artists
  manageFollowing: [
    SPOTIFY_SCOPES.USER_FOLLOW_READ,
    SPOTIFY_SCOPES.USER_FOLLOW_MODIFY,
  ],
  
  // View listening history
  viewHistory: [
    SPOTIFY_SCOPES.USER_READ_RECENTLY_PLAYED,
    SPOTIFY_SCOPES.USER_TOP_READ,
  ],
  
  // Control playback
  controlPlayback: [
    SPOTIFY_SCOPES.USER_READ_PLAYBACK_STATE,
    SPOTIFY_SCOPES.USER_MODIFY_PLAYBACK_STATE,
    SPOTIFY_SCOPES.USER_READ_CURRENTLY_PLAYING,
  ],
  
  // Web Player
  webPlayer: [
    SPOTIFY_SCOPES.STREAMING,
    SPOTIFY_SCOPES.USER_READ_PLAYBACK_STATE,
    SPOTIFY_SCOPES.USER_MODIFY_PLAYBACK_STATE,
  ],
};

// Utility functions
export function getScopesForFeature(feature: keyof typeof FEATURE_SCOPES): SpotifyScope[] {
  return FEATURE_SCOPES[feature] || [];
}

export function getScopesForFeatures(features: (keyof typeof FEATURE_SCOPES)[]): SpotifyScope[] {
  const scopes = new Set<SpotifyScope>();
  features.forEach(feature => {
    getScopesForFeature(feature).forEach(scope => scopes.add(scope));
  });
  return Array.from(scopes);
}

export function hasRequiredScopes(
  grantedScopes: string[],
  requiredScopes: SpotifyScope[]
): boolean {
  return requiredScopes.every(scope => grantedScopes.includes(scope));
}

export function getMissingScopes(
  grantedScopes: string[],
  requiredScopes: SpotifyScope[]
): SpotifyScope[] {
  return requiredScopes.filter(scope => !grantedScopes.includes(scope));
}

export function formatScopesForAuth(scopes: SpotifyScope[]): string {
  return scopes.join(' ');
}

export function parseScopesFromString(scopeString: string): SpotifyScope[] {
  return scopeString.split(' ').filter(Boolean) as SpotifyScope[];
}