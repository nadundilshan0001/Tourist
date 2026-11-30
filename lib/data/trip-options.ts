import {
  Backpack,
  Bus,
  Camera,
  Car,
  Gem,
  Hotel,
  Landmark,
  Leaf,
  Mountain,
  MountainSnow,
  PawPrint,
  Shuffle,
  Sun,
  Sunset,
  TrainFront,
  TreePalm,
  Users,
  UtensilsCrossed,
  Waves,
} from 'lucide-react';

// Options for the Plan My Trip wizard — shared by client UI, API validation and emails.

export const INTERESTS = [
  { value: 'culture', label: 'Culture & heritage', icon: Landmark },
  { value: 'wildlife', label: 'Wildlife safaris', icon: PawPrint },
  { value: 'beaches', label: 'Beaches', icon: TreePalm },
  { value: 'hiking', label: 'Hiking & nature', icon: Mountain },
  { value: 'trains', label: 'Scenic trains', icon: TrainFront },
  { value: 'food', label: 'Food & cooking', icon: UtensilsCrossed },
  { value: 'surfing', label: 'Surfing', icon: Waves },
  { value: 'wellness', label: 'Ayurveda & wellness', icon: Leaf },
  { value: 'photography', label: 'Photography', icon: Camera },
  { value: 'relaxation', label: 'Relaxation', icon: Sunset },
] as const;

export const TRAVEL_STYLES = [
  { value: 'backpacker', label: 'Backpacker', desc: 'Hostels, local buses & big adventures on a small budget', icon: Backpack },
  { value: 'comfort', label: 'Comfort explorer', desc: 'Handpicked 3–4 star hotels and a well-paced itinerary', icon: Hotel },
  { value: 'luxury', label: 'Luxury escape', desc: 'Boutique villas, private guides and the finest experiences', icon: Gem },
  { value: 'adventure', label: 'Adventure seeker', desc: 'Hikes, safaris, surf and early alarms worth waking up for', icon: MountainSnow },
  { value: 'relaxed', label: 'Slow & relaxed', desc: 'Fewer stops, longer stays and plenty of beach time', icon: Sun },
  { value: 'family', label: 'Family-friendly', desc: 'Kid-approved activities, short drives and family rooms', icon: Users },
] as const;

export const TRANSPORT_OPTIONS = [
  {
    value: 'public',
    label: 'Public transport',
    desc: 'Scenic trains, local buses & tuk-tuks — authentic and budget-friendly.',
    icon: Bus,
  },
  {
    value: 'private',
    label: 'Private transport',
    desc: 'Your own air-conditioned car or van with a friendly local driver.',
    icon: Car,
  },
  {
    value: 'mixed',
    label: 'A mixture',
    desc: 'Private car for long legs, the famous train for the scenic ones.',
    icon: Shuffle,
  },
] as const;

export type InterestValue = (typeof INTERESTS)[number]['value'];
export type TravelStyleValue = (typeof TRAVEL_STYLES)[number]['value'];
export type TransportValue = (typeof TRANSPORT_OPTIONS)[number]['value'];

export const INTEREST_VALUES = INTERESTS.map((i) => i.value) as [InterestValue, ...InterestValue[]];
export const TRAVEL_STYLE_VALUES = TRAVEL_STYLES.map((s) => s.value) as [TravelStyleValue, ...TravelStyleValue[]];
export const TRANSPORT_VALUES = TRANSPORT_OPTIONS.map((t) => t.value) as [TransportValue, ...TransportValue[]];

/** Derive a comfort tier from budget per person per day (USD) */
export function comfortFromBudget(perPersonPerDay: number): 'budget' | 'mid-range' | 'premium' {
  if (perPersonPerDay < 80) return 'budget';
  if (perPersonPerDay < 200) return 'mid-range';
  return 'premium';
}
