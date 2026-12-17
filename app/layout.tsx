import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: {
    default: 'Budget Roam | Personalised Sri Lanka Travel',
    template: '%s | Budget Roam',
  },
  description:
    'Custom Sri Lanka itineraries for every budget. Tell us your plans and we build your perfect trip — no booking required, just a free quote.',
  keywords: ['Sri Lanka travel', 'custom itinerary', 'Sri Lanka tourism', 'travel consultant'],
  openGraph: {
    title: 'Budget Roam | Personalised Sri Lanka Travel',
    description: 'Explore more. Spend smarter. Personalised journeys for every budget.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
