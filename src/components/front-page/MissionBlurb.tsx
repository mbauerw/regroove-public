import React from "react"
import { motion } from 'framer-motion';


const MissionBlurb = () => {
  return (
    <div>
      <motion.span
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1}}
        viewport={{
          once: false,  // Animate every time
          amount: 1   // Trigger when 80% visible
        }}
        transition={{
          duration: .6
        }}
        className="inline-block"
      >
        <p className="text-2xl md:text-3xl text-gray-300 mb-8 max-w-[900px] mx-auto p-5">
         {`  ReGroove automatically finds songs based on your track history to ensure you only get the freshest tunes.
          Drop a playlist to get new songs from your favorite artists or browse the playlists made by fellow music lovers. Let ReGroove find the songs you didn't know you wanted to hear. `}
        </p>
      </motion.span>

      {/* <motion.div
        initial={{ rotate: -10, scale: 0.8, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
        viewport={{
          once: false,  // Animate every time
          amount: 0.8   // Trigger when 80% visible
        }}
        transition={{ duration: 0.6 }}
        className=""
      >
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-[800px] mx-auto">
          ReGroove automatically finds songs based on your track history to ensure you only get the freshest tunes.
          Drop a playlist to get new songs from your favorite artists or choose a genre and let ReGroove do the rest. Let ReGroove find the songs you didn't know you wanted to hear.
        </p>
      </motion.div> */}
    </div>
  )
}

export default MissionBlurb