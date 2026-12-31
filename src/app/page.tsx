import { siteConfig } from "@/data/site-data";

// Temporary Phase 1 foundation check. Replaced with the full landing page in Phase 2.
export default function Home() {
  return (
    <main className="min-h-screen bg-light-background px-page-margin py-16 text-light-on-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-gutter-md">
        <p className="font-label text-label-md text-light-primary">{siteConfig.brandName}</p>
        <h1 className="font-display text-display-lg-mobile text-date-brown md:text-display-lg">
          {siteConfig.productName}
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant">{siteConfig.tagline}</p>
      </div>
    </main>
  );
}
