/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  User, Briefcase, Mail, Phone, Globe, MapPin, 
  Linkedin, Instagram, Twitter, ShieldAlert, Cpu, 
  Palette, Layers, Check, Settings, Type, Image,
  Crown, Star, Leaf, Shield, Sparkles, Heart, Boxes
} from 'lucide-react';
import { CardCustomization, CardMaterial, CardTechnology, CustomFields } from '../types';
import { CARD_TEMPLATES, PREMIUM_MATERIALS } from '../data/templates';

interface CardEditorProps {
  customization: CardCustomization;
  onChange: (update: CardCustomization) => void;
  id?: string;
}

export const CardEditor: React.FC<CardEditorProps> = ({ customization, onChange, id = 'card-editor' }) => {
  const handleFieldChange = (field: keyof CustomFields, value: string) => {
    onChange({
      ...customization,
      fields: {
        ...customization.fields,
        [field]: value
      }
    });
  };

  const selectedTemplate = CARD_TEMPLATES.find(t => t.id === customization.templateId) || CARD_TEMPLATES[0];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-xl p-5 sm:p-6 space-y-7 h-full overflow-y-auto max-h-[85vh] scrollbar-thin" id={id}>
      
      {/* 1. Pick Template */}
      <div className="space-y-3" id="editor-section-templates">
        <div className="flex items-center space-x-2">
          <Palette className="w-5 h-5 text-blue-600" />
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">1. Select Design Concept</h4>
        </div>
        <div className="grid grid-cols-2 gap-3" id="templates-grid">
          {CARD_TEMPLATES.map((tpl) => {
            const isSelected = customization.templateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChange({ ...customization, templateId: tpl.id })}
                className={`flex flex-col text-left p-3 rounded-xl border transition-all duration-300 relative overflow-hidden group ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/10' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
                id={`btn-template-${tpl.id}`}
              >
                <span className="font-medium text-xs text-slate-900 truncate mb-0.5">{tpl.name}</span>
                <span className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{tpl.description}</span>
                
                {/* Visual Accent representation */}
                <div 
                  className="h-1.5 w-full rounded-full mt-2" 
                  style={{ background: tpl.bgColor === '#030712' || tpl.bgColor === '#ffffff' ? tpl.accentColor : tpl.bgColor }} 
                />

                {isSelected && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white text-[10px]" id={`checked-tpl-${tpl.id}`}>
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Premium Materials */}
      <div className="space-y-3" id="editor-section-materials">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-blue-600" />
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">2. Premium Card Material</h4>
          </div>
          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">Tactile Finish</span>
        </div>
        
        <div className="space-y-2.5" id="materials-list">
          {PREMIUM_MATERIALS.map((mat) => {
            const isSelected = customization.material === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => onChange({ ...customization, material: mat.id })}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-300 ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50/20 ring-1 ring-blue-600/30' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
                id={`btn-material-${mat.id}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg border shadow-sm flex-shrink-0 ${mat.bgClass}`} />
                  <div>
                    <div className="font-semibold text-xs text-slate-900">{mat.name}</div>
                    <div className="text-[10px] text-slate-500 line-clamp-1">{mat.description}</div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end">
                  <span className="text-xs font-bold text-slate-900">
                    {mat.costAdder === 0 ? 'Included' : `+₹${mat.costAdder.toFixed(2)}`}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono uppercase">{mat.spec.split(',')[0]}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. NFC vs QR technology option */}
      <div className="space-y-3" id="editor-section-technology">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-blue-600" />
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">3. Select Technology Option</h4>
        </div>
        
        <div className="grid grid-cols-3 gap-2.5" id="tech-selection-grid">
          {(['nfc', 'qr', 'both'] as CardTechnology[]).map((tech) => {
            const isSelected = customization.technology === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onChange({ ...customization, technology: tech })}
                className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border text-center transition-all duration-300 ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700' 
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
                id={`btn-tech-${tech}`}
              >
                <span className="text-xs font-bold capitalize mb-1">{tech === 'both' ? 'NFC + QR' : tech.toUpperCase()}</span>
                <span className="text-[9px] text-slate-500 leading-tight mb-2">
                  {tech === 'nfc' && 'Contactless Tap'}
                  {tech === 'qr' && 'Scan Camera'}
                  {tech === 'both' && 'Double Action'}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                  isSelected ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700'
                }`}>
                  {tech === 'qr' && '₹90.00'}
                  {tech === 'nfc' && '₹320.00'}
                  {tech === 'both' && '₹700.00'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Custom Minimalist Color (ONLY shown if template is minimalist) */}
      {customization.templateId === 'tpl_minimalist' && (
        <div className="space-y-3 p-3 bg-slate-50 rounded-xl border border-slate-100" id="editor-section-customcolor">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-blue-600" />
              Custom Background Color (Minimalist Only)
            </span>
            <button 
              type="button"
              onClick={() => onChange({ ...customization, customColor: undefined })}
              className="text-[10px] text-slate-400 hover:text-slate-600 underline"
            >
              Reset to Stark White
            </button>
          </div>
          <div className="flex items-center space-x-3">
            <input 
              type="color" 
              value={customization.customColor || '#ffffff'} 
              onChange={(e) => onChange({ ...customization, customColor: e.target.value })}
              className="w-10 h-8 rounded border border-slate-300 cursor-pointer p-0"
              id="color-picker"
            />
            <span className="text-xs font-mono text-slate-500 uppercase">
              {customization.customColor || '#FFFFFF'}
            </span>
          </div>
        </div>
      )}

      {/* 5. Custom Fields */}
      <div className="space-y-4" id="editor-section-fields">
        <div className="flex items-center space-x-2 pb-1 border-b border-slate-100">
          <Settings className="w-5 h-5 text-blue-600" />
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">4. Enter Contact Information</h4>
        </div>

        {/* Form Inputs Grid */}
        <div className="space-y-4" id="editor-form-fields">
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" /> Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alexandra Sterling"
              value={customization.fields.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              id="input-field-name"
            />
          </div>

          {/* Profession */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" /> Profession / Job Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Managing Partner & Designer"
              value={customization.fields.profession}
              onChange={(e) => handleFieldChange('profession', e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              id="input-field-profession"
            />
          </div>

          {/* Company Name */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-400" /> Company Name
            </label>
            <input
              type="text"
              placeholder="e.g. Sterling Design Group"
              value={customization.fields.companyName}
              onChange={(e) => handleFieldChange('companyName', e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              id="input-field-company"
            />
          </div>

          {/* Logo Option */}
          <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-slate-500" /> Card Logo Shape Frame
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['none', 'circle', 'square'] as ('none' | 'circle' | 'square')[]).map((shape) => (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => onChange({ ...customization, logoShape: shape })}
                    className={`py-2 px-2 text-[10px] font-bold uppercase rounded-lg border transition-all ${
                      customization.logoShape === shape 
                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                    id={`btn-logoshape-${shape}`}
                  >
                    {shape === 'none' ? 'No Logo' : `${shape}`}
                  </button>
                ))}
              </div>
            </div>

            {customization.logoShape && customization.logoShape !== 'none' && (
              <div className="space-y-3 pt-2 border-t border-slate-200/60">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Logo Source Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onChange({ ...customization, logoType: 'abbreviation' })}
                      className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                        customization.logoType !== 'image'
                          ? 'bg-white border-blue-500 text-blue-700 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                      id="btn-logotype-abbrev"
                    >
                      <Type className="w-3.5 h-3.5" />
                      Initials / Text
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ ...customization, logoType: 'image' })}
                      className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                        customization.logoType === 'image'
                          ? 'bg-white border-blue-500 text-blue-700 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                      id="btn-logotype-image"
                    >
                      <Image className="w-3.5 h-3.5" />
                      Custom Image/Icon
                    </button>
                  </div>
                </div>

                {customization.logoType === 'image' && (
                  <div className="space-y-3">
                    {/* Default selectable vectors */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Select Professional Brand Icon
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: 'icon-tech', icon: Cpu, label: 'Tech' },
                          { id: 'icon-crown', icon: Crown, label: 'Premium' },
                          { id: 'icon-star', icon: Star, label: 'Star' },
                          { id: 'icon-leaf', icon: Leaf, label: 'Eco' },
                          { id: 'icon-shield', icon: Shield, label: 'Security' },
                          { id: 'icon-spark', icon: Sparkles, label: 'AI/Spark' },
                          { id: 'icon-heart', icon: Heart, label: 'Care' },
                          { id: 'icon-boxes', icon: Boxes, label: 'Assets' }
                        ].map((item) => {
                          const IconComp = item.icon;
                          const isSelected = customization.logoUrl === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => onChange({ ...customization, logoUrl: item.id })}
                              title={item.label}
                              className={`p-2 rounded-lg border flex flex-col items-center justify-center transition-all ${
                                isSelected 
                                  ? 'bg-blue-50 border-blue-500 text-blue-600 shadow-sm' 
                                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                              }`}
                            >
                              <IconComp className="w-5 h-5 mb-0.5" />
                              <span className="text-[8px] font-medium truncate w-full text-center">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Or enter custom URL */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Or enter Logo Image URL
                      </label>
                      <input
                        type="url"
                        placeholder="e.g. https://example.com/logo.png"
                        value={customization.logoUrl && !customization.logoUrl.startsWith('icon-') ? customization.logoUrl : ''}
                        onChange={(e) => onChange({ ...customization, logoUrl: e.target.value })}
                        className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white focus:border-blue-500 focus:outline-none transition-all"
                        id="input-logo-url"
                      />
                      <p className="text-[9px] text-slate-400">
                        Paste any secure image URL (PNG, SVG, JPG) to use as your card's custom logo.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +91 98765 43210"
                value={customization.fields.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                id="input-field-phone"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="e.g. alexandra@sterling.com"
                value={customization.fields.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                id="input-field-email"
              />
            </div>
          </div>

          {/* Website */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-400" /> Personal/Company Website
            </label>
            <input
              type="url"
              placeholder="e.g. www.sterlingdesign.com"
              value={customization.fields.website}
              onChange={(e) => handleFieldChange('website', e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              id="input-field-website"
            />
          </div>

          {/* Location/Address */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" /> Physical Location
            </label>
            <input
              type="text"
              placeholder="e.g. Silicon Valley, California, USA"
              value={customization.fields.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              id="input-field-address"
            />
          </div>

          {/* Social Profiles Split */}
          <div className="space-y-3.5 pt-1.5">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              Social Handles & Profiles
            </label>
            
            {/* LinkedIn */}
            <div className="flex rounded-lg shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-400 text-xs">
                <Linkedin className="w-3.5 h-3.5 text-blue-500" />
              </span>
              <input
                type="text"
                placeholder="linkedin.com/in/username"
                value={customization.fields.linkedin}
                onChange={(e) => handleFieldChange('linkedin', e.target.value)}
                className="w-full text-xs px-3 py-2 border border-slate-200 rounded-r-lg focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white transition-all"
                id="input-field-linkedin"
              />
            </div>

            {/* Instagram */}
            <div className="flex rounded-lg shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-400 text-xs">
                <Instagram className="w-3.5 h-3.5 text-pink-500" />
              </span>
              <input
                type="text"
                placeholder="instagram.com/username"
                value={customization.fields.instagram}
                onChange={(e) => handleFieldChange('instagram', e.target.value)}
                className="w-full text-xs px-3 py-2 border border-slate-200 rounded-r-lg focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white transition-all"
                id="input-field-instagram"
              />
            </div>

            {/* Twitter */}
            <div className="flex rounded-lg shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-400 text-xs">
                <Twitter className="w-3.5 h-3.5 text-sky-400" />
              </span>
              <input
                type="text"
                placeholder="twitter.com/username"
                value={customization.fields.twitter}
                onChange={(e) => handleFieldChange('twitter', e.target.value)}
                className="w-full text-xs px-3 py-2 border border-slate-200 rounded-r-lg focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white transition-all"
                id="input-field-twitter"
              />
            </div>
          </div>

          {/* QR Destination Override */}
          {(customization.technology === 'qr' || customization.technology === 'both') && (
            <div className="space-y-1 p-3 bg-blue-50/40 rounded-xl border border-blue-100">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-blue-600" /> QR Code Data URL / Contact Link
              </label>
              <input
                type="text"
                placeholder="https://your-portfolio-link.com or contact link"
                value={customization.qrValue || ''}
                onChange={(e) => onChange({ ...customization, qrValue: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-blue-200 bg-white focus:border-blue-500 focus:outline-none transition-all"
                id="input-field-qrvalue"
              />
              <span className="text-[10px] text-blue-700/80 leading-snug block">
                Leave empty to automatically link to a standard profile connector URL based on your card details.
              </span>
            </div>
          )}

          {/* Mandatory info alert */}
          <div className="flex items-start space-x-2 p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-800 text-[10px] leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <span>
              All information is stored securely in your browser session. Complete these details to dynamically update both the card front/back preview and the instant invoice billing engine.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
