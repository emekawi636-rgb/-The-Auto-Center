import type { Metadata } from "next";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Stars } from "@/components/stars";
import { Button } from "@/components/ui/button";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials",
  description: `Read real Google reviews from Indianapolis drivers. ${business.name} is rated ${business.rating} stars from ${business.reviewCount}+ reviews.`,
};

export default function TestimonialsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Testimonials" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Testimonials"
        title={
          <>
            What Drivers Are <span className="text-gradient-gold">Saying</span>
          </>
        }
        subtitle={`Rated ${business.rating} out of 5 from ${business.reviewCount}+ Google reviews. Here's why Indianapolis trusts us with their vehicles.`}
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Review Summary"
            title={
              <>
                {business.rating} / 5 Across{" "}
                <span className="text-gradient-gold">{business.reviewCount} Reviews</span>
              </>
            }
          />
          <Reveal>
            <div className="mx-auto mb-14 flex max-w-md flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent-dim p-8 text-center">
              <div className="flex items-center gap-4">
                <p className="font-display text-6xl font-bold text-gradient-gold">
                  {business.rating}
                </p>
                <div className="flex flex-col gap-1.5">
                  <Stars rating={business.rating} size={22} />
                  <p className="text-sm text-muted">Google Reviews</p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <a
                  href={business.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read All Reviews on Google
                  <ArrowUpRight size={15} />
                </a>
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.07}>
                <figure className="card-surface relative flex h-full flex-col rounded-2xl p-7">
                  <Quote
                    size={40}
                    className="absolute right-6 top-6 text-accent/15"
                    strokeWidth={1.2}
                  />
                  <Stars rating={t.rating} />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-display text-xs font-bold text-background">
                      {t.initials}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-foreground">
                        {t.name}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-muted">
                        <Star size={11} className="fill-accent text-accent" />
                        Verified Google Review · {t.service}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
