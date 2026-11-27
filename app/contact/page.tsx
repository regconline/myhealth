import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { ContactDetails, MapEmbed } from "@/components/ContactPanel";
import { WhatsAppIcon } from "@/components/Icons";
import { directionsUrl, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MyHealth Medical Centre & Clinic at 219 Hoosen Haffajee / Strannack Streets, Pietermaritzburg. Call +27 33 387 3999, WhatsApp +27 84 510 6786 or send an enquiry online.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ subject?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { subject = "" } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We're here to help"
        intro="Call, WhatsApp, email or send an enquiry below. For a life-threatening emergency, call 10177 or 112 immediately."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`tel:${site.phones[0].tel}`} className="btn-dark">
            <Phone className="h-4 w-4" aria-hidden /> Call {site.phones[0].display}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Navigation className="h-4 w-4" aria-hidden /> Get Directions
          </a>
          <Link href="/book-now" className="btn-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden /> Book Now
          </Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="card scroll-mt-28 p-6 sm:p-10" >
            <div id="form" className="scroll-mt-28" />
            <h2 className="text-2xl font-extrabold">Patient enquiry form</h2>
            <p className="mt-2 mb-8 text-ink-2">We aim to respond during operating hours. Fields marked * are required.</p>
            <ContactForm defaultSubject={subject} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-8">
              <ContactDetails />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <h2 className="mb-6 text-2xl font-extrabold">Find the practice</h2>
          <MapEmbed className="h-[460px]" />
          <p className="mt-4 text-sm text-muted">
            {site.address.line1}, {site.address.city}, {site.address.postalCode}, {site.address.province}.
          </p>
        </div>
      </section>
    </>
  );
}
