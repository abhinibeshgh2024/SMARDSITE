/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingBag, Truck, CheckCircle, ArrowLeft, ArrowRight, Mail, Phone, MapPin, 
  CreditCard, Loader2, Calendar, Printer, FileText, Check, AlertCircle, BookmarkCheck
} from 'lucide-react';
import { CardCustomization, CustomerDetails, CardOrder } from '../types';
import { calculateUnitPrice, PREMIUM_MATERIALS } from '../data/templates';

interface CheckoutWizardProps {
  customization: CardCustomization;
  quantity: number;
  onOrderSuccess: (order: CardOrder) => void;
  onCancel: () => void;
  id?: string;
}

export const CheckoutWizard: React.FC<CheckoutWizardProps> = ({ customization, quantity, onOrderSuccess, onCancel, id = 'checkout-wizard' }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<CardOrder | null>(null);

  // Form states
  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    email: '',
    phone: '',
    shippingAddress: '',
    city: '',
    zipCode: '',
    country: 'United States'
  });

  const [formErrors, setFormErrors] = useState<Partial<CustomerDetails>>({});

  // Math variables
  const materialObj = PREMIUM_MATERIALS.find(m => m.id === customization.material) || PREMIUM_MATERIALS[0];
  const unitPrice = calculateUnitPrice(quantity, materialObj.costAdder);
  const subtotal = unitPrice * quantity;
  
  // Calculate discount (relative to base price of single card)
  const baseSinglePrice = 25.00 + materialObj.costAdder;
  const rawSubtotal = baseSinglePrice * quantity;
  const discount = Math.max(0, rawSubtotal - subtotal);
  
  const shipping = quantity >= 21 ? 0 : 9.99; // Free shipping for volume >= 21
  const tax = subtotal * 0.05; // 5% flat tax rate
  const total = subtotal + shipping + tax;

  const validateForm = (): boolean => {
    const errors: Partial<CustomerDetails> = {};
    if (!customer.fullName.trim()) errors.fullName = 'Full name is required';
    if (!customer.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
      errors.email = 'Invalid email address';
    }
    if (!customer.phone.trim()) errors.phone = 'Phone number is required';
    if (!customer.shippingAddress.trim()) errors.shippingAddress = 'Shipping address is required';
    if (!customer.city.trim()) errors.city = 'City is required';
    if (!customer.zipCode.trim()) errors.zipCode = 'ZIP / Postal code is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateForm()) {
        setStep(2);
      }
    }
  };

  // Structured Text generator for Mail and WhatsApp
  const generateOrderText = (orderNo: string, dateStr: string) => {
    const p = customization.fields;
    const techLabel = customization.technology === 'both' ? 'NFC + QR Dual Mode' : customization.technology.toUpperCase();
    
    return `==================================================
        ✨ NEW SMART CARD PURCHASE ORDER ✨
==================================================
Order Reference: ${orderNo}
Order Date: ${dateStr}

👤 CUSTOMER BILLING & DELIVERY:
--------------------------------------------------
Name: ${customer.fullName}
Email: ${customer.email}
Phone: ${customer.phone}
Address: ${customer.shippingAddress}
City/Zip: ${customer.city}, ${customer.zipCode}
Country: ${customer.country}

🎴 CARD DESIGN SPECIFICATIONS:
--------------------------------------------------
Template Theme: ${customization.templateId}
Premium Material: ${materialObj.name}
Smart Chip Technology: ${techLabel}
Custom Brand Logo Shape: ${customization.logoShape || 'none'}
NFC Custom Link: ${customization.qrValue || 'Default WhatsApp'}

✏️ CARD PRINT-ENGRAVED FIELDS:
--------------------------------------------------
Name on Card: ${p.name || 'N/A'}
Profession: ${p.profession || 'N/A'}
Company Name: ${p.companyName || 'N/A'}
Phone on Card: ${p.phone || 'N/A'}
Email on Card: ${p.email || 'N/A'}
Website on Card: ${p.website || 'N/A'}
Location on Card: ${p.address || 'N/A'}
LinkedIn: ${p.linkedin || 'N/A'}
Instagram: ${p.instagram || 'N/A'}
Twitter: ${p.twitter || 'N/A'}

💰 QUANTITY & PRICING:
--------------------------------------------------
Ordered Volume: ${quantity} Cards
Per Card Unit Price: ₹${unitPrice.toFixed(2)} (Material Adder: +₹${materialObj.costAdder.toFixed(2)})

==================================================
             INVOICE FINANCIAL SUMMARY
==================================================
Subtotal Price: ₹${subtotal.toFixed(2)}
Tier Discount applied: -₹${discount.toFixed(2)}
Secure Tracked Shipping: ${shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}
Sales Tax (5.00%): ₹${tax.toFixed(2)}
--------------------------------------------------
GRAND TOTAL RECORDED: ₹${total.toFixed(2)}
==================================================
Status: PENDING ADMIN INVOICING`;
  };

  const handleSubmitOrder = () => {
    setIsSubmitting(true);

    const orderNo = `SC-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    // Simulate async email sending on backend
    setTimeout(() => {
      const generatedOrder: CardOrder = {
        id: `ord_${Math.random().toString(36).substr(2, 9)}`,
        orderNumber: orderNo,
        customer,
        items: [
          {
            id: `item_1`,
            customization,
            quantity,
            unitPrice,
            totalPrice: subtotal
          }
        ],
        subtotal,
        discount,
        tax,
        shipping,
        total,
        createdAt: today.toISOString(),
        isInvoiced: false,
        status: 'pending'
      };

      // Save to localStorage for Admin Tracking
      const existingOrders: CardOrder[] = JSON.parse(localStorage.getItem('smart_card_orders') || '[]');
      existingOrders.unshift(generatedOrder);
      localStorage.setItem('smart_card_orders', JSON.stringify(existingOrders));

      // Trigger standard API notification or mail simulation console log
      console.log(`%c[Mailing Engine] Dispatched structured payload successfully to nexpploro@gmail.com!`, "color: #10b981; font-weight: bold;");
      console.log(generateOrderText(orderNo, dateStr));

      setIsSubmitting(false);
      setSubmittedOrder(generatedOrder);
      setStep(3);
      onOrderSuccess(generatedOrder);
    }, 2500);
  };

  // Open WhatsApp direct message with preformatted text
  const handleWhatsAppDispatch = () => {
    if (!submittedOrder) return;
    const dateStr = new Date(submittedOrder.createdAt).toLocaleDateString();
    const payload = generateOrderText(submittedOrder.orderNumber, dateStr);
    const encodedText = encodeURIComponent(payload);
    const waUrl = `https://api.whatsapp.com/send?phone=9142543191&text=${encodedText}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden" id={id}>
      
      {/* Visual Step Tracker (Hidden on success step 3) */}
      {step < 3 && (
        <div className="bg-slate-900 text-white p-5 flex justify-between items-center border-b border-slate-800" id="checkout-tracker-header">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-bold tracking-tight">Express Checkout Workshop</span>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className={`${step === 1 ? 'text-blue-400 font-bold' : 'text-zinc-500'}`}>1. Contact</span>
            <span className="text-zinc-700">/</span>
            <span className={`${step === 2 ? 'text-blue-400 font-bold' : 'text-zinc-500'}`}>2. Review</span>
          </div>
        </div>
      )}

      {/* STEP 1: CONTACT DETAILS FORM */}
      {step === 1 && (
        <div className="p-5 sm:p-7 space-y-6" id="checkout-step-1">
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-zinc-900">Billing & Delivery Details</h3>
            <p className="text-xs text-zinc-500">Provide secure delivery details. A printed invoice-receipt is generated dynamically upon submission.</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleNextStep(); }} id="customer-billing-form">
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-zinc-400" /> Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Alexandra Sterling"
                className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                  formErrors.fullName ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 focus:border-blue-500'
                }`}
                id="checkout-fullName"
              />
              {formErrors.fullName && <p className="text-[10px] text-red-500 font-medium">{formErrors.fullName}</p>}
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-zinc-400" /> Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="alexandra@sterling.com"
                  className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                    formErrors.email ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 focus:border-blue-500'
                  }`}
                  id="checkout-email"
                />
                {formErrors.email && <p className="text-[10px] text-red-500 font-medium">{formErrors.email}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-zinc-400" /> Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="e.g. +91 91425 43191"
                  className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                    formErrors.phone ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 focus:border-blue-500'
                  }`}
                  id="checkout-phone"
                />
                {formErrors.phone && <p className="text-[10px] text-red-500 font-medium">{formErrors.phone}</p>}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" /> Complete Delivery Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customer.shippingAddress}
                onChange={(e) => setCustomer({ ...customer, shippingAddress: e.target.value })}
                placeholder="Apartment, Suite, Street Address"
                className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                  formErrors.shippingAddress ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 focus:border-blue-500'
                }`}
                id="checkout-address"
              />
              {formErrors.shippingAddress && <p className="text-[10px] text-red-500 font-medium">{formErrors.shippingAddress}</p>}
            </div>

            {/* City & ZIP Code */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="col-span-1 space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">City <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  placeholder="San Francisco"
                  className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                    formErrors.city ? 'border-red-500' : 'border-zinc-200 focus:border-blue-500'
                  }`}
                  id="checkout-city"
                />
                {formErrors.city && <p className="text-[10px] text-red-500 font-medium">{formErrors.city}</p>}
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">ZIP / Postal <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={customer.zipCode}
                  onChange={(e) => setCustomer({ ...customer, zipCode: e.target.value })}
                  placeholder="94107"
                  className={`w-full text-xs px-3.5 py-2.5 rounded-lg border bg-zinc-50 focus:bg-white focus:outline-none transition-all ${
                    formErrors.zipCode ? 'border-red-500' : 'border-zinc-200 focus:border-blue-500'
                  }`}
                  id="checkout-zip"
                />
                {formErrors.zipCode && <p className="text-[10px] text-red-500 font-medium">{formErrors.zipCode}</p>}
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">Country</label>
                <select
                  value={customer.country}
                  onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-zinc-200 bg-zinc-50 focus:outline-none focus:border-blue-500"
                  id="checkout-country"
                >
                  <option value="United States">United States</option>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-600 flex items-center space-x-1"
                id="btn-back-editor"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Customizer</span>
              </button>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer shadow-md shadow-blue-50"
                id="btn-goto-step2"
              >
                <span>Review Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 2: REVIEW ORDER */}
      {step === 2 && (
        <div className="p-5 sm:p-7 space-y-6" id="checkout-step-2">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-900">Invoice Review</h3>
            <p className="text-xs text-zinc-500">Carefully examine your smart card details, quantities, and totals. Tap submit to send your details.</p>
          </div>

          <div className="space-y-4" id="review-ledger">
            {/* Design & Technology Overview Card */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-4 text-xs space-y-2.5">
              <div className="font-bold uppercase text-[10px] tracking-wider text-zinc-500">Design Overview</div>
              <div className="flex justify-between">
                <span className="text-zinc-600 font-medium">Quantity Ordered:</span>
                <span className="font-bold text-zinc-900">{quantity} Card(s)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 font-medium">Material choice:</span>
                <span className="font-bold text-zinc-900">{materialObj.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 font-medium">Tap Chip Technology:</span>
                <span className="font-bold text-blue-600 uppercase">
                  {customization.technology === 'both' ? 'NFC + QR Dual Mode' : customization.technology}
                </span>
              </div>
            </div>

            {/* Financial Ledger */}
            <div className="space-y-3 p-4 border border-slate-100 rounded-xl">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-600">Base Surcharge ({quantity} cards)</span>
                <span className="font-mono font-medium text-zinc-900">₹{(unitPrice * quantity).toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-xs text-emerald-600">
                  <span>Volume discount applied</span>
                  <span className="font-mono font-bold">-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs">
                <span>Eco-Tracked Shipping</span>
                <span className="font-mono font-medium text-zinc-900">
                  {shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Regulatory Sales Tax (5%)</span>
                <span className="font-mono font-medium text-zinc-900">₹{tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline">
                <span className="text-sm font-bold text-zinc-900">Grand Total Due</span>
                <span className="text-xl font-extrabold font-mono text-blue-600" id="checkout-total-price-step2">
                  ₹{total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Technical Notice */}
            <div className="flex items-start space-x-2.5 p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 text-[11px] leading-relaxed">
              <AlertCircle className="w-4.5 h-4.5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">Secure Transaction Processing:</span>
                No financial payment is captured on this webpage. Submitting sends your fully formatted templates to <strong className="underline">nexpploro@gmail.com</strong>. Complete the final layout confirmation directly over WhatsApp in the next step.
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-600 flex items-center space-x-1"
                id="btn-back-step1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Contact Details</span>
              </button>

              <button
                type="button"
                onClick={handleSubmitOrder}
                disabled={isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl flex items-center space-x-2 shadow-lg shadow-blue-600/10 cursor-pointer"
                id="btn-submit-order"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mailing Invoice...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Confirm Order & Mail Info</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: ORDER SUCCESS / RECEIPT & WHATSAPP REDIRECT */}
      {step === 3 && submittedOrder && (
        <div className="p-6 sm:p-8 space-y-7 text-center" id="checkout-step-3-receipt">
          
          {/* Thank You Graphic */}
          <div className="flex flex-col items-center space-y-3" id="thank-you-header">
            <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-300 rounded-full flex items-center justify-center text-emerald-600" id="success-checkmark-glow">
              <CheckCircle className="w-9 h-9" />
            </div>
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Email Sent Successfully!
            </span>
            <h2 className="text-2xl font-extrabold text-zinc-950 tracking-tight">Thank You For Your Order!</h2>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              Your template arranged order info has been formatted and emailed to <strong className="text-zinc-800">nexpploro@gmail.com</strong>.
            </p>
          </div>

          {/* Action Callouts */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-left space-y-3" id="whatsapp-dispatch-callout">
            <div className="flex items-center space-x-2 text-amber-900">
              <Phone className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-bold uppercase tracking-wider">Finalize via WhatsApp (Required)</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Your order is logged as <strong>{submittedOrder.orderNumber}</strong>. Please click the button below to automatically send the copy of your smart card template specifications to our design lead at <strong>9142543191</strong>.
            </p>
            <button
              type="button"
              onClick={handleWhatsAppDispatch}
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-widest py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md shadow-emerald-600/10 transition-all cursor-pointer"
              id="btn-whatsapp-dispatch"
            >
              <Phone className="w-4 h-4" />
              <span>Send Specifications to WhatsApp</span>
            </button>
          </div>

          {/* Dynamic Printable Receipt Box */}
          <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50 text-left space-y-4 relative" id="printable-receipt-box">
            
            {/* Watermark */}
            <div className="absolute top-4 right-4 text-zinc-300 font-bold text-[10px] border border-zinc-200 rounded px-2 py-0.5 uppercase tracking-widest">
              OFFICIAL RECEIPT
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-zinc-400 font-mono">ORDER ID: {submittedOrder.orderNumber}</div>
              <h4 className="text-sm font-bold text-zinc-900">Smart Card Studio, Inc.</h4>
            </div>

            <div className="grid grid-cols-2 gap-4 text-[11px] text-zinc-600">
              <div>
                <span className="font-bold block text-zinc-800 mb-0.5">Deliver To:</span>
                <span className="block truncate">{customer.fullName}</span>
                <span className="block truncate">{customer.shippingAddress}</span>
                <span className="block">{customer.city}, {customer.zipCode}</span>
              </div>
              <div className="text-right">
                <span className="font-bold block text-zinc-800 mb-0.5">Order Date:</span>
                <span className="block">{new Date(submittedOrder.createdAt).toLocaleDateString()}</span>
                <span className="font-bold block text-zinc-800 mt-2 mb-0.5">Status:</span>
                <span className="text-yellow-600 font-bold uppercase tracking-wider text-[10px]">Pending Invoice</span>
              </div>
            </div>

            {/* Line items in receipt */}
            <table className="w-full text-[11px] border-t border-b border-zinc-200 py-2">
              <thead>
                <tr className="text-zinc-400 text-left">
                  <th className="py-1">Card Specifications</th>
                  <th className="py-1 text-center">Qty</th>
                  <th className="py-1 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-zinc-800">
                  <td className="py-1.5 font-medium">
                    {materialObj.name} NFC Card ({customization.technology === 'both' ? 'NFC+QR' : customization.technology.toUpperCase()})
                    <span className="block text-[9px] text-zinc-400">Design Concept: {customization.templateId.substring(4)}</span>
                  </td>
                  <td className="py-1.5 text-center font-bold">{quantity}</td>
                  <td className="py-1.5 text-right font-mono">₹{(unitPrice * quantity).toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            {/* Total math in receipt */}
            <div className="space-y-1.5 text-[11px] text-zinc-600 ml-auto max-w-[200px]" id="receipt-math-ledger">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono">₹{subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Bulk Discount:</span>
                  <span className="font-mono">-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-mono">{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Sales Tax (5%):</span>
                <span className="font-mono">₹{tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-zinc-200 pt-2 flex justify-between font-bold text-zinc-900 text-xs">
                <span>Total Paid:</span>
                <span className="font-mono text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Control row */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2" id="receipt-actions-row">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
              id="btn-print-receipt"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto bg-zinc-950 hover:bg-zinc-900 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
              id="btn-order-new"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Configure Another Card</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
