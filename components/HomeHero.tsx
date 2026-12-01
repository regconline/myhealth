"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarCheck, Hospital, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { images, site, whatsappLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="cross-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_65%)]" aria-hidden />
      <div className="container-x relative grid items-center gap-14 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-2 shadow-card"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            Medical Centre &amp; Clinic · Pietermaritzburg
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 text-[42px] font-extrabold leading-[1.04] sm:text-6xl lg:text-[68px]"
          >
            Your Health.
            <br />
            <span className="text-orange">Our Priority.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-4 font-display text-xl font-semibold text-green-ink sm:text-2xl"
          >
            Comprehensive Care You Can Trust.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
            className="mt-5 max-w-xl text-lg leading-8 text-ink-2"
          >
            MyHealth Medical Centre &amp; Clinic is a doctor-led practice in central Pietermaritzburg offering general and family
            medicine, advanced generalist internal medicine, an IV Drip Lounge and emergency medical assistance — under the care of{" "}
            {site.doctor.name} and {site.gp.name}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/book-now" className="btn-primary !px-7 !py-3.5 text-[15px]">
              <CalendarCheck className="h-4.5 w-4.5" aria-hidden /> Book an Appointment
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline !px-7 !py-3.5 text-[15px]">
              <WhatsAppIcon className="h-4.5 w-4.5 text-[#1faa53]" /> WhatsApp Us
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 grid gap-4 border-t border-line pt-8 text-sm text-ink-2 sm:grid-cols-3"
          >
            <li className="flex items-start gap-2.5">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" aria-hidden />
              <span>
                MP {site.doctor.mp}
                <br />
                PR {site.doctor.pr}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Hospital className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" aria-hidden />
              <span>Admitting rights at major private hospitals</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-ink" aria-hidden />
              <span>A division of Impilo Yami Medical Group</span>
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-[2rem] bg-green/25" aria-hidden />
          <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-[2rem] bg-orange/20" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] shadow-lift">
            <Image
              src={images.hero}
              alt="Healthcare professional discussing treatment options with a patient in a modern clinic"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="absolute -left-4 top-10 hidden max-w-[230px] rounded-2xl bg-white p-4 shadow-lift sm:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Led by</p>
            <p className="mt-1 font-display text-base font-bold">{site.doctor.name}</p>
            <p className="mt-0.5 text-xs leading-5 text-ink-2">Advanced Generalist Internist &amp; Family Practitioner</p>
          </motion.div>

          <motion.a
            href={`tel:${site.phones[0].tel}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease }}
            className="absolute -right-3 bottom-10 flex items-center gap-3 rounded-2xl bg-ink p-4 pr-5 text-white shadow-lift transition hover:bg-black sm:-right-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange">
              <Phone className="h-5 w-5" aria-hidden />
            </span>
            <span>
              <span className="block text-xs text-white/60">Call the practice</span>
              <span className="block font-display font-bold">{site.phones[0].display}</span>
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
