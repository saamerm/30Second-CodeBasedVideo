import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const OutroCTA: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-end pr-8 md:pr-40 z-30 pointer-events-none">
      <div className="flex flex-col items-start md:items-end text-left md:text-right max-w-lg">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-semibold text-white tracking-tight leading-tight mb-6"
        >
          Make your event <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            accessible to everyone.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-4 pointer-events-auto"
        >
          <button
            className="group relative px-8 py-3 bg-white text-black rounded-full font-medium text-lg flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            <span>Get Started</span>
            <ChevronRight size={20} className="text-gray-500 group-hover:text-black group-hover:translate-x-1 transition-all" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default OutroCTA;