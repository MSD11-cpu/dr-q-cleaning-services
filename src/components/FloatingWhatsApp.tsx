import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl('Hello DR. Q Cleaning & Fumigation Services, I would like to enquire about your cleaning services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DR. Q on WhatsApp"
      className="floating-whatsapp group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-[#25D366] text-white shadow-[0_10px_35px_rgba(37,211,102,0.4)] transition duration-300 hover:scale-110 hover:bg-[#1ebe5d] sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366]/70" aria-hidden="true" />
      <MessageCircle className="relative h-7 w-7 fill-white/15 stroke-[2.5]" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-[#8FB7F5]/35 bg-[#07111F]/95 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-opacity group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
