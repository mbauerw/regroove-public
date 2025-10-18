export async function getSpotifyToken(userToken?: string): Promise<string> {
  // If user token provided, use it
  if (userToken) {
    return userToken;
  }

  // Otherwise get app-level token
  const response = await fetch('/api/spotify/app-token', {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to get Spotify token');
  }

  const data = await response.json();
  return data.access_token;
}