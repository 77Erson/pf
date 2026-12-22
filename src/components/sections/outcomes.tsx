"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";

interface OutcomesProps {
  index: string;
  title: string;
  color: string;
  items: { label: string; title: string; body: string }[];
}

export function Outcomes({ index, title, color, items }: OutcomesProps) {
  return (
    <section className="section bg-secondary/60 border-y border-border">
      <div className="container-custom">
        <SectionHeader index={index} label="What it does" title={title} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {items.map((o, i) => (
            <motion.div
              key={o.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border-r border-b border-border p-6 md:p-7 bg-background/40"
            >
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                {o.label}
              </p>
              <h3 className="mt-5 font-display text-xl font-bold">{o.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
