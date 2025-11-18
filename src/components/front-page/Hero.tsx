'use client'

import React from "react";
import SpotifyPlayer from "../SpotifyPlayer";
import Link from "next/link";
import { Session } from "next-auth";
import { motion } from 'framer-motion';
import MissionBlurb from "./MissionBlurb";

interface HeroProps {
  playerLink: string | undefined;
  session: Session | null;
}

const Hero: React.FC<HeroProps> = ({ playerLink, session }) => {
  

  return (
    <div className="text-center grid grid-rows-1 min-h-[80vh]">
      <div className="flex flex-col gap-y-2 text-6xl md:text-7xl font-extrabold mb-6 items-center justify-center">
        {/* Always Fresh - slides up */}
        <motion.span
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .8   // Trigger when 80% visible
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="text-white inline-block"
        >
          Always Fresh
        </motion.span>

        <span className="block">
          {/* Spotify - slides from left */}
          <motion.span
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .8   // Trigger when 80% visible
          }}
            transition={{
              duration: 0.6,
              delay: 0.5,
              ease: [0.25, 0.4, 0.25, 1]
            }}
            className="text-green-400 inline-block"
          >
            Spotify
          </motion.span>
          {' '}
          {/* Playlists - slides from right */}
          <motion.span
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .8   // Trigger when 80% visible
          }}
            transition={{
              duration: 0.6,
              delay: 0.8,
              ease: [0.25, 0.4, 0.25, 1]
            }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 inline-block pb-5"
          >
            Playlists
          </motion.span>
        </span>
      </div>
      
        {/* <MissionBlurb></MissionBlurb> */}
      


      {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              Sign Up
            </Link>
          </>
        )}
      </div> */}
    </div>
  )
}

export default Hero;