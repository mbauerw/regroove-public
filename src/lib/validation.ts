import { z } from 'zod'

// Spotify IDs are always 22 characters, alphanumeric
export const spotifyIdSchema = z.string().regex(/^[a-zA-Z0-9]{22}$/, {
  message: 'Invalid Spotify ID format'
})

export const playlistNameSchema = z.string()
  .min(1, 'Playlist name is required')
  .max(100, 'Playlist name must be 100 characters or less')

export const emailSchema = z.string().email('Invalid email format')

// Add more schemas as needed
export const trackPositionSchema = z.number().int().nonnegative()

export const playlistSchema = z.object({
  name: playlistNameSchema,
  description: z.string().max(300).optional(),
  public: z.boolean().optional(),
})

// Validation helper functions
export function validateSpotifyId(id: string): boolean {
  try {
    spotifyIdSchema.parse(id)
    return true
  } catch {
    return false
  }
}

export function validatePlaylistName(name: string): boolean {
  try {
    playlistNameSchema.parse(name)
    return true
  } catch {
    return false
  }
}