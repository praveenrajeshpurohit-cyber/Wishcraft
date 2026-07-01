/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Gift, Smartphone, Zap, Clock, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { EventType } from '../types';

interface HomeProps {
  onOrderNow: () => void;
  onBrowseDemos: () => void;
  onViewDemo: (category: EventType) => void;
}

export default function Home({ onOrderNow, onBrowseDemos, onViewDemo }: HomeProps) {
  return (
    <div className="w-full space-y-20 py-8 sm:py-16">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column text */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-editorial-dark/5 border border-editorial-dark/10 rounded-none px-4 py-1.5 text-[10px] text-editorial-dark uppercase tracking-[0.25em] font-mono font-semibold"
          >
            <Sparkles size={10} className="text-editorial-dark fill-editorial-dark" /> Web Design for Your Emotions
          </motion.div>

          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-editorial-dark font-medium leading-[0.95] tracking-tighter">
            Digital<br />
            <span className="italic font-normal">Keepsakes.</span>
          </h2>

          <p className="text-sm sm:text-base text-editorial-dark/70 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
            We transform raw personal feelings into a permanent digital home. Custom-engineered Valentine proposals, virtual birthday candles blowout, anniversary timelines, and heart-melting apologies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              onClick={onOrderNow}
              className="w-full sm:w-auto bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 rounded-none transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              Order Custom Link <ArrowRight size={14} />
            </button>
            <button
              onClick={onBrowseDemos}
              className="w-full sm:w-auto border border-editorial-dark/20 hover:bg-editorial-dark/5 text-editorial-dark font-mono text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 rounded-none transition-all cursor-pointer"
            >
              The Archive
            </button>
          </div>

          {/* Quick value badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 text-[10px] font-mono uppercase tracking-[0.15em] text-editorial-dark/50 border-t border-editorial-dark/10 max-w-lg mx-auto lg:mx-0">
            <span className="flex items-center gap-1.5 font-bold">
              <Zap size={12} className="text-editorial-dark" /> ₹500 Flat Rate
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-editorial-dark" /> 2-4 Hours Delivery
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Smartphone size={12} className="text-editorial-dark" /> Mobile Optimized
            </span>
          </div>
        </div>

        {/* Right column dynamic visuals mockup styled like high-end print design */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full max-w-sm bg-editorial-gray/50 border border-editorial-dark/10 rounded-none p-8 space-y-6">
            <div className="flex justify-between items-center text-[9px] text-editorial-dark/40 font-mono tracking-widest">
              <span>MUSE & MEMORY</span>
              <span>LIVE PREVIEW</span>
            </div>

            <div className="space-y-4 bg-white p-6 rounded-none border border-editorial-dark/10">
              <div className="w-8 h-8 rounded-full bg-editorial-dark/5 flex items-center justify-center text-editorial-dark font-serif text-sm">
                ♥
              </div>
              <h4 className="font-serif italic font-normal text-editorial-dark text-xl">Hey Ananya, Will you...</h4>
              <p className="text-[11px] text-editorial-dark/60 leading-relaxed font-sans">
                "Since the day we met, my world has been brighter..."
              </p>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 bg-editorial-dark text-white rounded-none py-2.5 text-center text-[10px] font-mono tracking-widest uppercase font-bold">YES!</div>
              <div className="flex-1 bg-white text-editorial-dark/40 rounded-none py-2.5 text-center text-[10px] font-mono tracking-widest uppercase border border-editorial-dark/15">NO ↗</div>
            </div>

            <div className="border-t border-editorial-dark/10 pt-4 text-[9px] font-mono text-editorial-dark/40 tracking-wider flex justify-between">
              <span>Includes Custom Music</span>
              <span>₹500 flat rate</span>
            </div>
          </div>
        </div>

      </section>

      {/* Feature Bento Showcase */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-editorial-dark/50">Custom Formats</span>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal text-editorial-dark tracking-tight">Interactive Templates</h3>
          <p className="text-xs text-editorial-dark/60 leading-relaxed max-w-md mx-auto">
            Choose from our specialized categories, each equipped with curated interaction mechanics designed to captivate your recipient.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Format 1: Valentine */}
          <div className="bg-white border border-editorial-dark/10 rounded-none p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-none bg-editorial-dark/5 text-editorial-dark flex items-center justify-center font-serif text-lg">
                ♥
              </div>
              <h4 className="font-serif italic font-normal text-lg text-editorial-dark">Valentine's Proposals</h4>
              <p className="text-xs text-editorial-dark/70 leading-relaxed">
                Send a personalized question card featuring a flying "No" button that dodges the cursor, customizable backing soundtracks, and live confetti explosion cards.
              </p>
            </div>
            <button 
              onClick={() => onViewDemo('valentine')}
              className="mt-8 text-xs text-editorial-dark font-serif italic hover:opacity-60 transition-all flex items-center gap-1 cursor-pointer underline underline-offset-4"
            >
              Play Valentine Demo <ArrowRight size={12} />
            </button>
          </div>

          {/* Format 2: Birthday */}
          <div className="bg-white border border-editorial-dark/10 rounded-none p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-none bg-editorial-dark/5 text-editorial-dark flex items-center justify-center font-serif text-lg">
                🎂
              </div>
              <h4 className="font-serif italic font-normal text-lg text-editorial-dark">Birthday Scrapbooks</h4>
              <p className="text-xs text-editorial-dark/70 leading-relaxed">
                An engaging blowout experience! Friends click to blow out virtual cake candles, unlock mysterious floating gifts, and swipe through sliders of memory photos.
              </p>
            </div>
            <button 
              onClick={() => onViewDemo('birthday')}
              className="mt-8 text-xs text-editorial-dark font-serif italic hover:opacity-60 transition-all flex items-center gap-1 cursor-pointer underline underline-offset-4"
            >
              Play Birthday Demo <ArrowRight size={12} />
            </button>
          </div>

          {/* Format 3: Anniversary */}
          <div className="bg-white border border-editorial-dark/10 rounded-none p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-none bg-editorial-dark/5 text-editorial-dark flex items-center justify-center font-serif text-lg">
                🌹
              </div>
              <h4 className="font-serif italic font-normal text-lg text-editorial-dark">Journey Timelines</h4>
              <p className="text-xs text-editorial-dark/70 leading-relaxed">
                A magnificent virtual diary timeline tracking meeting milestones, combined with a counting clock tracking relationship duration down to the second.
              </p>
            </div>
            <button 
              onClick={() => onViewDemo('anniversary')}
              className="mt-8 text-xs text-editorial-dark font-serif italic hover:opacity-60 transition-all flex items-center gap-1 cursor-pointer underline underline-offset-4"
            >
              Play Anniversary Demo <ArrowRight size={12} />
            </button>
          </div>

        </div>
      </section>

      {/* How it works timeline */}
      <section className="bg-editorial-gray/30 border-y border-editorial-dark/10 py-20 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-editorial-dark/50">Uncomplicated Commission</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-editorial-dark tracking-tight">The Launch Process</h3>
            <p className="text-xs text-editorial-dark/60 leading-relaxed">
              You don't need any technical skills. We write, build, and deploy the entire server-side application for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Write Custom Prompt",
                desc: "Choose a template category and tell us their name, your message, and music preference. Be as detailed as you like."
              },
              {
                step: "02",
                title: "Pay ₹500 via UPI",
                desc: "Scan the payment QR code under the form and pay ₹500. Copy and enter your UPI Transaction Ref ID (UTR) to submit."
              },
              {
                step: "03",
                title: "Receive Live Link",
                desc: "Our developer designs and uploads your pages. In 2-4 hours, we'll WhatsApp/Email your private hosting link!"
              }
            ].map((step, idx) => (
              <div key={idx} className="relative bg-white border border-editorial-dark/10 rounded-none p-8 space-y-4 shadow-none">
                <span className="font-serif text-5xl font-light italic text-editorial-dark/15 block">{step.step}</span>
                <h4 className="font-serif font-normal text-editorial-dark text-base">{step.title}</h4>
                <p className="text-xs text-editorial-dark/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Value Guarantees / Badges */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-4">
        <div className="bg-editorial-dark text-white rounded-none p-12 sm:p-16 border border-editorial-dark grid grid-cols-1 md:grid-cols-3 gap-12 text-center sm:text-left relative overflow-hidden">
          
          <div className="space-y-4">
            <Clock className="text-white/40 mx-auto sm:mx-0" size={28} />
            <h4 className="font-serif text-xl font-normal">2-4 Hours Turnaround</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              We understand emotional milestones are time-sensitive. Our express queue designs and deploys links in hours.
            </p>
          </div>

          <div className="space-y-4 border-t md:border-t-0 md:border-x border-white/10 pt-8 md:pt-0 md:px-8">
            <ShieldCheck className="text-white/40 mx-auto sm:mx-0" size={28} />
            <h4 className="font-serif text-xl font-normal">₹500 Flat Verification</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              No hidden fees, no advertisements, and no branding watermarks. Just ₹500 flat pay via UPI for a premium, custom interface.
            </p>
          </div>

          <div className="space-y-4 border-t md:border-t-0 pt-8 md:pt-0">
            <Sparkles className="text-white/40 mx-auto sm:mx-0" size={28} />
            <h4 className="font-serif text-xl font-normal">Lifetime Secure Hosting</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              We host your custom pages securely forever. You can open and re-read your love letters for years to come.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
