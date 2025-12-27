import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundGrid from './components/BackgroundGrid';
import IntroScene from './components/IntroScene';
import PhoneMockup from './components/PhoneMockup';
import CustomizationPanel from './components/CustomizationPanel';
import OutroCTA from './components/OutroCTA';
import { Theme } from './types';

const TOTAL_DURATION = 30;

const App: React.FC = () => {
  const [elapsed, setElapsed] = useState(0);
  const [theme, setTheme] = useState<Theme>('neon');

  // Timer Logic
  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = (now - startTime) / 1000;
      setElapsed(diff);

      // Animation Events Triggered by Time
      // Switch to "Corporate" (Gold/Dark) around 17s
      if (diff >= 17 && diff < 17.5) {
        setTheme('corporate');
      }
      
      if (diff >= TOTAL_DURATION) {
        clearInterval(interval);
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  // Phase Calculations
  const isIntro = elapsed < 5;
  const isDemo = elapsed >= 5 && elapsed < 22;
  const isCustomization = elapsed >= 15 && elapsed < 22;
  const isOutro = elapsed >= 22;

  // Formatting timer for display
  const timeLeft = Math.max(0, TOTAL_DURATION - elapsed).toFixed(1);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white selection:bg-blue-500 selection:text-white">
      {/* Development Timer (Top Right) */}
      <div className="absolute top-4 right-4 z-[100] font-mono text-[10px] text-gray-500 bg-black/40 px-2 py-1 rounded border border-white/10 backdrop-blur-md">
        {elapsed.toFixed(1)}s
      </div>

      <BackgroundGrid />

      <AnimatePresence>
        {isIntro && <IntroScene key="intro" />}
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        {/* The Phone exists from 5s onwards */}
        {elapsed >= 5 && (
           <PhoneMockup 
             elapsed={elapsed} 
             theme={theme} 
             isOutro={isOutro}
           />
        )}
      </div>

      <AnimatePresence>
        {isCustomization && (
          <CustomizationPanel key="custom-panel" theme={theme} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOutro && <OutroCTA key="outro" />}
      </AnimatePresence>
    </div>
  );
};

export default App;