import React, { useState } from 'react';
import { 
  Search, Star, ChevronRight, Filter, ShieldCheck, Heart, Coffee, 
  Layers, Flame, Award, Truck, Sparkles, CheckCircle, ArrowRight,
  PackageCheck, ArrowRightLeft, Clock, ShoppingBag
} from 'lucide-react';
import { CoffeeProduct, CoffeeCategory } from '../types';
import { COFFEE_PRODUCTS, GRIND_OPTIONS } from '../data';
import HeroCarousel from './HeroCarousel';

interface CoffeeCatalogProps {
  onAddToCart: (product: CoffeeProduct, quantity: number, grindOption: string) => void;
  onNavigateToQuiz: () => void;
  onNavigateToTab: (tabId: string) => void;
  searchQuery: string;
}

export default function CoffeeCatalog({ 
  onAddToCart, 
  onNavigateToQuiz, 
  onNavigateToTab, 
  searchQuery 
}: CoffeeCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<CoffeeCategory | 'All'>('All');
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [roastFilter, setRoastFilter] = useState<'All' | 'Light' | 'Medium' | 'Medium-Dark' | 'Dark'>('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<CoffeeProduct | null>(null);
  const [grindSelection, setGrindSelection] = useState('Whole Beans');
  const [quantity, setQuantity] = useState(1);
  const [beginnerModalOpen, setBeginnerModalOpen] = useState(false);

  // Active query merges global search from header with local search bar
  const activeSearchQuery = searchQuery || localSearchQuery;

  // Filter products for catalog grid
  const filteredProducts = COFFEE_PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesRoast = roastFilter === 'All' || product.roastLevel === roastFilter;
    const matchesSearch = 
      product.name.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
      product.estate.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
      product.aromaticNotes.some(note => note.toLowerCase().includes(activeSearchQuery.toLowerCase()));
    
    return matchesCategory && matchesRoast && matchesSearch;
  });

  const bestSellers = COFFEE_PRODUCTS.filter(p => p.id === 'vendome-house' || p.id === 'mysore-estate' || p.id === 'nilgiri-reserve' || p.id === 'chico-blend');

  // Toggle favorite bean
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const handleOpenProduct = (product: CoffeeProduct) => {
    setSelectedProduct(product);
    setGrindSelection(product.category === 'Equipment' || product.category === 'Instant' ? 'N/A' : 'Whole Beans');
    setQuantity(1);
  };

  const handleQuickAdd = (product: CoffeeProduct, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultGrind = product.category === 'Equipment' || product.category === 'Instant' ? 'N/A' : 'Whole Beans';
    onAddToCart(product, 1, defaultGrind);
  };

  const handleModalAdd = () => {
    if (selectedProduct) {
      onAddToCart(selectedProduct, quantity, grindSelection);
      setSelectedProduct(null);
    }
  };

  return (
    <div className="space-y-16" id="cafe-vendome-home-catalog">
      
      {/* 5.2 Hero Carousel (Bombay Island Styled Carousel) */}
      <section id="homepage-hero-carousel">
        <HeroCarousel onNavigate={onNavigateToTab} />
      </section>

      {/* 5.3 Category Shortcuts Strip (Bombay/Blue Tokai Hybrid) */}
      <section className="space-y-4" id="category-shortcuts-strip">
        <div className="text-center">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-600 block">Savor and Select</span>
          <h2 className="font-sans text-xl sm:text-2xl font-black text-stone-900 mt-1 uppercase">Shop Specialties By Category</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-5xl mx-auto px-2">
          {[
            {
              label: 'Roasted Beans',
              desc: 'Single Origins & Blends',
              refAction: () => { setSelectedCategory('Single Origin'); setSelectedCategory('All'); setRoastFilter('All'); },
              icon: Coffee,
              color: 'border-amber-300 bg-amber-50/40 text-stone-900'
            },
            {
              label: 'Equipment & Gear',
              desc: 'V60, Moka Pots, Papers',
              refAction: () => { setSelectedCategory('Equipment'); },
              icon: Layers,
              color: 'border-[#143154]/20 bg-blue-50/10 text-stone-900'
            },
            {
              label: 'Subscriptions',
              desc: 'Doorstep Batches',
              refAction: () => { onNavigateToTab('subscription'); },
              icon: Award,
              color: 'border-emerald-300 bg-emerald-50/20 text-stone-900'
            },
            {
              label: 'Taste Profiler',
              desc: 'Find Your Golden Beans',
              refAction: () => { onNavigateToQuiz(); },
              icon: Sparkles,
              color: 'border-purple-300 bg-purple-50/20 text-stone-900'
            },
            {
              label: 'Barista Guides',
              desc: 'Brewing Timers',
              refAction: () => { onNavigateToTab('brew'); },
              icon: Clock,
              color: 'border-rose-300 bg-rose-50/20 text-stone-900'
            }
          ].map((tile, i) => {
            const TileIcon = tile.icon;
            return (
              <button
                key={i}
                onClick={tile.refAction}
                className={`p-4 border rounded-xl hover:shadow-md text-left transition-all duration-300 transform hover:-translate-y-0.5 group cursor-pointer ${tile.color}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-white shadow-xs">
                    <TileIcon className="h-5 w-5 text-[#0c2340] group-hover:rotate-12 transition-transform" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-stone-900">{tile.label}</h3>
                <p className="font-sans text-[10px] text-stone-500 mt-0.5 line-clamp-1">{tile.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5.7 About / Why Us Trust Strip (Bombay Island "India's Finest Coffee Selection") */}
      <section className="bg-[#fcfbf8] rounded-2xl border border-stone-200 p-8 shadow-xs" id="brand-trust-strip">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-stone-200">
          
          <div className="space-y-2 p-4 md:p-0">
            <div className="mx-auto w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
              <Award className="h-5 w-5 stroke-[2.2]" />
            </div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wide text-stone-900">100% Arabica Specialty</h4>
            <p className="font-sans text-[11px] text-stone-500 max-w-xs mx-auto leading-relaxed">
              We exclusively source handprocessed coffee berries scoring 84+ SCAA points from single-estate Indian elevations.
            </p>
          </div>

          <div className="space-y-2 p-4 md:p-x-4 md:p-y-0">
            <div className="mx-auto w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
              <Flame className="h-5 w-5 stroke-[2.2]" />
            </div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wide text-stone-900">Daily Micro-Batch Roasts</h4>
            <p className="font-sans text-[11px] text-stone-500 max-w-xs mx-auto leading-relaxed">
              Roasted in micro-lots daily under state-of-the-art curves and shipped within 24 hours of cooling.
            </p>
          </div>

          <div className="space-y-2 p-4 md:p-x-4 md:p-y-0">
            <div className="mx-auto w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
              <Truck className="h-5 w-5 stroke-[2.2]" />
            </div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wide text-stone-900">Free Express Delivery</h4>
            <p className="font-sans text-[11px] text-stone-500 max-w-xs mx-auto leading-relaxed">
              Dispatched with premium courier tracking and absolutely free for all baskets totaling ₹599 or more.
            </p>
          </div>

          <div className="space-y-2 p-4 md:p-0">
            <div className="mx-auto w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-800">
              <Heart className="h-5 w-5 stroke-[2.2]" />
            </div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wide text-stone-900">Fresh Replacement Guarantee</h4>
            <p className="font-sans text-[11px] text-stone-500 max-w-xs mx-auto leading-relaxed">
              No compromises on taste quality. If your bag arrives damp or with suboptimal grind cuts, we immediately dispatch a fresh bag!
            </p>
          </div>

        </div>
      </section>

      {/* 5.4 Bestseller Coffees Carousel Segment */}
      <section className="space-y-6" id="bestseller-coffees-carousel">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0c2340]">Our Crowning Achievements</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black text-stone-950 mt-1 uppercase">Best-Selling Blends</h2>
          </div>
          <button
            onClick={() => { setSelectedCategory('All'); setSelectedCategory('Single Origin'); }}
            className="text-xs font-mono font-bold text-[#0c2340] hover:text-amber-600 flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Horizontal Scroll track */}
        <div className="flex space-x-6 overflow-x-auto pb-4 pt-1 px-1 scrollbar-thin scrollbar-thumb-stone-200" id="bestseller-scroll-container">
          {bestSellers.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <div
                key={product.id}
                onClick={() => handleOpenProduct(product)}
                className="min-w-[280px] sm:min-w-[320px] max-w-[320px] bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-lg overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Visual Image Banner with hover magnification */}
                <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category badging */}
                  <span className="absolute top-3 left-3 bg-[#0c2340]/90 text-amber-400 text-[10px] font-mono tracking-widest font-bold uppercase py-1 px-2.2 rounded">
                    {product.category}
                  </span>

                  {/* Favorite button */}
                  <button
                    onClick={(e) => toggleFavorite(product.id, e)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/90 text-stone-700 hover:text-rose-500 transition-colors shadow z-10"
                  >
                    <Heart className={`h-4.5 w-4.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  {/* Rating / Score tag overlay */}
                  {product.score && (
                    <div className="absolute bottom-3 left-3 bg-[#fcfbf7]/90 text-stone-900 border border-stone-300/60 px-2 py-0.5 rounded text-[10.5px] font-mono font-bold flex items-center space-x-1 shadow-sm">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      <span>{product.score ? `SCA ${product.score}` : 'Premium'}</span>
                    </div>
                  )}

                  {/* Hover visual highlight action overlay */}
                  <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 text-stone-900 font-sans font-bold text-xs uppercase px-4 py-2 rounded-full tracking-wider shadow-md transform scale-95 group-hover:scale-100 transition-all">
                      Configure Grind & Qty
                    </span>
                  </div>
                </div>

                {/* Card description details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-sans font-bold text-base text-stone-900 tracking-tight line-clamp-1">
                        {product.name}
                      </h3>
                      <span className="font-sans font-bold text-base text-[#0c2340]">
                        ₹{product.price}
                      </span>
                    </div>
                    
                    <p className="text-[10px] text-amber-800 font-mono font-bold uppercase tracking-wide">
                      {product.roastLevel !== 'N/A' ? `${product.roastLevel} Roast` : 'Exclusive Spec'}
                    </p>

                    <p className="text-stone-500 font-sans text-xs leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-stone-100">
                    {/* Flavor Notes listed */}
                    <div className="flex flex-wrap gap-1">
                      {product.aromaticNotes.map((note) => (
                        <span
                          key={note}
                          className="text-[9px] font-sans font-bold bg-[#faf7f0] text-stone-700 border border-stone-200/50 px-2 py-0.5 rounded-full"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    {/* Direct buy callout button */}
                    <button
                      onClick={(e) => handleQuickAdd(product, e)}
                      className="w-full py-2 bg-[#0c2340] hover:bg-slate-950 text-white rounded-lg font-sans font-bold text-[11px] uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 shadow"
                    >
                      <Coffee className="h-3.5 w-3.5 text-amber-400" />
                      <span>Buy Now (₹{product.price})</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5.5 "New to Specialty Coffee?" Section */}
      <section className="bg-stone-950 rounded-2xl overflow-hidden border border-stone-850 shadow-xl" id="beginner-guide-banner">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          
          <div className="md:col-span-6 h-[260px] md:h-[400px] relative">
            <img 
              src="https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80" 
              alt="Pour over coffee dripping masterfully"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-stone-950 via-stone-950/20 to-transparent" />
          </div>

          <div className="md:col-span-6 p-8 sm:p-12 space-y-6 text-stone-100">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Beginners Guide</span>
            </div>
            
            <h2 className="font-sans font-black text-2xl sm:text-4xl text-white uppercase leading-tight">
              New to Specialty Coffee?
            </h2>
            
            <p className="font-sans text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
              Specialty beans can feel overwhelming with all the talk of estate locations, wet fermentation curves, and micro-lot scores. We make starting simple! Click below for our interactive guide on choosing your roast, selecting your grind, and making your first incredible pour-over.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setBeginnerModalOpen(true)}
                className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-sans font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Learn More
              </button>
              
              <button
                onClick={onNavigateToQuiz}
                className="px-6 py-3 rounded-full border border-white/20 hover:border-white text-white font-sans font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Take Beans Quiz
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5.6 "Brew More, Save More" Subscription Section */}
      <section className="bg-gradient-to-b from-[#fbfaf6] to-[#f4f2ea] rounded-2xl border border-stone-200 overflow-hidden shadow-sm" id="subscription-loyalty-tier">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0c2340] bg-amber-400/20 border border-amber-400/30 px-3 py-1 rounded-full inline-block">
              SPECIALTY MEMBERSHIP
            </span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-stone-900 leading-tight">
              BREW MORE. SAVE MORE!
            </h2>
            <p className="font-sans text-sm text-stone-600 leading-relaxed max-w-xl font-light">
              Never run dry of pristine roasts! Setting up an premium Café Vendôme subscription means we automatically schedule roast runs and courier packages straight to your doorstep on your own timing.
            </p>

            {/* List of 5 numbered privileges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { n: '01', title: 'Save 20% on Every bag', d: 'Subscription orders receive instant 20% member benefits over individual retail pricing.' },
                { n: '02', title: 'Total Priority Sourcing', d: 'Get automated priority inventory holds on extremely rare, rotating small-estate micro-lots.' },
                { n: '03', title: 'Completely Elastic Plan', d: 'Skip weeks, swap whole origins, modify whole grind methods, or cancel anytime with zero fee penalties.' },
                { n: '04', title: 'Pre-Set Roast Delivery', d: 'Your beans are fresh-roasted exactly 48 hours before automated scheduled dispatch.' }
              ].map((benefit, idx) => (
                <div key={idx} className="flex space-x-3 items-start">
                  <span className="font-mono text-xs font-black text-amber-500 bg-amber-100 rounded p-1 block leading-none">{benefit.n}</span>
                  <div className="space-y-0.5">
                    <h4 className="font-sans font-bold text-xs text-stone-900">{benefit.title}</h4>
                    <p className="font-sans text-[10.5px] text-stone-500 leading-relaxed">{benefit.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA action */}
            <div className="pt-4">
              <button
                onClick={() => onNavigateToTab('subscription')}
                className="px-6 py-3 bg-[#0c2340] hover:bg-slate-900 text-[#fcfbf7] font-sans font-bold text-xs uppercase tracking-wider transition-all rounded-full shadow-md cursor-pointer"
              >
                Subscribe Now
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-80 lg:h-full rounded-xl overflow-hidden shadow">
            <img 
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" 
              alt="Bespoke subscription roast catalog bags lined up"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
          </div>

        </div>

        {/* Customized Row of 5 Icon Callouts specifying configuration steps */}
        <div className="border-t border-stone-200 bg-white grid grid-cols-5 divide-x divide-stone-200 text-center py-4.5 text-[11px] font-mono text-stone-600">
          <div className="p-2 space-y-1.5">
            <span className="text-xl block">🔢</span>
            <span className="font-black text-[9px] uppercase tracking-wide text-stone-900 block leading-none">1. Number</span>
            <span className="text-[8px] text-stone-400 hidden sm:inline block leading-none mt-0.5">1, 2 or 4 bags</span>
          </div>
          <div className="p-2 space-y-1.5">
            <span className="text-xl block">📦</span>
            <span className="font-black text-[9px] uppercase tracking-wide text-stone-900 block leading-none">2. Pack Size</span>
            <span className="text-[8px] text-stone-400 hidden sm:inline block leading-none mt-0.5">250g, 500g, 1kg</span>
          </div>
          <div className="p-2 space-y-1.5">
            <span className="text-xl block">☕</span>
            <span className="font-black text-[9px] uppercase tracking-wide text-stone-900 block leading-none">3. Coffees</span>
            <span className="text-[8px] text-stone-400 hidden sm:inline block leading-none mt-0.5">Single/House selection</span>
          </div>
          <div className="p-2 space-y-1.5">
            <span className="text-xl block">⚙️</span>
            <span className="font-black text-[9px] uppercase tracking-wide text-stone-900 block leading-none">4. Grind Size</span>
            <span className="text-[8px] text-stone-400 hidden sm:inline block leading-none mt-0.5">Filter, Espresso, Bean</span>
          </div>
          <div className="p-2 space-y-1.5">
            <span className="text-xl block">📅</span>
            <span className="font-black text-[9px] uppercase tracking-wide text-stone-900 block leading-none">5. Frequency</span>
            <span className="text-[8px] text-stone-400 hidden sm:inline block leading-none mt-0.5">1wk, 2wk, Monthly</span>
          </div>
        </div>
      </section>

      {/* Main Browse Catalog Section with dynamic header search filters */}
      <section className="space-y-6 pt-6 border-t border-stone-200" id="main-catalog-browsing-rack">
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0c2340]">Our Full Arsenal</span>
          <h2 className="font-sans text-2xl sm:text-3xl font-black text-stone-950 uppercase" id="browse-full-collection">
            Browse Full Collection
          </h2>
          <p className="text-xs text-stone-500 font-sans leading-relaxed">
            Filter our premium Indian estates and roasted manual-brewing equipment gear.
          </p>
        </div>

        {/* Dynamic Filters layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Left Wing Options filters */}
          <div className="md:col-span-3 space-y-5 bg-white p-5 border border-stone-200 rounded-xl shadow-xs" id="desktop-catalog-filters">
            
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-stone-700 flex items-center space-x-1">
                <Filter className="h-4.5 w-4.5" />
                <span>Filters</span>
              </span>
              <button
                onClick={() => { setSelectedCategory('All'); setLocalSearchQuery(''); setRoastFilter('All'); }}
                className="text-[10px] font-mono font-bold text-stone-400 hover:text-amber-600 uppercase"
              >
                Reset All
              </button>
            </div>

            {/* Keyword local search helper */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block font-bold">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
                <input
                  type="text"
                  placeholder="e.g. Cocoa, V60..."
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  className="w-full text-xs pl-8.5 pr-2 py-2 rounded border border-stone-200 text-stone-800 bg-stone-50/50 focus:outline-none focus:border-[#0c2340]"
                />
              </div>
            </div>

            {/* Roast filter selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block font-bold">Roast Profiling</label>
              <div className="flex flex-col space-y-1 text-xs">
                {['All', 'Light', 'Medium', 'Medium-Dark', 'Dark'].map((roast) => (
                  <button
                    key={roast}
                    onClick={() => setRoastFilter(roast as any)}
                    className={`text-left py-1.5 px-2.5 rounded font-sans transition-colors ${
                      roastFilter === roast 
                        ? 'bg-[#0c2340]/5 text-[#0c2340] font-bold' 
                        : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    {roast} Roast
                  </button>
                ))}
              </div>
            </div>

            {/* Premium details block */}
            <div className="bg-[#0c2340] text-stone-200 p-4 rounded-lg space-y-1 text-[10.5px] border border-blue-950">
              <span className="font-mono text-amber-400 block text-[9px] tracking-wider uppercase font-black">Roast Schedule</span>
              <p className="leading-relaxed font-sans font-light">
                All beans are roasted daily in our micro-precision commercial roasters. We package immediately using triple-layer degas valved pouches.
              </p>
            </div>

          </div>

          {/* Right Wing grid listing */}
          <div className="md:col-span-9 space-y-6">
            
            {/* Category selection row */}
            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-100" id="category-pills">
              {['All', 'Single Origin', 'Espresso Blend', 'Instant', 'Cold Brew', 'Equipment'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0c2340] text-[#fcfbf7] shadow'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {activeSearchQuery && (
              <div className="flex items-center space-x-2 text-xs font-sans text-stone-500 bg-amber-50 border border-amber-200/50 p-2.5 rounded-lg">
                <span>Active Search Filter: <strong>"{activeSearchQuery}"</strong></span>
                <button 
                  onClick={() => { setLocalSearchQuery(''); }} 
                  className="bg-amber-200 hover:bg-amber-300 text-stone-950 font-bold px-1.5 py-0.5 rounded text-[10px]"
                >
                  Clear search
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-[#fcfbf7] rounded-xl border border-dashed border-stone-200">
                <Coffee className="h-10 w-10 text-stone-300 mx-auto mb-2" />
                <h3 className="text-sm font-sans font-bold text-stone-800">No matching roasts found</h3>
                <p className="text-xs text-stone-500 font-sans mt-0.5">Try widening your filters or search keywords.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="product-grid">
                {filteredProducts.map((product) => {
                  const isFav = favorites.includes(product.id);
                  return (
                    <div
                      key={product.id}
                      onClick={() => handleOpenProduct(product)}
                      className="bg-white rounded-xl border border-stone-200 hover:border-amber-400/40 shadow-xs hover:shadow-md overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 transform hover:-translate-y-0.5 group"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-stone-50">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-black/75 text-amber-400 font-mono text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                          {product.category}
                        </span>
                        
                        <button
                          onClick={(e) => toggleFavorite(product.id, e)}
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 text-stone-600 hover:text-rose-500 shadow z-10"
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                        </button>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-sans font-bold text-sm text-stone-900 tracking-tight leading-tight line-clamp-1 group-hover:text-[#0c2340] transition-colors">
                              {product.name}
                            </h4>
                            <span className="font-sans font-bold text-sm text-[#0c2340]">
                              ₹{product.price}
                            </span>
                          </div>
                          <p className="text-[9px] font-mono text-stone-400 uppercase tracking-widest">{product.estate}</p>
                          <p className="text-stone-500 font-sans text-[11px] leading-relaxed line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {product.aromaticNotes.slice(0, 2).map(n => (
                              <span key={n} className="text-[8.5px] font-sans font-bold bg-amber-50 text-amber-800 border border-amber-100 rounded-full px-2 py-0.5">{n}</span>
                            ))}
                          </div>
                          
                          <button
                            onClick={(e) => handleQuickAdd(product, e)}
                            className="bg-amber-400 hover:bg-amber-500 hover:text-stone-950 font-sans font-black text-[9px] tracking-wider uppercase text-stone-900 px-3 py-1.5 rounded-md flex items-center space-x-1"
                          >
                            <span>Quick Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Specialty Coffee Beginner Modal Helper */}
      {beginnerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md" id="beginner-modal-overlay">
          <div className="bg-[#fcfbf9] rounded-2xl w-full max-w-lg shadow-2xl relative border border-stone-200 overflow-hidden">
            
            <div className="bg-[#0c2340] text-[#fcfbf7] p-6 text-center space-y-2 relative border-b border-blue-950">
              <button 
                onClick={() => setBeginnerModalOpen(false)}
                className="absolute top-4 right-4 text-stone-300 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors font-mono text-xs cursor-pointer h-8 w-8 flex items-center justify-center"
              >
                ✕
              </button>
              
              <div className="bg-amber-400 text-slate-900 mx-auto w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-md">
                <Coffee className="h-6 w-6 stroke-[2.2]" />
              </div>

              <span className="font-sans text-xl font-bold tracking-tight block uppercase leading-none pt-2">
                Specialty Coffee Guide
              </span>
              <p className="text-[9px] text-amber-200 uppercase font-mono tracking-widest font-semibold">Learn the craft or take the shortcut</p>
            </div>

            <div className="p-6 space-y-4 text-stone-700 text-xs font-sans">
              <p className="leading-relaxed">
                Specialty coffee represents the pinnacle of Arabica cultivation. Here are three simple secrets to buying and tasting magnificent coffee beans:
              </p>

              <div className="space-y-3">
                <div className="p-3 bg-stone-100 rounded-lg space-y-1">
                  <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[10px] text-amber-700 font-mono">1. Choose Your Ideal Roast Level</h4>
                  <p className="leading-relaxed">
                    <strong>Light Roast:</strong> Floral, tea-like, fruit notes (Nilgiri Reserve).<br />
                    <strong>Medium Roast:</strong> Balanced sweetness, milk chocolate, honey notes (Vendôme House Blend).<br />
                    <strong>Dark Roast:</strong> Bold, rich body, spices, robust wood smoke (Monsooned Malabar AA).
                  </p>
                </div>

                <div className="p-3 bg-stone-100 rounded-lg space-y-1">
                  <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[10px] text-amber-700 font-mono">2. Match the Grind with Your Equipment</h4>
                  <p className="leading-relaxed">
                    Select <strong>French Press Coarse</strong> for full-immersion plungers, <strong>Pour Over Medium</strong> for paper filter V60 cones, or <strong>Fine Grind</strong> for pressurized home stovetop espresso moka pots. Or buy <strong>Whole Beans</strong> to grind fresh at home!
                  </p>
                </div>

                <div className="p-3 bg-stone-100 rounded-lg space-y-1">
                  <h4 className="font-bold text-stone-900 uppercase tracking-wider text-[10px] text-amber-700 font-mono">3. Still Confused? Take the Quiz</h4>
                  <p className="leading-relaxed">
                    Rather than guessing, click our interactive <strong>Bean Matcher questionnaire</strong> to automatically receive profile suggestions tailored specifically to how you take your milk and morning routine!
                  </p>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => { setBeginnerModalOpen(false); onNavigateToQuiz(); }}
                  className="flex-1 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-sans font-bold text-center text-xs uppercase tracking-wider rounded-lg shadow"
                >
                  Take Bean Matcher Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setBeginnerModalOpen(false)}
                  className="py-2.5 px-4 border border-stone-200 hover:bg-stone-50 rounded-lg font-sans font-semibold text-stone-600 text-xs"
                >
                  Close Guide
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Main product dialog drawer portal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-md"
          id="product-details-modal"
        >
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto shadow-2xl relative border border-stone-200">
            <div className="relative h-56 w-full bg-stone-50">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-black/60 text-stone-200 hover:text-white p-2 rounded-full transition-colors font-mono text-sm h-8 w-8 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>

              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <span className="text-[9px] font-mono tracking-widest bg-amber-400 text-slate-950 font-bold uppercase px-2 py-0.5 rounded">
                  {selectedProduct.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-sans font-black tracking-tight leading-none">
                  {selectedProduct.name}
                </h2>
                <p className="text-stone-300 text-[10.5px] font-sans">
                  Origin: <strong>{selectedProduct.estate}</strong>
                </p>
              </div>
            </div>

            <div className="p-5 space-y-5">
              
              <div className="grid grid-cols-3 gap-3 border border-stone-100 bg-stone-50 rounded-lg p-3 text-center">
                <div>
                  <span className="text-[8px] font-mono text-stone-400 uppercase font-black block">Roast Level</span>
                  <span className="text-xs font-sans font-black text-stone-800 block mt-0.5">
                    {selectedProduct.roastLevel}
                  </span>
                </div>
                <div className="border-x border-stone-200">
                  <span className="text-[8px] font-mono text-stone-400 uppercase font-black block">Quality Grade</span>
                  <span className="text-xs font-sans font-black text-[#0c2340] block mt-0.5">
                    {selectedProduct.score ? `SCA ${selectedProduct.score}` : 'Premium'}
                  </span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-stone-400 uppercase font-black block">Sourced From</span>
                  <span className="text-xs font-sans font-black text-stone-800 block mt-0.5 truncate px-1">
                    India
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-black block">Processing Details & Body</span>
                <p className="text-stone-600 font-sans leading-relaxed">{selectedProduct.description}</p>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-black block">Aromatic Flavor Profiles</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.aromaticNotes.map((note) => (
                    <span key={note} className="px-2.5 py-1 bg-amber-50 text-amber-800 text-[10px] font-bold rounded-full border border-amber-100">
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-150 pt-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProduct.category !== 'Equipment' && selectedProduct.category !== 'Instant' && (
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block font-black">Grind Style</label>
                      <select
                        value={grindSelection}
                        onChange={(e) => setGrindSelection(e.target.value)}
                        className="w-full text-xs py-2 pl-2 pr-6 border border-stone-200 rounded text-stone-800 focus:outline-none focus:border-[#0c2340]"
                      >
                        {GRIND_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block font-black">Bag Quantity</label>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                        className="bg-stone-100 hover:bg-stone-200 h-8 w-8 rounded border border-stone-200 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-4 py-1.5 border border-stone-200 rounded font-mono text-xs font-bold text-stone-900 bg-stone-50">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(prev => prev + 1)}
                        className="bg-stone-100 hover:bg-stone-200 h-8 w-8 rounded border border-stone-200 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-stone-150 gap-4">
                  <div>
                    <span className="text-[8px] font-mono text-stone-400 uppercase block font-black">Total Cost</span>
                    <span className="text-xl font-sans font-extrabold text-[#0c2340]">₹{selectedProduct.price * quantity}</span>
                  </div>

                  <button
                    onClick={handleModalAdd}
                    className="flex-1 py-3 px-4 bg-[#0c2340] hover:bg-slate-900 text-white rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow"
                  >
                    <Coffee className="h-4 w-4 text-amber-400" />
                    <span>Add to Basket</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
