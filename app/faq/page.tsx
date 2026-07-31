import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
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
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/schema";
import { faqs, business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers to common questions about ${business.name}: services, hours, estimates, warranties, inspections, and more.`,
};

export default function FaqPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "FAQ" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions? <span className="text-gradient-gold">We&apos;ve Got Answers.</span>
          </>
        }
        subtitle="Everything you need to know about our services, hours, estimates, and warranties."
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <Accordion type="single" collapsible>
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger>{f.question}</AccordionTrigger>
                    <AccordionContent>{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-8 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-dim text-accent">
                  <MessageCircle size={22} />
                </span>
                <h2 className="font-display text-xl font-bold">
                  Still Have Questions?
                </h2>
                <p className="max-w-md text-sm text-muted">
                  Call us Monday–Friday, 8 AM to 5 PM — we&apos;re happy to help.
                </p>
                <Button asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
