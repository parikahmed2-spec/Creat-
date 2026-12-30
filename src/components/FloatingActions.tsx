import { MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../data/storeConfig';

export function FloatingActions() {
  const waHref = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.name}, I would like to ask about available smartphones and offers.`
  );

  return (
    <>
      {/* Mobile-only floating Call Now button */}
      <a
        href={`tel:${STORE_CONFIG.phoneHref}`}
        aria-label="Call Shree Tech Mobile Store now"
        className="fixed bottom-4 left-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#161513] px-5 text-sm font-semibold text-[#FAF9F6] shadow-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F] md:hidden"
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>

      {/* Floating WhatsApp chat button (desktop & mobile) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shree Tech Mobile Store on WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1E7E54] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#176643] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7E54] sm:right-6 sm:bottom-6 sm:h-13 sm:w-auto sm:gap-2 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-semibold sm:inline whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </>
  );
}
