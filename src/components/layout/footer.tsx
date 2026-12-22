import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig, FiverrIcon } from "@/data/site-config";
import { Logo } from "@/components/brand/logo";
import { StudioClock } from "@/components/ui/studio-clock";

const columns = [
  {
    title: "Who it's for",
    links: [
      { name: "Coaches & experts", href: "/coaches" },
    ],
  },
  {
    title: "Studio",
    links: [
      { name: "Work", href: "/work" },
      { name: "Services", href: "/services" },
      { name: "Case studies", href: "/blogs" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Free hook guide", href: "/free-hooks" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="h-2 bg-dhaka" />

      <div className="container-custom py-14 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label="erson.studio home">
            <Logo />
          </Link>
          <p className="mt-4 text-sm text-paper/60 leading-relaxed max-w-xs">
            Personal-brand partner for coaches, consultants and experts. Run from Kathmandu.
          </p>
          <p className="mt-2 text-sm text-paper/40" lang="ne">काठमाडौंमा बनेको</p>
          <div className="mt-6 flex gap-2">
            {siteConfig.social.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 text-paper/75 hover:border-countdown hover:text-countdown transition-colors"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={siteConfig.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fiverr"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 text-paper/75 hover:border-countdown hover:text-countdown transition-colors"
            >
              <FiverrIcon />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50 mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/75 hover:text-countdown transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50 mb-4">Talk to me</p>
          <a href={`mailto:${siteConfig.email}`} className="text-sm text-paper/75 hover:text-countdown transition-colors">
            {siteConfig.email}
          </a>
          <Link
            href="/contact"
            className="mt-4 flex w-full items-center justify-between rounded-md bg-countdown px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink hover:brightness-110 transition"
          >
            Book a call
            <ArrowRight className="h-4 w-4" />
          </Link>
          <StudioClock className="mt-6 text-paper" />
        </div>
      </div>

      <div className="container-custom py-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-paper/40">
        <p>
          © {year} ERSON.STUDIO · KATHMANDU ·{" "}
          <Link href="/privacy" className="hover:text-countdown">PRIVACY</Link>
        </p>
        <p>WE EDIT WHAT YOU SAY. WE DON&rsquo;T GIVE FINANCIAL ADVICE.</p>
      </div>
    </footer>
  );
}
