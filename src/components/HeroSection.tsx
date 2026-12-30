import { ArrowRight } from 'lucide-react';
import {
  AUTHORIZED_BRANDS,
  STORE_CONFIG,
  STORE_MEDIA,
} from '../data/storeConfig';
import { StoreImage } from './StoreImage';

const STORE_PROMISES = [
  { label: '0% Interest Finance', detail: '6 instant EMI partners' },
  { label: '10+ Global Brands', detail: 'Authorized multi-brand wall' },
  { label: 'Official Warranty', detail: 'GST invoice on every device' },
  { label: 'Instant Exchange', detail: 'Fair on-spot trade-in value' },
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-[#161513]/8 bg-[#FAF9F6] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#9A6B2F]">
                {STORE_CONFIG.name} · {STORE_CONFIG.tagline}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.06] font-semibold tracking-tight text-[#161513]">
                Flagship smartphones, trusted local expertise.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5852] sm:text-lg">
                Compare the latest releases from Apple, Samsung, OnePlus, Xiaomi,
                Vivo, Oppo, and Nothing under one roof — backed by genuine
                accessories, complimentary data transfer, and easy 0% interest
                financing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#161513] px-6 text-sm font-semibold text-[#FAF9F6] transition-colors duration-200 hover:bg-[#2A2825] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F]"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex h-12 items-center justify-center rounded-lg px-3 text-sm font-semibold text-[#161513] underline decoration-[#161513]/25 underline-offset-4 transition-colors duration-200 hover:decoration-[#9A6B2F] whitespace-nowrap"
                >
                  View Store Gallery
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-[#161513]/8 pt-6 lg:mt-12">
              <p className="text-xs font-medium text-[#5C5852]">
                Authorized brands available in store
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#161513]/85">
                {AUTHORIZED_BRANDS.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right storefront portrait column */}
          <div className="group lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl bg-[#ECE9E2] shadow-sm">
              <StoreImage
                src={STORE_MEDIA.storefront}
                alt="Shree Tech Mobile Store exterior storefront featuring 3D brand lettering and multi-brand lightboxes"
                fallbackTitle="Shree Tech Mobile Store"
                loading="eager"
                containerClassName="aspect-[4/5] w-full rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[470px]"
                className="object-[50%_20%] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141311]/75 via-[#141311]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FAF9F6]/80">
                  Flagship Showroom · Multi-Brand Retail
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-white">
                  {STORE_CONFIG.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column value strip below split */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#161513]/10 pt-8 lg:mt-14 lg:grid-cols-4">
          {STORE_PROMISES.map((promise) => (
            <div key={promise.label} className="space-y-1">
              <p className="font-display text-base font-semibold text-[#161513] tabular-nums sm:text-lg">
                {promise.label}
              </p>
              <p className="text-xs text-[#5C5852] sm:text-sm">{promise.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
