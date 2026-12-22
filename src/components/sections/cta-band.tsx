import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  accent?: string;
}

export function CtaBand({
  eyebrow = "Strategy · Scripts · Directing · Editing · Posting",
  title = "Ready to be seen",
  accent = "without filming every day?",
}: CtaBandProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-lg bg-ink text-paper border border-white/10">
          <div className="absolute inset-0 bg-control-grid opacity-60" aria-hidden="true" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-end p-8 md:p-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">{eyebrow}</p>
              <p className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] max-w-3xl">
                {title} <span className="text-countdown">{accent}</span>
              </p>
              <p className="mt-4 text-paper/60 max-w-xl">
                Book a call to talk it through, or get a free audit of your current content first. No contract either way.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-w-[220px]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-countdown px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink hover:brightness-110 transition"
              >
                Book a call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?type=audit"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper hover:border-countdown hover:text-countdown transition"
              >
                Get a free brand audit
              </Link>
            </div>
          </div>
          <div className="relative h-1.5 bg-dhaka" />
        </div>
      </div>
    </section>
  );
}
