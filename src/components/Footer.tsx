import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../data/storeConfig';

const QUICK_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const waHref = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.name}, I would like to inquire about a phone.`
  );

  return (
    <footer className="bg-[#141311] text-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 md:pb-14 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-white"
            >
              {STORE_CONFIG.name}
            </a>
            <p className="mt-2 text-sm text-[#FAF9F6]/70">
              {STORE_CONFIG.tagline} — your destination for flagship smartphones,
              original accessories, and 0% interest financing.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#FAF9F6]/70">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Connect
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={STORE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-[#FAF9F6]/85 transition-colors hover:bg-white/16 hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={STORE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-[#FAF9F6]/85 transition-colors hover:bg-white/16 hover:text-white"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={STORE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-[#FAF9F6]/85 transition-colors hover:bg-white/16 hover:text-white"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-[#FAF9F6]/85 transition-colors hover:bg-[#1E7E54] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/60 sm:flex sm:items-center sm:justify-between">
          <p>© Shree Tech Mobile Store. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 tabular-nums">
            {STORE_CONFIG.phoneDisplay} · {STORE_CONFIG.hoursPrimary}
          </p>
        </div>
      </div>
    </footer>
  );
}
