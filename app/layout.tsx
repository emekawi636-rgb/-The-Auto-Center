import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { business } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/preloader";
import { JsonLd, autoRepairSchema } from "@/components/schema";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const description = `${business.name} is a top-rated auto repair & tire shop in Indianapolis, IN. ${business.rating}-star rated with ${business.reviewCount} Google reviews. Honest estimates, certified technicians, and service for all makes & models. Call ${business.phoneDisplay}.`;

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} | Auto Repair & Tire Service in Indianapolis, IN`,
    template: `%s | ${business.name} — Indianapolis Auto Repair`,
  },
  description,
  keywords: [
    "auto repair Indianapolis",
    "tire shop Indianapolis",
    "tire service Indianapolis IN",
    "brake repair Indianapolis",
    "engine diagnostics Indianapolis",
    "oil change Indianapolis",
    "wheel alignment Indianapolis",
    "auto repair near me",
    "mechanic Five Points Indianapolis",
    "car repair Southeastern Ave",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: business.siteUrl,
    siteName: business.name,
    title: `${business.name} | Auto Repair & Tire Service in Indianapolis, IN`,
    description,
    images: [
      {
        url: "/logo.jpg",
        width: 800,
        height: 800,
        alt: `${business.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${business.name} | Auto Repair & Tire Service in Indianapolis`,
    description,
    images: ["/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  category: "automotive",
};

export const viewport: Viewport = {
  themeColor: "#060606",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sora.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-background font-sans text-foreground antialiased">
        <JsonLd data={autoRepairSchema()} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: business.name,
            description,
            telephone: `+1${business.phone}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: business.address.street,
              addressLocality: business.address.city,
              addressRegion: business.address.region,
              postalCode: business.address.postalCode,
              addressCountry: business.address.country,
            },
          }}
        />
        <Preloader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
