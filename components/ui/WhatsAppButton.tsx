'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '94771234567';
  const message = encodeURIComponent(
    'Hi Budget Roam! I would like to plan a trip to Sri Lanka.'
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
    >
      <MessageCircle size={26} />
    </a>
  );
}

