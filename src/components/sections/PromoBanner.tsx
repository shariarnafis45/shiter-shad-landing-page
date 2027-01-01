import { promoBannerConfig, siteConfig } from "@/data/site-data";
import { formatPrice } from "@/lib/format-bengali";
import { getPackageById } from "@/lib/pricing";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

export function PromoBanner() {
  const featuredPackage = getPackageById(promoBannerConfig.featuredPackageId);
  const whatsappHref = buildOrderWhatsAppUrl(siteConfig.whatsappNumber, {
    productName: siteConfig.productName,
    packageLabel: featuredPackage.weightLabel,
    quantity: 1,
  });

  return (
    <section aria-label="মৌসুমি বিশেষ প্যাক" className="bg-light-background pb-9 lg:pt-14 lg:pb-8">
      <div className="container-page">
        <div className="flex flex-col gap-4 rounded-[20px] bg-date-brown px-6 py-6 text-on-date-brown shadow-[0_18px_40px_rgba(59,35,20,0.14)] lg:min-h-[182px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:rounded-[20px] lg:px-8 lg:py-7">
          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-date-brown-container px-3 py-1 font-label text-[12px] leading-[18px] font-medium text-on-date-brown-container lg:text-label-sm">
              {promoBannerConfig.eyebrow}
            </span>
            <h2 className="mt-2 font-headline text-[24px] leading-[34px] font-bold text-on-date-brown lg:text-[36px] lg:leading-[46px]">
              {featuredPackage.name} — {formatPrice(featuredPackage.price)}
            </h2>
            <p className="mt-0.5 font-body text-[14px] leading-[22px] text-on-date-brown-container lg:hidden">
              {promoBannerConfig.descriptionMobile ?? promoBannerConfig.description}
            </p>
            <p className="mt-1.5 hidden font-body text-body-md text-on-date-brown-container lg:block">
              {promoBannerConfig.description}
            </p>
          </div>

          <WhatsAppOrderButton
            href={whatsappHref}
            label={promoBannerConfig.ctaLabel}
            className="flex h-[52px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-jaggery-gold px-6 font-label text-label-lg font-semibold text-on-jaggery-gold transition-[background-color,transform] duration-[120ms] ease-out hover:bg-jaggery-gold/90 active:scale-[0.98] active:bg-jaggery-gold/80 lg:h-[50px] lg:w-auto lg:min-w-[164px] lg:gap-2"
          />
        </div>
      </div>
    </section>
  );
}
