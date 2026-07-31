import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Badge } from "@/components/ui/badge";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { blogPosts, business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Auto Repair Tips & Advice Blog",
  description: `Car care tips, maintenance guides, and honest advice from the mechanics at ${business.name} in Indianapolis, IN.`,
};

export default function BlogPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Blog" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Car Care Tips From <span className="text-gradient-gold">Our Mechanics</span>
          </>
        }
        subtitle="Honest, practical advice to help you keep your vehicle running longer — and know when something actually needs fixing."
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-accent/50"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      width={800}
                      height={450}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4">
                      <Badge variant="glass">{post.category}</Badge>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={13} className="text-accent" />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-accent" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-3 flex-1 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      Read Article
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
