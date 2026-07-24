export type IconLibrary = 'MaterialIcons' | 'Ionicons' | 'Feather';

export interface Feature {
  id: string;
  title: string;
  description: string;
  metric: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  review: string;
  rating: number;
  accent: 'orange' | 'yellow' | 'silver';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

export interface CollaborationCard {
  id: string;
  title: string;
  subtitle: string;
  stat: string;
  icon: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
}

export interface CompanyMetric {
  id: string;
  label: string;
  value: string;
}
