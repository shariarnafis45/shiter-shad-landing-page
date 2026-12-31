import type { Metadata } from "next";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali", "latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
});

const materialSymbols = localFont({
  src: "./fonts/material-symbols-outlined.woff2",
  variable: "--font-material-symbols",
  weight: "100 700",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "খেজুরের পাটালি গুড় | শীতের স্বাদ",
  description:
    "যশোরের খেজুরের পাটালি গুড় সম্পর্কে জানুন এবং WhatsApp-এর মাধ্যমে অর্ডার করুন।",
  openGraph: {
    title: "খেজুরের পাটালি গুড় | শীতের স্বাদ",
    description:
      "যশোরের খেজুরের পাটালি গুড় সম্পর্কে জানুন এবং WhatsApp-এর মাধ্যমে অর্ডার করুন।",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/images/hero_jaggery.jpg",
        width: 1200,
        height: 896,
        alt: "খেজুরের পাটালি গুড়ের ছবি",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${anekBangla.variable} ${hindSiliguri.variable} ${materialSymbols.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
