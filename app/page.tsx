import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  Hospital,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Siren,
  Stethoscope,
  UserRoundCheck,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { DoctorPhoto, GpPhoto } from "@/components/DoctorPhoto";
import { PostCard } from "@/components/PostCard";
import { ContactForm } from "@/components/ContactForm";
import { ContactDetails, MapEmbed } from "@/components/ContactPanel";
import { serviceIcons, WhatsAppIcon } from "@/components/Icons";
import { directionsUrl, images, site, whatsappLink } from "@/lib/site";
import { featuredSlugs, services } from "@/lib/services";
import { posts } from "@/lib/posts";

export default function HomePage() {
  const featured = featuredSlugs.map((s) => services.find((x) => x.slug === s)!);

  return (
    <>
      <HomeHero />

      {/* Quick access */}
      <section aria-label="Quick contact options" className="border-y border-line bg-paper">
        <div className="container-x grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            { href: `tel:${site.phones[0].tel}`, Icon: Phone, title: "Call the practice", text: site.phones[0].display, ext: false },
            { href: whatsappLink(), Icon: MessageCircle, title: "WhatsApp", text: site.whatsapp.display, ext: true },
            { href: "/book-now", Icon: CalendarCheck, title: "Book online", text: "Navitas patient portal", ext: false },
            { href: directionsUrl, Icon: Navigation, title: "Find us", text: "Hoosen Haffajee St, PMB", ext: true },
          ].map(({ href, Icon, title, text, ext }) => (
            <a
              key={title}
              href={href}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 px-1 py-4 sm:px-6 sm:py-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-orange shadow-card transition group-hover:bg-orange group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">{title}</span>
                <span className="block font-display text-[15px] font-bold">{text}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image src={images.clinic} alt="Clean, modern clinic consultation room" fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 right-6 w-56 rounded-2xl bg-white p-5 shadow-lift">
              <p className="font-display text-sm font-bold">A division of</p>
              <p className="mt-1 text-sm leading-6 text-ink-2">{site.group}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">About the practice</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-[42px] md:leading-[1.1]">
              Personal, doctor-led care in the heart of Pietermaritzburg
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-2">
              MyHealth Medical Centre &amp; Clinic brings everyday family medicine and more advanced medical care together under one
              roof. Patients are seen by a doctor who takes the time to listen, explains things clearly and stays involved — from
              the first consultation through to hospital admission when it is needed.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["General & family medicine", "Advanced internal medicine", "IV Drip Lounge", "Emergency assistance"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[15px] font-medium">
                  <CheckCircle2 className="h-5 w-5 text-green-ink" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-dark mt-9">
              More about MyHealth <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Doctor */}
      <section className="bg-paper py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <DoctorPhoto className="mx-auto max-w-[420px] shadow-lift" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Meet our doctors</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[42px]">{site.doctor.name}</h2>
            <p className="mt-3 font-display text-lg font-semibold text-orange-ink">
              Advanced Generalist Internist · Family Practitioner
            </p>
            <p className="mt-5 text-lg leading-8 text-ink-2">
              Dr. Badat leads MyHealth Medical Centre, combining the continuity of family practice with the broader assessment of an
              advanced generalist internist. With admitting rights at major private hospitals, he can continue to oversee your care
              if you need to be admitted.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { k: "MP Number", v: site.doctor.mp },
                { k: "PR Number", v: site.doctor.pr },
                { k: "Hospital access", v: "Admitting rights" },
              ].map((d) => (
                <div key={d.k} className="rounded-2xl border border-line bg-white p-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{d.k}</dt>
                  <dd className="mt-1.5 font-display text-lg font-bold">{d.v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about#doctor" className="mt-8 inline-flex items-center gap-2 font-semibold text-ink hover:text-orange-ink">
              View full profile <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="container-x mt-20 grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.1} className="order-2 lg:order-1">
            <h2 className="text-3xl font-extrabold md:text-[42px]">{site.gp.name}</h2>
            <p className="mt-3 font-display text-lg font-semibold text-orange-ink">{site.gp.title}</p>
            <p className="mt-5 text-lg leading-8 text-ink-2">
              Dr. Mahdoo is a general practitioner at MyHealth Medical Centre, seeing patients alongside Dr. Badat for everyday
              consultations, check-ups and ongoing care. He has experience with the South African Department of Health.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { k: "Qualification", v: "Bachelor of Medicine & Surgery" },
                { k: "University", v: "Shandong University" },
                { k: "Experience", v: "SA Department of Health" },
              ].map((d) => (
                <div key={d.k} className="rounded-2xl border border-line bg-white p-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{d.k}</dt>
                  <dd className="mt-1.5 font-display text-[15px] font-bold leading-snug">{d.v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about#dr-mahdoo" className="mt-8 inline-flex items-center gap-2 font-semibold text-ink hover:text-orange-ink">
              View full profile <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <GpPhoto className="mx-auto max-w-[420px] shadow-lift" />
          </Reveal>
        </div>
      </section>

      {/* Featured services */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our services"
            title={<>Comprehensive care,<br className="hidden md:block" /> from everyday to critical</>}
            intro="From routine consultations to emergency coordination and overseas care assistance."
            action={
              <Link href="/services" className="btn-outline shrink-0">
                All services <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              return (
                <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
                    </div>
                    <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-orange shadow-card">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold leading-snug">{s.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-7 text-ink-2">{s.short}</p>
                      <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-orange-ink">
                        Learn more <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* IV Drip Lounge */}
      <section className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-orange-soft">
          <div className="grid items-stretch lg:grid-cols-2">
            <Reveal className="relative min-h-[320px] lg:min-h-[560px]">
              <Image src={images.iv} alt="Patient receiving intravenous therapy with a pulse oximeter" fill sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <span className="eyebrow !text-orange-ink">IV Drip Lounge &amp; Wellness</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-[42px] md:leading-[1.1]">
                A calm space for doctor-assessed IV therapy
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink-2">
                Our IV Drip Lounge offers intravenous fluid and wellness therapy in a comfortable, supervised setting. Every patient
                is assessed by a doctor first, so therapy is only given when it is suitable and safe for you.
              </p>
              <ul className="mt-7 space-y-3">
                {["Medical assessment before every drip", "Administered and monitored by clinical staff", "Relaxed lounge seating", "Honest advice on suitability and alternatives"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] font-medium">
                    <span className="h-2 w-2 rounded-full bg-orange" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact?subject=IV%20Drip%20Lounge%20%26%20Wellness%20Therapy" className="btn-primary">
                  Enquire about IV therapy
                </Link>
                <Link href="/services#iv-drip-lounge" className="btn-outline">
                  Learn more
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange/25 blur-3xl" aria-hidden />
            <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-green/15 blur-3xl" aria-hidden />
            <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <Reveal>
                <span className="eyebrow !text-green">Emergency &amp; medical assistance</span>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight !text-white md:text-[42px] md:leading-[1.1]">
                  When it&apos;s urgent, every minute matters
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
                  MyHealth provides emergency medical assistance, advanced trauma and critical care support, ICU life support
                  coordination and access to advanced ambulance and aero-medical services.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Emergency assistance", "Ambulance & aero-medical", "Trauma & critical care", "ICU life support"].map((t) => (
                    <span key={t} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/85">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.1} className="space-y-4">
                <div className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <Siren className="h-6 w-6 text-orange" aria-hidden />
                    <p className="font-display text-lg font-bold">Life-threatening emergency?</p>
                  </div>
                  <p className="mt-2 text-sm text-white/70">Call an ambulance immediately.</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <a href="tel:10177" className="btn-primary">Call 10177</a>
                    <a href="tel:112" className="btn border border-white/20 text-white hover:bg-white/10">Call 112</a>
                  </div>
                </div>
                <div className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <p className="font-display text-lg font-bold">Contact the practice</p>
                  <ul className="mt-3 space-y-2">
                    {site.phones.map((p) => (
                      <li key={p.tel}>
                        <a href={`tel:${p.tel}`} className="flex items-center gap-2.5 text-white/85 hover:text-white">
                          <Phone className="h-4 w-4 text-green" aria-hidden /> {p.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Why MyHealth" title="Care that stays with you" intro="What patients can expect when they choose MyHealth Medical Centre & Clinic." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: Stethoscope, t: "Doctor-led care", d: "Two doctors — Dr. Badat and Dr. Mahdoo — who get to know you and your history." },
              { Icon: Hospital, t: "Hospital continuity", d: "Admitting rights at major private hospitals mean your doctor stays involved if you are admitted." },
              { Icon: UserRoundCheck, t: "Broad expertise", d: "Family medicine and advanced generalist internal medicine in one practice." },
              { Icon: HeartHandshake, t: "Clear communication", d: "Findings and options are explained in plain language so you can make informed decisions." },
              { Icon: Clock3, t: "Easy to reach", d: "Phone, WhatsApp, email and Navitas online booking — whichever suits you." },
              { Icon: MapPin, t: "Central location", d: "On Hoosen Haffajee and Strannack Streets in central Pietermaritzburg." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.08}>
                <div className="card h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i % 2 ? "bg-orange-soft text-orange-ink" : "bg-green-soft text-green-ink"}`}>
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-ink-2">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Health articles"
            title="Latest from our health library"
            intro="Practical, general health information to help you stay informed."
            action={
              <Link href="/blog" className="btn-outline shrink-0">
                View all articles <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry + contact */}
      <section id="enquire" className="bg-paper py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Get in touch" title="Send us an enquiry" intro="Complete the form and the practice will respond during operating hours. For urgent matters, please call." />
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal className="card p-6 sm:p-10">
              <ContactForm />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-6">
              <div className="card p-6 sm:p-8">
                <ContactDetails />
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-8">
            <MapEmbed className="h-[380px]" />
          </Reveal>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <Link href="/book-now" className="btn-primary">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book an appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
