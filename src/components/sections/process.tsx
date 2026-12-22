"use client";

import { motion } from "framer-motion";
import { process } from "@/data/agency";
import { SectionHeader } from "@/components/ui/section-header";
import { PhaseWedge } from "@/components/brand/logo";

export function Process({ index = "02", id = "process" }: { index?: string; id?: string }) {
  return (
    <section id={id} className="section bg-secondary/60 border-y border-border">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="How it works"
          title={
            <>
              Two hours of you. <span className="text-accent">A month of content.</span>
            </>
          }
          description="A fixed monthly rhythm, so your brand stops depending on your free time. Each wedge fills as the month runs."
        />

        {/* Month timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="hidden md:grid grid-cols-[1fr_2.2fr_1.2fr_2fr] rounded-lg overflow-hidden mb-6"
        >
          {process.map((p) => (
            <div key={p.phase} className="px-4 py-3 text-ink" style={{ backgroundColor: p.color }}>
              <p className="font-mono text-[10px] font-bold tracking-[0.15em]">{p.time.toUpperCase()}</p>
              <p className="font-display font-bold">{p.phase}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.map((p, i) => (
            <motion.article
              key={p.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="panel overflow-hidden flex flex-col"
            >
              <div
                className="px-5 py-2.5 font-mono text-[10px] font-bold tracking-[0.2em] text-ink"
                style={{ backgroundColor: p.color }}
              >
                PHASE {p.step} · {p.phase.toUpperCase()}
              </div>
              <div className="p-5 md:p-6 flex flex-col gap-4 flex-1">
                <PhaseWedge progress={(i + 1) / 4} color={p.color} className="h-12 w-12 text-foreground" />
                <h3 className="font-display text-xl font-bold leading-snug">{p.title}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{p.body}</p>
                <p className="mt-auto pt-3 border-t border-border flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.time}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
