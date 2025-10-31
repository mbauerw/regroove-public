import { useSpotifyScopes } from '@/hooks/useSpotifyScopes';

export function PlaylistCreator() {
  const { hasFeature, requestFeature, isRequesting } = useSpotifyScopes();
  
  const canCreatePlaylists = hasFeature('managePlaylists');

  if (!canCreatePlaylists) {
    return (
      <button 
        onClick={() => requestFeature('managePlaylists')}
        disabled={isRequesting}
      >
        Enable Playlist Creation
      </button>
    );
  }

  return <div>Create your playlist here!</div>;
}