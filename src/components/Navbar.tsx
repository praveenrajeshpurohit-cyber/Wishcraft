/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Sparkles, ShoppingBag, FolderHeart, Lock } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'demos' | 'order' | 'admin' | 'tracking';
  setActiveTab: (tab: 'home' | 'demos' | 'order' | 'admin' | 'tracking') => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, isAdminLoggedIn, onLogout }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full px-6 sm:px-12 py-6 bg-editorial-cream/90 backdrop-blur-md border-b border-editorial-dark/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="cursor-pointer group flex items-baseline gap-1"
        >
          <span className="text-2xl font-serif italic tracking-tight text-editorial-dark group-hover:opacity-70 transition-opacity">
            WishCraft
          </span>
          <span className="text-[10px] tracking-[0.15em] font-bold text-editorial-dark/50 uppercase font-mono">
            .dev
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold text-editorial-dark/80">
          {[
            { id: 'home', label: 'The Process' },
            { id: 'demos', label: 'The Archive' },
            { id: 'order', label: 'Commission' },
            { id: 'tracking', label: 'Tracking' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`hover:opacity-60 transition-all cursor-pointer relative py-1 ${
                  isActive 
                    ? 'text-editorial-dark underline underline-offset-8 decoration-1' 
                    : 'text-editorial-dark/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Call To Action Buttons */}
        <div className="flex items-center gap-4">
          
          <button
            onClick={() => setActiveTab('order')}
            className="bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-[11px] uppercase tracking-[0.2em] px-5 py-2.5 rounded-none transition-all cursor-pointer"
          >
            Commission
          </button>

          {isAdminLoggedIn ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('admin')}
                className={`p-2 border transition-all cursor-pointer ${
                  activeTab === 'admin' 
                    ? 'bg-editorial-dark border-editorial-dark text-white' 
                    : 'bg-white border-editorial-dark/10 text-editorial-dark hover:bg-editorial-cream'
                }`}
                title="Go to Admin Panel"
              >
                <Lock size={12} />
              </button>
              <button
                onClick={onLogout}
                className="hidden sm:inline-block font-mono text-[9px] tracking-wider border border-editorial-dark/10 hover:bg-editorial-cream text-editorial-dark/60 px-3 py-2 transition-colors cursor-pointer"
              >
                Log Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('admin')}
              className="p-2 border border-editorial-dark/10 bg-white hover:bg-editorial-cream text-editorial-dark/40 hover:text-editorial-dark cursor-pointer transition-colors"
              title="Admin Access"
            >
              <Lock size={11} />
            </button>
          )}

        </div>

      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex justify-around items-center border-t border-editorial-dark/5 mt-4 pt-3 gap-1">
        {[
          { id: 'home', label: 'The Process' },
          { id: 'demos', label: 'Archive' },
          { id: 'order', label: 'Order' },
          { id: 'tracking', label: 'Track' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 text-center py-1.5 transition-all text-[10px] uppercase tracking-widest ${
                isActive 
                  ? 'text-editorial-dark font-bold underline underline-offset-4' 
                  : 'text-editorial-dark/40 font-medium'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
