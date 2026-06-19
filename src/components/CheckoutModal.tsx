import React, { useState } from 'react';
import { ShoppingCart, Trash2, X, Plus, Minus, Tag, MapPin, Truck, ShieldCheck, Mail, Phone, Calendar, User, Printer } from 'lucide-react';
import { CartItem, SubscriptionConfig } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  subscriptions: SubscriptionConfig[];
  onUpdateQty: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onRemoveSubscription: (subId: string) => void;
  onClose: () => void;
  onClearCart: () => void;
}

export default function CheckoutModal({
  cart,
  subscriptions,
  onUpdateQty,
  onRemoveItem,
  onRemoveSubscription,
  onClose,
  onClearCart
}: CheckoutModalProps) {
  // Input fields
  const [promoCode, setPromoCode] = useState('');
  const [discountPct, setDiscountPct] = useState(0);
  const [address, setAddress] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccessMsg, setPromoSuccessMsg] = useState('');

  // Payment simulated state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [orderReceipt, setOrderReceipt] = useState<any | null>(null);

  // Compute Subtotal
  const itemsSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const subsSubtotal = subscriptions.reduce((sum, sub) => sum + sub.price, 0);
  const rawSubtotal = itemsSubtotal + subsSubtotal;

  // Apply promo code FIRSTROAST (15% off) or COFFEE10 (10% off)
  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccessMsg('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'FIRSTROAST') {
      setDiscountPct(0.15);
      setPromoSuccessMsg('Promo applied: 15% discount subtracted from basket!');
    } else if (code === 'COFFEE10') {
      setDiscountPct(0.10);
      setPromoSuccessMsg('Promo applied: 10% discount subtracted from basket!');
    } else {
      setPromoError('Invalid coupon code. Try FIRSTROAST');
      setDiscountPct(0);
    }
  };

  const discountAmount = Math.round(rawSubtotal * discountPct);
  const subtotalWithDiscount = rawSubtotal - discountAmount;

  // Shipping rules
  const shippingCharge = subtotalWithDiscount >= 1000 || subtotalWithDiscount === 0 ? 0 : 90;
  const grandTotal = subtotalWithDiscount + shippingCharge;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !address.trim() || !email.trim()) return;

    // Build receipt
    const mockOrderNum = `BT-${Math.floor(100000 + Math.random() * 900000)}`;
    const estimatedArrival = new Date();
    estimatedArrival.setDate(estimatedArrival.getDate() + 3);

    const receipt = {
      orderNum: mockOrderNum,
      customer: { fullName, email, phone, address },
      itemsList: cart.map(item => ({
        name: item.product.name,
        qty: item.quantity,
        price: item.product.price,
        grind: item.grindOption
      })),
      subsList: subscriptions.map(sub => ({
        pref: sub.coffeePref,
        size: sub.bagSize,
        frequency: sub.frequency,
        price: sub.price,
        grind: sub.grindOption
      })),
      discount: discountAmount,
      shipping: shippingCharge,
      total: grandTotal,
      estDate: estimatedArrival.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };

    setOrderReceipt(receipt);
  };

  const handlePrintReceipt = () => {
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-stone-950/60 backdrop-blur-xs" id="checkout-drawer-frame">
      <div className="bg-white h-full w-full max-w-xl shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-stone-200">
        
        {/* Header toolbar */}
        <div className="bg-[#0c2340] text-white p-5 flex justify-between items-center border-b border-blue-950">
          <h3 className="font-sans font-bold text-base flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-amber-400" />
            <span>Your Café Vendôme Basket</span>
          </h3>
          <button 
            onClick={onClose}
            className="text-stone-300 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Close Basket"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content body */}
        {orderReceipt ? (
          /* RECEIPT VIEW */
          <div className="p-6 flex-1 space-y-6" id="receipt-receipt-frame">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2">
              <ShieldCheck className="h-10 w-10 text-emerald-600 mx-auto" />
              <h4 className="font-sans font-extrabold text-emerald-950">Order Placed & Freshly Queued!</h4>
              <p className="text-xs text-emerald-700 font-sans">
                A copy of this digital receipt and tracking details are sent immediately to <span className="font-bold underline">{orderReceipt.customer.email}</span>.
              </p>
            </div>

            {/* Structured receipt invoice */}
            <div className="border border-stone-200 rounded-xl p-5 font-mono space-y-4 text-xs bg-[#fcfbf7]/40 leading-relaxed shadow-inner">
              <div className="text-center border-b border-dashed border-stone-300 pb-3 mb-3">
                <span className="font-sans font-extrabold text-stone-950 text-sm block tracking-widest uppercase">
                  CAFÉ VENDÔME
                </span>
                <span className="text-[10px] text-stone-500 block uppercase font-mono mt-1">Est. 2026 • Maison de Café • NCR • BLR</span>
                <p className="text-[10px] text-stone-600 mt-2 block">ORDER INV: {orderReceipt.orderNum}</p>
              </div>

              {/* Customer Coordinates */}
              <div className="space-y-1">
                <p className="font-bold text-stone-900 font-sans uppercase text-[10px] tracking-wide">SHIPPING COORDINATES:</p>
                <p className="text-stone-700">Client: {orderReceipt.customer.fullName}</p>
                <p className="text-stone-700">Phone: {orderReceipt.customer.phone}</p>
                <p className="text-stone-700 truncate">Address: {orderReceipt.customer.address}</p>
              </div>

              {/* Items Line list */}
              <div className="border-t border-dashed border-stone-300 pt-3 space-y-2">
                <p className="font-bold text-stone-900 font-sans uppercase text-[10px] tracking-wide">ITEMS TO ROAST &amp; DISPATCH:</p>
                
                {orderReceipt.itemsList.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-stone-700">
                    <div>
                      <span>{item.qty}x {item.name}</span>
                      <span className="block text-[10px] text-stone-400">({item.grind})</span>
                    </div>
                    <span>₹{item.qty * item.price}</span>
                  </div>
                ))}

                {orderReceipt.subsList.map((sub: any, i: number) => (
                  <div key={i} className="flex justify-between text-stone-700">
                    <div>
                      <span>[SUB] {sub.pref} Subscription</span>
                      <span className="block text-[10px] text-amber-600">({sub.size}, {sub.frequency}, {sub.grind})</span>
                    </div>
                    <span>₹{sub.price}</span>
                  </div>
                ))}
              </div>

              {/* Charges Summary */}
              <div className="border-t border-dashed border-stone-300 pt-3 space-y-1 text-right">
                {orderReceipt.discount > 0 && (
                  <p className="text-stone-500 text-[10px]">Promo Discount: -₹{orderReceipt.discount}</p>
                )}
                <p className="text-stone-500 text-[10px]">Shipping Charge: ₹{orderReceipt.shipping === 0 ? 'FREE' : `₹${orderReceipt.shipping}`}</p>
                <p className="font-bold font-sans text-sm text-stone-900 pt-1">Grand Total Charged: ₹{orderReceipt.total}</p>
              </div>

              {/* Estimator message */}
              <div className="border-t border-dashed border-stone-300 pt-3 text-center text-[10px] text-stone-500 font-sans leading-normal">
                🌱 <strong>Est. Arrival Date:</strong> {orderReceipt.estDate}<br />
                Your items are scheduled to enter our batching roast cycle tomorrow morning.
              </div>
            </div>

            <button
              onClick={handlePrintReceipt}
              className="w-full py-3.5 bg-[#0c2340] hover:bg-[#1a3d64] text-[#fcfbf7] font-sans font-bold text-xs tracking-wider rounded-lg transition-colors flex items-center justify-center space-x-2 shadow"
            >
              <Printer className="h-4 w-4 text-amber-400" />
              <span>Acknowledge & Close Basket</span>
            </button>
          </div>
        ) : (
          /* BASKET & CHECKOUT FORM */
          <div className="flex-1 flex flex-col justify-between max-h-[calc(100vh-80px)]">
            <div className="p-5 flex-1 overflow-y-auto space-y-6">
              
              {/* Product list list */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] pb-2 border-b border-stone-150">
                  Itemized Basket ({cart.length + subscriptions.length})
                </h4>

                {cart.length === 0 && subscriptions.length === 0 ? (
                  <div className="py-12 text-center text-stone-400 space-y-2">
                    <ShoppingCart className="h-8 w-8 mx-auto stroke-1" />
                    <p className="text-xs font-sans">Your shopping basket is currently empty.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {/* Standard beans */}
                    {cart.map((item) => (
                      <div 
                        key={item.id} 
                        className="flex space-x-4 border border-stone-150 p-3 rounded-lg bg-stone-50/40 relative group"
                      >
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="h-14 w-14 object-cover rounded bg-stone-200 shrink-0" 
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between">
                            <h5 className="font-sans font-bold text-xs text-stone-900">{item.product.name}</h5>
                            <span className="font-sans text-xs font-bold text-stone-950">₹{item.product.price * item.quantity}</span>
                          </div>
                          
                          <p className="text-[10px] text-stone-400 font-mono tracking-wide leading-none">
                            Grind: {item.grindOption}
                          </p>

                          {/* Qty incrementer controllers */}
                          <div className="flex justify-between items-center pt-2">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                                className="border border-stone-300 p-1 rounded hover:bg-stone-100 shrink-0"
                              >
                                <Minus className="h-2.5 w-2.5" />
                              </button>
                              <span className="text-xs font-semibold font-mono text-stone-800">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="border border-stone-300 p-1 rounded hover:bg-stone-100 shrink-0"
                              >
                                <Plus className="h-2.5 w-2.5 opacity-90" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-stone-400 hover:text-rose-600 transition-colors"
                              title="Delete Item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Subscriptions */}
                    {subscriptions.map((sub) => (
                      <div 
                        key={sub.id} 
                        className="flex space-x-4 border border-amber-300/60 p-3 rounded-lg bg-amber-50/10 relative group"
                      >
                        <div className="h-14 w-14 rounded bg-amber-100 flex items-center justify-center shrink-0">
                          <Truck className="h-6 w-6 text-amber-600" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between">
                            <h5 className="font-sans font-bold text-xs text-stone-900">
                              [SUB] {sub.coffeePref} Curated Delivery
                            </h5>
                            <span className="font-sans text-xs font-bold text-stone-950">₹{sub.price}</span>
                          </div>
                          
                          <p className="text-[10px] text-stone-500 font-sans leading-normal">
                            Deliver: <strong className="text-amber-700 capitalize">{sub.frequency}</strong> • Bags: {sub.bagCount} x {sub.bagSize} • Grind: {sub.grindOption}
                          </p>

                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => onRemoveSubscription(sub.id)}
                              className="text-stone-400 hover:text-rose-600 transition-colors flex items-center space-x-1 text-[10px] font-sans font-medium"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Remove subscription</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Promo Coupon handler */}
              {rawSubtotal > 0 && (
                <div className="space-y-2 border-t border-stone-150 pt-4" id="coupon-field-frame">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wide text-stone-600 block">
                    Promo Coupon Code
                  </span>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="TRY FIRSTROAST OR COFFEE10"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 border border-stone-200 outline-none text-xs font-sans px-3.5 py-2 rounded-lg text-stone-700 focus:ring-1 focus:ring-[#0c2340]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 border border-[#0c2340] text-[#0c2340] hover:bg-[#0c2340] hover:text-white rounded-lg text-xs font-sans font-bold transition-all"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-[10px] text-rose-600 font-semibold">{promoError}</p>}
                  {promoSuccessMsg && <p className="text-[10px] text-emerald-700 font-semibold">{promoSuccessMsg}</p>}
                </div>
              )}

              {/* Shipping Checkout details form */}
              {rawSubtotal > 0 && (
                <form id="checkout-address-payment-form" onSubmit={handleCheckoutSubmit} className="space-y-4 border-t border-stone-150 pt-5">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] pb-1 block">
                    Roast-Dispatch Coordinates
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-sans">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="lavanya Indulkar"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-[#fcfbf7]/40"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-[#fcfbf7]/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="indulkarlavanya15@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-[#fcfbf7]/40 text-xs"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Delivery Street Details (India)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Flat 302, Green Meadows, Juhu, Mumbai"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-[#fcfbf7]/40 text-xs"
                    />
                  </div>

                  {/* Payment Simulator layout info */}
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-3">
                    <span className="text-[9px] font-mono text-stone-400 block uppercase font-bold tracking-widest text-[#0c2340]">
                      100% SECURE DIRECT GATEWAY SIMULATION
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-stone-500 uppercase block">Mock Card Number</label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          placeholder="4111 8888 9999 0000"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-3 py-1.5 border border-stone-200 rounded-lg bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-stone-500 uppercase block">Expiry</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            maxLength={5}
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            className="w-full px-2 py-1.5 border border-stone-200 rounded-lg bg-white text-center"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-stone-500 uppercase block">CVV</label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            placeholder="***"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            className="w-full px-2 py-1.5 border border-stone-200 rounded-lg bg-white text-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing summaries footer bottom panel */}
                  <div className="bg-[#fcfbf7] border border-stone-150 rounded-xl p-4 space-y-2 text-xs font-sans">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal (items + subs):</span>
                      <span>₹{rawSubtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Coupon Discount Applied:</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-600">
                      <span className="flex items-center text-[11px]">
                        <Truck className="h-3.5 w-3.5 mr-1" />
                        Shipping Charge:
                      </span>
                      <span>{shippingCharge === 0 ? 'FREE SHIPPING' : `₹${shippingCharge}`}</span>
                    </div>

                    <div className="border-t border-stone-150 pt-2 flex justify-between font-bold text-[#0c2340] text-sm">
                      <span>Grand Billing Total:</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#0c2340] hover:bg-slate-900 text-[#fcfbf7] font-sans font-extrabold uppercase text-xs tracking-wider rounded-lg transition-all shadow-md"
                  >
                    Authorize and Roast-Now (₹{grandTotal})
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
