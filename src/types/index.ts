export type Language = 'ka' | 'en' | 'ru';

export type Theme = 'light' | 'dark';

export type PropertyCategory = 'all' | 'sales' | 'rentals' | 'commercial' | 'penthouse';

export interface Property {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  currency: string;
  location: Record<Language, string>;
  district: string;
  type: 'sale' | 'rental';
  category: 'sales' | 'rentals' | 'commercial' | 'penthouse';
  bedrooms: number;
  bathrooms: number;
  area: number; // in sqm
  featured?: boolean;
  isExclusive?: boolean;
  images: string[];
  features: Record<Language, string[]>;
  virtualTourUrl?: string;
  completionYear: string | number;
  developer?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Record<Language, string>;
  location: Record<Language, string>;
  avatar: string;
  rating: number;
  quote: Record<Language, string>;
  date?: string;
}

export interface FAQItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: Record<Language, string>;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  bullets: Record<Language, string[]>;
}

export interface BenefitItem {
  id: string;
  iconName: string;
  title: Record<Language, string>;
  stat: string;
  description: Record<Language, string>;
}
