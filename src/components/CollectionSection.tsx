import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COLLECTION_ITEMS,
  type CollectionCategory,
  type CollectionItem,
} from '../data/storeConfig';
import { StoreImage } from './StoreImage';

const CATEGORIES: CollectionCategory[] = [
  'All',
  'Smartphones',
  'Accessories',
  'Easy Finance',
];

interface CollectionSectionProps {
  onSelectItem: (item: CollectionItem) => void;
}

export function CollectionSection({ onSelectItem }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#9A6B2F]">In-Store Showcase</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#161513] sm:text-4xl">
              Explore our departments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
              Select any display below to inspect available brands, warranty
              coverage, and instant financing options.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter store departments"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1EFEA] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F] ${
                    active
                      ? 'bg-white text-[#161513] shadow-sm'
                      : 'text-[#5C5852] hover:text-[#161513]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform 3-column product showcase grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F]"
            >
              <StoreImage
                src={item.imageSrc}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                containerClassName="aspect-[4/3] w-full rounded-t-2xl"
                className={item.imageClass}
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#5C5852]">
                    {item.brandLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#161513]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C5852]">{item.subtitle}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#161513]/8 pt-3.5 text-sm">
                  <span className="font-medium text-[#9A6B2F] tabular-nums">
                    {item.startingPrice}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#161513] transition-colors group-hover:text-[#9A6B2F]">
                    View details
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
