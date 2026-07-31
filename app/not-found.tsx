import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Container, Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";

export default function NotFound() {
  return (
    <Section className="flex min-h-svh items-center pt-32">
      <Container className="flex flex-col items-center text-center">
        <p className="font-display text-8xl font-bold text-gradient-gold">404</p>
        <h1 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
          This Page Took A Wrong Turn
        </h1>
        <p className="mt-4 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on the
          road.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              Back To Home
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
      </Container>
    </Section>
  );
}
