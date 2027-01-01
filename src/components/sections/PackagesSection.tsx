import { packagesSectionContent, productPackages, siteConfig } from "@/data/site-data";
import type { ProductPackage } from "@/types/site";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { Price } from "@/components/ui/Price";
import { SectionEyebrow } from "@/components/ui/SectionHeading";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

function PackageCard({ productPackage }: { productPackage: ProductPackage }) {
  const { name, weightLabel, boxLabel, price, compareAtPrice, badge, badgeMobile, featured } =
    productPackage;
  const features = productPackage.features;
  const featuresMobile = productPackage.featuresMobile ?? features;
  const whatsappHref = buildOrderWhatsAppUrl(siteConfig.whatsappNumber, {
    productName: siteConfig.productName,
    packageLabel: weightLabel,
    quantity: 1,
  });

  return (
    <article
      className={`flex flex-col rounded-[20px] p-6 lg:min-h-[401px] lg:p-8 ${
        featured
          ? "border-2 border-jaggery-gold bg-date-brown text-on-date-brown shadow-[0_18px_36px_rgba(59,35,20,0.16)]"
          : "border border-light-outline-variant bg-white text-light-on-surface shadow-[0_10px_28px_rgba(59,35,20,0.05)]"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        {badge ? (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-[13px] leading-[18px] font-medium ${
              featured
                ? "bg-jaggery-gold text-on-jaggery-gold"
                : "bg-light-secondary-container text-light-on-secondary-container"
            }`}
          >
            {featured ? (
              <MaterialIcon name="star" filled className="text-[14px]" />
            ) : null}
            <span className="lg:hidden">{badgeMobile ?? badge}</span>
            <span className="hidden lg:inline">{badge}</span>
          </span>
        ) : (
          <span />
        )}
        <span
          className={`font-label text-[13px] leading-[18px] font-normal ${
            featured ? "text-on-date-brown-container" : "text-light-on-surface-variant"
          }`}
        >
          {boxLabel}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-2 lg:mt-4 lg:grid-cols-1 lg:gap-y-3">
        <h3
          className={`font-headline text-[18px] leading-[26px] font-semibold lg:text-headline-md ${
            featured ? "text-on-date-brown" : "text-date-brown"
          }`}
        >
          {name}
        </h3>

        <div className="flex items-baseline justify-end gap-2 whitespace-nowrap lg:justify-start">
          <Price
            value={price}
            className={`font-display text-[24px] leading-[32px] font-bold lg:text-[36px] lg:leading-[44px] ${
              featured ? "text-jaggery-gold" : "text-light-primary"
            }`}
          />
          {compareAtPrice ? (
            <Price
              value={compareAtPrice}
              className={`font-body text-[12px] leading-[18px] line-through lg:text-label-md ${
                featured ? "text-on-date-brown-container/70" : "text-light-on-surface-variant"
              }`}
            />
          ) : (
            <span className="hidden font-body text-label-md text-light-on-surface-variant lg:inline">
              / {weightLabel}
            </span>
          )}
        </div>
      </div>

      <hr
        className={`mt-[22px] border-t lg:mt-5 ${
          featured ? "border-on-date-brown/15" : "border-light-outline-variant/80"
        }`}
      />

      <ul className="mt-2.5 hidden flex-col gap-2 lg:flex">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 font-body text-[15px] leading-[26px]"
          >
            <MaterialIcon
              name="check_circle"
              className={`mt-0.5 text-[18px] ${
                featured ? "text-jaggery-gold" : "text-light-secondary"
              }`}
            />
            <span className={featured ? "text-on-date-brown" : "text-light-on-surface"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-1.5 flex flex-col gap-0.5 lg:hidden">
        {featuresMobile.map((feature) => (
          <li key={feature} className="flex items-start gap-2 font-body text-[15px] leading-[24px]">
            <MaterialIcon
              name="check_circle"
              className={`mt-0.5 text-[18px] ${
                featured ? "text-jaggery-gold" : "text-light-secondary"
              }`}
            />
            <span className={featured ? "text-on-date-brown" : "text-light-on-surface"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-1 flex-col justify-end lg:mt-6">
        <WhatsAppOrderButton
          href={whatsappHref}
          label="অর্ডার করুন"
          className={`flex h-[38px] w-full items-center justify-center gap-2 rounded-full px-4 font-label text-label-lg font-semibold transition-[background-color,transform] duration-[120ms] ease-out active:scale-[0.98] lg:h-[54px] ${
            featured
              ? "bg-jaggery-gold text-on-jaggery-gold hover:bg-jaggery-gold/90 active:bg-jaggery-gold/80"
              : "bg-whatsapp text-on-whatsapp hover:bg-whatsapp/90 active:bg-whatsapp/80"
          }`}
        />
      </div>
    </article>
  );
}

export function PackagesSection() {
  const { eyebrow, heading, headingMobile, subtitle } = packagesSectionContent;

  return (
    <section id="packages" className="bg-light-surface-container-low pt-8 pb-8 lg:pt-16 lg:pb-16">
      <div className="container-page">
        <div className="flex flex-col items-start gap-0 lg:items-center lg:text-center">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="mt-0.5 font-headline text-headline-lg-mobile text-date-brown lg:mt-1 lg:text-headline-lg">
            <span className="lg:hidden">{headingMobile ?? heading}</span>
            <span className="hidden lg:inline">{heading}</span>
          </h2>
          <p className="mt-1 hidden max-w-[560px] font-body text-body-md text-light-on-surface-variant lg:block">
            {subtitle}
          </p>
        </div>

        <div className="mx-auto mt-4 grid max-w-[896px] grid-cols-1 gap-4 lg:mt-8 lg:grid-cols-2 lg:gap-6">
          {productPackages.map((productPackage) => (
            <PackageCard key={productPackage.id} productPackage={productPackage} />
          ))}
        </div>
      </div>
    </section>
  );
}
