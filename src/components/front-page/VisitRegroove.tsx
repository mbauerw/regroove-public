import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from 'framer-motion';
import Image from "next/image";

const VisitRegroove = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const leftInView = useInView(leftRef, { once: true, amount: 0.3 });
  const rightInView = useInView(rightRef, { once: true, amount: 0.2 });

  return (
    <div className="h-[80vh] w-full bg-black grid grid-rows-2 md:grid-rows-1 md:grid-cols-2"> 
      <div className="flex h-full items-center justify-center" ref={leftRef}>
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={leftInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Link href="https://open.spotify.com/user/31f6f6d7iovpo5mj4y4fxd4lyqjq" target="_blank" rel="noopener noreferrer">
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center group text-green-500 transition-colors cursor-pointer leading-relaxed">
              Visit <span className="group-hover:text-cyan-500 text-cyan-600 transition-colors">ReGroove</span> <br />Spotify Profile
            </h2>
          </Link>
        </motion.div>
      </div>

      {/* Right Half - Image */}
      <div className="h-full flex items-center justify-center" ref={rightRef}>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={rightInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-3/4 h-3/4 rounded-lg overflow-hidden"
        >
          <Link href="https://open.spotify.com/user/31f6f6d7iovpo5mj4y4fxd4lyqjq" target="_blank" rel="noopener noreferrer">
            <Image
              src="/regroove-studio.png"
              alt="ReGroove"
              fill
              className="object-cover"
            />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default VisitRegroove;