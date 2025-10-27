import React from "react"
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';
import { IoIosMusicalNotes} from "react-icons/io";
import { FaSpotify, FaHeadphonesAlt } from "react-icons/fa";
import { ImHeadphones } from "react-icons/im";




const HowItWorks = () => {

  return (

    <div className="flex flex-col gap-y-4 justify-center items-center overflow-hidden">
      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{
          once: false,  // Animate every time
          amount: 1   // Trigger when 80% visible
        }}
        transition={{
          duration: 1.5,
          delay: 0,
          ease: [0.25, 0.4, 0.25, 1]
        }}
        className="text-5xl font-bold text-white text-center">
          How It Works 
      </motion.h2>

      <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{
        once: false,  // Animate every time
        amount: .5   // Trigger when 80% visible
      }}
      transition={{
        duration: 1.5,
        delay: 0,
        ease: "easeOut"
      }}
       className="bg-white h-1 w-[70%]">

       </motion.div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .5   // Trigger when 80% visible
          }}
          transition={{
            duration: 1.5,
            delay: 0,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="text-center">
          <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            <IoIosMusicalNotes className="w-10 h-10 text-neutral-900"/>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Choose a Playlist</h3>
          <p className="text-gray-300">
            Drag and Drop a playlist directly from the Spotify App onto the Vinyl Record below. If you want to ReGroove one of Spotify's recommended playlists, make a copy first by adding the songs to a new playlist and drop the copy.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .5   // Trigger when 80% visible
          }}
          transition={{
            duration: 1.5,
            delay: 0,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="text-center">
          <div className="w-16 h-16 bg-cyan-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            <FaSpotify className='w-10 h-10 text-green-400'></FaSpotify>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Connect Spotify</h3>
          <p className="text-gray-300">
            Connect your Spotify Profile to mix and match multiple playlists and get personalized music suggestions
          </p>
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{
            once: false,  // Animate every time
            amount: .5   // Trigger when 80% visible
          }}
          transition={{
            duration: 1.5,
            delay: 0,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="text-center">
          <div className="w-16 h-16 bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
          <ImHeadphones className='w-10 h-10 text-neutral-900' />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Enjoy & Share</h3>
          <p className="text-gray-300">
            Listen to your unique playlists and share them with friends on Spotify.
          </p>
        </motion.div>
      </div>
    </div >


  )
}

export default HowItWorks;