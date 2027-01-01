import type {
  BrandAssets,
  FaqContent,
  FooterContent,
  GalleryContent,
  HeroContent,
  NavigationContent,
  OrderPopupContent,
  PackagesSectionContent,
  ProductPackage,
  PromoBannerConfig,
  ReviewsContent,
  SiteConfig,
  TrustHighlight,
  WhyChooseUsContent,
} from "@/types/site";

// Demo brand content. Replace sample reviews and unverified claims before launch.
export const siteConfig: SiteConfig = {
  brandName: "শীতের স্বাদ",
  productName: "খেজুরের পাটালি গুড়",
  announcementText: "শীতের মৌসুমি খেজুরের পাটালি গুড় — অর্ডার চলছে",
  announcementTextMobile: "শীতের পাটালি গুড় — অর্ডার চলছে",
  tagline: "যশোরের খাঁটি খেজুরের পাটালি গুড় — সরাসরি আপনার দোরগোড়ায়",
  whatsappNumber: "8801966308158",
  phoneNumber: "", // PLACEHOLDER: owner has not supplied a separate phone number yet
  facebookUrl: "https://www.facebook.com/nfixoft",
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
  descriptionMobile: "সরাসরি হোয়াটসঅ্যাপে অর্ডার নিশ্চিত করুন।",
  ctaLabel: "অর্ডার করুন",
  featuredPackageId: "one-kg",
};

export const trustHighlights: TrustHighlight[] = [
  {
    id: "seasonal-jaggery",
    title: "মৌসুমি পাটালি গুড়",
    titleMobile: "পাটালি গুড়",
    description: "১০০% খাঁটি খেজুরের রস",
    descriptionMobile: "১০০% খাঁটি রস",
    icon: "verified",
    tone: "peach",
  },
  {
    id: "pack-sizes",
    title: "১ ও ২ কেজি প্যাক",
    titleMobile: "১ ও ২ কেজি",
    description: "সুরক্ষিত ফুড-গ্রেড বক্স",
    descriptionMobile: "ফুড-গ্রেড প্যাক",
    icon: "inventory_2",
    tone: "peach",
  },
  {
    id: "nationwide-delivery",
    title: "সারা দেশে ডেলিভারি",
    titleMobile: "সারা দেশ",
    description: "নির্ভরযোগ্য হোম ডেলিভারি",
    descriptionMobile: "হোম ডেলিভারি",
    icon: "local_shipping",
    tone: "green",
  },
  {
    id: "easy-order",
    title: "সহজ অর্ডার",
    titleMobile: "সহজ অর্ডার",
    description: "সরাসরি হোয়াটসঅ্যাপে",
    descriptionMobile: "সরাসরি হোয়াটসঅ্যাপ",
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
      tone: "peach",
      image: {
        src: "/images/why_sap_collection.jpg",
        alt: "গাছের সাথে বাঁধা মাটির হাঁড়িতে আখের রস সংগ্রহের ছবি",
      },
    },
    {
      id: "slow-cook",
      number: "০২",
      stepLabel: "ধাপ ০২",
      title: "ধীর আঁচে ঐতিহ্যবাহী জ্বাল",
      description: "সঠিক তাপমাত্রায় জ্বাল দিয়ে স্বাভাবিক দানা ও সুবাস অটুট রাখা হয়।",
      tags: ["স্বাভাবিক দানা", "খাঁটি ঘ্রাণ"],
      icon: "local_fire_department",
      tone: "peach",
      image: {
        src: "/images/why_slow_boiling.jpg",
        alt: "চুলার আঁচে কড়াইতে ধীরে জ্বাল দেওয়া খেজুরের রসের ছবি",
      },
    },
    {
      id: "pitha-payesh",
      number: "০৩",
      stepLabel: "ধাপ ০৩",
      title: "পিঠা ও পায়েসের উপযোগী",
      description: "ভাপা পিঠা, চিতই কিংবা পায়েস তৈরিতে সহজেই মিশে চমৎকার স্বাদ আনে।",
      tags: ["ভাপা ও চিতই পিঠা", "ঘন পায়েসের স্বাদ"],
      icon: "room_service",
      tone: "green",
      image: {
        src: "/images/gallery_pitha.jpg",
        alt: "পিঠা ও পায়েসের সাথে খেজুরের গুড় পরিবেশনের ছবি",
      },
    },
    {
      id: "safe-packaging",
      number: "০৪",
      stepLabel: "ধাপ ০৪",
      title: "সুরক্ষিত ফুড-গ্রেড প্যাকিং",
      description: "আর্দ্রতা থেকে রক্ষা করতে প্রতিটি বক্স সিল করে পাঠানো হয়।",
      tags: ["ফুড-গ্রেড বক্স", "আর্দ্রতা প্রতিরোধী সিল"],
      icon: "verified_user",
      tone: "green",
      image: {
        src: "/images/gallery_packaging.jpg",
        alt: "ফুড-গ্রেড বক্সে খেজুরের পাটালি গুড়ের প্যাকেট",
      },
    },
  ],
};

export const packagesSectionContent: PackagesSectionContent = {
  eyebrow: "শীতকালীন বিশেষ মূল্য",
  heading: "প্যাকেজ ও মূল্য তালিকা",
  headingMobile: "প্যাকেজ ও মূল্য",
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
      previewBadge: "খাঁটি টেক্সচার",
      previewTitle: "স্বাভাবিক দানা ও সোনালি রং",
      previewDescription:
        "কোনো কৃত্রিম রং বা চিনি ছাড়াই ধীরে আঁচে জ্বাল দেওয়া আসল খেজুরের পাটালি।",
      previewDescriptionMobile: "ধীরে আঁচে জ্বাল দেওয়া আসল খেজুরের পাটালি।",
      listTitle: "স্বাভাবিক দানা ও রং",
      listDescription: "ভেতরের নরম ও দানাদার গঠন",
      thumbnailLabel: "দানা ও রং",
      src: "/images/gallery_closeup.jpg",
      alt: "খেজুরের পাটালি গুড়ের স্বাভাবিক দানা ও রঙের ক্লোজ-আপ ছবি",
      width: 1024,
      height: 1024,
    },
    {
      id: "pitha",
      label: "০২ • পরিবেশন",
      previewBadge: "শীতের ঐতিহ্য",
      previewTitle: "পিঠা ও পায়েসে অতুলনীয় স্বাদ",
      previewDescription:
        "ভাপা, চিতই কিংবা দুধ-পায়েসে মিশলেই ছড়িয়ে পড়ে খাঁটি খেজুরের মনকাড়া ঘ্রাণ।",
      listTitle: "পিঠা ও পায়েসে ব্যবহার",
      listDescription: "উৎসব ও নিত্যদিনের মিষ্টান্নে",
      thumbnailLabel: "পিঠা-পায়েস",
      src: "/images/gallery_pitha.jpg",
      alt: "পিঠা ও পায়েসের সাথে খেজুরের গুড় পরিবেশনের ছবি",
      width: 1024,
      height: 1024,
    },
    {
      id: "packaging",
      label: "০৩ • প্যাকিং",
      previewBadge: "সুরক্ষিত প্যাকিং",
      previewTitle: "ডাবল সিল ফুড-গ্রেড বক্স",
      previewDescription:
        "আর্দ্রতা ও ধুলাবালি থেকে সুরক্ষিত রেখে সারা দেশে নিরাপদে পৌঁছে দেওয়ার প্যাকিং।",
      listTitle: "ফুড-গ্রেড বক্স প্যাকিং",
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
  // Sample-only testimonials. Replace with verified customer reviews before launch.
  items: [
    {
      id: "review-sabina",
      name: "সাবিনা ইয়াসমিন",
      initials: "সা",
      location: "ঢাকা",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "১ কেজি প্যাক",
      rating: 5,
      quote:
        "পায়েস রান্নার পর চমৎকার ঘ্রাণ পাওয়া গেছে এবং প্যাকিংও বেশ পরিষ্কার ছিল। বক্স খোলার সাথেই খাঁটি গুড়ের গন্ধ পাওয়া যায়।",
      quoteMobile: "পায়েস রান্নার পর চমৎকার ঘ্রাণ পাওয়া গেছে এবং প্যাকিংও পরিষ্কার ছিল।",
      badgeLabel: "যাচাইকৃত",
    },
    {
      id: "review-nusrat",
      name: "নুসরাত জাহান",
      initials: "নু",
      location: "সিলেট",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "২ কেজি ফ্যামিলি প্যাক",
      rating: 5,
      quote:
        "মা-বাবার বাসায় উপহার পাঠিয়েছি। ডাবল সিল বক্স একদম অক্ষত ছিল আর পাটালির আসল স্বাদ পরিবারের সবাই পছন্দ করেছে।",
      quoteMobile: "মা-বাবার বাসায় উপহার পাঠিয়েছি। ডাবল সিল বক্স একদম অক্ষত ছিল।",
      badgeLabel: "যাচাইকৃত",
      highlighted: true,
    },
    {
      id: "review-tanvir",
      name: "তানভীর আহমেদ",
      initials: "তা",
      location: "চট্টগ্রাম",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "১ কেজি প্যাক",
      rating: 5,
      quote:
        "লম্বা ফর্ম ছাড়াই হোয়াটসঅ্যাপে সহজে অর্ডার দিয়েছি। কথা বলার দুই দিনের মধ্যেই সময়মতো হাতে পেয়েছি।",
      quoteMobile: "লম্বা ফর্ম ছাড়াই হোয়াটসঅ্যাপে সহজে অর্ডার দিয়েছি। কথা বলার দুই দিনের মধ্যেই সময়মতো হাতে পেয়েছি।",
      badgeLabel: "যাচাইকৃত",
    },
    {
      id: "review-rafia",
      name: "রাফিয়া সুলতানা",
      initials: "রা",
      location: "রাজশাহী",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "২ কেজি ফ্যামিলি প্যাক",
      rating: 5,
      quote:
        "শীতের ভাপা পিঠার জন্য একদম পারফেক্ট। গুড়ের রঙ আর দানা দেখেই বোঝা যায় কোনো চিনি মেশানো নেই।",
      quoteMobile:
        "শীতের ভাপা পিঠার জন্য একদম পারফেক্ট। গুড়ের রঙ আর দানা দেখেই বোঝা যায় কোনো চিনি মেশানো নেই।",
      badgeLabel: "যাচাইকৃত",
    },
    {
      id: "review-mahmud",
      name: "মাহমুদ হাসান",
      initials: "মা",
      location: "খুলনা",
      customerLabel: "নমুনা ক্রেতা",
      packageLabel: "১ কেজি প্যাক",
      rating: 5,
      quote:
        "খুলনায় ডেলিভারি নিয়েছি। প্যাকিং খুব মজবুত ছিল আর পরিবারের সবাই স্বাদ অনেক পছন্দ করেছে।",
      quoteMobile:
        "খুলনায় ডেলিভারি নিয়েছি। প্যাকিং খুব মজবুত ছিল আর পরিবারের সবাই স্বাদ অনেক পছন্দ করেছে।",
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
    titleMobile: "আরও কোনো প্রশ্ন?",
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
      answer:
        "পছন্দের প্যাক সিলেক্ট করে অর্ডার বাটনে ক্লিক করলেই নির্ধারিত বার্তাসহ হোয়াটসঅ্যাপ চ্যাট ওপেন হবে—কোনো লম্বা ফর্ম পূরণের ঝামেলা নেই।",
    },
    {
      id: "faq-outside-dhaka",
      question: "ঢাকার বাইরে ডেলিভারি হয় কি?",
      answer:
        "হ্যাঁ, সুরক্ষিত ফুড-গ্রেড বক্সে কুরিয়ারের মাধ্যমে ঢাকা ও সারা বাংলাদেশে ডেলিভারি পাঠানো হয়।",
    },
    {
      id: "faq-storage",
      question: "পাটালি গুড় কীভাবে সংরক্ষণ করতে হবে?",
      answer:
        "স্বাদ ও ঘ্রাণ অটুট রাখতে শুকনো ও ঠান্ডা জায়গায় বায়ুরোধী পাত্রে কিংবা ফ্রিজে সংরক্ষণ করুন।",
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

export const orderPopupContent: OrderPopupContent = {
  reminderLabel: "অর্ডারের রিমাইন্ডার",
  heading: "খাঁটি পাটালি গুড় নিতে চান?",
  subtitle: "সরাসরি হোয়াটসঅ্যাপে সহজেই অর্ডার করুন।",
  ctaLabel: "অর্ডার করুন",
  closeLabel: "বন্ধ করুন",
  delayMs: 12000,
  storageKey: "shiter-shad:order-popup-dismissed",
};
