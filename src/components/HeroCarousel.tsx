import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles, Calendar, Coffee } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  ctaText: string;
  ctaActionId: string; // tab name or anchor
  accentColor: string;
}

const CAROUSEL_SLIDES: Slide[] = [
  {
    id: 1,
    title: 'Savor the Elegance of Café Vendôme',
    subtitle: '100% Traceable Single-Estate Specialty Arabica. Small-batch roasted on demand and shipped fresh directly to your cup.',
    badge: 'SCA 85+ RATED ROASTS',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Explore Single Origin',
    ctaActionId: 'shop',
    accentColor: 'bg-amber-400 text-stone-900'
  },
  {
    id: 2,
    title: 'Bespoke Coffee Subscriptions',
    subtitle: 'Brew More, Save More! Completely customize coffee origins, grind profile, pack size, and delivery frequency. Never run dry of fresh beans.',
    badge: 'SAVE UP TO 20% FOREVER',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Configure Subscription',
    ctaActionId: 'subscription',
    accentColor: 'bg-[#bba15c] text-white'
  },
  {
    id: 3,
    title: 'Find Your Golden Beans Match',
    subtitle: 'New to specialty coffee? Take our 60-second interactive flavor profiling sensory test and discover exactly what roasts fit your daily routine.',
    badge: 'INTERACTIVE SENSORY FINDER',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Begin Bean Profiler',
    ctaActionId: 'matcher',
    accentColor: 'bg-emerald-500 text-white'
  }
];

interface HeroCarouselProps {
  onNavigate: (tabId: string) => void;
}

export default function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  return (
    <div className="relative w-full h-[540px] md:h-[600px] overflow-hidden rounded-3xl shadow-2xl border border-stone-200" id="hero-carousel-scaffold">
      {/* Background Image Track */}
      {CAROUSEL_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
              isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
            }`}
          >
            {/* Image dim overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/70 to-stone-900/30 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Slide Text Panel */}
            <div className="absolute inset-0 z-20 flex items-center justify-start px-6 md:px-16 lg:px-24">
              <div className="max-w-2xl text-left space-y-6">
                
                {/* Badge component */}
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 animate-fade-in">
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#fcfbf7] uppercase">
                    {slide.badge}
                  </span>
                </div>

                {/* Main Heading title */}
                <h1 className="font-sans font-extrabold text-3xl md:text-5xl lg:text-6xl text-[#fcfbf7] leading-tight tracking-tight">
                  {slide.title}
                </h1>

                {/* Subtitle description */}
                <p className="font-sans text-sm md:text-lg text-stone-200/90 font-light leading-relaxed">
                  {slide.subtitle}
                </p>

                {/* Action CTA Button */}
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate(slide.ctaActionId)}
                    className={`px-8 py-4 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-2 ${slide.accentColor} cursor-pointer`}
                  >
                    <span>{slide.ctaText}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      })}

      {/* Manual direction Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-stone-950/45 hover:bg-stone-900 backdrop-blur-sm text-white/80 hover:text-white transition-all border border-white/10 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-stone-950/45 hover:bg-stone-900 backdrop-blur-sm text-white/80 hover:text-white transition-all border border-white/10 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2.5">
        {CAROUSEL_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/40 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
