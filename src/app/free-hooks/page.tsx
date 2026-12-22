import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { HooksForm } from "@/components/sections/lead-magnet";

const title = "Free Guide: 30 Hooks That Get Coaches DMs";
const description =
  "A free PDF of 30 fill-in-the-blank short-form video hooks for coaches, consultants and experts, sorted into contrarian, story, proof, mistake, curiosity and invitation hooks.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.erson.studio/free-hooks" },
  openGraph: { title: `${title} | erson.studio`, description, url: "https://www.erson.studio/free-hooks" },
};

const inside = [
  "30 hooks in 6 categories: contrarian, story, proof, mistake, curiosity, invitation",
  "A note on when to use each one",
  "6 rules for delivering a hook in the first 3 seconds",
  "Built for Instagram Reels, TikTok, YouTube Shorts and LinkedIn video",
];

export default function FreeHooksPage() {
  return (
    <SiteShell>
      <JsonLd data={generateBreadcrumbSchema([{ name: "Free hook guide", path: "/free-hooks" }])} />
      <PageHero
        index="FREE"
        label="Guide for coaches"
        title={
          <>
            30 hooks that <span className="text-accent">get coaches DMs.</span>
          </>
        }
        description="Most videos lose viewers in the first three seconds. These fill-in-the-blank opening lines are the ones I reach for when writing for coaches and experts."
        aside={<HooksForm />}
      />
      <section className="section">
        <div className="container-custom grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="label-mono">What&rsquo;s inside</p>
            <ul className="mt-5 space-y-3.5">
              {inside.map((item) => (
                <li key={item} className="flex gap-3 text-[17px]">
                  <Check className="h-5 w-5 mt-0.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-6 md:p-8">
            <p className="label-mono">A sample hook</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">
              &ldquo;Stop posting tips. Your clients don&rsquo;t buy tips. They buy <span className="text-accent">[result]</span>.&rdquo;
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Use when: your feed is full of advice that isn&rsquo;t converting.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
