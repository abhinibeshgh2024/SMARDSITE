/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wifi, QrCode, Mail, Phone, Globe, MapPin, Linkedin, Briefcase, Cpu, Crown, Star, Leaf, Shield, Sparkles, Infinity, Heart, Boxes } from 'lucide-react';
import { CardCustomization, CardTemplate } from '../types';
import { CARD_TEMPLATES, PREMIUM_MATERIALS } from '../data/templates';

interface CardPreviewProps {
  customization: CardCustomization;
  className?: string;
  isBackInitially?: boolean;
}

// Custom simple vector QR code rendering based on a text string
const CustomSVGQrCode: React.FC<{ value: string; color: string }> = ({ value, color }) => {
  // Generate a semi-stable pseudo-random grid based on the value hash
  const hashString = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  const seed = hashString(value || 'admin@example.com');
  const size = 15; // 15x15 matrix
  const cells: boolean[][] = [];

  for (let r = 0; r < size; r++) {
    cells[r] = [];
    for (let c = 0; c < size; c++) {
      // Finder patterns (top-left, top-right, bottom-left)
      const isFinder = 
        (r < 4 && c < 4) || 
        (r < 4 && c >= size - 4) || 
        (r >= size - 4 && c < 4);
      
      if (isFinder) {
        // Simple outer frame of finder
        const outerFrame = (r === 0 || r === 3 || c === 0 || c === 3) && r < 4 && c < 4;
        const outerFrameTR = (r === 0 || r === 3 || c === size - 4 || c === size - 1) && r < 4 && c >= size - 4;
        const outerFrameBL = (r === size - 4 || r === size - 1 || c === 0 || c === 3) && r >= size - 4 && c < 4;
        
        const innerDot = (r === 1.5 || r === 2 || c === 1.5 || c === 2) && r < 3 && r > 0 && c < 3 && c > 0;
        
        cells[r][c] = outerFrame || outerFrameTR || outerFrameBL || (r === 1.5 || r === 1 || r === 2) && (c === 1 || c === 2);
      } else {
        // Pseudo-random distribution
        const val = Math.sin(seed + r * 13 + c * 37) * 10000;
        cells[r][c] = (val - Math.floor(val)) > 0.45;
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-24 h-24 sm:w-28 sm:h-28" style={{ fill: color }}>
      {cells.map((row, r) => 
        row.map((active, c) => 
          active ? (
            <rect 
              key={`${r}-${c}`} 
              x={c} 
              y={r} 
              width="1.02" 
              height="1.02" 
              rx="0.1" 
              id={`qr-pixel-${r}-${c}`}
            />
          ) : null
        )
      )}
    </svg>
  );
};

const getLogoIcon = (iconName: string) => {
  switch (iconName) {
    case 'icon-tech': return <Cpu className="w-5 h-5 text-indigo-500" />;
    case 'icon-crown': return <Crown className="w-5 h-5 text-amber-500" />;
    case 'icon-star': return <Star className="w-5 h-5 text-yellow-500" fill="currentColor" />;
    case 'icon-leaf': return <Leaf className="w-5 h-5 text-emerald-500" />;
    case 'icon-shield': return <Shield className="w-5 h-5 text-blue-500" />;
    case 'icon-spark': return <Sparkles className="w-5 h-5 text-purple-500" />;
    case 'icon-heart': return <Heart className="w-5 h-5 text-red-500" fill="currentColor" />;
    case 'icon-boxes': return <Boxes className="w-5 h-5 text-pink-500" />;
    default: return null;
  }
};

export const CardPreview: React.FC<CardPreviewProps> = ({ customization, className = '', isBackInitially = false }) => {
  const [isFlipped, setIsFlipped] = useState(isBackInitially);

  const template = CARD_TEMPLATES.find(t => t.id === customization.templateId) || CARD_TEMPLATES[0];
  const material = PREMIUM_MATERIALS.find(m => m.id === customization.material) || PREMIUM_MATERIALS[0];

  const { fields, technology } = customization;

  // Render specific layout styling based on template
  const getTemplateStyle = (tpl: CardTemplate) => {
    switch (tpl.id) {
      case 'tpl_executive':
        return {
          font: 'font-serif',
          border: 'border border-amber-500/30',
          gradientBg: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
          accentText: 'text-amber-400',
          divider: 'border-amber-500/20'
        };
      case 'tpl_tech_bold':
        return {
          font: 'font-mono',
          border: 'border border-cyan-500/40',
          gradientBg: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
          accentText: 'text-cyan-400',
          divider: 'border-cyan-500/30'
        };
      case 'tpl_creative':
        return {
          font: 'font-sans tracking-tight',
          border: 'border border-pink-200',
          gradientBg: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
          accentText: 'text-rose-600',
          divider: 'border-rose-200'
        };
      case 'tpl_corporate':
        return {
          font: 'font-sans',
          border: 'border border-blue-900',
          gradientBg: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
          accentText: 'text-sky-400',
          divider: 'border-white/10'
        };
      case 'tpl_neon_cyber':
        return {
          font: 'font-sans',
          border: 'border border-fuchsia-500/50 shadow-[0_0_15px_rgba(244,63,94,0.15)]',
          gradientBg: 'linear-gradient(135deg, #2e1065 0%, #0c0a09 100%)',
          accentText: 'text-rose-400',
          divider: 'border-fuchsia-500/20'
        };
      case 'tpl_minimalist':
      default:
        return {
          font: 'font-sans',
          border: 'border border-zinc-200',
          gradientBg: '#ffffff',
          accentText: 'text-blue-600',
          divider: 'border-zinc-100'
        };
    }
  };

  const tplStyle = getTemplateStyle(template);

  // Material overlays & textures
  const getMaterialOverlay = (matId: string) => {
    switch (matId) {
      case 'brushed_steel':
        return 'before:absolute before:inset-0 before:opacity-[0.12] before:pointer-events-none before:bg-[linear-gradient(90deg,transparent_50%,rgba(255,255,255,0.4)_50%)] before:bg-[length:4px_100%]';
      case 'walnut_wood':
        return 'before:absolute before:inset-0 before:opacity-[0.08] before:pointer-events-none before:bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] before:from-amber-100 before:via-amber-950 before:to-stone-900';
      case 'frosted_acrylic':
        return 'backdrop-blur-md bg-opacity-70';
      case 'eco_bamboo':
        return 'before:absolute before:inset-0 before:opacity-[0.05] before:pointer-events-none before:bg-[linear-gradient(0deg,rgba(0,0,0,0.15)_1px,transparent_1px)] before:bg-[length:100%_6px]';
      case 'matte_black':
      default:
        return 'before:absolute before:inset-0 before:opacity-[0.03] before:pointer-events-none before:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_100%)]';
    }
  };

  const materialTexture = getMaterialOverlay(customization.material);

  // Background style computation
  const getCardBg = () => {
    // If user selected custom color, override default template background if template allows
    if (customization.customColor && template.id === 'tpl_minimalist') {
      return customization.customColor;
    }
    return tplStyle.gradientBg;
  };

  const cardBackground = getCardBg();

  return (
    <div className={`relative w-[340px] sm:w-[400px] h-[215px] sm:h-[250px] cursor-pointer group perspective-1000 ${className}`} onClick={() => setIsFlipped(!isFlipped)} id="card-preview-container">
      {/* 3D Card Flipper */}
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 80 }}
      >
        {/* FRONT OF CARD */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-2xl backface-hidden select-none transition-all duration-300 ${tplStyle.border} ${materialTexture} ${tplStyle.font}`}
          style={{ 
            background: cardBackground,
            color: template.id === 'tpl_minimalist' && customization.customColor ? '#ffffff' : template.textColor
          }}
          id="card-front-face"
        >
          {/* Subtle reflection overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Top Row: Logo / Company & NFC indicator */}
          <div className="flex justify-between items-start z-10">
            <div>
              {customization.logoShape && customization.logoShape !== 'none' ? (
                <div className={`w-8 h-8 sm:w-10 sm:h-10 border flex items-center justify-center font-bold overflow-hidden text-xs sm:text-sm tracking-wider ${
                  customization.logoShape === 'circle' ? 'rounded-full' : 'rounded-md'
                } ${template.id === 'tpl_minimalist' ? 'border-zinc-800 bg-zinc-50' : 'border-white/20 bg-white/5'}`}>
                  {customization.logoType === 'image' ? (
                    customization.logoUrl && customization.logoUrl.startsWith('icon-') ? (
                      getLogoIcon(customization.logoUrl)
                    ) : customization.logoUrl ? (
                      <img 
                        src={customization.logoUrl} 
                        className="w-full h-full object-cover" 
                        alt="Logo" 
                        referrerPolicy="no-referrer"
                        onError={(e) => { 
                          e.currentTarget.style.display = 'none';
                        }} 
                      />
                    ) : (
                      <Sparkles className="w-4 h-4 opacity-75" />
                    )
                  ) : (
                    fields.companyName ? fields.companyName.substring(0, 2).toUpperCase() : 'SC'
                  )}
                </div>
              ) : (
                <span className="text-xs tracking-widest uppercase opacity-70 font-semibold" id="card-company-name-preview">
                  {fields.companyName || 'SMART CARD STUDIO'}
                </span>
              )}
            </div>

            {/* NFC Tap Indicator */}
            {(technology === 'nfc' || technology === 'both') && (
              <div className="flex items-center space-x-1 opacity-80" id="card-nfc-badge">
                <Wifi className="w-4 h-4 sm:w-5 sm:h-5 rotate-90" />
                <span className="text-[9px] uppercase tracking-widest font-mono hidden sm:inline">Tap Contact</span>
              </div>
            )}
          </div>

          {/* Middle Row: Name & Title */}
          <div className="z-10 my-auto">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1 truncate" id="card-name-preview" style={{ color: template.id === 'tpl_minimalist' && customization.customColor ? '#ffffff' : undefined }}>
              {fields.name || 'Your Full Name'}
            </h3>
            <p className={`text-xs sm:text-sm font-medium opacity-80 flex items-center gap-1.5 ${tplStyle.accentText}`} id="card-profession-preview">
              <Briefcase className="w-3.5 h-3.5" />
              {fields.profession || 'Senior Executive / Consultant'}
            </p>
          </div>

          {/* Bottom Row: Quick Contacts bar (up to 3 icons) or simple design pattern */}
          <div className="flex justify-between items-center z-10 pt-2 border-t border-dashed" style={{ borderColor: template.textColor + '20' }} id="card-contact-row">
            <div className="flex space-x-3 text-xs opacity-75">
              {fields.phone && (
                <div className="flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span className="text-[10px] hidden sm:inline">{fields.phone}</span>
                </div>
              )}
              {fields.email && (
                <div className="flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span className="text-[10px] hidden sm:inline truncate max-w-[120px]">{fields.email}</span>
                </div>
              )}
              {fields.website && (
                <div className="flex items-center space-x-1">
                  <Globe className="w-3.5 h-3.5" />
                  <span className="text-[10px] hidden sm:inline truncate max-w-[100px]">{fields.website.replace('https://', '').replace('http://', '')}</span>
                </div>
              )}
            </div>

            {/* Tap Hint */}
            <span className="text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-white/10 border border-white/5 backdrop-blur-sm">
              Click to Flip
            </span>
          </div>
        </div>

        {/* BACK OF CARD */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-2xl rotate-y-180 backface-hidden select-none transition-all duration-300 ${tplStyle.border} ${materialTexture} ${tplStyle.font}`}
          style={{ 
            background: cardBackground,
            color: template.id === 'tpl_minimalist' && customization.customColor ? '#ffffff' : template.textColor
          }}
          id="card-back-face"
        >
          {/* Subtle reflection overlay on back */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Left / Right split on back */}
          <div className="flex justify-between items-center h-full z-10 space-x-4">
            
            {/* Left Column: detailed contact layout */}
            <div className="flex-1 flex flex-col justify-center space-y-2 text-[11px] sm:text-xs">
              <span className="text-[10px] tracking-widest uppercase opacity-50 font-bold mb-1">CONNECT WITH ME</span>
              
              {fields.phone && (
                <div className="flex items-center space-x-2" id="back-phone">
                  <Phone className={`w-3.5 h-3.5 flex-shrink-0 ${tplStyle.accentText}`} />
                  <span className="truncate opacity-90">{fields.phone}</span>
                </div>
              )}

              {fields.email && (
                <div className="flex items-center space-x-2" id="back-email">
                  <Mail className={`w-3.5 h-3.5 flex-shrink-0 ${tplStyle.accentText}`} />
                  <span className="truncate opacity-90">{fields.email}</span>
                </div>
              )}

              {fields.website && (
                <div className="flex items-center space-x-2" id="back-website">
                  <Globe className={`w-3.5 h-3.5 flex-shrink-0 ${tplStyle.accentText}`} />
                  <span className="truncate opacity-90">{fields.website}</span>
                </div>
              )}

              {fields.address && (
                <div className="flex items-center space-x-2" id="back-address">
                  <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${tplStyle.accentText}`} />
                  <span className="truncate opacity-90">{fields.address}</span>
                </div>
              )}

              {fields.linkedin && (
                <div className="flex items-center space-x-2" id="back-linkedin">
                  <Linkedin className={`w-3.5 h-3.5 flex-shrink-0 ${tplStyle.accentText}`} />
                  <span className="truncate opacity-90">/in/{fields.linkedin.split('/').pop()}</span>
                </div>
              )}
            </div>

            {/* Right Column: QR Code (if technology has QR) */}
            {(technology === 'qr' || technology === 'both') ? (
              <div className="flex flex-col items-center justify-center space-y-1.5 p-1.5 rounded-lg bg-white shadow-md border border-zinc-100" id="card-qr-container">
                <CustomSVGQrCode 
                  value={customization.qrValue || `https://example.com/connect?name=${encodeURIComponent(fields.name || 'cardholder')}`} 
                  color="#171717"
                />
                <span className="text-[8px] text-zinc-600 font-mono tracking-widest uppercase">Scan Connect</span>
              </div>
            ) : (
              // Empty visual accent or brand logo if no QR code
              <div className="flex flex-col items-center justify-center p-4 border border-dashed rounded-lg border-white/20 w-24 h-24 sm:w-28 sm:h-28" id="card-back-brand-shield">
                <Wifi className="w-8 h-8 opacity-40 animate-pulse mb-1" />
                <span className="text-[8px] text-center uppercase tracking-widest opacity-60">NFC TAP ONLY</span>
              </div>
            )}
          </div>

          {/* Bottom bar of back */}
          <div className="flex justify-between items-center text-[9px] opacity-45 pt-1.5 border-t border-white/10">
            <span>Powered by Smart Card Studio</span>
            <span>ID: SC-{template.id.substring(4, 7)}-{material.id.substring(0, 3)}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
