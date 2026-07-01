/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, Compass, MapPin, Smile, MessageSquareHeart, Sparkles } from 'lucide-react';

interface AnniversaryDemoProps {
  customName?: string;
  customPrompt?: string;
  onClose?: () => void;
  isEmbed?: boolean;
}

export default function AnniversaryDemo({ 
  customName = "Simran", 
  customPrompt = "Happy 3rd Anniversary! These 3 years have been the best years of my life. From sharing a coffee on our first date to making big life plans together, you've made every moment special. I love you to the moon and back.",
  onClose,
  isEmbed = false 
}: AnniversaryDemoProps) {
  const [timeTogether, setTimeTogether] = useState({
    years: 3,
    days: 42,
    hours: 14,
    minutes: 32,
    seconds: 15
  });

  const [lovePercentage, setLovePercentage] = useState<number | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [calcNames, setCalcNames] = useState({ name1: "Praveen", name2: customName });

  // Update second ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeTogether(prev => {
        let sec = prev.seconds + 1;
        let min = prev.minutes;
        let hr = prev.hours;
        let d = prev.days;
        let y = prev.years;

        if (sec >= 60) {
          sec = 0;
          min += 1;
        }
        if (min >= 60) {
          min = 0;
          hr += 1;
        }
        if (hr >= 24) {
          hr = 0;
          d += 1;
        }
        if (d >= 365) {
          d = 0;
          y += 1;
        }

        return { years: y, days: d, hours: hr, minutes: min, seconds: sec };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const calculateLove = () => {
    if (!calcNames.name1 || !calcNames.name2) return;
    setCalculating(true);
    setLovePercentage(null);
    
    setTimeout(() => {
      // Semi-random algorithm but stable based on characters
      const combined = (calcNames.name1 + calcNames.name2).toLowerCase();
      let sum = 0;
      for (let i = 0; i < combined.length; i++) {
        sum += combined.charCodeAt(i);
      }
      const percentage = 85 + (sum % 16); // Always between 85% and 100% for couples!
      setLovePercentage(percentage);
      setCalculating(false);
    }, 1500);
  };

  const milestones = [
    { date: "Oct 12, 2023", title: "First Meet ☕", desc: "It started with a casual chat and a warm coffee date, but we both knew it was special." },
    { date: "Feb 14, 2024", title: "We Said Yes 💖", desc: "Under a sky full of stars, we made our promises to stick together." },
    { date: "Aug 20, 2024", title: "First Travel ⛰️", desc: "Escaped to the serene mountains, sharing campfire songs and midnight secrets." },
    { date: "Oct 12, 2025", title: "Our Anniversary 🌹", desc: "Celebrating 2 incredible years, looking forward to a lifetime of adventures together." }
  ];

  return (
    <div className={`relative min-h-[600px] w-full rounded-2xl overflow-hidden flex flex-col justify-between p-6 ${isEmbed ? 'h-full bg-slate-900 text-slate-100' : 'bg-gradient-to-br from-slate-950 via-rose-950 to-slate-950 text-slate-100 shadow-xl border border-rose-900/40'}`}>
      
      {/* Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400"
            initial={{ 
              x: Math.random() * 400, 
              y: 500, 
              scale: 0.4 + Math.random() * 0.6,
              opacity: 0.1 + Math.random() * 0.4
            }}
            animate={{ 
              y: -10, 
              opacity: [0.1, 0.6, 0.1],
              scale: [0.4, 0.8, 0.4]
            }}
            transition={{ 
              duration: 5 + Math.random() * 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            style={{ left: `${(i * 12.5)}%` }}
          >
            <Sparkles size={16} />
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <span className="flex items-center gap-1.5 text-rose-400 font-display text-sm font-semibold tracking-wider uppercase bg-rose-950/70 backdrop-blur-xs px-3 py-1 rounded-full border border-rose-900/50">
          <Heart size={14} className="fill-rose-500 text-rose-500 animate-pulse" /> Anniversary Journey Demo
        </span>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 px-3 py-1 text-xs bg-white/10 border border-slate-700 rounded-full transition-colors"
          >
            Close Preview
          </button>
        )}
      </div>

      {/* Content Canvas */}
      <div className="relative z-10 flex-1 flex flex-col items-center max-w-lg mx-auto w-full my-6 overflow-y-auto max-h-[460px] pr-1">
        
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-center tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-pink-400 mb-2">
          Forever Together
        </h2>
        
        <p className="font-mono text-[10px] text-pink-400 uppercase tracking-widest text-center mb-6">
          3 Years & Counting
        </p>

        {/* Live Ticker Box */}
        <div className="w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 mb-6 flex flex-col items-center">
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Our Love Timer</p>
          <div className="grid grid-cols-5 gap-2 text-center w-full max-w-sm">
            {[
              { val: timeTogether.years, label: "Years" },
              { val: timeTogether.days, label: "Days" },
              { val: timeTogether.hours, label: "Hours" },
              { val: timeTogether.minutes, label: "Mins" },
              { val: timeTogether.seconds, label: "Secs" }
            ].map((unit, idx) => (
              <div key={idx} className="bg-rose-950/30 border border-rose-900/30 rounded-lg py-1 px-1.5">
                <span className="font-mono font-bold text-lg md:text-xl text-rose-300">{String(unit.val).padStart(2, '0')}</span>
                <span className="block text-[8px] uppercase font-display text-slate-400 mt-0.5">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customized Prompt */}
        <p className="font-sans text-xs md:text-sm text-slate-300 text-center leading-relaxed mb-6 italic bg-slate-900/50 p-4 rounded-xl border border-white/5 max-w-md">
          "{customPrompt}"
        </p>

        {/* Journey Timeline */}
        <div className="w-full max-w-md text-left mb-6 pl-4">
          <h3 className="font-display font-semibold text-xs text-pink-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Compass size={14} /> Our Romantic Milestones
          </h3>
          
          <div className="relative border-l-2 border-rose-900/30 pl-6 ml-2 space-y-5">
            {milestones.map((item, index) => (
              <div key={index} className="relative">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-slate-950 flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full" />
                </div>
                
                <span className="text-[10px] font-mono text-pink-400">{item.date}</span>
                <h4 className="font-display font-medium text-xs text-slate-100 mt-0.5">{item.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Love Calculator Widget */}
        <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
          <h4 className="font-display font-bold text-xs text-slate-200 mb-3 flex items-center justify-center gap-1.5">
            <MessageSquareHeart size={14} className="text-rose-500" /> Dynamic Chemistry Tester
          </h4>
          
          <div className="flex gap-2 mb-3">
            <input 
              type="text" 
              value={calcNames.name1}
              onChange={(e) => setCalcNames({ ...calcNames, name1: e.target.value })}
              placeholder="Your Name"
              className="w-1/2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs focus:outline-hidden focus:border-rose-500 text-slate-200"
            />
            <input 
              type="text" 
              value={calcNames.name2}
              onChange={(e) => setCalcNames({ ...calcNames, name2: e.target.value })}
              placeholder="Partner's Name"
              className="w-1/2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs focus:outline-hidden focus:border-rose-500 text-slate-200"
            />
          </div>

          <button 
            onClick={calculateLove}
            disabled={calculating}
            className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-rose-800 text-white font-display text-[11px] font-bold py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            {calculating ? "Analyzing Chemistry..." : "Calculate Love Percentage 💖"}
          </button>

          {lovePercentage !== null && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-3 p-2 bg-rose-950/20 border border-rose-900/30 rounded-lg"
            >
              <span className="font-mono text-sm text-pink-300 font-bold">Match Compatibility: {lovePercentage}%</span>
              <p className="text-[9px] text-slate-400 mt-0.5">A match made in heaven. Bound by digital fibers & endless love.</p>
            </motion.div>
          )}
        </div>

      </div>

      {/* Footer */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] text-slate-500 border-t border-white/5 pt-4">
        <span>Framing your memories in code</span>
        <span className="font-mono bg-rose-950/60 text-rose-400 px-2 py-0.5 rounded-full border border-rose-900/30">Template: #ANIV-3</span>
      </div>
    </div>
  );
}
