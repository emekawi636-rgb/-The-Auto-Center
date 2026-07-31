"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, Phone, ShieldCheck, Star } from "lucide-react";
import { business } from "@/lib/data";
import { formatPhone, telHref } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const trustChips = [
  "Certified Technicians",
  "All Makes & Models",
  "Same-Day Service",
  "Honest Estimates",
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
        0.2
      );
      tl.fromTo(
        "[data-hero-chip]",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
        0.7
      );

      gsap.to("[data-hero-bg]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -12,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div data-hero-bg className="absolute inset-0 -z-10 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2400"
          alt="Professional auto repair garage at The Auto Center"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="grain absolute inset-0" />
      </div>

      <div data-hero-content className="container-x pt-28 pb-24 md:pt-40">
        <div className="max-w-3xl">
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <Badge variant="glass">
              <Star size={12} className="fill-accent text-accent" />
              {business.rating} Rated · {business.reviewCount} Google Reviews
            </Badge>
            <Badge variant="accent">Indianapolis, IN</Badge>
          </div>

          <h1
            data-hero-fade
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Precision Auto
            <br />
            <span className="text-gradient-gold">Repair & Tire</span>
            <br />
            Service, Done Right.
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            Honest, expert care for every make and model at the{" "}
            {business.neighborhood} landmark shop on Southeastern Ave. Fair
            prices, factory-grade diagnostics, and repairs you can trust — the
            first time.
          </p>

          <div
            data-hero-fade
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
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

          <div
            data-hero-chip
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {trustChips.map((chip) => (
              <span
                key={chip}
                className="flex items-center gap-2 text-sm font-medium text-muted"
              >
                <ShieldCheck size={16} className="text-accent" />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
