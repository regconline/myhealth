import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { MotionProvider } from "@/components/Reveal";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MyHealth Medical Centre & Clinic | Doctor in Pietermaritzburg | Dr Mehmood Badat",
    template: "%s | MyHealth Medical Centre Pietermaritzburg",
  },
  description: site.description,
  keywords: [
    "doctor in Pietermaritzburg",
    "general practitioner Pietermaritzburg",
    "GP Pietermaritzburg",
    "MyHealth Medical Centre",
    "Dr Mehmood Badat",
    "Dr Aman Mahdoo",
    "medical clinic Pietermaritzburg",
    "IV drip Pietermaritzburg",
    "family doctor KwaZulu-Natal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: site.url,
    siteName: site.name,
    title: "MyHealth Medical Centre & Clinic — Pietermaritzburg",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${site.url}/#clinic`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/myhealth-logo.png`,
  image: `${site.url}/opengraph-image.png`,
  description: site.description,
  parentOrganization: { "@type": "Organization", name: site.group },
  telephone: site.phones[0].tel,
  email: site.emails[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressRegion: site.address.province,
    addressCountry: site.address.countryCode,
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  areaServed: ["Pietermaritzburg", "KwaZulu-Natal"],
  medicalSpecialty: ["PrimaryCare", "InternalMedicine", "Emergency"],
  employee: [
    { "@type": "Physician", name: site.doctor.name, description: site.doctor.titles.join(". ") },
    { "@type": "Physician", name: site.gp.name, description: `${site.gp.title}. ${site.gp.qualification}.` },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}
