/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, EventType } from '../types';
import { 
  Lock, LayoutDashboard, DollarSign, ListOrdered, Sparkles, Check,
  Search, ShieldAlert, ArrowUpRight, Copy, Save, Download, Trash2, ExternalLink
} from 'lucide-react';

interface AdminPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status'], liveUrl?: string, note?: string) => void;
  onDeleteOrder: (orderId: string) => void;
  isAdminLoggedIn: boolean;
  onLogin: () => void;
}

export default function AdminPanel({ 
  orders, 
  onUpdateOrderStatus, 
  onDeleteOrder, 
  isAdminLoggedIn, 
  onLogin 
}: AdminPanelProps) {
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard Filters & UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Order['status']>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Edit values for selected order
  const [editStatus, setEditStatus] = useState<Order['status']>('pending');
  const [editLiveUrl, setEditLiveUrl] = useState('');
  const [editNote, setEditNote] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin@123') {
      onLogin();
      setLoginError('');
    } else {
      setLoginError('Invalid administrator credentials.');
    }
  };

  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditLiveUrl(order.liveUrl || '');
    setEditNote(order.noteFromCreator || '');
    setUpdateSuccess(false);
  };

  const handleSaveOrderUpdate = () => {
    if (!selectedOrder) return;
    onUpdateOrderStatus(selectedOrder.id, editStatus, editLiveUrl || undefined, editNote || undefined);
    setUpdateSuccess(true);
    setTimeout(() => {
      setUpdateSuccess(false);
      setSelectedOrder(prev => prev ? { ...prev, status: editStatus, liveUrl: editLiveUrl, noteFromCreator: editNote } : null);
    }, 1500);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(orders, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `wishcraft_orders_export_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Stats calculation
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const designingOrders = orders.filter(o => o.status === 'designing' || o.status === 'development').length;
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'live').length;
  const totalRevenue = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.amount : sum, 0);

  // Filtering orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.targetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.referenceUtr.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6">
      <AnimatePresence mode="wait">
        
        {/* LOGIN SCREEN (If not logged in) */}
        {!isAdminLoggedIn ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-md mx-auto bg-white border border-editorial-dark/15 rounded-none p-8 shadow-none"
          >
            <div className="text-center space-y-3 mb-8">
              <div className="w-12 h-12 rounded-none bg-editorial-dark text-white flex items-center justify-center mx-auto shadow-none">
                <Lock size={16} />
              </div>
              <h3 className="font-serif text-3xl font-normal text-editorial-dark tracking-tight">Admin Gateway</h3>
              <p className="text-xs text-editorial-dark/50 font-sans leading-relaxed">
                Authorized access only. Enter administrative credentials.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-editorial-dark/60">Administrator Username</label>
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none px-4 py-3 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-editorial-dark/60">Access Key / Password</label>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none px-4 py-3 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark transition-colors"
                />
              </div>

              {loginError && (
                <div className="p-3 bg-white border border-red-500 text-red-600 rounded-none text-xs flex items-center gap-2 font-mono">
                  <ShieldAlert size={14} className="shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-xs font-semibold uppercase tracking-[0.2em] py-4 rounded-none transition-colors cursor-pointer"
              >
                Authenticate & Decrypt
              </button>
            </form>
          </motion.div>
        ) : (
          
          /* ADMIN CONTROL CENTER */
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Control Panel Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-editorial-dark/10 pb-5">
              <div>
                <h2 className="font-serif text-3xl font-medium text-editorial-dark tracking-tight flex items-center gap-2.5">
                  <LayoutDashboard className="text-editorial-dark" size={24} /> Control Center
                </h2>
                <p className="text-xs text-editorial-dark/60 font-sans mt-1">Manage and fulfill custom wishes & proposal websites.</p>
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={handleExportData}
                  className="flex-1 sm:flex-none border border-editorial-dark hover:bg-editorial-dark/5 text-editorial-dark font-mono text-[10px] uppercase tracking-wider px-5 py-2.5 rounded-none flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download size={13} /> Export Orders
                </button>
              </div>
            </div>

            {/* Dashboard Bento Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Stat Card 1: Revenue */}
              <div className="bg-editorial-dark text-white p-6 rounded-none border border-editorial-dark relative overflow-hidden">
                <span className="text-[9px] font-mono text-editorial-gray-dark uppercase tracking-wider block font-bold">Total Revenue</span>
                <span className="font-mono text-3xl font-bold block mt-3 text-white">₹{totalRevenue.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-editorial-gray-dark/50 mt-2 block font-mono">Audit verified via UPI references</span>
              </div>

              {/* Stat Card 2: Queue */}
              <div className="bg-white p-6 rounded-none border border-editorial-dark/10">
                <span className="text-[9px] font-mono text-editorial-dark/50 uppercase tracking-wider block font-bold">Total Queue</span>
                <span className="font-mono text-3xl font-bold block mt-3 text-editorial-dark">{totalOrders} Orders</span>
                <span className="text-[10px] text-editorial-dark/40 mt-2 block font-mono">Total active transactions</span>
              </div>

              {/* Stat Card 3: Pending Fulfill */}
              <div className="bg-white p-6 rounded-none border border-editorial-dark/10">
                <span className="text-[9px] font-mono text-orange-600 uppercase tracking-wider block font-bold">Unprocessed</span>
                <span className="font-mono text-3xl font-bold block mt-3 text-orange-600">{pendingOrders} Pending</span>
                <span className="text-[10px] text-editorial-dark/40 mt-2 block font-mono">Awaiting payment verification</span>
              </div>

              {/* Stat Card 4: Fulfilling */}
              <div className="bg-white p-6 rounded-none border border-editorial-dark/10">
                <span className="text-[9px] font-mono text-purple-600 uppercase tracking-wider block font-bold">In Design</span>
                <span className="font-mono text-3xl font-bold block mt-3 text-purple-600">{designingOrders} Fulfilling</span>
                <span className="text-[10px] text-editorial-dark/40 mt-2 block font-mono">Under construction</span>
              </div>

            </div>

            {/* Orders Database Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Orders List */}
              <div className="lg:col-span-8 bg-white border border-editorial-dark/10 rounded-none p-6 space-y-5">
                
                {/* Search & Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-3.5 text-editorial-dark/40" size={14} />
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Client, Recipient, Order ID or UTR..."
                      className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none pl-10 pr-4 py-2.5 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark"
                    />
                  </div>

                  {/* Dropdown status selector */}
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="bg-editorial-cream border border-editorial-dark/15 rounded-none px-4 py-2.5 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="designing">Designing</option>
                    <option value="development">Development</option>
                    <option value="live">Live</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Orders Table Container */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-editorial-dark/10 text-editorial-dark/40 font-mono uppercase tracking-wider text-[10px]">
                        <th className="py-3 font-semibold pb-4">ID / Date</th>
                        <th className="py-3 font-semibold pb-4">Client Name</th>
                        <th className="py-3 font-semibold pb-4">Recipient</th>
                        <th className="py-3 font-semibold pb-4">UTR Code</th>
                        <th className="py-3 font-semibold pb-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-editorial-dark/5">
                      {filteredOrders.length > 0 ? (
                        filteredOrders.map((order) => {
                          const isSelected = selectedOrder?.id === order.id;
                          return (
                            <tr 
                              key={order.id} 
                              onClick={() => handleSelectOrder(order)}
                              className={`hover:bg-editorial-gray/30 cursor-pointer transition-colors ${isSelected ? 'bg-editorial-gray/50' : ''}`}
                            >
                              <td className="py-4">
                                <span className="font-mono font-bold text-editorial-dark block">{order.id}</span>
                                <span className="text-[10px] text-editorial-dark/40 mt-1 block font-mono">
                                  {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                </span>
                              </td>
                              <td className="py-4 font-semibold text-editorial-dark">
                                {order.clientName}
                                <span className="text-[10px] text-editorial-dark/50 block font-mono font-normal mt-0.5">{order.phone}</span>
                              </td>
                              <td className="py-4">
                                <span className="flex items-center gap-1 font-semibold text-editorial-dark">
                                  {order.eventType === 'valentine' && '💖'}
                                  {order.eventType === 'birthday' && '🎂'}
                                  {order.eventType === 'anniversary' && '🌹'}
                                  {order.eventType === 'apology' && '🥺'}
                                  {order.targetName}
                                </span>
                                <span className="text-[10px] text-editorial-dark/50 block capitalize mt-0.5 font-mono">{order.eventType}</span>
                              </td>
                              <td className="py-4 font-mono text-editorial-dark/60">
                                {order.referenceUtr}
                              </td>
                              <td className="py-4">
                                <span className={`inline-block px-2 py-0.5 rounded-none text-[9px] font-mono uppercase tracking-wider border ${
                                  order.status === 'pending' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                  order.status === 'designing' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                  order.status === 'development' ? 'bg-cyan-50 text-cyan-700 border-cyan-200' :
                                  order.status === 'live' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                  order.status === 'completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                  'bg-white text-editorial-dark/40 border-editorial-dark/15'
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-editorial-dark/40 font-mono">
                            No orders match filter options.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>

              {/* Right Column: Order Detail & Action Form */}
              <div className="lg:col-span-4 space-y-6">
                <AnimatePresence mode="wait">
                  {selectedOrder ? (
                    <motion.div
                      key="details-panel"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="bg-white border border-editorial-dark/10 rounded-none p-6 space-y-5"
                    >
                      <div className="flex justify-between items-start border-b border-editorial-dark/10 pb-3">
                        <div>
                          <h4 className="font-mono font-bold uppercase tracking-wider text-editorial-dark text-[11px]">Order Verification</h4>
                          <p className="text-[10px] text-editorial-dark/40 mt-1 font-mono">ID: {selectedOrder.id}</p>
                        </div>
                        <button 
                          onClick={() => setSelectedOrder(null)}
                          className="text-editorial-dark/40 hover:text-editorial-dark text-xs font-mono font-bold uppercase tracking-wider"
                        >
                          Deselect
                        </button>
                      </div>

                      {/* Contact Info Cards */}
                      <div className="space-y-4">
                        <div className="bg-editorial-gray/30 border border-editorial-dark/5 rounded-none p-4 text-xs space-y-1.5">
                          <span className="text-[9px] text-editorial-dark/40 block font-mono font-bold tracking-wider">CLIENT DETAILS</span>
                          <p className="font-semibold text-editorial-dark">{selectedOrder.clientName}</p>
                          <p className="text-editorial-dark/60 font-sans">{selectedOrder.email}</p>
                          <p className="text-editorial-dark/50 font-mono">{selectedOrder.phone}</p>
                        </div>

                        <div className="bg-editorial-gray/30 border border-editorial-dark/5 rounded-none p-4 text-xs space-y-1.5">
                          <span className="text-[9px] text-editorial-dark/40 block font-mono font-bold tracking-wider">RECIPIENT & SONG</span>
                          <p className="font-semibold text-editorial-dark">Target: {selectedOrder.targetName}</p>
                          <p className="text-editorial-dark/60 font-sans italic">Music Preference: {selectedOrder.musicUrl || 'None specified'}</p>
                        </div>

                        {/* Customer Custom Prompt Box */}
                        <div className="bg-editorial-gray/50 border border-editorial-dark/10 rounded-none p-4 text-xs space-y-2">
                          <span className="text-[9px] text-editorial-dark/50 font-bold block font-mono tracking-wider">CUSTOM CUSTOMIZATION PROMPT</span>
                          <p className="text-editorial-dark leading-relaxed font-sans text-xs bg-white p-3 rounded-none border border-editorial-dark/10 whitespace-pre-wrap">
                            "{selectedOrder.prompt}"
                          </p>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(selectedOrder.prompt);
                            }}
                            className="text-[9px] text-editorial-dark/40 hover:text-editorial-dark flex items-center gap-1.5 mt-1 cursor-pointer font-mono font-bold uppercase tracking-wider"
                          >
                            <Copy size={10} /> Copy Custom Prompt
                          </button>
                        </div>
                      </div>

                      {/* Update Action Fields */}
                      <div className="border-t border-editorial-dark/10 pt-4 space-y-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-editorial-dark/50">Audit Status</label>
                          <select 
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value as any)}
                            className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none px-3 py-2.5 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark"
                          >
                            <option value="pending">Pending (Awaiting Check)</option>
                            <option value="designing">Designing (Fulfilling)</option>
                            <option value="development">Development (Coding)</option>
                            <option value="live">Live (Fulfillment Complete)</option>
                            <option value="completed">Completed (Archived)</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-editorial-dark/50">Fulfill Live URL Link</label>
                          <div className="relative">
                            <input 
                              type="url" 
                              value={editLiveUrl}
                              onChange={(e) => setEditLiveUrl(e.target.value)}
                              placeholder="E.g., https://wishcraft.dev/live/priya"
                              className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none px-3 py-2.5 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark"
                            />
                            {editLiveUrl && (
                              <a 
                                href={editLiveUrl} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="absolute right-3 top-3 text-editorial-dark hover:opacity-60"
                              >
                                <ExternalLink size={11} />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-editorial-dark/50">Private Creator Note (Optional)</label>
                          <textarea 
                            rows={2}
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                            placeholder="Add developer logs or status codes..."
                            className="w-full bg-editorial-cream border border-editorial-dark/15 rounded-none px-3 py-2.5 text-xs text-editorial-dark font-mono focus:outline-hidden focus:border-editorial-dark resize-none"
                          />
                        </div>

                        {updateSuccess && (
                          <div className="p-2.5 bg-white border border-green-600 text-green-700 rounded-none text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5">
                            <Check size={11} /> Status updated.
                          </div>
                        )}

                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveOrderUpdate}
                            className="flex-1 bg-editorial-dark hover:bg-opacity-80 text-white font-mono text-[10px] uppercase tracking-[0.2em] py-3 rounded-none transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Save size={12} /> Save Modifications
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if(window.confirm('Delete this order forever?')) {
                                onDeleteOrder(selectedOrder.id);
                                setSelectedOrder(null);
                              }
                            }}
                            className="p-3 border border-red-500/30 hover:bg-red-50 text-red-600 rounded-none transition-colors cursor-pointer"
                            title="Delete Order"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                      </div>

                    </motion.div>
                  ) : (
                    <div className="bg-editorial-gray/25 border border-editorial-dark/10 rounded-none p-8 text-center text-editorial-dark/40">
                      <Lock size={18} className="mx-auto text-editorial-dark/30 mb-3" />
                      <h4 className="text-[10px] font-mono uppercase tracking-wider font-bold text-editorial-dark/60">No Order Selected</h4>
                      <p className="text-[11px] text-editorial-dark/50 mt-2 leading-relaxed">
                        Select an order from the master database on the left to verify payment, view the detailed custom prompt, and submit live link URLs.
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
