import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a call with Erson, or get a free audit of your personal brand. Replies within 24 hours.",
  alternates: { canonical: "https://www.erson.studio/contact" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <JsonLd data={generateBreadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        compact
        index="01"
        label="Contact"
        title={
          <>
            Let&rsquo;s make you <span className="text-accent">impossible to miss.</span>
          </>
        }
        description="Book a call to plan it together, or start with a free audit of your current content. Either way, there's no contract to start."
      />
      <ContactSection />
    </SiteShell>
  );
}
