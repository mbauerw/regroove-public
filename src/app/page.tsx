'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useGetRecommendations } from '@/hooks/useGetRecommendations';
import { useCreatePlaylist } from '@/hooks/useCreatePlaylist';
import { Suspense } from 'react';

import SpotifyDropZone from '@/components/dropzone/SpotifyDropZone';
import SpotifyPlayer from '@/components/SpotifyPlayer';
import Logo from '@/components/Logo';
import { MultipleTracks, SpotifyPlaylist, CreatePlaylistData } from '@/types';
import PlaylistHero from '@/components/displays/PlaylistHero';
import Hero from '@/components/front-page/Hero';
import MissionBlurb from '@/components/front-page/MissionBlurb';
import HowItWorks from '@/components/front-page/HowItWorks';
import MultipleTracksTable from '@/components/displays/MultipleTracksTable';
import PlaylistForm from '@/components/PlaylistForm';
import PlaylistTable from '@/components/displays/PlaylistTable';
import CreatePlaylistPopup from '@/components/CreatePlaylistPopup';
import CurrentUserPlaylistSelector from '@/components/dropzone/PlaylistSelector';
import DenseMenu from '@/components/nav/DenseMenu';
import { Link as ScrollLink, Element, scroller } from 'react-scroll';
import { duration } from '@mui/material';
import RecentPlaylists from '@/components/front-page/RecentPlaylists';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import RandomnessDropdown from '@/components/dropzone/RandomnessDropdown';
import FeedbackModal from '@/components/FeedbackModal';
import ReGroovePopup from '@/components/ReGroovePopup';
import VisitRegroove from '@/components/front-page/VisitRegroove';
import DarkThemeModal from '@/components/ChoiceModal';

function HomeContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);

  // UI params
  const [showPlaylistForm, setShowPlaylistForm] = useState(false);
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);


  // spotify widget player params
  const [playerLink, setPlayerLink] = useState<string>();
  const [playerExpand, setPlayerExpand] = useState(false);
  const [expandClickCount, setExpandClickCount] = useState(0);
  const [shouldPause, setShouldPause] = useState(true);

  // playlist params
  const [displayPlaylist, setDisplayPlaylist] = useState<SpotifyPlaylist | null>();
  const [recommendations, setRecommendations] = useState<MultipleTracks | null>();
  const [recommendationsTitle, setRecommendationsTitle] = useState<string>();
  const [recommendationsImage, setRecommendationsImage] = useState<string>();
  const [randomness, setRandomness] = useState<string>('2');

  // playlist selector params
  const [selectedPlaylist, setSelectedPlaylist] = useState<SpotifyPlaylist | null>();

  // vinyl
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  const {
    loading: recommendationsLoading,
    error: recommendationsError,
    getRecommendations,
    clearData: clearRecommendationsData
  } = useGetRecommendations();

  const {
    playlist: createPlaylist,
    error: createPlaylistError,
    loading: createPlaylistLoading,
    createNewPlaylist,
    clearData: clearCreatePlaylistData,
  } = useCreatePlaylist();


  const handleChangeTrack = (track: string) => {
    const cleanTrack = track.split('?')[0].trim();
    if (cleanTrack == playerLink) {
      setShouldPause(prev => !prev)

    } else {
      setShouldPause(false)
    }
    setPlayerLink(cleanTrack);
  }

  const handlePlayerClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IFRAME' || target.closest('iframe')) {

      return;
    }

    const newCount = expandClickCount + 1;

    if (newCount >= 1) {
      setPlayerExpand(prev => !prev);
      setExpandClickCount(0);
    } else {
      setExpandClickCount(newCount);
    }
  }

  const handleCreatePlaylistButton = () => {
    setShowPlaylistForm(prev => !prev)
    setOpen(true)


  }

  const handlePlaylistSubmit = async (data: CreatePlaylistData) => {

    if (!recommendations) {

      return;
    }
    await createNewPlaylist(data, recommendations);
  };

  const handleClearData = () => {
    clearCreatePlaylistData();
    setDisplayPlaylist(null);
    setRecommendations(null);
    clearRecommendationsData();

  }

  const handleClearRecommends = () => {

    setDisplayPlaylist(null);
    setRecommendations(null);
    clearRecommendationsData();
    setIsSpinning(false);
  }

  const handleClearSelected = () => {
    setSelectedPlaylist(null);
  }

  const handleClearAll = () => {
    handleClearRecommends();
    handleClearSelected();
  }

  // click reset
  useEffect(() => {
    if (expandClickCount > 0) {
      const timer = setTimeout(() => {
        setExpandClickCount(0);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [expandClickCount]);

  useEffect(() => {
    if (!displayPlaylist) return;

    const getRecommends = async () => {
      try {
        setRecommendations({ tracks: [] });

        if (displayPlaylist.name) {
          setRecommendationsTitle(displayPlaylist.name);
        }
        if (displayPlaylist.images[0].url) {
          setRecommendationsImage(displayPlaylist.images[0].url);
        }

        const recommends: MultipleTracks | undefined = await getRecommendations(
          displayPlaylist,
          undefined,
          randomness,
          (batch: MultipleTracks) => {
            setRecommendations(prev => ({
              tracks: [...(prev?.tracks || []), ...batch.tracks]
            }));
          }
        );


      } catch (err) {

        return null;
      }
    }

    getRecommends();
  }, [displayPlaylist, randomness]);

  useEffect(() => {
    const scrollToSection = () => {
      scroller.scrollTo('regrooving', {
        duration: 1400,
        delay: 200,
        smooth: 'easeInOutQuart',
        offset: -200
      });
    };
    scrollToSection();

  }, [recommendationsLoading])

  const bgTable = 'bg-gradient-to-b from-gray-800 via-slate-600 to-slate-500'
  const initialOptions = {
    clientId: process.env.PAYPAL_CLIENT_ID as string,
    currency: "USD",
    intent: "capture",
  }

  return (
    <div className="min-h-screen bg-neutral-900">
      {/* nav */}
      <nav className={`bg-black/40 backdrop-blur-md border-b border-gray-800 fixed w-full z-50`}>
        <div id="navwrap" className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center">
              <Logo />
            </div>
            <div className="flex space-x-4">
              {session ? (
                <ScrollLink
                  to='howitworks'
                  smooth={true}
                  duration={1800}
                  delay={300}
                  offset={200}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-[9px] xs:text-xs md:text-sm font-medium transition-colors cursor-pointer"
                >
                  Get Started
                </ScrollLink>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-[9px] xs:text-xs md:text-sm font-medium transition-colors"
                  >
                    Sign In
                  </Link>
                  <ScrollLink
                    to='howitworks'
                    smooth={true}
                    duration={1800}
                    delay={300}
                    offset={200}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-[9px] xs:text-xs md:text-sm font-medium transition-colors cursor-pointer"
                  >
                    Get Started
                  </ScrollLink>
                </>
              )}
              <DenseMenu></DenseMenu>
            </div>
          </div>
        </div>
      </nav>


      <main className="mx-auto h-full ">

        <div className='h-full flex flex-col pt-20 overflow-hidden'>
          {/* hero */}
          
          
            <Hero playerLink={playerLink} session={session} />
            <Element name='howitworks'>
              <div className='pt-20 mt-[200px] pb-10 bg-black '>
                <HowItWorks ></HowItWorks>
              </div>
            </Element>
            {/* spotify player */}
            <div
              className={`fixed h-auto top-20 z-50 hover:cursor-pointer transition-all duration-1000 ease-in-out
                  ${playerExpand ? 'left-0' : '-left-[350px]'} ${expandClickCount === 1 ? 'ring-2 ring-green-400' : ''}`}
              style={{ width: '400px' }}
            >
              <div onClick={handlePlayerClick} className='absolute right-0 z-100 hover:cursor-pointer h-[100px] w-[74%] '></div>
              {/* <SpotifyPlayer trackId={playerLink} shouldPause={shouldPause} handleChangeTrack={handleChangeTrack} width={400} height={160} className='z-40' /> */}
            </div>
          


          {/* Drag and Drop Zone and playlist display */}
          <div className='w-full h-full flex flex-col bg-black px-5 pb-[200px]'>


            <div className='w-full h-full py-20 px-5 gap-x-5 gap-y-20 md:gap-y-5 grid grid-cols-1 md:grid-cols-[1fr_minmax(350px,3fr)_minmax(300px,1fr)] items-start relative bg-black backdrop-blur-xl'>

              <div className='w-full'>
                {/* <DarkThemeModal></DarkThemeModal> */}

              </div>
              <div className='relative flex justify-center items-center'>
                {/* <div className='absolute top-0 left-0 h-10 w-20 bg-none z-50'>
                  <RandomnessDropdown randomness={randomness} setRandomness={setRandomness} />
                </div> */}
                <SpotifyDropZone handleChangeTrack={handleChangeTrack} handleClearRecommends={handleClearRecommends} setDisplayPlaylist={setDisplayPlaylist} isSpinning={isSpinning} setIsSpinning={setIsSpinning} randomness={randomness} setRandomness={setRandomness} ></SpotifyDropZone>


              </div>
              <div className=''>
                <CurrentUserPlaylistSelector setSelectedPlaylist={setSelectedPlaylist}></CurrentUserPlaylistSelector>

              </div>
            </div>

            {recommendationsLoading && (
              <Element name='regrooving'>
                <div className="flex items-center justify-center px-4 pb-[100px]">
                  <div className=" rounded-lg flex flex-col items-center gap-3">
                    <h1 className="text-6xl font-semibold text-white animate-pulse">
                      ReGrooving...
                    </h1>
                  </div>
                </div>
              </Element>
            )}
            {recommendationsError &&
              <div>
                <h1>Problem Loading Recommendations</h1>
              </div>}



            {recommendations &&
              <div className=''>



                {/* Created playlist table  */}
                {createPlaylist &&
                  <div className='xl:p-20'>
                    <PlaylistHero playlist={createPlaylist} handleChangeTrack={handleChangeTrack} playlistImage={recommendationsImage} playlistTrackNumber={recommendations.tracks.length} />
                  </div>
                }

                {/* Recommendations table  */}
                {!createPlaylist &&
                  <div className='xl:p-20'>
                    <MultipleTracksTable tracks={recommendations} handleChangeTrack={handleChangeTrack} title={recommendationsTitle ? `ReGrooved ${recommendationsTitle}` : 'ReGroove Recommendations'} displayImage={recommendationsImage}>
                      {!createPlaylist &&
                        <div className="flex items-center justify-center px-4" >
                          <CreatePlaylistPopup handlePlaylistSubmit={handlePlaylistSubmit} handleClearRecommends={handleClearRecommends} />
                        </div>
                      }
                    </MultipleTracksTable>
                  </div>

                }


              </div>
            }
            {/* playlist preview */}
            {selectedPlaylist &&
              <div className='p-2 xl:p-20 w-full max-w-screen  flex flex-col justify-between gap-10 items-center'>
                <h2 className='text-6xl text-white font-regroove underline'>Playlist Preview</h2>
                <div className='rounded-md max-w-screen w-full outline outline-1 outline-cyan-800 overflow-x-auto'>

                  <PlaylistHero playlist={selectedPlaylist} handleChangeTrack={handleChangeTrack} preventPreload={true} >
                    <ReGroovePopup playlist={selectedPlaylist} setDisplayPlaylist={setDisplayPlaylist} handleClearRecommends={handleClearSelected} />

                  </PlaylistHero>
                </div>
              </div>
            }

          </div>

          {/* Recent Playlists */}
          <div>
            <RecentPlaylists handleChangeTrack={handleChangeTrack} setDisplayPlaylist={setDisplayPlaylist} handleClearRecommends={handleClearSelected}></RecentPlaylists>

          </div>
          <div>
            <VisitRegroove></VisitRegroove>
          </div>


          {/* features */}
          <div className='bg-gray-900/60 p-5 md:p-40'>
            <div className='h-[100px] w-full '>
              <h2 className='underline decoration-gray-400 text-gray-200 font-regroove text-5xl'>Upcoming Features</h2>

            </div>
            <div className=" grid grid-cols-1 lg:grid-cols-3 gap-8 font-regroove">
              <div className="relative bg-gray-900/60 backdrop-blur-md rounded-lg p-6 border border-gray-800">
                <Image src="/computer-playlist.png" alt='comp' fill sizes="(max-width: 768px) 100vw, 50vw" className='absolute top-0 left-0 opacity-10 object-cover' />
                <div className='flex flex-row gap-5 w-full'>
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Increased Control over Playlist Generation</h3>


                  </div>

                </div>

                <p className="text-gray-300">
                  {"The next wave of features will include improved options for how your playlists are built. Top priorities will be controls for playlist length, \"randomness\" (i.e. how wide of a range of songs ReGroove sources from), and in app track/artist removal."}
                </p>
              </div>
              <div className="relative bg-gray-900/60 backdrop-blur-md rounded-lg p-6 border border-gray-800">
                <Image src="/robot-guitar.png" alt='comp' fill sizes="(max-width: 768px) 100vw, 50vw" className='absolute top-0 left-0 opacity-10 object-cover' />
                <div className='flex flex-row gap-5 w-full'>
                  <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-4 shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2 z-50">Artist Recommendations</h3>


                  </div>
                </div>
                <p className="text-gray-300 z-50">
                  {"It's impossible to keep track of all the latest and greatest artists. By offloading some of that time spent searching to modern LLMs, ReGroove hopes to connect you with artists you'll love."}
                </p>
              </div>
              <div className="relative bg-gray-900/60 backdrop-blur-md rounded-lg p-6 border border-gray-800">
                <Image src="/white-logo-album.png" alt='comp' fill sizes="(max-width: 768px) 100vw, 50vw" className='absolute -top-10 -left-10 opacity-10 object-cover'
                />
                <div className='flex flex-row gap-5 w-full'>
                  <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-4 shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className='flex items-center justify-center'>
                    <h3 className="text-xl font-semibold text-white mb-2 z-50">Automatic ReGrooving</h3>

                  </div>
                </div>
                <p className="text-gray-300 z-50">
                  For users who want to sign up, ReGroove will automatically upload a ReGrooved playlist to your account so you can check out new music while maintaining the joy of surprise.
                </p>
              </div>

            </div>
          </div>



          {/* Call to Action */}
          <div className="pb-20 pt-10 bg-gray-900/60 text-center w-full flex lg:flex-row flex-col gap-20 justify-between lg:px-[250px]">

            <div className=''>
              <h2 className="text-3xl text-white mb-4 font-regroove underline">Support the Project</h2>
              <p className="text-md text-gray-300 mb-4 font-regroove">
              </p>
              <div className=''>
                <form action="https://www.paypal.com/donate" method="post" target="_top">
                  <input type="hidden" name="hosted_button_id" value="MTGFZ8VR75T2L" />
                  <input type="image" src="https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif" name="submit" title="PayPal - The safer, easier way to pay online!" alt="Donate with PayPal button" />
                  <img alt="" src="https://www.paypal.com/en_US/i/scr/pixel.gif" width="1" height="1" />
                </form>
              </div>
            </div>

            <div className='flex flex-col gap-4 '>
              <h2 className="text-3xl text-white mb-6 font-regroove underline">Leave Feedback</h2>
              <div className='max-w-1/2'>
                <FeedbackModal></FeedbackModal>

              </div>


            </div>

          </div>
        </div>


      </main >

      {/* footer */}
      <Footer></Footer>
    </div >
  );
}; 

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}