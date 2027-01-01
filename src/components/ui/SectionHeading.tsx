import type { ReactNode } from "react";
import { MaterialIcon } from "./MaterialIcon";

type SectionEyebrowProps = {
  children: ReactNode;
  icon?: string;
  className?: string;
};

export function SectionEyebrow({ children, icon, className = "" }: SectionEyebrowProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full bg-light-surface-variant px-3 py-1 font-label text-label-sm font-semibold text-light-primary ${className}`}
    >
      {icon ? <MaterialIcon name={icon} className="text-[15px]" /> : null}
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  eyebrowIcon?: string;
  title: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  eyebrowIcon,
  title,
  align = "left",
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={`flex flex-col gap-2 ${isCentered ? "items-center text-center" : "items-start"} ${className}`}>
      {eyebrow ? <SectionEyebrow icon={eyebrowIcon}>{eyebrow}</SectionEyebrow> : null}
      <h2
        id={id}
        className={`font-headline text-headline-lg-mobile text-date-brown lg:text-headline-lg ${titleClassName}`}
      >
        {title}
      </h2>
    </div>
  );
}
