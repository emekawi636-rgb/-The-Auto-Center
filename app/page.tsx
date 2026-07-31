import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Stats } from "@/components/stats";
import { ServicesGrid } from "@/components/services-grid";
import { WhyUs } from "@/components/why-us";
import { Gallery } from "@/components/gallery";
import { BeforeAfter } from "@/components/before-after";
import { Testimonials } from "@/components/testimonials";
import { CtaBand } from "@/components/cta-band";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { Container, Section, SectionHeading } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { business, fullAddress } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />

      <ServicesGrid limit={6} />

      <Section className="bg-surface">
        <div className="absolute inset-x-0 top-0 h-px bg-line" />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-line">
                <Image
                  src="https://images.unsplash.com/photo-1610092708835-af669294f3f3?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="The Auto Center technicians working in the Indianapolis shop"
                  width={1400}
                  height={1000}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              <div className="glass absolute -bottom-6 -right-4 max-w-xs rounded-2xl border border-line p-5 md:-right-8">
                <p className="font-display text-3xl font-bold text-gradient-gold">
                  4.9â˜…
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Rated by {business.reviewCount}+ Indianapolis drivers on
                  Google
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Badge variant="accent">About The Shop</Badge>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                A Landmark Shop. <span className="text-gradient-gold">Honest</span>{" "}
                Since Day One.
              </h2>
              <p className="mt-5 leading-relaxed text-muted md:text-lg">
                Located in the historic H.A. Waterman building in the Five
                Points neighborhood, {business.name} has earned a reputation for
                honesty, quality work, and fair prices â€” whether you drive a
                domestic truck or a foreign sedan.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Certified, experienced technicians",
                  "Factory-grade diagnostic equipment",
                  "Warranty on parts & labor",
                  "Fast turnaround â€” many same-day",
                  "Transparent, itemized estimates",
                  "Community trusted since day one",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <CircleCheck size={17} className="shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/about">
                    Our Story
                    <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={telHref(business.phone)}>
                    <Phone size={18} className="text-accent" />
                    {formatPhone(business.phone)}
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <WhyUs />

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Our Work"
            title={
              <>
                Real Repairs. <span className="text-gradient-gold">Real Results.</span>
              </>
            }
            subtitle="A look at the craftsmanship that earned us a 4.9-star reputation across Indianapolis."
          />
          <Gallery compact />
          <div className="mt-12 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/gallery">
                View Full Gallery
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface">
        <div className="absolute inset-x-0 top-0 h-px bg-line" />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Before & After"
                title={
                  <>
                    See The <span className="text-gradient-gold">Difference</span>
                  </>
                }
                subtitle="Drag the slider to see the quality of work that goes into every brake, tire, and repair service at The Auto Center."
              />
              <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
                <Badge variant="glass">
                  <BadgeCheck size={13} className="text-accent" />
                  Quality Parts
                </Badge>
                <Badge variant="glass">
                  <CircleCheck size={13} className="text-accent" />
                  Warranty Backed
                </Badge>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <BeforeAfter />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Testimonials />

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Book Online"
            title={
              <>
                Schedule Your <span className="text-gradient-gold">Appointment</span>
              </>
            }
            subtitle="Tell us what you need and we'll confirm your time slot. Walk-ins are always welcome too."
          />
          <div className="grid gap-8 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <div className="card-surface h-full rounded-2xl p-6 md:p-8">
                <BookingForm />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-2">
              <div className="flex h-full flex-col gap-5">
                <div className="card-surface flex-1 rounded-2xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-dim text-accent">
                    <Clock size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">
                    Business Hours
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-muted">
                    <div className="flex justify-between">
                      <span>Monday â€“ Friday</span>
                      <span className="font-semibold text-foreground">8 AM â€“ 5 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-muted">Closed</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-muted">Closed</span>
                    </div>
                  </div>
                </div>
                <div className="card-surface rounded-2xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-dim text-accent">
                    <MapPin size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">Find Us</h3>
                  <p className="mt-2 text-sm text-muted">{fullAddress}</p>
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <a
                      href={business.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                      <ArrowRight size={15} />
                    </a>
                  </Button>
                </div>
                <div className="rounded-2xl border border-accent/30 bg-accent-dim p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-background">
                    <Phone size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">
                    In A Hurry?
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Call us for a quick quote or same-day availability.
                  </p>
                  <Button asChild size="sm" className="mt-4">
                    <a href={telHref(business.phone)}>
                      <Phone size={15} /> {formatPhone(business.phone)}
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
