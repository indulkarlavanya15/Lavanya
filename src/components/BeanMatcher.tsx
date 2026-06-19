import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Check, ShoppingCart, Coffee, ShieldCheck } from 'lucide-react';
import { COFFEE_PRODUCTS } from '../data';
import { CoffeeProduct } from '../types';

interface BeanMatcherProps {
  onAddToCart: (product: CoffeeProduct, quantity: number, grindOption: string) => void;
  onOpenProduct: (product: CoffeeProduct) => void;
}

export default function BeanMatcher({ onAddToCart, onOpenProduct }: BeanMatcherProps) {
  // Quiz Steps
  const [step, setStep] = useState(1);
  const [brewMethod, setBrewMethod] = useState('');
  const [milkPref, setMilkPref] = useState('');
  const [flavorPref, setFlavorPref] = useState<string[]>([]);
  const [roastPref, setRoastPref] = useState('');
  const [results, setResults] = useState<{ product: CoffeeProduct; score: number }[]>([]);

  const handleFlavorToggle = (f: string) => {
    setFlavorPref(prev => 
      prev.includes(f) ? prev.filter(item => item !== f) : [...prev, f]
    );
  };

  const handleCalculateMatch = () => {
    const scores = COFFEE_PRODUCTS.map((product) => {
      let score = 50; // starting score basis

      // 1. Brew Method mapping
      if (brewMethod === 'Pour Over') {
        if (product.category === 'Single Origin') score += 20;
        if (product.roastLevel === 'Light' || product.roastLevel === 'Medium') score += 15;
      } else if (brewMethod === 'Espresso' || brewMethod === 'Moka Pot') {
        if (product.category === 'Espresso Blend') score += 25;
        if (product.roastLevel === 'Dark' || product.roastLevel === 'Medium-Dark') score += 15;
      } else if (brewMethod === 'French Press') {
        if (product.roastLevel === 'Medium-Dark') score += 20;
        if (product.id === 'attikan') score += 15;
      } else if (brewMethod === 'Cold Brew') {
        if (product.category === 'Cold Brew') score += 30;
      } else if (brewMethod === 'Instant') {
        if (product.category === 'Instant') score += 35;
      }

      // 2. Milk Affinity
      if (milkPref === 'With Milk') {
        if (product.roastLevel === 'Dark' || product.roastLevel === 'Medium-Dark') score += 20;
        if (product.intensity >= 4) score += 15;
      } else if (milkPref === 'Black Only') {
        if (product.roastLevel === 'Light' || product.roastLevel === 'Medium') score += 18;
        if (product.category === 'Single Origin') score += 10;
      }

      // 3. Roast Affinity
      if (roastPref && roastPref !== 'No preference') {
        if (product.roastLevel === roastPref) {
          score += 25;
        } else if (Math.abs(getRoastWeight(product.roastLevel) - getRoastWeight(roastPref as any)) <= 1) {
          score += 10; // next closest roast
        }
      }

      // 4. Flavor Tag Affinity
      flavorPref.forEach((f) => {
        const matchesNote = product.aromaticNotes.some(note => 
          note.toLowerCase().includes(f.toLowerCase())
        );
        if (matchesNote) {
          score += 15;
        }
      });

      // Clamp score to max 98% (looks authentic) and min 30%
      const matchPct = Math.min(98, Math.max(35, score));

      return { product, score: matchPct };
    });

    // Sort descending by score
    const sorted = scores.sort((a, b) => b.score - a.score);
    setResults(sorted);
    setStep(5); // Show results step
  };

  const getRoastWeight = (r: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark' | 'N/A') => {
    switch(r) {
      case 'Light': return 1;
      case 'Medium': return 2;
      case 'Medium-Dark': return 3;
      case 'Dark': return 4;
      default: return 2;
    }
  };

  const handleResetQuiz = () => {
    setStep(1);
    setBrewMethod('');
    setMilkPref('');
    setFlavorPref([]);
    setRoastPref('');
    setResults([]);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6" id="bean-matcher-section">
      <div className="text-center space-y-2 mb-8">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider bg-amber-100 text-amber-800 uppercase">
          AI Taste Profiler
        </span>
        <h2 className="text-2xl sm:text-4xl font-sans font-extrabold tracking-tight text-stone-900">
          Find Your Perfect Blue Tokai Match
        </h2>
        <p className="text-sm text-stone-500 font-sans max-w-xl mx-auto">
          Answer 4 quick barista questions to unlock custom matching metrics across Indian specialty farms.
        </p>
      </div>

      {step < 5 && (
        <div className="bg-white rounded-xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6" id="quiz-question-card">
          {/* Progress bar */}
          <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-[#0c2340] h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs text-stone-400 font-mono">
            <span>QUESTION {step} OF 4</span>
            <span className="font-bold text-[#0c2340]">{step * 25}% COMPLETE</span>
          </div>

          {/* Q1: Brew Method */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-bold text-stone-900">
                1. How do you prepare your coffee at home?
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Pour Over', desc: 'V60, Chemex, Filters' },
                  { name: 'French Press', desc: 'Plungers & Steepers' },
                  { name: 'Aeropress', desc: 'Swift & Sweet' },
                  { name: 'Espresso', desc: 'Pressure Machines' },
                  { name: 'Moka Pot', desc: 'Stovetop Syrups' },
                  { name: 'Instant', desc: 'Just Drip & Stir' }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setBrewMethod(item.name);
                      setStep(2);
                    }}
                    className={`p-4 rounded-lg border text-left font-sans transition-all ${
                      brewMethod === item.name 
                        ? 'border-[#0c2340] bg-blue-50/20 ring-2 ring-[#0c2340]/10 font-bold' 
                        : 'border-stone-200 hover:border-stone-400 bg-white'
                    }`}
                  >
                    <span className="text-xs font-bold text-stone-900 block">{item.name}</span>
                    <span className="text-[10px] text-stone-500 font-normal block mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Q2: Milk Preferences */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-bold text-stone-900">
                2. Do you add milk or dairy alternatives to your coffee?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: 'With Milk', desc: 'Lattes, Cappuccinos, Flat Whites. Prefers bold beans that pierce through milk sweetness.' },
                  { name: 'Black Only', desc: 'Espressos, clear Pour Overs. Prefers complex, clean, fruit or floral acidity.' },
                  { name: 'Occasionally / Either', desc: 'Versatile daily drinkers that shift perfectly with or without creamer.' }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setMilkPref(item.name);
                      setStep(3);
                    }}
                    className={`p-4 rounded-lg border text-left font-sans transition-all ${
                      milkPref === item.name 
                        ? 'border-[#0c2340] bg-blue-50/20 ring-2 ring-[#0c2340]/10 font-bold' 
                        : 'border-stone-200 hover:border-stone-400 bg-white'
                    }`}
                  >
                    <span className="text-xs font-bold text-stone-900 block">{item.name}</span>
                    <span className="text-[10px] text-stone-500 font-normal block mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(1)}
                className="text-stone-500 hover:text-stone-900 font-mono text-xs font-bold block pt-4"
              >
                ← Back
              </button>
            </div>
          )}

          {/* Q3: Flavor Profile Preference */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-bold text-stone-900">
                3. Which flavor profiles entice your palate? (Select all that apply)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { tag: 'chocolate', label: 'Dark Cocoa / Fudge' },
                  { tag: 'nut', label: 'Toasted Almonds / Walnut' },
                  { tag: 'fruit', label: 'Vibrant Fruit / Figs / Citrus' },
                  { tag: 'honey', label: 'Molasses / Brown Sugar Sweet' },
                  { tag: 'floral', label: 'Jasmine / White Blossoms' }
                ].map((item) => {
                  const isSelected = flavorPref.includes(item.tag);
                  return (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => handleFlavorToggle(item.tag)}
                      className={`p-4 rounded-lg border text-left font-sans transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'border-[#0c2340] bg-blue-50/25 ring-1 ring-[#0c2340] font-bold' 
                          : 'border-stone-200 hover:border-stone-400 bg-white'
                      }`}
                    >
                      <span className="text-xs text-stone-800">{item.label}</span>
                      {isSelected && <Check className="h-4 w-4 text-[#0c2340]" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="text-stone-500 hover:text-stone-900 font-mono text-xs font-bold"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-5 py-2 hover:bg-stone-150 bg-stone-100 text-stone-800 rounded-full font-sans text-xs font-bold flex items-center space-x-1.5"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Q4: Roast Preferences */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-bold text-stone-900">
                4. Select your preferred roasting roast density
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: 'Light', desc: 'Delicate, highly acidic, tea-like flora.' },
                  { name: 'Medium', desc: 'Balanced honeyed sweetness, classic breakfasts.' },
                  { name: 'Medium-Dark', desc: 'Toasted nuts, chocolatey, low-acid, heavy structure.' },
                  { name: 'Dark', desc: 'Bold, deep smoky cocoa, highly robust.' },
                  { name: 'No preference', desc: 'Surprise me based on other indicators.' }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setRoastPref(item.name)}
                    className={`p-4 rounded-lg border text-left font-sans transition-all ${
                      roastPref === item.name 
                        ? 'border-[#0c2340] bg-blue-50/20 ring-2 ring-[#0c2340]/10 font-bold' 
                        : 'border-stone-200 hover:border-stone-400 bg-white'
                    }`}
                  >
                    <span className="text-xs font-bold text-stone-900 block">{item.name}</span>
                    <span className="text-[10px] text-stone-500 font-normal block mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                <button
                  onClick={() => setStep(3)}
                  className="text-stone-500 hover:text-stone-900 font-mono text-xs font-bold"
                >
                  ← Back
                </button>
                <button
                  onClick={handleCalculateMatch}
                  className="px-6 py-2.5 bg-[#0c2340] hover:bg-blue-950 text-[#fcfbf7] rounded-full font-sans text-xs font-bold flex items-center space-x-1.5 shadow"
                >
                  <span>Build Matches</span>
                  <Sparkles className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ RESULTS */}
      {step === 5 && results.length > 0 && (
        <div className="space-y-6" id="quiz-results-view">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-sans font-bold text-emerald-900 text-sm flex items-center space-x-1 px-1">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Brew Match Successful!</span>
              </h3>
              <p className="text-xs text-emerald-700 font-sans">We've computed customized coffee estate matching levels for your taste buds.</p>
            </div>
            <button
              onClick={handleResetQuiz}
              className="text-[#0c2340] hover:text-amber-600 flex items-center space-x-1 text-xs font-sans font-bold"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry Quiz</span>
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
              The Best Match For You
            </h3>

            {/* Ultimate Match Highlight */}
            {(() => {
              const bestMatch = results[0];
              return (
                <div className="bg-white border-2 border-[#0c2340] rounded-xl overflow-hidden shadow-md flex flex-col md:flex-row relative">
                  {/* Match Match indicator */}
                  <div className="absolute top-4 left-4 bg-amber-400 text-slate-900 font-mono text-xs font-black px-3 py-1.5 rounded-full shadow-lg z-10 flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 animate-spin text-amber-900" style={{ animationDuration: '3s' }} />
                    <span>{bestMatch.score}% MATCH MATCH</span>
                  </div>

                  {/* Image */}
                  <div className="h-48 md:h-auto md:w-2/5 shrink-0 bg-stone-100">
                    <img 
                      src={bestMatch.product.image} 
                      alt={bestMatch.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>

                  {/* Details */}
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono tracking-widest bg-stone-100 text-stone-600 uppercase font-black px-2 py-0.5 rounded">
                        {bestMatch.product.category}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-sans font-extrabold text-stone-950">
                        {bestMatch.product.name}
                      </h4>
                      <p className="text-xs text-stone-500 font-mono">
                        Estate: {bestMatch.product.estate} • Roast: {bestMatch.product.roastLevel}
                      </p>
                      <p className="text-stone-600 font-sans text-xs sm:text-sm leading-relaxed">
                        {bestMatch.product.description} This matches perfectly since you utilize a {brewMethod} and prefer {milkPref} coffees.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {bestMatch.product.aromaticNotes.map(n => (
                        <span key={n} className="text-[10px] font-sans font-semibold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200/30">
                          {n}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-stone-150 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono text-stone-400 block uppercase font-bold">Standard Bag Price</span>
                        <span className="text-2xl font-sans font-extrabold text-stone-900">₹{bestMatch.product.price}</span>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => onOpenProduct(bestMatch.product)}
                          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-sans font-bold"
                        >
                          Story Details
                        </button>
                        <button
                          onClick={() => onAddToCart(bestMatch.product, 1, 'Whole Beans')}
                          className="px-4 py-2.5 bg-[#0c2340] hover:bg-blue-900 text-white rounded-lg text-xs font-sans font-bold flex items-center space-x-1"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add to Basket</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Secondary runner ups */}
            {results.length > 1 && (
              <div className="space-y-3 pt-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
                  Alternative Recommended Cups
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.slice(1, 3).map((item) => (
                    <div 
                      key={item.product.id} 
                      className="bg-white border border-stone-200 hover:border-amber-400/50 p-4.5 rounded-xl shadow-sm flex space-x-4 items-start"
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover shrink-0 bg-stone-150" 
                      />
                      <div className="space-y-1.5 flex-1 select-none">
                        <div className="flex justify-between items-start">
                          <h4 className="font-sans font-bold text-stone-900 text-sm truncate max-w-[130px]">
                            {item.product.name}
                          </h4>
                          <span className="font-mono text-[10px] text-amber-600 bg-amber-50 font-bold px-1.5 py-0.5 rounded-full shrink-0">
                            {item.score}% match
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 font-sans line-clamp-1">
                          {item.product.estate}
                        </p>
                        <div className="flex justify-between items-center pt-2 gap-2">
                          <span className="text-xs font-sans font-extrabold text-stone-950">₹{item.product.price}</span>
                          <button
                            onClick={() => onAddToCart(item.product, 1, 'Whole Beans')}
                            className="bg-[#0c2340]/10 hover:bg-[#0c2340] hover:text-white text-[#0c2340] px-2.5 py-1 rounded text-[10px] font-sans font-bold flex items-center space-x-1 transition-colors"
                          >
                            <ShoppingCart className="h-3 w-3" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
