"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const FORM_ENDPOINT = "https://formspree.io/f/mldrkylo";
export const HOOKS_PDF = "/downloads/30-hooks-for-coaches.pdf";

const inputClass =
  "w-full rounded-md border border-border bg-background px-4 py-3 text-[15px] placeholder:text-muted-foreground/70 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";

/** Email form that unlocks the hooks PDF. Sends the lead to Formspree. */
export function HooksForm({ className }: { className?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setState("loading");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Hook guide download: ${name || email}`,
          _replyto: email,
          _gotcha: gotcha,
          Source: "30 hooks for coaches (lead magnet)",
          Name: name || "-",
          Email: email,
        }),
      });
      if (!res.ok) throw new Error(`Form returned ${res.status}`);
      const w = window as unknown as { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
      w.gtag?.("event", "generate_lead", { form: "hooks_guide" });
      w.fbq?.("track", "Lead");
      setState("done");
    } catch (err) {
      console.error(err);
      setState("error");
      setError(`Something went wrong. Email ${siteConfig.email} and I'll send it over.`);
    }
  };

  if (state === "done") {
    return (
      <div className={cn("rounded-lg border border-border bg-card p-6 md:p-8", className)}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-build text-ink">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold">Your guide is ready.</h3>
        <p className="mt-2 text-muted-foreground">Download it below. Want me to look at your actual profile next?</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a href={HOOKS_PDF} download className="btn-accent">
            <Download className="h-4 w-4" />
            Download the PDF
          </a>
          <Link href="/contact?type=audit" className="btn-outline">
            Get a free brand audit
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn("rounded-lg border border-border bg-card p-6 md:p-8 space-y-4", className)}>
      <p className="font-mono text-[11px] tracking-[0.15em]">
        <span className="text-accent">●</span> FREE PDF · 9 PAGES
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="label-mono mb-2 block">First name</span>
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Jane" />
        </label>
        <label className="block">
          <span className="label-mono mb-2 block">Email</span>
          <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="jane@coaching.com" required />
        </label>
      </div>
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        value={gotcha}
        onChange={(e) => setGotcha(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      {error && <p className="text-sm text-accent" role="alert">{error}</p>}
      <button type="submit" disabled={state === "loading"} className="btn-accent w-full py-4">
        {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Send me the 30 hooks
      </button>
      <p className="text-xs text-muted-foreground">
        No spam. I&rsquo;ll occasionally email useful content ideas; unsubscribe any time. See the{" "}
        <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.
      </p>
    </form>
  );
}

/** Compact band that points to the full lead-magnet page. */
export function HooksBand() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center rounded-lg border border-border bg-marigold text-ink p-7 md:p-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Free guide · not ready to talk yet?</p>
            <p className="mt-3 font-display text-2xl md:text-4xl font-bold leading-tight">30 hooks that get coaches DMs.</p>
            <p className="mt-2 max-w-xl text-ink/75">
              Fill-in-the-blank opening lines, sorted by the job they do, with notes on when to use each one.
            </p>
          </div>
          <Link
            href="/free-hooks"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper hover:opacity-90 transition"
          >
            Get the free guide
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
