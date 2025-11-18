import { MultipleTracks, MultipleTrackArtists, MultipleAlbums } from "@/types";
import { getPlaylistTracks } from "./parseSpotifyPlaylist";

export const getMultpleTrackArtists = (tracks: MultipleTracks): MultipleTrackArtists => {

  const artists = tracks.tracks.map(spotifyTrack => spotifyTrack.artists)
  return { artists };

}

export const getMultipleTrackAlbums = (
  tracks: MultipleTracks
): { albums: MultipleAlbums; badSpread: string[] } => {

  const albums = tracks.tracks
    .filter(track => track !== null)
    .map(track => track.album)

  const albumByArtistId = [...albums].sort((a, b) => {
    const aArtist = a?.artists[0].id;
    const bArtist = b?.artists[0].id;
    return aArtist.localeCompare(bArtist);
  })


  const albumPerArtist = new Map<string, Map<string, number>>();

  for (let index = 0; index < albumByArtistId.length; index++) {
    if (!albumPerArtist.has(albumByArtistId[index].artists[0].id)) {
      albumPerArtist.set(albumByArtistId[index].artists[0].id, new Map());
    }

    const albumMap = albumPerArtist.get(albumByArtistId[index].artists[0].id)!;
    albumMap.set(albumByArtistId[index].id, (albumMap.get(albumByArtistId[index].id) || 0) + 1)

  }

  // For all artists at once
  const artistInstanceCounts = new Map<string, number>();
  const maxAlbumPerArtist = new Map<string, { albumId: string; count: number }>();
  const badSpread: string[] = [];

  albumPerArtist.forEach((albumMap, artistId) => {
    const totalInstances = Array.from(albumMap.values()).reduce((sum, count) => sum + count, 0);
    artistInstanceCounts.set(artistId, totalInstances);
  });

  albumPerArtist.forEach((albumMap, artistId) => {
    let maxAlbumId = '';
    let maxCount = 0;

    albumMap.forEach((count, albumId) => {
      if (count > maxCount) {
        maxCount = count;
        maxAlbumId = albumId;
      }
    });

    maxAlbumPerArtist.set(artistId, { albumId: maxAlbumId, count: maxCount });
  });

  artistInstanceCounts.forEach((totalInstances, artistId) => {
    const maxAlbumInstances = maxAlbumPerArtist.get(artistId)?.count;
    if (!maxAlbumInstances) return;
    if (((totalInstances - maxAlbumInstances) / totalInstances) < .4) {
      const maxAlbumId = maxAlbumPerArtist.get(artistId)?.albumId;
      if (!maxAlbumId) return;

      const removeCount = maxAlbumInstances - (totalInstances - maxAlbumInstances);
      for (let i = 0; i < removeCount; i++) {
        const index = albums.findIndex(album => album?.id === maxAlbumId);
        if (index !== -1) {
          albums.splice(index, 1);
          badSpread.push(artistId);
        }
      }
    }
  })

  return { albums: { albums }, badSpread };
}

export const rankSongPopularity = (multipleTracks: MultipleTracks): MultipleTracks => {
  return {
    ...multipleTracks,
    tracks: [...multipleTracks.tracks].sort((a, b) => {
      const aPopularity = a?.popularity ?? 0;
      const bPopularity = b?.popularity ?? 0;
      return bPopularity - aPopularity;
    })
  };
}