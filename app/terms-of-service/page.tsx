import type { Metadata } from "next";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business, fullAddress } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${business.name} in Indianapolis, IN.`,
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Terms of Service" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section className="pt-36 md:pt-44">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h1 className="font-display text-4xl font-bold">Terms of Service</h1>
              <p className="mt-3 text-sm text-muted">
                Last updated: July 2026
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-10 space-y-6 leading-relaxed text-muted">
                <p>
                  By accessing the website at {business.siteUrl}, you agree to
                  be bound by these Terms of Service. If you disagree with any
                  part of these terms, please do not use our website.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Use of the Website
                </h2>
                <p>
                  The content on this website is provided for general
                  information and to help you book our automotive services. You
                  may not use the site in any way that violates applicable law
                  or infringes on the rights of others.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Appointments & Estimates
                </h2>
                <p>
                  Submitting an appointment request through this website does
                  not constitute a confirmed booking until we contact you to
                  confirm. Estimates provided are subject to final inspection
                  of your vehicle. We will never perform work without your
                  approval.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Warranties
                </h2>
                <p>
                  We stand behind our work with warranties on parts and labor
                  where applicable. Specific warranty terms will be explained
                  at the time of service. This website is provided on an
                  “as is” and “as available” basis without warranties of any
                  kind.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Intellectual Property
                </h2>
                <p>
                  All content on this website — including text, graphics, logos,
                  and code — is the property of {business.name} and may not be
                  reproduced without written permission.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Limitation of Liability
                </h2>
                <p>
                  To the fullest extent permitted by law, {business.name} shall
                  not be liable for any indirect, incidental, or consequential
                  damages arising from your use of this website.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Changes to These Terms
                </h2>
                <p>
                  We may update these Terms of Service from time to time. Any
                  changes will be posted on this page.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Contact
                </h2>
                <p>
                  Questions about these terms? Call {business.phoneDisplay} or
                  visit {fullAddress}.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
