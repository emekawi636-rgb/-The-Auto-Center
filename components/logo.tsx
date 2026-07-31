import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { business } from "@/lib/data";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${business.name} — home`}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/10">
        <Image
          src="/logo.jpg"
          alt={`${business.name} logo`}
          width={44}
          height={44}
          className="h-9 w-9 rounded-md object-contain"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-wide text-foreground">
            THE AUTO <span className="text-accent">CENTER</span>
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
            Auto Repair & Tire Service
          </span>
        </span>
      )}
    </Link>
  );
}
