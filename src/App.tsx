/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, EventType } from './types';

// Core layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page views
import Home from './components/Home';
import DemoGallery from './components/DemoGallery';
import OrderForm from './components/OrderForm';
import OrderTracker from './components/OrderTracker';
import AdminPanel from './components/AdminPanel';

// Playable Demo Overlays
import ValentineDemo from './components/demos/ValentineDemo';
import BirthdayDemo from './components/demos/BirthdayDemo';
import AnniversaryDemo from './components/demos/AnniversaryDemo';

// Pre-populated seed orders for immediate rich experience
const SEED_ORDERS: Order[] = [
  {
    id: 'WC-741920',
    clientName: 'Rajesh Kumar',
    email: 'rajesh@gmail.com',
    phone: '+91 91823 71948',
    eventType: 'valentine',
    targetName: 'Neha Singh',
    prompt: 'Neha, since the day we met in Jaipur, my life has been filled with colors. You are my home and my adventure all in one. Will you go on this life-long journey with me? Be my Valentine!',
    musicUrl: 'Perfect by Ed Sheeran',
    referenceUtr: '291837194829',
    amount: 500,
    status: 'live',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    liveUrl: 'https://ais-dev-uwzi27wud76fslpahdx53n-917372405816.asia-east1.run.app/?preview=valentine',
    noteFromCreator: 'Hi Rajesh! Your proposal page is coded and live. Floating pink hearts and Ed Sheeran background audio are active.'
  },
  {
    id: 'WC-194012',
    clientName: 'Divya Rao',
    email: 'divya.rao@yahoo.com',
    phone: '+91 80091 82741',
    eventType: 'birthday',
    targetName: 'Kunal',
    prompt: 'Happy 25th birthday, Kunal! Hope your day is filled with heaps of fun, laughter, and chocolate cake. Thank you for always being my pillar of strength. Please blow out the virtual candles on the page and open your gift box!',
    musicUrl: 'Happy Birthday Pop Version',
    referenceUtr: '829104829104',
    amount: 500,
    status: 'designing',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    noteFromCreator: 'Payment verified. Our designer is currently embedding the virtual birthday scrapbook slider.'
  },
  {
    id: 'WC-800162',
    clientName: 'Praveen Rajesh Purohit',
    email: 'praveenrajeshpurohit@gmail.com',
    phone: '+91 80000 41625',
    eventType: 'anniversary',
    targetName: 'Ananya',
    prompt: 'Happy 3rd Anniversary, Ananya! These 3 years have been the best years of my life. From sharing a coffee on our first date to making big life plans together, you have made every single moment special. I love you to the moon and back.',
    musicUrl: 'https://www.youtube.com/watch?v=gJLVTKhTnog',
    referenceUtr: '738194829148',
    amount: 500,
    status: 'pending',
    createdAt: new Date().toISOString() // Just now
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'demos' | 'order' | 'tracking' | 'admin'>('home');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [activeDemoOverlay, setActiveDemoOverlay] = useState<EventType | null>(null);

  // Load from LocalStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('wishcraft_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // Seed initial mock orders
      setOrders(SEED_ORDERS);
      localStorage.setItem('wishcraft_orders', JSON.stringify(SEED_ORDERS));
    }

    const savedSession = localStorage.getItem('wishcraft_admin_session');
    if (savedSession === 'true') {
      setIsAdminLoggedIn(true);
    }

    // Check url search params for custom embeds / previews
    const params = new URLSearchParams(window.location.search);
    const previewType = params.get('preview');
    if (previewType && ['valentine', 'birthday', 'anniversary'].includes(previewType)) {
      setActiveDemoOverlay(previewType as EventType);
    }
  }, []);

  // Save Orders
  const handleAddOrder = (newOrder: Order) => {
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('wishcraft_orders', JSON.stringify(updatedOrders));
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status'], liveUrl?: string, note?: string) => {
    const updatedOrders = orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status,
          liveUrl,
          noteFromCreator: note
        };
      }
      return order;
    });
    setOrders(updatedOrders);
    localStorage.setItem('wishcraft_orders', JSON.stringify(updatedOrders));
  };

  const handleDeleteOrder = (orderId: string) => {
    const updatedOrders = orders.filter(order => order.id !== orderId);
    setOrders(updatedOrders);
    localStorage.setItem('wishcraft_orders', JSON.stringify(updatedOrders));
  };

  // Admin authentication handlers
  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('wishcraft_admin_session', 'true');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('wishcraft_admin_session');
    setActiveTab('home');
  };

  // Template select trigger
  const handleSelectTemplate = (category: EventType) => {
    setActiveTab('order');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-editorial-cream text-editorial-dark font-sans antialiased">
      
      {/* Navigation Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
      />

      {/* Main Content View Frame */}
      <main className="flex-1 bg-editorial-cream">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {activeTab === 'home' && (
              <Home 
                onOrderNow={() => setActiveTab('order')} 
                onBrowseDemos={() => setActiveTab('demos')}
                onViewDemo={(cat) => setActiveDemoOverlay(cat)}
              />
            )}

            {activeTab === 'demos' && (
              <DemoGallery 
                onSelectTemplate={handleSelectTemplate}
                onLaunchDemoOverlay={(cat) => setActiveDemoOverlay(cat)}
              />
            )}

            {activeTab === 'order' && (
              <OrderForm 
                onAddOrder={handleAddOrder}
                onViewDemo={(cat) => setActiveDemoOverlay(cat)}
              />
            )}

            {activeTab === 'tracking' && (
              <OrderTracker orders={orders} />
            )}

            {activeTab === 'admin' && (
              <AdminPanel 
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onDeleteOrder={handleDeleteOrder}
                isAdminLoggedIn={isAdminLoggedIn}
                onLogin={handleAdminLogin}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Block */}
      <Footer setActiveTab={setActiveTab} />

      {/* IMMERSIVE PLAYABLE DEMO OVERLAYS */}
      <AnimatePresence>
        {activeDemoOverlay && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-editorial-dark/70 backdrop-blur-xs overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-editorial-cream border-2 border-editorial-dark rounded-none shadow-none overflow-hidden"
            >
              {activeDemoOverlay === 'valentine' && (
                <ValentineDemo 
                  onClose={() => setActiveDemoOverlay(null)} 
                  customName="Ananya"
                  customPrompt="Since the day we met, my world has been brighter. I want to build a million memories with you. Will you be mine forever?"
                />
              )}
              {activeDemoOverlay === 'birthday' && (
                <BirthdayDemo 
                  onClose={() => setActiveDemoOverlay(null)} 
                  customName="Rahul"
                  customPrompt="Happy Birthday to an amazing friend! Hope your day is filled with loads of fun, laughter, and chocolate cake. Wishing you infinite success in everything you do!"
                />
              )}
              {activeDemoOverlay === 'anniversary' && (
                <AnniversaryDemo 
                  onClose={() => setActiveDemoOverlay(null)} 
                  customName="Simran"
                  customPrompt="Happy 3rd Anniversary! These 3 years have been the best years of my life. From sharing a coffee on our first date to making big life plans together, you have made every moment special."
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
