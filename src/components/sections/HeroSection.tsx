import Image from "next/image";
import { brandAssets, heroContent } from "@/data/site-data";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { HeroOrderCard } from "@/components/product/HeroOrderCard";

export function HeroSection() {
  return (
    <section id="hero" className="relative pb-[26px] lg:pb-0">
      <div className="absolute inset-x-0 top-0 h-[260px] overflow-hidden lg:h-full">
        <Image
          src={brandAssets.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,35,20,0.2)_0%,rgba(59,35,20,0.44)_55%,rgba(59,35,20,0.9)_100%)] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(42,24,14,0.95)_0%,rgba(59,35,20,0.8)_45%,rgba(59,35,20,0.38)_100%)] lg:block" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center lg:min-h-[406px] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-12">
          <div className="pt-[57px] pb-[24px] text-on-date-brown lg:py-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 font-label text-label-sm font-semibold text-light-on-secondary-container">
              <MaterialIcon name="eco" className="text-[16px]" />
              {heroContent.eyebrow}
            </span>

            <h1 className="mt-0.5 max-w-[270px] font-display text-display-lg-mobile text-on-date-brown md:max-w-[420px] lg:mt-4 lg:max-w-none lg:text-display-lg">
              {heroContent.title}
            </h1>

            <p className="mt-0.5 max-w-[340px] font-body text-body-md text-on-date-brown/90 lg:hidden">
              {heroContent.subtitleMobile ?? heroContent.subtitle}
            </p>
            <p className="mt-2 hidden max-w-[600px] font-body text-body-lg text-on-date-brown/90 lg:block">
              {heroContent.subtitle}
            </p>

            <a
              href="#packages"
              className="mt-7 hidden h-[52px] items-center justify-center rounded-full bg-light-surface px-6 font-label text-label-lg font-semibold text-date-brown transition-[background-color,transform] duration-[120ms] ease-out hover:bg-light-surface-container-low active:scale-[0.98] active:bg-light-surface-container-high lg:inline-flex"
            >
              {heroContent.ctaLabel}
            </a>
          </div>

          <div className="relative z-10 lg:py-6">
            <HeroOrderCard />
          </div>
        </div>
      </div>
    </section>
  );
}
