import React from 'react';
import { motion } from 'framer-motion';

const IntroScene: React.FC = () => {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} // Apple-style ease
    >
      <div className="relative flex flex-col items-center">
        {/* Logo Reveal */}
        <motion.div
          initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img 
            src="https://conferencecaptioning.com/images/logo-white.svg" 
            alt="Logo" 
            className="w-24 h-24 md:w-32 md:h-32 mb-8 drop-shadow-2xl"
          />
        </motion.div>

        {/* Text Reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "circOut" }}
            className="text-3xl md:text-5xl font-medium tracking-tight text-white text-center"
          >
            ConferenceCaptioning
          </motion.h1>
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-4 text-gray-400 text-lg tracking-wide font-light"
        >
          Universal Live Translation
        </motion.p>
      </div>
    </motion.div>
  );
};

export default IntroScene;