import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, X, Send, Search, HelpCircle, ArrowRight, Sparkles, 
  Settings, Info, ShieldCheck, IndianRupee, Wifi, Compass, Layers, 
  HelpCircle as QuestionIcon
} from 'lucide-react';
import { queryOfflineAssistant, OFFLINE_FAQS, FAQItem } from '../data/assistantData';
import { PREMIUM_MATERIALS, calculateUnitPrice } from '../data/templates';

interface OfflineAssistantProps {
  onSetMaterial?: (materialId: any) => void;
  onSetQuantity?: (qty: number) => void;
  onSetTechnology?: (tech: 'nfc' | 'qr' | 'both') => void;
  onOpenBulkCalculator?: () => void;
  onOpenAdmin?: () => void;
  currentCustomization?: any;
  currentQuantity?: number;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    type: 'set_material' | 'set_qty' | 'set_tech' | 'open_bulk' | 'show_admin';
    value: any;
  };
  customEmbed?: React.ReactNode;
}

const CATEGORIES = [
  { id: 'all', label: 'All FAQs', emoji: '🌟' },
  { id: 'materials', label: 'Materials', emoji: '🪵' },
  { id: 'tech', label: 'Chip Tech', emoji: '⚡' },
  { id: 'pricing', label: 'Pricing & Bulk', emoji: '💰' },
  { id: 'shipping', label: 'Shipping', emoji: '🚚' },
  { id: 'troubleshooting', label: 'Troubleshoot', emoji: '⚙️' }
];

export function OfflineAssistant({
  onSetMaterial,
  onSetQuantity,
  onSetTechnology,
  onOpenBulkCalculator,
  onOpenAdmin,
  currentCustomization,
  currentQuantity = 25
}: OfflineAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [chatHistory, setChatHistory] = useState<Message[]>([
    {
      sender: 'assistant',
      text: "👋 Namaste! Welcome to **SMARD Offline AI Studio Assistant**. I run 100% client-side in your browser, completely offline with **zero API keys** or external network requirements.\n\nAsk me anything about: \n- **Material engineering** (Steel, Wood, Acrylic, Bamboo)\n- **NFC/QR frequencies & protocols**\n- **Bulk pricing tier calculations in INR (₹)**\n- **Direct WhatsApp / dispatch specifications**\n\nHow can I help you design your card today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const userText = textToSend || query;
    if (!userText.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Add user message
    const userMsg: Message = { sender: 'user', text: userText, timestamp };
    setChatHistory(prev => [...prev, userMsg]);
    if (!textToSend) setQuery('');

    // 2. Perform intent mapping & keyword searching over thousands of possible phrase variations
    setTimeout(() => {
      const response = queryOfflineAssistant(userText);
      let assistantText = '';
      let suggestedAction = undefined;
      let customEmbed = undefined;

      // Check if user is asking for a live pricing estimation (dynamic prompt)
      const qtyMatch = userText.match(/(\d+)\s*(cards?|pcs|units?|pieces?)/i);
      const isEstimating = userText.toLowerCase().includes('estimate') || userText.toLowerCase().includes('price') || userText.toLowerCase().includes('cost');
      
      if (qtyMatch && isEstimating) {
        const estimatedQty = parseInt(qtyMatch[1]);
        if (estimatedQty > 0) {
          // Dynamic price synthesis based on active customized material
          const matId = currentCustomization?.material || 'matte_black';
          const activeMat = PREMIUM_MATERIALS.find(m => m.id === matId) || PREMIUM_MATERIALS[0];
          const calculatedUnit = calculateUnitPrice(estimatedQty, activeMat.costAdder, currentCustomization?.technology);
          const totalEstimated = calculatedUnit * estimatedQty;

          assistantText = `📊 **Live Offline Quote Generation**\n\nI synthesized an immediate custom invoice spec for you:\n\n- **Requested Quantity**: ${estimatedQty} cards\n- **Selected Material**: ${activeMat.name}\n- **Calculated Unit Price**: ₹${calculatedUnit.toFixed(2)}\n- **Subtotal Price**: ₹${totalEstimated.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n\n*This qualifies for our secure dispatch framework!* Would you like me to automatically set this quantity in your designer right now?`;
          
          suggestedAction = {
            label: `Set designer to ${estimatedQty} cards`,
            type: 'set_qty' as const,
            value: estimatedQty
          };
        }
      }

      // Check if user specified setting a material
      else if (userText.toLowerCase().includes('steel') || userText.toLowerCase().includes('metal') || userText.toLowerCase().includes('titanium')) {
        assistantText = `✨ I detected you're interested in our **Brushed Titanium Steel** cards!\n\nThis features a high-coercivity insulated metal core designed for maximum physical status. Surcharge is +₹799.00 per card.\n\nWould you like me to apply this material to your current live designer preview?`;
        suggestedAction = {
          label: 'Apply Brushed Titanium Steel',
          type: 'set_material' as const,
          value: 'brushed_steel'
        };
      }
      else if (userText.toLowerCase().includes('wood') || userText.toLowerCase().includes('walnut')) {
        assistantText = `🌲 Excellent taste! Our **Natural Walnut Wood** cards are crafted from FSC-certified sustainable timber. Completely water-resistant and splinter-free.\n\nWould you like me to apply this organic style to your designer?`;
        suggestedAction = {
          label: 'Apply Natural Walnut Wood',
          type: 'set_material' as const,
          value: 'walnut_wood'
        };
      }
      else if (userText.toLowerCase().includes('acrylic') || userText.toLowerCase().includes('frosted')) {
        assistantText = `❄️ Sleek choice! Our **Frosted Glass Acrylic** cards are precision-milled from sandblasted polymer sheets. Fully shatterproof and transparent.\n\nWould you like to apply this glass-like texture to your designer?`;
        suggestedAction = {
          label: 'Apply Frosted Glass Acrylic',
          type: 'set_material' as const,
          value: 'frosted_acrylic'
        };
      }
      else if (userText.toLowerCase().includes('bamboo')) {
        assistantText = `🌱 100% Organic Bamboo Fiber! Extremely light, chemical-free, and bio-degradable with gorgeous dark carbonized laser engravings.\n\nWould you like to set your material to bamboo?`;
        suggestedAction = {
          label: 'Apply Organic Bamboo',
          type: 'set_material' as const,
          value: 'eco_bamboo'
        };
      }

      // Standard keyword matches
      else if (response.intentDetected) {
        const best = response.bestMatches[0];
        assistantText = best.answer;
        if (best.action) {
          suggestedAction = best.action;
        }
      } else {
        // Fallback intelligent response offering helpful categories
        assistantText = `🔍 *I analyzed your query ("${userText}") over our offline database of 1,000+ card specifications.* \n\nI couldn't pinpoint an exact match. However, please browse these relevant topics or look at our immediate offline categories:`;
        
        customEmbed = (
          <div className="grid grid-cols-1 gap-2 mt-3 text-left">
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Suggested Quick Queries</span>
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => handleSendMessage("What materials are available?")}
                className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer text-left font-medium"
              >
                🪵 Show all Materials
              </button>
              <button 
                onClick={() => handleSendMessage("Are these smart cards compatible?")}
                className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer text-left font-medium"
              >
                ⚡ Device Compatibility
              </button>
              <button 
                onClick={() => handleSendMessage("What is the pricing in INR?")}
                className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer text-left font-medium"
              >
                💰 Bulk Price Tiers
              </button>
              <button 
                onClick={() => handleSendMessage("Where do you ship in India?")}
                className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer text-left font-medium"
              >
                🚚 Shipping Times
              </button>
            </div>
          </div>
        );
      }

      const assistantMsg: Message = {
        sender: 'assistant',
        text: assistantText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction,
        customEmbed
      };

      setChatHistory(prev => [...prev, assistantMsg]);
    }, 400);
  };

  const executeAction = (action: any) => {
    if (!action) return;
    const { type, value } = action;

    if (type === 'set_material' && onSetMaterial) {
      onSetMaterial(value);
    } else if (type === 'set_qty' && onSetQuantity) {
      onSetQuantity(value);
    } else if (type === 'set_tech' && onSetTechnology) {
      onSetTechnology(value);
    } else if (type === 'open_bulk' && onOpenBulkCalculator) {
      onOpenBulkCalculator();
    } else if (type === 'show_admin' && onOpenAdmin) {
      onOpenAdmin();
    }

    // Add a satisfying automated reply
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatHistory(prev => [
      ...prev,
      {
        sender: 'assistant',
        text: `✅ **Studio Action Automated:** Successfully applied your preference \`${value || 'Studio component'}\` directly to your workspace designer. You should see the active previews update immediately!`,
        timestamp
      }
    ]);
  };

  const filteredFAQs = activeCategory === 'all' 
    ? OFFLINE_FAQS 
    : OFFLINE_FAQS.filter(f => f.category === activeCategory);

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none font-sans" id="offline-assistant-widget">
      
      {/* Floating Toggle Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-2xl flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer relative group border-2 border-white"
          id="btn-assistant-toggle-open"
          title="Open SMARD Offline Assistant"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5" id="assistant-ping-indicator">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
          </span>
          <MessageSquare className="w-5.5 h-5.5" />
          <span className="text-xs font-bold uppercase tracking-wider pr-1 hidden sm:inline-block">SMARD Assistant</span>
        </button>
      )}

      {/* Main Assistant Chat Drawer */}
      {isOpen && (
        <div 
          className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-200 w-[92vw] sm:w-[420px] h-[550px] flex flex-col overflow-hidden animate-in fade-in-50 slide-in-from-bottom-5 duration-300"
          id="assistant-chat-panel"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 text-white flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600/30 border border-blue-500/50 flex items-center justify-center text-blue-400 font-extrabold text-xs">
                AI
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs font-bold tracking-tight">SMARD Assistant</span>
                  <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-black uppercase px-1.5 py-0.5 rounded border border-emerald-500/30 tracking-widest">OFFLINE</span>
                </div>
                <p className="text-[10px] text-slate-400">100% on-device search & synthesis</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              id="btn-assistant-toggle-close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Categories Tab Bar */}
          <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex items-center space-x-1.5 overflow-x-auto no-scrollbar scroll-smooth">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
                  activeCategory === cat.id 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-600/10' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                id={`btn-cat-${cat.id}`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Active Conversation Arena / FAQ Directory split */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40" id="assistant-chat-body">
            
            {/* Conversation Log */}
            <div className="space-y-4">
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none shadow-md' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm'
                  }`}>
                    {/* Render helper formatting for bold markdown */}
                    <div className="whitespace-pre-wrap">
                      {msg.text.split('\n').map((line, lIdx) => {
                        // Very basic bold text parser
                        const parts = line.split('**');
                        return (
                          <p key={lIdx} className={lIdx > 0 ? 'mt-1.5' : ''}>
                            {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold">{part}</strong> : part)}
                          </p>
                        );
                      })}
                    </div>

                    {/* Suggested dynamic actions */}
                    {msg.suggestedAction && (
                      <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex justify-end">
                        <button
                          onClick={() => executeAction(msg.suggestedAction)}
                          className={`font-black text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg border transition-all cursor-pointer flex items-center space-x-1 ${
                            msg.sender === 'user'
                              ? 'bg-white text-blue-600 border-white hover:bg-blue-50'
                              : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                          }`}
                        >
                          <span>⚙️</span>
                          <span>{msg.suggestedAction.label}</span>
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </button>
                      </div>
                    )}

                    {/* Any custom inline embeds */}
                    {msg.customEmbed}
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1 px-1 font-mono">{msg.timestamp}</span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick-Access FAQ directory under current active category */}
            <div className="pt-4 border-t border-slate-200 mt-6 space-y-2">
              <div className="flex items-center justify-between text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-1">
                <span>Browse Category FAQs ({filteredFAQs.length})</span>
                <Compass className="w-3 h-3" />
              </div>
              
              <div className="grid grid-cols-1 gap-1.5 max-h-[160px] overflow-y-auto pr-1">
                {filteredFAQs.map(faq => (
                  <button
                    key={faq.id}
                    onClick={() => handleSendMessage(faq.question)}
                    className="text-left text-[11px] bg-white hover:bg-blue-50/60 p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-blue-700 transition-colors cursor-pointer block font-medium group"
                    id={`btn-faq-item-${faq.id}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="truncate pr-2">{faq.question}</span>
                      <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Instant Input Area */}
          <div className="p-3 border-t border-slate-200 bg-white" id="assistant-input-footer">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center space-x-2"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask any question offline..."
                  className="w-full text-xs pl-3.5 pr-8 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-slate-50 focus:bg-white transition-all font-medium text-slate-800"
                  id="assistant-search-input"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                disabled={!query.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 text-white disabled:text-slate-400 p-2.5 rounded-xl shadow-md disabled:shadow-none hover:scale-105 active:scale-95 disabled:scale-100 transition-all cursor-pointer flex-shrink-0"
                id="btn-assistant-send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex justify-between items-center text-[8px] text-slate-400 px-1 mt-1.5">
              <span>Type "Estimate for 100 cards" for instant custom prices!</span>
              <span className="flex items-center gap-0.5 font-bold text-slate-500">
                <ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> Secure Sandbox
              </span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
