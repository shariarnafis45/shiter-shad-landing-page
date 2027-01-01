import type { ReactNode } from "react";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

type WhatsAppOrderButtonProps = {
  href: string | null;
  label: string;
  className?: string;
  icon?: ReactNode;
};

export function WhatsAppOrderButton({
  href,
  label,
  className = "",
  icon,
}: WhatsAppOrderButtonProps) {
  const content = (
    <>
      {icon ?? <MaterialIcon name="sms" className="text-[18px]" />}
      {label}
    </>
  );

  if (!href) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="WhatsApp নম্বর এখনো কনফিগার করা হয়নি"
        className={`${className} cursor-not-allowed opacity-60`}
      >
        {content}
      </button>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}
