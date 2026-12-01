import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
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
      aria-label="Chat with DR. Q Cleaning Services on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-11 items-center gap-2 bg-[#0B2B22] px-4 text-xs font-semibold text-[#FBF9F5] shadow-lg border border-[#FBF9F5]/20 transition-transform duration-200 hover:bg-[#124033] hover:-translate-y-0.5 sm:right-6 sm:bottom-6 whitespace-nowrap shrink-0"
    >
      <MessageCircle className="h-4 w-4 text-[#B5945B]" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
