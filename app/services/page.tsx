import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CheckCircle2, Info, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { serviceIcons, WhatsAppIcon } from "@/components/Icons";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical Services",
  description:
    "Services at MyHealth Medical Centre, Pietermaritzburg: general consultations, family medicine, IV Drip Lounge, advanced generalist internal medicine, emergency assistance, ambulance & aero-medical, trauma, ICU life support and OMCA South Africa.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "MedicalProcedure", name: s.title, description: s.short, url: `${site.url}/services#${s.slug}` },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Our services"
        title="Medical care for every stage — from check-ups to critical care"
        intro="Explore the services offered at MyHealth Medical Centre & Clinic. If you are unsure which service you need, call or WhatsApp the practice and we will guide you."
        crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
      />

      {/* Overview grid */}
      <section className="py-20">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.slug} delay={(i % 5) * 0.05}>
                <a
                  href={`#${s.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-green/50 hover:shadow-lift"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-soft text-green-ink transition group-hover:bg-green group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-bold text-line group-hover:text-orange">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-4 font-display text-[15px] font-bold leading-snug">{s.title}</span>
                  <ArrowDown className="mt-auto h-4 w-4 pt-0 text-muted transition group-hover:translate-y-0.5 group-hover:text-orange" aria-hidden />
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Detail sections */}
      <div className="pb-16">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          const flip = i % 2 === 1;
          return (
            <section key={s.slug} id={s.slug} className={`scroll-mt-24 py-16 ${flip ? "bg-paper" : ""}`} aria-labelledby={`${s.slug}-title`}>
              <div className="container-x grid items-center gap-12 lg:grid-cols-2">
                <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                    <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
                  </div>
                  <span className="absolute -bottom-5 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange text-white shadow-lift">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                </Reveal>
                <Reveal delay={0.08}>
                  <span className="font-display text-sm font-bold text-orange-ink">Service {String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${s.slug}-title`} className="mt-2 text-3xl font-extrabold leading-tight md:text-[36px]">
                    {s.title}
                  </h2>
                  {s.body.map((p) => (
                    <p key={p.slice(0, 20)} className="mt-4 text-[17px] leading-8 text-ink-2">
                      {p}
                    </p>
                  ))}
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[15px] leading-6">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" aria-hidden /> {pt}
                      </li>
                    ))}
                  </ul>
                  {s.note && (
                    <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-orange-soft p-4 text-sm leading-6 text-ink">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-ink" aria-hidden /> {s.note}
                    </p>
                  )}
                  <div className="mt-8 flex flex-wrap gap-3">
                    {s.slug === "emergency-assistance" ? (
                      <a href={`tel:${site.phones[0].tel}`} className="btn-primary">
                        <Phone className="h-4 w-4" aria-hidden /> {s.cta}
                      </a>
                    ) : (
                      <Link href={`/contact?subject=${encodeURIComponent(s.title)}#form`} className="btn-primary">
                        {s.cta}
                      </Link>
                    )}
                    <a
                      href={whatsappLink(`Hello MyHealth Medical Centre, I would like to enquire about ${s.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#1faa53]" /> WhatsApp enquiry
                    </a>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="pb-24">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ink p-8 text-white sm:p-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold !text-white md:text-3xl">Not sure which service you need?</h2>
              <p className="mt-2 text-white/70">Speak to the practice — we will point you in the right direction.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${site.phones[0].tel}`} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden /> {site.phones[0].display}
              </a>
              <Link href="/book-now" className="btn border border-white/20 text-white hover:bg-white/10">
                Book online
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
