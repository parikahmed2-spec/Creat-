import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/storeConfig';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#9A6B2F]">Customer Reviews</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#161513] sm:text-4xl">
              Trusted by shoppers who value straight answers
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#5C5852]">
            <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#9A6B2F] text-[#9A6B2F]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-semibold text-[#161513] tabular-nums">5.0</span>
            <span>sample store ratings</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-xs"
            >
              <div>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#9A6B2F] text-[#9A6B2F]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#161513]/90">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#161513]/8 pt-4">
                <p className="font-display text-sm font-semibold text-[#161513]">
                  {review.name}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5852]">{review.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
