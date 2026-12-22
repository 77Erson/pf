"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { comparison, fit, included, offers, pricingNote } from "@/data/agency";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

export function Offers({ index = "01" }: { index?: string }) {
  return (
    <section id="offers" className="section">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="Ways to start"
          title={
            <>
              Start small. <span className="text-accent">Scale when it works.</span>
            </>
          }
          description={pricingNote}
        />

        <div className="grid md:grid-cols-2 gap-4">
          {offers.map((offer, i) => (
            <motion.article
              key={offer.id}
              id={offer.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className={cn(
                "rounded-lg border p-6 md:p-8 flex flex-col",
                offer.highlight ? "border-accent bg-accent/10" : "border-border bg-card"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded",
                    offer.highlight ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                  )}
                >
                  {offer.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl md:text-3xl font-bold">{offer.name}</h3>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-3xl font-bold tabular">{offer.price}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {offer.priceNote}
                </span>
              </p>
              <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">{offer.summary}</p>
              <ul className="mt-5 space-y-2">
                {offer.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[15px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={offer.cta.href}
                className={cn(offer.highlight ? "btn-accent" : "btn-outline", "mt-8 self-start")}
              >
                {offer.cta.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Included({ index = "02" }: { index?: string }) {
  return (
    <section className="section bg-secondary/60 border-y border-border">
      <div className="container-custom grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
        <SectionHeader
          index={index}
          label="Every month"
          title={
            <>
              Everything a content team does, <span className="text-accent">without hiring one.</span>
            </>
          }
          description="One monthly system covers planning, editing, approvals, posting and reporting."
          className="mb-0 md:mb-0"
        />
        <ul className="rounded-lg bg-panel text-panel-foreground border border-border divide-y divide-white/10">
          {included.map((item, i) => (
            <li key={item} className="flex items-center gap-4 px-6 py-4">
              <span className="font-mono text-[11px] text-countdown tabular">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[15px]">{item}</span>
              <Check className="ml-auto h-4 w-4 shrink-0 text-build" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Comparison({ index = "03" }: { index?: string }) {
  return (
    <section className="section">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="Compare"
          title={
            <>
              Why not just hire <span className="text-accent">an editor?</span>
            </>
          }
          description="An editor cuts what you give them. A content partner decides what to make, makes it, and gets it out."
        />
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-border bg-secondary/60">
                <th className="p-4 md:p-5 label-mono font-normal w-[30%]">&nbsp;</th>
                {comparison.columns.map((col, i) => (
                  <th
                    key={col}
                    className={cn(
                      "p-4 md:p-5 font-display font-bold",
                      i === comparison.columns.length - 1 && "bg-accent text-accent-foreground"
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-0">
                  <th scope="row" className="p-4 md:p-5 text-[15px] font-medium">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className={cn(
                        "p-4 md:p-5 text-[15px]",
                        i === row.values.length - 1 ? "font-bold bg-accent/10" : "text-muted-foreground"
                      )}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Fit({ index = "04" }: { index?: string }) {
  return (
    <section className="section bg-secondary/60 border-y border-border">
      <div className="container-custom">
        <SectionHeader index={index} label="Fit" title="Honest about who this is for." />
        <div className="grid md:grid-cols-2 gap-4">
          <div className="panel p-7 md:p-8">
            <p className="label-mono">A good fit if</p>
            <ul className="mt-5 space-y-3.5">
              {fit.yes.map((item) => (
                <li key={item} className="flex gap-3 text-[16px]">
                  <Check className="h-5 w-5 shrink-0 text-build" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-background p-7 md:p-8">
            <p className="label-mono">Not for you if</p>
            <ul className="mt-5 space-y-3.5">
              {fit.no.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] text-muted-foreground">
                  <X className="h-5 w-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
