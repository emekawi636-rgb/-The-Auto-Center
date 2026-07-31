"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { galleryCategories, galleryItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export function Gallery({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [active, setActive] = React.useState<(typeof galleryCategories)[number]>("All");
  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const filtered = React.useMemo(
    () =>
      active === "All"
        ? galleryItems
        : galleryItems.filter((i) => i.category === active),
    [active]
  );

  const visible = compact ? filtered.slice(0, 9) : filtered;

  const move = React.useCallback(
    (dir: 1 | -1) => {
      setLightbox((current) => {
        if (current === null) return current;
        return (current + dir + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery categories">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            onClick={() => {
              setActive(cat);
              setLightbox(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              active === cat
                ? "border-accent bg-accent text-background"
                : "border-line text-muted hover:border-accent/50 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="columns-1 gap-4 sm:columns-2 lg:columns-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.button
              key={item.src + item.category}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              onClick={() => setLightbox(i)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`View photo: ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={800}
                height={item.tall ? 1000 : 620}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                  {item.category}
                </p>
                <p className="mt-1 flex items-center justify-between text-left font-display text-sm font-semibold text-white">
                  {item.title}
                  <ZoomIn size={16} className="shrink-0" />
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <Dialog
        open={lightbox !== null}
        onOpenChange={(open) => !open && setLightbox(null)}
      >
        <DialogContent className="max-w-5xl overflow-hidden rounded-2xl border-line bg-background p-0">
          <DialogTitle className="sr-only">
            {lightbox !== null ? visible[lightbox]?.title : "Gallery image"}
          </DialogTitle>
          <AnimatePresence mode="wait">
            {lightbox !== null && (
              <motion.div
                key={lightbox}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={visible[lightbox].src}
                    alt={visible[lightbox].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 64rem"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                      {visible[lightbox].category}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-foreground">
                      {visible[lightbox].title}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => move(-1)}
                      aria-label="Previous image"
                      className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => move(1)}
                      aria-label="Next image"
                      className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}
