/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Cake, Sparkles, Volume2, Music, RefreshCw, Star } from 'lucide-react';

interface BirthdayDemoProps {
  customName?: string;
  customPrompt?: string;
  onClose?: () => void;
  isEmbed?: boolean;
}

export default function BirthdayDemo({ 
  customName = "Rahul", 
  customPrompt = "Happy Birthday to an amazing friend! Hope your day is filled with loads of fun, laughter, and cake. Wishing you success in everything you do! Here's a little digital surprise just for you.",
  onClose,
  isEmbed = false 
}: BirthdayDemoProps) {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [giftOpened, setGiftOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const toggleCandle = (index: number) => {
    setCandlesLit(prev => {
      const copy = [...prev];
      copy[index] = !copy[index];
      return copy;
    });
  };

  const resetCandles = () => {
    setCandlesLit([true, true, true, true, true]);
  };

  const activeCandlesCount = candlesLit.filter(Boolean).length;

  return (
    <div className={`relative min-h-[600px] w-full rounded-2xl overflow-hidden flex flex-col justify-between p-6 ${isEmbed ? 'h-full bg-violet-50' : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-slate-800'}`}>
      
      {/* Floating Confetti Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${['bg-pink-400', 'bg-yellow-400', 'bg-purple-400', 'bg-cyan-400'][i % 4]}`}
            initial={{ 
              x: Math.random() * 400, 
              y: -20, 
              scale: 0.3 + Math.random() * 0.7 
            }}
            animate={{ 
              y: 700, 
              x: `+= ${Math.sin(i) * 40}`,
              rotate: 360 
            }}
            transition={{ 
              duration: 8 + Math.random() * 8, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ 
              left: `${(i * 6.6)}%`,
              width: `${(8 + Math.random() * 12)}px`,
              height: `${(8 + Math.random() * 12)}px`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <span className="flex items-center gap-1.5 text-purple-600 font-display text-sm font-semibold tracking-wider uppercase bg-purple-100/60 backdrop-blur-xs px-3 py-1 rounded-full border border-purple-200/50">
          <Cake size={14} className="text-purple-600" /> Birthday Wishes Demo
        </span>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setMusicPlaying(!musicPlaying)}
            className={`p-2 rounded-full border transition-all duration-300 ${musicPlaying ? 'bg-purple-500 text-white border-purple-600' : 'bg-white/80 text-purple-500 border-purple-200 hover:bg-purple-100'}`}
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

      {/* Main Interactive Section */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-4 max-w-md mx-auto my-6">
        <h1 className="font-serif text-3xl md:text-4xl text-purple-800 font-bold tracking-tight mb-2">
          Happy Birthday, <span className="text-pink-600">{customName}!</span> ✨
        </h1>
        
        <p className="font-sans text-slate-600 text-xs md:text-sm leading-relaxed mb-6 bg-white/60 backdrop-blur-xs p-4 rounded-xl border border-white/50 shadow-xs">
          "{customPrompt}"
        </p>

        {/* Dynamic Interactive Stage */}
        <div className="w-full bg-white/70 backdrop-blur-xs rounded-2xl p-5 border border-purple-100 shadow-sm mb-6 flex flex-col items-center">
          
          <AnimatePresence mode="wait">
            {!giftOpened ? (
              <motion.div 
                key="interactive-cake"
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <p className="text-xs text-slate-500 font-display mb-4">
                  {activeCandlesCount > 0 
                    ? `Click on the candles to blow them out! 🎂 (${activeCandlesCount} left)`
                    : "Yay! All candles blown! Now open your gift box! 🎁"
                  }
                </p>

                {/* The Interactive Cake */}
                <div className="relative flex flex-col items-center justify-end h-28 w-44 mb-4">
                  {/* Candles */}
                  <div className="flex gap-4 absolute bottom-14 z-20">
                    {candlesLit.map((isLit, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => toggleCandle(idx)} 
                        className="cursor-pointer flex flex-col items-center"
                      >
                        {/* Flame */}
                        <AnimatePresence>
                          {isLit && (
                            <motion.div 
                              className="w-2.5 h-3.5 bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full animate-pulse shadow-[0_0_10px_#f59e0b]"
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0 }}
                            />
                          )}
                        </AnimatePresence>
                        {/* Candle Stick */}
                        <div className={`w-1.5 h-7 rounded-sm ${idx % 2 === 0 ? 'bg-pink-400' : 'bg-cyan-400'}`} />
                      </div>
                    ))}
                  </div>

                  {/* Cake body */}
                  <div className="w-36 h-10 bg-pink-100 border-2 border-pink-200 rounded-t-lg relative z-10 flex items-center justify-around">
                    <div className="w-3 h-3 bg-red-400 rounded-full shadow-xs" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-xs" />
                    <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-xs" />
                    <div className="w-3 h-3 bg-purple-400 rounded-full shadow-xs" />
                  </div>
                  <div className="w-40 h-8 bg-purple-200 border-x-2 border-b-2 border-purple-300 rounded-b-lg relative z-10 flex justify-center items-center">
                    <span className="text-[10px] font-display font-bold uppercase text-purple-700 tracking-wider">Sweet Memories</span>
                  </div>
                </div>

                {activeCandlesCount === 0 && (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setGiftOpened(true)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-display text-xs font-semibold px-5 py-2 rounded-full flex items-center gap-1.5 shadow-md cursor-pointer mt-2"
                  >
                    <Gift size={14} /> Open Birthday Gift
                  </motion.button>
                )}

                {activeCandlesCount < 5 && (
                  <button 
                    onClick={resetCandles}
                    className="mt-3 text-slate-400 hover:text-slate-600 flex items-center gap-1 text-[10px] uppercase tracking-wider font-mono"
                  >
                    <RefreshCw size={10} /> Relight Candles
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="gift-unveiled"
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <Gift size={32} className="text-pink-500 fill-pink-100" />
                </div>

                <h3 className="font-display font-bold text-slate-800 text-sm mb-2 flex items-center gap-1">
                  <Sparkles size={14} className="text-yellow-500 animate-spin" /> Special Surprise Unlocked!
                </h3>
                
                <p className="text-xs text-slate-600 leading-relaxed max-w-xs mb-4">
                  "Every single moment spent with you is like a gift. Hope your special day is as incredible as you are! Wishing you 365 days of infinite smiles."
                </p>

                <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 flex gap-2 items-center text-left">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-lg">📸</div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 font-display">Custom Virtual Scrapbook</h4>
                    <p className="text-[10px] text-slate-500">Includes 12 premium high-res photos slider.</p>
                  </div>
                </div>

                <button 
                  onClick={() => setGiftOpened(false)}
                  className="mt-4 text-purple-600 hover:text-purple-700 text-[10px] font-mono uppercase tracking-wider font-bold"
                >
                  Back to Cake
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-200/40 pt-4">
        <span>Curated with warmth & friendship</span>
        <span className="font-mono bg-purple-100/40 text-purple-600 px-2 py-0.5 rounded-full">Template: #BDAY-01</span>
      </div>

      {/* Simulated Background Song */}
      {musicPlaying && (
        <div className="hidden">
          <iframe 
            src="https://www.youtube.com/embed/S_T168V-920?autoplay=1&loop=1&playlist=S_T168V-920" 
            allow="autoplay"
            title="bg-music"
          />
        </div>
      )}
    </div>
  );
}
