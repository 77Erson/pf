import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/structured-data";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How erson.studio collects, uses and protects personal information submitted through this website.",
  alternates: { canonical: "https://www.erson.studio/privacy" },
};

const UPDATED = "December 22, 2026";

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <>
        erson.studio is a personal-brand content studio run by Erson (Diwash Ghimire), based in Kathmandu, Nepal. In this
        policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean erson.studio. Questions about your data:{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </>
    ),
  },
  {
    title: "What we collect",
    body: (
      <ul>
        <li>
          <strong>Information you give us.</strong> When you request a brand audit, download a guide or contact us, we
          collect what you type into the form: usually your name, email, business name, a profile link, your role, goals,
          platforms and any notes.
        </li>
        <li>
          <strong>Call bookings.</strong> When you book a call, Calendly collects your name, email and answers to its
          booking questions on our behalf.
        </li>
        <li>
          <strong>Usage data.</strong> Analytics tools record anonymous information about how the site is used: pages
          visited, device and browser type, approximate location (country/city) and how you arrived.
        </li>
      </ul>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul>
        <li>To reply to you, prepare your audit or call, and send what you asked for.</li>
        <li>To send occasional emails with content ideas if you downloaded a guide. Every email lets you unsubscribe.</li>
        <li>To understand which pages are useful and improve the site.</li>
      </ul>
    ),
  },
  {
    title: "We never sell your data",
    body: "We don't sell, rent or trade personal information. We only share it with the service providers below, who process it for us to run this website.",
  },
  {
    title: "Service providers",
    body: (
      <ul>
        <li><strong>Formspree</strong>: receives form submissions and forwards them to our inbox.</li>
        <li><strong>Calendly</strong>: handles call scheduling.</li>
        <li><strong>Google Analytics</strong>: anonymous website usage statistics.</li>
        <li><strong>Vercel</strong>: hosts the website.</li>
        <li><strong>Supabase</strong>: stores blog content shown on the site.</li>
        <li><strong>YouTube</strong>: plays embedded videos, using its privacy-enhanced (no-cookie) mode.</li>
      </ul>
    ),
  },
  {
    title: "Cookies and your choices",
    body: (
      <>
        We use cookies and similar storage for analytics and to remember your cookie choice. Click
        &ldquo;Decline&rdquo; on the cookie banner and analytics cookies are switched off on future visits. You can also
        clear or block cookies in your browser settings. To reset your choice, clear this site&rsquo;s data in your
        browser.
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: "Inquiries and audit requests are kept for up to 24 months, or longer if you become a client and the information is needed for our work together. Ask us to delete your data at any time.",
  },
  {
    title: "Your rights",
    body: (
      <>
        Depending on where you live (for example California under the CCPA/CPRA, or the EU/UK under GDPR), you may have
        the right to access, correct, delete or get a copy of your personal information, and to opt out of marketing
        emails. Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and we&rsquo;ll respond within 30 days.
      </>
    ),
  },
  {
    title: "Client content",
    body: "Recordings, scripts and materials you share as a client are used only to produce your content. They aren't shared outside the people working on your account and aren't used to train AI models. We sign an NDA on request.",
  },
  {
    title: "Children",
    body: "This website is intended for business owners and professionals. We don't knowingly collect information from anyone under 16.",
  },
  {
    title: "Changes",
    body: "If this policy changes, we'll update the date at the top of this page.",
  },
];

export default function PrivacyPage() {
  return (
    <SiteShell>
      <JsonLd data={generateBreadcrumbSchema([{ name: "Privacy policy", path: "/privacy" }])} />
      <PageHero compact index="LEGAL" label="Privacy" title="Privacy policy" description={`Last updated: ${UPDATED}`} />
      <section className="section">
        <div className="container-custom max-w-3xl">
          <div className="space-y-10 text-[16px] leading-relaxed text-muted-foreground [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
            {sections.map((s, i) => (
              <div key={s.title}>
                <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
                  <span className="mr-3 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-3">{s.body}</div>
              </div>
            ))}
          </div>
          <p className="mt-14 text-sm text-muted-foreground">
            This policy is written in plain English to describe how this website works. It isn&rsquo;t legal advice.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
