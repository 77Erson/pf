import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/data/agency";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/sections/page-hero";
import { Offers, Included, Comparison, Fit } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { FAQ } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { AuditExample } from "@/components/sections/proof-slots";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services",
  description:
    "A free brand audit, founding-client spots, the Personal Brand Growth System and launch campaigns for coaches, consultants and experts.",
  alternates: { canonical: "https://www.erson.studio/services" },
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <JsonLd data={generateServiceSchema()} />
      <JsonLd data={generateFAQSchema(faqs)} />
      <JsonLd data={generateBreadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <PageHero
        index="01"
        label="Services"
        title={
          <>
            Your personal brand, <span className="text-accent">run for you.</span>
          </>
        }
        description="Strategy, calendar, hooks and scripts, directed shoots, editing, posting and a monthly growth review. You show up on camera twice a month."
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
      <Offers index="01" />
      <AuditExample index="02" />
      <Included index="02" />
      <Process index="03" />
      <Comparison index="04" />
      <Fit index="05" />
      <FAQ index="06" items={faqs} tinted={false} />
      <CtaBand />
    </SiteShell>
  );
}
