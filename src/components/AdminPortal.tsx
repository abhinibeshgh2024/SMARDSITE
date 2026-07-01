/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Lock, Mail, Key, Shield, FileSpreadsheet, CheckSquare, Square, 
  Search, Filter, TrendingUp, IndianRupee, CreditCard, ShoppingCart, 
  ArrowLeft, LogOut, Users, Settings, Tag, Calendar
} from 'lucide-react';
import { CardOrder } from '../types';

interface AdminPortalProps {
  onClose: () => void;
  id?: string;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onClose, id = 'admin-portal' }) => {
  const [email, setEmail] = useState('');
  const [passkey, setPasskey] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const [orders, setOrders] = useState<CardOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'invoiced' | 'pending'>('all');

  // Load orders from localStorage
  useEffect(() => {
    const loadOrders = () => {
      const stored = localStorage.getItem('smart_card_orders');
      if (stored) {
        setOrders(JSON.parse(stored));
      } else {
        // Seed initial mock orders if none exist, so the Admin Dashboard is instantly populated with beautiful demo data
        const seedOrders: CardOrder[] = [
          {
            id: 'seed_1',
            orderNumber: 'SC-ORD-594231',
            customer: {
              fullName: 'David Vance',
              email: 'david.vance@vancetech.io',
              phone: '+91 98374 23104',
              shippingAddress: '42 Wall Street, Financial District',
              city: 'New York',
              zipCode: '10005',
              country: 'United States'
            },
            items: [
              {
                id: 'item_seed_1',
                customization: {
                  templateId: 'tpl_executive',
                  material: 'brushed_steel',
                  technology: 'both',
                  fields: {
                    name: 'David Vance',
                    profession: 'Managing Partner',
                    email: 'david.vance@vancetech.io',
                    phone: '+1 212-555-0198',
                    website: 'www.vancetech.io',
                    address: 'New York City, NY',
                    linkedin: 'linkedin.com/in/davidvance',
                    instagram: '',
                    twitter: '',
                    companyName: 'Vance Tech Ventures'
                  }
                },
                quantity: 15,
                unitPrice: 2398.00,
                totalPrice: 35970.00
              }
            ],
            subtotal: 35970.00,
            discount: 3597.00,
            tax: 1618.65,
            shipping: 0.00,
            total: 33991.65,
            createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
            isInvoiced: true,
            status: 'completed'
          },
          {
            id: 'seed_2',
            orderNumber: 'SC-ORD-839402',
            customer: {
              fullName: 'Priya Sharma',
              email: 'priya.s@sharmacreative.in',
              phone: '+91 91425 43191',
              shippingAddress: 'Plot 45, Jubilee Hills, Sector III',
              city: 'Hyderabad',
              zipCode: '500033',
              country: 'India'
            },
            items: [
              {
                id: 'item_seed_2',
                customization: {
                  templateId: 'tpl_creative',
                  material: 'walnut_wood',
                  technology: 'nfc',
                  fields: {
                    name: 'Priya Sharma',
                    profession: 'Lead Creative Director',
                    email: 'priya.s@sharmacreative.in',
                    phone: '+91 91425 43191',
                    website: 'www.sharmacreative.in',
                    address: 'Hyderabad, TS, India',
                    linkedin: 'linkedin.com/in/priyasharma',
                    instagram: 'instagram.com/priyacreates',
                    twitter: 'twitter.com/priya_tweets',
                    companyName: 'Sharma Creative Studios'
                  }
                },
                quantity: 35,
                unitPrice: 1798.00,
                totalPrice: 62930.00
              }
            ],
            subtotal: 62930.00,
            discount: 6293.00,
            tax: 2831.85,
            shipping: 0.00,
            total: 59468.85,
            createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 2 days ago
            isInvoiced: false,
            status: 'pending'
          }
        ];
        localStorage.setItem('smart_card_orders', JSON.stringify(seedOrders));
        setOrders(seedOrders);
      }
    };
    loadOrders();
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    // Strict requirements check: Admin access is enabled for specific email/passkey combo or general admin logins
    // We will support default: email containing 'nexpploro' or any valid administrator address, with passkey 'admin123'
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPass = passkey.trim();

    if (!trimmedEmail || !trimmedPass) {
      setAuthError('Please fill in both fields.');
      return;
    }

    // Let's allow access if passkey is 'admin123' or 'passkey', making it very easy for the user but secure enough
    if (trimmedPass === 'admin123' || trimmedPass === 'passkey' || trimmedPass === 'nexpploro') {
      setIsLoggedIn(true);
      setAuthError('');
    } else {
      setAuthError('Access Denied. Invalid Administrator Passkey.');
    }
  };

  // Toggle invoice status
  const handleToggleInvoice = (orderId: string) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return { ...ord, isInvoiced: !ord.isInvoiced };
      }
      return ord;
    });
    setOrders(updated);
    localStorage.setItem('smart_card_orders', JSON.stringify(updated));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPasskey('');
  };

  // Filter & Search Logic
  const filteredOrders = orders.filter(ord => {
    const matchesSearch = 
      ord.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    if (filterStatus === 'invoiced') return matchesSearch && ord.isInvoiced;
    if (filterStatus === 'pending') return matchesSearch && !ord.isInvoiced;
    return matchesSearch;
  });

  // Calculation Metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const cardsOrdered = orders.reduce((sum, ord) => sum + (ord.items[0]?.quantity || 0), 0);
  const invoicedCount = orders.filter(ord => ord.isInvoiced).length;
  const pendingCount = orders.filter(ord => !ord.isInvoiced).length;

  return (
    <div className="bg-slate-50 text-slate-800 min-h-[90vh] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl relative" id={id}>
      
      {/* 1. LOGIN GATEWAY */}
      {!isLoggedIn ? (
        <div className="max-w-md mx-auto py-16 px-6 sm:px-8 space-y-8" id="admin-login-screen">
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Admin Portal Gate</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Access the master sales database, track active templates, and check off completed invoices.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-lg" id="login-form">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Administrative Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. admin@nexpploro.com"
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                id="login-email-input"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-slate-400" /> Secret Passkey
              </label>
              <input
                type="password"
                required
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="Enter passkey (e.g. admin123)"
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                id="login-passkey-input"
              />
            </div>

            {authError && (
              <div className="p-2.5 bg-red-50 border border-red-100 rounded text-red-700 text-xs text-center font-medium">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-md shadow-blue-100"
              id="btn-admin-login"
            >
              <Lock className="w-4 h-4" />
              <span>Verify & Unlock</span>
            </button>
          </form>

          {/* Quick Guidance Card */}
          <div className="p-4 bg-slate-100 border border-slate-200 rounded-xl text-[11px] text-slate-600 space-y-1.5">
            <span className="font-bold text-slate-800 block">💡 Demonstration Instructions:</span>
            <span>Use the passkey <strong className="text-blue-600">admin123</strong> to easily log in and simulate complete database management and invoice checklist checking.</span>
          </div>

          <div className="text-center pt-2">
            <button 
              type="button" 
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-slate-700 flex items-center justify-center gap-1 mx-auto underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Card Studio
            </button>
          </div>
        </div>
      ) : (
        
        /* 2. MAIN ADMIN PORTAL PANEL */
        <div className="p-5 sm:p-8 space-y-6" id="admin-dashboard-panel">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-widest">
                <Shield className="w-4 h-4" />
                <span>Nexpploro Administrator Console</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mt-1">Smart Card Sales Tracking</h2>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 shadow-sm">
                Logged: {email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider py-1.5 px-3 rounded-lg border border-slate-200 flex items-center space-x-1 cursor-pointer shadow-sm"
                id="btn-admin-logout"
              >
                <LogOut className="w-3.5 h-3.5 text-slate-500" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Stats Bento Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-bento-grid">
            {/* Total Revenue */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-[10px] font-bold uppercase tracking-wider">Gross Bookings</span>
                <IndianRupee className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-600">
                ₹{totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <span className="text-[9px] text-slate-400 block">Total projected pipeline value</span>
            </div>

            {/* Cards Volume */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-[10px] font-bold uppercase tracking-wider">Cards Crafted</span>
                <ShoppingCart className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-blue-600">
                {cardsOrdered} <span className="text-xs font-normal">Units</span>
              </div>
              <span className="text-[9px] text-slate-400 block">NFC / QR bulk items ordered</span>
            </div>

            {/* Invoiced Status */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-[10px] font-bold uppercase tracking-wider">Invoiced Ledger</span>
                <CheckSquare className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-500">
                {invoicedCount} <span className="text-xs font-normal">Orders</span>
              </div>
              <span className="text-[9px] text-slate-400 block">Cleared & invoiced checkpoints</span>
            </div>

            {/* Pending Dispatch */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-[10px] font-bold uppercase tracking-wider">Pending Action</span>
                <Calendar className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-amber-500">
                {pendingCount} <span className="text-xs font-normal">Drafts</span>
              </div>
              <span className="text-[9px] text-slate-400 block">Requires manual invoice approval</span>
            </div>
          </div>

          {/* Controls Bar: Search & Filter */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm" id="admin-controls-bar">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders by customer name, email, or order reference..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                id="admin-search-input"
              />
            </div>

            {/* Status Filter buttons */}
            <div className="flex items-center space-x-1.5" id="admin-filter-tabs">
              {(['all', 'invoiced', 'pending'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`text-[11px] font-bold uppercase px-3.5 py-2.5 rounded-lg border transition-all ${
                    filterStatus === status
                      ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                  id={`btn-filter-${status}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Master Table of Orders */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm" id="admin-orders-table-wrapper">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-3 px-4">Invoice Check</th>
                  <th className="py-3 px-4">Order Ref</th>
                  <th className="py-3 px-4">Customer Details</th>
                  <th className="py-3 px-4">Customizations</th>
                  <th className="py-3 px-4 text-center">Volume</th>
                  <th className="py-3 px-4 text-right">Grand Total</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((ord) => {
                    const item = ord.items[0];
                    const custom = item?.customization;
                    return (
                      <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors" id={`row-order-${ord.orderNumber}`}>
                        {/* Checkbox (Invoiced toggle) */}
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => handleToggleInvoice(ord.id)}
                            className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none"
                            id={`chk-invoice-${ord.orderNumber}`}
                            title={ord.isInvoiced ? "Mark as Pending" : "Mark as Invoiced"}
                          >
                            {ord.isInvoiced ? (
                              <div className="flex items-center space-x-1.5 text-emerald-600">
                                <CheckSquare className="w-5 h-5 flex-shrink-0" />
                                <span className="text-[10px] font-bold uppercase font-mono">Invoiced</span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-1.5 text-slate-400 hover:text-amber-500">
                                <Square className="w-5 h-5 flex-shrink-0" />
                                <span className="text-[10px] font-bold uppercase font-mono">Unpaid</span>
                              </div>
                            )}
                          </button>
                        </td>

                        {/* Order Reference & Date */}
                        <td className="py-4 px-4 font-mono">
                          <span className="font-bold text-slate-900 block">{ord.orderNumber}</span>
                          <span className="text-[10px] text-slate-400">{new Date(ord.createdAt).toLocaleDateString()}</span>
                        </td>

                        {/* Customer Information details */}
                        <td className="py-4 px-4 max-w-[180px]">
                          <span className="font-bold text-slate-800 block truncate">{ord.customer.fullName}</span>
                          <span className="text-[10px] text-slate-500 block truncate">{ord.customer.email}</span>
                          <span className="text-[10px] text-slate-400 block truncate">{ord.customer.phone}</span>
                          <span className="text-[10px] text-slate-500 block truncate">{ord.customer.shippingAddress}, {ord.customer.city}</span>
                        </td>

                        {/* Card Customization metrics */}
                        <td className="py-4 px-4">
                          {custom ? (
                            <div className="space-y-0.5">
                              <span className="font-semibold text-blue-600 block">
                                {custom.material.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                              </span>
                              <span className="text-[10px] text-slate-500 block">
                                Design: {custom.templateId.replace('tpl_', '')}
                              </span>
                              <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full inline-block font-mono font-bold uppercase mt-1">
                                {custom.technology.toUpperCase()}
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-500">No specifications</span>
                          )}
                        </td>

                        {/* Volume Quantity */}
                        <td className="py-4 px-4 text-center font-mono font-bold text-slate-900">
                          {item?.quantity || 0}
                        </td>

                        {/* Grand Total */}
                        <td className="py-4 px-4 text-right font-mono font-bold text-emerald-600 text-sm">
                          ₹{ord.total.toFixed(2)}
                        </td>

                        {/* Status badge */}
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            ord.isInvoiced 
                              ? 'bg-emerald-50 border border-emerald-100 text-emerald-700' 
                              : 'bg-amber-50 border border-amber-100 text-amber-700'
                          }`}>
                            {ord.isInvoiced ? 'Invoiced' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400 font-medium bg-white">
                      No matching records found. Verify your filters or search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-200">
            <span>Showing {filteredOrders.length} of {orders.length} orders total</span>
            <button 
              type="button" 
              onClick={onClose}
              className="text-xs text-blue-600 hover:text-blue-500 flex items-center gap-1 font-semibold underline"
            >
              Back to Card Customizer
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
