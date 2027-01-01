import { siteConfig } from "@/data/site-data";

export function AnnouncementBar() {
  return (
    <header className="flex h-[25px] w-full items-center justify-center bg-date-brown px-4 text-center font-label text-label-sm font-medium text-on-date-brown lg:h-[33px] lg:text-label-md">
      <span className="hidden md:inline">{siteConfig.announcementText}</span>
      <span className="md:hidden">{siteConfig.announcementTextMobile ?? siteConfig.announcementText}</span>
    </header>
  );
}
