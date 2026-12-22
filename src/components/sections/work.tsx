"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { projects, workGroups, type Project } from "@/data/projects";
import { SectionHeader } from "@/components/ui/section-header";

const filters: { label: string; match: (p: Project) => boolean }[] = [
  { label: "All", match: () => true },
  ...workGroups.map((g) => ({ label: g, match: (p: Project) => p.group === g })),
];

interface WorkProps {
  index?: string;
  limit?: number;
  showFilters?: boolean;
  showHeader?: boolean;
}

export function Work({ index = "04", limit, showFilters = false, showHeader = true }: WorkProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState(0);
  const visible = useMemo(() => {
    const list = projects.filter(filters[filter].match);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="work" className={showHeader ? "section bg-secondary/60 border-y border-border" : "section"}>
      <div className="container-custom">
        {showHeader && (
          <SectionHeader
            index={index}
            label="Selected work"
            title={
              <>
                Edited by people. <span className="text-accent">Built for retention.</span>
              </>
            }
            description="Personal-brand content, finance explainers, a VSL, a founder podcast and brand work."
            aside={
              limit ? (
                <Link href="/work" className="btn-outline">
                  All work
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : undefined
            }
          />
        )}

        {showFilters && (
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
            {filters.map((f, i) => (
              <button
                key={f.label}
                type="button"
                role="tab"
                aria-selected={filter === i}
                onClick={() => setFilter(i)}
                className={
                  "rounded-md border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors " +
                  (filter === i
                    ? "border-accent bg-accent text-accent-foreground font-bold"
                    : "border-border bg-card text-muted-foreground hover:text-foreground")
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((project, i) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group panel overflow-hidden text-left card-hover"
              aria-label={`Play ${project.title}`}
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                {project.youtubeId && (
                  <img
                    src={`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`}
                    alt={`${project.title} thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                )}
                <span className="absolute left-3 top-3 bg-ink/90 px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-paper">
                  {String(i + 1).padStart(2, "0")} · {project.label.toUpperCase()}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-countdown text-ink shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
                  </span>
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] border border-border rounded px-2 py-0.5 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              className="w-full max-w-5xl rounded-lg border border-white/10 bg-ink text-paper overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <p className="font-mono text-[11px] tracking-[0.15em] text-paper/70">
                  <span className="text-countdown">● PLAYING</span> · {selected.title.toUpperCase()}
                </p>
                <button
                  onClick={() => setSelected(null)}
                  className="h-8 w-8 inline-flex items-center justify-center rounded border border-white/15 hover:border-countdown hover:text-countdown"
                  aria-label="Close video"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-video bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1&rel=0`}
                  title={selected.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="px-4 py-3 text-sm text-paper/70">{selected.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
