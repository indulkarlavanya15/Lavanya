export type CoffeeCategory = 'Single Origin' | 'Espresso Blend' | 'Instant' | 'Cold Brew' | 'Equipment';

export interface CoffeeProduct {
  id: string;
  name: string;
  category: CoffeeCategory;
  roastLevel: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark' | 'N/A';
  price: number; // in INR (₹)
  description: string;
  estate: string;
  aromaticNotes: string[];
  intensity: number; // 1 to 5
  image: string;
  inStock: boolean;
  score?: number; // Specialty Coffee Score (e.g., 84.5)
}

export interface CartItem {
  id: string; // combination of productId and grindOption
  product: CoffeeProduct;
  quantity: number;
  grindOption: string;
}

export interface SubscriptionConfig {
  id: string;
  grindOption: string;
  frequency: 'weekly' | 'fortnightly' | 'monthly';
  bagCount: number; // 1, 2, 4 bags
  coffeePref: 'Single Origin' | 'Espresso Blends' | 'Roasters Choice' | 'Cold Brew';
  bagSize: '250g' | '500g' | '1kg';
  price: number;
}

export interface ProductReview {
  id: string;
  userName: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface BrewStep {
  id: number;
  title: string;
  duration: number; // in seconds
  description: string;
}

export interface BrewGuide {
  id: string;
  name: string;
  description: string;
  ratio: string; // e.g. "1:15"
  recommendedGrind: string;
  waterTemp: string;
  totalTime: number; // in seconds
  steps: BrewStep[];
  difficulty: 'Beginner' | 'Intermediate' | 'Expert';
}

export interface Order {
  id: string;
  date: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    grind: string;
  }[];
  totalPrice: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  preferredBrewMethod: string;
  orders: Order[];
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
