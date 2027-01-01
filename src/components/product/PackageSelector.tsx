import type { ProductPackage } from "@/types/site";
import { formatPrice } from "@/lib/format-bengali";

type PackageSelectorProps = {
  packages: ProductPackage[];
  selectedPackageId: string;
  onSelect: (packageId: string) => void;
};

export function PackageSelector({
  packages,
  selectedPackageId,
  onSelect,
}: PackageSelectorProps) {
  return (
    <div
      role="group"
      aria-label="প্যাকেজ নির্বাচন"
      className="mt-4 grid grid-cols-2 gap-2 lg:mt-5"
    >
      {packages.map((productPackage) => {
        const isSelected = productPackage.id === selectedPackageId;

        return (
          <button
            key={productPackage.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(productPackage.id)}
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
  );
}
