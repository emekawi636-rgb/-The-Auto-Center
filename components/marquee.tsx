"use client";

import { serviceTicker } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Marquee({ className }: { className?: string }) {
  const items = [...serviceTicker, ...serviceTicker];

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-line bg-surface py-5",
        className
      )}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap pr-10 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
