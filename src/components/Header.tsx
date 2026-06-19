import React, { useState } from 'react';
import { Coffee, ShoppingCart, User, Search, X, Sparkles, FileText, BookOpen, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  onLoginClick: () => void;
  isLoggedIn: boolean;
  userName: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  onLoginClick,
  isLoggedIn,
  userName,
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const menuItems = [
    { id: 'shop', label: 'Our Coffee', icon: Coffee },
    { id: 'matcher', label: 'Bean Matcher', icon: Sparkles },
    { id: 'subscription', label: 'Subscriptions', icon: FileText },
    { id: 'brew', label: 'Brew Guides', icon: BookOpen },
    { id: 'support', label: 'Barista Support', icon: HelpCircle }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0c2340] text-[#fcfbf7] shadow-xl border-b border-blue-950/70" id="cafe-vendome-header">
      {/* Top Banner Alert Strip */}
      <div className="bg-amber-400 text-stone-900 text-[10px] md:text-xs font-mono font-bold py-1.5 px-4 text-center tracking-widest uppercase transition-opacity">
        ✦ Free Express Shipping Across India on Orders Above ₹599 ✦
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Left Column: Navigation menu for medium & large desktop */}
          <nav className="hidden lg:flex space-x-1 items-center flex-1 justify-start" id="navigation-left-wing">
            {menuItems.map((item) => {
              const ItemIcon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-full font-sans text-xs uppercase font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-amber-400 text-stone-900 shadow-sm' 
                      : 'text-stone-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <ItemIcon className="h-3 w-3 mr-1" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile hamburger menu button */}
          <div className="lg:hidden flex items-center flex-1 justify-start">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-stone-200 hover:text-white rounded-md hover:bg-white/5 focus:outline-none cursor-pointer"
              aria-label="Open secondary menu"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6 stroke-[1.8]" />
              ) : (
                <div className="space-y-1.5 py-1">
                  <span className="block w-6 h-0.5 bg-stone-100" />
                  <span className="block w-6 h-0.5 bg-stone-100" />
                  <span className="block w-4 h-0.5 bg-stone-100" />
                </div>
              )}
            </button>
          </div>

          {/* Center Column: Distinctive Brand logo matching Bombay Island style */}
          <div 
            onClick={() => handleNavClick('shop')} 
            className="flex flex-col items-center justify-center cursor-pointer select-none py-1 group px-4 z-20 text-center"
            id="brand-logo-frame"
          >
            <span className="font-serif text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-[#fcfbf7] block leading-none transform group-hover:scale-[1.01] transition-transform duration-200">
              Café Vendôme
            </span>
            <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.35em] text-amber-400 block uppercase font-bold leading-none mt-1">
              • Maison de Café •
            </span>
          </div>

          {/* Right Column: Interaction Search Bar + User + Cart triggers */}
          <div className="flex items-center justify-end flex-1 space-x-1 sm:space-x-3" id="utility-right-wing">
            
            {/* Expanded elegant search toggle */}
            <div className={`relative flex items-center transition-all duration-300 ${searchOpen ? 'w-40 sm:w-64' : 'w-8'}`}>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full hover:bg-white/15 text-stone-200 hover:text-amber-400 transition-colors z-10 cursor-pointer"
                title="Search coffee"
              >
                {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              </button>
              
              {searchOpen && (
                <input
                  type="text"
                  placeholder="Search our roasts..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeTab !== 'shop') {
                      setActiveTab('shop');
                    }
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-40 sm:w-64 pl-3 pr-10 py-1.5 bg-slate-900/60 border border-white/20 text-[#fcfbf7] placeholder-stone-400 text-xs rounded-full font-sans focus:outline-none focus:border-amber-400 focus:bg-[#061426]/90 transition-all"
                />
              )}
            </div>

            {/* User Session login trigger */}
            <button
              onClick={onLoginClick}
              id="user-auth-btn"
              className="flex items-center space-x-1 text-xs text-[#fcfbf7] hover:text-amber-400 font-sans border border-white/10 hover:border-amber-400 px-2 sm:px-3 py-1.5 rounded-full transition-all duration-200 bg-slate-900/30 cursor-pointer"
            >
              <User className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline font-bold uppercase tracking-wider text-[10px]">
                {isLoggedIn ? `Hey, ${userName.split(' ')[0]}` : 'Login'}
              </span>
            </button>

            {/* Shopping Cart button trigger */}
            <button
              id="cart-trigger-btn"
              onClick={openCart}
              className="relative p-2 rounded-full hover:bg-white/15 text-[#fcfbf7] hover:text-amber-400 transition-colors cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-5.5 w-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-slate-950 font-sans font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0c2340] shadow animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown full screen menu when open */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-blue-950/60 bg-[#0a1b2f] pb-4 animate-fade-in" id="mobile-dropdown-panel">
            <nav className="flex flex-col space-y-2 pt-3 px-2">
              {menuItems.map((item) => {
                const ItemIcon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-sans text-xs uppercase font-bold tracking-wider transition-colors ${
                      isActive 
                        ? 'bg-amber-400 text-stone-900' 
                        : 'text-stone-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <ItemIcon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Mobile quick tab navigation row (always present on mobile/tablet screens for instant fluid toggles) */}
        <div className="flex lg:hidden justify-around py-2 px-1 border-t border-blue-950/40 bg-[#091a2e]/80 items-center overflow-x-auto gap-1" id="mobile-quick-navigation">
          {menuItems.map((item) => {
            const ItemIcon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center py-1.5 px-2 rounded-lg min-w-[55px] text-center transition-colors cursor-pointer ${
                  isActive ? 'text-amber-400' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <ItemIcon className="h-4 w-4 mb-0.5" />
                <span className="text-[8px] font-sans uppercase font-bold tracking-wider whitespace-nowrap">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
