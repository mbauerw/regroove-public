import React, { useState, useEffect } from 'react';
import { CurrentUserPlaylists, SpotifyPlaylist, MultipleTracks, PlaylistArtists, PlaylistTopArtists } from '@/types';
import MultipleTracksTable from '../displays/MultipleTracksTable';
import { useGetRecommendations } from '@/hooks/useGetRecommendations';
import { useSpotifyPlaylists } from '@/hooks';
import { getPlaylistArtists, getPlaylistTopArtists, getPlaylistTracks, rankPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import { useSession } from 'next-auth/react';
import { IoMdArrowDropupCircle } from "react-icons/io";
import { motion, AnimatePresence } from 'framer-motion';
import PlaylistHero from '../displays/PlaylistHero';
import PlaylistTable from '../displays/PlaylistTable';
import ReGroovePopup from '../ReGroovePopup';

interface RecentPlaylistsProps {
  handleChangeTrack: (trackId: string) => void;
  setDisplayPlaylist: (displayPlaylist: SpotifyPlaylist) => void;
  handleClearRecommends: () => void;
}

interface EnrichedPlaylistData {
  playlist: SpotifyPlaylist;
  tracks: MultipleTracks;
}

const RecentPlaylists: React.FC<RecentPlaylistsProps> = ({ handleChangeTrack, setDisplayPlaylist, handleClearRecommends }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [displayPlaylists, setDisplayPlaylists] = useState<SpotifyPlaylist[]>([]);
  const [enrichedPlaylists, setEnrichedPlaylists] = useState<Map<string, EnrichedPlaylistData>>(new Map());
  const [loading, setLoading] = useState(true);

  const paginate = (newDirection: number) => {
    const newPage = currentPage + newDirection;
    if (newPage >= 0 && newPage < displayPlaylists.length) {
      setDirection(newDirection);
      setCurrentPage(newPage);
    }
  };

  const goToPage = (pageIndex: number) => {
    setDirection(pageIndex > currentPage ? 1 : -1);
    setCurrentPage(pageIndex);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -500 : 500,
      opacity: 0,
      scale: 0.6
    })
  };

  useEffect(() => {
    const preloadPlaylistData = async (playlists: SpotifyPlaylist[]) => {
      const enrichedMap = new Map<string, EnrichedPlaylistData>();

      const promises = playlists.map(async (playlist) => {
        try {
          const tracks = await getPlaylistTracks(playlist, { market: 'US' });

          enrichedMap.set(playlist.id, {
            playlist,
            tracks,
          });
        } catch (error) {
          console.error(`Failed to preload playlist ${playlist.id}:`, error);
        }
      });

      await Promise.all(promises);
      setEnrichedPlaylists(enrichedMap);
    };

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
        const playlistItems = playlists?.items || [];

        setDisplayPlaylists(playlistItems);

        // Preload all playlist data
        if (playlistItems.length > 0) {
          await preloadPlaylistData(playlistItems);
        }

      } catch (error) {
        console.error('Could not get regroove playlists:', error);
        setDisplayPlaylists([]);
      } finally {
        setLoading(false);
      }
    }

    getRegroovePlaylists();
  }, []);

  if (loading) {
    return (
      <div className='min-h-[150vh] min-w-screen overflow-hidden bg-neutral-100 pt-40'>
        <div className="flex justify-center items-center">
          <p>Loading playlists...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-[180vh] min-w-screen overflow-hidden bg-neutral-100 pt-40 pb-20 px-5 md:px-0 flex flex-col justify-start gap-4'>
      <div className="relative flex flex-col gap-y-2 text-4xl md:text-5xl mb-6 items-center justify-center">
        <motion.span
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{
            once: false,
            amount: .8
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="flex flex-col justify-center gap-5 items-center font-regroove">
          <span><h1 className='text-neutral-800'>Playlists from other ReGroove Users</h1></span>
          <span><h3 className='text-gray-600 text-3xl'>See what users are listening to</h3></span>
        </motion.span>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mb-8">
        <button
          onClick={() => paginate(-1)}
          disabled={currentPage === 0}
          className="px-4 py-2 rounded-lg bg-neutral-800 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-700 transition-colors"
        >
          Previous
        </button>

        <div className="flex gap-2">
          {displayPlaylists.map((playlist, index) => (
            <button
              key={playlist.id}
              onClick={() => goToPage(index)}
              className={`w-3 h-3 rounded-full transition-all ${currentPage === index
                  ? 'bg-neutral-800 w-8'
                  : 'bg-neutral-400 hover:bg-neutral-600'
                }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          disabled={currentPage === displayPlaylists.length - 1}
          className="px-4 py-2 rounded-lg bg-neutral-800 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-700 transition-colors"
        >
          Next
        </button>
      </div>

      {/* Windows Container */}
      <div className="relative w-full min-h-0 flex items-start justify-center">
        {displayPlaylists.length > 0 ? (
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring" as const, stiffness: 300, damping: 35 },
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 },
              }}
              className="absolute w-full max-h-[900px] max-w-4xl mx-auto rounded-2xl shadow-xl overflow-y-auto scrollbar-hide "
            >
              <div className="">
                {displayPlaylists[currentPage] && (
                  <PlaylistHero
                    playlist={displayPlaylists[currentPage]}
                    preloadedData={enrichedPlaylists.get(displayPlaylists[currentPage].id)}
                    handleChangeTrack={handleChangeTrack}
                  > 
                    <ReGroovePopup playlist={displayPlaylists[currentPage]} setDisplayPlaylist={setDisplayPlaylist} />

                  </PlaylistHero>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="text-center text-gray-600">
            <p>No playlists available</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecentPlaylists;