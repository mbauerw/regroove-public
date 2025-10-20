'use client'

import React from "react";
import SpotifyPlayer from "../SpotifyPlayer";
import Link from "next/link";
import { Session } from "next-auth";
import { motion } from 'framer-motion';


interface HeroProps {
  playerLink: string;
  session: Session | null;
}

const Hero: React.FC<HeroProps> = ({ playerLink, session }) => {

  // Animation for container - staggers children
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .3,
        delayChildren: 0.5
      }
    }
  };

  // Animation for each text element
  const itemVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.4, 0.25, 1]
      }
    }
  };

  // For word-by-word animation
  const words = "Welcome to our amazing website".split(" ");

  // For split text lines
  const lines = [
    "Transform Your Vision",
    "Into Reality"
  ];

  return (
    <div className="text-center">


      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-x-3 gap-y-2 text-4xl md:text-6xl font-extrabold mb-6 p-5 "
      >
        <motion.span
          variants={{
            hidden: { y: 20, opacity: 0 },  // Starting state (below)
            visible: {
              y: 0,
              opacity: 1,
              transition: {
                duration: 1,
                ease: [0.25, 0.4, 0.25, 1]
              }
            }   // Ending state (in place)
          }}
          className=" text-white inline-block"
        >
          Always Fresh
        </motion.span>

        <span className="block">
          <motion.span
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { x: -20, opacity: 0 },  // Starting state (below)
              visible: {
                x: 0,
                opacity: 1,
                transition: {
                  duration: 1,
                  ease: [0.25, 0.4, 0.25, 1]
                }
              }   // Ending state (in place)
            }}
            className="text-green-400"
          >
            Spotify
          </motion.span>
          {' '}
          <motion.span
            variants={{
              hidden: { x: 20, opacity: 0 },  // Starting state (below)
              visible: {
                x: 0,
                opacity: 1,
                transition: {
                  duration: 1,
                  ease: [0.25, 0.4, 0.25, 1]
                }
              }
            }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 inline-block pb-5"
          >
            Playlists
          </motion.span>
        </span>
      </motion.div>

      {/* <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
        Always Fresh
        <span className="block">
          <span className="text-green-400">Spotify</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Playlists</span>
        </span>
      </h1> */}

      <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-[800px] mx-auto">
        ReGroove automatically finds songs based on your track history to ensure you only get the freshest tunes.
        Drop a playlist to get new songs from your favorite artists or choose a genre and let ReGroove do the rest. Let ReGroove find the songs you didn't know you wanted to hear.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <SpotifyPlayer trackId={playerLink} />
        {session ? (
          <div></div>
        ) : (
          <>
            <Link
              href="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg"
            >
              Make Me a Playlist
            </Link>
            <Link
              href="/login"
              className="bg-gray-800/80 hover:bg-gray-700/80 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors backdrop-blur-sm border border-gray-700"
            >
              Sign In
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Hero;