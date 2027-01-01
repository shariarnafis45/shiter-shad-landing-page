import { heroContent, productPackages } from "@/data/site-data";
import { formatPrice, toBengaliDigits } from "@/lib/format-bengali";
import { calculateTotal } from "@/lib/pricing";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { Price } from "@/components/ui/Price";

// Static default state for Phase 2. Phase 3 wires package/quantity state and WhatsApp links.
export function HeroOrderCard() {
  const selectedPackage = productPackages[0];
  const quantity = 1;
  const total = calculateTotal(selectedPackage.price, quantity);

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

        <div
          role="group"
          aria-label="পরিমাণ নির্বাচন"
          className="flex h-[38px] items-center rounded-full border border-light-outline-variant bg-white px-1"
        >
          <button
            type="button"
            aria-label="পরিমাণ কমান"
            disabled
            className="flex size-8 items-center justify-center rounded-full text-light-outline disabled:opacity-60"
          >
            <MaterialIcon name="remove" className="text-[18px]" />
          </button>
          <span className="min-w-6 text-center font-label text-label-lg font-semibold text-date-brown">
            {toBengaliDigits(quantity)}
          </span>
          <button
            type="button"
            aria-label="পরিমাণ বাড়ান"
            className="flex size-8 items-center justify-center rounded-full text-date-brown transition-colors duration-[120ms] ease-out hover:bg-light-surface-container-low"
          >
            <MaterialIcon name="add" className="text-[18px]" />
          </button>
        </div>
      </div>

      <div role="group" aria-label="প্যাকেজ নির্বাচন" className="mt-4 grid grid-cols-2 gap-2 lg:mt-5">
        {productPackages.map((productPackage) => {
          const isSelected = productPackage.id === selectedPackage.id;

          return (
            <button
              key={productPackage.id}
              type="button"
              aria-pressed={isSelected}
              className={`flex h-[38px] items-center justify-center rounded-full border px-2 font-label text-[13px] leading-none font-semibold whitespace-nowrap transition-colors duration-[120ms] ease-out lg:text-label-md ${
                isSelected
                  ? "border-light-primary bg-light-surface-variant text-light-primary"
                  : "border-light-outline-variant bg-white text-date-brown hover:border-light-outline"
              }`}
            >
              {productPackage.weightLabel} — {formatPrice(productPackage.price)}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="mt-4 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-light-primary px-4 font-label text-label-lg font-semibold text-on-primary shadow-[0_8px_20px_rgba(122,54,0,0.18)] transition-colors duration-[120ms] ease-out hover:bg-light-primary-container"
      >
        <MaterialIcon name="sms" className="text-[18px]" />
        অর্ডার করুন
      </button>
    </div>
  );
}
