"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { FacebookIcon } from "@/components/social-icons";
import { business, services } from "@/lib/data";
import { telHref, formatPhone, cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [dropOpen, setDropOpen] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => {
    setOpen(false);
    setDropOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "hidden border-b border-line bg-background/90 backdrop-blur transition-colors lg:block",
          scrolled && "opacity-0 -translate-y-full"
        )}
      >
        <div className="container-x flex h-10 items-center justify-between text-xs text-muted">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-accent" />
              Mon–Fri 8:00 AM – 5:00 PM
            </span>
            <span className="hidden items-center gap-1.5 md:flex">
              <MapPin size={13} className="text-accent" />
              {business.address.street}, {business.address.city}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <Star size={13} className="fill-accent text-accent" />
              {business.rating} · {business.reviewCount} Google reviews
            </span>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Auto Center on Facebook"
              className="transition-colors hover:text-accent"
            >
              <FacebookIcon width={13} height={13} />
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Main navigation"
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "glass border-b border-line"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.dropdown ? (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDropOpen(true)}
                  onMouseLeave={() => setDropOpen(false)}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground",
                      isActive(item.href) && "text-accent"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform",
                        dropOpen && "rotate-180"
                      )}
                    />
                  </Link>
                  <AnimatePresence>
                    {dropOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2"
                      >
                        <div className="card-surface rounded-2xl p-2 shadow-2xl">
                          {services.slice(0, 8).map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={closeMenu}
                              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-accent-dim hover:text-accent"
                            >
                              {s.name}
                              <ArrowUpRight size={14} />
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={closeMenu}
                            className="mt-1 flex items-center justify-center rounded-xl bg-accent-dim px-3 py-2.5 text-sm font-semibold text-accent"
                          >
                            View All Services
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground",
                      isActive(item.href) && "text-accent"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={telHref(business.phone)}
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Phone size={14} className="text-accent" />
              {formatPhone(business.phone)}
            </a>
            <Button asChild size="sm" className="h-10 px-5">
              <Link href="/booking">Book Appointment</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telHref(business.phone)}
              aria-label={`Call ${business.name} at ${formatPhone(business.phone)}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-accent"
            >
              <Phone size={16} />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line"
            >
              <span className="h-px w-4 bg-foreground" />
              <span className="h-px w-4 bg-foreground" />
              <span className="h-px w-3 bg-foreground" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,22rem)] flex-col overflow-y-auto border-l border-line bg-surface p-6 lg:hidden"
              initial={{ x: reduce ? 0 : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: reduce ? 0 : "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between">
                <Logo showText={false} />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-accent"
                >
                  ✕
                </button>
              </div>

              <ul className="mt-8 flex flex-col gap-1">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg font-semibold text-foreground transition-colors hover:bg-accent-dim hover:text-accent",
                        isActive(item.href) && "text-accent"
                      )}
                    >
                      {item.label}
                      <ArrowUpRight size={18} />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-6">
                <Badge variant="glass" className="mb-3">
                  <Star size={12} className="fill-accent text-accent" />
                  {business.rating} · {business.reviewCount} Google Reviews
                </Badge>
                <div className="flex flex-col gap-2.5 text-sm text-muted">
                  <span className="flex items-center gap-2">
                    <Clock size={15} className="text-accent" /> Mon–Fri · 8 AM – 5 PM
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={15} className="text-accent" />{" "}
                    {business.address.street}, {business.address.city}
                  </span>
                </div>
                <Button asChild size="lg" className="mt-6 w-full">
                  <Link href="/booking" onClick={closeMenu}>
                    Book Appointment
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="mt-3 w-full">
                  <a href={telHref(business.phone)}>
                    <Phone size={16} className="text-accent" />
                    {formatPhone(business.phone)}
                  </a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
