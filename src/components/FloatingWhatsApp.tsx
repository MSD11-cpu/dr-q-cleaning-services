import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book with DR. Q on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-11 items-center gap-2 bg-[#0049FC] px-4 text-xs font-semibold text-white shadow-lg border border-white/20 transition-transform duration-200 hover:bg-[#0039CC] hover:-translate-y-0.5 sm:right-6 sm:bottom-6 whitespace-nowrap shrink-0"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
