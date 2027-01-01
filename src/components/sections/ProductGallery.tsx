"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryContent } from "@/data/site-data";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { SectionEyebrow } from "@/components/ui/SectionHeading";

export function ProductGallery() {
  const { eyebrow, heading, description, items } = galleryContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex] ?? items[0];

  return (
    <section id="gallery" className="bg-light-background pt-8 pb-8 lg:pt-16 lg:pb-16">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <SectionEyebrow icon="photo_library">{eyebrow}</SectionEyebrow>
            <h2 className="mt-0 font-headline text-headline-lg-mobile text-date-brown lg:text-headline-lg">
              {heading}
            </h2>
          </div>
          <p className="hidden max-w-[440px] font-body text-body-md text-light-on-surface-variant lg:block">
            {description}
          </p>
        </div>

        <div className="mt-4 grid gap-4 lg:mt-[34px] lg:grid-cols-[633fr_446fr] lg:gap-[25px]">
          <div className="relative h-[280px] overflow-hidden rounded-[20px] border border-light-outline-variant bg-date-brown lg:h-[424px]">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="(min-width: 1024px) 636px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,16,8,0)_38%,rgba(30,16,8,0.55)_66%,rgba(30,16,8,0.94)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-4 lg:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-jaggery-gold px-3 py-1 font-label text-[12px] leading-[18px] font-semibold text-on-jaggery-gold lg:text-label-sm">
                <MaterialIcon name="eco" className="text-[14px] lg:text-[15px]" />
                {activeItem.previewBadge}
              </span>
              <h3 className="mt-2 font-headline text-[20px] leading-[28px] font-bold text-on-date-brown lg:mt-1.5 lg:text-[24px] lg:leading-[34px]">
                {activeItem.previewTitle}
              </h3>
              <p className="mt-0.5 font-body text-[13px] leading-[20px] text-on-date-brown/90 lg:hidden">
                {activeItem.previewDescriptionMobile ?? activeItem.previewDescription}
              </p>
              <p className="mt-1 hidden max-w-[560px] font-body text-[14px] leading-[22px] text-on-date-brown/90 lg:mt-2 lg:block lg:text-[16px] lg:leading-[26px]">
                {activeItem.previewDescription}
              </p>
            </div>
          </div>

          {/* Desktop selectable list */}
          <div className="hidden h-full flex-col justify-between lg:flex">
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex h-[130px] w-full items-center gap-4 rounded-[20px] border p-4 text-left transition-[background-color,border-color,color,transform] duration-[120ms] ease-out active:scale-[0.99] ${
                    isActive
                      ? "border-date-brown bg-date-brown text-on-date-brown shadow-[0_10px_22px_rgba(59,35,20,0.16)]"
                      : "border-light-outline-variant bg-light-surface-container-low text-date-brown hover:border-light-outline hover:bg-white active:bg-light-surface-container"
                  }`}
                >
                  <div
                    className={`relative size-24 shrink-0 overflow-hidden rounded-[12px] ${
                      isActive
                        ? "ring-1 ring-jaggery-gold/80"
                        : "ring-1 ring-light-outline-variant/60"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`font-label text-[12px] leading-[18px] font-medium ${
                        isActive ? "text-jaggery-gold" : "text-light-primary"
                      }`}
                    >
                      {item.label}
                    </p>
                    <h3
                      className={`mt-0.5 font-headline text-[18px] leading-[26px] font-semibold ${
                        isActive ? "text-on-date-brown" : "text-date-brown"
                      }`}
                    >
                      {item.listTitle}
                    </h3>
                    <p
                      className={`font-body text-[13px] leading-[18px] ${
                        isActive
                          ? "text-on-date-brown-container"
                          : "text-light-on-surface-variant"
                      }`}
                    >
                      {item.listDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile thumbnails */}
          <div className="grid grid-cols-3 gap-2 lg:hidden">
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-[14px] border p-2 text-center transition-[background-color,border-color,transform] duration-[120ms] ease-out active:scale-[0.98] ${
                    isActive
                      ? "border-date-brown bg-date-brown"
                      : "border-light-outline-variant bg-white hover:border-light-outline active:bg-light-surface-container-low"
                  }`}
                >
                  <div className="relative h-16 w-full overflow-hidden rounded-[8px]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 0px, 111px"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={`flex h-5 items-center justify-center px-1 font-label text-[12px] leading-none font-semibold ${
                      isActive ? "text-on-date-brown" : "text-date-brown"
                    }`}
                  >
                    {item.thumbnailLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
