"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading, Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ServicesGrid({ limit }: { limit?: number }) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <Section id="services">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Complete Care For <span className="text-gradient-gold">Every Vehicle</span>
            </>
          }
          subtitle="From routine oil changes to complex engine and transmission repair, our certified technicians handle it all — domestic and foreign."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group card-surface relative h-full overflow-hidden rounded-2xl p-7 transition-colors hover:border-accent/50"
                >
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <span className="grid h-13 w-13 place-items-center rounded-xl bg-accent-dim text-accent transition-all duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-background">
                        <Icon size={26} strokeWidth={1.8} />
                      </span>
                      {service.popular && <Badge variant="accent">Popular</Badge>}
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                      {service.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {service.short}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all group-hover:gap-3"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {limit && (
          <div className="mt-12 flex justify-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/services">
                View All Services
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
