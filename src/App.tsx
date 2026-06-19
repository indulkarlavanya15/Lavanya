import React, { useState } from 'react';
import Header from './components/Header';
import CoffeeCatalog from './components/CoffeeCatalog';
import SubscriptionForm from './components/SubscriptionForm';
import BrewingAssistant from './components/BrewingAssistant';
import BeanMatcher from './components/BeanMatcher';
import LiveChat from './components/LiveChat';
import ReviewsList from './components/ReviewsList';
import CheckoutModal from './components/CheckoutModal';
import LoginModal from './components/LoginModal';
import { PRODUCT_REVIEWS, COFFEE_PRODUCTS } from './data';
import { CartItem, SubscriptionConfig, ProductReview, CoffeeProduct } from './types';
import { Coffee, ShieldCheck, Truck, Sparkles, Award, Star, Mail, Phone, ChevronRight, Check } from 'lucide-react';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState('shop');

  // Interactive Search State (linked to from Header and passed to catalog)
  const [searchQuery, setSearchQuery] = useState('');

  // E-commerce states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionConfig[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>(PRODUCT_REVIEWS);

  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(true); // default true for outstanding personalized tester feel
  const [userName, setUserName] = useState('Lavanya Indulkar');
  const [userEmail, setUserEmail] = useState('indulkarlavanya15@gmail.com');

  // Popup overlay switches
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [highlightProduct, setHighlightProduct] = useState<CoffeeProduct | null>(null);

  // Newsletter Email Subscriber State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Cart operations
  const handleAddToCart = (product: CoffeeProduct, quantity: number, grindOption: string) => {
    const cartItemId = `${product.id}-${grindOption}`;
    setCart((prev) => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item => item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { id: cartItemId, product, quantity, grindOption }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartItemId: string, newQty: number) => {
    setCart((prev) => prev.map(item => item.id === cartItemId ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter(item => item.id !== cartItemId));
  };

  // Subscription operations
  const handleAddSubscription = (subConfig: SubscriptionConfig) => {
    setSubscriptions((prev) => [...prev, subConfig]);
    setCartOpen(true);
  };

  const handleRemoveSubscription = (subId: string) => {
    setSubscriptions((prev) => prev.filter(sub => sub.id !== subId));
  };

  // Review operations
  const handleAddReview = (newReview: ProductReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  // Login operations
  const handleLoginSuccess = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserEmail('');
  };

  const handleTriggerLoginBtn = () => {
    if (isLoggedIn) {
      if (window.confirm(`Currently authenticated as ${userName}. Would you like to logout?`)) {
        handleLogout();
      }
    } else {
      setLoginOpen(true);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0) + subscriptions.length;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-800 flex flex-col justify-between font-sans" id="applet-main-frame">
      {/* Header Bar and Centered Brand menu routing */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        openCart={() => setCartOpen(true)}
        onLoginClick={handleTriggerLoginBtn}
        isLoggedIn={isLoggedIn}
        userName={userName}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-12">
        
        {/* Dynamic greeting banner for logged-in Member */}
        {isLoggedIn && activeTab === 'shop' && (
          <div className="bg-[#fcfbf7] border-l-4 border-amber-400 p-4.5 rounded-r-xl shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-in" id="personalized-member-badge">
            <div className="space-y-1 font-sans">
              <h5 className="font-bold text-stone-900 text-sm flex items-center">
                <Award className="h-4 w-4 text-amber-500 mr-1.5 animate-bounce" />
                <span>Premium Café Vendôme Alliance Member</span>
              </h5>
              <p className="text-xs text-stone-500">
                Welcome back, <strong>{userName}</strong>. Check out our fresh seasonal roasts! Use Coupon code <strong>FIRSTROAST</strong> during checkout to save 15% on your entire basket.
              </p>
            </div>
            
            <div className="flex items-center space-x-2 text-xs font-mono text-stone-400">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping-slow" />
              <span>Roasting: Mysore estate fresh lot scheduled active</span>
            </div>
          </div>
        )}

        {/* Dynamic Route views switching */}
        <section id="dynamic-content-stage">
          {activeTab === 'shop' && (
            <CoffeeCatalog 
              onAddToCart={handleAddToCart}
              onNavigateToQuiz={() => setActiveTab('matcher')}
              onNavigateToTab={(tabId) => setActiveTab(tabId)}
              searchQuery={searchQuery}
            />
          )}

          {activeTab === 'matcher' && (
            <BeanMatcher 
              onAddToCart={handleAddToCart}
              onOpenProduct={(prod) => {
                // Open product page detail instantly by scrolling to browse catalog
                setActiveTab('shop');
                setTimeout(() => {
                  const targetEl = document.getElementById(`product-card-${prod.id}`);
                  if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                    targetEl.click();
                  }
                }, 150);
              }}
            />
          )}

          {activeTab === 'subscription' && (
            <SubscriptionForm onAddSubscription={handleAddSubscription} />
          )}

          {activeTab === 'brew' && (
            <BrewingAssistant />
          )}

          {activeTab === 'support' && (
            <LiveChat />
          )}
        </section>

        {/* Live Social proof component: Testimonials/Reviews visible at the bottom of the home shopping layout */}
        {activeTab === 'shop' && (
          <div className="border-t border-stone-200 pt-12 space-y-6" id="social-proof-frame">
            <div className="max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0c2340] block">Pure Coffee Devotion</span>
              <h3 className="font-sans font-black text-2xl text-stone-950 mt-1 uppercase">
                Café Vendôme Client Feeds
              </h3>
              <p className="text-xs text-stone-500 font-sans leading-relaxed mt-1">Read sensory feedback submitted by real specialty home baristas across different estates.</p>
            </div>
            <ReviewsList reviews={reviews} onAddReview={handleAddReview} />
          </div>
        )}
      </main>

      {/* Solid Brand footer representation matching Cafe Vendome specs */}
      <footer className="bg-[#0b1c31] text-stone-400 font-sans text-xs pt-12 pb-6 border-t border-blue-950/60 mt-16" id="brand-footer-frame">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-blue-900/40">
          
          {/* Logo brand and newsletter description */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-amber-400 text-slate-900 p-2 rounded-full font-serif font-black flex items-center justify-center h-8 w-8 text-sm">
                V
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight block uppercase leading-none">
                  Café Vendôme
                </span>
                <span className="font-mono text-[8px] tracking-[0.35em] text-amber-400 block uppercase font-bold text-left mt-0.5">
                  Maison de Café
                </span>
              </div>
            </div>
            <p className="text-stone-300 leading-relaxed text-[11px] max-w-sm">
              We grow, source and sample India's most extraordinary sustainable specialty Arabica beans. Meticulously profile-roasted in our state-of-the-art micro roastery to produce pristine, sweet extractions.
            </p>
            
            <div className="space-y-1.5 text-[11px] text-stone-450 pt-2">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Licensed Specialty Coffee Alliance (SCA) 84+ Grade</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Free Express Sourcing on Baskets &gt; ₹599</span>
              </div>
            </div>
          </div>

          {/* Quick links Columns */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-bold text-white uppercase text-[10px] tracking-widest text-amber-400">SHOP SELECTIONS</h5>
            <div className="flex flex-col space-y-2 text-[11px]">
              <button onClick={() => { setActiveTab('shop'); }} className="text-left hover:text-white transition-colors cursor-pointer">Single Origin Estates</button>
              <button onClick={() => { setActiveTab('shop'); }} className="text-left hover:text-white transition-colors cursor-pointer">Signature Espresso Blends</button>
              <button onClick={() => { setActiveTab('subscription'); }} className="text-left hover:text-white transition-colors cursor-pointer">Custom Subscriptions</button>
              <button onClick={() => { setActiveTab('brew'); }} className="text-left hover:text-white transition-colors cursor-pointer">Pour Over & AeroPress gear</button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="font-bold text-white uppercase text-[10px] tracking-widest text-[#b9a164]">ABOUT VENDÔME</h5>
            <div className="flex flex-col space-y-2 text-[11px]">
              <button onClick={() => { setActiveTab('shop'); }} className="text-left hover:text-white transition-colors cursor-pointer">Our Sourcing Estate story</button>
              <button onClick={() => { setActiveTab('support'); }} className="text-left hover:text-white transition-colors cursor-pointer">Barista Consultation</button>
              <button onClick={() => { setActiveTab('brew'); }} className="text-left hover:text-white transition-colors cursor-pointer">Roast Schedule details</button>
            </div>
          </div>

          {/* News letter signup & Return parameters details (PRD Section 5.9) */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-bold text-white uppercase text-[10px] tracking-widest text-amber-400">RETURNS POLICY COORDINATES</h5>
            <p className="text-stone-300 leading-relaxed text-[11px]">
              <strong>Return Policy:</strong> Since beans are custom-roasted fresh on daily orders, we cannot accept return packages. However, if your bags arrived damp, wet, or with incorrect grind parameters, ping us via Live Chat! We will immediately dispatch a fresh replacement lot.
            </p>

            {/* Newsletter form signup */}
            <div className="pt-2 border-t border-blue-900/30">
              <span className="text-[10px] font-mono text-stone-300 block uppercase font-bold mb-1.5">Join the Mailing List</span>
              
              {newsletterSubscribed ? (
                <div className="p-2 bg-emerald-950/40 text-emerald-300 rounded border border-emerald-900 text-[10.5px] flex items-center space-x-1">
                  <Check className="h-4 w-4" />
                  <span>Subscribed! Welcome to the Café family.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex space-x-2">
                  <input
                    type="email"
                    required
                    placeholder="email@address.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-slate-900/50 border border-white/10 text-xs px-3 py-1.5 rounded-lg text-white placeholder-stone-500 outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-stone-950 font-sans font-bold text-[10.5px] uppercase tracking-wide rounded-lg transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Copyright Coordinates bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-stone-500 gap-4">
          <p>© 2026 Café Vendôme India. Handcrafted micro-lot roasting traceabilities.</p>
          <div className="flex space-x-4">
            <span className="hover:text-amber-400 cursor-pointer">Privacy coordinates</span>
            <span>•</span>
            <span className="hover:text-amber-400 cursor-pointer">Sourcing integrity standards</span>
            <span>•</span>
            <span className="hover:text-amber-400 cursor-pointer">T&amp;C</span>
          </div>
        </div>
      </footer>

      {/* Checkout Drawer panel */}
      {cartOpen && (
        <CheckoutModal
          cart={cart}
          subscriptions={subscriptions}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onRemoveSubscription={handleRemoveSubscription}
          onClose={() => setCartOpen(false)}
          onClearCart={() => {
            setCart([]);
            setSubscriptions([]);
          }}
        />
      )}

      {/* Auth Modal Overlay */}
      {loginOpen && (
        <LoginModal
          onClose={() => setLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
