"use client";

import { useCallback, useEffect, useState, type AnimationEvent } from "react";
import Image from "next/image";
import { brandAssets, orderPopupContent, siteConfig } from "@/data/site-data";
import { buildReminderWhatsAppUrl } from "@/lib/whatsapp";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

type PopupPhase = "hidden" | "visible" | "closing";

function isPopupDismissed(storageKey: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey) === "1";
  } catch {
    return false;
  }
}

function persistPopupDismissal(storageKey: string): void {
  try {
    window.sessionStorage.setItem(storageKey, "1");
  } catch {
    // Session storage can be unavailable in restricted browser contexts.
  }
}

export function OrderPopupCard() {
  const {
    reminderLabel,
    heading,
    subtitle,
    ctaLabel,
    closeLabel,
    delayMs,
    storageKey,
  } = orderPopupContent;
  const [phase, setPhase] = useState<PopupPhase>("hidden");
  const whatsappHref = buildReminderWhatsAppUrl(siteConfig.whatsappNumber);

  useEffect(() => {
    if (isPopupDismissed(storageKey)) return;

    const showTimer = window.setTimeout(() => {
      setPhase("visible");
    }, delayMs);

    return () => window.clearTimeout(showTimer);
  }, [delayMs, storageKey]);

  const dismiss = useCallback(() => {
    if (phase !== "visible") return;
    persistPopupDismissal(storageKey);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setPhase("hidden");
      return;
    }

    setPhase("closing");
  }, [phase, storageKey]);

  useEffect(() => {
    if (phase !== "visible") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, dismiss]);

  useEffect(() => {
    if (phase !== "closing") return;

    // Unmount even if the exit animation is skipped (e.g. motion preference changes mid-close).
    const fallbackTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 220);

    return () => window.clearTimeout(fallbackTimer);
  }, [phase]);

  if (phase === "hidden") return null;

  const handleAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (phase === "closing" && event.target === event.currentTarget) {
      setPhase("hidden");
    }
  };

  return (
    <div className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-24px)] max-w-[366px] -translate-x-1/2 md:left-auto md:right-6 md:w-full md:max-w-[380px] md:translate-x-0">
      <aside
        aria-label={reminderLabel}
        onAnimationEnd={handleAnimationEnd}
        className={`relative rounded-xl border border-jaggery-gold/40 bg-date-brown p-4 text-on-date-brown shadow-2xl ${
          phase === "closing"
            ? "pointer-events-none animate-slide-out-bottom md:animate-slide-out-side"
            : "animate-slide-in-bottom md:animate-slide-in-side"
        }`}
      >
        <div
          aria-hidden="true"
          className="mx-auto mt-1 mb-4 h-1 w-10 rounded-full bg-on-date-brown/25 md:hidden"
        />

        <div className="flex items-center gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-[12px] border border-jaggery-gold/50 md:size-14">
            <Image
              src={brandAssets.hero.src}
              alt={brandAssets.hero.alt}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1 md:pr-8">
            <h2 className="font-headline text-title-lg font-semibold text-on-date-brown">
              {heading}
            </h2>
            <p className="font-body text-body-md text-on-date-brown-container">
              {subtitle}
            </p>
          </div>
        </div>

        <WhatsAppOrderButton
          href={whatsappHref}
          label={ctaLabel}
          icon={<WhatsAppIcon className="size-4" />}
          className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 font-label text-label-lg font-semibold text-on-whatsapp transition-[background-color,transform] duration-[120ms] ease-out hover:bg-whatsapp/90 active:scale-[0.99] active:bg-whatsapp/80"
        />

        <button
          type="button"
          aria-label={closeLabel}
          onClick={dismiss}
          className="absolute top-1.5 right-3 flex size-8 items-center justify-center rounded-full text-on-date-brown/75 transition-[background-color,color,transform] duration-[120ms] ease-out after:absolute after:-inset-1.5 after:content-[''] hover:bg-white/10 hover:text-on-date-brown active:scale-95 md:top-2 md:right-2"
        >
          <MaterialIcon name="close" className="text-[18px]" />
        </button>
      </aside>
    </div>
  );
}
