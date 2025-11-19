import React, { useState, useEffect } from 'react';
import { CurrentUserPlaylists, SpotifyPlaylist, MultipleTracks, PlaylistArtists, PlaylistTopArtists } from '@/types';
import MultipleTracksTable from '../displays/MultipleTracksTable';
import { useGetRecommendations } from '@/hooks/useGetRecommendations';
import { useSpotifyPlaylists } from '@/hooks';
import { getPlaylistArtists, getPlaylistTopArtists, getPlaylistTracks, rankPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import { useSession } from 'next-auth/react';
import { IoMdArrowDropupCircle } from "react-icons/io";
import { withSpotifyScopes } from '@/hooks/useSpotifyScopes';
import DarkThemeModal from '../ChoiceModal';



interface CurrentUserPlaylistSelectorProps {
  children?: React.ReactNode
  setSelectedPlaylist: (playlist: SpotifyPlaylist) => void;
  inputPlaylists?: CurrentUserPlaylists;
}

const CurrentUserPlaylistSelector: React.FC<CurrentUserPlaylistSelectorProps> = ({ children, setSelectedPlaylist, inputPlaylists }) => {

  const { data: session, status } = useSession();

  const [playlistTracks, setPlaylistTracks] = useState<MultipleTracks>();
  const [playlistArtists, setPlaylistArtists] = useState<PlaylistArtists>();
  const [playlistTopArtists, setPlaylistTopArtists] = useState<PlaylistTopArtists>();
  const [artistTopTracks, setArtistTopTracks] = useState<MultipleTracks>();

  const [userSelectedPlaylist, setUserSelectedPlaylist] = useState<SpotifyPlaylist>();
  const [currentPlaylists, setCurrentPlaylists] = useState<CurrentUserPlaylists>();

  const [selectorExpand, setSelectorExpand] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Modal props
  const [left, setLeft] = useState<boolean>(false);
  const [right, setRight] = useState<boolean>(false);

  const {
    sourceAlbumTracks,
    fetchSourceTracks,
    getRecommendations,
    error: recommendationsError,
    loading: recommendationsLoading
  } = useGetRecommendations();

  const {
    playlist,
    playlistItems,
    currentUserPlaylists,
    userPlaylists,
    createdPlaylist,
    addItemsResponse,
    loading: playlistLoading,
    error: playlistError,
    fetchPlaylist,
    fetchPlaylistItems,
    fetchCurrentUserPlaylists,
    fetchUserPlaylists,
    createPlaylist,
    addItemsToPlaylist,
    clearData
  } = useSpotifyPlaylists();

  useEffect(() => {
    if (!session || status != 'authenticated') return;

    const getUserPlaylists = async () => {
      try {
        const playlists = await fetchCurrentUserPlaylists();
        if (playlists) {
          setCurrentPlaylists(playlists);
        }

      } catch (error) {
        console.error('❌ Failed to request scopes:', error);
        throw error;
      }
    }

    getUserPlaylists();

  }, [session, status])

  useEffect(() => {
    if (!right || left) return;

    const getRegroovePlaylists = async (options?: { limit?: number; offset?: number }) => {
      try {
        setLoading(true);
        const { limit = 12, offset = 0 } = options || {};

        const res = await fetch(`/api/spotify/playlists/regroove?limit=${limit}&offset=${offset}`, {
          method: 'GET',
        });

        if (!res.ok) {
          throw new Error('Failed to fetch playlists');
        }

        const { playlists } = await res.json();
        if (playlists) {
          setCurrentPlaylists(playlists);
        }


      } catch (error) {
        console.error('Could not get regroove playlists:', error);
      } finally {
        setLoading(false);
      }
    }

    getRegroovePlaylists();
  }, [left, right]);

  const handleGetPlaylistTracks = async (playlist: SpotifyPlaylist) => {
    if (getPlaylistTracks) {
      try {
        const options = { market: 'US' }
        const tracks = await getPlaylistTracks(playlist, options);
        setPlaylistTracks(tracks);
        handleGetPlaylistArtists(tracks);
      } catch (error) {
        console.error('Error fetching playlist tracks:', error);
      }
    }
  };

  const handleGetPlaylistArtists = (playlistTracks: MultipleTracks) => {
    if (getPlaylistArtists) {
      try {
        const artists = getPlaylistArtists(playlistTracks);
        setPlaylistArtists(artists);
        handleGetPlaylistTopArtists(artists);
      } catch (error) {
        console.error('Error getting playlist artists: ', error);
      }
    }

  }

  const handleGetPlaylistTopArtists = (playlistArtists: PlaylistArtists, limit: number = 5) => {
    if (getPlaylistTopArtists) {
      try {
        const artists = getPlaylistTopArtists(playlistArtists, limit);
        setPlaylistTopArtists(artists);
      } catch (error) {
        console.error('Error getting playlist top artists: ', error);
      }
    }
  }

  const handleGetRecommendations = async (playlist: SpotifyPlaylist) => {
    await getRecommendations(playlist);
  }

  const handleExpandClick = () => {
    setSelectorExpand(prev => !prev)

  }

  const handleDragStart = (e: React.DragEvent<HTMLTableRowElement>, playlist: SpotifyPlaylist) => {
    setIsDragging(true);
    
    // Construct a Spotify URL that the drop zone can parse
    const spotifyUrl = `https://open.spotify.com/playlist/${playlist.id}`;

    // Set both formats for compatibility
    e.dataTransfer.setData('text/uri-list', spotifyUrl);
    e.dataTransfer.setData('text/plain', spotifyUrl);

    // Optional: Set drag effect
    e.dataTransfer.effectAllowed = 'copy';
  }

  const handleDragEnd = () => {
    setIsDragging(false);
  }

  const handleDoubleClick = (playlist: SpotifyPlaylist) => {
    console.log("double click row")

    setSelectedPlaylist(playlist)


  }
  const bgTable = 'bg-gradient-to-b from-cyan-700 via-black to-black'
  const outlineTable = 'outline-cyan-900'
  const textColor = 'text-white'

  if (!currentPlaylists) {
    return (
      <div className={`${bgTable} scrollbar-hide rounded-lg shadow overflow-visible max-w-full lg:!max-w-[360px] outline outline-2  ${outlineTable}`}>
        <div className={`px-6 py-4 border-b-2 border-cyan-900`}>
          <h3 className={`text-2xl font-bold ${textColor}`}>
            Your Spotify Playlists
          </h3>
        </div>

        <div className='h-[80px] w-full flex justify-center items-center '>
          <DarkThemeModal setLeft={setLeft} setRight={setRight}></DarkThemeModal>
        </div>


      </div>


    )
  }

  return (
    <div className=''>
      <div className={`${bgTable} rounded-lg outline outline-2  ${outlineTable}  overflow-hidden max-w-full z-50`}>
        <div className={`px-6 py-4 `}>
          <h3 className={`text-lg font-bold ${textColor}`}>
            Your Playlists ({currentPlaylists.total} total)
          </h3>
        </div>
        <div className={` transition-[max-height] duration-2000 overflow-x-auto scrollbar [scrollbar-gutter:stable] ${selectorExpand ? 'xl:!max-h-[700px] md:!max-h-[500px] max-h-[600px] ' : ' max-h-0'}`}>
          <table className={`min-w-full divide-y divide-transparent `}>
            <thead className={`bg-black/80 sticky top-0`}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Playlist
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Tracks
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Public
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Collaborative
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Description
                </th>
              </tr>
            </thead>

            <tbody className={`divide-y divide-transparent`}>
              {currentPlaylists.items.map((playlist, index) => (
                <tr
                key={playlist.id || index}
                className={`hover:bg-slate-900 cursor-grab active:cursor-grabbing group relative`}
                draggable={true}
                onDragStart={(e) => handleDragStart(e, playlist)}
                onDragEnd={handleDragEnd}
                onDoubleClick={() => handleDoubleClick(playlist)}
              >
                <td className={`px-6 py-4 whitespace-nowrap relative`}>
                  {/* Tooltip - hidden during drag */}
                  {!isDragging && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 bottom-full bg-gray-950 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                          opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[1000ms] pointer-events-none z-50"
                    >
                      Double Click to Preview.<br/> Drag and Drop to ReGroove
                    </div>
                  )}
                    <div className={`flex items-center`}>
                      {playlist.images?.[0] && (
                        <img
                          src={playlist.images[0].url}
                          alt={playlist.name}
                          className={`w-10 h-10 rounded mr-3`}
                        />
                      )}
                      <div>
                        <div className={`font-medium ${textColor}`}>{playlist.name}</div>

                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                    {playlist.tracks.total}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${playlist.public
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                      }`}>
                      {playlist.public ? 'Public' : 'Private'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${playlist.collaborative
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                      }`}>
                      {playlist.collaborative ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm ${textColor} max-w-xs truncate`}>
                    {playlist.description || 'No description'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
        </div>

      </div>
      <button onClick={handleExpandClick} className={`pt-1 w-full h-15 bg-cyan-800 flex justify-center items-center outline-black hover:bg-cyan-700 rounded-b-xl transition-color duration-500`}>
        <IoMdArrowDropupCircle className={`w-8 h-8 transition-all duration-2000 ${selectorExpand ? '' : 'rotate-180'}`}></IoMdArrowDropupCircle>

      </button>
    </div>
  );
};

export default CurrentUserPlaylistSelector;