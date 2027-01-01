import { trustHighlights } from "@/data/site-data";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function TrustHighlights() {
  return (
    <section
      aria-label="পণ্যের বৈশিষ্ট্য"
      className="border-y border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="container-page grid grid-cols-2 gap-2 py-4 lg:grid-cols-4 lg:gap-4 lg:py-6">
        {trustHighlights.map((highlight) => {
          const isPeach = highlight.tone === "peach";

          return (
            <div
              key={highlight.id}
              className="flex min-h-14 items-center gap-1.5 rounded-[12px] border border-light-outline-variant bg-white px-2 py-2 lg:min-h-0 lg:gap-3 lg:rounded-[16px] lg:p-4"
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] lg:size-11 lg:rounded-[12px] ${
                  isPeach
                    ? "bg-light-surface-variant text-light-primary"
                    : "bg-light-secondary-container text-light-secondary"
                }`}
              >
                {highlight.icon === "whatsapp" ? (
                  <WhatsAppIcon className="size-4 lg:size-5" />
                ) : (
                  <MaterialIcon name={highlight.icon} className="text-[18px] lg:text-[22px]" />
                )}
              </span>

              <div className="min-w-0">
                <h2 className="font-headline text-[13px] leading-[18px] font-semibold text-date-brown lg:text-[16px] lg:leading-[22px]">
                  <span className="lg:hidden">{highlight.titleMobile ?? highlight.title}</span>
                  <span className="hidden lg:inline">{highlight.title}</span>
                </h2>
                <p className="mt-0.5 font-body text-[11px] leading-[15px] text-light-on-surface-variant lg:mt-1 lg:text-[13px] lg:leading-[18px]">
                  <span className="lg:hidden">
                    {highlight.descriptionMobile ?? highlight.description}
                  </span>
                  <span className="hidden lg:inline">{highlight.description}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
