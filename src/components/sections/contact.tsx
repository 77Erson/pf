"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowLeft, ArrowRight, Calendar, Check, Copy, Film, Loader2, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const FORM_ENDPOINT = "https://formspree.io/f/mldrkylo";

const roles = ["Coach", "Consultant", "Expert / creator", "Founder", "Other"];
const goals = ["More inbound DMs", "More booked calls", "Grow my audience", "A program launch", "Authority in my niche"];
const platforms = ["Instagram", "LinkedIn", "TikTok", "YouTube", "Not sure yet"];
const timelines = ["As soon as possible", "In the next 1–3 months", "Just exploring"];

type FormState = "idle" | "loading" | "success" | "error";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  link: "",
  role: "",
  goals: [] as string[],
  platforms: [] as string[],
  timeline: "",
  notes: "",
  _gotcha: "",
};

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  multi = false,
}: {
  label: string;
  options: string[];
  value: string | string[];
  onChange: (v: string) => void;
  multi?: boolean;
}) {
  return (
    <fieldset>
      <legend className="label-mono mb-2.5">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = multi ? (value as string[]).includes(option) : value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                active ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-foreground/40"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const inputClass =
  "w-full rounded-md border border-border bg-background px-4 py-3 text-[15px] placeholder:text-muted-foreground/70 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";

export function BrandAuditForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  const set = <K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));
  const toggle = (key: "goals" | "platforms", v: string) =>
    set(key, form[key].includes(v) ? form[key].filter((x) => x !== v) : [...form[key], v]);

  const goNext = (e: React.FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!form.name.trim() || !emailOk || !form.company.trim() || !form.link.trim()) {
      setError("Please add your name, a valid email, your business name and a profile link.");
      return;
    }
    setError("");
    setStep(2);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role || !form.timeline) {
      setError("Please pick what describes you and when you'd like to start.");
      return;
    }
    setError("");
    setState("loading");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Free brand audit: ${form.name} (${form.company})`,
          _replyto: form.email,
          _gotcha: form._gotcha,
          Name: form.name,
          Email: form.email,
          "Business / brand": form.company,
          "Profile link": form.link,
          Role: form.role,
          Goals: form.goals.join(", ") || "-",
          Platforms: form.platforms.join(", ") || "-",
          Timeline: form.timeline,
          Notes: form.notes || "-",
        }),
      });
      if (!res.ok) throw new Error(`Form returned ${res.status}`);

      const w = window as unknown as {
        gtag?: (...args: unknown[]) => void;
        fbq?: (...args: unknown[]) => void;
      };
      w.gtag?.("event", "generate_lead", { form: "free_audit" });
      w.fbq?.("track", "Lead");

      setState("success");
      setForm(emptyForm);
      setStep(1);
    } catch (err) {
      console.error("Form submit failed", err);
      setState("error");
      setError(`Something went wrong. Please email ${siteConfig.email} instead.`);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-5 md:px-7 py-3 border-b border-border bg-secondary/60 font-mono text-[11px] tracking-[0.15em]">
        <p>
          <span className="text-accent">●</span> FREE BRAND AUDIT
        </p>
        {state !== "success" && (
          <p className="text-muted-foreground tabular">
            <span className={step === 1 ? "text-accent font-bold" : "text-build"}>01{step === 2 && " ✓"}</span>
            {" / "}
            <span className={step === 2 ? "text-accent font-bold" : ""}>02</span>
          </p>
        )}
      </div>
      {state !== "success" && (
        <div className="h-1 bg-secondary">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>
      )}

      <div className="p-5 md:p-7">
        <AnimatePresence mode="wait">
          {state === "success" ? (
            <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-build text-ink">
                <Check className="h-7 w-7" />
              </span>
              <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-build">AUDIT REQUEST LOGGED ✓</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Your audit is in the queue.</h3>
              <p className="mt-3 text-muted-foreground max-w-sm mx-auto">
                You&rsquo;ll get your video walkthrough within 3 business days from {siteConfig.email}. Want to talk sooner?
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                  <Calendar className="h-3.5 w-3.5" />
                  Book a call now
                </a>
                <button type="button" onClick={() => setState("idle")} className="btn-outline">
                  Send another
                </button>
              </div>
            </motion.div>
          ) : step === 1 ? (
            <motion.form
              key="step1"
              onSubmit={goNext}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="label-mono mb-2 block">Your name</span>
                  <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Jane Smith" />
                </label>
                <label className="block">
                  <span className="label-mono mb-2 block">Work email</span>
                  <input type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="jane@company.com" />
                </label>
              </div>
              <label className="block">
                <span className="label-mono mb-2 block">Business or brand name</span>
                <input className={inputClass} value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" placeholder="Smith Coaching" />
              </label>
              <label className="block">
                <span className="label-mono mb-2 block">Profile to audit</span>
                <input type="url" className={inputClass} value={form.link} onChange={(e) => set("link", e.target.value)} placeholder="instagram.com/… · linkedin.com/in/… · youtube.com/@…" />
                <span className="mt-1.5 block text-xs text-muted-foreground">
                  The account where you most want to grow. Just starting out? Share it anyway.
                </span>
              </label>

              {/* Honeypot: hidden from people, catches bots */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={form._gotcha}
                onChange={(e) => set("_gotcha", e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {error && <p className="text-sm text-accent" role="alert">{error}</p>}

              <button type="submit" className="btn-accent w-full py-4">
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-muted-foreground text-center">About 60 seconds. No spam, no automated sequences.</p>
            </motion.form>
          ) : (
            <motion.form
              key="step2"
              onSubmit={submit}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
              noValidate
            >
              <ChoiceGroup label="Which best describes you?" options={roles} value={form.role} onChange={(v) => set("role", v)} />
              <ChoiceGroup label="What should content help with? (pick any)" options={goals} value={form.goals} onChange={(v) => toggle("goals", v)} multi />
              <ChoiceGroup label="Where do you want to show up? (pick any)" options={platforms} value={form.platforms} onChange={(v) => toggle("platforms", v)} multi />
              <ChoiceGroup label="When would you like to start?" options={timelines} value={form.timeline} onChange={(v) => set("timeline", v)} />

              <label className="block">
                <span className="label-mono mb-2 block">Anything we should know? (optional)</span>
                <textarea
                  rows={3}
                  className={cn(inputClass, "resize-none")}
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Who you help, what you sell, a launch date, anything you want me to look at…"
                />
              </label>

              {error && <p className="text-sm text-accent" role="alert">{error}</p>}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep(1);
                  }}
                  className="btn-outline"
                  aria-label="Back to step 1"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="submit" disabled={state === "loading"} className="btn-accent flex-1 py-4">
                  {state === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Request my free audit
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CalendlyEmbed() {
  const { resolvedTheme } = useThemeSafe();
  const dark = resolvedTheme !== "light";
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    primary_color: "ff5a1f",
    background_color: dark ? "1b1d22" : "fbf8f2",
    text_color: dark ? "f3eee4" : "0e0f12",
  });

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-5 md:px-7 py-3 border-b border-border bg-secondary/60 font-mono text-[11px] tracking-[0.15em]">
        <p>
          <span className="text-accent">●</span> BOOK A CALL
        </p>
        <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent">
          OPEN IN CALENDLY ↗
        </a>
      </div>
      <iframe
        key={dark ? "dark" : "light"}
        src={`${siteConfig.bookingUrl}?${params.toString()}`}
        title="Book a call with Erson on Calendly"
        className="block w-full h-[700px] md:h-[680px] bg-card"
        loading="lazy"
      />
    </div>
  );
}

/* next-themes resolves the theme only on the client; keep a safe default for the first render */
function useThemeSafe() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return { resolvedTheme: mounted ? resolvedTheme : "dark" };
}

const callAgenda = [
  { title: "Your goals", body: "Who you want to reach, what you sell, and what a good year of content would mean for your business." },
  { title: "A content plan sketch", body: "Pillars, platforms and a posting rhythm that fits your week, plus private case studies if you want to see them." },
  { title: "A clear quote", body: "What the monthly system would cost for you, with no pressure to decide on the call." },
];

export function ContactSection() {
  const [tab, setTab] = useState<"call" | "audit">("call");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("type") === "audit" || params.get("type") === "clips") setTab("audit");
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hi Erson, I'm a coach and I'd like to know more about your personal-brand service."
  )}`;

  return (
    <section className="section">
      <div className="container-custom grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-14 items-start">
        {/* Left column */}
        <div className="lg:sticky lg:top-28">
          <p className="label-mono">Choose how to start</p>
          <div className="mt-4 grid gap-3" role="tablist" aria-label="Contact options">
            {[
              { id: "call" as const, icon: Calendar, title: "Book a call", body: "A short video call with me. Best if you're ready to plan." },
              { id: "audit" as const, icon: Film, title: "Get a free brand audit", body: "A video walkthrough of your profile: 3 fixes and 5 hooks. Best if you want to see my thinking first." },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={tab === opt.id}
                onClick={() => setTab(opt.id)}
                className={cn(
                  "flex items-start gap-4 rounded-lg border p-5 text-left transition-colors",
                  tab === opt.id ? "border-accent bg-accent/10" : "border-border bg-card hover:border-foreground/30"
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-md",
                    tab === opt.id ? "bg-accent text-accent-foreground" : "bg-secondary"
                  )}
                >
                  <opt.icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{opt.title}</span>
                  <span className="block text-sm text-muted-foreground leading-snug">{opt.body}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8">
            <p className="label-mono">{tab === "call" ? "On the call we'll cover" : "What happens next"}</p>
            <ol className="mt-4 space-y-4">
              {(tab === "call"
                ? callAgenda
                : [
                    { title: "I review your profile", body: "Your bio, recent posts, hooks and what your audience responds to." },
                    { title: "Video walkthrough in 3 days", body: "3 specific fixes and 5 hooks you can use this week." },
                    { title: "You decide", body: "Use it yourself, or book a call to have us run it. No follow-up spam." },
                  ]
              ).map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card font-mono text-[11px] font-bold text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold">{s.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <p className="label-mono mb-3">Or reach me directly</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={copyEmail} className="btn-outline">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : siteConfig.email}
              </button>
              <a href={`mailto:${siteConfig.email}`} className="btn-outline" aria-label="Email">
                <Mail className="h-3.5 w-3.5" />
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>{tab === "call" ? <CalendlyEmbed /> : <BrandAuditForm />}</div>
      </div>
    </section>
  );
}
