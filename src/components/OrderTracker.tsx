/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';
import { Search, Loader2, Sparkles, AlertCircle, Calendar, MessageSquare, ExternalLink, CheckCircle } from 'lucide-react';

interface OrderTrackerProps {
  orders: Order[];
}

export default function OrderTracker({ orders }: OrderTrackerProps) {
  const [searchId, setSearchId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setSearching(true);
    setTrackedOrder(null);
    setSearched(false);

    setTimeout(() => {
      const match = orders.find(
        o => o.id.toLowerCase() === searchId.trim().toLowerCase() || 
             o.referenceUtr.trim() === searchId.trim()
      );
      setTrackedOrder(match || null);
      setSearched(true);
      setSearching(false);
    }, 1000);
  };

  const getStepIndex = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 1;
      case 'designing': return 2;
      case 'development': return 3;
      case 'live':
      case 'completed': return 4;
      default: return 0;
    }
  };

  const stepIndex = trackedOrder ? getStepIndex(trackedOrder.status) : 0;

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-4 sm:px-6">
      <div className="bg-white border border-editorial-dark/10 rounded-none p-6 sm:p-10 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-block text-[10px] font-mono text-editorial-dark uppercase tracking-[0.2em] bg-editorial-gray/50 border border-editorial-dark/15 px-3 py-1 rounded-none font-semibold">
            Real-Time Tracking
          </span>
          <h3 className="font-serif text-3xl font-medium text-editorial-dark tracking-tight">Track Your Link</h3>
          <p className="text-xs text-editorial-dark/60 font-sans max-w-md mx-auto leading-relaxed">
            Enter your Order ID (e.g., WC-123456) or your 12-digit UPI UTR number to view live status.
          </p>
        </div>

        {/* Search bar */}
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 text-editorial-dark/40" size={14} />
            <input 
              type="text" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Order ID or 12-Digit UPI UTR No."
              className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none pl-10 pr-4 py-3 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="bg-editorial-dark hover:bg-opacity-80 disabled:bg-editorial-dark/30 text-white font-mono text-[11px] uppercase tracking-[0.2em] px-6 py-3.5 rounded-none cursor-pointer transition-colors shrink-0 flex items-center justify-center gap-1.5"
          >
            {searching ? <Loader2 size={13} className="animate-spin" /> : 'Track Link'}
          </button>
        </form>

        {/* Track Outcomes */}
        <AnimatePresence mode="wait">
          {searching && (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-editorial-dark/50 text-xs font-mono gap-3"
            >
              <Loader2 size={24} className="animate-spin text-editorial-dark" />
              <span className="tracking-wider">Searching central database...</span>
            </motion.div>
          )}

          {searched && !searching && trackedOrder && (
            <motion.div
              key="result-found"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-t border-editorial-dark/10 pt-8 space-y-8"
            >
              {/* Order Info Card */}
              <div className="flex flex-col sm:flex-row justify-between items-start bg-editorial-gray/30 border border-editorial-dark/5 rounded-none p-5 text-xs gap-4">
                <div className="space-y-1">
                  <h4 className="font-mono font-bold text-editorial-dark uppercase tracking-wider text-[11px]">
                    Order ID: {trackedOrder.id}
                  </h4>
                  <p className="text-editorial-dark/60 font-sans">
                    Category: <span className="capitalize font-mono text-[10px] bg-white border border-editorial-dark/10 px-1.5 py-0.5">{trackedOrder.eventType}</span>
                  </p>
                  <p className="text-editorial-dark/50 font-mono text-[10px] tracking-tight">
                    UTR: {trackedOrder.referenceUtr}
                  </p>
                </div>
                <div className="sm:text-right space-y-1 shrink-0">
                  <span className="text-editorial-dark/50 text-[10px] font-mono block">
                    {new Date(trackedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="font-mono text-editorial-dark font-bold text-[11px] block bg-white border border-editorial-dark/10 px-2.5 py-1">
                    ₹500.00 INR Paid
                  </span>
                </div>
              </div>

              {/* Development pipeline progress indicator */}
              <div className="space-y-6">
                <h5 className="text-[10px] font-bold text-editorial-dark/50 uppercase tracking-[0.2em] font-mono">
                  Development Pipeline
                </h5>
                
                {trackedOrder.status === 'cancelled' ? (
                  <div className="p-5 bg-white border border-red-500 rounded-none flex items-start gap-4 text-xs text-red-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <div>
                      <h6 className="font-mono uppercase tracking-wider font-bold text-red-600">Order Cancelled / Flagged</h6>
                      <p className="mt-1 leading-relaxed font-sans text-editorial-dark/80">
                        This order has been flagged or cancelled. If you believe this is an error, please email support@wishcraft.dev with your valid payment screenshot.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2 relative pt-2">
                    {/* Horizontal connector line */}
                    <div className="absolute top-6 left-6 right-6 h-[1px] bg-editorial-dark/10 z-0" />
                    <div 
                      className="absolute top-6 left-6 h-[1px] bg-editorial-dark z-0 transition-all duration-500" 
                      style={{ width: `${Math.max(0, (stepIndex - 1) * 33.3)}%` }}
                    />

                    {[
                      { step: 1, label: "Payment Verification" },
                      { step: 2, label: "Design Draft" },
                      { step: 3, label: "Core Coding" },
                      { step: 4, label: "Link Is Live!" }
                    ].map((st) => {
                      const isCompleted = stepIndex >= st.step;
                      const isCurrent = stepIndex === st.step;
                      return (
                        <div key={st.step} className="flex flex-col items-center text-center z-10">
                          <div className={`w-10 h-10 rounded-none flex items-center justify-center font-mono text-xs font-bold border-2 transition-all ${
                            isCompleted 
                              ? 'bg-editorial-dark text-white border-editorial-dark' 
                              : 'bg-white text-editorial-dark/30 border-editorial-dark/15'
                          } ${isCurrent ? 'ring-4 ring-editorial-dark/10' : ''}`}>
                            {isCompleted && stepIndex > st.step ? <CheckCircle size={14} /> : st.step}
                          </div>
                          <span className={`text-[9px] mt-3 font-mono uppercase tracking-wider leading-tight max-w-[80px] ${isCurrent ? 'text-editorial-dark font-bold' : isCompleted ? 'text-editorial-dark/80' : 'text-editorial-dark/40'}`}>
                            {st.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Fulfilled Live Link Panel */}
              {(trackedOrder.status === 'live' || trackedOrder.status === 'completed') && trackedOrder.liveUrl && (
                <div className="bg-white border-2 border-editorial-dark p-6 text-center space-y-4 rounded-none shadow-none">
                  <div className="w-10 h-10 bg-editorial-dark text-white rounded-none flex items-center justify-center mx-auto">
                    <Sparkles size={16} />
                  </div>
                  <div className="space-y-1">
                    <h6 className="text-xs font-mono uppercase tracking-[0.15em] font-bold text-editorial-dark">Your Custom Link is Active</h6>
                    <p className="text-[11px] text-editorial-dark/60 font-sans max-w-md mx-auto leading-relaxed">
                      Click the secure button below to launch your customized proposal greeting experience.
                    </p>
                  </div>

                  <a 
                    href={trackedOrder.liveUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-[10px] uppercase tracking-[0.2em] px-6 py-3 rounded-none transition-all cursor-pointer"
                  >
                    Launch Live Link <ExternalLink size={11} />
                  </a>
                </div>
              )}

              {/* Creator notes */}
              {trackedOrder.noteFromCreator && (
                <div className="p-4 bg-editorial-gray/30 border border-editorial-dark/10 rounded-none space-y-1.5">
                  <span className="text-[9px] font-mono text-editorial-dark/40 uppercase font-bold flex items-center gap-1">
                    <MessageSquare size={10} /> Message from developer
                  </span>
                  <p className="text-xs text-editorial-dark/80 leading-relaxed italic font-serif">
                    "{trackedOrder.noteFromCreator}"
                  </p>
                </div>
              )}

            </motion.div>
          )}

          {searched && !searching && !trackedOrder && (
            <motion.div
              key="no-result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center text-editorial-dark/50 text-xs space-y-2"
            >
              <AlertCircle size={20} className="mx-auto text-editorial-dark/40 mb-1" />
              <h5 className="font-mono uppercase tracking-wider font-bold text-editorial-dark">Order/UTR Code Not Found</h5>
              <p className="text-[10px] text-editorial-dark/50 max-w-sm mx-auto leading-relaxed font-sans">
                Double check your spelling, make sure there are no spaces, and retry. Unverified pending orders may take up to 30 mins to populate.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
