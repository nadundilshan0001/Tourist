import { IMG } from '@/lib/data/photos';

// Static destination catalogue. Coordinates are real (WGS84) and drive the
// interactive Sri Lanka map. Swap to Supabase later without changing the shape.

export type DestinationCategory = 'culture' | 'nature' | 'beach' | 'wildlife' | 'city';

export interface PlaceInfo {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  lat: number;
  lng: number;
  category: DestinationCategory;
  bestTime: string;
  highlights: string[];
  /** Local photo (see lib/data/image-credits.json for attribution) */
  image?: string;
  /** Show in the home page "popular destinations" grid */
  popular?: boolean;
}

export const AIRPORT = {
  slug: 'airport',
  name: 'Bandaranaike Intl. Airport',
  short: 'Airport (CMB)',
  lat: 7.1808,
  lng: 79.8841,
};

export const PLACES: PlaceInfo[] = [
  {
    slug: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    tagline: 'Ancient wonders',
    description:
      'A 5th-century sky fortress rising 200 m above the jungle, with frescoes, mirror walls and the giant lion-paw gateway of King Kashyapa.',
    lat: 7.957,
    lng: 80.7603,
    category: 'culture',
    bestTime: 'Jan – Apr',
    highlights: ['Lion Rock climb', 'Pidurangala sunrise', 'Minneriya elephant gathering'],
    image: IMG['sigiriya'],
    popular: true,
  },
  {
    slug: 'kandy',
    name: 'Kandy',
    region: 'Central Province',
    tagline: 'Culture and heritage',
    description:
      'The last royal capital and home of the Temple of the Sacred Tooth Relic — lakeside walks, Kandyan dance and the famous Esala Perahera.',
    lat: 7.2906,
    lng: 80.6337,
    category: 'culture',
    bestTime: 'Jan – Apr, Jul – Aug',
    highlights: ['Temple of the Tooth', 'Kandyan dance show', 'Peradeniya Botanic Gardens'],
    image: IMG['kandy'],
    popular: true,
  },
  {
    slug: 'ella',
    name: 'Ella',
    region: 'Uva Province',
    tagline: 'Mountains and railways',
    description:
      'A laid-back mountain village of tea slopes, waterfalls and the iconic Nine Arch Bridge, reached by one of the world’s most scenic train rides.',
    lat: 6.8667,
    lng: 81.0466,
    category: 'nature',
    bestTime: 'Jan – Mar',
    highlights: ['Nine Arch Bridge', 'Little Adam’s Peak', 'Kandy–Ella train'],
    image: IMG['ella'],
    popular: true,
  },
  {
    slug: 'south-coast',
    name: 'Galle & South Coast',
    region: 'Southern Province',
    tagline: 'Beaches and relaxation',
    description:
      'The UNESCO-listed Galle Fort, stilt fishermen, palm-fringed bays and golden sunsets along the island’s southern shore.',
    lat: 6.0329,
    lng: 80.2168,
    category: 'beach',
    bestTime: 'Nov – Apr',
    highlights: ['Galle Fort ramparts', 'Unawatuna beach', 'Stilt fishermen at Koggala'],
    image: IMG['south-coast'],
    popular: true,
  },
  {
    slug: 'yala',
    name: 'Yala',
    region: 'Southern Province',
    tagline: 'Wildlife safaris',
    description:
      'Sri Lanka’s most famous national park — one of the highest leopard densities on Earth, plus elephants, sloth bears and crocodiles.',
    lat: 6.3725,
    lng: 81.5185,
    category: 'wildlife',
    bestTime: 'Feb – Jul',
    highlights: ['Leopard jeep safari', 'Sithulpawwa rock temple', 'Coastal lagoons'],
    image: IMG['yala'],
    popular: true,
  },
  {
    slug: 'hill-country',
    name: 'Nuwara Eliya',
    region: 'Hill Country',
    tagline: 'Tea trails and scenery',
    description:
      '“Little England” at 1,868 m — colonial bungalows, cool misty air, Horton Plains and endless emerald tea estates.',
    lat: 6.9497,
    lng: 80.7891,
    category: 'nature',
    bestTime: 'Feb – Apr',
    highlights: ['Tea factory tour', 'Horton Plains & World’s End', 'Gregory Lake'],
    image: IMG['hill-country'],
    popular: true,
  },
  {
    slug: 'dambulla',
    name: 'Dambulla',
    region: 'Cultural Triangle',
    tagline: 'Golden cave temples',
    description: 'Five cave shrines filled with 150+ Buddha statues and 2,000 years of painted ceilings.',
    lat: 7.8567,
    lng: 80.6492,
    category: 'culture',
    bestTime: 'Jan – Apr',
    highlights: ['Cave Temple', 'Golden Temple', 'Village tours'],
    image: IMG['dambulla'],
  },
  {
    slug: 'anuradhapura',
    name: 'Anuradhapura',
    region: 'North Central',
    tagline: 'Sacred first capital',
    description: 'Colossal dagobas and the Sri Maha Bodhi — a tree grown from a cutting of the Buddha’s own Bodhi tree.',
    lat: 8.3114,
    lng: 80.4037,
    category: 'culture',
    bestTime: 'Jan – Apr',
    highlights: ['Ruwanwelisaya stupa', 'Sri Maha Bodhi', 'Mihintale'],
    image: IMG['anuradhapura'],
  },
  {
    slug: 'polonnaruwa',
    name: 'Polonnaruwa',
    region: 'Cultural Triangle',
    tagline: 'Medieval kingdom',
    description: 'A remarkably preserved 12th-century royal city — explore it by bicycle past palaces and the Gal Vihara Buddhas.',
    lat: 7.9403,
    lng: 81.0188,
    category: 'culture',
    bestTime: 'Jan – Apr',
    highlights: ['Gal Vihara', 'Royal Palace', 'Parakrama Samudra'],
    image: IMG['polonnaruwa'],
  },
  {
    slug: 'mirissa',
    name: 'Mirissa',
    region: 'Southern Province',
    tagline: 'Whales and sunsets',
    description: 'Crescent beach, Coconut Tree Hill and blue-whale watching trips in season.',
    lat: 5.9483,
    lng: 80.4716,
    category: 'beach',
    bestTime: 'Nov – Apr',
    highlights: ['Whale watching', 'Coconut Tree Hill', 'Secret Beach'],
    image: IMG['mirissa'],
  },
  {
    slug: 'bentota',
    name: 'Bentota',
    region: 'Western Coast',
    tagline: 'River and resort life',
    description: 'Wide beaches, Madu river safaris, turtle hatcheries and the Bawa gardens of Lunuganga.',
    lat: 6.421,
    lng: 80.0,
    category: 'beach',
    bestTime: 'Nov – Apr',
    highlights: ['Madu river safari', 'Turtle hatchery', 'Water sports'],
    image: IMG['bentota'],
  },
  {
    slug: 'trincomalee',
    name: 'Trincomalee',
    region: 'Eastern Province',
    tagline: 'Turquoise east coast',
    description: 'A deep natural harbour, Nilaveli’s white sands and snorkelling at Pigeon Island.',
    lat: 8.5874,
    lng: 81.2152,
    category: 'beach',
    bestTime: 'May – Sep',
    highlights: ['Pigeon Island', 'Koneswaram Temple', 'Nilaveli beach'],
    image: IMG['trincomalee'],
  },
  {
    slug: 'arugam-bay',
    name: 'Arugam Bay',
    region: 'Eastern Province',
    tagline: 'Surf capital',
    description: 'World-class point breaks, lagoon safaris and a relaxed beach-town vibe.',
    lat: 6.8406,
    lng: 81.8365,
    category: 'beach',
    bestTime: 'May – Sep',
    highlights: ['Main Point surf', 'Kumana National Park', 'Elephant Rock'],
    image: IMG['arugam-bay'],
  },
  {
    slug: 'jaffna',
    name: 'Jaffna',
    region: 'Northern Province',
    tagline: 'Tamil heartland',
    description: 'Vibrant kovils, island-hopping, unique cuisine and a culture distinct from the south.',
    lat: 9.6615,
    lng: 80.0255,
    category: 'culture',
    bestTime: 'Jan – Sep',
    highlights: ['Nallur Kandaswamy Kovil', 'Delft Island', 'Jaffna crab curry'],
    image: IMG['jaffna'],
  },
  {
    slug: 'udawalawe',
    name: 'Udawalawe',
    region: 'Sabaragamuwa',
    tagline: 'Elephant country',
    description: 'Herds of wild elephants year-round and the Elephant Transit Home for orphaned calves.',
    lat: 6.4389,
    lng: 80.8886,
    category: 'wildlife',
    bestTime: 'All year',
    highlights: ['Elephant safari', 'Elephant Transit Home', 'Reservoir birdlife'],
    image: IMG['udawalawe'],
  },
  {
    slug: 'adams-peak',
    name: 'Adam’s Peak',
    region: 'Hill Country',
    tagline: 'Sacred summit',
    description: 'A night pilgrimage of 5,500 steps to watch sunrise from the summit of Sri Pada.',
    lat: 6.8096,
    lng: 80.4994,
    category: 'nature',
    bestTime: 'Dec – May',
    highlights: ['Sunrise climb', 'Peak shadow', 'Tea estate stays'],
    image: IMG['adams-peak'],
  },
  {
    slug: 'colombo',
    name: 'Colombo',
    region: 'Western Province',
    tagline: 'Coastal capital',
    description: 'Colonial architecture, Galle Face Green street food, galleries and rooftop bars.',
    lat: 6.9271,
    lng: 79.8612,
    category: 'city',
    bestTime: 'All year',
    highlights: ['Galle Face Green', 'Gangaramaya Temple', 'Pettah market'],
    image: IMG['colombo'],
  },
  {
    slug: 'negombo',
    name: 'Negombo',
    region: 'Western Province',
    tagline: 'Lagoon by the airport',
    description: 'An easy first or last night — fishing lagoon, Dutch canal and seafood by the beach.',
    lat: 7.2083,
    lng: 79.8358,
    category: 'beach',
    bestTime: 'Nov – Apr',
    highlights: ['Fish market', 'Dutch canal boat ride', 'Lagoon seafood'],
    image: IMG['negombo'],
  },
];

export const PLACE_BY_SLUG: Record<string, PlaceInfo> = Object.fromEntries(
  PLACES.map((p) => [p.slug, p])
);

export const POPULAR_PLACES = PLACES.filter((p) => p.popular);

export const CATEGORY_LABEL: Record<DestinationCategory, string> = {
  culture: 'Culture',
  nature: 'Nature',
  beach: 'Beach',
  wildlife: 'Wildlife',
  city: 'City',
};

export const CATEGORY_COLOR: Record<DestinationCategory, string> = {
  culture: '#E9A93A',
  nature: '#16A34A',
  beach: '#2E91D6',
  wildlife: '#E57200',
  city: '#8D153A',
};
