import Image from "next/image";
import { brandAssets, footerContent, siteConfig } from "@/data/site-data";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FacebookIcon } from "@/components/ui/FacebookIcon";

export function Footer() {
  const whatsappHref = buildContactWhatsAppUrl(siteConfig.whatsappNumber);

  return (
    <footer className="border-t-2 border-jaggery-gold/60 bg-date-brown text-on-date-brown">
      <div className="container-page flex flex-col items-center pt-8 pb-24 text-center">
        <a
          href="#hero"
          aria-label="শীতের স্বাদ — উপরে যান"
          className="flex h-12 w-[162px] items-center justify-center overflow-hidden rounded-full bg-light-surface lg:h-14 lg:w-[192px]"
        >
          <Image
            src={brandAssets.logo.src}
            alt={brandAssets.logo.alt}
            width={brandAssets.logo.width}
            height={brandAssets.logo.height}
            sizes="192px"
            className="h-[46px] w-auto lg:h-[58px]"
          />
        </a>

        <p className="mt-3 mb-6 max-w-[340px] font-body text-body-md text-on-date-brown-container lg:max-w-[560px]">
          {siteConfig.tagline}
        </p>

        <div className="flex items-center justify-center gap-3 lg:gap-2">
          {siteConfig.phoneNumber ? (
            <a
              href={`tel:${siteConfig.phoneNumber}`}
              aria-label={footerContent.contactLabels.phone}
              className="flex size-10 items-center justify-center rounded-full bg-light-primary text-on-primary transition-[background-color,transform] duration-[120ms] ease-out hover:bg-light-primary-container active:scale-95 lg:size-11"
            >
              <MaterialIcon name="call" className="text-[19px] lg:text-[20px]" />
            </a>
          ) : (
            <span
              role="img"
              aria-label="ফোন নম্বর শীঘ্রই যোগ করা হবে"
              title="ফোন নম্বর শীঘ্রই যোগ করা হবে"
              className="flex size-10 items-center justify-center rounded-full bg-light-primary text-on-primary/80 lg:size-11"
            >
              <MaterialIcon name="call" className="text-[19px] lg:text-[20px]" />
            </span>
          )}

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerContent.contactLabels.whatsapp}
              className="flex size-10 items-center justify-center rounded-full bg-whatsapp text-on-whatsapp transition-[background-color,transform] duration-[120ms] ease-out hover:bg-whatsapp/90 active:scale-95 lg:size-11"
            >
              <WhatsAppIcon className="size-[18px] lg:size-5" />
            </a>
          ) : (
            <span
              role="img"
              aria-label="WhatsApp নম্বর শীঘ্রই যোগ করা হবে"
              title="WhatsApp নম্বর শীঘ্রই যোগ করা হবে"
              className="flex size-10 items-center justify-center rounded-full bg-whatsapp text-on-whatsapp/80 lg:size-11"
            >
              <WhatsAppIcon className="size-[18px] lg:size-5" />
            </span>
          )}

          {siteConfig.facebookUrl ? (
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerContent.contactLabels.facebook}
              className="flex size-10 items-center justify-center rounded-full bg-date-brown-container text-on-date-brown transition-[background-color,transform] duration-[120ms] ease-out hover:bg-date-brown-container/80 active:scale-95 lg:size-11"
            >
              <FacebookIcon className="size-[17px] lg:size-[18px]" />
            </a>
          ) : null}
        </div>

        <div className="mt-7 w-full max-w-[848px] border-t border-light-outline-variant/35 pt-4 lg:mt-6">
          <p className="font-label text-[13px] leading-[18px] font-medium text-on-date-brown-container">
            {siteConfig.copyright}
          </p>
          <p className="mt-1 font-body text-[13px] leading-[18px] font-normal text-on-date-brown-container">
            Developed by <span className="font-bold text-jaggery-gold">Nfixoft Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
