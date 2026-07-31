import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Stats } from "@/components/stats";
import { WhyUs } from "@/components/why-us";
import { CtaBand } from "@/components/cta-band";
import { MapEmbed } from "@/components/map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business, fullAddress } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us — A Trusted Indianapolis Auto Repair Shop",
  description: `Meet ${business.name} in the Five Points neighborhood of Indianapolis. Honest estimates, certified technicians, and 4.9-star service at ${business.address.street}.`,
};

export default function AboutPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "About" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Honest Auto Repair,
            <br />
            <span className="text-gradient-gold">Built On Trust</span>
          </>
        }
        subtitle={`${business.name} is a family-run auto repair and tire shop in the Five Points neighborhood of Indianapolis — serving drivers all over Marion County with honest work and fair prices.`}
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800"
                  alt="Vehicle raised on a lift at The Auto Center"
                  width={800}
                  height={1000}
                  className="aspect-[3/4] w-full rounded-2xl border border-line object-cover"
                />
                <div className="mt-10 flex flex-col gap-4">
                  <Image
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800"
                    alt="Technician working under the hood"
                    width={800}
                    height={600}
                    className="aspect-square w-full rounded-2xl border border-line object-cover"
                  />
                  <div className="glass rounded-2xl border border-line p-5">
                    <p className="font-display text-sm font-bold text-foreground">
                      H.A. Waterman Building
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      A Five Points landmark at Southeastern & Troy
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Badge variant="accent">Our Story</Badge>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
                A Shop With A <span className="text-gradient-gold">Story</span>
              </h2>
              <div className="mt-5 space-y-4 text-muted leading-relaxed">
                <p>
                  Walk through the door of {business.name} and you might be
                  greeted by our colorful resident rooster — a small sign of
                  the character behind our work. {business.name} calls the
                  historic H.A. Waterman building home, a storied structure at
                  the intersection of Southeastern Avenue, Troy Avenue, and
                  Five Points Road.
                </p>
                <p>
                  Today that building houses our workshop, where owner{" "}
                  <strong className="text-foreground">{business.owner}</strong>{" "}
                  and his team of experienced technicians service vehicles of
                  all makes and models. Customers know us for three things:
                  honest diagnosis, quality repairs, and fair pricing — whether
                  you drive a domestic truck or a foreign sedan.
                </p>
                <p>
                  Our reviews tell the story. Drivers across Indianapolis
                  consistently call us out for quick turnaround, clear
                  explanations, and work that stands up. When you bring your
                  vehicle to {business.name}, you&apos;re treated like a neighbor —
                  because you are one.
                </p>
              </div>
              <ul className="mt-7 space-y-3">
                {[
                  "Domestic & foreign vehicles serviced",
                  "Digital inspections with photos & explanations",
                  "Warranty on parts and labor",
                  "Fleet maintenance programs available",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <ShieldCheck size={17} className="shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Stats />

      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Meet The Team"
                title={
                  <>
                    People Who Take{" "}
                    <span className="text-gradient-gold">Your Car Personally</span>
                  </>
                }
              />
              <Reveal delay={0.1}>
                <div className="space-y-5">
                  <div className="card-surface flex gap-5 rounded-2xl p-6">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent font-display text-lg font-bold text-background">
                      GH
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {business.owner}
                        <span className="ml-2 text-xs font-semibold uppercase tracking-widest text-accent">
                          Owner
                        </span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        A decade-plus of hands-on experience, and the honesty
                        that keeps customers coming back for years. Greg
                        explains every repair in plain English — no jargon, no
                        surprises.
                      </p>
                    </div>
                  </div>
                  <div className="card-surface flex gap-5 rounded-2xl p-6">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-dim font-display text-lg font-bold text-accent">
                      ST
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Scott
                        <span className="ml-2 text-xs font-semibold uppercase tracking-widest text-accent">
                          Senior Technician
                        </span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        Praised by name in our reviews for professional,
                        friendly service — from wheel bearings and brakes to
                        complex electrical and engine work.
                      </p>
                    </div>
                  </div>
                  <div className="card-surface flex gap-5 rounded-2xl p-6">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-dim font-display text-lg font-bold text-accent">
                      TEAM
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        The Service Team
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        Certified technicians who service every make and model
                        — domestic, Asian, and European — with factory-grade
                        equipment and attention to detail.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-line">
                <MapEmbed className="aspect-[4/3] w-full" />
              </div>
              <div className="glass mt-4 flex flex-col gap-3 rounded-2xl border border-line p-6">
                <p className="text-sm font-semibold text-foreground">{fullAddress}</p>
                <p className="text-sm text-muted">Mon–Fri · 8:00 AM – 5:00 PM</p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="sm">
                    <a
                      href={business.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={telHref(business.phone)}>
                      <Phone size={15} className="text-accent" />
                      {formatPhone(business.phone)}
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <WhyUs />

      <Section className="pt-0">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-bold sm:text-4xl">
              Ready To Experience The Difference?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild size="lg">
              <Link href="/booking">
                Book Your Appointment
                <ArrowRight size={18} />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
