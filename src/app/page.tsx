import { SiteShell } from "@/components/layout/site-shell";
import { Hero } from "@/components/sections/hero";
import { Organizations } from "@/components/sections/organizations";
import { Problems } from "@/components/sections/problems";
import { Process } from "@/components/sections/process";
import { CaseHighlights } from "@/components/sections/case-highlights";
import { Work } from "@/components/sections/work";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { coaches } from "@/data/agency";
import { HooksBand } from "@/components/sections/lead-magnet";
import { QuickAnswers } from "@/components/sections/quick-answers";
import { JsonLd } from "@/components/seo/structured-data";
import { generateFAQSchema } from "@/lib/schema";
import { quickAnswers } from "@/data/agency";
import { AuditExample } from "@/components/sections/proof-slots";

export default function Home() {
  return (
    <SiteShell>
      <JsonLd data={generateFAQSchema(quickAnswers)} />
      <Hero />
      <Organizations />
      <Problems index="01" title={coaches.problemsTitle} accent={coaches.problemsAccent} items={coaches.problems} />
      <Process index="02" />
      <CaseHighlights index="03" />
      <AuditExample index="04" />
      <Work index="04" limit={3} />
      <Testimonials index="05" ids={["5", "1", "6", "4", "2"]} tinted={false} />
      <QuickAnswers />
      <HooksBand />
      <CtaBand title={coaches.ctaTitle} accent={coaches.ctaAccent} />
    </SiteShell>
  );
}
