"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { nav, site, whatsappLink } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-ink text-[13px] text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-green" aria-hidden />
              {site.address.line1}, {site.address.city}
            </span>
            <span className="hidden items-center gap-2 lg:flex">
              <Clock className="h-3.5 w-3.5 text-green" aria-hidden />
              {site.hours[0].days}: {site.hours[0].time}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-orange" aria-hidden />
              {site.phones[0].display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
              <WhatsAppIcon className="h-3.5 w-3.5 text-green" />
              {site.whatsapp.display}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? "border-line bg-white/90 backdrop-blur-xl" : "border-transparent bg-white"
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="MyHealth Medical Centre — home" className="shrink-0">
            <span className="block w-[132px] sm:w-[168px] [&_img]:!w-full"><Logo width={168} /></span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                      isActive(item.href) ? "text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-green-soft"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phones[0].tel}`}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink/30 sm:flex lg:hidden xl:flex"
              aria-label={`Call ${site.phones[0].display}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <Link href="/book-now" className="btn-primary whitespace-nowrap !px-4 uppercase tracking-wide sm:!px-5">
              <CalendarCheck className="hidden h-4 w-4 sm:block" aria-hidden />
              <span>Book Now</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <nav aria-label="Mobile" className="container-x max-h-[calc(100dvh-76px)] overflow-y-auto py-4">
                <ul className="flex flex-col">
                  {[...nav, { href: "/book-now", label: "Book Now" }].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-line py-4 font-display text-lg font-semibold ${
                          isActive(item.href) ? "text-orange" : "text-ink"
                        }`}
                      >
                        {item.label}
                        <span className={`h-2 w-2 rounded-full ${isActive(item.href) ? "bg-orange" : "bg-line"}`} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-3 pb-2">
                  <a href={`tel:${site.phones[0].tel}`} className="btn-dark">
                    <Phone className="h-4 w-4" /> Call
                  </a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
