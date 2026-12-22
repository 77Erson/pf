"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

interface FAQProps {
  items: { question: string; answer: string }[];
  index?: string;
  title?: string;
  tinted?: boolean;
}

export function FAQ({ items, index = "08", title = "Questions people ask before starting.", tinted = true }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={tinted ? "section bg-secondary/60 border-y border-border" : "section"}>
      <div className="container-custom grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <SectionHeader
          index={index}
          label="FAQ"
          title={title}
          description={<>Anything else? <a href="/contact" className="text-accent underline underline-offset-4">Book a call</a> and you&rsquo;ll get a straight answer from me.</>}
          className="mb-0 md:mb-0"
        />

        <div className="border-t border-border">
          {items.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start gap-4 py-5 text-left group"
                >
                  <span className="font-mono text-[11px] text-accent pt-1.5 tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-lg md:text-xl font-bold group-hover:text-accent transition-colors">
                    {faq.question}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 mt-1 shrink-0 transition-transform duration-300",
                      isOpen && "rotate-45 text-accent"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-9 pr-9 text-[16px] text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
