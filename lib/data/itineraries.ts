import { IMG } from '@/lib/data/photos';

// Sample itineraries shown on the home page and /plans. Prices are indicative
// "from" figures per person — the team quotes the real figure per enquiry.

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  /** Destination slug for this day (used to highlight the map) */
  place: string;
}

export interface Itinerary {
  slug: string;
  title: string;
  subtitle: string;
  days: number;
  priceFrom: number;
  style: string;
  transport: 'public' | 'private' | 'mixed';
  bestFor: string;
  image: string;
  /** Ordered stops (destination slugs) — drawn on the map */
  route: string[];
  interests: string[];
  inclusions: string[];
  itinerary: ItineraryDay[];
}

export const ITINERARIES: Itinerary[] = [
  {
    slug: 'classic-sri-lanka-7-days',
    title: 'Classic Sri Lanka',
    subtitle: 'Ancient cities, tea hills & the famous train',
    days: 7,
    priceFrom: 690,
    style: 'comfort',
    transport: 'mixed',
    bestFor: 'First-timers',
    image: IMG['sigiriya'],
    route: ['negombo', 'dambulla', 'sigiriya', 'kandy', 'hill-country', 'ella', 'colombo'],
    interests: ['culture', 'trains', 'hiking'],
    inclusions: ['Airport pickup & drop', 'Private AC car with driver', 'Kandy–Ella train tickets', '6 nights in 3–4 star hotels', 'Daily breakfast'],
    itinerary: [
      { day: 1, place: 'negombo', title: 'Ayubowan! Arrive in Negombo', description: 'Airport welcome, lagoon sunset and a seafood dinner by the beach.' },
      { day: 2, place: 'dambulla', title: 'Dambulla Cave Temple', description: 'Drive into the Cultural Triangle and explore 2,000-year-old painted caves.' },
      { day: 3, place: 'sigiriya', title: 'Climb Sigiriya Lion Rock', description: 'Sunrise climb, frescoes and an evening elephant safari at Minneriya.' },
      { day: 4, place: 'kandy', title: 'Kandy & the Sacred Tooth', description: 'Spice garden en route, Temple of the Tooth and a Kandyan dance performance.' },
      { day: 5, place: 'hill-country', title: 'Into the tea country', description: 'Tea factory tasting, waterfalls and cool evenings in Nuwara Eliya.' },
      { day: 6, place: 'ella', title: 'The world’s prettiest train ride', description: 'Ride the blue train to Ella, then walk to the Nine Arch Bridge.' },
      { day: 7, place: 'colombo', title: 'Colombo & departure', description: 'Scenic drive west, a little city shopping and your airport drop-off.' },
    ],
  },
  {
    slug: 'wildlife-and-beaches-8-days',
    title: 'Wildlife & Beaches',
    subtitle: 'Leopards, elephants, whales and golden sand',
    days: 8,
    priceFrom: 820,
    style: 'adventure',
    transport: 'private',
    bestFor: 'Nature lovers',
    image: IMG['yala'],
    route: ['bentota', 'udawalawe', 'yala', 'mirissa', 'south-coast'],
    interests: ['wildlife', 'beaches', 'photography'],
    inclusions: ['Private AC car with driver', '2 jeep safaris with tracker', 'Whale-watching cruise', '7 nights boutique stays', 'Breakfast & 3 dinners'],
    itinerary: [
      { day: 1, place: 'bentota', title: 'River safari in Bentota', description: 'Glide through mangroves on the Madu river and visit a turtle hatchery.' },
      { day: 2, place: 'udawalawe', title: 'Elephant country', description: 'Afternoon safari among wild herds of Udawalawe.' },
      { day: 3, place: 'udawalawe', title: 'Elephant Transit Home', description: 'Watch orphaned calves at feeding time before heading south-east.' },
      { day: 4, place: 'yala', title: 'Leopards of Yala', description: 'Dawn and dusk game drives in Sri Lanka’s most famous park.' },
      { day: 5, place: 'yala', title: 'Coastal Yala', description: 'Lagoons, crocodiles and the ancient Sithulpawwa rock temple.' },
      { day: 6, place: 'mirissa', title: 'Blue whales at Mirissa', description: 'Morning whale-watching cruise, then sunset at Coconut Tree Hill.' },
      { day: 7, place: 'south-coast', title: 'Galle Fort stroll', description: 'Cobbled streets, cafés and ramparts at golden hour.' },
      { day: 8, place: 'south-coast', title: 'Beach morning & departure', description: 'A last swim before the expressway back to the airport.' },
    ],
  },
  {
    slug: 'honeymoon-hills-to-beaches-9-days',
    title: 'Romantic Hills to Beaches',
    subtitle: 'Misty mountains to private sunsets',
    days: 9,
    priceFrom: 1450,
    style: 'luxury',
    transport: 'private',
    bestFor: 'Couples & honeymoons',
    image: IMG['mirissa'],
    route: ['kandy', 'hill-country', 'ella', 'yala', 'mirissa', 'south-coast'],
    interests: ['relaxation', 'wellness', 'culture'],
    inclusions: ['Luxury villas & tea bungalows', 'Private chauffeur', 'Couples Ayurveda spa', 'Candle-lit beach dinner', 'All transfers'],
    itinerary: [
      { day: 1, place: 'kandy', title: 'Arrive & lakeside Kandy', description: 'Check into a hilltop retreat overlooking the lake.' },
      { day: 2, place: 'kandy', title: 'Temple & Botanic Gardens', description: 'Peradeniya orchids and the evening puja at the Temple of the Tooth.' },
      { day: 3, place: 'hill-country', title: 'Tea bungalow stay', description: 'High tea on the lawn of a restored planter’s bungalow.' },
      { day: 4, place: 'hill-country', title: 'Horton Plains', description: 'Walk to World’s End before the clouds roll in.' },
      { day: 5, place: 'ella', title: 'Ella by train', description: 'Reserved observation-car seats through the misty hills.' },
      { day: 6, place: 'yala', title: 'Glamping safari', description: 'Luxury tented camp on the edge of Yala with a sunset game drive.' },
      { day: 7, place: 'mirissa', title: 'Beach & Ayurveda', description: 'A couples spa ritual and a private beach dinner.' },
      { day: 8, place: 'south-coast', title: 'Galle Fort', description: 'Boutique shopping and cocktails on the ramparts.' },
      { day: 9, place: 'south-coast', title: 'Farewell', description: 'Slow breakfast then a private transfer to the airport.' },
    ],
  },
  {
    slug: 'backpacker-loop-10-days',
    title: 'Backpacker Budget Loop',
    subtitle: 'Trains, tuk-tuks, surf and good vibes',
    days: 10,
    priceFrom: 390,
    style: 'backpacker',
    transport: 'public',
    bestFor: 'Backpackers',
    image: IMG['ella'],
    route: ['kandy', 'ella', 'arugam-bay', 'yala', 'mirissa', 'south-coast'],
    interests: ['trains', 'hiking', 'surfing', 'beaches'],
    inclusions: ['Hand-picked guesthouses & hostels', 'Train & bus route guide', '1 shared Yala safari', 'Local SIM card', '24/7 WhatsApp support'],
    itinerary: [
      { day: 1, place: 'kandy', title: 'Kandy by train', description: 'Hop on the train from Colombo and settle into a lakeside hostel.' },
      { day: 2, place: 'kandy', title: 'Temple & city', description: 'Temple of the Tooth and a cultural dance show.' },
      { day: 3, place: 'ella', title: 'Kandy → Ella train', description: 'The legendary 7-hour ride — hang out the open door (carefully!).' },
      { day: 4, place: 'ella', title: 'Hike Ella Rock', description: 'Early hike, Nine Arch Bridge and Ravana Falls.' },
      { day: 5, place: 'arugam-bay', title: 'Bus to Arugam Bay', description: 'East-coast surf town and a beginner surf lesson.' },
      { day: 6, place: 'arugam-bay', title: 'Surf & lagoon', description: 'Dawn surf session and a lagoon safari.' },
      { day: 7, place: 'yala', title: 'Shared Yala safari', description: 'Join a shared jeep to find leopards and elephants.' },
      { day: 8, place: 'mirissa', title: 'Mirissa beach life', description: 'Whale-watching option and beach parties.' },
      { day: 9, place: 'south-coast', title: 'Galle Fort', description: 'Wander the fort and catch the sunset from the lighthouse.' },
      { day: 10, place: 'south-coast', title: 'Train up the coast', description: 'Scenic coastal train back towards Colombo and the airport.' },
    ],
  },
  {
    slug: 'grand-island-explorer-14-days',
    title: 'Grand Island Explorer',
    subtitle: 'North to south — the complete Sri Lanka',
    days: 14,
    priceFrom: 1290,
    style: 'comfort',
    transport: 'mixed',
    bestFor: 'Families & explorers',
    image: IMG['anuradhapura'],
    route: ['anuradhapura', 'jaffna', 'trincomalee', 'polonnaruwa', 'sigiriya', 'kandy', 'ella', 'yala', 'mirissa', 'south-coast'],
    interests: ['culture', 'beaches', 'wildlife', 'food'],
    inclusions: ['Private AC van with driver-guide', 'Kandy–Ella train', 'Yala safari', '13 nights 3–4 star hotels', 'Breakfast & cooking class'],
    itinerary: [
      { day: 1, place: 'anuradhapura', title: 'Sacred Anuradhapura', description: 'Cycle between giant dagobas and the Sri Maha Bodhi.' },
      { day: 2, place: 'jaffna', title: 'Road to Jaffna', description: 'Cross the causeway into the Tamil north.' },
      { day: 3, place: 'jaffna', title: 'Jaffna culture & food', description: 'Nallur Kovil, Jaffna Fort and a famous crab curry.' },
      { day: 4, place: 'trincomalee', title: 'East-coast Trincomalee', description: 'Koneswaram temple on Swami Rock.' },
      { day: 5, place: 'trincomalee', title: 'Pigeon Island snorkel', description: 'Reef sharks, turtles and coral gardens.' },
      { day: 6, place: 'polonnaruwa', title: 'Medieval Polonnaruwa', description: 'Bike tour of the ancient royal city.' },
      { day: 7, place: 'sigiriya', title: 'Sigiriya Lion Rock', description: 'Climb the fortress and visit a village farm.' },
      { day: 8, place: 'kandy', title: 'Kandy & cooking class', description: 'Learn to cook a Sri Lankan rice-and-curry feast.' },
      { day: 9, place: 'kandy', title: 'Temple of the Tooth', description: 'Gardens, temple and Kandyan dancers.' },
      { day: 10, place: 'ella', title: 'Train to Ella', description: 'The famous blue train through tea country.' },
      { day: 11, place: 'yala', title: 'Yala safari', description: 'Afternoon jeep safari in search of leopards.' },
      { day: 12, place: 'mirissa', title: 'Mirissa beach', description: 'Whales in the morning, hammocks in the afternoon.' },
      { day: 13, place: 'south-coast', title: 'Galle Fort', description: 'Ramparts, cafés and the lighthouse.' },
      { day: 14, place: 'south-coast', title: 'Departure', description: 'Expressway to the airport.' },
    ],
  },
];

export const ITINERARY_BY_SLUG: Record<string, Itinerary> = Object.fromEntries(
  ITINERARIES.map((i) => [i.slug, i])
);
