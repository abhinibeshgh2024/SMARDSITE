/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Percent, TrendingDown, ArrowRight, ShieldCheck, Truck, Zap, Star } from 'lucide-react';
import { TIERED_PRICING, calculateUnitPrice, PREMIUM_MATERIALS, getTechnologyBasePrice, getTieredPricing } from '../data/templates';
import { CardCustomization } from '../types';

interface BulkCalculatorProps {
  customization: CardCustomization;
  onSelectQuantity: (qty: number) => void;
  id?: string;
}

export const BulkCalculator: React.FC<BulkCalculatorProps> = ({ customization, onSelectQuantity, id = 'bulk-calculator' }) => {
  const [quantity, setQuantity] = useState(25);

  const selectedMaterial = PREMIUM_MATERIALS.find(m => m.id === customization.material) || PREMIUM_MATERIALS[0];
  const basePrice = calculateUnitPrice(quantity, 0, customization.technology);
  const materialAdder = selectedMaterial.costAdder;
  const unitPrice = basePrice + materialAdder;
  const totalPrice = unitPrice * quantity;
  
  // Calculate savings compared to buying single cards at standard tier (base + material)
  const baseStandardPrice = getTechnologyBasePrice(customization.technology);
  const singleCardUnitPrice = baseStandardPrice + materialAdder;
  const originalTotalPrice = singleCardUnitPrice * quantity;
  const savings = Math.max(0, originalTotalPrice - totalPrice);
  const savingsPercentage = Math.round((savings / originalTotalPrice) * 100) || 0;

  // Find active tier
  const currentTiers = getTieredPricing(customization.technology);
  const activeTier = currentTiers.find(t => quantity >= t.minQty && quantity <= t.maxQty) || currentTiers[currentTiers.length - 1];

  // Get active tier benefits
  const getTierBenefits = (qty: number) => {
    if (qty >= 101) {
      return {
        badge: 'VIP Elite',
        icon: Star,
        benefits: ['Dedicated Enterprise Architect', 'Free Custom Logo Die-Stamp', 'White-Glove Shipping Included', 'Lifetime Tap-Data Guarantee']
      };
    }
    if (qty >= 51) {
      return {
        badge: 'Enterprise Bulk',
        icon: Zap,
        benefits: ['Dedicated VIP Brand Setup', 'Premium Laser Engraving Option', 'Expedited Express Shipping', 'Complimentary QR Dynamic Re-linking']
      };
    }
    if (qty >= 21) {
      return {
        badge: 'Corporate Advantage',
        icon: ShieldCheck,
        benefits: ['Fitted Leather Sleeve Co-Brand', 'Complimentary NFC Security Shield', 'Standard Shipping Included']
      };
    }
    return {
      badge: 'Professional Core',
      icon: Truck,
      benefits: ['Premium Individual Card Box', 'Standard Contact Tap Cloud Sync']
    };
  };

  const tierMeta = getTierBenefits(quantity);

  const handleSliderChange = (val: number) => {
    setQuantity(val);
  };

  return (
    <div className="bg-white text-slate-800 rounded-3xl shadow-xl border border-slate-200 p-5 sm:p-7 space-y-6" id={id}>
      
      {/* Header and description */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <span className="text-[10px] text-blue-700 font-bold uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
            Tiered Volume Pricing
          </span>
          <h3 className="text-xl font-bold tracking-tight text-slate-950 mt-1.5">Interactive Bulk Planner</h3>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-slate-500">Selected Material surcharge:</p>
          <p className="text-sm font-bold text-blue-600">
            {selectedMaterial.name} (+₹{materialAdder.toFixed(2)}/card)
          </p>
        </div>
      </div>

      {/* Pricing Tiers visualization */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5" id="pricing-tiers-grid">
        {currentTiers.map((t) => {
          const isActive = quantity >= t.minQty && quantity <= t.maxQty;
          return (
            <div 
              key={t.minQty} 
              className={`p-3 rounded-xl border text-center flex flex-col justify-between transition-all duration-300 ${
                isActive 
                  ? 'bg-blue-600 border-blue-500 scale-[1.02] shadow-lg shadow-blue-100 text-white' 
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
              id={`tier-card-${t.minQty}`}
            >
              <div className={`text-[10px] uppercase font-bold tracking-wider mb-1 ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>{t.label}</div>
              <div className={`text-xs font-mono font-bold mb-2 ${isActive ? 'text-white' : 'text-slate-600 opacity-80'}`}>
                {t.minQty === 101 ? '101+ cards' : `${t.minQty}-${t.maxQty} pcs`}
              </div>
              <div>
                <span className="text-base sm:text-lg font-extrabold font-mono">₹{(t.pricePerCard + materialAdder).toFixed(2)}</span>
                <span className={`text-[9px] block ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>/card</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slider Tool */}
      <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-4" id="volume-slider-box">
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Choose Volume</label>
          <div className="flex items-center space-x-2">
            <input 
              type="number" 
              min={1} 
              max={1000} 
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 bg-white text-slate-900 border border-slate-200 rounded px-2 py-1 text-center font-bold text-sm focus:outline-none focus:border-blue-500"
              id="input-bulk-qty-number"
            />
            <span className="text-xs text-slate-500">Cards</span>
          </div>
        </div>

        <input 
          type="range" 
          min={1} 
          max={200} 
          value={quantity > 200 ? 200 : quantity}
          onChange={(e) => handleSliderChange(parseInt(e.target.value))}
          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          id="bulk-slider-range"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>1 Card</span>
          <span>50 Cards</span>
          <span>100 Cards</span>
          <span>200+ Cards</span>
        </div>
      </div>

      {/* Math Results Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2" id="planner-results">
        {/* Left Side: Live Math Quotes */}
        <div className="space-y-3.5 bg-slate-50/60 border border-slate-100 p-5 rounded-2xl" id="quote-math-panel">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Volume Pricing Tier</span>
            <span className="font-bold text-blue-600">{activeTier.label}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Unit Price ({quantity} cards)</span>
            <span className="font-mono text-slate-950 font-bold">₹{unitPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Material Customization Surcharge</span>
            <span className="font-mono text-slate-600">+₹{materialAdder.toFixed(2)} / card</span>
          </div>
          
          {savings > 0 && (
            <div className="flex justify-between items-center text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-100">
              <span className="flex items-center gap-1.5 font-semibold">
                <TrendingDown className="w-4 h-4 text-emerald-600" /> Bulk Savings ({savingsPercentage}%)
              </span>
              <span className="font-mono font-bold">-₹{savings.toFixed(2)}</span>
            </div>
          )}

          <div className="border-t border-slate-200 pt-3.5 flex justify-between items-baseline">
            <span className="text-sm font-bold text-slate-700">Total Projected Order</span>
            <span className="text-2xl sm:text-3xl font-extrabold font-mono text-blue-600" id="bulk-total-price">
              ₹{totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Right Side: Tier Benefits */}
        <div className="space-y-4 bg-blue-50/40 border border-blue-100 p-5 rounded-2xl" id="tier-perks-panel">
          <div className="flex items-center space-x-2">
            <tierMeta.icon className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              {tierMeta.badge} Level Inclusions
            </span>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600">
            {tierMeta.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-blue-500 font-bold mt-0.5">•</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onSelectQuantity(quantity)}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer group shadow-lg shadow-blue-100"
            id="btn-apply-bulk-qty"
          >
            <span>Apply Selected Quantity to Order</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
