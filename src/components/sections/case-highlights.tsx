"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { caseHighlights, privateCases } from "@/data/agency";
import { Lock } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export function CaseHighlights({ index = "03" }: { index?: string }) {
  return (
    <section className="section">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="Proof"
          title={
            <>
              Real work. <span className="text-accent">Real roles.</span>
            </>
          }
          aside={
            <Link href="/work" className="btn-outline">
              See the work
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-4">
          {caseHighlights.map((c, i) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={
                i === 0
                  ? "rounded-lg bg-panel text-panel-foreground border border-border overflow-hidden flex flex-col"
                  : "panel overflow-hidden flex flex-col"
              }
            >
              <div className="px-6 md:px-8 py-3 flex items-center justify-between border-b border-border">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded text-ink"
                  style={{ backgroundColor: c.color }}
                >
                  {c.tag}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  Case {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-60">{c.client}</p>
                <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold leading-tight">{c.title}</h3>

                <dl className="mt-6 grid sm:grid-cols-2 gap-5 text-[15px] leading-relaxed">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">Before</dt>
                    <dd className="mt-1.5 opacity-85">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">What we did</dt>
                    <dd className="mt-1.5 opacity-85">{c.work}</dd>
                  </div>
                </dl>

                <div className="mt-auto pt-8">
                  <div className="grid grid-cols-3 gap-3 border-t border-border pt-5">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-2xl md:text-3xl font-bold tabular">
                          {m.value}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-60">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={c.href}
                    className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent hover:gap-3 transition-all"
                  >
                    See the work
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Work under NDA: teased publicly, shown only on calls */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-4 rounded-lg border border-dashed border-border p-6 md:p-8 grid md:grid-cols-[1fr_auto] gap-6 items-center"
        >
          <div>
            <p className="flex items-center gap-2 label-mono">
              <Lock className="h-3.5 w-3.5 text-accent" />
              More case studies under NDA
            </p>
            <ul className="mt-4 grid sm:grid-cols-3 gap-3">
              {privateCases.map((p) => (
                <li key={p.label} className="rounded-md bg-secondary/70 px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{p.label}</p>
                  <p className="mt-1 text-[15px] font-medium">{p.line}</p>
                  <div className="mt-2 h-2 w-2/3 rounded-sm bg-foreground/15" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground max-w-2xl">
              Some of my strongest results can&rsquo;t be published. On a call, I&rsquo;ll walk you through the real numbers and exactly what I did.
            </p>
          </div>
          <Link href="/contact" className="btn-accent whitespace-nowrap">
            See them on a call
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
