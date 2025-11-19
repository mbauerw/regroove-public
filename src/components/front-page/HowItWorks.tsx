import React, { useState } from "react"
import { motion, AnimatePresence } from 'framer-motion';
import { Music, X } from 'lucide-react';
import { IoIosMusicalNotes} from "react-icons/io";
import { FaSpotify, FaHeadphonesAlt } from "react-icons/fa";
import { ImHeadphones } from "react-icons/im";
import Image from "next/image"
import Link from "next/link";

const HowItWorks = () => {
  // State to control modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-y-4 justify-center items-center overflow-hidden py-20">
      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{
          once: false,
          amount: .2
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
          once: false,
          amount: .5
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
            once: false,
            amount: .5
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
            {`Decide which playlists you want ReGrooved. Up to five playlists per day for users who haven't signed up. `}
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{
            once: false,
            amount: .5
          }}
          transition={{
            duration: 1.5,
            delay: 0,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          className="text-center">
          <div className="w-16 h-16 bg-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            <Image src="/black-logo-album.png" alt="white album" width={50} height={50} style={{width: '50px', height: 'auto' }} />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">ReGroove Them</h3>
          <p className="text-gray-300">
            Drag and Drop your playlists directly from the Spotify App onto the area below{' '}
            <span 
              onClick={() => setIsModalOpen(true)}
              className="text-green-400 cursor-pointer hover:text-green-300 underline"
            >
              (demo)
            </span>
            . ReGroove will automatically generate a new playlist with fresh songs based on your selections.
          </p>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{
            once: false,
            amount: .5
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
            {`Connect your Spotify Account to have the playlist uploaded directly to your profile. If you'd rather not connect your account, your playlist will automatically be uploaded to the public `}
            <span><Link href="https://open.spotify.com/user/31f6f6d7iovpo5mj4y4fxd4lyqjq" target="_blank" className="text-cyan-600">ReGroove account </Link></span>{`and you can access it from there!`}
          </p>
        </motion.div>
      </div>

      {/* Modal with Video Player */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 rounded-lg p-4 max-w-4xl w-full relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Video Player */}
              <video
                className="w-full rounded"
                controls
                autoPlay
              >
                <source src="/regroove-demo.mov" type="video/quicktime" />
                <source src="/regroove-demo-720.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HowItWorks;