import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { FacebookIcon } from "@/components/social-icons";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { MapEmbed } from "@/components/map";
import { Button } from "@/components/ui/button";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business, fullAddress } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us — Indianapolis Auto Repair & Tire Shop",
  description: `Contact ${business.name} in Indianapolis, IN. Call ${business.phoneDisplay}, email us, or stop by ${business.address.street}. Open Monday–Friday 8 AM–5 PM.`,
};

const infoCards = [
  {
    icon: Phone,
    title: "Call Us",
    lines: [formatPhone(business.phone)],
    href: telHref(business.phone),
    action: "Call now",
  },
  {
    icon: Mail,
    title: "Email",
    lines: [business.email],
    href: `mailto:${business.email}`,
    action: "Send email",
  },
  {
    icon: MapPin,
    title: "Visit",
    lines: [fullAddress],
    href: business.mapsDirectionsUrl,
    action: "Get directions",
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Monday – Friday: 8 AM – 5 PM", "Saturday – Sunday: Closed"],
  },
];

export default function ContactPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Contact" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s Get Your Vehicle <span className="text-gradient-gold">Back On The Road</span>
          </>
        }
        subtitle="Call, email, or stop by — we'd love to help. Walk-ins welcome Monday through Friday."
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={i * 0.06}>
                  <div className="card-surface flex h-full flex-col rounded-2xl p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-dim text-accent">
                      <Icon size={21} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {card.title}
                    </h3>
                    <div className="mt-2 flex-1 space-y-1">
                      {card.lines.map((line) => (
                        <p key={line} className="text-sm text-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                    {card.href && card.action && (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                      >
                        <Navigation size={14} />
                        {card.action}
                      </a>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="card-surface h-full rounded-2xl p-6 md:p-8">
                <h2 className="font-display text-2xl font-bold">Send A Message</h2>
                <p className="mt-2 text-sm text-muted">
                  We usually reply within one business day.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col gap-5">
                <div className="relative min-h-[20rem] flex-1 overflow-hidden rounded-2xl border border-line">
                  <MapEmbed className="absolute inset-0" />
                </div>
                <div className="card-surface flex flex-col gap-3 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-dim text-accent">
                      <FacebookIcon width={20} height={20} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold">Follow Us</p>
                      <p className="text-xs text-muted">
                        Photos, updates & reviews on Facebook
                      </p>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={business.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Facebook
                    </a>
                  </Button>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent-dim p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-background">
                    <MessageCircle size={20} />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold">
                      Prefer To Talk?
                    </p>
                    <p className="text-xs text-muted">
                      Call us Monday–Friday, 8 AM – 5 PM.
                    </p>
                  </div>
                  <Button asChild size="sm" className="ml-auto">
                    <a href={telHref(business.phone)}>
                      <Phone size={14} />
                      {formatPhone(business.phone)}
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
