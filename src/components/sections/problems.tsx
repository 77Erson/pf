"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";

const cardStyles = [
  "bg-marigold text-ink",
  "bg-card text-card-foreground border border-border",
  "bg-panel text-panel-foreground border border-border",
];

interface ProblemsProps {
  index: string;
  title: string;
  accent: string;
  description?: string;
  items: { quote: string; body: string }[];
}

export function Problems({ index, title, accent, description, items }: ProblemsProps) {
  return (
    <section className="section">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="The problem"
          title={
            <>
              {title} <span className="text-muted-foreground">{accent}</span>
            </>
          }
          description={description}
        />

        <div className="grid md:grid-cols-3 gap-4">
          {items.map((problem, i) => (
            <motion.article
              key={problem.quote}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`rounded-lg p-6 md:p-7 flex flex-col gap-6 min-h-[270px] ${cardStyles[i % 3]}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                Problem {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-display text-2xl font-bold leading-tight">&ldquo;{problem.quote}&rdquo;</p>
              <p className="mt-auto text-[15px] leading-relaxed opacity-80">{problem.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
