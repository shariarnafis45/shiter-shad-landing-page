import type {
  BrandAssets,
  FaqContent,
  FooterContent,
  GalleryContent,
  HeroContent,
  NavigationContent,
  PackagesSectionContent,
  ProductPackage,
  PromoBannerConfig,
  ReviewsContent,
  SiteConfig,
  TrustHighlight,
  WhyChooseUsContent,
} from "@/types/site";

// Demo configuration. Replace all placeholder contact details and demo claims before launch.
export const siteConfig: SiteConfig = {
  brandName: "শীতের স্বাদ",
  productName: "খেজুরের পাটালি গুড়",
  announcementText: "শীতের মৌসুমি খেজুরের পাটালি গুড় — অর্ডার চলছে",
  announcementTextMobile: "শীতের পাটালি গুড় — অর্ডার চলছে",
  tagline: "যশোরের খাঁটি খেজুরের পাটালি গুড় — সরাসরি আপনার দোরগোড়ায়",
  whatsappNumber: "8801700000000", // PLACEHOLDER: replace before launch
  phoneNumber: "", // PLACEHOLDER: add verified merchant phone number before launch
  facebookUrl: "", // PLACEHOLDER: add verified Facebook page URL before launch
  locale: "bn-BD",
  currency: "BDT",
  copyright: "© ২০২৬ শীতের স্বাদ • সর্বস্বত্ব সংরক্ষিত",
  developerCredit: "Developed by Nfixoft Solutions",
};

export const brandAssets: BrandAssets = {
  hero: {
    src: "/images/hero_jaggery.jpg",
    width: 1200,
    height: 896,
    alt: "খেজুরের পাটালি গুড়ের ছবি",
  },
  emblem: {
    src: "/uploads/jaggery-palm-tree-emblem-f264cc.png",
    width: 1254,
    height: 1254,
    alt: "শীতের স্বাদ ব্র্যান্ডের খেজুর গাছের প্রতীক",
  },
  logo: {
    src: "/uploads/bengali-food-logo-15737f.png",
    width: 2048,
    height: 768,
    alt: "শীতের স্বাদ ব্র্যান্ড লোগো",
  },
};

export const heroContent: HeroContent = {
  eyebrow: "শীতকালীন সংগ্রহ",
  title: "যশোরের খেজুরের পাটালি গুড়",
  subtitle:
    "শীতের পিঠা ও পায়েসের জন্য ঐতিহ্যবাহী স্বাদের পাটালি গুড় — সরাসরি অর্ডার করুন।",
  subtitleMobile: "শীতের পিঠা ও পায়েসের ঐতিহ্যবাহী স্বাদ।",
  ctaLabel: "প্যাকেজ দেখুন",
  orderCard: {
    eyebrow: "প্যাকেজ ও পরিমাণ",
    badge: "ফুড-গ্রেড প্যাক",
  },
};

export const productPackages: ProductPackage[] = [
  {
    id: "one-kg",
    name: "১ কেজি পাটালি গুড়",
    weightLabel: "১ কেজি",
    boxLabel: "১ কেজি বক্স",
    price: 750,
    badge: "স্ট্যান্ডার্ড প্যাক",
    features: [
      "যশোরের খাঁটি খেজুরের পাটালি",
      "সুরক্ষিত ফুড-গ্রেড বক্স প্যাকিং",
      "প্রথমবার স্বাদ নেওয়ার জন্য সেরা",
    ],
    featuresMobile: ["খাঁটি পাটালি ও ফুড-গ্রেড বক্স", "ছোট পরিবারের জন্য উপযোগী"],
  },
  {
    id: "two-kg",
    name: "২ কেজি ফ্যামিলি প্যাক",
    weightLabel: "২ কেজি",
    boxLabel: "২ কেজি বক্স",
    price: 1450,
    compareAtPrice: 1500,
    badge: "সবচেয়ে সাশ্রয়ী • ৳৫০ ছাড়",
    badgeMobile: "সাশ্রয়ী • ৳৫০ ছাড়",
    featured: true,
    features: [
      "বড় পরিবার ও শীতের উপহারের জন্য সেরা",
      "ডাবল সিল করা প্রিমিয়াম ফুড-গ্রেড বক্স",
      "প্রতি কেজিতে সাশ্রয়ী শীতকালীন মূল্য",
    ],
    featuresMobile: ["বড় পরিবার ও উপহারের জন্য সেরা", "ডাবল সিল করা প্রিমিয়াম বক্স"],
  },
];

export const promoBannerConfig: PromoBannerConfig = {
  eyebrow: "মৌসুমি বিশেষ প্যাক",
  description: "লগইন বা ফর্ম ছাড়াই সরাসরি হোয়াটসঅ্যাপে অর্ডার নিশ্চিত করুন।",
  ctaLabel: "অর্ডার করুন",
  featuredPackageId: "one-kg",
};

export const trustHighlights: TrustHighlight[] = [
  {
    id: "seasonal-jaggery",
    title: "মৌসুমি পাটালি গুড়",
    description: "১০০% খাঁটি খেজুরের রস",
    icon: "verified",
    tone: "peach",
  },
  {
    id: "pack-sizes",
    title: "১ ও ২ কেজি প্যাক",
    description: "সুরক্ষিত ফুড-গ্রেড বক্স",
    icon: "inventory_2",
    tone: "peach",
  },
  {
    id: "nationwide-delivery",
    title: "সারা দেশে ডেলিভারি",
    description: "নির্ভরযোগ্য হোম ডেলিভারি",
    icon: "local_shipping",
    tone: "green",
  },
  {
    id: "easy-order",
    title: "সহজ অর্ডার",
    description: "সরাসরি হোয়াটসঅ্যাপে",
    icon: "whatsapp",
    tone: "green",
  },
];

export const whyChooseUsContent: WhyChooseUsContent = {
  eyebrow: "আমাদের মানের ধাপসমূহ",
  heading: "কেন আমাদের পাটালি গুড় নেবেন",
  items: [
    {
      id: "collect-sap",
      number: "০১",
      stepLabel: "ধাপ ০১",
      title: "যশোরের আখের সংগ্রহ",
      description:
        "মৌসুমি গাছির তত্ত্বাবধানে পরিষ্কার মাটির হাঁড়িতে সংগৃহীত রস থেকে তৈরি।",
      tags: ["পরিষ্কার মাটির হাঁড়ি", "শীতের টাটকা রস"],
      icon: "park",
    },
    {
      id: "slow-cook",
      number: "০২",
      stepLabel: "ধাপ ০২",
      title: "ধীরে আঁচে ঐতিহ্যবাহী জ্বাল",
      // PLACEHOLDER: description not visible in supplied screenshot; owner copy needed.
      icon: "local_fire_department",
    },
    {
      id: "pitha-payesh",
      number: "০৩",
      stepLabel: "ধাপ ০৩",
      title: "পিঠা ও পায়েসের উপযোগী",
      // PLACEHOLDER: description not visible in supplied screenshot; owner copy needed.
      icon: "room_service",
    },
    {
      id: "safe-packaging",
      number: "০৪",
      stepLabel: "ধাপ ০৪",
      title: "সুরক্ষিত ফুড-গ্রেড প্যাকিং",
      // PLACEHOLDER: description not visible in supplied screenshot; owner copy needed.
      icon: "verified_user",
    },
  ],
};

export const packagesSectionContent: PackagesSectionContent = {
  eyebrow: "শীতকালীন বিশেষ মূল্য",
  heading: "প্যাকেজ ও মূল্য তালিকা",
  subtitle:
    "আপনার পরিবার কিংবা প্রিয়জনকে উপহার দেওয়ার জন্য পছন্দের প্যাক বেছে নিন।",
};

export const galleryContent: GalleryContent = {
  eyebrow: "কাছ থেকে দেখুন",
  heading: "পণ্যের ছবি",
  description:
    "খেজুরের পাটালির স্বাভাবিক দানা, পিঠা-পায়েসে ব্যবহার এবং সুরক্ষিত ফুড-গ্রেড প্যাকিং।",
  items: [
    {
      id: "closeup",
      label: "০১ • ক্লোজ-আপ",
      title: "স্বাভাবিক দানা ও রং",
      description:
        "কোনো কৃত্রিম রং বা চিনি ছাড়াই ধীরে আঁচে জ্বাল দেওয়া আসল খেজুরের পাটালি।",
      descriptionMobile: "ধীরে আঁচে জ্বাল দেওয়া আসল খেজুরের পাটালি।",
      listDescription: "ভেতরের নরম ও দানাদার গঠন",
      thumbnailLabel: "দানা ও রং",
      chip: "খাঁটি টেক্সচার",
      src: "/images/gallery_closeup.jpg",
      alt: "খেজুরের পাটালি গুড়ের স্বাভাবিক দানা ও রঙের ক্লোজ-আপ ছবি",
      width: 1024,
      height: 1024,
    },
    {
      id: "pitha",
      label: "০২ • পরিবেশন",
      title: "পিঠা ও পায়েসে ব্যবহার",
      // PLACEHOLDER: main preview caption not visible in supplied screenshot.
      listDescription: "উৎসব ও নিত্যদিনের মিষ্টানে",
      thumbnailLabel: "পিঠা-পায়েস",
      src: "/images/gallery_pitha.jpg",
      alt: "পিঠা ও পায়েসের সাথে খেজুরের গুড় পরিবেশনের ছবি",
      width: 1024,
      height: 1024,
    },
    {
      id: "packaging",
      label: "০৩ • প্যাকিং",
      title: "ফুড-গ্রেড বক্স প্যাকিং",
      // PLACEHOLDER: main preview caption not visible in supplied screenshot.
      listDescription: "উপহার ও হোম ডেলিভারির উপযোগী",
      thumbnailLabel: "বক্স প্যাকিং",
      src: "/images/gallery_packaging.jpg",
      alt: "ফুড-গ্রেড বক্সে খেজুরের পাটালি গুড়ের প্যাকেট",
      width: 1024,
      height: 1024,
    },
  ],
};

export const reviewsContent: ReviewsContent = {
  eyebrow: "ক্রেতাদের অভিজ্ঞতা",
  heading: "গ্রাহকদের মতামত",
  disclaimer: "নমুনা মতামত — প্রকাশের আগে প্রকৃত রিভিউ দিয়ে পরিবর্তনযোগ্য",
  disclaimerMobile: "নমুনা মতামত (প্রকৃত রিভিউ দিয়ে পরিবর্তনযোগ্য)",
  summary: {
    rating: 4.9,
    ratingOutOf: 5,
    ratingCaption: "৫.০ এর মধ্যে (নমুনা)",
    ratingCaptionMobile: "নমুনা গড় রেটিং",
    stars: 5,
    metrics: [
      { id: "taste-aroma", label: "স্বাদ ও ঘ্রাণ", value: 98 },
      { id: "safe-packaging", label: "সুরক্ষিত প্যাকিং", labelMobile: "প্যাকিং", value: 99 },
      {
        id: "on-time-delivery",
        label: "সময়মতো ডেলিভারি",
        labelMobile: "ডেলিভারি",
        value: 97,
      },
    ],
  },
  // PLACEHOLDER: reviews 4–5 are not present in supplied screenshots; owner decision needed.
  items: [
    {
      id: "review-sabina",
      name: "সাবিনা ইয়াসমিন",
      location: "ঢাকা",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "১ কেজি প্যাক",
      rating: 5,
      quote:
        "পায়েস রান্নার পর চমৎকার ঘ্রাণ পাওয়া গেছে এবং প্যাকিংও বেশ পরিষ্কার ছিল। বক্স খোলার সাথেই খাঁটি গুড়ের গন্ধ পাওয়া যায়।",
      badgeLabel: "যাচাইকৃত",
    },
    {
      id: "review-nusrat",
      name: "নুসরাত জাহান",
      location: "সিলেট",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "২ কেজি ফ্যামিলি প্যাক",
      rating: 5,
      quote:
        "মা-বাবার বাসায় উপহার পাঠিয়েছি। ডাবল সিল বক্স একদম অক্ষত ছিল আর পাটালির আসল স্বাদ পরিবারের সবাই পছন্দ করেছে।",
      badgeLabel: "যাচাইকৃত",
    },
    {
      id: "review-tanvir",
      name: "তানভীর আহমেদ",
      location: "চট্টগ্রাম",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "১ কেজি প্যাক",
      rating: 5,
      quote:
        "লম্বা ফর্ম ছাড়াই হোয়াটসঅ্যাপে সহজে অর্ডার দিয়েছি। কথা বলার দুই দিনের মধ্যেই সময়মতো হাতে পেয়েছি।",
      badgeLabel: "যাচাইকৃত",
    },
  ],
};

export const faqContent: FaqContent = {
  eyebrow: "সচরাচর প্রশ্নোত্তর",
  heading: "সাধারণ জিজ্ঞাসা",
  subtitle:
    "অর্ডার, প্যাকিং ও পাটালি সংরক্ষণ সম্পর্কে ক্রেতাদের সাধারণ প্রশ্নগুলোর সহজ উত্তর।",
  cta: {
    title: "আরও কোনো প্রশ্ন আছে?",
    description: "প্যাক বা অর্ডার নিয়ে যেকোনো তথ্যের জন্য সরাসরি বার্তা পাঠান।",
    descriptionMobile: "সরাসরি চ্যাটে জেনে নিন",
    ctaLabel: "অর্ডার করুন",
  },
  items: [
    {
      id: "faq-package-sizes",
      question: "কী কী ওজনের প্যাক পাওয়া যায়?",
      answer:
        "১ কেজি এবং ২ কেজির সুরক্ষিত ফুড-গ্রেড বক্স প্যাকে পাওয়া যায়। ২ কেজি ফ্যামিলি প্যাকে বিশেষ সাশ্রয়ী মূল্য প্রযোজ্য।",
    },
    {
      id: "faq-ordering",
      question: "কীভাবে অর্ডার করব?",
      // PLACEHOLDER: owner-approved answer required before FAQ UI implementation.
      answer: "",
    },
    {
      id: "faq-outside-dhaka",
      question: "ঢাকার বাইরে ডেলিভারি হয় কি?",
      // PLACEHOLDER: owner-approved delivery policy required before launch.
      answer: "",
    },
    {
      id: "faq-storage",
      question: "পাটালি গুড় কীভাবে সংরক্ষণ করতে হবে?",
      // PLACEHOLDER: owner-approved storage guidance required before launch.
      answer: "",
    },
  ],
};

export const footerContent: FooterContent = {
  contactLabels: {
    phone: "ফোন করুন",
    whatsapp: "হোয়াটসঅ্যাপে বার্তা পাঠান",
    facebook: "ফেসবুক পেজ",
  },
};

export const navigationContent: NavigationContent = {
  items: [
    {
      id: "why-us",
      href: "#why-us",
      desktopLabel: "বৈশিষ্ট্য",
      mobileLabel: "মান",
      icon: "verified",
    },
    {
      id: "packages",
      href: "#packages",
      desktopLabel: "মূল্য",
      mobileLabel: "মূল্য",
      icon: "inventory_2",
    },
    {
      id: "gallery",
      href: "#gallery",
      desktopLabel: "ছবি",
      mobileLabel: "ছবি",
      icon: "photo_library",
    },
    {
      id: "reviews",
      href: "#reviews",
      desktopLabel: "রিভিউ",
      mobileLabel: "রিভিউ",
      icon: "star",
    },
  ],
  center: {
    href: "#hero",
    src: brandAssets.emblem.src,
    alt: brandAssets.emblem.alt,
  },
};
