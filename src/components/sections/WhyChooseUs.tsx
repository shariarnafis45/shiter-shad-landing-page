"use client";

import { useState } from "react";
import { whyChooseUsContent } from "@/data/site-data";
import { toBengaliDigits } from "@/lib/format-bengali";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export function WhyChooseUs() {
  const { eyebrow, heading, items } = whyChooseUsContent;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrevious = () => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  const handleSelect = (index: number) => {
    setActiveIndex(index);
  };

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
                onClick={handlePrevious}
                className="flex size-10 items-center justify-center rounded-full border border-light-outline-variant bg-white text-date-brown transition-[background-color,transform] duration-[120ms] ease-out hover:bg-light-surface-container-low active:scale-95 active:bg-light-surface-container"
              >
                <MaterialIcon name="arrow_back" className="text-[20px]" />
              </button>
              <button
                type="button"
                aria-label="পরের ধাপ"
                onClick={handleNext}
                className="flex size-10 items-center justify-center rounded-full bg-date-brown text-on-date-brown transition-[background-color,transform] duration-[120ms] ease-out hover:bg-date-brown-container active:scale-95"
              >
                <MaterialIcon name="arrow_forward" className="text-[20px]" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:flex-row lg:gap-4">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            const descriptionId = `${item.id}-description`;

            return (
              <article
                key={item.id}
                aria-current={isActive ? "step" : undefined}
                className={`transition-[flex-grow,background-color,color,box-shadow,border-color] duration-[240ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                  isActive
                    ? "rounded-[16px] bg-date-brown p-4 text-on-date-brown shadow-[0_20px_40px_rgba(59,35,20,0.18)] lg:flex lg:h-[300px] lg:min-w-0 lg:flex-col lg:grow-[383] lg:basis-0 lg:rounded-[20px] lg:p-6"
                    : "h-[60px] rounded-[16px] border border-light-outline-variant bg-white text-date-brown lg:flex lg:h-[300px] lg:min-w-0 lg:flex-1 lg:basis-0 lg:grow-[224] lg:flex-col lg:rounded-[20px] lg:p-6 lg:hover:border-light-outline lg:hover:shadow-[0_10px_24px_rgba(59,35,20,0.08)]"
                }`}
              >
                {/* Mobile accordion */}
                <div className={isActive ? "lg:hidden" : "h-full lg:hidden"}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={descriptionId}
                    onClick={() => handleSelect(index)}
                    className={`flex w-full items-center text-left transition-[background-color,opacity] duration-[120ms] ease-out ${
                      isActive
                        ? "gap-2.5 active:opacity-90"
                        : "h-full gap-3.5 rounded-[12px] px-4 hover:bg-light-surface-container-low/60 active:bg-light-surface-container-low"
                    }`}
                  >
                    {isActive ? (
                      <span className="rounded-full bg-jaggery-gold px-2.5 py-1 font-label text-label-sm leading-[18px] font-semibold text-on-jaggery-gold">
                        {item.number}
                      </span>
                    ) : (
                      <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-light-surface-container font-label text-[12px] leading-none font-semibold text-light-on-surface-variant">
                        {item.number}
                      </span>
                    )}
                    <span className="min-w-0 flex-1 font-headline text-[18px] leading-[26px] font-semibold">
                      {item.title}
                    </span>
                    {isActive ? (
                      <MaterialIcon name={item.icon} className="shrink-0 text-[20px]" />
                    ) : (
                      <span
                        className={`flex size-5 shrink-0 items-center justify-center ${
                          item.tone === "peach"
                            ? "text-light-primary"
                            : "text-light-secondary"
                        }`}
                      >
                        <MaterialIcon name={item.icon} className="text-[20px]" />
                      </span>
                    )}
                  </button>
                  <div id={descriptionId} hidden={!isActive} className="animate-panel-enter">
                    <p className="mt-3 font-body text-[15px] leading-[25px] text-on-date-brown-container">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Desktop card */}
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelect(index)}
                  className={`hidden h-full w-full text-left active:opacity-95 ${
                    isActive
                      ? "lg:flex flex-col"
                      : "lg:grid lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr]"
                  }`}
                >
                  {isActive ? (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-jaggery-gold px-3 py-1 font-label text-label-sm font-semibold text-on-jaggery-gold">
                          {item.stepLabel}
                        </span>
                        <span className="flex size-11 items-center justify-center rounded-[12px] bg-date-brown-container text-on-date-brown">
                          <MaterialIcon name={item.icon} className="text-[22px]" />
                        </span>
                      </div>

                      <div className="mt-auto">
                        <span className="block font-headline text-headline-md">
                          {item.title}
                        </span>
                        <p className="mt-2 font-body text-body-md leading-[26px] text-on-date-brown-container">
                          {item.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-date-brown-container px-3 py-1 font-label text-label-sm text-on-date-brown-container"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="w-fit justify-self-start self-start rounded-full bg-light-surface-container px-2.5 py-1 font-label text-label-sm leading-none font-semibold">
                        {item.stepLabel}
                      </span>
                      <span
                        className={`col-start-2 row-start-1 flex size-11 items-center justify-center justify-self-end self-start rounded-[12px] ${
                          item.tone === "peach"
                            ? "bg-light-surface-variant text-light-primary"
                            : "bg-light-secondary-container text-light-secondary"
                        }`}
                      >
                        <MaterialIcon name={item.icon} className="text-[22px]" />
                      </span>
                      <span className="col-span-2 col-start-1 row-start-2 min-w-0 self-end font-headline text-[18px] leading-[26px] font-semibold">
                        {item.title}
                      </span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
