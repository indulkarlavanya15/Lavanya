import { CoffeeProduct, BrewGuide, ProductReview } from './types';

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: 'vendome-house',
    name: 'Vendôme House Blend',
    category: 'Espresso Blend',
    roastLevel: 'Medium',
    price: 520,
    description: 'Our signature house blend. Beautifully sweet, smooth, and balanced with pronounced notes of milk chocolate, honeyed sweetness, and a hazelnut finish. Delicious both black and white.',
    estate: 'Coorg & Bilgiri Estates, Karnataka',
    aromaticNotes: ['Milk Chocolate', 'Honey', 'Toasted Hazelnut'],
    intensity: 3,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 85.5
  },
  {
    id: 'mysore-estate',
    name: 'Mysore Estate Single-Origin',
    category: 'Single Origin',
    roastLevel: 'Medium-Dark',
    price: 550,
    description: 'Freshly roasted single-estate arabica. It yields a rich, full-bodied cup boasting deep tones of dark cocoa, dried figs, and toasted almond sweetness with a clean, low-acid finish.',
    estate: 'Mysore Plateau, Karnataka',
    aromaticNotes: ['Dark Cocoa', 'Dried Figs', 'Toasted Almond'],
    intensity: 4,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 86.0
  },
  {
    id: 'nilgiri-reserve',
    name: 'Nilgiri Hills Reserve',
    category: 'Single Origin',
    roastLevel: 'Light',
    price: 580,
    description: 'Grown at high elevations in the breathtaking Nilgiri range. Highly aromatic and delicate, featuring exquisite notes of white jasmine blossoms, citrus orange peel, and crisp black tea.',
    estate: 'Nilgiri Hills High-Elevation Organic',
    aromaticNotes: ['Jasmine', 'Orange Peel', 'Black Tea'],
    intensity: 2,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 87.5
  },
  {
    id: 'monsooned-malabar',
    name: 'Monsooned Malabar AA',
    category: 'Single Origin',
    roastLevel: 'Dark',
    price: 490,
    description: 'Exposed to monsoon winds of the Malabar coast, this historic processing reduces acidity and creates a heavy, syrupy body filled with complex wood smoke, black pepper, and earthy tobacco notes.',
    estate: 'Malabar Coastline Lot 4',
    aromaticNotes: ['Wood Smoke', 'Black Pepper', 'Earthy Tobacco'],
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 84.0
  },
  {
    id: 'chico-blend',
    name: 'Café Vendôme Espresso Roast',
    category: 'Espresso Blend',
    roastLevel: 'Medium-Dark',
    price: 495,
    description: 'Engineered specifically for milk texturing. A highly robust and sweet espresso profile that easily pierces through milk with flavors of warm molasses, dark fudge, and heavy spices.',
    estate: 'Roaster\'s Signature Roast',
    aromaticNotes: ['Dark Fudge', 'Molasses', 'Warm Spices'],
    intensity: 4,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 84.8
  },
  {
    id: 'imperial-coldbrew',
    name: 'Imperial Cold Brew Blend',
    category: 'Cold Brew',
    roastLevel: 'Medium-Dark',
    price: 520,
    description: 'Coarse beans blended and optimized specifically for immersive 18-hour cold brew steeps. Extremely low bitterness, showcasing incredible smooth molasses and caramel fudge sweetness.',
    estate: 'Chikmagalur Premium Selections',
    aromaticNotes: ['Caramel Fudge', 'Molasses', 'Low Acid Smooth'],
    intensity: 4,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
    inStock: true,
    score: 85.0
  },
  {
    id: 'vendome-drip',
    name: 'Easy Pour Drip Sachet Box',
    category: 'Instant',
    roastLevel: 'N/A',
    price: 390,
    description: '10 single-serve specialty drip bags. No complex brewing gear required—simply tear open, hang over your coffee mug, and pour hot water for cafe quality at your office.',
    estate: 'Multi-Estate Micro-lots',
    aromaticNotes: ['Convenient', 'Classic Balanced', 'Cafe Quality'],
    intensity: 3,
    image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=500&q=80',
    inStock: true
  },
  {
    id: 'v60-dripper',
    name: 'Classic Ceramic Dripper (V60)',
    category: 'Equipment',
    roastLevel: 'N/A',
    price: 1950,
    description: 'The global gold-standard of hand manual pour-over filter brewing. Heavy ceramic construction with spiral inner ridges that optimize even water heat extraction and flow.',
    estate: 'Japanese High-Fired Ceramic',
    aromaticNotes: ['Clarity', 'Heat Retention', 'Premium White'],
    intensity: 1,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80',
    inStock: true
  },
  {
    id: 'classic-moka',
    name: 'Stovetop Espresso Moka Pot',
    category: 'Equipment',
    roastLevel: 'N/A',
    price: 2800,
    description: 'Traditional heavy-gauge polished aluminium stovetop espresso maker. Delivers an extraordinarily velvety, highly concentrated, rich, bold extraction perfect for home lattes.',
    estate: 'Traditional Italian Design',
    aromaticNotes: ['Bold Extraction', 'Stovetop Latte', 'Heavy Body'],
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80',
    inStock: true
  }
];

export const BREW_GUIDES: BrewGuide[] = [
  {
    id: 'v60',
    name: 'Pour Over (Hario V60)',
    description: 'An elegant method highlighting delicate floral, citrus, and sweet tea-like notes. Yields a light-bodied, sparkling cup of coffee with high clarity.',
    ratio: '1:15 (15g coffee / 225g water)',
    recommendedGrind: 'Medium-Fine (like sand)',
    waterTemp: '92°C - 94°C',
    totalTime: 180,
    difficulty: 'Intermediate',
    steps: [
      {
        id: 1,
        title: 'Preparation & Rinse',
        duration: 30,
        description: 'Place your paper filter inside the V60 dripper. Rinse thoroughly with hot water to wash out the paper taste and heat your mug. Discard the rinse water.'
      },
      {
        id: 2,
        title: 'Add Coffee & Bloom',
        duration: 30,
        description: 'Add 15g of medium-fine coffee and tap to flatten the bed. Pour 45g of hot water rapidly to wet all the grounds. Let it bloom to release CO2 bubbles.'
      },
      {
        id: 3,
        title: 'The Main Pour',
        duration: 60,
        description: 'In circular, outward-spiraling motions, slowly pour water until your scale reads 140g. Avoid pouring directly onto the paper filter margins.'
      },
      {
        id: 4,
        title: 'Final Pour & Drawdown',
        duration: 60,
        description: 'Pour the remaining hot water in a steady pattern up to 225g. Give the brewer a gentle swirl. Let the water completely drip through the grounds.'
      }
    ]
  },
  {
    id: 'frenchpress',
    name: 'Classic French Press',
    description: 'Provides a rich, heavy mouthfeel and robust body. By keeping the grounds completely immersed, it extracts deep chocolate and nutty characteristics.',
    ratio: '1:14 (20g coffee / 280g water)',
    recommendedGrind: 'Coarse (like sea salt)',
    waterTemp: '94°C',
    totalTime: 240,
    difficulty: 'Beginner',
    steps: [
      {
        id: 1,
        title: 'Add Grounds & Saturation',
        duration: 45,
        description: 'Add 20g of coarse coffee ground to the dry beaker. Pour 280g of hot water, quickly wetting all grounds. Give it a gentle stir to ensure a consistent soak.'
      },
      {
        id: 2,
        title: 'Steep & Crust Formation',
        duration: 120,
        description: 'Place the lid on the beaker with the plunger resting high up to keep heat trapped. Let the coffee brew undisturbed for two minutes.'
      },
      {
        id: 3,
        title: 'Break & Skim',
        duration: 45,
        description: 'Remove lid, use a spoon to gently break the crust of coffee that has formed at the top, allowing grounds to sink. Skim off any light, pale foam.'
      },
      {
        id: 4,
        title: 'Plunge & Decant',
        duration: 30,
        description: 'Ensure plunger mesh is clean. Slowly and steadily press the plunger down to the bottom. Serve immediately to prevent bitter over-extraction.'
      }
    ]
  },
  {
    id: 'aeropress',
    name: 'AeroPress (Inverted Method)',
    description: 'A rapid, versatile plunger method that produces direct, sweet cups. The inverted method prevents coffee dripping prematurely and maximizes flavor extraction.',
    ratio: '1:13 (16g coffee / 200g water)',
    recommendedGrind: 'Medium (like kitchen salt)',
    waterTemp: '90°C',
    totalTime: 120,
    difficulty: 'Intermediate',
    steps: [
      {
        id: 1,
        title: 'Setup & Heat',
        duration: 20,
        description: 'Assemble AeroPress inverted (plunger on bottom, chamber up). Add 16g of medium grind coffee. Wet your paper filter inside the plastic cap and keep handy.'
      },
      {
        id: 2,
        title: 'Pour & Stir',
        duration: 40,
        description: 'Pour 200g of hot water steadily. Vigorously stir back and forth for 10 seconds to ensure even saturation of all coffee bed particles.'
      },
      {
        id: 3,
        title: 'Cap & Steep',
        duration: 40,
        description: 'Screw the black cap with the wet filter tightly onto the chamber. Let it steep upside down while it continues building rich body.'
      },
      {
        id: 4,
        title: 'Flip & Press',
        duration: 20,
        description: 'Carefully flip the AeroPress onto your sturdy mug. Apply slow, steady forearm pressure downward until you hear a soft, airy hiss. Enjoy!'
      }
    ]
  }
];

export const PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    userName: 'Karan Mehra',
    productName: 'Vendôme House Blend',
    rating: 5,
    comment: 'An absolute benchmark for specialty coffee. Incredibly smooth chocolatey finish with wonderful honey highlights. The small-batch roasting here is always spot-on (bag was roasted only 3 days ago!). Outstanding as an afternoon filter or with a dash of warm oat milk.',
    date: '2026-06-12',
    verified: true
  },
  {
    id: 'rev-2',
    userName: 'Anjali Sharma',
    productName: 'Nilgiri Hills Reserve',
    rating: 5,
    comment: 'Super clean, crisp, and incredibly floral filter black coffee. It feels almost like jasmine tea with orange peel notes. If you like light roast coffees, buy this immediately. Exceptional craft!',
    date: '2026-06-15',
    verified: true
  },
  {
    id: 'rev-3',
    userName: 'Vikram Aditya',
    productName: 'Monsooned Malabar AA',
    rating: 4,
    comment: 'Incredibly bold, velvety, and dark. Gives an immediate caffeine kick in the morning. Minimal acidity, high tobacco smoke, and spices. Brilliant for standard stovetop moka pots.',
    date: '2026-05-28',
    verified: true
  },
  {
    id: 'rev-4',
    userName: 'Sneha Patel',
    productName: 'Mysore Estate Single-Origin',
    rating: 5,
    comment: 'Extremely sweet and medium-dark roasted. Very balanced and forgiving bean context—even on mornings where my grind is coarse, it still produces a highly rich, sweet cup with figs notes.',
    date: '2026-06-02',
    verified: true
  }
];

export const GRIND_OPTIONS = [
  'Whole Beans',
  'Fine (Espresso / Moka)',
  'Medium-Fine (AeroPress)',
  'Medium (Pour Over / V60)',
  'Medium-Coarse (Drip Filter)',
  'Coarse (French Press)',
  'Cold Brew Grind'
];

export const FAQS = [
  {
    q: 'How fresh is Café Vendôme coffee?',
    a: 'We roast our specialty handprocessed coffees in small batches daily to order. Bags are custom-packed and dispatched within 24–48 hours of roasting to ensure impeccable freshness.'
  },
  {
    q: 'What makes your coffee "Specialty-Grade"?',
    a: 'Specialty coffee must grade 80+ points out of 100 on the strict SCAA scale. All our Café Vendôme beans are traced to single-origin sustainable Indian farms and grade between 84 and 87.5 points.'
  },
  {
    q: 'How do I customize my subscription?',
    a: 'You can customize everything in our "Subscriptions" wizard! Select your flavor focus, bag quantities (1, 2, or 4 bags), pack sizing (250g, 500g, or 1kg), grind method, and frequency (weekly, fortnightly, monthly).'
  },
  {
    q: 'How long does shipment take across India?',
    a: 'We ship coordinates directly from NCR and Bangalore. Deliveries to urban metros like Mumbai and Delhi take 1-3 business days. Other districts take 3-5 business days.'
  },
  {
    q: 'What is your refund policy on coffee beans?',
    a: 'Because coffee is fresh food, we cannot accept returns on bean bags. However, if there are any parameters of your order that did not meet expectations, ping us and we will ship a replacement roast free!'
  }
];
