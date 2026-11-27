import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  KeyRound,
  Lock,
  LogIn,
  Phone,
  ShieldCheck,
  Smartphone,
  UserPlus,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BookingDemo } from "@/components/BookingDemo";
import { WhatsAppIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Now — Navitas Patient Portal",
  description:
    "Book an appointment at MyHealth Medical Centre, Pietermaritzburg, through the secure Navitas patient portal, or call +27 33 387 3999.",
  alternates: { canonical: "/book-now" },
};

export default function BookNowPage() {
  const { portalUrl, registerUrl } = site.navitas;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <PageHero
        eyebrow="Book now"
        title="Book your appointment online"
        intro="MyHealth uses the Navitas patient management system. Bookings and patient records are handled securely inside Navitas — this website never stores your medical information."
        crumbs={[{ href: "/", label: "Home" }, { label: "Book Now" }]}
      />

      {/* Navitas portal */}
      <section className="py-20">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white sm:p-12 lg:p-14">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-green/20 blur-3xl" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-green">
                  <Lock className="h-3.5 w-3.5" aria-hidden /> Secure · Navitas patient portal
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight !text-white md:text-[44px] md:leading-[1.08]">
                  Book, manage and access your appointments in Navitas
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">
                  Select an option below. You will be taken to the official Navitas environment in a new tab, where you can book
                  and manage appointments securely.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={portalUrl} {...ext} className="btn-primary !px-7 !py-4 text-[15px]">
                    <CalendarCheck className="h-5 w-5" aria-hidden /> Book an Appointment
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                  <a href={`tel:${site.phones[0].tel}`} className="btn border border-white/20 !px-7 !py-4 text-[15px] text-white hover:bg-white/10">
                    <Phone className="h-4 w-4" aria-hidden /> Prefer to call?
                  </a>
                </div>
              </div>
              <div className="grid gap-3">
                {[
                  { Icon: CalendarCheck, t: "Appointment booking", d: "Choose a convenient time online.", href: portalUrl },
                  { Icon: LogIn, t: "Existing patient login", d: "Sign in to manage your bookings.", href: portalUrl },
                  {
                    Icon: UserPlus,
                    t: "New patient registration",
                    d: registerUrl ? "Register securely in Navitas." : "Register in Navitas, or contact us and we'll help.",
                    href: registerUrl || portalUrl,
                  },
                ].map(({ Icon, t, d, href }) => (
                  <a
                    key={t}
                    href={href}
                    {...ext}
                    className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.1] hover:ring-green/50"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green text-ink">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-base font-bold">{t}</span>
                      <span className="block text-sm text-white/60">{d}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-green" aria-hidden />
                  </a>
                ))}
                <p className="mt-1 text-xs text-white/45">Navitas is a third-party practice management platform. Links open in a new tab.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Instructions */}
      <section className="bg-paper py-20">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[40px]">Booking in four simple steps</h2>
          </Reveal>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: ArrowUpRight, t: "Open the portal", d: "Tap “Book an Appointment” to open the secure Navitas portal." },
              { Icon: KeyRound, t: "Log in or register", d: "Existing patients sign in. New patients complete registration." },
              { Icon: CalendarCheck, t: "Choose a time", d: "Select your visit type and an available date and time." },
              { Icon: Smartphone, t: "Get confirmation", d: "Navitas confirms your booking. Contact us if you need to change it." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.06}>
                <li className="card relative h-full p-7">
                  <span className="font-display text-5xl font-extrabold text-line">{i + 1}</span>
                  <span className="absolute right-6 top-7 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-soft text-orange-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-ink-2">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 flex flex-col gap-4 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-[15px] text-ink-2">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" aria-hidden />
              Having trouble with the portal? The practice can book for you by phone or WhatsApp.
            </p>
            <div className="flex shrink-0 gap-3">
              <a href={`tel:${site.phones[0].tel}`} className="btn-dark">
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a href={whatsappLink("Hello MyHealth Medical Centre, I would like to book an appointment.")} {...ext} className="btn-whatsapp">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Demo */}
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <span className="eyebrow">See the journey</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-[40px]">Try a demonstration booking</h2>
            <p className="mt-5 text-lg leading-8 text-ink-2">
              Not sure what to expect? Walk through a sample booking using fictional patient information. The demonstration is
              clearly separate from Navitas: it does not create a real appointment, does not create a patient record and does not
              send or store any data.
            </p>
            <p className="mt-5 text-[15px] leading-7 text-muted">
              All real patient information stays within Navitas. Please read our{" "}
              <Link href="/privacy" className="font-medium text-ink underline">privacy notice</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <BookingDemo portalUrl={portalUrl} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
