"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { faqContent, productPackages, siteConfig } from "@/data/site-data";
import { toBengaliDigits } from "@/lib/format-bengali";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

export function FAQSection() {
  const { eyebrow, heading, subtitle, cta, items } = faqContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const defaultPackage = productPackages[0];
  const whatsappHref = buildOrderWhatsAppUrl(siteConfig.whatsappNumber, {
    productName: siteConfig.productName,
    packageLabel: defaultPackage.weightLabel,
    quantity: 1,
  });

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="faq" className="bg-light-background pt-8 pb-8 lg:pt-16 lg:pb-16">
      <div className="container-page grid gap-4 lg:grid-cols-[347px_minmax(0,1fr)] lg:gap-8">
        <div>
          <SectionEyebrow icon="help">{eyebrow}</SectionEyebrow>
          <h2 className="mt-px font-headline text-headline-lg-mobile text-date-brown lg:mt-0.5 lg:text-headline-lg">
            {heading}
          </h2>
          <p className="mt-1 hidden max-w-[340px] font-body text-body-md text-light-on-surface-variant lg:block">
            {subtitle}
          </p>

          <div className="mt-6 hidden rounded-[20px] bg-date-brown p-6 text-on-date-brown shadow-[0_16px_36px_rgba(59,35,20,0.14)] lg:block">
            <h3 className="font-headline text-[18px] leading-[26px] font-bold text-on-date-brown">
              {cta.title}
            </h3>
            <p className="mt-2 font-body text-[14px] leading-[22px] text-on-date-brown-container">
              {cta.description}
            </p>
            <WhatsAppOrderButton
              href={whatsappHref}
              label={cta.ctaLabel}
              className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-jaggery-gold px-4 font-label text-label-lg font-semibold text-on-jaggery-gold transition-[background-color,transform] duration-[120ms] ease-out hover:bg-jaggery-gold/90 active:scale-[0.98] active:bg-jaggery-gold/80"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:gap-4">
          {items.map((item, index) => {
            const isOpen = index === openIndex;
            const buttonId = `${item.id}-button`;
            const answerId = `${item.id}-answer`;

            return (
              <article
                key={item.id}
                className={`rounded-[16px] border bg-white transition-colors duration-[120ms] ease-out ${
                  isOpen
                    ? "border-light-primary shadow-[0_8px_20px_rgba(59,35,20,0.06)]"
                    : "border-light-outline-variant"
                }`}
              >
                <h3>
                  <button
                    ref={(node) => {
                      triggerRefs.current[index] = node;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggle(index)}
                    onKeyDown={(event) => handleTriggerKeyDown(event, index)}
                    className={`flex w-full items-center gap-3 rounded-[16px] px-4 text-left transition-[background-color,opacity] duration-[120ms] ease-out lg:gap-4 lg:px-6 ${
                      isOpen
                        ? "pt-4 pb-2 active:opacity-90 lg:pt-6 lg:pb-4"
                        : "py-4 hover:bg-light-surface-container-low/60 active:bg-light-surface-container-low lg:py-6"
                    }`}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-light-surface-variant font-label text-[12px] leading-none font-semibold text-light-primary lg:size-8 lg:text-[13px]">
                      {toBengaliDigits(String(index + 1).padStart(2, "0"))}
                    </span>
                    <span className="min-w-0 flex-1 font-headline text-[16px] leading-[24px] font-bold text-date-brown lg:text-headline-sm">
                      {item.question}
                    </span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full lg:size-8 ${
                        isOpen
                          ? "bg-date-brown text-on-date-brown"
                          : "bg-light-surface-container text-light-primary"
                      }`}
                    >
                      <MaterialIcon
                        name={isOpen ? "expand_less" : "expand_more"}
                        className="text-[18px]"
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="animate-panel-enter px-4 pb-4 lg:px-6 lg:pb-6"
                >
                  <div className="border-t border-light-outline-variant/70 pt-3 lg:pt-4">
                    <p className="pl-10 font-body text-[14px] leading-[24px] text-light-on-surface-variant lg:pl-12 lg:text-[15px] lg:leading-[26px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="mt-2 flex items-center justify-between gap-3 rounded-[16px] bg-date-brown px-4 py-4 text-on-date-brown lg:hidden">
            <div className="min-w-0">
              <p className="font-headline text-[15px] leading-[22px] font-bold text-on-date-brown">
                {cta.titleMobile ?? cta.title}
              </p>
              <p className="mt-1 font-body text-[13px] leading-[20px] text-on-date-brown-container">
                {cta.descriptionMobile ?? cta.description}
              </p>
            </div>
            <WhatsAppOrderButton
              href={whatsappHref}
              label={cta.ctaLabel}
              icon={<MaterialIcon name="sms" className="text-[16px]" />}
              className="flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-jaggery-gold px-3 font-label text-[13px] leading-[18px] font-semibold text-on-jaggery-gold transition-[background-color,transform] duration-[120ms] ease-out hover:bg-jaggery-gold/90 active:scale-[0.98] active:bg-jaggery-gold/80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
