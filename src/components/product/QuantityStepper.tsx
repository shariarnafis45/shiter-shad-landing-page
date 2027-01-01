import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { toBengaliDigits } from "@/lib/format-bengali";
import { MAX_QUANTITY, MIN_QUANTITY } from "@/lib/pricing";

type QuantityStepperProps = {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
};

export function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  const canDecrement = quantity > MIN_QUANTITY;
  const canIncrement = quantity < MAX_QUANTITY;

  return (
    <div
      role="group"
      aria-label="পরিমাণ নির্বাচন"
      className="flex h-[38px] items-center rounded-full border border-light-outline-variant bg-white px-1"
    >
      <button
        type="button"
        aria-label="পরিমাণ কমান"
        onClick={onDecrement}
        disabled={!canDecrement}
        className={`flex size-8 items-center justify-center rounded-full transition-[background-color,color,transform] duration-[120ms] ease-out ${
          canDecrement
            ? "text-date-brown hover:bg-light-surface-container-low active:scale-95 active:bg-light-surface-container-high"
            : "cursor-not-allowed text-light-outline opacity-60"
        }`}
      >
        <MaterialIcon name="remove" className="text-[18px]" />
      </button>
      <span
        aria-live="polite"
        className="min-w-6 text-center font-label text-label-lg font-semibold text-date-brown"
      >
        {toBengaliDigits(quantity)}
      </span>
      <button
        type="button"
        aria-label="পরিমাণ বাড়ান"
        onClick={onIncrement}
        disabled={!canIncrement}
        className={`flex size-8 items-center justify-center rounded-full transition-[background-color,color,transform] duration-[120ms] ease-out ${
          canIncrement
            ? "text-date-brown hover:bg-light-surface-container-low active:scale-95 active:bg-light-surface-container-high"
            : "cursor-not-allowed text-light-outline opacity-60"
        }`}
      >
        <MaterialIcon name="add" className="text-[18px]" />
      </button>
    </div>
  );
}
