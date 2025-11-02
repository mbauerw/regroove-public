import React from "react"
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';
import { IoIosMusicalNotes} from "react-icons/io";
import { FaSpotify, FaHeadphonesAlt } from "react-icons/fa";
import { ImHeadphones } from "react-icons/im";
import Image from "next/image"




const HowItWorks = () => {

  return (

    <div className="flex flex-col gap-y-4 justify-center items-center overflow-hidden py-10">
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
          <h3 className="text-xl font-semibold text-white mb-2">Choose Your Playlists</h3>
          <p className="text-gray-300">
            Decide which playlists you want ReGrooved. Up to three playlists at a time. 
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
          <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            <Image src="/black-logo-album.png" alt="white album" width={50} height={50} />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">ReGroove Them</h3>
          <p className="text-gray-300">
            Drag and Drop your playlists directly from the Spotify App onto the area below. ReGroove will automatically generate a new playlist with fresh songs based on your selections.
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
          <div className="w-16 h-16 bg-cyan-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            <FaSpotify className='w-10 h-10 text-green-400'></FaSpotify>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Connect Spotify</h3>
          <p className="text-gray-300">
            Connect your Spotify Account to have the playlist uploaded directly to your profile. If you'd rather not connect your account, upload the playlist to the public ReGroove account and access it from there!
          </p>
        </motion.div>
      </div>
    </div >


  )
}

export default HowItWorks;