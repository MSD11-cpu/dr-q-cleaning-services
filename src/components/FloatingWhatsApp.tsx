import { buildWhatsAppUrl } from '../utils/booking';

function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 32 32" className="relative h-8 w-8" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 3.2a12.8 12.8 0 0 0-10.9 19.5L3.2 29l6.5-1.8A12.8 12.8 0 1 0 16 3.2Zm0 23.2c-2 0-3.9-.5-5.6-1.6l-.4-.2-3.8 1.1 1.1-3.7-.2-.4A10.8 10.8 0 1 1 16 26.4Zm5.9-8.1c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.7.9-.8 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.4.8-1.4.1-.2.1-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.8 5.1 2.2.9 2.7.7 3.2.7.5 0 1.7-.7 1.9-1.3.2-.6.2-1.1.1-1.3-.2-.2-.4-.3-.7-.5Z"
      />
    </svg>
  );
}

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
      <WhatsAppLogo />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-[#8FB7F5]/35 bg-[#07111F]/95 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-opacity group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
