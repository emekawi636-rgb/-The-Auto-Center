import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
} from "@/components/schema";
import { services, business } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} in Indianapolis, IN`,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.name} | ${business.name}`,
      description: service.short,
      images: [{ url: service.image, alt: service.alt }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.name },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <PageHero
        eyebrow={service.popular ? "Popular Service" : "Service"}
        title={service.name}
        subtitle={service.short}
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Reveal>
                <div className="overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={1200}
                    height={800}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">
                  About This Service
                </h2>
                <p className="mt-4 leading-relaxed text-muted md:text-lg">
                  {service.description}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">
                  What&apos;s Included
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm text-foreground"
                    >
                      <CircleCheck size={17} className="shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-2">
              <Reveal delay={0.1}>
                <div className="card-surface sticky top-28 rounded-2xl p-7">
                  <h3 className="font-display text-lg font-bold">
                    Ready To Book This Service?
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Get a clear estimate and a time slot that works for you.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Button asChild size="lg" className="w-full">
                      <Link href={`/booking?service=${service.slug}`}>
                        Book Appointment
                        <ArrowRight size={17} />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="w-full">
                      <a href={telHref(business.phone)}>
                        <Phone size={17} className="text-accent" />
                        {formatPhone(business.phone)}
                      </a>
                    </Button>
                  </div>
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Business Hours
                    </p>
                    <p className="mt-2 text-sm text-foreground">
                      Monâ€“Fri Â· 8:00 AM â€“ 5:00 PM
                    </p>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface pt-20">
        <div className="absolute inset-x-0 top-0 h-px bg-line" />
        <Container>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Our Process
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-background/40 p-6">
                  <p className="font-display text-3xl font-bold text-accent/40">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 font-display text-base font-bold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Reveal>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Common Questions
                </h2>
              </Reveal>
              <Accordion type="single" collapsible className="mt-6">
                {service.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger>{f.question}</AccordionTrigger>
                    <AccordionContent>{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="lg:col-span-2">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-accent/30 bg-accent-dim p-7">
                  <h3 className="font-display text-xl font-bold">
                    Not Sure What You Need?
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Bring it in or give us a call. We&apos;ll diagnose the issue
                    honestly and explain your options â€” no pressure.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button asChild size="sm">
                      <a href={telHref(business.phone)}>
                        <Phone size={15} /> {formatPhone(business.phone)}
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <Reveal>
            <h2 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold sm:text-3xl">
              Related Services
              <span className="hidden h-px flex-1 bg-line sm:block" />
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.slug} delay={i * 0.06}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group card-surface flex h-full flex-col rounded-2xl p-6 transition-all hover:border-accent/50 hover:-translate-y-1"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-dim text-accent transition-all group-hover:bg-accent group-hover:text-background">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-foreground">
                      {s.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      Learn More
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
