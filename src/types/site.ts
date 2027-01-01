export type SiteConfig = {
  brandName: string;
  productName: string;
  announcementText: string;
  announcementTextMobile?: string;
  tagline: string;
  whatsappNumber: string;
  phoneNumber: string;
  facebookUrl: string;
  locale: string;
  currency: string;
  copyright: string;
  developerCredit: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  subtitleMobile?: string;
  ctaLabel: string;
  orderCard: {
    eyebrow: string;
    badge: string;
  };
};

export type BrandAssets = {
  hero: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  emblem: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  logo: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

export type ProductPackage = {
  id: string;
  name: string;
  weightLabel: string;
  boxLabel: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  badgeMobile?: string;
  featured?: boolean;
  features: string[];
  featuresMobile?: string[];
};

export type PromoBannerConfig = {
  eyebrow: string;
  description: string;
  descriptionMobile?: string;
  ctaLabel: string;
  featuredPackageId: string;
};

export type TrustHighlight = {
  id: string;
  title: string;
  titleMobile?: string;
  description: string;
  descriptionMobile?: string;
  icon: string;
  tone: "peach" | "green";
};

export type WhyChooseUsItem = {
  id: string;
  number: string;
  stepLabel: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  tone: "peach" | "green";
  image: {
    src: string;
    alt: string;
  };
};

export type WhyChooseUsContent = {
  eyebrow: string;
  heading: string;
  items: WhyChooseUsItem[];
};

export type PackagesSectionContent = {
  eyebrow: string;
  heading: string;
  headingMobile?: string;
  subtitle: string;
};

export type GalleryItem = {
  id: string;
  label: string;
  previewBadge: string;
  previewTitle: string;
  previewDescription: string;
  previewDescriptionMobile?: string;
  listTitle: string;
  listDescription: string;
  thumbnailLabel: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type GalleryContent = {
  eyebrow: string;
  heading: string;
  description: string;
  items: GalleryItem[];
};

export type ReviewMetric = {
  id: string;
  label: string;
  labelMobile?: string;
  value: number;
};

export type ReviewItem = {
  id: string;
  name: string;
  initials: string;
  location: string;
  customerLabel: string;
  packageLabel: string;
  rating: number;
  quote: string;
  quoteMobile?: string;
  badgeLabel?: string;
  highlighted?: boolean;
};

export type ReviewsSummary = {
  rating: number;
  ratingOutOf: number;
  ratingCaption: string;
  ratingCaptionMobile?: string;
  stars: number;
  metrics: ReviewMetric[];
};

export type ReviewsContent = {
  eyebrow: string;
  heading: string;
  disclaimer: string;
  disclaimerMobile?: string;
  summary: ReviewsSummary;
  items: ReviewItem[];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqCta = {
  title: string;
  titleMobile?: string;
  description: string;
  descriptionMobile?: string;
  ctaLabel: string;
};

export type FaqContent = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  cta: FaqCta;
  items: FaqItem[];
};

export type FooterContent = {
  contactLabels: {
    phone: string;
    whatsapp: string;
    facebook: string;
  };
};

export type NavigationItem = {
  id: string;
  href: string;
  desktopLabel: string;
  mobileLabel: string;
  icon: string;
};

export type NavigationContent = {
  items: NavigationItem[];
  center: {
    href: string;
    src: string;
    alt: string;
  };
};

export type OrderPopupContent = {
  reminderLabel: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  closeLabel: string;
  delayMs: number;
  storageKey: string;
};
