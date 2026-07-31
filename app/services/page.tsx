import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Container, Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ServicesGrid } from "@/components/services-grid";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Auto Repair & Tire Services in Indianapolis, IN",
  description:
    "Full-service auto repair in Indianapolis: oil changes, brake repair, tire services, wheel alignment, engine diagnostics, transmission, suspension, battery & electrical, A/C, inspections, and fleet maintenance.",
};

const processSteps = [
  {
    step: "01",
    title: "Tell Us What's Going On",
    text: "Book online or call — describe the issue or choose a service and we'll handle the rest.",
  },
  {
    step: "02",
    title: "We Diagnose Honestly",
    text: "Factory-grade diagnostics pinpoint the real cause. No guesswork, no upsells.",
  },
  {
    step: "03",
    title: "You Approve The Estimate",
    text: "Clear, itemized pricing before any work begins. We explain everything in plain English.",
  },
  {
    step: "04",
    title: "Drive Away Confident",
    text: "Quality repairs, warranty-backed work, and many jobs finished the same day.",
  },
];

export default function ServicesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Services" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Complete Auto Repair &{" "}
            <span className="text-gradient-gold">Tire Services</span>
          </>
        }
        subtitle={`From routine maintenance to complex engine and transmission repair — ${services.length} premium services for every make and model, backed by honest estimates and a 4.9-star reputation.`}
        crumbs={crumbs}
      />

      <ServicesGrid />

      <Section className="bg-surface">
        <div className="absolute inset-x-0 top-0 h-px bg-line" />
        <Container>
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                The <span className="text-gradient-gold">Auto Center</span> Way
              </>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-background/40 p-7 transition-colors hover:border-accent/50">
                  <p className="font-display text-4xl font-bold text-accent/30 transition-colors group-hover:text-accent">
                    {p.step}
                  </p>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
