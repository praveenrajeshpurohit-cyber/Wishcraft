/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, EventType } from '../types';
import { 
  Sparkles, Heart, Gift, Info, Check, 
  Copy, CheckCircle, Smartphone, ArrowRight, ArrowLeft,
  Calendar, Eye, HelpCircle, FileText
} from 'lucide-react';

interface OrderFormProps {
  onAddOrder: (order: Order) => void;
  onViewDemo: (category: EventType) => void;
}

export default function OrderForm({ onAddOrder, onViewDemo }: OrderFormProps) {
  // Step State
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState<EventType>('valentine');
  const [targetName, setTargetName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [musicUrl, setMusicUrl] = useState('');
  const [referenceUtr, setReferenceUtr] = useState('');

  // UI state
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const upiId = '8000041625@pthdfc';

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validateStep1 = () => {
    return clientName.trim() !== '' && email.trim() !== '' && phone.trim() !== '';
  };

  const validateStep2 = () => {
    return targetName.trim() !== '' && prompt.trim() !== '';
  };

  const validateStep3 = () => {
    return referenceUtr.trim().length >= 8;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep1() || !validateStep2() || !validateStep3()) return;

    setIsSubmitting(true);

    // Simulate submission to Firestore / State
    setTimeout(() => {
      const newOrder: Order = {
        id: 'WC-' + Math.floor(100000 + Math.random() * 900000),
        clientName,
        email,
        phone,
        eventType,
        targetName,
        prompt,
        musicUrl: musicUrl || undefined,
        referenceUtr,
        amount: 500,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      onAddOrder(newOrder);
      setPlacedOrder(newOrder);
      setIsSubmitting(false);
    }, 1500);
  };

  const getEventEmoji = (type: EventType) => {
    switch (type) {
      case 'valentine': return '💖';
      case 'proposal': return '💍';
      case 'birthday': return '🎂';
      case 'anniversary': return '🌹';
      case 'apology': return '🥺';
      default: return '✨';
    }
  };

  const getEventPlaceholderPrompt = (type: EventType) => {
    switch (type) {
      case 'valentine': 
        return "Write your romantic message here. Mention how you first met, why they are special to you, and we'll format it with floating red roses, typing letters, and a live music tracks list.";
      case 'birthday': 
        return "Provide custom wishing words. Mention their age, nickname, and special birthday wishes. We'll attach interactive candle-blowing features and virtual gifts.";
      case 'anniversary': 
        return "Write down milestones like: Date 1 (Oct 2023), Escaped to Mountains (Aug 2024), Promised Forever (Oct 2025). We'll build an interactive timeline.";
      case 'apology': 
        return "Explain why you are sorry and express your feelings. We'll code interactive triggers (like answering cute sorry checklists) to melt their heart.";
      default: 
        return "Describe your exact custom prompt, color themes, or specialized script ideas you want us to write for your wishing link.";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-6 sm:px-12">
      
      <AnimatePresence mode="wait">
        {!placedOrder ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white border border-editorial-dark/10 rounded-none overflow-hidden shadow-none"
          >
            {/* Sidebar info */}
            <div className="lg:col-span-5 bg-[#FAF9F6] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-editorial-dark/10">
              <div>
                <span className="inline-block text-[9px] font-mono text-editorial-dark uppercase tracking-[0.2em] font-bold bg-editorial-dark/5 border border-editorial-dark/10 px-3 py-1 rounded-none mb-6">
                  Flat ₹500 Commission
                </span>
                <h3 className="font-serif text-3xl font-normal text-editorial-dark tracking-tight mb-3">
                  The Wish Desk
                </h3>
                <p className="text-xs text-editorial-dark/70 leading-relaxed mb-8">
                  Fill in your custom specifications, write your personalized text prompts, pay ₹500 via the secure UPI module, and submit. Your link goes live in 2-4 hours.
                </p>

                {/* Progress Indicators */}
                <div className="space-y-6">
                  {[
                    { s: 1, title: "Your Contact Details", desc: "For secure delivery & controls" },
                    { s: 2, title: "Creative Specifications", desc: "Texts, music & animation styles" },
                    { s: 3, title: "Flat Rate Verification", desc: "Flat ₹500 via scan or UPI" }
                  ].map((indicator) => (
                    <div key={indicator.s} className="flex items-start gap-4.5">
                      <div className={`w-7 h-7 rounded-none flex items-center justify-center font-mono text-[10px] font-bold border transition-colors ${
                        step === indicator.s 
                          ? 'bg-editorial-dark border-editorial-dark text-white' 
                          : step > indicator.s 
                            ? 'bg-emerald-600 border-emerald-600 text-white' 
                            : 'bg-white border-editorial-dark/15 text-editorial-dark/50'
                      }`}>
                        {step > indicator.s ? <Check size={11} /> : indicator.s}
                      </div>
                      <div>
                        <h4 className={`text-xs font-mono uppercase tracking-wider ${step === indicator.s ? 'text-editorial-dark font-bold' : 'text-editorial-dark/50'}`}>
                          {indicator.title}
                        </h4>
                        <p className="text-[10px] text-editorial-dark/50 mt-1 leading-normal font-sans">{indicator.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 pt-6 border-t border-editorial-dark/10">
                <div className="flex items-center gap-2 text-[10px] text-editorial-dark/50 font-mono uppercase tracking-wider">
                  <Info size={12} className="text-editorial-dark" />
                  <span>support@wishcraft.dev</span>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6 bg-white">
              
              <AnimatePresence mode="wait">
                {/* STEP 1: CONTACT DETAILS */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6 flex-1"
                  >
                    <div className="border-b border-editorial-dark/10 pb-4">
                      <h4 className="font-serif text-lg text-editorial-dark">Step 1: Contact Information</h4>
                      <p className="text-xs text-editorial-dark/60 mt-1 font-sans">Required to securely deliver and update your customized proposal links.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">Your Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="E.g., Praveen Purohit"
                          className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">WhatsApp Number</label>
                        <input 
                          type="tel" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="E.g., +91 80000 41625"
                          className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="E.g., client@example.com"
                        className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all font-sans"
                      />
                    </div>

                    <div className="bg-editorial-gray/30 border border-editorial-dark/10 rounded-none p-5 flex items-start gap-4">
                      <CheckCircle size={16} className="text-editorial-dark shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-mono uppercase tracking-wider text-editorial-dark font-bold leading-none">Privacy Assured</h5>
                        <p className="text-[11px] text-editorial-dark/60 mt-1.5 leading-relaxed font-sans">
                          All user-authored scripts, memories, and personal phone coordinates are protected and strictly deployed onto stand-alone pages. We never share nor sell user logs.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: CUSTOMIZATION PROMPT */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6 flex-1"
                  >
                    <div className="border-b border-editorial-dark/10 pb-4">
                      <h4 className="font-serif text-lg text-editorial-dark">Step 2: Creative Specifications</h4>
                      <p className="text-xs text-editorial-dark/60 mt-1 font-sans">Outline your personal script, background soundtracks, and preferred theme styling.</p>
                    </div>

                    {/* Category Selection */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">Select Format Category</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[
                          { id: 'valentine', label: 'Proposal 💖', icon: Heart },
                          { id: 'birthday', label: 'Birthday 🎂', icon: Gift },
                          { id: 'anniversary', label: 'Timeline 🌹', icon: Calendar },
                          { id: 'apology', label: 'Apology sorry 🥺', icon: HelpCircle },
                          { id: 'custom', label: 'Custom wishes ✨', icon: FileText },
                        ].map((category) => {
                          const Icon = category.icon;
                          const isSelected = eventType === category.id;
                          return (
                            <button
                              key={category.id}
                              type="button"
                              onClick={() => setEventType(category.id as any)}
                              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-none border text-left text-xs cursor-pointer transition-all ${
                                isSelected 
                                  ? 'bg-editorial-dark border-editorial-dark text-white font-bold' 
                                  : 'bg-[#FAF9F6] border-editorial-dark/10 text-editorial-dark/70 hover:bg-editorial-gray/40'
                              }`}
                            >
                              <Icon size={11} />
                              <span className="whitespace-nowrap truncate font-mono text-[10px] uppercase tracking-wider">{category.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">Target Person's Name</label>
                        <input 
                          type="text" 
                          required
                          value={targetName}
                          onChange={(e) => setTargetName(e.target.value)}
                          placeholder="E.g., Priya Sharma"
                          className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">Music Theme (Song URL / Title)</label>
                        <input 
                          type="text" 
                          value={musicUrl}
                          onChange={(e) => setMusicUrl(e.target.value)}
                          placeholder="E.g., 'Perfect' by Ed Sheeran"
                          className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">The Story / Custom Prompt Guidance</label>
                        <button
                          type="button"
                          onClick={() => onViewDemo(eventType)}
                          className="text-[9px] text-editorial-dark font-mono uppercase tracking-widest hover:opacity-60 transition-all flex items-center gap-1 font-bold underline underline-offset-2"
                        >
                          <Eye size={10} /> Live Demo
                        </button>
                      </div>
                      <textarea 
                        required
                        rows={4}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={getEventPlaceholderPrompt(eventType)}
                        className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3.5 text-xs text-editorial-dark focus:outline-none focus:border-editorial-dark focus:bg-white transition-all resize-none font-sans leading-relaxed"
                      />
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: UPI PAYMENT SELECTION */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6 flex-1"
                  >
                    <div className="border-b border-editorial-dark/10 pb-4">
                      <h4 className="font-serif text-lg text-editorial-dark">Step 3: Secure UPI Verification</h4>
                      <p className="text-xs text-editorial-dark/60 mt-1 font-sans">Scan the QR code to process the flat ₹500 fee. Fill in your Transaction ID below to verify your slot.</p>
                    </div>

                    {/* Highly Aesthetic UPI Box under the order */}
                    <div className="bg-editorial-dark text-white rounded-none p-6 sm:p-8 border border-editorial-dark relative overflow-hidden">
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        
                        {/* Custom Pure CSS/SVG QR Code Mockup representing payment */}
                        <div className="bg-white p-3 rounded-none shrink-0 flex flex-col items-center justify-center border border-editorial-dark/10">
                          <svg width="90" height="90" viewBox="0 0 100 100" className="text-editorial-dark">
                            {/* Outer Border Corners */}
                            <path d="M 5 5 L 25 5 M 5 5 L 5 25" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path d="M 95 5 L 75 5 M 95 5 L 95 25" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path d="M 5 95 L 25 95 M 5 95 L 5 75" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path d="M 95 95 L 75 95 M 95 95 L 95 75" stroke="currentColor" strokeWidth="4" fill="none" />
                            
                            {/* Inner QR patterns */}
                            <rect x="15" y="15" width="20" height="20" fill="currentColor" />
                            <rect x="19" y="19" width="12" height="12" fill="white" />
                            <rect x="22" y="22" width="6" height="6" fill="currentColor" />

                            <rect x="65" y="15" width="20" height="20" fill="currentColor" />
                            <rect x="69" y="19" width="12" height="12" fill="white" />
                            <rect x="72" y="72" width="6" height="6" fill="currentColor" />

                            <rect x="15" y="65" width="20" height="20" fill="currentColor" />
                            <rect x="19" y="69" width="12" height="12" fill="white" />
                            <rect x="22" y="72" width="6" height="6" fill="currentColor" />

                            {/* Pixel clutter representing authentic QR code */}
                            <rect x="42" y="20" width="8" height="8" fill="currentColor" />
                            <rect x="52" y="25" width="6" height="6" fill="currentColor" />
                            <rect x="45" y="40" width="10" height="10" fill="currentColor" />
                            <rect x="40" y="55" width="8" height="8" fill="currentColor" />
                            <rect x="58" y="50" width="12" height="6" fill="currentColor" />
                            <rect x="70" y="45" width="10" height="10" fill="currentColor" />
                            <rect x="55" y="65" width="8" height="8" fill="currentColor" />
                            <rect x="70" y="65" width="8" height="8" fill="currentColor" />
                            <rect x="42" y="78" width="12" height="6" fill="currentColor" />
                            <rect x="62" y="78" width="8" height="8" fill="currentColor" />
                          </svg>
                          <span className="text-[8px] font-mono font-bold text-editorial-dark mt-1 bg-editorial-gray px-1.5 py-0.5 rounded-none">BHIM UPI QR</span>
                        </div>

                        {/* Payment Description & UPI detail */}
                        <div className="flex-1 space-y-3 text-center sm:text-left">
                          <div>
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 uppercase tracking-widest font-bold">
                              ₹500 Flat Rate
                            </span>
                            <h5 className="font-mono font-bold text-sm sm:text-base text-white mt-1.5 tracking-wider">
                              8000041625@pthdfc
                            </h5>
                            <p className="text-[9px] text-white/50 uppercase tracking-widest font-mono">Merchant: Proposals & Wishes Studio</p>
                          </div>

                          <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
                            <button
                              type="button"
                              onClick={handleCopyUpi}
                              className="bg-white/10 hover:bg-white/20 text-white font-mono text-[9px] uppercase tracking-[0.15em] font-bold py-2 px-4 rounded-none cursor-pointer transition-colors border border-white/15"
                            >
                              {copied ? 'Copied UPI!' : 'Copy UPI ID'}
                            </button>
                            <a 
                              href={`upi://pay?pa=${upiId}&pn=WishCraft%20Dev&am=500&cu=INR`}
                              className="bg-[#FAF9F6] hover:bg-editorial-gray text-editorial-dark font-mono text-[9px] uppercase tracking-[0.15em] font-bold py-2 px-4 rounded-none transition-colors flex items-center gap-1"
                            >
                              <Smartphone size={10} /> Open App
                            </a>
                          </div>
                        </div>

                      </div>

                    </div>

                    {/* Reference ID Verification (UTR) */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-baseline">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-editorial-dark/70">UPI Reference Number (UTR / Txn ID)</label>
                        <span className="text-[9px] text-editorial-dark/40 font-mono">12-Digit Ref</span>
                      </div>
                      <input 
                        type="text" 
                        required
                        value={referenceUtr}
                        onChange={(e) => setReferenceUtr(e.target.value.replace(/[^0-9a-zA-Z]/g, ''))}
                        placeholder="E.g., 619248530182"
                        maxLength={16}
                        className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none px-4 py-3 text-xs text-editorial-dark font-mono focus:outline-none focus:border-editorial-dark focus:bg-white transition-all"
                      />
                      <p className="text-[10px] text-editorial-dark/50 leading-relaxed font-sans">
                        All transactions are actively cross-audited against our banking ledger. Invalid or unconfirmed Transaction Ref IDs result in immediate order release.
                      </p>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Actions */}
              <div className="border-t border-editorial-dark/10 mt-6 pt-6 flex justify-between items-center">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(prev => (prev - 1) as any)}
                    className="text-editorial-dark/60 hover:text-editorial-dark font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 px-5 py-3 rounded-none border border-editorial-dark/15 hover:bg-editorial-cream cursor-pointer transition-all font-bold"
                  >
                    <ArrowLeft size={12} /> Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 1 && validateStep1()) setStep(2);
                      else if (step === 2 && validateStep2()) setStep(3);
                    }}
                    disabled={step === 1 ? !validateStep1() : !validateStep2()}
                    className="bg-editorial-dark hover:bg-opacity-80 disabled:bg-editorial-dark/10 disabled:text-editorial-dark/30 text-white font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 px-7 py-3 rounded-none cursor-pointer transition-all font-bold"
                  >
                    Next <ArrowRight size={12} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!validateStep3() || isSubmitting}
                    className="bg-editorial-dark hover:bg-opacity-80 disabled:bg-editorial-dark/10 disabled:text-editorial-dark/30 text-white font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 px-8 py-3.5 rounded-none cursor-pointer transition-all font-bold"
                  >
                    {isSubmitting ? 'Verifying...' : 'Submit Commission'}
                  </button>
                )}
              </div>

            </form>
          </motion.div>
        ) : (
          /* Placed Order Success Splash Screen */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-editorial-dark/10 rounded-none p-10 sm:p-16 text-center max-w-xl mx-auto shadow-none flex flex-col items-center"
          >
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-none flex items-center justify-center text-emerald-600 mb-6 select-none">
              <CheckCircle size={24} />
            </div>

            <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-none uppercase tracking-[0.2em] font-bold mb-4">
              COMMISSION QUEUED
            </span>

            <h3 className="font-serif text-3xl font-normal text-editorial-dark tracking-tight mb-2">
              ID: {placedOrder.id}
            </h3>
            
            <p className="text-xs text-editorial-dark/70 max-w-sm leading-relaxed mb-8 font-sans">
              Thank you, <span className="font-semibold text-editorial-dark">{placedOrder.clientName}</span>! Your customized {placedOrder.eventType} proposal link for <span className="font-semibold text-editorial-dark">{placedOrder.targetName}</span> is officially queued.
            </p>

            <div className="w-full bg-[#FAF9F6] border border-editorial-dark/10 rounded-none p-6 text-left mb-8 space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-[0.15em] text-editorial-dark font-bold border-b border-editorial-dark/10 pb-2">THE PROTOCOL</h4>
              
              <div className="flex gap-3.5 items-start text-xs text-editorial-dark/70 font-sans">
                <span className="font-mono text-[10px] font-bold text-editorial-dark/40 mt-0.5 shrink-0">01</span>
                <p className="leading-relaxed">Our design desk cross-audits Transaction Ref ID (<span className="font-mono bg-white border px-1 py-0.5 rounded-none text-editorial-dark">{placedOrder.referenceUtr}</span>) against the bank statements.</p>
              </div>

              <div className="flex gap-3.5 items-start text-xs text-editorial-dark/70 font-sans">
                <span className="font-mono text-[10px] font-bold text-editorial-dark/40 mt-0.5 shrink-0">02</span>
                <p className="leading-relaxed">The dedicated template files are auto-cloned, custom coded with your texts, music tracks and animations.</p>
              </div>

              <div className="flex gap-3.5 items-start text-xs text-editorial-dark/70 font-sans">
                <span className="font-mono text-[10px] font-bold text-editorial-dark/40 mt-0.5 shrink-0">03</span>
                <p className="leading-relaxed">In 2 to 4 hours, your private production link goes live and we push the URL directly to your WhatsApp and email addresses!</p>
              </div>
            </div>

            <div className="flex gap-4 w-full">
              <button
                onClick={() => {
                  setPlacedOrder(null);
                  setClientName('');
                  setEmail('');
                  setPhone('');
                  setTargetName('');
                  setPrompt('');
                  setMusicUrl('');
                  setReferenceUtr('');
                  setStep(1);
                }}
                className="flex-1 border border-editorial-dark/20 hover:bg-editorial-cream text-editorial-dark font-mono text-[10px] uppercase tracking-[0.15em] py-3.5 rounded-none transition-colors cursor-pointer font-bold"
              >
                Place Another Order
              </button>
              
              <button
                onClick={() => onViewDemo('valentine')}
                className="flex-1 bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-[10px] uppercase tracking-[0.2em] py-3.5 rounded-none transition-all cursor-pointer font-bold"
              >
                View Live Demos
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
