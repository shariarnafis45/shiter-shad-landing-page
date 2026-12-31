const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

export function formatPrice(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  const grouped = safeAmount.toLocaleString("en-US");
  return `৳${toBengaliDigits(grouped)}`;
}
