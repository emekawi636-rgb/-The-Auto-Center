"use client";

import * as React from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

const BEFORE =
  "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=1600";
const AFTER =
  "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=1600&sat=120&vib=20";

export function BeforeAfter() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState(50);
  const dragging = React.useRef(false);

  const update = React.useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, pct)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-line"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      role="slider"
      aria-label="Brake rotor before and after comparison slider"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(8, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(92, p + 4));
      }}
    >
      <div className="absolute inset-0">
        <Image
          src={BEFORE}
          alt="Worn brake rotor before service"
          fill
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-neutral-500/20" />
        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
          Before
        </span>
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        <Image
          src={AFTER}
          alt="Newly resurfaced brake rotor after service at The Auto Center"
          fill
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
          draggable={false}
        />
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-background">
          After
        </span>
      </div>

      <div
        className="absolute inset-y-0 z-10"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-accent shadow-[0_0_16px_rgba(255,210,31,0.8)]" />
        <div className="absolute top-1/2 -ml-5 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-accent bg-background text-accent shadow-xl">
          <MoveHorizontal size={18} />
        </div>
      </div>
    </div>
  );
}
