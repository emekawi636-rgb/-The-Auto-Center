import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/section";
import { Gallery } from "@/components/gallery";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery — Our Work & Workshop",
  description: `Browse completed repairs, tire & wheel services, diagnostics, and workshop photos from ${business.name} in Indianapolis, IN.`,
};

export default function GalleryPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Gallery" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Our Work Speaks <span className="text-gradient-gold">For Itself</span>
          </>
        }
        subtitle="A look inside the shop and at the repairs that earned us a 4.9-star reputation across Indianapolis."
        crumbs={crumbs}
      />
      <Section className="pt-0">
        <Container>
          <Gallery />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
