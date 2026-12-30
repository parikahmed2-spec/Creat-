import { useEffect } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  type CollectionItem,
  FINANCE_PARTNERS,
  type GalleryPhoto,
  STORE_CONFIG,
  buildWhatsAppUrl,
} from '../data/storeConfig';
import { StoreImage } from './StoreImage';

interface ProductModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ item, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const waHref = buildWhatsAppUrl(
    `Hello Shree Tech Mobile Store, I would like to inquire about ${item.title}. Please share availability and pricing.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/70 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#FAF9F6] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF9F6]/90 text-[#161513] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#F1EFEA] p-4 sm:p-6">
            <StoreImage
              src={item.imageSrc}
              alt={item.imageAlt}
              fallbackTitle={item.title}
              loading="eager"
              containerClassName="aspect-[4/3] w-full rounded-xl md:h-full md:aspect-auto md:min-h-[360px]"
              className={item.imageClass}
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#5C5852]">
                {item.brandLabel}
                <span className="mx-2 text-[#161513]/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#9A6B2F]">{item.availability}</span>
              </p>

              <h3
                id="product-modal-title"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#161513] sm:text-3xl"
              >
                {item.title}
              </h3>

              <p className="mt-1 text-sm font-medium text-[#9A6B2F] tabular-nums">
                {item.startingPrice}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#161513]/8 pt-5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#161513]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B2F]"
                      strokeWidth={2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {item.category === 'Easy Finance' && (
                <div className="mt-5 border-t border-[#161513]/8 pt-4">
                  <p className="text-xs font-medium text-[#5C5852]">
                    Finance partners in store
                  </p>
                  <p className="mt-1.5 text-sm text-[#161513]">
                    {FINANCE_PARTNERS.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#161513] px-5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2825] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Inquire on WhatsApp
              </a>
              <a
                href={`tel:${STORE_CONFIG.phoneHref}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#161513]/15 px-5 text-sm font-semibold text-[#161513] transition-colors hover:bg-[#F1EFEA] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onClose, onNavigate, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-4xl flex-col items-center gap-4"
      >
        <div className="relative max-h-[76vh] w-full overflow-hidden rounded-2xl bg-[#1C1A17]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[76vh] w-auto object-contain"
          />
        </div>
        <div className="max-w-xl text-center text-[#FAF9F6]">
          <p className="text-xs text-[#FAF9F6]/65 tabular-nums">
            {photo.category} · {activeIndex + 1} / {photos.length}
          </p>
          <h3 id="lightbox-title" className="mt-1 font-display text-xl font-semibold">
            {photo.title}
          </h3>
          <p className="mt-1 text-sm text-[#FAF9F6]/75">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
}
