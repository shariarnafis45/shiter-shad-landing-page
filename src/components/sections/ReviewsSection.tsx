import { reviewsContent } from "@/data/site-data";
import type { ReviewItem, ReviewMetric } from "@/types/site";
import { toBengaliDigits } from "@/lib/format-bengali";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { SectionEyebrow } from "@/components/ui/SectionHeading";

function ReviewStars({
  count,
  className = "text-[14px] lg:text-[18px]",
}: {
  count: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${toBengaliDigits(count)} এর মধ্যে ${toBengaliDigits(count)} তারা`}
      className="flex items-center gap-1 text-jaggery-gold"
    >
      {Array.from({ length: count }).map((_, index) => (
        <MaterialIcon key={index} name="star" className={className} />
      ))}
    </div>
  );
}

function MetricTile({ metric }: { metric: ReviewMetric }) {
  return (
    <div className="rounded-[12px] bg-date-brown-container px-2.5 py-2.5 lg:px-4 lg:py-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-2">
        <span className="font-body text-[11px] leading-[16px] font-medium text-on-date-brown-container lg:text-[13px] lg:leading-[18px]">
          <span className="lg:hidden">{metric.labelMobile ?? metric.label}</span>
          <span className="hidden lg:inline">{metric.label}</span>
        </span>
        <span className="mt-0.5 font-label text-[13px] leading-[18px] font-bold text-on-date-brown lg:mt-0 lg:text-[13px]">
          {toBengaliDigits(metric.value)}%
        </span>
      </div>
      <div className="mt-1.5 hidden h-1.5 w-full overflow-hidden rounded-full bg-date-brown lg:block">
        <div
          className="h-full rounded-full bg-jaggery-gold"
          style={{ width: `${metric.value}%` }}
        />
      </div>
    </div>
  );
}

function SliderControls({ dotCount }: { dotCount: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-1.5 lg:gap-2" aria-hidden="true">
        {Array.from({ length: dotCount }).map((_, index) => {
          const responsiveVisibility =
            index < 3 ? "" : index === 3 ? "hidden md:block lg:hidden" : "md:hidden";

          return (
            <span
              key={index}
              className={`${
                index === 0
                  ? "h-2 w-5 rounded-full bg-date-brown lg:w-6"
                  : "size-2 rounded-full bg-light-outline-variant/70"
              } ${responsiveVisibility}`}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="আগের রিভিউ"
          className="flex size-9 items-center justify-center rounded-full border border-light-outline-variant bg-white text-date-brown transition-colors duration-[120ms] ease-out hover:bg-light-surface-container-low lg:size-10"
        >
          <MaterialIcon name="arrow_back" className="text-[20px]" />
        </button>
        <button
          type="button"
          aria-label="পরের রিভিউ"
          className="flex size-9 items-center justify-center rounded-full bg-date-brown text-on-date-brown transition-colors duration-[120ms] ease-out hover:bg-date-brown-container lg:size-10"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article
      className={`flex w-full shrink-0 flex-col rounded-[16px] bg-white p-4 md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] lg:p-6 ${
        review.highlighted
          ? "border-2 border-jaggery-gold"
          : "border border-light-outline-variant"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <ReviewStars count={review.rating} />
        <span className="rounded-full bg-light-surface-container px-4 py-0.5 font-label text-[11px] leading-[18px] font-medium text-light-on-surface-variant lg:bg-light-surface-variant lg:px-2.5 lg:text-[12px] lg:leading-[18px] lg:text-light-primary">
          {review.packageLabel}
        </span>
      </div>

      <p className="mt-3 font-body text-[14px] leading-[24px] text-light-on-surface lg:mt-4 lg:text-[15px] lg:leading-[26px]">
        <span className="lg:hidden">“{review.quoteMobile ?? review.quote}”</span>
        <span className="hidden lg:inline">“{review.quote}”</span>
      </p>

      <div className="mt-auto pt-2.5 lg:pt-6">
        <div className="border-t border-light-outline-variant/70 pt-1 lg:pt-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-date-brown font-label text-[12px] font-semibold text-jaggery-gold lg:size-9 lg:text-[13px]">
                {review.initials}
              </span>
              <div className="min-w-0">
                <p className="font-label text-[13px] leading-[18px] font-bold text-date-brown lg:hidden">
                  {review.name} • {review.location} (নমুনা)
                </p>
                <p className="hidden font-label text-[15px] leading-[20px] font-bold text-date-brown lg:block">
                  {review.name}
                </p>
                <p className="hidden font-body text-[12px] leading-[20px] text-light-on-surface-variant lg:block">
                  {review.location} • {review.customerLabel}
                </p>
              </div>
            </div>

            {review.badgeLabel ? (
              <>
                <span className="hidden shrink-0 items-center gap-1 rounded-full bg-light-secondary-container px-2.5 py-1 font-label text-[11px] leading-[16px] font-semibold text-light-secondary lg:inline-flex">
                  <MaterialIcon name="verified" className="text-[13px]" />
                  {review.badgeLabel}
                </span>
                <MaterialIcon
                  name="verified"
                  className="shrink-0 text-[18px] text-light-secondary lg:hidden"
                />
              </>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const { eyebrow, heading, disclaimer, disclaimerMobile, summary, items } = reviewsContent;

  return (
    <section id="reviews" className="bg-light-surface-container-low pt-8 pb-8 lg:pt-16 lg:pb-16">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div>
            <SectionEyebrow icon="reviews">{eyebrow}</SectionEyebrow>
            <h2 className="mt-px font-headline text-headline-lg-mobile text-date-brown lg:mt-0 lg:text-headline-lg">
              {heading}
            </h2>
            <p className="mt-1 font-body text-[12px] leading-[18px] text-light-on-surface-variant lg:hidden">
              {disclaimerMobile ?? disclaimer}
            </p>
          </div>
          <p className="hidden font-body text-[13px] leading-[20px] text-light-on-surface-variant lg:block lg:pb-1">
            {disclaimer}
          </p>
        </div>

        <div className="mt-4 rounded-[20px] bg-date-brown px-4 pt-3 pb-4 text-on-date-brown shadow-[0_16px_36px_rgba(59,35,20,0.14)] lg:mt-[34px] lg:flex lg:items-center lg:gap-0 lg:px-8 lg:py-8">
          {/* Mobile summary */}
          <div className="lg:hidden">
            <div className="flex h-10 items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-[24px] leading-none font-bold text-jaggery-gold">
                  {toBengaliDigits(summary.rating)}
                </span>
                <ReviewStars count={summary.stars} className="text-[16px]" />
              </div>
              <span className="font-body text-[12px] leading-[18px] text-on-date-brown-container">
                {summary.ratingCaptionMobile ?? summary.ratingCaption}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-1">
              {summary.metrics.map((metric) => (
                <MetricTile key={metric.id} metric={metric} />
              ))}
            </div>
          </div>

          {/* Desktop summary */}
          <div className="hidden lg:contents">
            <div className="shrink-0">
              <p className="font-display text-[44px] leading-none font-bold text-jaggery-gold">
                {toBengaliDigits(summary.rating)}
              </p>
              <p className="mt-1 font-body text-[13px] leading-[18px] text-on-date-brown-container">
                {summary.ratingCaption}
              </p>
            </div>

            <div className="shrink-0 lg:ml-[22px]">
              <ReviewStars count={summary.stars} className="text-[18px]" />
              <p className="mt-2 font-body text-[16px] leading-[24px] text-on-date-brown">
                ক্রেতাদের আস্থা ও সন্তুষ্টি
              </p>
            </div>

            <div className="h-[66px] w-px shrink-0 bg-light-outline-variant/20 lg:ml-[65px]" />

            <div className="grid flex-1 grid-cols-3 gap-4 lg:ml-8">
              {summary.metrics.map((metric) => (
                <MetricTile key={metric.id} metric={metric} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col lg:mt-0">
          <div className="order-2 mt-3.5 lg:order-1 lg:mt-8 lg:mb-8">
            <SliderControls dotCount={items.length} />
          </div>

          <div className="order-1 overflow-hidden lg:order-2">
            <div className="flex items-start gap-6 lg:items-stretch">
              {items.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
