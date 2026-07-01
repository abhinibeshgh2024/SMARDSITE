/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CardTemplate, CardMaterial } from '../types';

export const CARD_TEMPLATES: CardTemplate[] = [
  {
    id: 'tpl_minimalist',
    name: 'Modern Minimalist',
    description: 'Ultra-clean, stark design with absolute typographic precision.',
    bgType: 'color',
    bgColor: '#ffffff',
    textColor: '#171717',
    accentColor: '#4f46e5',
    fontFamily: 'font-sans',
    cardStyle: {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: '#ffffff',
      color: '#171717'
    }
  },
  {
    id: 'tpl_executive',
    name: 'Executive Slate',
    description: 'Charcoal carbon backing framed by hairline luxury steel blue accents.',
    bgType: 'gradient',
    bgColor: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
    textColor: '#f3f4f6',
    accentColor: '#3b82f6',
    fontFamily: 'font-serif',
    cardStyle: {
      fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
      background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
      color: '#f3f4f6'
    }
  },
  {
    id: 'tpl_tech_bold',
    name: 'Tech Cyber Grid',
    description: 'Obsidian black with neon cyber grid lines and monospace stats.',
    bgType: 'mesh',
    bgColor: '#030712',
    textColor: '#f9fafb',
    accentColor: '#06b6d4',
    fontFamily: 'font-mono',
    cardStyle: {
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
      background: '#030712',
      color: '#f9fafb'
    }
  },
  {
    id: 'tpl_creative',
    name: 'Creative Rose Quartz',
    description: 'Soft pastel veins of marble texturizing an elegant modern card.',
    bgType: 'gradient',
    bgColor: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
    textColor: '#881337',
    accentColor: '#db2777',
    fontFamily: 'font-sans',
    cardStyle: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
      color: '#881337'
    }
  },
  {
    id: 'tpl_corporate',
    name: 'Corporate Classic',
    description: 'Steel navy blue with striking silver elements and crisp sans serif.',
    bgType: 'color',
    bgColor: '#1e3a8a',
    textColor: '#ffffff',
    accentColor: '#38bdf8',
    fontFamily: 'font-sans',
    cardStyle: {
      fontFamily: '"Inter", sans-serif',
      background: '#1e3a8a',
      color: '#ffffff'
    }
  },
  {
    id: 'tpl_neon_cyber',
    name: 'Cosmic Holographic',
    description: 'Deep violet mesh with glowing neon violet/pink highlights.',
    bgType: 'mesh',
    bgColor: 'linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%)',
    textColor: '#fdf4ff',
    accentColor: '#f43f5e',
    fontFamily: 'font-sans',
    cardStyle: {
      fontFamily: '"Space Grotesk", sans-serif',
      background: 'linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%)',
      color: '#fdf4ff'
    }
  }
];

export const PREMIUM_MATERIALS: { id: CardMaterial; name: string; description: string; costAdder: number; bgClass: string; textClass: string; spec: string }[] = [
  {
    id: 'matte_black',
    name: 'Matte Obsidian Black',
    description: 'Stunning anti-fingerprint slate black with high-density fibers.',
    costAdder: 0.00,
    bgClass: 'bg-zinc-900 border-zinc-800 shadow-zinc-950/80',
    textClass: 'text-zinc-100',
    spec: 'Premium PVC Composite, Matte Soft-Touch Coating'
  },
  {
    id: 'brushed_steel',
    name: 'Brushed Titanium Steel',
    description: 'Ultra-durable, cold-rolled metal core with micro-brushed texture.',
    costAdder: 799.00,
    bgClass: 'bg-zinc-300 border-zinc-400 shadow-zinc-500/30',
    textClass: 'text-zinc-900',
    spec: 'Stainless Steel Grade 304, Laser Engraved'
  },
  {
    id: 'walnut_wood',
    name: 'Natural Walnut Wood',
    description: 'FSC Certified sustainably harvested walnut with custom wood grains.',
    costAdder: 499.00,
    bgClass: 'bg-amber-950 border-amber-900 shadow-amber-950/50',
    textClass: 'text-amber-50',
    spec: '100% Genuine Walnut Wood, Eco-Biodegradable NFC'
  },
  {
    id: 'frosted_acrylic',
    name: 'Frosted Glass Acrylic',
    description: 'Semi-transparent heavy-gauge polycard with custom frosted finish.',
    costAdder: 399.00,
    bgClass: 'bg-zinc-100/40 backdrop-blur-md border-white/40 shadow-zinc-200/50',
    textClass: 'text-zinc-800',
    spec: 'Optically Clear Polycarbonate, Frosted Texture'
  },
  {
    id: 'eco_bamboo',
    name: 'Organic Bamboo Fiber',
    description: 'Super-lightweight organic bamboo, chemical free and 100% renewable.',
    costAdder: 299.00,
    bgClass: 'bg-orange-50 border-orange-200 shadow-orange-100/50',
    textClass: 'text-orange-950',
    spec: 'Pressed Organic Bamboo, Laser Deep Carbonized Print'
  }
];

export function getTechnologyBasePrice(technology: 'nfc' | 'qr' | 'both'): number {
  if (technology === 'qr') return 90.00;
  if (technology === 'nfc') return 320.00;
  return 700.00; // both
}

export function getTierMultiplier(quantity: number): number {
  if (quantity >= 101) return 0.55;  // 45% discount
  if (quantity >= 51) return 0.65;   // 35% discount
  if (quantity >= 21) return 0.75;   // 25% discount
  if (quantity >= 6) return 0.85;    // 15% discount
  return 1.0;                        // Standard
}

export const TIERED_PRICING = [
  { minQty: 1, maxQty: 5, pricePerCard: 700.00, label: 'Standard Tier' },
  { minQty: 6, maxQty: 20, pricePerCard: 595.00, label: 'Professional Discount' },
  { minQty: 21, maxQty: 50, pricePerCard: 525.00, label: 'Corporate Tier' },
  { minQty: 51, maxQty: 100, pricePerCard: 455.00, label: 'Enterprise Discount' },
  { minQty: 101, maxQty: 9999, pricePerCard: 385.00, label: 'Mega-Bulk Wholesale' }
];

export function getTieredPricing(technology: 'nfc' | 'qr' | 'both') {
  const base = getTechnologyBasePrice(technology);
  return [
    { minQty: 1, maxQty: 5, pricePerCard: base, label: 'Standard Tier' },
    { minQty: 6, maxQty: 20, pricePerCard: Number((base * 0.85).toFixed(2)), label: 'Professional Discount' },
    { minQty: 21, maxQty: 50, pricePerCard: Number((base * 0.75).toFixed(2)), label: 'Corporate Tier' },
    { minQty: 51, maxQty: 100, pricePerCard: Number((base * 0.65).toFixed(2)), label: 'Enterprise Discount' },
    { minQty: 101, maxQty: 9999, pricePerCard: Number((base * 0.55).toFixed(2)), label: 'Mega-Bulk Wholesale' }
  ];
}

export function calculateUnitPrice(quantity: number, materialAdder: number, technology: 'nfc' | 'qr' | 'both' = 'both'): number {
  const base = getTechnologyBasePrice(technology);
  const multiplier = getTierMultiplier(quantity);
  return (base * multiplier) + materialAdder;
}
