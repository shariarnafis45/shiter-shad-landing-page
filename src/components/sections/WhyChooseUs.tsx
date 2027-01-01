import { whyChooseUsContent } from "@/data/site-data";
import { toBengaliDigits } from "@/lib/format-bengali";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

// Static preview of the default active story card. Phase 4 adds desktop/mobile interactions.
const activeIndex = 0;

export function WhyChooseUs() {
  const { eyebrow, heading, items } = whyChooseUsContent;
  const activeItem = items[activeIndex];
  const inactiveItems = items.filter((_, index) => index !== activeIndex);

  return (
    <section id="why-us" className="bg-light-background pt-8 pb-9 lg:pt-16 lg:pb-10">
      <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="hidden font-label text-label-sm font-semibold text-light-primary lg:block">
              {eyebrow}
            </p>
            <h2 className="max-w-[205px] font-headline text-headline-lg-mobile text-date-brown lg:mt-1 lg:max-w-none lg:text-headline-lg">
              {heading}
            </h2>
          </div>

          <div className="flex shrink-0 items-end gap-3 lg:items-center">
            <p className="pb-2 font-label text-label-md font-semibold text-date-brown lg:pb-0">
              {toBengaliDigits(String(activeIndex + 1).padStart(2, "0"))}{" "}
              <span className="font-normal text-light-on-surface-variant">
                / {toBengaliDigits(String(items.length).padStart(2, "0"))}
              </span>
            </p>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                aria-label="আগের ধাপ"
                className="flex size-10 items-center justify-center rounded-full border border-light-outline-variant bg-white text-date-brown transition-colors duration-[120ms] ease-out hover:bg-light-surface-container-low"
              >
                <MaterialIcon name="arrow_back" className="text-[20px]" />
              </button>
              <button
                type="button"
                aria-label="পরের ধাপ"
                className="flex size-10 items-center justify-center rounded-full bg-date-brown text-on-date-brown transition-colors duration-[120ms] ease-out hover:bg-date-brown-container"
              >
                <MaterialIcon name="arrow_forward" className="text-[20px]" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:flex-row lg:gap-4">
          <article
            aria-current="step"
            className="rounded-[16px] bg-date-brown p-4 text-on-date-brown shadow-[0_20px_40px_rgba(59,35,20,0.18)] lg:flex lg:h-[300px] lg:flex-col lg:grow-[383] lg:basis-0 lg:rounded-[20px] lg:p-6"
          >
            {/* Mobile active layout */}
            <div className="lg:hidden">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-jaggery-gold px-2.5 py-1 font-label text-label-sm leading-[18px] font-semibold text-on-jaggery-gold">
                  {activeItem.number}
                </span>
                <h3 className="min-w-0 flex-1 font-headline text-[18px] leading-[26px] font-semibold">
                  {activeItem.title}
                </h3>
                <MaterialIcon name={activeItem.icon} className="shrink-0 text-[20px]" />
              </div>
              <p className="mt-3 font-body text-[15px] leading-[25px] text-on-date-brown-container">
                {activeItem.description}
              </p>
            </div>

            {/* Desktop active layout */}
            <div className="hidden lg:flex lg:h-full lg:flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-jaggery-gold px-3 py-1 font-label text-label-sm font-semibold text-on-jaggery-gold">
                  {activeItem.stepLabel}
                </span>
                <span className="flex size-11 items-center justify-center rounded-[12px] bg-date-brown-container text-on-date-brown">
                  <MaterialIcon name={activeItem.icon} className="text-[22px]" />
                </span>
              </div>

              <div className="mt-auto">
                <h3 className="font-headline text-headline-md">{activeItem.title}</h3>
                <p className="mt-2 font-body text-body-md leading-[26px] text-on-date-brown-container">
                  {activeItem.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-date-brown-container px-3 py-1 font-label text-label-sm text-on-date-brown-container"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {inactiveItems.map((item) => (
            <article
              key={item.id}
              className="grid h-[60px] grid-cols-[auto_1fr_auto] items-center gap-3.5 rounded-[16px] border border-light-outline-variant bg-white px-4 text-date-brown lg:h-[300px] lg:min-w-0 lg:flex-1 lg:basis-0 lg:grow-[224] lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-0 lg:rounded-[20px] lg:p-6"
            >
              <span className="flex size-[30px] items-center justify-center rounded-full bg-light-surface-container font-label text-[12px] leading-none font-semibold text-light-on-surface-variant lg:hidden">
                {item.number}
              </span>
              <span className="hidden w-fit rounded-full bg-light-surface-container px-2.5 py-1 font-label text-label-sm leading-none font-semibold lg:col-start-1 lg:row-start-1 lg:inline-flex lg:justify-self-start lg:self-start">
                {item.stepLabel}
              </span>

              <h3 className="min-w-0 font-headline text-[18px] leading-[26px] font-semibold lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:self-end">
                {item.title}
              </h3>

              <span
                className={`flex size-5 items-center justify-center lg:col-start-2 lg:row-start-1 lg:size-11 lg:justify-self-end lg:self-start lg:rounded-[12px] ${
                  item.tone === "peach"
                    ? "text-light-primary lg:bg-light-surface-variant"
                    : "text-light-secondary lg:bg-light-secondary-container"
                }`}
              >
                <MaterialIcon name={item.icon} className="text-[20px] lg:text-[22px]" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
