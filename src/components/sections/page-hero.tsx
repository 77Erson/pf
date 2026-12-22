"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageHeroProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
}

export function PageHero({ index, label, title, description, actions, aside, compact = false }: PageHeroProps) {
  return (
    <section className={(compact ? "pt-28 md:pt-32 pb-10 md:pb-12" : "pt-32 md:pt-40 pb-14 md:pb-20") + " relative bg-control-grid border-b border-border"}>
      <div className={aside ? "container-custom grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center" : "container-custom"}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <p className="label-mono">
            <span className="text-accent">{index}</span> / {label}
          </p>
          <h1 className={(compact ? "lg:text-[3.4rem]" : aside ? "lg:text-[3.6rem]" : "lg:text-[4.2rem]") + " mt-5 font-display font-bold tracking-tight text-4xl sm:text-5xl leading-[1.03] text-balance"}>
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">{description}</p>
          )}
          {actions && <div className="mt-8 flex flex-col sm:flex-row gap-3">{actions}</div>}
        </motion.div>
        {aside && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
