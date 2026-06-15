import type { Metadata, Viewport } from "next";
import { Inter, Anton } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ben Barber — Barbier indépendant",
    template: "%s · Ben Barber",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "barbier",
    "coiffeur homme",
    "dégradé",
    "barbe",
    "coupe homme",
    "Ben Barber",
    "barber shop",
    "Paris",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: site.url,
    siteName: site.name,
    title: "Ben Barber — Barbier indépendant",
    description: site.description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Le barbershop de Ben Barber",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Barber — Barbier indépendant",
    description: site.description,
    images: ["/images/hero.jpg"],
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
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: site.name,
  description: site.description,
  image: `${site.url}/images/hero.jpg`,
  url: site.url,
  telephone: site.phone,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.town,
    postalCode: site.address.postalCode,
    addressRegion: "Normandie",
    addressCountry: "FR",
  },
  sameAs: [site.instagram],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${anton.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
