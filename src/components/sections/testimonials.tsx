"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials as all } from "@/data/testimonials";
import { proofSlots } from "@/data/agency";
import { SectionHeader } from "@/components/ui/section-header";

interface TestimonialsProps {
  index?: string;
  /** Testimonial ids to show, first one featured. Defaults to the first five. */
  ids?: string[];
  tinted?: boolean;
}

export function Testimonials({ index = "05", ids, tinted = true }: TestimonialsProps) {
  const list = ids ? ids.map((id) => all.find((t) => t.id === id)).filter(Boolean) as typeof all : all.slice(0, 5);
  const [featured, ...rest] = list;

  return (
    <section className={tinted ? "section bg-secondary/60 border-y border-border" : "section"}>
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="Client words"
          title={
            <>
              4.9★ across 50 reviews. <span className="text-muted-foreground">In their words.</span>
            </>
          }
        />

        <div className={rest.length ? "grid lg:grid-cols-3 gap-4" : "grid gap-4"}>
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className={
              "rounded-lg bg-panel text-panel-foreground border border-border p-7 md:p-9 flex flex-col " +
              (rest.length > 2 ? "lg:row-span-2" : "")
            }
          >
            <div className="flex gap-0.5 text-countdown" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4" fill="currentColor" />
              ))}
            </div>
            <blockquote className="mt-6 font-display text-2xl md:text-[1.7rem] font-bold leading-snug">
              &ldquo;{featured.content}&rdquo;
            </blockquote>
            {proofSlots.fiverrReviewImage && (
              <img
                src={proofSlots.fiverrReviewImage}
                alt={`Fiverr review from ${featured.name}`}
                loading="lazy"
                className="mt-6 w-full max-w-sm rounded-md border border-white/10"
              />
            )}
            <figcaption className="mt-auto pt-8">
              <p className="font-display font-bold">{featured.name}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-panel-foreground/60">
                {featured.role} · {featured.company}
              </p>
            </figcaption>
          </motion.figure>

          {rest.slice(0, 4).map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="panel p-6 flex flex-col"
            >
              <div className="flex gap-0.5 text-marigold" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5" fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed">&ldquo;{t.content}&rdquo;</blockquote>
              <figcaption className="mt-auto pt-5">
                <p className="font-display font-bold text-sm">{t.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {t.role} · {t.company}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
