"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { business, testimonials } from "@/lib/data";
import { Stars } from "@/components/stars";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading, Container } from "@/components/section";
import { Button } from "@/components/ui/button";

export function Testimonials() {
  const [index, setIndex] = React.useState(0);
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const go = React.useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (i + dir + testimonials.length) % testimonials.length),
    []
  );

  React.useEffect(() => {
    timer.current = setInterval(() => go(1), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [go]);

  const t = testimonials[index];

  return (
    <Section className="bg-surface">
      <div className="absolute inset-x-0 top-0 h-px bg-line" />
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Real Reviews From <span className="text-gradient-gold">Real Customers</span>
            </>
          }
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-accent/30 bg-accent-dim p-8">
              <div>
                <p className="font-display text-6xl font-bold text-gradient-gold">
                  {business.rating}
                </p>
                <Stars rating={business.rating} className="mt-3" />
                <p className="mt-3 text-sm text-muted">
                  Based on <strong className="text-foreground">{business.reviewCount}</strong>{" "}
                  Google reviews from Indianapolis drivers.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="default" size="sm">
                  <a
                    href={business.gbpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read Google Reviews
                    <ArrowUpRight size={15} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href="/testimonials">All Testimonials</a>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <div className="relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-elevated p-8 md:p-10">
              <Quote
                size={64}
                className="absolute -right-4 -top-4 text-accent/10"
                strokeWidth={1}
              />
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-lg leading-relaxed text-foreground md:text-xl">
                    “{t.quote}”
                  </p>
                  <footer className="mt-8 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-accent font-display text-sm font-bold text-background">
                      {t.initials}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted">
                        {t.service} · Verified Google Review
                      </p>
                    </div>
                    <Stars rating={t.rating} className="ml-auto" size={14} />
                  </footer>
                </motion.blockquote>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Go to review ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={
                        i === index
                          ? "h-1.5 w-7 rounded-full bg-accent transition-all"
                          : "h-1.5 w-3 rounded-full bg-white/15 transition-all hover:bg-white/30"
                      }
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous review"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next review"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
