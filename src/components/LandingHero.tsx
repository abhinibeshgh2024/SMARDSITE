/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Wifi, QrCode, Sparkles, Award, ShieldCheck, 
  Leaf, Layers, CreditCard, ChevronRight, ArrowRight, Zap, Users, CheckCircle
} from 'lucide-react';
import { CARD_TEMPLATES, TIERED_PRICING, PREMIUM_MATERIALS } from '../data/templates';

interface LandingHeroProps {
  onStartCustomizing: (templateId?: string) => void;
  onOpenAdmin: () => void;
  id?: string;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onStartCustomizing, onOpenAdmin, id = 'landing-hero' }) => {
  return (
    <div className="space-y-20 pb-16" id={id}>
      
      {/* Premium Header / Navigation Bar */}
      <nav className="flex justify-between items-center py-5 border-b border-slate-200" id="landing-navbar">
        <div className="flex items-center" id="brand-logo-container">
          <svg 
            width="155" 
            height="32" 
            viewBox="0 0 155 32" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-auto select-none"
            id="smard-brand-image"
          >
            {/* S */}
            <path d="M8,12 C8,8.5 11,7 14.5,7 L23.5,7 C27,7 29,8.5 29,12 L29,14 L22.5,14 L22.5,12.5 C22.5,11.5 22,11 20.5,11 L16.5,11 C15,11 14.5,11.5 14.5,12.5 L14.5,14 C14.5,15 15,15.5 16.5,15.5 L24.5,15.5 C28,15.5 29,17.5 29,21 L29,24 C29,27.5 26,29 22.5,29 L13.5,29 C10,29 8,27.5 8,24 L8,22 L14.5,22 L14.5,23.5 C14.5,24.5 15,25 16.5,25 L20.5,25 C22,25 22.5,24.5 22.5,23.5 L22.5,21 C22.5,20 22,19.5 20.5,19.5 L12.5,19.5 C9,19.5 8,17.5 8,14 Z" fill="#4B779A" />
            
            {/* M */}
            <path d="M37,7 L45.5,7 C48,7 49,8.5 49.5,10.5 L51.5,17.5 L53.5,10.5 C54,8.5 55,7 57.5,7 L66,7 L66,29 L59.5,29 L59.5,14.5 L55,29 L48,29 L43.5,14.5 L43.5,29 L37,29 Z" fill="#4B779A" />
            
            {/* A */}
            <path d="M74,11 C74,8.5 76,7 79.5,7 L88.5,7 C92,7 94,8.5 94,11 L94,29 L87.5,29 L87.5,21.5 L80.5,21.5 L80.5,29 L74,29 Z M87.5,16.5 L87.5,12.5 L80.5,12.5 L80.5,16.5 Z" fill="#4B779A" />
            
            {/* R */}
            <path d="M102,7 L113.5,7 C117,7 119,8.5 119,11.5 L119,17.5 C119,19.5 117.5,21 115,21.5 L119.5,29 L112.5,29 L108.5,21.5 L108.5,29 L102,29 Z M112.5,16 L112.5,12 L108.5,12 L108.5,16 Z" fill="#4B779A" />
            
            {/* D */}
            <path d="M127,7 L137.5,7 C141,7 144,10 144,13.5 L144,22.5 C144,26 141,29 137.5,29 L127,29 Z M137.5,22.5 L137.5,13.5 L133.5,13.5 L133.5,22.5 Z" fill="#4B779A" />
          </svg>
        </div>

        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 uppercase tracking-wider transition-colors"
            id="btn-nav-admin"
          >
            Admin Access
          </button>
          
          <button
            type="button"
            onClick={() => onStartCustomizing()}
            className="bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-xs uppercase tracking-widest py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
            id="btn-nav-cta"
          >
            Start Designing
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-6" id="hero-core-section">
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Accent Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1.5 text-blue-700">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Next-Gen Networking Solved</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.1]" id="hero-headline">
            One Smart Card.<br />
            <span className="text-blue-600">Infinite Connections.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed" id="hero-subheading">
            Design fully customizable NFC + QR business cards built with titanium steel, organic bamboo, or matte carbon. Tap to share contacts, portfolios, and socials instantly with no app required.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-2" id="hero-ctas">
            <button
              type="button"
              onClick={() => onStartCustomizing()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-blue-200/50 hover:shadow-blue-300/60 transition-all cursor-pointer group"
              id="btn-hero-customize"
            >
              <span>Design Your Smart Card</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#pricing-table-section"
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl flex items-center justify-center transition-all text-center"
              id="btn-hero-learn"
            >
              View Tiered Pricing
            </a>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-left" id="hero-trust-metrics">
            <div>
              <span className="text-xl sm:text-2xl font-black text-slate-950 block font-mono">1.2M+</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Taps Recorded</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-slate-950 block font-mono">99.8%</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">NFC Scan Success</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-slate-950 block font-mono">24-Hour</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Mail Setup</span>
            </div>
          </div>

        </div>

        {/* Hero Interactive Render Mockups */}
        <div className="lg:col-span-5 relative flex justify-center items-center" id="hero-card-graphics">
          <div className="relative w-72 h-44 sm:w-80 sm:h-48 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-2xl border border-slate-800 flex flex-col justify-between transform -rotate-6 hover:rotate-0 transition-transform duration-500 cursor-pointer" id="card-hero-mock-front">
            <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-widest font-bold opacity-40 text-slate-400">SMART CARD STUDIO</span>
              <Wifi className="w-5 h-5 text-blue-400 rotate-90" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Alexandra Sterling</h3>
              <p className="text-xs text-blue-400 font-medium">Senior Partner & Architect</p>
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-800">
              <span>Contact Tap Enabled</span>
              <span className="bg-white/10 px-2 py-0.5 rounded-full text-white text-[8px] uppercase tracking-wider">PREVIEW</span>
            </div>
          </div>

          {/* Sibling card back */}
          <div className="absolute w-72 h-44 sm:w-80 sm:h-48 rounded-2xl bg-gradient-to-tr from-zinc-700 via-zinc-500 to-zinc-600 p-6 shadow-2xl border border-zinc-400 flex flex-col justify-between transform rotate-12 translate-x-12 translate-y-8 hover:translate-y-0 transition-transform duration-500 cursor-pointer text-zinc-100" id="card-hero-mock-back">
            <div className="flex justify-between items-start">
              <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-100">TITANIUM STEEL SERIES</span>
              <QrCode className="w-5 h-5 text-zinc-300" />
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-white p-1 rounded-lg">
                <div className="w-full h-full bg-slate-900 rounded" />
              </div>
              <span className="text-[10px] text-zinc-100 font-bold max-w-[120px] leading-tight">Scan back QR to immediately link socials.</span>
            </div>
            <div className="text-[9px] text-zinc-300 opacity-80">
              Stainless alloy composite core series
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid highlights */}
      <section className="space-y-8 pt-8" id="features-highlights">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Engineered For Excellence
          </span>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Crafted Materials. Secure Codes.</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Our smart cards combine aerospace hardware with customized QR/NFC protocols to provide robust networking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="features-bento">
          {/* Card Material Perk */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Premium Materials</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Available in Brushed Steel, FSC Walnut, and Frosted Glass Acrylic. Perfect thickness for standard pockets.
            </p>
          </div>

          {/* Secure NFC Chip Perk */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Wifi className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Instant Contact Tap</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Embedded NTAG213 chips launch contact files directly to Android & iOS. Water-resistant and static shielded.
            </p>
          </div>

          {/* Micro QR Code */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
              <QrCode className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Vector QR Failover</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              High-contrast physical QR code laser-etched on the back face ensures fallback readability even in low-light environments.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Templates Showcase section */}
      <section className="space-y-8" id="templates-showcase-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left space-y-2">
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Design Catalog
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">6 Fully Customizable Templates</h2>
            <p className="text-xs text-slate-500 max-w-md">
              Choose from six meticulously styled templates, from minimalism to luxury slate. Fully modify your information fields.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onStartCustomizing()}
            className="text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 flex items-center gap-1 group cursor-pointer"
          >
            <span>Launch Design Studio</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mini Preview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4" id="mini-templates-showcase">
          {CARD_TEMPLATES.map((tpl) => (
            <div 
              key={tpl.id}
              onClick={() => onStartCustomizing(tpl.id)}
              className="group p-4 bg-white border border-slate-200 rounded-xl shadow-xs hover:shadow-md transition-all text-left cursor-pointer space-y-3"
              id={`showcase-tpl-${tpl.id}`}
            >
              {/* Virtual Miniature representation */}
              <div 
                className="h-28 w-full rounded-lg flex flex-col justify-between p-3 overflow-hidden text-[9px] relative"
                style={{ background: tpl.bgColor, color: tpl.textColor }}
              >
                <div className="flex justify-between items-start opacity-70">
                  <span className="font-bold font-mono">SMART</span>
                  <Wifi className="w-3.5 h-3.5 rotate-90" />
                </div>
                <div>
                  <div className="font-bold text-[11px] leading-tight truncate">Alexandra Vance</div>
                  <div className="opacity-70 truncate">Design Consultant</div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{tpl.name}</h4>
                <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{tpl.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tiered Pricing structures table */}
      <section className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 space-y-8 border border-slate-800" id="pricing-table-section">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest bg-blue-950/40 px-3 py-1 rounded-full border border-blue-900/40">
            Wholesale Value
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight">Flexible Technology & Bulk Pricing</h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Pricing scales based on active technology: **QR only starts at ₹90/unit**, **NFC only starts at ₹320/unit**, and **Dual NFC+QR starts at ₹700/unit**, with high-volume discounts automatically applied.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4" id="tiered-pricing-showcase-grid">
          {TIERED_PRICING.map((tier, idx) => {
            const isFeatured = idx === 2; // Make Corporate Tier stand out
            return (
              <div 
                key={tier.minQty}
                className={`p-5 rounded-2xl border text-center flex flex-col justify-between transition-all relative overflow-hidden ${
                  isFeatured 
                    ? 'bg-blue-600 border-blue-400 scale-[1.02] shadow-xl shadow-blue-500/20 text-white' 
                    : 'bg-slate-900/60 border-slate-800 text-slate-300'
                }`}
                id={`price-showcase-${tier.minQty}`}
              >
                {isFeatured && (
                  <span className="absolute top-0 right-0 bg-yellow-400 text-amber-950 font-black text-[8px] uppercase px-2 py-0.5 rounded-bl">
                    BEST VALUE
                  </span>
                )}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider block opacity-60 mb-1">{tier.label}</span>
                  <h4 className="text-sm font-mono font-bold">
                    {tier.minQty === 101 ? '101+ cards' : `${tier.minQty}-${tier.maxQty} pcs`}
                  </h4>
                </div>

                <div className="my-4">
                  <span className="text-2xl sm:text-3xl font-black font-mono">₹{tier.pricePerCard.toFixed(2)}</span>
                  <span className="text-[10px] block opacity-50">/card unit price</span>
                </div>

                <ul className="text-[10px] space-y-1.5 opacity-80 text-left border-t border-white/10 pt-3">
                  <li className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-blue-300 flex-shrink-0" />
                    <span>Free NFC Security</span>
                  </li>
                  {tier.minQty >= 21 && (
                    <li className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-blue-300 flex-shrink-0" />
                      <span>Free Air Shipping</span>
                    </li>
                  )}
                  {tier.minQty >= 51 && (
                    <li className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-blue-300 flex-shrink-0" />
                      <span>Design Consultant</span>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call-to-action bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-left" id="pricing-cta-bar">
          <div>
            <h4 className="text-sm font-bold">Equipping a large team of 100+?</h4>
            <p className="text-[11px] text-slate-400 mt-1">We can handle direct logo engraving, secure tap data configurations, and custom corporate setups.</p>
          </div>
          <button
            type="button"
            onClick={() => onStartCustomizing()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-xl transition-all cursor-pointer whitespace-nowrap"
            id="btn-pricing-cta"
          >
            Get Bulk Quote
          </button>
        </div>
      </section>

      {/* Sustainable Wood Series highlight (showing design focus) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl" id="materials-highlight-section">
        <div className="space-y-4 text-left">
          <span className="text-[10px] text-amber-800 font-bold uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            Eco Series
          </span>
          <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">Eco-Conscious Walnut & Bamboo</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Our Walnut Wood and Organic Bamboo cards are 100% biodegradable, FSC certified, and individually micro-chipped. For every eco card manufactured, we donate 5% directly to forestry regeneration.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-[9px] bg-white border border-slate-200 px-2.5 py-1 rounded font-bold text-slate-700">✓ Laser Deep-Engraved</span>
            <span className="text-[9px] bg-white border border-slate-200 px-2.5 py-1 rounded font-bold text-slate-700">✓ 100% Chemical-Free</span>
            <span className="text-[9px] bg-white border border-slate-200 px-2.5 py-1 rounded font-bold text-slate-700">✓ Dual Band Antenna</span>
          </div>
        </div>

        <div className="flex gap-4 justify-center" id="materials-swatch-previews">
          {PREMIUM_MATERIALS.slice(2, 4).map((mat) => (
            <div 
              key={mat.id}
              onClick={() => onStartCustomizing()}
              className="p-4 bg-slate-950 rounded-2xl w-36 sm:w-44 border border-slate-800 text-left space-y-3 cursor-pointer shadow-lg hover:scale-[1.02] transition-transform"
            >
              <div className={`h-16 w-full rounded-lg ${mat.bgClass} flex items-center justify-center`}>
                <Sparkles className="w-6 h-6 opacity-30" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-white block truncate">{mat.name}</span>
                <span className="text-[9px] text-slate-400 block truncate">{mat.spec.split(',')[0]}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust guarantees footer */}
      <footer className="pt-10 border-t border-slate-200 text-center space-y-4 text-slate-400 text-xs" id="landing-footer">
        <p>© 2026 Smart Card Studio, Inc. Formatted specification orders dispatched directly to the secure Admin Portal.</p>
        <p className="text-[10px] text-slate-300">All rights reserved. Smart Card Selling and custom tactile business cards designed with absolute engineering care.</p>
      </footer>

    </div>
  );
};
