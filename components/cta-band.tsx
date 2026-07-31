import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { business } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,210,31,0.14),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <Container className="flex flex-col items-center gap-8 text-center">
        <Reveal>
          <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-accent">
            Book Your Appointment Today
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Your Vehicle Deserves <span className="text-gradient-gold">Honest, Expert Care</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted md:text-lg">
            Same-day service on most repairs. Schedule online or give us a call
            — we&apos;ll take great care of you and your vehicle.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/booking">
                Book Appointment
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
      </Container>
    </section>
  );
}
