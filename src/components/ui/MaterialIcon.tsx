import type { HTMLAttributes } from "react";

type MaterialIconProps = HTMLAttributes<HTMLSpanElement> & {
  name: string;
  filled?: boolean;
};

export function MaterialIcon({
  name,
  filled = false,
  className = "",
  ...props
}: MaterialIconProps) {
  return (
    <span
      aria-hidden="true"
      data-filled={filled ? "true" : undefined}
      className={`material-symbols-outlined shrink-0 select-none ${className}`}
      {...props}
    >
      {name}
    </span>
  );
}
