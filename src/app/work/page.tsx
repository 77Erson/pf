import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { Work } from "@/components/sections/work";
import { CaseHighlights } from "@/components/sections/case-highlights";
import { Organizations } from "@/components/sections/organizations";
import { CtaBand } from "@/components/sections/cta-band";
import { VerticalSamples } from "@/components/sections/proof-slots";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Talking heads, podcasts, brand films and documentary edits by erson.studio: the editing craft behind every monthly content system.",
  alternates: { canonical: "https://www.erson.studio/work" },
};

export default function WorkPage() {
  return (
    <SiteShell>
      <JsonLd data={generateBreadcrumbSchema([{ name: "Work", path: "/work" }])} />
      <PageHero
        index="01"
        label="Work"
        title={
          <>
            Edited by people. <span className="text-accent">Built for retention.</span>
          </>
        }
        description="A selection of edits across formats. Every monthly system is built on the same craft: strong first seconds, tight pacing, clean sound and captions people can follow on mute."
      />
      <VerticalSamples index="01" />
      <Work showHeader={false} showFilters />
      <Organizations />
      <CaseHighlights index="02" />
      <CtaBand />
    </SiteShell>
  );
}
