import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Globe, Wifi } from 'lucide-react';
import { Theme } from '../types';

interface PhoneMockupProps {
  elapsed: number;
  theme: Theme;
  isOutro: boolean;
}

const PhoneMockup: React.FC<PhoneMockupProps> = ({ elapsed, theme, isOutro }) => {
  // Timing Logic Checks
  const showMic = elapsed >= 5 && elapsed < 10;
  const showText = elapsed >= 10;
  const splitText = elapsed >= 12;
  
  // Theme Styles (Apple Style: Modern Blue vs Premium Gold)
  const isDefault = theme === 'neon'; // Renaming internal logic conceptually
  
  // Frame Style - Graphite/Titanium
  const frameStyle = "bg-[#1c1c1e] border-[#3a3a3c] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]";

  // App UI Styles
  const headerBg = isDefault
    ? "bg-white/5 border-b border-white/10"
    : "bg-[#1a1a1a]/90 border-b border-yellow-500/20";

  const appBg = isDefault
    ? "bg-gradient-to-b from-[#000000] to-[#111111]"
    : "bg-gradient-to-b from-[#000000] to-[#1a1a1a]";

  const accentColor = isDefault ? "text-blue-500" : "text-yellow-500";
  const bubblePrimary = isDefault
    ? "bg-blue-600 text-white"
    : "bg-yellow-600 text-black";
    
  const bubbleSecondary = "bg-[#2c2c2e] text-white";

  return (
    <motion.div
      className={`relative w-[300px] h-[600px] rounded-[50px] border-[6px] overflow-hidden z-20 ${frameStyle}`}
      initial={{ y: 800, rotateX: 20 }}
      animate={{ 
        y: 0, 
        rotateX: isOutro ? 0 : 5, 
        rotateY: isOutro ? 0 : -10, 
        scale: isOutro ? 0.75 : 1,
        x: isOutro ? -180 : 0
      }}
      transition={{ 
        type: "spring", 
        stiffness: 50, 
        damping: 20,
        mass: 1
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic Island Area */}
      <div className="absolute top-0 left-0 right-0 h-14 z-50 flex justify-center pt-2 pointer-events-none">
        <div className="w-[100px] h-[30px] bg-black rounded-full" />
      </div>

      {/* Screen Content */}
      <div className={`w-full h-full flex flex-col ${appBg} transition-colors duration-700`}>
        
        {/* Status Bar Mock */}
        <div className="w-full h-12 flex justify-between items-center px-6 pt-2 text-[10px] text-white font-medium z-40 opacity-80">
          <span>9:41</span>
          <div className="flex gap-1.5">
            <Wifi size={12} />
            <div className="w-4 h-2.5 bg-white rounded-[2px]" />
          </div>
        </div>

        {/* Header */}
        <motion.div 
          className={`px-6 py-4 flex items-center justify-between backdrop-blur-xl z-30 transition-colors duration-500 ${headerBg}`}
        >
          <div className="flex items-center gap-2">
            <Globe className={accentColor} size={20} />
            <span className="text-white font-semibold tracking-tight text-sm">CC Live</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-white/10" />
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 p-4 relative flex flex-col">
          <AnimatePresence mode="wait">
            {/* Phase 1: Siri-like Mic Interaction */}
            {showMic && !showText && (
              <motion.div
                key="mic-phase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 flex items-center justify-center flex-col -mt-20"
              >
                {/* Clean Siri-style Orb */}
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`absolute w-32 h-32 rounded-full blur-2xl ${isDefault ? 'bg-blue-500/30' : 'bg-yellow-500/30'}`}
                  />
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-md bg-white/10 border border-white/5`}>
                    <Mic className="text-white" size={24} />
                  </div>
                </div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 text-gray-400 font-medium text-sm tracking-wide"
                >
                  Listening...
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto flex flex-col space-y-3 pb-8">
            <AnimatePresence>
              {/* English Bubble */}
              {showText && (
                <motion.div
                  layout
                  key="english"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`p-3.5 rounded-2xl rounded-bl-none max-w-[85%] self-start shadow-sm ${bubbleSecondary}`}
                >
                  <p className="text-[15px] leading-relaxed">Welcome to the event.</p>
                </motion.div>
              )}

              {/* Translations */}
              {showText && splitText && (
                <>
                  <motion.div
                    layout
                    key="spanish"
                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                    className={`p-3.5 rounded-2xl rounded-br-none max-w-[85%] self-end shadow-md transition-colors duration-500 ${bubblePrimary}`}
                  >
                    <p className="text-[15px] font-medium leading-relaxed">Bienvenido al evento.</p>
                  </motion.div>

                  <motion.div
                    layout
                    key="german"
                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className={`p-3.5 rounded-2xl rounded-br-none max-w-[85%] self-end shadow-md transition-colors duration-500 ${bubblePrimary}`}
                  >
                    <p className="text-[15px] font-medium leading-relaxed">Willkommen beim Event.</p>
                  </motion.div>
                  
                  <motion.div
                    layout
                    key="french"
                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                    className={`p-3.5 rounded-2xl rounded-br-none max-w-[85%] self-end shadow-md transition-colors duration-500 ${bubblePrimary}`}
                  >
                    <p className="text-[15px] font-medium leading-relaxed">Bienvenue à l'événement.</p>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Screen Glare */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent z-50" />
    </motion.div>
  );
};

export default PhoneMockup;