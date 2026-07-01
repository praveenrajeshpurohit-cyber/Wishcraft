/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, ShieldCheck, Mail, HelpCircle, Star, CircleAlert } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'demos' | 'order' | 'admin' | 'tracking') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-white text-editorial-dark border-t border-editorial-dark/10">
      
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-serif italic tracking-tight text-editorial-dark">WishCraft</span>
            <span className="text-[9px] tracking-[0.2em] font-bold text-editorial-dark/40 font-mono">.DEV</span>
          </div>
          <p className="text-xs text-editorial-dark/70 leading-relaxed font-sans">
            Crafting premium, fully responsive, interactive web pages to convey your deepest emotions. Perfect for Valentine proposals, birthday blowouts, and sweet apologies.
          </p>
          <div className="flex gap-3 text-editorial-dark/40 font-mono text-[9px] uppercase tracking-widest">
            <span>🇮🇳 Crafted for Lovers</span>
          </div>
        </div>

        {/* Feature Guarantee */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] text-editorial-dark/40 font-bold uppercase tracking-[0.2em]">Included Features</h4>
          <ul className="space-y-2.5 text-xs text-editorial-dark/70 font-serif italic">
            <li>• Custom Soundtracks</li>
            <li>• Responsive Flying Buttons</li>
            <li>• Virtual Cake Blowouts</li>
            <li>• Lifetime Cloud Hosting</li>
          </ul>
        </div>

        {/* Help Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] text-editorial-dark/40 font-bold uppercase tracking-[0.2em]">Commission Inquiries</h4>
          <p className="text-xs text-editorial-dark/70 leading-relaxed">
            Have a custom design prompt or a specialized integration request? Contact our design desk at:
          </p>
          <div className="text-xs font-mono">
            <a href="mailto:support@wishcraft.dev" className="underline underline-offset-4 hover:opacity-60">support@wishcraft.dev</a>
          </div>
        </div>

        {/* Safe Ordering Guarantee */}
        <div className="space-y-4 bg-editorial-gray/20 p-6 rounded-none border border-editorial-dark/10">
          <h4 className="font-serif text-sm font-normal text-editorial-dark flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-editorial-dark" /> Flat Rate Verification
          </h4>
          <p className="text-[11px] text-editorial-dark/70 leading-relaxed">
            No recurring subscription charges. One-time payment of ₹500 via secure UPI. Lifetime hosting of your customized proposal link.
          </p>
          <div className="text-[9px] text-editorial-dark/40 font-mono uppercase tracking-wider">
            Delivery within 2-4 Hours
          </div>
        </div>

      </div>

      {/* Lower footer with secret/subtle admin entryway */}
      <div className="bg-[#FAF9F6] border-t border-editorial-dark/10 py-8 px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.15em] text-editorial-dark/50">
          
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} WishCraft Dev.</span>
            <span>|</span>
            {/* Staff login entryway matching the elegant aesthetic */}
            <button 
              onClick={() => setActiveTab('admin')} 
              className="text-[9px] opacity-10 hover:opacity-100 cursor-default select-none transition-opacity text-editorial-dark font-sans"
              title="Console"
            >
              · Staff Access
            </button>
          </div>

          <div className="flex gap-6">
            <button onClick={() => setActiveTab('demos')} className="hover:text-editorial-dark cursor-pointer">Archive</button>
            <span>•</span>
            <button onClick={() => setActiveTab('order')} className="hover:text-editorial-dark cursor-pointer">Commission</button>
            <span>•</span>
            <button onClick={() => setActiveTab('tracking')} className="hover:text-editorial-dark cursor-pointer">Tracking</button>
          </div>

        </div>
      </div>

    </footer>
  );
}
