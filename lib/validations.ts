import { z } from 'zod';

// ─── Enquiry / Trip Request ────────────────────────────────────────────────────
export const tripRequestSchema = z
  .object({
    name: z.string().min(2, 'Full name is required'),
    email: z.string().email('A valid email is required'),
    whatsapp: z.string().optional(),
    arrival_date: z.string().optional(),
    departure_date: z.string().optional(),
    adults: z.coerce.number().int().min(1, 'At least 1 adult is required'),
    children: z.coerce.number().int().min(0).default(0),
    budget_per_person: z.coerce.number().positive().optional(),
    currency: z.string().optional(),
    interests: z
      .array(
        z.enum([
          'wildlife',
          'beaches',
          'culture',
          'hiking',
          'trains',
          'food',
          'relaxation',
          'other',
        ])
      )
      .default([]),
    comfort_level: z.enum(['budget', 'mid-range', 'premium']).optional(),
    destinations_of_interest: z.array(z.string()).default([]),
    plan_id: z.string().optional(),
    notes: z.string().optional(),
    // Honeypot — must remain empty
    _honey: z.string().max(0, 'Bot detected').optional(),
  })
  .refine(
    (data) => data.email || data.whatsapp,
    { message: 'Provide at least one contact method (email or WhatsApp)', path: ['email'] }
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

