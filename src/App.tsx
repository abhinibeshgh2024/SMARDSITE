/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ShieldCheck, ArrowRight, ArrowLeft, RefreshCw, ShoppingCart, 
  Settings, Wifi, QrCode, Cpu, Heart, Check, Users
} from 'lucide-react';
import { CardCustomization, CardOrder } from './types';
import { LandingHero } from './components/LandingHero';
import { CardPreview } from './components/CardPreview';
import { CardEditor } from './components/CardEditor';
import { BulkCalculator } from './components/BulkCalculator';
import { CheckoutWizard } from './components/CheckoutWizard';
import { AdminPortal } from './components/AdminPortal';
import { OfflineAssistant } from './components/OfflineAssistant';
import { calculateUnitPrice, PREMIUM_MATERIALS, TIERED_PRICING, getTieredPricing } from './data/templates';

const DEFAULT_CUSTOMIZATION: CardCustomization = {
  templateId: 'tpl_minimalist',
  material: 'matte_black',
  technology: 'both',
  fields: {
    name: 'Alexandra Sterling',
    profession: 'Creative Partner & Brand Lead',
    email: 'alexandra@sterlingcreative.com',
    phone: '+91 98765 43210',
    website: 'www.sterlingcreative.com',
    address: 'Silicon Valley, California, USA',
    companyName: 'Sterling Creative Co.',
    linkedin: 'linkedin.com/in/alexandrasterling',
    instagram: 'instagram.com/alexandra.creative',
    twitter: 'twitter.com/alexandra_tech'
  },
  logoShape: 'circle',
  logoType: 'abbreviation',
  customColor: undefined,
  qrValue: undefined
};

export default function App() {
  const [view, setView] = useState<'landing' | 'editor' | 'admin'>('landing');
  const [customization, setCustomization] = useState<CardCustomization>(DEFAULT_CUSTOMIZATION);
  const [quantity, setQuantity] = useState<number>(25);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Active material details for summary math
  const materialObj = PREMIUM_MATERIALS.find(m => m.id === customization.material) || PREMIUM_MATERIALS[0];
  const unitPrice = calculateUnitPrice(quantity, materialObj.costAdder, customization.technology);
  const subtotal = unitPrice * quantity;
  const currentTiers = getTieredPricing(customization.technology);
  const activeTier = currentTiers.find(t => quantity >= t.minQty && quantity <= t.maxQty) || currentTiers[currentTiers.length - 1];

  const handleStartCustomizing = (templateId?: string) => {
    if (templateId) {
      setCustomization(prev => ({ ...prev, templateId }));
    }
    setView('editor');
    setCheckoutOpen(false);
  };

  const handleOrderSuccess = (order: CardOrder) => {
    console.log('Order registered in admin database: ', order.orderNumber);
  };

  const handleResetDesign = () => {
    if (window.confirm('Are you sure you want to restore default design fields?')) {
      setCustomization(DEFAULT_CUSTOMIZATION);
      setQuantity(25);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-blue-100 antialiased overflow-x-hidden">
      
      {/* Upper Subtle Ambient Glow Spot (Decorative) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-blue-50/50 via-transparent to-transparent pointer-events-none -z-10" />

      {/* Main Content Arena */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: LANDING PAGE */}
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              id="view-landing"
            >
              <LandingHero 
                onStartCustomizing={handleStartCustomizing}
                onOpenAdmin={() => setView('admin')}
              />
            </motion.div>
          )}

          {/* VIEW 2: CARD WORKSHOP DESIGNER */}
          {view === 'editor' && (
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="py-6 space-y-8 relative"
              id="view-editor"
            >
              
              {/* Back to landing Navigation Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => { setView('landing'); setCheckoutOpen(false); }}
                    className="p-2 hover:bg-slate-100 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    id="btn-editor-back"
                    title="Return to Landing"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-950">NFC & QR Design Studio</h2>
                    <p className="text-[11px] text-slate-500">Live 3D double-sided rendering engine.</p>
                  </div>
                </div>

                {/* Sub Header Toolbar */}
                <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={handleResetDesign}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center space-x-1 py-2 px-3 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    id="btn-reset-design"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Design</span>
                  </button>

                  <span className="h-4 w-px bg-slate-200 hidden sm:inline" />

                  <button
                    type="button"
                    onClick={() => setView('admin')}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                    id="btn-editor-goto-admin"
                  >
                    Admin Panel
                  </button>
                </div>
              </div>

              {/* TWO PANEL SPLIT AREA */}
              {!checkoutOpen ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="editor-workshop-split">
                  
                  {/* LEFT SIDE: PREVIEWS & CALCULATOR (7/12 width) */}
                  <div className="lg:col-span-7 space-y-8 lg:sticky lg:top-6" id="editor-left-pane">
                    
                    {/* Tacile Card Presenter Card */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center space-y-6 shadow-xl relative" id="card-presenter-backdrop">
                      
                      {/* Technical Blueprint lines */}
                      <div className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-slate-100 pointer-events-none" />
                      <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-slate-100 pointer-events-none" />
                      
                      <div className="text-center z-10">
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                          Dual-Sided Live Blueprint
                        </span>
                        <h3 className="text-sm font-bold text-slate-800 mt-1.5">Tactile Smart Card Preview</h3>
                      </div>

                      {/* Double Sided Card component */}
                      <CardPreview customization={customization} />

                      {/* Flip help instructions */}
                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-3.5 py-1.5 z-10 animate-bounce">
                        <RefreshCw className="w-3.5 h-3.5 text-blue-500 animate-spin" style={{ animationDuration: '6s' }} />
                        <span>Click any face of the card to rotate 180° and view specifications</span>
                      </div>
                    </div>

                    {/* Interactive Volume pricing slider block */}
                    <BulkCalculator 
                      customization={customization}
                      onSelectQuantity={(qty) => setQuantity(qty)}
                    />

                  </div>

                  {/* RIGHT SIDE: DESIGN SETTINGS WORKSHOP (5/12 width) */}
                  <div className="lg:col-span-5" id="editor-right-pane">
                    <CardEditor 
                      customization={customization}
                      onChange={(update) => setCustomization(update)}
                    />
                  </div>

                </div>
              ) : (
                
                /* SECURE CHECKOUT FLOW OVERLAY */
                <div className="py-2" id="editor-checkout-pane">
                  <CheckoutWizard 
                    customization={customization}
                    quantity={quantity}
                    onOrderSuccess={handleOrderSuccess}
                    onCancel={() => setCheckoutOpen(false)}
                  />
                </div>
              )}

              {/* PERSISTENT FLOATING BOTTOM CART ACTION STRIP (Hidden during checkout) */}
              {!checkoutOpen && (
                <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 sm:p-5 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.04)]" id="floating-cart-dock">
                  <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                    
                    {/* Left: Summary descriptors */}
                    <div className="flex items-center space-x-4 text-left">
                      <div className="hidden sm:flex w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl items-center justify-center text-blue-600">
                        <ShoppingCart className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-sm font-extrabold text-slate-900">{quantity} Cards Selected</span>
                          <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase">
                            {activeTier.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Unit Cost: <strong className="text-slate-800">₹{unitPrice.toFixed(2)}</strong> (Base: ₹{activeTier.pricePerCard.toFixed(2)} + Material: +₹{materialObj.costAdder.toFixed(2)})
                        </p>
                      </div>
                    </div>

                    {/* Right: Price & Checkout trigger */}
                    <div className="flex items-center space-x-4 w-full sm:w-auto justify-end">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-bold">Estimated Order</span>
                        <span className="text-xl sm:text-2xl font-black font-mono text-blue-600" id="dock-total-price">
                          ₹{subtotal.toFixed(2)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setCheckoutOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl flex items-center space-x-1.5 transition-all shadow-lg shadow-blue-200/50 cursor-pointer w-full sm:w-auto justify-center"
                        id="btn-dock-checkout"
                      >
                        <span>Checkout Order</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* VIEW 3: ADMIN TRACKING PORTAL */}
          {view === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="py-6"
              id="view-admin"
            >
              <AdminPortal 
                onClose={() => setView('editor')}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* OFFLINE CHAT ASSISTANT WIDGET */}
      <OfflineAssistant 
        onSetMaterial={(matId) => setCustomization(prev => ({ ...prev, material: matId }))}
        onSetQuantity={(qty) => setQuantity(qty)}
        onSetTechnology={(tech) => setCustomization(prev => ({ ...prev, technology: tech }))}
        onOpenBulkCalculator={() => {
          setView('editor');
          setTimeout(() => {
            const el = document.getElementById('bulk-calculator-card');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onOpenAdmin={() => setView('admin')}
        currentCustomization={customization}
        currentQuantity={quantity}
      />
    </div>
  );
}
