import { formatPrice } from "@/lib/format-bengali";

type PriceProps = {
  value: number;
  className?: string;
};

export function Price({ value, className = "" }: PriceProps) {
  return <span className={className}>{formatPrice(value)}</span>;
}
