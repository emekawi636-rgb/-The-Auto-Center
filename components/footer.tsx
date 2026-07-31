import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { FacebookIcon } from "@/components/social-icons";
import { business, services } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Stars } from "@/components/stars";
import { Container } from "@/components/section";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Book Appointment", href: "/booking" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-surface">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Trusted auto repair & tire service in Indianapolis, IN. Honest
              estimates, certified technicians, and quality workmanship for
              every make and model — domestic or foreign.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Stars rating={business.rating} />
              <span className="text-sm text-muted">
                <strong className="text-foreground">{business.rating}</strong> ·{" "}
                {business.reviewCount} Google reviews
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Auto Center on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-all hover:border-accent hover:text-accent"
              >
                <FacebookIcon width={16} height={16} />
              </a>
              <a
                href={business.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to The Auto Center"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-all hover:border-accent hover:text-accent"
              >
                <MapPin size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  View All Services
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-muted">
              <li>
                <a
                  href={telHref(business.phone)}
                  className="flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Phone size={15} className="shrink-0 text-accent" />
                  {formatPhone(business.phone)}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.region}{" "}
                  {business.address.postalCode}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={15} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  Monday – Friday: 8:00 AM – 5:00 PM
                  <br />
                  Saturday – Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted md:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <a
              href={business.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {business.name}
            </a>{" "}
            · {business.address.street}, {business.address.city},{" "}
            {business.address.region} {business.address.postalCode}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
