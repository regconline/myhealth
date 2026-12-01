import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MessageCircle, Phone, Eye, GraduationCap, HeartHandshake, Hospital, ShieldCheck, Target, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { DoctorPhoto, GpPhoto } from "@/components/DoctorPhoto";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Our Doctors",
  description:
    "About MyHealth Medical Centre & Clinic, a division of Impilo Yami Medical Group in Pietermaritzburg, led by Dr Mehmood Badat (Advanced Generalist Internist and Family Practitioner) with general practitioner Dr Aman Mahdoo.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A practice built on trust, continuity and care"
        intro="MyHealth Medical Centre & Clinic is a doctor-led practice in Pietermaritzburg and a division of Impilo Yami Medical Group (Pty) Ltd."
        crumbs={[{ href: "/", label: "Home" }, { label: "About Us" }]}
      />

      {/* Background */}
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Our background</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-[40px]">Comprehensive care, close to home</h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-ink-2">
              <p>
                MyHealth Medical Centre &amp; Clinic was established to give patients in Pietermaritzburg access to a wide range of
                medical care through one trusted practice — from everyday family medicine to the assessment of complex conditions and
                coordination of emergency and critical care.
              </p>
              <p>
                Led by {site.doctor.name}, together with general practitioner {site.gp.name}, the practice serves individuals and families from its rooms on the corner of Hoosen
                Haffajee and Strannack Streets, and supports patients through hospital admission, transfer and recovery when needed.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image src={images.talk} alt="Doctor and patient in conversation in a modern clinic" fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Group */}
      <section className="pb-24">
        <div className="container-x">
          <Reveal className="grid gap-8 rounded-[2rem] border border-line bg-paper p-8 sm:p-12 md:grid-cols-[auto_1fr] md:items-center">
            <Image src="/images/myhealth-logo-full.png" alt="MyHealth — a division of Impilo Yami Medical Group (Pty) Ltd" width={340} height={76} style={{ height: "auto" }} />
            <div>
              <h2 className="text-2xl font-extrabold">Part of Impilo Yami Medical Group</h2>
              <p className="mt-3 text-[17px] leading-8 text-ink-2">
                MyHealth is a division of Impilo Yami Medical Group (Pty) Ltd. <em>Impilo yami</em> means &ldquo;my health&rdquo; in
                isiZulu — a reminder that each patient&apos;s health is personal, and that care should be centred on the person
                receiving it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / vision / philosophy */}
      <section className="bg-paper py-24">
        <div className="container-x">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <span className="eyebrow">What guides us</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[42px]">Philosophy, mission &amp; vision</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { Icon: Compass, t: "Our philosophy", d: "Good medicine starts with listening. We take time to understand each patient, explain options honestly and make decisions together." },
              { Icon: Target, t: "Our mission", d: "To provide accessible, comprehensive and ethical medical care — from everyday health needs to urgent and complex conditions — with dignity and respect." },
              { Icon: Eye, t: "Our vision", d: "To be a trusted healthcare home for families in Pietermaritzburg and KwaZulu-Natal, where patients feel known, informed and well cared for." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="card h-full p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-soft text-green-ink">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{t}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-ink-2">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patient-centred */}
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={images.checkup} alt="Doctor examining a patient with a stethoscope" fill sizes="(min-width:1024px) 540px, 92vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Patient-centred approach</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[40px]">Our commitment to you</h2>
            <ul className="mt-8 space-y-6">
              {[
                { Icon: HeartHandshake, t: "Respect and dignity", d: "Every patient is treated courteously, with their privacy and choices respected." },
                { Icon: Users, t: "Continuity of care", d: "Seeing the same practice over time means better-informed decisions and fewer repeated tests." },
                { Icon: ShieldCheck, t: "Confidentiality", d: "Personal and medical information is handled in line with POPIA and professional ethical rules." },
                { Icon: Hospital, t: "Support beyond the rooms", d: "If you need hospital care, transfer or care abroad, the practice helps coordinate it." },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-soft text-orange-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{t}</h3>
                    <p className="mt-1 text-[15px] leading-7 text-ink-2">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Meet our doctor */}
      <section id="doctor" className="scroll-mt-24 bg-ink py-24 text-white">
        <div className="container-x">
          <Reveal className="mb-14 max-w-2xl">
            <span className="eyebrow !text-green">Meet our doctors</span>
            <h2 className="mt-4 text-3xl font-extrabold !text-white md:text-[46px]">{site.doctor.name}</h2>
            <p className="mt-3 font-display text-lg font-semibold text-orange">Advanced Generalist Internist · Family Practitioner</p>
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <Reveal>
              <DoctorPhoto className="mx-auto max-w-[420px]" />
            </Reveal>
            <Reveal delay={0.1} className="space-y-8">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold !text-white">
                  <span className="h-2 w-2 rounded-full bg-green" /> Biography
                </h3>
                <p className="mt-3 text-[17px] leading-8 text-white/75">
                  {site.doctor.name} is the lead doctor at MyHealth Medical Centre &amp; Clinic. As an Advanced Generalist Internist and
                  Family Practitioner, he cares for patients of all ages and assesses adults with complex or multi-system medical
                  conditions. He holds admitting rights at major private hospitals, allowing him to remain involved in his
                  patients&apos; care when hospital admission is required.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { k: "MP Number (HPCSA)", v: site.doctor.mp },
                  { k: "PR Number (Practice)", v: site.doctor.pr },
                ].map((d) => (
                  <div key={d.k} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{d.k}</p>
                    <p className="mt-1.5 font-display text-2xl font-bold">{d.v}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold !text-white">
                  <span className="h-2 w-2 rounded-full bg-orange" /> Professional information
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Advanced Generalist Internist",
                    "Family Practitioner",
                    "Admitting rights at major private hospitals",
                    "OMCA South Africa — Overseas Medical Care Assistance",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[16px] text-white/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" /> {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-dashed border-white/20 p-5">
                <h3 className="flex items-center gap-2 text-base font-bold !text-white">
                  <GraduationCap className="h-5 w-5 text-green" aria-hidden /> Qualifications &amp; experience
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-white/65">
                  Dr. Badat&apos;s qualifications are registered with the Health Professions Council of South Africa (HPCSA) and can be
                  verified on the HPCSA public register using MP number {site.doctor.mp}.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/book-now" className="btn-primary">
                  Book with Dr. Badat
                </Link>
                <Link href="/services" className="btn border border-white/20 text-white hover:bg-white/10">
                  View services <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      {/* Dr Aman Mahdoo */}
      <section id="dr-mahdoo" className="scroll-mt-24 bg-paper py-24">
        <div className="container-x">
          <Reveal className="mb-14 max-w-2xl">
            <span className="eyebrow">General practitioner</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[46px]">{site.gp.name}</h2>
            <p className="mt-3 font-display text-lg font-semibold text-orange-ink">{site.gp.title} · Pietermaritzburg</p>
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal delay={0.1} className="order-2 space-y-8 lg:order-1">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <span className="h-2 w-2 rounded-full bg-green" /> Biography
                </h3>
                <p className="mt-3 text-[17px] leading-8 text-ink-2">
                  {site.gp.name} is a general practitioner at MyHealth Medical Centre &amp; Clinic, part of Impilo Yami Medical
                  Group. He works alongside {site.doctor.name}, providing general consultations, check-ups and ongoing primary care
                  for patients in Pietermaritzburg. He has experience with the South African Department of Health.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { k: "Qualification", v: "Bachelor of Medicine and Surgery" },
                  { k: "University", v: "Shandong University (2014–2020)" },
                ].map((d) => (
                  <div key={d.k} className="rounded-2xl border border-line bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{d.k}</p>
                    <p className="mt-1.5 font-display text-lg font-bold">{d.v}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <span className="h-2 w-2 rounded-full bg-orange" /> Professional information
                </h3>
                <ul className="mt-4 space-y-3">
                  {["General Practitioner", site.gp.experience, "Practises at MyHealth Medical Centre, Pietermaritzburg"].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[16px] text-ink-2">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" /> {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/book-now" className="btn-primary">
                  Book with Dr. Mahdoo
                </Link>
                <a href={`tel:${site.gp.phone.tel}`} className="btn-outline">
                  <Phone className="h-4 w-4" aria-hidden /> {site.gp.phone.display}
                </a>
                <a
                  href={`https://wa.me/${site.gp.whatsapp.number}?text=${encodeURIComponent("Hello Dr. Mahdoo, I would like to make an enquiry at MyHealth Medical Centre.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {site.gp.whatsapp.display}
                </a>
              </div>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <GpPhoto className="mx-auto max-w-[420px] shadow-lift" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
