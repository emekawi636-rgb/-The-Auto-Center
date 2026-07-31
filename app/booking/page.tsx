import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { BookingForm } from "@/components/booking-form";
import { JsonLd, breadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Book An Appointment — Schedule Your Auto Service",
  description:
    "Book your auto repair or tire service appointment online at The Auto Center in Indianapolis, IN. Fast scheduling, honest estimates, same-day service on most repairs.",
};

export default function BookingPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Book Appointment" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Book Online"
        title={
          <>
            Schedule Your <span className="text-gradient-gold">Appointment</span>
          </>
        }
        subtitle="Choose your service, pick a time, and we'll take care of the rest. Need it sooner? Call us for same-day availability."
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <Reveal>
            <div className="card-surface mx-auto max-w-3xl rounded-3xl p-6 md:p-10">
              <BookingForm />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
