"use client";

import { useState } from "react";
import { heroContent, productPackages, siteConfig } from "@/data/site-data";
import { calculateTotal, clampQuantity, MIN_QUANTITY } from "@/lib/pricing";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { Price } from "@/components/ui/Price";
import { PackageSelector } from "@/components/product/PackageSelector";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";

export function HeroOrderCard() {
  const [selectedPackageId, setSelectedPackageId] = useState(productPackages[0].id);
  const [quantity, setQuantity] = useState(MIN_QUANTITY);

  const selectedPackage =
    productPackages.find((productPackage) => productPackage.id === selectedPackageId) ??
    productPackages[0];
  const total = calculateTotal(selectedPackage.price, quantity);
  const whatsappHref = buildOrderWhatsAppUrl(siteConfig.whatsappNumber, {
    productName: siteConfig.productName,
    packageLabel: selectedPackage.weightLabel,
    quantity,
  });

  const handleDecrement = () => {
    setQuantity((current) => clampQuantity(current - 1));
  };

  const handleIncrement = () => {
    setQuantity((current) => clampQuantity(current + 1));
  };

  return (
    <div className="rounded-[20px] border border-light-outline-variant bg-light-surface p-4 shadow-[0_20px_45px_rgba(59,35,20,0.18)] lg:p-8">
      <div className="hidden items-center justify-between gap-3 lg:flex">
        <p className="font-label text-label-md font-medium text-light-on-surface-variant">
          {heroContent.orderCard.eyebrow}
        </p>
        <span className="rounded-full bg-light-surface-variant px-2.5 py-1 font-label text-label-sm font-medium text-light-primary">
          {heroContent.orderCard.badge}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 lg:mt-5">
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <Price
            value={total}
            className="font-display text-[30px] leading-none font-bold text-light-primary lg:text-[36px]"
          />
          <span className="font-body text-[13px] leading-[20px] text-light-on-surface-variant lg:text-label-md">
            / {selectedPackage.weightLabel}
          </span>
        </div>

        <QuantityStepper
          quantity={quantity}
          onDecrement={handleDecrement}
          onIncrement={handleIncrement}
        />
      </div>

      <PackageSelector
        packages={productPackages}
        selectedPackageId={selectedPackage.id}
        onSelect={setSelectedPackageId}
      />

      <WhatsAppOrderButton
        href={whatsappHref}
        label="অর্ডার করুন"
        className="mt-4 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-light-primary px-4 font-label text-label-lg font-semibold text-on-primary shadow-[0_8px_20px_rgba(122,54,0,0.18)] transition-[background-color,transform] duration-[120ms] ease-out hover:bg-light-primary-container active:scale-[0.99] active:bg-light-primary-container"
      />
    </div>
  );
}
