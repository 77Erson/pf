import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { OfflineIndicator } from "@/components/ui/offline-indicator";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="relative overflow-x-clip">{children}</main>
      <Footer />
      <ScrollToTop />
      <CookieConsent />
      <OfflineIndicator />
    </>
  );
}
