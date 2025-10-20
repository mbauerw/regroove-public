import React from "react"
import { motion } from 'framer-motion';

const HowItWorks = () => {

  return (

    <div className="mt-20">
      <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          {/* <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            1
          </div> */}
          <h3 className="text-xl font-semibold text-white mb-2">Connect Spotify</h3>
          <p className="text-gray-300">
            Drag and Drop a playlist directly from the Spotify App to ReGroove it
          </p>
        </div>
        <div className="text-center">
          {/* <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            2
          </div> */}
          <h3 className="text-xl font-semibold text-white mb-2">Analyze & Create</h3>
          <p className="text-gray-300">
            Connect your Spotify Profile to mix and match multiple playlists and get personalized music suggestions
          </p>
        </div>
        <div className="text-center">
          {/* <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
            3
          </div> */}
          <h3 className="text-xl font-semibold text-white mb-2">Enjoy & Share</h3>
          <p className="text-gray-300">
            Listen to your unique playlists and share them with friends on Spotify.
          </p>
        </div>
      </div>
    </div>


  )
}

export default HowItWorks;