import { Star, ExternalLink } from "lucide-react";
import { businessConfig } from "@/config/business";

/**
 * Customer Reviews Section
 * Strictly hidden until genuine customer reviews are added to businessConfig.reviews.
 */
export function ReviewsSection() {
  const reviews = businessConfig.reviews;

  if (!reviews || reviews.length === 0) {
    return null;
  }

  const marqueeItems = [...reviews, ...reviews];

  return (
    <section
      aria-label="Customer Reviews"
      className="py-16 sm:py-20 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#1463DF]">
              Customer Reviews
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Trusted by Homeowners Across Hyderabad
            </h2>
          </div>

          {businessConfig.socialLinks.googleBusinessProfile && (
            <a
              href={businessConfig.socialLinks.googleBusinessProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463DF] hover:underline"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="marquee-wrapper mt-10 w-full overflow-hidden">
        <div className="animate-marquee gap-5 px-4">
          {marqueeItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className="w-80 sm:w-96 shrink-0 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 shadow-xs"
            >
              <div
                className="flex items-center gap-1 text-amber-500"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#111827]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3">
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#4B5563]">{review.location}</p>
                </div>
                {review.googleReviewUrl && (
                  <a
                    href={review.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1463DF] hover:underline"
                  >
                    <span>Google</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
