export const STORE_MEDIA = {
  storefront:
    '/assets/aistudio/Screenshot_2026-12-30-12-44-59-57_3d9111e2d3171bf4882369f490c087b4_b3e7c736.jpg',
  interior:
    '/assets/aistudio/Screenshot_2026-12-30-12-44-45-08_3d9111e2d3171bf4882369f490c087b4_a27c7853.jpg',
} as const;

/**
 * Editable Store Details
 * Replace the placeholder values below with your final contact details.
 * Updating them here updates the header, contact section, map link, WhatsApp,
 * Call Now button, and footer across the entire site.
 */
export const STORE_CONFIG = {
  name: 'Shree Tech Mobile Store',
  shortName: 'Shree Tech',
  tagline: 'Where Technology Meets Trust',
  // [REPLACE PHONE] Display format + digits-only format for tel: / WhatsApp links
  phoneDisplay: '+91 98XXX XXXXX',
  phoneNote: 'Replace with your phone number',
  phoneHref: '+919800000000',
  whatsappNumber: '919800000000',
  // [REPLACE ADDRESS]
  addressLine1: '[Your Shop No. & Street Name]',
  addressLine2: '[Landmark, City, State – PIN Code]',
  addressNote: 'Replace with your exact store address',
  // [REPLACE HOURS]
  hoursPrimary: 'Mon – Sun: 10:00 AM – 9:00 PM',
  hoursSecondary: '[Replace with your opening hours]',
  // [REPLACE MAP EMBED] Paste your Google Maps iframe embed URL here to go live
  googleMapsEmbedUrl: '',
  googleMapsLink: 'https://www.google.com/maps/search/?api=1&query=Shree+Tech+Mobile+Store',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
} as const;

export const AUTHORIZED_BRANDS = [
  'Apple iPhone',
  'Samsung',
  'OnePlus',
  'Nothing',
  'Xiaomi',
  'Vivo',
  'Oppo',
  'Realme',
  'Motorola',
  'Infinix',
] as const;

export const FINANCE_PARTNERS = [
  'Bajaj Finserv',
  'HDB Financial Services',
  'TVS Credit',
  'Chola',
  'DMI Finance',
  'Samsung Finance+',
] as const;

export type CollectionCategory = 'All' | 'Smartphones' | 'Accessories' | 'Easy Finance';

export interface CollectionItem {
  id: string;
  category: Exclude<CollectionCategory, 'All'>;
  brandLabel: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  availability: string;
  imageSrc: string;
  imageAlt: string;
  imageClass: string;
  description: string;
  highlights: string[];
}

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'iphone-showcase',
    category: 'Smartphones',
    brandLabel: 'Apple · Authorized Showcase',
    title: 'iPhone Flagship Series',
    subtitle: 'Pro, Plus & Standard models with full setup',
    startingPrice: '0% EMI Available',
    availability: 'In Store',
    imageSrc: STORE_MEDIA.interior,
    imageAlt: 'Illuminated iPhone display wall inside Shree Tech Mobile Store',
    imageClass: 'object-[84%_28%] scale-[1.8] origin-[84%_28%] group-hover:scale-[1.88]',
    description:
      'Experience the latest iPhone lineup in person with transparent billing, official manufacturer warranty, instant old-phone valuation, and complimentary data migration at our counter.',
    highlights: [
      'Sealed-box units with official Apple warranty',
      'Complimentary iCloud setup and old-phone data transfer',
      'Easy no-cost EMI plans with instant approval',
      'Original MagSafe cases, cables & adapters in stock',
    ],
  },
  {
    id: 'samsung-galaxy',
    category: 'Smartphones',
    brandLabel: 'Samsung · Galaxy 5G',
    title: 'Galaxy A, F & Flagship Series',
    subtitle: 'Galaxy A17 5G, F17 5G & S-Series ready to test',
    startingPrice: 'Samsung Finance+',
    availability: 'In Store',
    imageSrc: STORE_MEDIA.interior,
    imageAlt: 'Samsung Galaxy A17 5G and F17 5G illuminated showcase at Shree Tech',
    imageClass: 'object-[92%_42%] scale-[1.85] origin-[92%_42%] group-hover:scale-[1.93]',
    description:
      'Browse Samsung Galaxy 5G devices side by side on our brightly lit display wall. Compare displays, cameras, and battery capacities with guidance from our product specialists.',
    highlights: [
      'Hands-on comparison across Galaxy A, F, M & S series',
      'Dedicated Samsung Finance+ & bank cashback offers',
      'Genuine Samsung fast chargers and protective glass',
      'Instant exchange bonus for eligible smartphones',
    ],
  },
  {
    id: 'multi-brand-android',
    category: 'Smartphones',
    brandLabel: 'OnePlus · Xiaomi · Vivo · Oppo',
    title: 'Multi-Brand 5G Android Wall',
    subtitle: 'Side-by-side comparison across top brands',
    startingPrice: 'Exchange Bonus',
    availability: 'In Store',
    imageSrc: STORE_MEDIA.interior,
    imageAlt: 'Infinix, Oppo, Vivo, OnePlus and Xiaomi backlit shelves at Shree Tech Mobile Store',
    imageClass: 'object-[46%_43%] scale-[1.9] origin-[46%_43%] group-hover:scale-[1.98]',
    description:
      'Why visit five different shops when every major Android brand is displayed under one roof? Compare OnePlus, Xiaomi, Vivo, Oppo, and Infinix models honestly before you decide.',
    highlights: [
      'Authorized stock across 10+ global smartphone brands',
      'Unbiased camera, gaming & battery recommendations',
      'Zero hidden fees with GST invoice on every purchase',
      'Same-day activation and tempered glass installation',
    ],
  },
  {
    id: 'nothing-realme-moto',
    category: 'Smartphones',
    brandLabel: 'Nothing · Realme · Motorola',
    title: 'Design-Forward 5G Picks',
    subtitle: 'Clean software, standout finishes & fast charging',
    startingPrice: 'Latest Arrivals',
    availability: 'In Store',
    imageSrc: STORE_MEDIA.storefront,
    imageAlt: 'Shree Tech Mobile Storefront brand signage featuring Nothing, Realme, Motorola and more',
    imageClass: 'object-[50%_10%] scale-[1.24] origin-[50%_10%] group-hover:scale-[1.3]',
    description:
      'Discover minimal design phones from Nothing, value-packed 5G performers from Realme, and clean-Android favourites from Motorola — freshly stocked at the showroom.',
    highlights: [
      'Nothing, Realme & Motorola 5G models on request',
      'Verified warranty coverage and brand service guidance',
      'Pre-order support for newly launched editions',
      'Custom financing options tailored to your budget',
    ],
  },
  {
    id: 'accessories-audio',
    category: 'Accessories',
    brandLabel: 'Audio · Protection · Power',
    title: 'Genuine Accessories & Gear',
    subtitle: 'Cases, tempered glass, chargers & audio',
    startingPrice: 'Curated Originals',
    availability: 'In Store',
    imageSrc: STORE_MEDIA.storefront,
    imageAlt: 'Shree Tech entrance accessories wall with chargers, cables and protective cases',
    imageClass: 'object-[84%_56%] scale-[1.95] origin-[84%_56%] group-hover:scale-[2.03]',
    description:
      'Protect and power your device with reliable cables, fast-charging adapters, screen guards applied dust-free at our counter, neckbands, earbuds, and everyday cases.',
    highlights: [
      'Dust-free precision screen guard fitting in minutes',
      'Original fast chargers, Type-C & Lightning cables',
      'Headphones, wireless earbuds & Bluetooth speakers',
      'Durable everyday cases for all popular models',
    ],
  },
  {
    id: 'easy-finance',
    category: 'Easy Finance',
    brandLabel: 'Instant Paperless Approval',
    title: '0% Interest Easy Finance',
    subtitle: 'Six trusted finance partners right in store',
    startingPrice: '0% Down Payment Options',
    availability: 'Available Daily',
    imageSrc: STORE_MEDIA.storefront,
    imageAlt: 'Easy Finance Available 0% Interest pillar banner showing Bajaj Finserv, HDB, TVS Credit, Chola, DMI Finance and Samsung Finance+',
    imageClass: 'object-[17%_66%] scale-[2.3] origin-[17%_66%] group-hover:scale-[2.38]',
    description:
      'Upgrade today and pay comfortably over monthly installments with instant in-store verification. Our team checks eligibility across six leading finance partners to find your best plan.',
    highlights: [
      'Bajaj Finserv, HDB Financial Services & TVS Credit',
      'Chola, DMI Finance & Samsung Finance+ available',
      'Minimal documentation with quick on-spot approval',
      'Combine with old-phone exchange to lower monthly EMI',
    ],
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  alt: string;
  imageClass: string;
  aspectClass: string;
  spanClass?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'showroom-counter',
    title: 'Main Consultation Lounge',
    caption: 'Warm walnut interiors and personal guidance at our multi-brand counter.',
    category: 'Interior',
    src: STORE_MEDIA.interior,
    alt: 'Inside Shree Tech Mobile Store showing customers assisted at the wooden consultation counter with illuminated brand walls',
    imageClass: 'object-[12%_36%] scale-[1.15] origin-top-left group-hover:scale-[1.2]',
    aspectClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
    spanClass: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'exterior-facade',
    title: 'Shree Tech Storefront',
    caption: 'Ten leading global smartphone brands illuminated above our main entrance.',
    category: 'Storefront',
    src: STORE_MEDIA.storefront,
    alt: 'Exterior view of Shree Tech Mobile Store with wood-panel signage, 3D lettering and brand lightboxes',
    imageClass: 'object-[50%_22%] scale-100 group-hover:scale-[1.05]',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'brand-marquee',
    title: 'Authorized Brand Lineup',
    caption: 'Samsung, iPhone, Realme, Xiaomi, Nothing, Oppo, Vivo, OnePlus, Motorola & Infinix.',
    category: 'Brands',
    src: STORE_MEDIA.storefront,
    alt: 'Close-up of Shree Tech storefront displaying Samsung, iPhone, Realme, Xiaomi, Nothing, Oppo, Vivo, OnePlus, Motorola and Infinix signs',
    imageClass: 'object-[50%_10%] scale-[1.22] origin-[50%_10%] group-hover:scale-[1.28]',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'lg:col-span-5',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  context: string;
  rating: number;
  quote: string;
}

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Rohan Das',
    context: 'iPhone Upgrade · In-Store Purchase',
    rating: 5,
    quote:
      'Picked up my iPhone with complete peace of mind. They handled my old phone exchange fairly and transferred every photo and contact before I left the counter.',
  },
  {
    id: 'rev-2',
    name: 'Priya Sharma',
    context: 'Samsung Galaxy 5G · 0% EMI',
    rating: 5,
    quote:
      'The easiest financing experience I have had at a mobile store. My Bajaj Finserv approval took under ten minutes with zero confusion about monthly payments.',
  },
  {
    id: 'rev-3',
    name: 'Ankit Verma',
    context: 'OnePlus & Accessories',
    rating: 5,
    quote:
      'Clean showroom, honest comparison between OnePlus and Vivo models, and original fast chargers available right away. Clearly marked prices and polite staff.',
  },
  {
    id: 'rev-4',
    name: 'Neha Kalita',
    context: 'Xiaomi Family Purchase',
    rating: 5,
    quote:
      'Bought two phones for my parents here. The team patiently explained the features, applied tempered glass neatly, and followed up on warranty registration.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
