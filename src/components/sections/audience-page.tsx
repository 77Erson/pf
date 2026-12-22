import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Audience } from "@/data/agency";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/sections/page-hero";
import { Organizations } from "@/components/sections/organizations";
import { Problems } from "@/components/sections/problems";
import { Outcomes } from "@/components/sections/outcomes";
import { Process } from "@/components/sections/process";
import { CaseHighlights } from "@/components/sections/case-highlights";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { HooksBand } from "@/components/sections/lead-magnet";
import { AuditExample, BuildInPublic, VerticalSamples } from "@/components/sections/proof-slots";

const monthRows = (_audience: Audience) => [
  { k: "Your time", v: "≈ 2 hours / month" },
  { k: "Strategy", v: "Calendar, hooks & scripts" },
  { k: "Shoots", v: "2 × 45 min, directed live" },
  { k: "Posts", v: "12–16 a month" },
  { k: "Reporting", v: "Monthly, plain English" },
];

function MonthPanel({ audience }: { audience: Audience }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black text-paper overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 font-mono text-[10px] tracking-[0.2em] text-paper/60">
        <span>YOUR MONTH WITH US</span>
        <span className="flex items-center gap-1.5" style={{ color: audience.color }}>
          <span className="h-1.5 w-1.5 rounded-full signal-dot" style={{ backgroundColor: audience.color }} />
          {audience.name.toUpperCase()}
        </span>
      </div>
      <dl className="divide-y divide-white/10">
        {monthRows(audience).map((row) => (
          <div key={row.k} className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper/50">{row.k}</dt>
            <dd className="font-display font-bold text-right">{row.v}</dd>
          </div>
        ))}
      </dl>
      <div className="h-1.5" style={{ backgroundColor: audience.color }} />
    </div>
  );
}

interface AudiencePageProps {
  audience: Audience;
  generalFaqs: { question: string; answer: string }[];
}

export function AudiencePage({ audience, generalFaqs }: AudiencePageProps) {
  const faqItems = [...audience.faqs, ...generalFaqs.slice(0, 3)];

  return (
    <SiteShell>
      <PageHero
        index="FOR"
        label={audience.name}
        title={
          <>
            {audience.headlineStart} <span className="text-accent">{audience.headlineAccent}</span>
          </>
        }
        description={audience.description}
        aside={<MonthPanel audience={audience} />}
        actions={
          <>
            <Link href="/contact" className="btn-accent px-6 py-4">
              Book a call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact?type=audit" className="btn-outline px-6 py-4">
              Get a free brand audit
            </Link>
          </>
        }
      />
      <Organizations />
      <Problems index="01" title={audience.problemsTitle} accent={audience.problemsAccent} items={audience.problems} />
      <Outcomes index="02" title={audience.outcomesTitle} color={audience.color} items={audience.outcomes} />
      <Process index="03" id="how-it-works" />
      <AuditExample index="04" />
      <CaseHighlights index="04" />
      <VerticalSamples index="04" />
      <Testimonials index="05" ids={audience.testimonialIds} tinted={false} />
      <BuildInPublic />
      <FAQ index="06" items={faqItems} title="Questions coaches ask before starting." />
      <HooksBand />
      <CtaBand title={audience.ctaTitle} accent={audience.ctaAccent} />
    </SiteShell>
  );
}
