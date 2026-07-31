import { whyUs } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading, Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function WhyUs() {
  return (
    <Section className="bg-surface">
      <div className="absolute inset-x-0 top-0 h-px bg-line" />
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              The Shop Indianapolis <span className="text-gradient-gold">Trusts</span>
            </>
          }
          subtitle="4.9 stars across 600+ Google reviews says it better than we ever could. Here's why customers keep coming back."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-background/40 p-7 transition-colors hover:border-accent/50">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface text-accent transition-all duration-500 group-hover:rotate-6 group-hover:border-accent/50">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/about">
              More About The Auto Center
              <ArrowRight size={18} />
            </Link>
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
