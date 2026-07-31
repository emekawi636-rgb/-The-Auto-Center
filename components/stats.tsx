"use client";

import { stats } from "@/lib/data";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { Container, Section } from "@/components/section";

export function Stats() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="bg-surface p-8 text-center md:p-10">
              <Reveal delay={i * 0.08}>
                <p className="font-display text-4xl font-bold tracking-tight text-gradient-gold md:text-5xl">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
