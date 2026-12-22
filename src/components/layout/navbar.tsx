"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

function formatTime(timeZone: string, date: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}

/** Studio clock: Kathmandu time next to the client's side of the world. */
function NavClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="hidden xl:flex items-center gap-3 rounded-md border border-border px-3 h-9 font-mono text-[11px] tracking-[0.14em] text-muted-foreground tabular"
      title="Studio time in Kathmandu and New York"
    >
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-build signal-dot" />
        KTM <span className="text-foreground">{now ? formatTime("Asia/Kathmandu", now) : "--:--"}</span>
      </span>
      <span className="h-3 w-px bg-border" />
      <span>
        NYC <span className="text-foreground">{now ? formatTime("America/New_York", now) : "--:--"}</span>
      </span>
    </div>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdownOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  const isDark = resolvedTheme === "dark";
  const linkBase =
    "relative py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-foreground";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          isScrolled || mobileOpen ? "glass py-3" : "bg-transparent py-5"
        )}
      >
        <nav className="container-custom flex items-center justify-between gap-6">
          <Link href="/" aria-label="erson.studio home" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {siteConfig.navLinks.map((link) =>
              link.children ? (
                <div key={link.name} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    aria-expanded={dropdownOpen}
                    className={cn(
                      linkBase,
                      "inline-flex items-center gap-1.5",
                      link.children.some((c) => isActive(pathname, c.href))
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {link.name}
                    <ChevronDown className={cn("h-3 w-3 transition-transform", dropdownOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-lg border border-border bg-card p-2 shadow-2xl"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-md p-3 hover:bg-secondary transition-colors"
                          >
                            <span className="flex items-center justify-between font-display font-bold">
                              {child.name}
                              <ArrowRight className="h-3.5 w-3.5 text-accent" />
                            </span>
                            <span className="mt-1 block text-sm text-muted-foreground leading-snug">
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    linkBase,
                    isActive(pathname, link.href) ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {link.name}
                  {isActive(pathname, link.href) && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-accent" />
                  )}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <NavClock />
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent transition-colors"
              aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
            >
              {mounted ? isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" /> : <span className="h-4 w-4" />}
            </button>

            <Link href="/contact" className="btn-accent py-2.5 px-3.5 sm:px-5">
              Book a call
              <ArrowRight className="hidden sm:block h-3.5 w-3.5" />
            </Link>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-md border border-border"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[61px] z-40 lg:hidden border-b border-border bg-background/95 backdrop-blur-xl max-h-[calc(100vh-61px)] overflow-y-auto"
          >
            <div className="container-custom py-6 flex flex-col">
              {siteConfig.navLinks
                .flatMap((link) => link.children ?? [{ name: link.name, href: link.href }])
                .concat([{ name: "Contact", href: "/contact" }])
                .map((link, i) => (
                  <Link
                    key={link.href + link.name}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between py-3.5 border-b border-border font-display text-lg font-medium transition-colors",
                      isActive(pathname, link.href) ? "text-accent" : "hover:text-accent"
                    )}
                  >
                    {link.name}
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                ))}
              <Link href="/contact" className="btn-accent mt-6 py-4">
                Book a call
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact?type=audit" className="btn-outline mt-3 py-4">
                Get a free brand audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
