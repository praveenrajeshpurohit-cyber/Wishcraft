/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Music, Star, Volume2, HeartHandshake } from 'lucide-react';

interface ValentineDemoProps {
  customName?: string;
  customPrompt?: string;
  onClose?: () => void;
  isEmbed?: boolean;
}

export default function ValentineDemo({ 
  customName = "Ananya", 
  customPrompt = "Since the day we met, my world has been brighter. I want to build a million memories with you. Will you be mine forever?",
  onClose,
  isEmbed = false 
}: ValentineDemoProps) {
  const [yesClicked, setYesClicked] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const moveNoButton = () => {
    const maxX = 160;
    const maxY = 100;
    const randomX = (Math.random() - 0.5) * 2 * maxX;
    const randomY = (Math.random() - 0.5) * 2 * maxY;
    
    setNoBtnPos({ x: randomX, y: randomY });
    setNoCount(prev => prev + 1);
  };

  const getNoButtonText = () => {
    const texts = [
      "No",
      "Are you sure?",
      "Think again! 😉",
      "Please? 🥺",
      "What if I buy you momos? 🥟",
      "Don't do this to me... 💔",
      "You're breaking my heart 😭",
      "Just click Yes! ❤️"
    ];
    return texts[Math.min(noCount, texts.length - 1)];
  };

  return (
    <div className={`relative min-h-[600px] w-full rounded-2xl overflow-hidden flex flex-col justify-between p-6 ${isEmbed ? 'h-full bg-rose-50' : 'bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 text-slate-800'}`}>
      
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-300"
            initial={{ 
              x: Math.random() * 400, 
              y: 600, 
              scale: 0.5 + Math.random() * 0.8,
              opacity: 0.2 + Math.random() * 0.6 
            }}
            animate={{ 
              y: -100, 
              x: `+= ${Math.sin(i) * 30}`,
              rotate: 360 
            }}
            transition={{ 
              duration: 10 + Math.random() * 15, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ left: `${(i * 8.3)}%` }}
          >
            <Heart fill="currentColor" size={24} />
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <span className="flex items-center gap-1.5 text-rose-500 font-display text-sm font-semibold tracking-wider uppercase bg-rose-100/60 backdrop-blur-xs px-3 py-1 rounded-full border border-rose-200/50">
          <Heart size={14} className="fill-rose-500 animate-pulse" /> Valentine's Proposal Demo
        </span>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setMusicPlaying(!musicPlaying)}
            className={`p-2 rounded-full border transition-all duration-300 ${musicPlaying ? 'bg-rose-500 text-white border-rose-600' : 'bg-white/80 text-rose-500 border-rose-200 hover:bg-rose-100'}`}
          >
            {musicPlaying ? <Volume2 size={16} /> : <Music size={16} />}
          </button>
          {onClose && (
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 px-3 py-1 text-sm bg-white/80 border border-slate-200 rounded-full transition-colors"
            >
              Close Preview
            </button>
          )}
        </div>
      </div>

      {/* Main Content Card */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-4 max-w-md mx-auto my-8">
        <AnimatePresence mode="wait">
          {!yesClicked ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center"
            >
              {/* Cute heart box */}
              <motion.div 
                className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mb-6 shadow-md border-2 border-rose-200"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart size={44} className="text-rose-500 fill-rose-500" />
              </motion.div>

              <h1 className="font-serif text-3xl md:text-4xl text-rose-700 font-bold tracking-tight mb-4">
                Hey {customName},
              </h1>

              <p className="font-sans text-slate-600 text-sm md:text-base leading-relaxed mb-8 bg-white/40 backdrop-blur-xs p-4 rounded-xl border border-white/50 shadow-xs">
                "{customPrompt}"
              </p>

              <h3 className="font-display text-lg font-medium text-slate-700 mb-6 flex items-center gap-2">
                Will you be my Valentine? 💖
              </h3>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 justify-center relative min-h-[60px] w-full">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setYesClicked(true)}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-display font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer relative z-10"
                >
                  <Sparkles size={18} /> Yes! I Do!
                </motion.button>

                {/* Flying No Button */}
                <motion.button
                  style={{
                    position: noBtnPos.x !== 0 || noBtnPos.y !== 0 ? 'absolute' : 'relative',
                  }}
                  animate={{
                    x: noBtnPos.x,
                    y: noBtnPos.y,
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 15 }}
                  onMouseEnter={moveNoButton}
                  onClick={moveNoButton}
                  className="bg-white/80 hover:bg-slate-100 text-slate-500 font-display font-medium px-6 py-3 rounded-full border border-slate-200 shadow-sm whitespace-nowrap cursor-pointer"
                >
                  {getNoButtonText()}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-md border-2 border-green-200">
                <HeartHandshake size={44} className="text-green-500 fill-green-100" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-serif text-3xl text-rose-600 font-bold tracking-tight mb-4 flex items-center justify-center gap-2">
                  She Said YES! 🎉
                </h2>
                
                <p className="font-sans text-slate-600 text-sm md:text-base leading-relaxed mb-6 bg-white/80 backdrop-blur-xs p-5 rounded-xl border border-green-200 shadow-xs">
                  Yay! ❤️ Your response has filled my heart with endless joy. This marks the beginning of our beautiful, custom, digital story. 🌹
                </p>

                <div className="flex justify-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-rose-500 bg-rose-50 border border-rose-200 rounded-full px-3 py-1 font-mono">
                    <Star size={12} className="fill-rose-500" /> Music Enabled
                  </span>
                  <span className="flex items-center gap-1 text-xs text-rose-500 bg-rose-50 border border-rose-200 rounded-full px-3 py-1 font-mono">
                    Custom Photos Attached
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-200/40 pt-4">
        <span>Designed with infinite love</span>
        <span className="font-mono bg-rose-100/30 text-rose-500 px-2 py-0.5 rounded-full">Proposal ID: #VAL-739</span>
      </div>

      {/* Simulated Background Song */}
      {musicPlaying && (
        <div className="hidden">
          <iframe 
            src="https://www.youtube.com/embed/gJLVTKhTnog?autoplay=1&loop=1&playlist=gJLVTKhTnog" 
            allow="autoplay"
            title="bg-music"
          />
        </div>
      )}
    </div>
  );
}
