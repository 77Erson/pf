"use client";

import { clients } from "@/data/agency";

export function Organizations() {
  const loop = [...clients, ...clients];

  return (
    <section id="clients" className="py-12 md:py-14 border-b border-border">
      <div className="container-custom grid md:grid-cols-[220px_1fr] gap-6 md:gap-10 items-center">
        <p className="label-mono leading-relaxed">
          <span className="text-accent">Selected</span> brands &amp; media teams I&rsquo;ve made content for
        </p>

        <div className="organization-ticker relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent" />

          <ul className="flex w-max animate-organization-scroll gap-4 pr-4">
            {loop.map((client, index) => (
              <li key={`${client.name}-${index}`} aria-hidden={index >= clients.length}>
                <a
                  href={client.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  tabIndex={index >= clients.length ? -1 : 0}
                  className="group flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5 transition-colors hover:border-accent/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-paper p-1.5">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </span>
                  <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground group-hover:text-foreground">
                    {client.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
