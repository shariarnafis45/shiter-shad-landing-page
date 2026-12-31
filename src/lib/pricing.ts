import { productPackages } from "@/data/site-data";
import type { ProductPackage } from "@/types/site";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 20;

export function getPackageById(id: string): ProductPackage {
  return productPackages.find((item) => item.id === id) ?? productPackages[0];
}

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return MIN_QUANTITY;
  }

  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(quantity)));
}

export function calculateTotal(packagePrice: number, quantity: number): number {
  return packagePrice * clampQuantity(quantity);
}
