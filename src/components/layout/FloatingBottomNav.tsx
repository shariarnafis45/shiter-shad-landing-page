"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { navigationContent } from "@/data/site-data";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export function FloatingBottomNav() {
  const { items, center } = navigationContent;
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const leftItems = items.slice(0, 2);
  const rightItems = items.slice(2);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [items]);

  const renderDesktopPill = (item: (typeof items)[number]) => {
    const isActive = item.id === activeId;

    return (
      <a
        key={item.id}
        href={item.href}
        aria-current={isActive ? "location" : undefined}
        onClick={() => setActiveId(item.id)}
        className={`flex h-9 items-center gap-1.5 rounded-full px-4 font-label text-[13px] leading-[18px] font-semibold transition-[background-color,color,transform] duration-[120ms] ease-out active:scale-95 ${
          isActive
            ? "bg-date-brown text-on-date-brown"
            : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-date-brown"
        }`}
      >
        <MaterialIcon name={item.icon} className="text-[20px]" />
        {item.desktopLabel}
      </a>
    );
  };

  const renderMobilePill = (item: (typeof items)[number]) => {
    const isActive = item.id === activeId;

    return (
      <a
        key={item.id}
        href={item.href}
        aria-current={isActive ? "location" : undefined}
        onClick={() => setActiveId(item.id)}
        className={`flex h-11 flex-col items-center justify-center gap-0.5 rounded-full px-2.5 font-label text-[13px] leading-[18px] font-semibold transition-[background-color,color,transform] duration-[120ms] ease-out active:scale-95 ${
          isActive
            ? "bg-date-brown text-on-date-brown"
            : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-date-brown"
        }`}
      >
        <MaterialIcon name={item.icon} className="text-[20px]" />
        <span className="leading-[18px]">{item.mobileLabel}</span>
      </a>
    );
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-[366px] -translate-x-1/2 md:w-auto md:max-w-none">
      <div className="hidden justify-center md:flex">
        <nav
          aria-label="বিভাগসমূহ"
          className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface/85 px-3 py-2 shadow-xl"
        >
          {leftItems.map(renderDesktopPill)}

          <a
            href={center.href}
            aria-label="শীতের স্বাদ — উপরে যান"
            onClick={() => setActiveId(items[0]?.id ?? "")}
            className="relative -mt-8 mx-2 h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-jaggery-gold bg-light-surface shadow-lg transition-transform duration-[120ms] ease-out hover:scale-105 active:scale-100"
          >
            <Image
              src={center.src}
              alt={center.alt}
              fill
              sizes="64px"
              className="scale-125 object-contain"
            />
          </a>

          {rightItems.map(renderDesktopPill)}
        </nav>
      </div>

      <nav
        aria-label="বিভাগসমূহ"
        className="flex w-full items-center justify-between rounded-full border border-light-outline-variant bg-light-surface/85 px-2.5 py-1.5 shadow-xl md:hidden"
      >
        {leftItems.map(renderMobilePill)}

        <a
          href={center.href}
          aria-label="শীতের স্বাদ — উপরে যান"
          onClick={() => setActiveId(items[0]?.id ?? "")}
          className="relative -mt-7 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-jaggery-gold bg-light-surface shadow-lg transition-transform duration-[120ms] ease-out hover:scale-105 active:scale-100"
        >
          <Image
            src={center.src}
            alt={center.alt}
            fill
            sizes="56px"
            className="scale-125 object-contain"
          />
        </a>

        {rightItems.map(renderMobilePill)}
      </nav>
    </div>
  );
}
