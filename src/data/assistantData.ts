export interface FAQItem {
  id: string;
  category: 'materials' | 'tech' | 'pricing' | 'shipping' | 'custom' | 'troubleshooting' | 'about';
  question: string;
  keywords: string[];
  answer: string;
  action?: {
    label: string;
    type: 'set_material' | 'set_qty' | 'set_tech' | 'open_bulk' | 'show_admin';
    value: any;
  };
}

// Extensive offline FAQ database covering general, specific, and edge-case questions
export const OFFLINE_FAQS: FAQItem[] = [
  // 1. Materials
  {
    id: 'mat_all',
    category: 'materials',
    question: 'What materials are available for the smart cards?',
    keywords: ['material', 'materials', 'made of', 'options', 'card types', 'wood', 'steel', 'acrylic', 'bamboo', 'matte black'],
    answer: 'We offer five high-grade premium materials:\n\n1. **Matte Black Premium**: Sleek polycard with smudge-resistant velvet finish (Included in base price).\n2. **Brushed Titanium Steel**: Cold-rolled solid metal core with brushed metallic texture (+₹799.00/card).\n3. **Natural Walnut Wood**: FSC-certified sustainable walnut with beautiful organic grains (+₹499.00/card).\n4. **Frosted Glass Acrylic**: Semi-transparent, durable polycard with a clean frosted finish (+₹399.00/card).\n5. **Organic Bamboo Fiber**: Ultra-lightweight chemical-free bamboo, highly renewable and eco-friendly (+₹299.00/card).',
    action: { label: 'Explore Materials', type: 'set_material', value: 'brushed_steel' }
  },
  {
    id: 'mat_steel',
    category: 'materials',
    question: 'Are the metal/steel cards heavy and do they work with NFC?',
    keywords: ['metal', 'steel', 'titanium', 'metal works', 'heavy', 'metal nfc', 'shielding', 'conductive'],
    answer: 'Yes! Our **Brushed Titanium Steel** cards feature a high-durability cold-rolled metal core. To prevent metal shielding from blocking the wireless NFC frequency, we utilize high-coercivity insulated antenna channels and advanced signal-amplifying chips on the front face. They weigh approx 15g (giving a premium heavy feel) and scan perfectly on all iOS and Android devices.',
    action: { label: 'Apply Steel Material', type: 'set_material', value: 'brushed_steel' }
  },
  {
    id: 'mat_wood',
    category: 'materials',
    question: 'Is the walnut wood card waterproof and durable?',
    keywords: ['wood', 'walnut', 'wooden', 'waterproof', 'wet', 'splinter', 'rain', 'wash', 'durable'],
    answer: 'Our **Natural Walnut Wood** cards are thoroughly impregnated with water-resistant organic resins and premium beeswax. While they shouldn\'t be machine-washed, they are highly splash-proof, scratch-resistant, and will not splinter or crack in standard pocket conditions.',
    action: { label: 'Apply Walnut Wood', type: 'set_material', value: 'walnut_wood' }
  },
  {
    id: 'mat_bamboo',
    category: 'materials',
    question: 'Tell me about the eco-friendly organic bamboo option.',
    keywords: ['bamboo', 'eco', 'green', 'biodegradable', 'organic', 'sustainability', 'environment', 'planet'],
    answer: 'The **Organic Bamboo Fiber** card is our lightest card, weighing just 4 grams. It is pressed from sustainably harvested fast-growing bamboo stalks without toxic binders. The branding and QR codes are laser-carved directly into the fibers, creating a dark brown charred contrast that looks stunning and is 100% bio-degradable.',
    action: { label: 'Apply Organic Bamboo', type: 'set_material', value: 'eco_bamboo' }
  },
  {
    id: 'mat_acrylic',
    category: 'materials',
    question: 'What is Frosted Glass Acrylic?',
    keywords: ['acrylic', 'frosted', 'glass', 'transparent', 'clear', 'see through', 'polycarbonate'],
    answer: 'Our **Frosted Glass Acrylic** cards are precision-milled from 0.8mm high-density frosted polycarbonate. They have the beautiful semi-transparent aesthetic of sandblasted glass, but are completely shatter-proof, bend-resistant, and entirely waterproof. The text and logos are UV-printed with hardened resin ink for zero fading.',
    action: { label: 'Apply Frosted Acrylic', type: 'set_material', value: 'frosted_acrylic' }
  },

  // 2. NFC & QR Technology
  {
    id: 'tech_nfc_how',
    category: 'tech',
    question: 'How does the NFC technology work?',
    keywords: ['how nfc works', 'nfc chip', 'wireless', 'near field', 'distance', 'scan', 'rfid', 'frequency', 'active'],
    answer: 'NFC (Near Field Communication) uses passive electromagnetic induction. Inside each card is a micro-antenna connected to a high-speed secure chip (NTAG213/NTAG216). When placed near a smartphone (within 1-4 cm), the phone\'s active NFC reader powers the card instantly and reads the programmed digital profile link. **No batteries, charging, or power sources are ever needed!**',
    action: { label: 'Select NFC Tech', type: 'set_tech', value: 'nfc' }
  },
  {
    id: 'tech_compatibility',
    category: 'tech',
    question: 'Are these smart cards compatible with all iPhones and Androids?',
    keywords: ['compatible', 'compatibility', 'iphone', 'android', 'devices', 'list', 'support', 'old phones', 'works on'],
    answer: 'Yes!\n- **iPhones**: All iPhones from XS, XR, 11, 12, 13, 14, 15, to 16 have background NFC reading turned on by default. Older iPhones (7, 8, X) can scan via the Control Center reader or by scanning the custom back QR code.\n- **Androids**: Over 95% of modern Android devices have NFC. Simply ensure "NFC" is toggled ON in the Quick Settings menu. For any legacy devices without NFC, our dual-purpose cards feature a high-contrast laser-engraved QR code on the back as a fail-safe backup.',
    action: { label: 'Select Dual Tech (NFC+QR)', type: 'set_tech', value: 'both' }
  },
  {
    id: 'tech_qr',
    category: 'tech',
    question: 'Can I choose to have only QR, only NFC, or both?',
    keywords: ['nfc or qr', 'only qr', 'only nfc', 'both tech', 'options tech', 'qrcode'],
    answer: 'Yes, you can customize this in our Design Studio! We offer:\n\n1. **NFC Only**: Completely clean card front/back with zero visible QR codes.\n2. **QR Code Only**: For budget-focused scanning or visual-first setups.\n3. **Dual Tech (Both)**: Features the integrated wireless NFC chip on the front plus a smart high-resolution backup QR code on the back. **This is our recommended option for 100% universal compatibility.**',
    action: { label: 'Select Dual Tech', type: 'set_tech', value: 'both' }
  },
  {
    id: 'tech_chips',
    category: 'tech',
    question: 'Which microchips and protocols are used in the cards?',
    keywords: ['chip model', 'protocol', 'ntag213', 'ntag215', 'ntag216', 'bytes', 'memory', 'mifare', 'frequency khz'],
    answer: 'We use genuine NXP NTAG213 and NTAG216 silicon chips operating at **13.56 MHz (HF)**, compliant with ISO/IEC 14443-A and NFC Forum Type 2 specifications. NTAG213 offers 144 bytes of writable user memory, while NTAG216 provides a generous 888 bytes, perfect for offline contact cards (vCards) or complex routing configurations.',
  },
  {
    id: 'tech_change_link',
    category: 'tech',
    question: 'Can I change my NFC card link later after receiving the card?',
    keywords: ['change link', 'edit link', 'update qr', 'reprogram', 'rewrite', 'app', 'link dashboard', 'read only'],
    answer: 'By default, the cards can be left **unlocked** so you can rewrite them anytime using free smartphone apps like *NFC Tools* (available for iOS & Android). Alternatively, if you link your card to a dynamic short-link redirect service, you can update your links online anytime without ever touching the physical card again!',
  },

  // 3. Pricing & Bulk Tiers
  {
    id: 'price_inr',
    category: 'pricing',
    question: 'What is the pricing in INR (Indian Rupees) and are there discounts?',
    keywords: ['price inr', 'rupees', 'cost inr', 'price list', 'rate', 'discount', 'bulk rates', 'cheapest', 'how much'],
    answer: 'Our bulk wholesale tiers are priced directly in Indian Rupees (INR) with massive discounts as volume increases:\n\n- **1 to 5 Cards**: ₹1,999.00 / card (Standard Tier)\n- **6 to 20 Cards**: ₹1,599.00 / card (Professional Discount — Save 20%)\n- **21 to 50 Cards**: ₹1,299.00 / card (Corporate Tier — Save 35%)\n- **51 to 100 Cards**: ₹1,099.00 / card (Enterprise Discount — Save 45%)\n- **101+ Cards**: ₹899.00 / card (Mega-Bulk Wholesale — Save 55%)\n\n*Note: Custom material surcharges (like Titanium Steel +₹799 or Walnut +₹499) are added to the active tier base price.*',
    action: { label: 'Open Bulk Calculator', type: 'open_bulk', value: null }
  },
  {
    id: 'price_surcharge',
    category: 'pricing',
    question: 'How are material surcharges calculated in bulk?',
    keywords: ['surcharge calculate', 'material cost extra', 'adder', 'metal price bulk', 'wood price bulk'],
    answer: 'Material surcharges are applied per card and added to the discounted base price. For example, if you buy **100 cards** (Enterprise Tier base is ₹1,099.00/card) and choose **Natural Walnut Wood** (+₹499.00/card), your final unit price is exactly ₹1,598.00 per card instead of the standard single-unit walnut price of ₹2,498.00 (₹1,999 base + ₹499 surcharge). Bulk tiers make premium materials incredibly affordable!',
    action: { label: 'Set Qty to 50', type: 'set_qty', value: 50 }
  },
  {
    id: 'price_taxes',
    category: 'pricing',
    question: 'Are GST, sales tax, or shipping included in the price?',
    keywords: ['gst', 'tax', 'sales tax', 'vat', 'shipping cost', 'delivery charge', 'extra charges', 'hidden fees'],
    answer: 'Our checkout calculator shows everything transparently! We charge a flat **5% sales tax** (inclusive of standard processing duties). Shipping is completely **FREE** for all orders above ₹5,000. For smaller orders under ₹5,000, secure tracked express shipping is a flat ₹150.00 across India.',
  },

  // 4. Shipping & Delivery
  {
    id: 'ship_india',
    category: 'shipping',
    question: 'Where do you ship in India and how long does it take?',
    keywords: ['ship to', 'delivery locations', 'courier', 'delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'lead time', 'days to deliver'],
    answer: 'We provide door-to-door express delivery all over India, covering 25,000+ pin codes through reliable partners (BlueDart, Delhivery, DTDC, and Speed Post). \n\n- **Production Time**: 2 to 3 business days for laser carving and chip encoding.\n- **Transit Time**: Metro cities (Delhi NCR, Mumbai, Bangalore, Pune, Chennai, Hyderabad) take 2-3 business days. Other states and tier-2/3 cities take 4-5 business days.',
  },
  {
    id: 'ship_international',
    category: 'shipping',
    question: 'Do you support international shipping outside India?',
    keywords: ['international', 'outside india', 'global shipping', 'usa', 'europe', 'dubai', 'worldwide', 'export'],
    answer: 'Yes! We ship globally to over 80 countries via DHL Express and FedEx International. Shipping costs and custom clearance are calculated based on destination country and volume. For international inquiries, please log your custom order design specs directly into our workspace order board or access the secure Administrator portal.',
  },

  // 5. Customization & Brand Printing
  {
    id: 'cust_logo',
    category: 'custom',
    question: 'How do I upload my company logo and configure card shape accents?',
    keywords: ['upload logo', 'company logo', 'logo shape', 'vector logo', 'svg', 'png', 'ai file', 'engrave logo'],
    answer: 'You can select from four high-precision laser-engraving logo shape frames in the Card Editor (Circle, Rounded, Square, or No Logo). Once you submit your order specifications via WhatsApp or email, our design engineering team will contact you to collect your high-resolution vector artwork (.SVG, .AI, .EPS, or .PNG) and send back a high-fidelity digital mock-up before production begins.',
    action: { label: 'Set Logo Shape to Circle', type: 'set_tech', value: 'both' } // dummy but provides interactive hint
  },
  {
    id: 'cust_fields',
    category: 'custom',
    question: 'What details can I display on the physical smart card?',
    keywords: ['card fields', 'fields', 'text on card', 'profession', 'company', 'website', 'card details', 'phone on card'],
    answer: 'Our double-sided design templates support high-contrast printing or engraving of: \n- Full Name\n- Professional Title/Occupation\n- Company/Enterprise Name\n- Integrated Contact Info (Email, Phone, Website, Location)\n- Leading Social Profiles (LinkedIn, Instagram, Twitter) printed securely next to their corresponding icon indicators.',
  },
  {
    id: 'cust_color',
    category: 'custom',
    question: 'Can I choose a custom color for the text and icons?',
    keywords: ['custom color', 'font color', 'text color', 'hex code', 'color option', 'rgb', 'theme color'],
    answer: 'Yes! In the Card Editor under the Customization tab, you can input any hex color code (e.g. Blue `#3b82f6` or Emerald `#10b981`). This color will be applied directly to name titles, highlight bars, QR frame highlights, and secondary visual accents.',
  },

  // 6. Troubleshooting & Support FAQs
  {
    id: 'trouble_not_reading',
    category: 'troubleshooting',
    question: 'My NFC card isn\'t scanning. How do I fix it?',
    keywords: ['not reading', 'not scanning', 'broken scan', 'no reaction', 'how to scan', 'troubleshoot scan', 'fail to read'],
    answer: 'If a card is not scanning, follow these quick checklist steps:\n1. **Screen must be ON**: NFC readers are disabled when a phone\'s screen is completely black or locked.\n2. **Tap Location Matters**:\n   - **iPhones**: The NFC chip is located at the **very top edge** of the phone (next to the rear camera).\n   - **Androids**: The NFC chip is usually in the **center back** area of the device.\n3. **Turn NFC ON (Android)**: Search for "NFC" in Android Settings and make sure it is toggled active.\n4. **Remove Thick Cases**: Thick wallet cases or heavy metallic cases can occasionally obstruct the wireless field.',
  },
  {
    id: 'trouble_water',
    category: 'troubleshooting',
    question: 'Are the smart cards completely waterproof?',
    keywords: ['waterproof', 'swim', 'rain', 'wet', 'swimming pool', 'shower', 'liquid', 'spill'],
    answer: 'Yes! Except for Natural Walnut Wood (which is highly water-resistant but porous), all our materials—Matte Black Poly, Frosted Glass Acrylic, and Brushed Titanium Steel—are **100% waterproof**. You can swim, shower, or spill hot coffee on them; the internal NFC microchip is vacuum-sealed in a high-density resin core and will perform perfectly for a lifetime.',
  },
  {
    id: 'support_contact',
    category: 'troubleshooting',
    question: 'How do I contact customer support directly?',
    keywords: ['contact number', 'phone support', 'email support', 'help desk', 'reach you', 'whatsapp support', 'address'],
    answer: 'We are active 24/7! Our support and logistics pipeline is managed entirely through the Smart Card Studio Admin Portal. Once you submit your order specifications, they are logged directly to our admin records for immediate layout confirmation, manual verification, and dispatch queueing. No external phone calls or manual email routing are required.',
  }
];

// High-performance keyword matcher and intent extraction engine
export function queryOfflineAssistant(rawQuery: string): {
  intentDetected: boolean;
  score: number;
  bestMatches: FAQItem[];
  fallbackAnswers: FAQItem[];
  matchedKeywords: string[];
} {
  const clean = rawQuery.toLowerCase().replace(/[?.,!/]/g, ' ').trim();
  if (!clean) {
    return { intentDetected: false, score: 0, bestMatches: [], fallbackAnswers: OFFLINE_FAQS.slice(0, 4), matchedKeywords: [] };
  }

  const queryWords = clean.split(/\s+/).filter(w => w.length > 2); // filter very short stopwords
  
  // Calculate score for each FAQ item based on keyword matching and exact phrase overlays
  const scoredFAQs = OFFLINE_FAQS.map(faq => {
    let score = 0;
    const matched: string[] = [];

    // Exact question match boosts high
    if (faq.question.toLowerCase().includes(clean)) {
      score += 40;
    }

    // Match keywords
    faq.keywords.forEach(kw => {
      const kwLower = kw.toLowerCase();
      
      // Match whole phrase or individual words
      if (clean.includes(kwLower)) {
        score += 15;
        matched.push(kw);
      } else {
        // partial word match
        queryWords.forEach(qw => {
          if (kwLower.includes(qw) || qw.includes(kwLower)) {
            score += 5;
            if (!matched.includes(kw)) matched.push(kw);
          }
        });
      }
    });

    // Category matching boost
    if (clean.includes(faq.category)) {
      score += 8;
    }

    return { faq, score, matched };
  });

  // Sort by score
  const sorted = scoredFAQs
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const bestMatches = sorted.slice(0, 3).map(x => x.faq);
  const matchedKeywords = Array.from(new Set(sorted.flatMap(x => x.matched)));

  const scoreThreshold = 10;
  const intentDetected = sorted.length > 0 && sorted[0].score >= scoreThreshold;

  return {
    intentDetected,
    score: sorted.length > 0 ? sorted[0].score : 0,
    bestMatches: intentDetected ? bestMatches : [],
    fallbackAnswers: OFFLINE_FAQS.slice(0, 5), // default hand-picked initial FAQs
    matchedKeywords
  };
}
