import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { AboutStory, Principles } from "@/components/sections/about";
import { Organizations } from "@/components/sections/organizations";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { BuildInPublic } from "@/components/sections/proof-slots";

export const metadata: Metadata = {
  title: "About",
  description:
    "erson.studio is a small, founder-led content studio in Kathmandu. You work directly with Erson, a content strategist with 3+ years in short-form video.",
  alternates: { canonical: "https://www.erson.studio/about" },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <JsonLd data={generateBreadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero
        index="01"
        label="About"
        title={
          <>
            A small studio. <span className="text-accent">You work with me.</span>
          </>
        }
        description="No account managers, no hand-offs. The person on your first call leads your content every month."
      />
      <AboutStory index="01" />
      <Principles index="02" />
      <BuildInPublic />
      <Organizations />
      <Testimonials index="03" tinted={false} />
      <CtaBand />
    </SiteShell>
  );
}
