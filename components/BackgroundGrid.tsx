import React from 'react';
import { motion } from 'framer-motion';

const BackgroundGrid: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">
      {/* Subtle Ambient Light (Top Right) */}
      <motion.div 
        animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-blue-900/20 blur-[120px] rounded-full" 
      />

      {/* Subtle Ambient Light (Bottom Left) */}
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-[20%] -left-[10%] w-[800px] h-[800px] bg-indigo-900/10 blur-[120px] rounded-full" 
      />

      {/* Center Spotlight (Subtle) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,rgba(0,0,0,0)_60%)]" />
      
      {/* Noise Texture for Realism */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
    </div>
  );
};

export default BackgroundGrid;