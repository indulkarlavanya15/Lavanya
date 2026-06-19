import React, { useState } from 'react';
import { Calendar, Package, Sparkles, Sliders, CheckCircle, Flame, Gift, ArrowRight } from 'lucide-react';
import { SubscriptionConfig } from '../types';
import { GRIND_OPTIONS } from '../data';

interface SubscriptionFormProps {
  onAddSubscription: (sub: SubscriptionConfig) => void;
}

export default function SubscriptionForm({ onAddSubscription }: SubscriptionFormProps) {
  const [coffeePref, setCoffeePref] = useState<'Single Origin' | 'Espresso Blends' | 'Roasters Choice' | 'Cold Brew'>('Roasters Choice');
  const [grindOption, setGrindOption] = useState('Whole Beans');
  const [frequency, setFrequency] = useState<'weekly' | 'fortnightly' | 'monthly'>('fortnightly');
  const [bagCount, setBagCount] = useState<number>(2);
  const [bagSize, setBagSize] = useState<'250g' | '500g' | '1kg'>('250g');
  const [successMsg, setSuccessMsg] = useState(false);

  // Price calculations
  const calculatePrice = () => {
    // base calculation in INR
    let pricePerBag = 460;
    if (coffeePref === 'Single Origin') pricePerBag = 500;
    if (coffeePref === 'Cold Brew') pricePerBag = 480;

    let sizeMultiplier = 1;
    if (bagSize === '500g') sizeMultiplier = 1.85; // 15% discount for bulk
    if (bagSize === '1kg') sizeMultiplier = 3.4; // 20% discount for bulk

    // Frequency discount coefficients
    let frequencyMultiplier = 0.9; // fortnightly is 10% off
    if (frequency === 'weekly') frequencyMultiplier = 0.85; // 15% off
    if (frequency === 'monthly') frequencyMultiplier = 0.95; // 5% off

    const rawTotal = pricePerBag * bagCount * sizeMultiplier * frequencyMultiplier;
    return Math.round(rawTotal);
  };

  const currentPrice = calculatePrice();

  const handleStartSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    const config: SubscriptionConfig = {
      id: `sub-${Date.now()}`,
      grindOption,
      frequency,
      bagCount,
      coffeePref,
      bagSize,
      price: currentPrice
    };
    onAddSubscription(config);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 4500);
  };

  return (
    <div className="space-y-8" id="subscription-generator-root">
      {/* Intro section */}
      <div className="bg-[#fcfbf7] border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block">The Ultimate Convenience</span>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-stone-900 tracking-tight">
            Never Run Out of Fresh Beans Again
          </h2>
          <p className="text-stone-600 text-sm sm:text-base font-sans leading-relaxed">
            Configure your custom coffee schedule. Select your flavor goals, grind details, and frequency. We'll roast right before shipping and deliver directly from Indian farms, with free delivery and a permanent subscription discount.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-100">
          {[
            { icon: Sliders, t: 'Fully Flexible', d: 'Skip, pause, or cancel with a single button press context' },
            { icon: Flame, t: 'Freshest Roast', d: 'Always roasted 24–48hr prior to shipping' },
            { icon: Gift, t: 'Membership Perks', d: '10% discount on coffee packs & access to micro-lots' }
          ].map((item, idx) => {
            const ItemIcon = item.icon;
            return (
              <div key={idx} className="flex space-x-3">
                <div className="p-2 bg-[#0c2340]/10 rounded-lg text-[#0c2340] h-9 w-9 flex items-center justify-center shrink-0">
                  <ItemIcon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold text-stone-800">{item.t}</h4>
                  <p className="text-stone-500 font-sans text-xs leading-normal mt-0.5">{item.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive configuration form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Inputs */}
        <form 
          onSubmit={handleStartSubscription}
          className="lg:col-span-7 bg-white rounded-xl border border-stone-200/90 shadow-sm p-6 space-y-6"
          id="subscription-configurer-form"
        >
          {/* Step 1: Coffee Category selection */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] flex items-center space-x-1.5">
              <span>Step 1: Choose Coffee Taste Profile</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'Roasters Choice', title: 'Roaster\'s Curator Choice', desc: 'A rotating journey of fresh micro-lots and top estate harvests.' },
                { id: 'Single Origin', title: 'Single Origin Focus', desc: 'Distinct estates like Mysore or Nilgiri Hills highlight region.' },
                { id: 'Espresso Blends', title: 'Espresso & Milk Blends', desc: 'Rich, low acid, heavy bodied. Optimized for Latte & Espresso.' },
                { id: 'Cold Brew', title: 'Cold Brew Optimizers', desc: 'Coarse beans processed specifically for smooth, rich home brewing.' }
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setCoffeePref(item.id as any)}
                  className={`border p-4.5 rounded-lg cursor-pointer transition-all ${
                    coffeePref === item.id 
                      ? 'border-[#0c2340] bg-blue-50/20 ring-2 ring-[#0c2340]/10' 
                      : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <h4 className="text-xs font-sans font-bold text-stone-900 block">{item.title}</h4>
                  <p className="text-[11px] text-stone-500 font-sans leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Grid of bag sizing & counts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Sizing choosing */}
            <div className="space-y-3">
              <label className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] block">
                Step 2: Bag Sizing
              </label>
              <div className="flex space-x-2 bg-stone-100 p-1 rounded-md">
                {(['250g', '500g', '1kg'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setBagSize(s)}
                    className={`flex-1 py-1.5 text-xs font-sans rounded font-bold transition-all ${
                      bagSize === s 
                        ? 'bg-white text-stone-900 shadow-sm' 
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Bag count choosing */}
            <div className="space-y-3">
              <label className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] block">
                Step 3: Bag Quantity
              </label>
              <div className="flex space-x-2 bg-stone-100 p-1 rounded-md">
                {([1, 2, 4] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setBagCount(count)}
                    className={`flex-1 py-1.5 text-xs font-sans rounded font-bold transition-all ${
                      bagCount === count 
                        ? 'bg-white text-stone-900 shadow-sm' 
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {count} {count === 1 ? 'Bag' : 'Bags'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {/* Grind selection */}
            <div className="space-y-1.5 animate-fade-in">
              <label className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] block">
                Step 4: Grind Choice
              </label>
              <select
                value={grindOption}
                onChange={(e) => setGrindOption(e.target.value)}
                className="w-full py-2.5 pl-3 pr-8 rounded-lg border border-stone-200 text-xs font-sans text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0c2340]"
              >
                {GRIND_OPTIONS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Frequency selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340] block">
                Step 5: Delivery Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as any)}
                className="w-full py-2.5 pl-3 pr-8 rounded-lg border border-stone-200 text-xs font-sans text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0c2340]"
              >
                <option value="weekly">Weekly (Save 15%)</option>
                <option value="fortnightly">Every fortnight (Save 10%)</option>
                <option value="monthly">Monthly (Save 5%)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            id="subscription-submit-btn"
            className="w-full py-3.5 bg-[#0c2340] hover:bg-[#193d64] text-[#fcfbf7] font-sans font-bold text-sm tracking-wide rounded-lg transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
          >
            <Package className="h-4 w-4" />
            <span>Customize and Add Subscription</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Right Side: Quick summary & calculations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0c2340] text-[#fcfbf7] rounded-xl shadow-lg p-6 border border-blue-950">
            <h3 className="font-sans text-lg font-bold border-b border-blue-900/60 pb-3 mb-4 text-amber-400 flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>Your Custom Subscription Summary</span>
            </h3>

            <div className="space-y-4 font-sans text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Coffee Type:</span>
                <span className="font-bold text-white">{coffeePref}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Bag Sizing:</span>
                <span className="font-bold text-white">{bagSize} per bag</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Quantity per Delivery:</span>
                <span className="font-bold text-white">{bagCount} {bagCount === 1 ? 'Bag' : 'Bags'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Grind Preference:</span>
                <span className="font-bold text-white">{grindOption}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Frequency Schedule:</span>
                <span className="font-bold text-amber-400 lowercase italic">
                  every {frequency === 'weekly' ? 'week' : frequency === 'fortnightly' ? 'two weeks' : 'month'}
                </span>
              </div>

              <div className="pt-4 border-t border-blue-900/60 space-y-2">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs text-slate-300 font-mono block">FRESHNESS EXCLUSIVE PRICING</span>
                    <span className="text-[#fcfbf7] text-xs">Includes shipping &amp; members roast tax exemption</span>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-[#fcfbf7]">₹{currentPrice}</span>
                    <span className="text-[10px] text-stone-300 block font-mono">/ delivery</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 bg-blue-950/40 border border-blue-900/40 rounded-lg p-3 text-xs text-slate-300 leading-normal font-sans">
              ✨ <strong>Next steps:</strong> Hit "Customize and Add Subscription" to append this subscription construct to your active shopping cart basket. It will process with checkout details instantly.
            </div>
          </div>

          {/* Success Dialog Popup notification */}
          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl flex items-start space-x-3 shadow-lg animate-fade-in-down" id="sub-success-banner">
              <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-sans font-bold">Subscription Added to Basket!</h4>
                <p className="text-[11px] text-emerald-700 font-sans mt-0.5">Your bespoke "{coffeePref}" subscription ({bagCount} x {bagSize} bags, grind: {grindOption}, delivered {frequency}) has been stacked. Complete checkout to start receiving!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
