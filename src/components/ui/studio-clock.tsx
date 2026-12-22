"use client";

import { useEffect, useState } from "react";

function fmt(timeZone: string, date: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}

const zones = [
  { label: "KTM", tz: "Asia/Kathmandu" },
  { label: "LON", tz: "Europe/London" },
  { label: "NYC", tz: "America/New_York" },
  { label: "SF", tz: "America/Los_Angeles" },
];

export function StudioClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={className}>
      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
        <span className="h-1.5 w-1.5 rounded-full bg-build signal-dot" />
        Studio clock
      </p>
      <dl className="mt-3 grid grid-cols-4 gap-3 font-mono tabular">
        {zones.map((z) => (
          <div key={z.label}>
            <dt className="text-[10px] tracking-[0.2em] opacity-50">{z.label}</dt>
            <dd className="text-sm font-bold">{now ? fmt(z.tz, now) : "--:--"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
