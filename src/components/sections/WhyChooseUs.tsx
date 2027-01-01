"use client";

import { useState } from "react";
import Image from "next/image";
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
                    ? "rounded-[16px] bg-date-brown p-4 text-on-date-brown shadow-[0_20px_40px_rgba(59,35,20,0.18)] lg:flex lg:h-[416px] lg:min-w-0 lg:flex-[2] lg:flex-col lg:rounded-[20px] lg:p-6"
                    : "rounded-[16px] border border-light-outline-variant bg-white p-4 text-date-brown lg:flex lg:h-[416px] lg:min-w-0 lg:flex-1 lg:flex-col lg:rounded-[20px] lg:p-6 lg:hover:border-light-outline lg:hover:shadow-[0_10px_24px_rgba(59,35,20,0.08)]"
                }`}
              >
                {/* Mobile accordion */}
                <div className="lg:hidden">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={descriptionId}
                    onClick={() => handleSelect(index)}
                    className="flex w-full items-center gap-2 text-left transition-opacity duration-[120ms] ease-out active:opacity-90"
                  >
                    <span
                      className={`relative size-14 shrink-0 overflow-hidden rounded-[12px] ${
                        isActive ? "ring-1 ring-jaggery-gold/50" : ""
                      }`}
                    >
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>

                    <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-label text-[12px] leading-[18px] font-semibold ${
                          isActive
                            ? "bg-jaggery-gold text-on-jaggery-gold"
                            : "bg-light-surface-container text-light-on-surface-variant"
                        }`}
                      >
                        {item.stepLabel}
                      </span>
                      <span className="font-headline text-[18px] leading-[26px] font-semibold">
                        {item.title}
                      </span>
                    </span>

                    <MaterialIcon name={item.icon} className="text-[20px]" />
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
                  className="hidden h-full w-full text-left active:opacity-95 lg:flex lg:flex-col"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 font-label text-label-sm leading-[18px] font-semibold ${
                        isActive
                          ? "bg-jaggery-gold text-on-jaggery-gold"
                          : "bg-light-surface-container text-light-on-surface-variant"
                      }`}
                    >
                      {item.stepLabel}
                    </span>
                    <span
                      className={`flex size-11 items-center justify-center rounded-[12px] ${
                        isActive
                          ? "bg-date-brown-container text-on-date-brown"
                          : item.tone === "peach"
                            ? "bg-light-surface-variant text-light-primary"
                            : "bg-light-secondary-container text-light-secondary"
                      }`}
                    >
                      <MaterialIcon name={item.icon} className="text-[22px]" />
                    </span>
                  </span>

                  <span
                    className={`relative mt-3 block h-[160px] w-full overflow-hidden rounded-[12px] ${
                      isActive ? "border border-jaggery-gold/50" : ""
                    }`}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes={
                        isActive
                          ? "(min-width: 1024px) 340px, 56px"
                          : "(min-width: 1024px) 176px, 56px"
                      }
                      className="object-cover"
                    />
                  </span>

                  <span className="mt-auto flex flex-col items-start">
                    <span
                      className={
                        isActive
                          ? "font-headline text-headline-md"
                          : "font-headline text-[18px] leading-[26px] font-semibold"
                      }
                    >
                      {item.title}
                    </span>
                    {isActive ? (
                      <span className="mt-2 font-body text-body-md leading-[26px] text-on-date-brown-container">
                        {item.description}
                      </span>
                    ) : null}
                    <span className={`flex flex-wrap gap-2 ${isActive ? "mt-4" : "mt-2"}`}>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full bg-date-brown-container px-3 py-1 font-label text-label-sm leading-[18px] ${
                            isActive ? "text-on-date-brown-container" : "text-on-date-brown"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
