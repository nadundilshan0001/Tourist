import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Tourist | Personalised Sri Lanka Travel',
    template: '%s | Tourist',
  },
  description:
    'Custom Sri Lanka itineraries for every budget. Tell us your plans and we build your perfect trip — no booking required, just a free quote.',
  keywords: ['Sri Lanka travel', 'custom itinerary', 'Sri Lanka tourism', 'travel consultant'],
  openGraph: {
    title: 'Tourist | Personalised Sri Lanka Travel',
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
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
