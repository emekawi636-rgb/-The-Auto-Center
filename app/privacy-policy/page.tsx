import type { Metadata } from "next";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { business, fullAddress } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${business.name} in Indianapolis, IN.`,
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Privacy Policy" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section className="pt-36 md:pt-44">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
              <p className="mt-3 text-sm text-muted">
                Last updated: July 2026
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="prose-invert mt-10 space-y-6 leading-relaxed text-muted">
                <p>
                  {business.name} (“we,” “us,” or “our”) operates the website at{" "}
                  {business.siteUrl}. This page informs you of our policies
                  regarding the collection, use, and disclosure of personal
                  information we receive from users of the site.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Information We Collect
                </h2>
                <p>
                  When you use our contact or booking forms, we collect the
                  information you provide — including your name, phone number,
                  email address, and vehicle details. We also collect basic
                  analytics data (such as pages visited and browser type) to
                  improve our website.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  How We Use Your Information
                </h2>
                <ul className="list-disc space-y-2 pl-6">
                  <li>To respond to your inquiries and schedule appointments.</li>
                  <li>To provide automotive services you request.</li>
                  <li>To improve our website and customer experience.</li>
                  <li>To send service reminders and promotions (only if you opt in).</li>
                </ul>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Information Sharing
                </h2>
                <p>
                  We do not sell, trade, or rent your personal information to
                  third parties. We may share information with service
                  providers who assist us in operating our website, and we may
                  disclose information when required by law.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Cookies
                </h2>
                <p>
                  Our website may use cookies to enhance your browsing
                  experience. You can instruct your browser to refuse all
                  cookies or to indicate when a cookie is being sent.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Data Security
                </h2>
                <p>
                  We take reasonable measures to protect the information you
                  provide against unauthorized access, alteration, or
                  disclosure.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Third-Party Links
                </h2>
                <p>
                  Our website may contain links to third-party sites such as
                  Google Maps and Facebook. We are not responsible for the
                  privacy practices of those sites and encourage you to review
                  their policies.
                </p>

                <h2 className="pt-4 font-display text-xl font-bold text-foreground">
                  Contact Us
                </h2>
                <p>
                  If you have questions about this Privacy Policy, contact us
                  at {business.phoneDisplay} or visit us at {fullAddress}.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
