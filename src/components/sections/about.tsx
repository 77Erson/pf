"use client";

import { motion } from "framer-motion";
import { about } from "@/data/agency";
import { SectionHeader } from "@/components/ui/section-header";

export function AboutStory({ index = "01" }: { index?: string }) {
  return (
    <section className="section">
      <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="lg:sticky lg:top-28"
        >
          <div className="rounded-lg border border-border bg-black overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 font-mono text-[10px] tracking-[0.2em] text-paper/60">
              <span>
                <span className="text-countdown">●</span> MEET ERSON
              </span>
              <span>KATHMANDU</span>
            </div>
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${about.introVideoId}?rel=0`}
                title="Meet Erson"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="h-2 bg-dhaka" />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-px rounded-lg overflow-hidden border border-border bg-border">
            {about.facts.map((f) => (
              <div key={f.label} className="bg-card p-4">
                <dt className="label-mono">{f.label}</dt>
                <dd className="mt-1.5 text-[15px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div>
          <SectionHeader index={index} label="The story" title="From editor to content partner." className="mb-8 md:mb-10" />
          <p className="font-display text-2xl md:text-[1.65rem] font-bold leading-snug">{about.intro}</p>
          {about.story.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-5 text-[17px] text-muted-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}
          <p className="mt-8 label-mono">
            {about.name} · {about.role}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Principles({ index = "02" }: { index?: string }) {
  return (
    <section className="section bg-secondary/60 border-y border-border">
      <div className="container-custom">
        <SectionHeader index={index} label="How we work" title="Four rules the studio runs on." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {about.principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="panel p-6"
            >
              <p className="font-mono text-[11px] text-accent tabular">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
