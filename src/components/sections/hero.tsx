"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { homeHero, stats } from "@/data/agency";
import { LogoMark } from "@/components/brand/logo";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.08 + i * 0.08 },
  }),
};

const POSTS = 16;

const steps = [
  { label: "Strategy & calendar", color: "#F5B731" },
  { label: "Hooks & scripts", color: "#F5B731" },
  { label: "2 directed shoots", color: "#3DDC97" },
  { label: "Edit & approve", color: "#FF4F9A" },
  { label: "Post & report", color: "#FF5A1F" },
];

/** The one visual in the hero: the whole monthly system, run for you. */
function SystemPanel() {
  return (
    <motion.div
      custom={2}
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="relative rounded-lg border border-white/10 bg-black text-paper overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 font-mono text-[10px] tracking-[0.2em] text-paper/60">
        <span>YOUR BRAND · THIS MONTH</span>
        <span className="flex items-center gap-1.5 text-countdown">
          <span className="h-1.5 w-1.5 rounded-full bg-countdown signal-dot" />
          LIVE
        </span>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-center gap-5 md:gap-6">
          <LogoMark className="h-16 w-16 md:h-20 md:w-20 shrink-0 text-paper" cutColor="#000" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-paper/50">YOUR TIME ON CAMERA</p>
            <p className="mt-1 font-mono font-bold text-countdown text-4xl sm:text-5xl tabular leading-none">
              02:00:00
            </p>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.2em] text-paper/50">EVERYTHING ELSE: ON US</p>
          </div>
        </div>

        <ul className="mt-7 space-y-2.5">
          {steps.map((step, i) => (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + i * 0.15 }}
              className="flex items-center gap-3 font-mono text-[12px] tracking-[0.08em]"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: step.color }} />
              <span className="text-paper/85">{step.label}</span>
              <span className="ml-auto text-build">✓</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-7 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-paper/50">
          <span>POSTS SCHEDULED</span>
          <span className="text-paper">12–16 / MONTH</span>
        </div>
        <div className="mt-2.5 flex h-6 gap-1" aria-hidden="true">
          {Array.from({ length: POSTS }).map((_, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-[2px]"
              initial={{ backgroundColor: "rgba(255,255,255,0.08)" }}
              animate={{ backgroundColor: "#FF5A1F" }}
              transition={{ duration: 0.3, delay: 1.4 + i * 0.08 }}
            />
          ))}
        </div>
      </div>
      <div className="h-1.5 bg-dhaka" />
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-14 md:pb-16 bg-control-grid overflow-hidden">
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="label-mono inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent signal-dot" />
              {homeHero.eyebrow}
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-6 font-display font-bold tracking-tight text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem] text-balance"
            >
              {homeHero.headlineStart}{" "}
              <span className="text-accent sm:block">{homeHero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              {homeHero.description}
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link href="/contact" className="btn-accent px-6 py-4">
                Book a call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact?type=audit" className="btn-outline px-6 py-4">
                Get a free brand audit
              </Link>
            </motion.div>

            <motion.p
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-4 text-sm text-muted-foreground"
            >
              No contract to start. You own everything we make.
            </motion.p>
          </div>

          <SystemPanel />
        </div>

        <motion.dl
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 border-y border-border"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={
                "py-6 px-4 md:px-6 " +
                (i % 2 === 1 ? "border-l border-border " : "") +
                (i === 2 ? "lg:border-l border-t lg:border-t-0 border-border " : "") +
                (i === 3 ? "border-t lg:border-t-0 " : "")
              }
            >
              <dt className="label-mono">{stat.label}</dt>
              <dd className="mt-2 font-display text-3xl md:text-4xl font-bold tabular">{stat.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.note}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
