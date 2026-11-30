import type { InterestValue, TransportValue, TravelStyleValue } from '@/lib/data/trip-options';

// ─── Destination ───────────────────────────────────────────────────────────────
export interface Destination {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  best_time_to_visit: string;
  highlights: string[];
  cover_image_url: string;
  gallery: string[];
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// ─── Travel Plan ───────────────────────────────────────────────────────────────
export type PlanCategory = 'backpackers' | 'couples' | 'families' | 'groups' | 'premium';
export type ComfortLevel = 'budget' | 'mid-range' | 'premium';

export interface PlanDay {
  id: string;
  plan_id: string;
  day_number: number;
  title: string;
  description: string;
}

export interface TravelPlan {
  id: string;
  title: string;
  slug: string;
  category: PlanCategory;
  duration_days: number;
  summary: string;
  comfort_level: ComfortLevel;
  indicative_price?: number;
  currency?: string;
  cover_image_url: string;
  gallery: string[];
  inclusions: string[];
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  plan_days?: PlanDay[];
  destinations?: Destination[];
}

// ─── Testimonial ───────────────────────────────────────────────────────────────
export type TestimonialStatus = 'pending' | 'approved' | 'hidden';
export type TestimonialSource = 'admin' | 'tourist';

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: 1 | 2 | 3 | 4 | 5;
  message: string;
  photo_url?: string;
  status: TestimonialStatus;
  source: TestimonialSource;
  is_featured: boolean;
  created_at: string;
}

// ─── Trip Request ───────────────────────────────────────────────────────────────
export type TripRequestStatus = 'new' | 'contacted' | 'quoted' | 'confirmed' | 'closed';
export type TravelInterest = InterestValue;
export type { TravelStyleValue as TravelStyle, TransportValue as TransportPreference };

export interface TripRequest {
  id: string;
  name: string;
  email: string;
  whatsapp?: string;
  arrival_date?: string;
  departure_date?: string;
  adults: number;
  children: number;
  budget_per_person?: number;
  total_budget?: number;
  currency?: string;
  interests: TravelInterest[];
  comfort_level?: ComfortLevel;
  travel_style?: TravelStyleValue;
  transport_preference?: TransportValue;
  destinations_of_interest: string[];
  plan_id?: string;
  notes?: string;
  status: TripRequestStatus;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

