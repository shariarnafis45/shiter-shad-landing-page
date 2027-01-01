import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { FloatingBottomNav } from "@/components/layout/FloatingBottomNav";
import { Footer } from "@/components/layout/Footer";
import { OrderPopupCard } from "@/components/layout/OrderPopupCard";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <div className="min-h-screen bg-light-background text-light-on-surface">
      <AnnouncementBar />
      <main>
        <HeroSection />
        <TrustHighlights />
        <WhyChooseUs />
        <PromoBanner />
        <PackagesSection />
        <ProductGallery />
        <ReviewsSection />
        <FAQSection />
      </main>
      <Footer />
      <FloatingBottomNav />
      <OrderPopupCard />
    </div>
  );
}
