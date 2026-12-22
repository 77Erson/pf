/**
 * Structured data (JSON-LD) for search engines and AI assistants.
 *
 * Everything describes one connected "entity graph": the studio (organization),
 * its founder (person), the website, and the service with real prices. Keeping
 * the same names, links and facts everywhere is what helps Google, ChatGPT,
 * Perplexity and Claude recognise and recommend the business.
 */
import { faqs as generalFaqs, pricing } from "@/data/agency";
import { siteConfig } from "@/data/site-config";

export const SITE_URL = "https://www.erson.studio";
const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#founder`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#personal-brand-growth-system`;

const sameAs = [...siteConfig.social.map((s) => s.url), siteConfig.fiverrUrl];

const knowsAbout = [
  "Personal branding",
  "Brand content strategy",
  "Content strategy for coaches",
  "Short-form video",
  "Instagram Reels",
  "LinkedIn content",
  "TikTok content",
  "YouTube Shorts",
  "Hook writing",
  "Scriptwriting",
  "Video direction",
  "Video editing",
];

const areaServed = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "Canada" },
  { "@type": "Country", name: "Australia" },
];

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": ORG_ID,
    name: "erson.studio",
    alternateName: ["Erson Studio", "erson studio"],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-mark-512.png`,
    image: `${SITE_URL}/og-image.png`,
    description:
      "erson.studio is a personal-brand content studio for coaches, consultants and experts. It runs the whole personal brand: strategy, content calendar, hooks and scripts, remotely directed shoots, editing, posting and monthly growth reporting.",
    slogan: "Be the expert people trust before the first call.",
    founder: { "@id": PERSON_ID },
    email: siteConfig.email,
    address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
    areaServed,
    knowsAbout,
    priceRange: `$${pricing.pilot}–$${pricing.foundingFrom.toLocaleString("en-US")}+ per month`,
    sameAs,
    makesOffer: { "@id": SERVICE_ID },
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Diwash Ghimire",
    alternateName: "Erson",
    jobTitle: "Founder & Brand Content Strategist",
    description:
      "Brand content strategist with 3+ years in short-form content. Founder of erson.studio, video editor and assistant director on Football Central (Kantipur Max HD).",
    url: `${SITE_URL}/about`,
    worksFor: { "@id": ORG_ID },
    homeLocation: { "@type": "Place", name: "Kathmandu, Nepal" },
    knowsAbout,
    sameAs,
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "erson.studio",
    url: SITE_URL,
    inLanguage: "en",
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
  };
}

export function generateServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": SERVICE_ID,
    name: "Personal Brand Growth System",
    serviceType: "Personal brand content strategy and production",
    description:
      "A done-for-you monthly personal brand system for coaches and experts: strategy and content calendar, hooks and scripts written in the client's voice, two remotely directed shoots, 12–16 edited posts, scheduling to Instagram, LinkedIn, TikTok or YouTube, and a monthly growth review.",
    provider: { "@id": ORG_ID },
    areaServed,
    audience: { "@type": "BusinessAudience", audienceType: "Coaches, consultants and experts" },
    offers: [
      {
        "@type": "Offer",
        name: "Free brand audit",
        price: "0",
        priceCurrency: pricing.currency,
        description: "A video walkthrough of the client's profile with 3 fixes and 5 hooks.",
        url: `${SITE_URL}/contact?type=audit`,
      },
      {
        "@type": "Offer",
        name: "14-day pilot sprint",
        price: String(pricing.pilot),
        priceCurrency: pricing.currency,
        description: "Two-week pilot: strategy call, 2-week calendar, 6 scripts, 1 directed shoot, 4–6 published posts. Credited to the first month.",
        url: `${SITE_URL}/services#pilot`,
      },
      {
        "@type": "Offer",
        name: "Personal Brand Growth System (founding rate)",
        priceCurrency: pricing.currency,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: pricing.foundingFrom,
          priceCurrency: pricing.currency,
          unitText: "MONTH",
        },
        url: `${SITE_URL}/services#growth`,
      },
    ],
  };
}

export function generateFAQSchema(items: { question: string; answer: string }[] = generalFaqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

function toIsoDate(value: string): string | undefined {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export function generateBlogPostingSchema(blog: {
  title: string;
  excerpt: string;
  slug: string;
  coverImage: string;
  date: string;
  author: { name: string };
}) {
  const url = `${SITE_URL}/blogs/${blog.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    url,
    image: blog.coverImage.startsWith("http") ? blog.coverImage : `${SITE_URL}${blog.coverImage}`,
    datePublished: toIsoDate(blog.date),
    author: { "@id": PERSON_ID, name: blog.author.name || "Erson" },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": WEBSITE_ID },
  };
}
