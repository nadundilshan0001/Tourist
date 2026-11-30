import { IMG } from '@/lib/data/photos';

// ─── Home page media ───────────────────────────────────────────────────────────
// Every scene works with a photo alone (cinematic Ken Burns + crossfade).
// To upgrade a scene to real footage, drop an .mp4 into /public/videos and set
// `video: '/videos/your-file.mp4'` — it fades in over the photo once it can play,
// and silently falls back to the photo if it fails to load.

export interface MediaScene {
  image: string;
  video?: string;
  place: string;
  title: string;
  caption: string;
}

/** Hero background video (optional). Leave undefined to use the photo slideshow. */
export const HERO_VIDEO: string | undefined = undefined;

export const HERO_SLIDES: MediaScene[] = [
  { image: IMG['sigiriya'], place: 'Sigiriya', title: 'Ancient kingdoms', caption: 'Lion Rock fortress' },
  { image: IMG['ella'], place: 'Ella', title: 'Misty mountains', caption: 'Nine Arch Bridge' },
  { image: IMG['mirissa'], place: 'Mirissa', title: 'Golden beaches', caption: 'Turquoise southern bays' },
  { image: IMG['yala'], place: 'Yala', title: 'Wild encounters', caption: 'Leopard country' },
  { image: IMG['kandy'], place: 'Kandy', title: 'Living traditions', caption: 'Temple of the Tooth' },
  { image: IMG['adams-peak'], place: "Adam's Peak", title: 'Sacred summits', caption: 'Sunrise over the hills' },
];

export const CINEMATIC_SCENES: MediaScene[] = [
  {
    image: IMG['sigiriya'],
    place: 'Sigiriya',
    title: 'Climb a fortress in the sky',
    caption: 'King Kashyapa built his palace on a 200-metre rock in the 5th century. You can stand on its summit by breakfast.',
  },
  {
    image: IMG['hill-country'],
    place: 'Hill Country',
    title: 'Breathe in the tea country',
    caption: 'Rolling emerald estates, cool mountain air and a cup of the world’s finest Ceylon tea, straight from the source.',
  },
  {
    image: IMG['ella'],
    place: 'Ella',
    title: 'Ride the most beautiful train on Earth',
    caption: 'Seven hours of waterfalls, tunnels and tea pickers waving from the slopes on the Kandy to Ella line.',
  },
  {
    image: IMG['yala'],
    place: 'Yala',
    title: 'Look a leopard in the eye',
    caption: 'Yala has one of the highest leopard densities in the world — plus elephants, sloth bears and peacocks.',
  },
  {
    image: IMG['adams-peak'],
    place: "Adam's Peak",
    title: 'Watch the sun rise from a sacred summit',
    caption: 'Climb 5,500 steps through the night to see dawn break over the hills from the summit of Sri Pada.',
  },
];
