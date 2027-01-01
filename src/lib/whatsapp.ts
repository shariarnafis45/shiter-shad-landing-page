import { toBengaliDigits } from "@/lib/format-bengali";

export const REMINDER_MESSAGE =
  "আসসালামু আলাইকুম, আমি যশোরের খাঁটি পাটালি গুড় অর্ডার করতে চাই।";

export type OrderMessageInput = {
  productName: string;
  packageLabel: string;
  quantity: number;
};

export function normalizeWhatsAppNumber(whatsappNumber: string): string {
  return whatsappNumber.replace(/\D/g, "");
}

export function buildOrderMessage({
  productName,
  packageLabel,
  quantity,
}: OrderMessageInput): string {
  return [
    "আসসালামু আলাইকুম। আমি খেজুরের গুড় অর্ডার করতে চাই।",
    `পণ্যের নাম: ${productName}`,
    `প্যাকেজ: ${packageLabel}`,
    `পরিমাণ: ${toBengaliDigits(quantity)}টি`,
    "দয়া করে অর্ডার ও ডেলিভারি সম্পর্কে জানাবেন।",
  ].join("\n");
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message?: string,
): string | null {
  const normalizedNumber = normalizeWhatsAppNumber(whatsappNumber);

  if (!normalizedNumber) {
    return null;
  }

  const baseUrl = `https://wa.me/${normalizedNumber}`;

  if (!message) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppUrl(
  whatsappNumber: string,
  input: OrderMessageInput,
): string | null {
  return buildWhatsAppUrl(whatsappNumber, buildOrderMessage(input));
}

export function buildReminderWhatsAppUrl(whatsappNumber: string): string | null {
  return buildWhatsAppUrl(whatsappNumber, REMINDER_MESSAGE);
}

export function buildContactWhatsAppUrl(whatsappNumber: string): string | null {
  return buildWhatsAppUrl(whatsappNumber);
}
