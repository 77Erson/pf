import type { Metadata } from "next";
import { coaches, faqs } from "@/data/agency";
import { AudiencePage } from "@/components/sections/audience-page";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/lib/schema";

const title = "Personal-Brand Partner for Coaches & Experts";
const description =
  "Strategy, content calendar, hooks and scripts, directed shoots, editing and posting for coaches, consultants and experts. You show up on camera twice a month.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.erson.studio/coaches" },
  openGraph: { title: `${title} | erson.studio`, description, url: "https://www.erson.studio/coaches" },
};

export default function CoachesPage() {
  const faqItems = [...coaches.faqs, ...faqs.slice(0, 3)];
  return (
    <>
      <JsonLd data={generateServiceSchema()} />
      <JsonLd data={generateFAQSchema(faqItems)} />
      <JsonLd data={generateBreadcrumbSchema([{ name: "For coaches & experts", path: "/coaches" }])} />
      <AudiencePage audience={coaches} generalFaqs={faqs} />
    </>
  );
}
