import { z } from 'zod';
import { INTEREST_VALUES, TRANSPORT_VALUES, TRAVEL_STYLE_VALUES } from '@/lib/data/trip-options';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';

// ─── Enquiry / Trip Request ────────────────────────────────────────────────────
export const tripRequestSchema = z
  .object({
    name: z.string().trim().min(2, 'Full name is required').max(120),
    email: z.string().trim().email('A valid email is required'),
    whatsapp: z.string().trim().max(40).optional(),
    country: z.string().trim().max(80).optional(),
    arrival_date: z.string().min(1, 'Arrival date is required'),
    departure_date: z.string().min(1, 'Departure date is required'),
    adults: z.coerce.number().int().min(1, 'At least 1 adult is required').max(100),
    children: z.coerce.number().int().min(0).max(100).default(0),
    total_budget: z.coerce.number().positive('Total budget is required').max(10_000_000),
    currency: z.string().default('USD'),
    interests: z.array(z.enum(INTEREST_VALUES)).min(1, 'Choose at least one interest'),
    travel_style: z.enum(TRAVEL_STYLE_VALUES),
    transport_preference: z.enum(TRANSPORT_VALUES),
    destinations_of_interest: z
      .array(z.string().refine((s) => !!PLACE_BY_SLUG[s], 'Unknown destination'))
      .max(30)
      .default([]),
    suggest_destinations: z.boolean().default(false),
    itinerary: z.string().max(120).optional(),
    notes: z.string().max(3000).optional(),
    // Honeypot — must remain empty
    _honey: z.string().max(0, 'Bot detected').optional(),
  })
  .refine(
    (data) => data.destinations_of_interest.length > 0 || data.suggest_destinations,
    { message: 'Choose at least one place, or let us suggest', path: ['destinations_of_interest'] }
  )
  .refine(
    (data) => {
      if (data.arrival_date && data.departure_date) {
        return new Date(data.departure_date) > new Date(data.arrival_date);
      }
      return true;
    },
    { message: 'Departure must be after arrival', path: ['departure_date'] }
  );

export type TripRequestInput = z.infer<typeof tripRequestSchema>;

// ─── Feedback / Testimonial Submission ────────────────────────────────────────
export const feedbackSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  country: z.string().min(2, 'Country is required'),
  rating: z.coerce.number().int().min(1).max(5),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  photo_url: z.string().url().optional().or(z.literal('')),
  _honey: z.string().max(0, 'Bot detected').optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

// ─── Destination (admin) ───────────────────────────────────────────────────────
export const destinationSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers and hyphens'),
  tagline: z.string().min(5),
  description: z.string().min(20),
  best_time_to_visit: z.string().min(5),
  highlights: z.array(z.string()).min(1),
  cover_image_url: z.string().url(),
  gallery: z.array(z.string().url()).default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export type DestinationInput = z.infer<typeof destinationSchema>;

// ─── Travel Plan (admin) ───────────────────────────────────────────────────────
export const travelPlanSchema = z.object({
  title: z.string().min(5),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  category: z.enum(['backpackers', 'couples', 'families', 'groups', 'premium']),
  duration_days: z.coerce.number().int().min(1),
  summary: z.string().min(20),
  comfort_level: z.enum(['budget', 'mid-range', 'premium']),
  indicative_price: z.coerce.number().positive().optional(),
  currency: z.string().optional(),
  cover_image_url: z.string().url(),
  gallery: z.array(z.string().url()).default([]),
  inclusions: z.array(z.string()).default([]),
  destinations: z.array(z.string()).default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
});

export type TravelPlanInput = z.infer<typeof travelPlanSchema>;

