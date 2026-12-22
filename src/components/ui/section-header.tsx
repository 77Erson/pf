"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  aside?: ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  className,
  aside,
}: SectionHeaderProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center mx-auto max-w-3xl",
        aside && "md:flex md:items-end md:justify-between md:gap-10",
        className
      )}
    >
      <div className={cn(align === "left" && "max-w-3xl")}>
        <p className="label-mono">
          <span className="text-accent">{index}</span> / {label}
        </p>
        <h2 className="section-heading mt-4 text-balance">{title}</h2>
        {description && (
          <p
            className={cn(
              "section-subheading mt-5",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        )}
      </div>
      {aside && <div className="mt-6 md:mt-0 shrink-0">{aside}</div>}
    </motion.div>
  );
}
