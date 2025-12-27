import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { Theme } from '../types';

interface Props {
  theme: Theme;
}

const CustomizationPanel: React.FC<Props> = ({ theme }) => {
  const isCorporate = theme === 'corporate';

  return (
    <motion.div
      initial={{ x: 50, opacity: 0, scale: 0.95 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ x: 50, opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute right-10 md:right-48 top-1/2 -translate-y-1/2 bg-[#1c1c1e]/80 backdrop-blur-2xl border border-white/10 p-5 rounded-3xl shadow-2xl z-30 w-72"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
          <Palette size={16} className="text-blue-400" />
        </div>
        <span className="font-semibold text-white text-sm tracking-wide">Appearance</span>
      </div>

      <div className="bg-black/20 rounded-xl p-1 flex relative mb-4">
        {/* Sliding Pill */}
        <motion.div 
          className="absolute top-1 bottom-1 w-[48%] bg-white/10 rounded-lg shadow-sm"
          animate={{ left: isCorporate ? '50%' : '1%' }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
        
        <div className="flex-1 py-2 text-center text-xs font-medium text-gray-300 z-10 relative">
          Default
        </div>
        <div className="flex-1 py-2 text-center text-xs font-medium text-gray-300 z-10 relative">
          Custom
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
           <div className="flex items-center space-x-3">
             <div className="w-6 h-6 rounded-full bg-blue-500 shadow-lg" />
             <span className="text-sm text-gray-200">System Blue</span>
           </div>
           {!isCorporate && <Check size={16} className="text-blue-500" />}
        </div>
        
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
           <div className="flex items-center space-x-3">
             <div className="w-6 h-6 rounded-full bg-yellow-500 shadow-lg" />
             <span className="text-sm text-gray-200">Gold Brand</span>
           </div>
           {isCorporate && <Check size={16} className="text-yellow-500" />}
        </div>
      </div>
    </motion.div>
  );
};

export default CustomizationPanel;