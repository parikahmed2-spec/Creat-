import { Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/storeConfig';
import { StoreImage } from './StoreImage';

interface GallerySectionProps {
  onOpenPhoto: (index: number) => void;
}

export function GallerySection({ onOpenPhoto }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="border-y border-[#161513]/8 bg-[#F1EFEA]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#9A6B2F]">Inside the Showroom</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#161513] sm:text-4xl">
            A calm, welcoming space to choose your next device
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
            Click any photograph to view it full screen. Warm timber displays,
            bright product lighting, and one-on-one assistance at the counter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenPhoto(index)}
              aria-label={`Open ${photo.title} in full screen`}
              className={`group relative overflow-hidden rounded-2xl bg-[#E8E4DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F] ${photo.spanClass ?? ''}`}
            >
              <StoreImage
                src={photo.src}
                alt={photo.alt}
                fallbackTitle={photo.title}
                containerClassName={`w-full rounded-2xl ${photo.aspectClass}`}
                className={photo.imageClass}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141311]/80 via-[#141311]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-medium text-[#FAF9F6]/80">
                    {photo.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                    {photo.title}
                  </h3>
                  <p className="mt-1 hidden max-w-md text-xs text-[#FAF9F6]/80 sm:block">
                    {photo.caption}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-white group-hover:text-[#161513]">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
