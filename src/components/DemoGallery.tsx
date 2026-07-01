/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DEMO_WEBSITES } from '../data/demos';
import { DemoWebsite, EventType } from '../types';
import { Sparkles, Heart, Play, Star, Check, FolderHeart, Calendar, Gift } from 'lucide-react';

// Demos Interactive Overlays
import ValentineDemo from './demos/ValentineDemo';
import BirthdayDemo from './demos/BirthdayDemo';
import AnniversaryDemo from './demos/AnniversaryDemo';

interface DemoGalleryProps {
  onSelectTemplate: (category: EventType) => void;
  // Support custom overlays
  onLaunchDemoOverlay: (category: EventType) => void;
}

export default function DemoGallery({ onSelectTemplate, onLaunchDemoOverlay }: DemoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | EventType>('all');

  const filteredDemos = selectedCategory === 'all' 
    ? DEMO_WEBSITES
    : DEMO_WEBSITES.filter(d => d.category === selectedCategory);

  const getCategoryColor = (cat: EventType) => {
    switch (cat) {
      case 'valentine': return 'text-editorial-dark bg-editorial-gray/60 border-editorial-dark/10';
      case 'birthday': return 'text-editorial-dark bg-editorial-gray/60 border-editorial-dark/10';
      case 'anniversary': return 'text-editorial-dark bg-editorial-gray/60 border-editorial-dark/10';
      default: return 'text-editorial-dark/50 bg-editorial-gray/30 border-editorial-dark/10';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-12 px-6 sm:px-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 text-editorial-dark px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono">
          <FolderHeart size={10} /> The Archive
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl font-normal text-editorial-dark tracking-tight">
          Select Your <span className="italic">Canvas.</span>
        </h2>
        <p className="text-xs text-editorial-dark/60 leading-relaxed font-sans max-w-md mx-auto">
          We transform your raw messages into gorgeous physical-digital keepsakes. Click "Launch Preview" below to experience the real interaction mechanics.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 max-w-lg mx-auto border-b border-editorial-dark/15 pb-6">
        {[
          { id: 'all', label: 'All Works' },
          { id: 'valentine', label: 'Proposals 💖' },
          { id: 'birthday', label: 'Birthdays 🎂' },
          { id: 'anniversary', label: 'Anniversaries 🌹' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id as any)}
            className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.15em] font-mono font-bold cursor-pointer transition-all border rounded-none ${
              selectedCategory === tab.id
                ? 'bg-editorial-dark border-editorial-dark text-white shadow-none'
                : 'bg-white border-editorial-dark/10 text-editorial-dark/60 hover:bg-editorial-cream'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Demos Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-4">
        <AnimatePresence mode="popLayout">
          {filteredDemos.map((demo) => (
            <motion.div
              key={demo.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-editorial-dark/10 rounded-none overflow-hidden shadow-none flex flex-col justify-between hover:border-editorial-dark/40 transition-colors"
            >
              
              {/* Screenshot placeholder (Styled visual icon card as requested by theme) */}
              <div className="bg-[#EBE9E4] h-52 flex flex-col justify-center items-center relative overflow-hidden p-6 text-center group border-b border-editorial-dark/10">
                <div className="absolute inset-0 bg-gradient-to-tr from-editorial-dark/5 to-transparent opacity-100 transition-opacity" />
                
                {/* Big decorative Emoji representing high design */}
                <div className="text-5xl animate-pulse mb-3 filter drop-shadow-sm select-none transition-transform group-hover:scale-110 duration-500">
                  {demo.screenshotUrl}
                </div>
                
                <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-editorial-dark/40 font-bold">CLICK "LAUNCH PREVIEW"</span>
                
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[9px] font-mono text-editorial-dark bg-white/90 py-1.5 px-3 rounded-none border border-editorial-dark/5">
                  <span className="flex items-center gap-1 font-bold">
                    ♥ {demo.hearts.toLocaleString()} loved
                  </span>
                  <span className="capitalize">Format: {demo.category}</span>
                </div>
              </div>

              {/* Text Description */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className={`inline-block px-3 py-1 text-[9px] font-mono uppercase tracking-[0.15em] font-bold border rounded-none ${getCategoryColor(demo.category)}`}>
                    {demo.category}
                  </span>
                  <h3 className="font-serif italic font-normal text-xl text-editorial-dark">{demo.title}</h3>
                  <p className="text-xs text-editorial-dark/70 leading-relaxed font-sans">{demo.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {demo.tags.map((tag, i) => (
                    <span key={i} className="bg-editorial-gray text-[9px] text-editorial-dark/50 font-mono uppercase px-2 py-0.5 rounded-none border border-editorial-dark/5">
                      #{tag.replace(/\s+/g, '-').toLowerCase()}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-editorial-dark/10">
                  <button
                    onClick={() => onLaunchDemoOverlay(demo.category)}
                    className="bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-[10px] uppercase tracking-[0.2em] py-3 rounded-none transition-colors cursor-pointer flex items-center justify-center gap-1 font-bold"
                  >
                    <Play size={10} className="fill-white text-white" /> Preview
                  </button>

                  <button
                    onClick={() => onSelectTemplate(demo.category)}
                    className="border border-editorial-dark/20 hover:bg-editorial-cream text-editorial-dark font-mono text-[10px] uppercase tracking-[0.15em] py-3 rounded-none transition-all cursor-pointer flex items-center justify-center gap-1 font-bold"
                  >
                    Commission
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
