import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Container, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd, breadcrumbSchema } from "@/components/schema";
import { blogPosts, business } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: post.image, alt: post.alt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section className="pt-36 md:pt-44">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </Link>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Badge variant="accent">{post.category}</Badge>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <CalendarDays size={13} className="text-accent" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <Clock size={13} className="text-accent" />
                  {post.readingTime}
                </span>
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                <Image
                  src={post.image}
                  alt={post.alt}
                  width={1200}
                  height={675}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="mt-10 space-y-8">
                <p className="text-lg leading-relaxed text-foreground">
                  {post.excerpt}
                </p>
                {post.sections.map((section) => (
                  <div key={section.heading}>
                    {section.heading && (
                      <h2 className="mb-3 font-display text-xl font-bold text-foreground sm:text-2xl">
                        {section.heading}
                      </h2>
                    )}
                    <p className="leading-relaxed text-muted">{section.body}</p>
                  </div>
                ))}
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent-dim p-8 text-center">
                <h2 className="font-display text-xl font-bold">
                  Need A Professional Opinion?
                </h2>
                <p className="max-w-md text-sm text-muted">
                  Bring your vehicle to {business.name} — we&apos;ll diagnose it
                  honestly and explain your options.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button asChild size="sm">
                    <Link href="/booking">Book Appointment</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mx-auto mt-20 max-w-3xl">
            <Reveal>
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
                More Articles
                <span className="hidden h-px flex-1 bg-line sm:block" />
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group card-surface flex h-full flex-col rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-accent/50"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                      <Image
                        src={p.image}
                        alt={p.alt}
                        width={400}
                        height={225}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-4 flex-1 font-display text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                      {p.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      Read
                      <ArrowRight size={13} />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
