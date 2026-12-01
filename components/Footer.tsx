import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from "./Icons";
import { directionsUrl, fullAddress, nav, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  const socials = [
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-ink text-white/75">
      <div className="h-1 w-full bg-[linear-gradient(90deg,#78D64B_0_50%,#F36B21_50%_100%)]" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="dark" width={190} />
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-white/50">A division of {site.group}</p>
          <p className="mt-5 max-w-sm text-[15px] leading-7">
            Comprehensive general, family and internal medicine in Pietermaritzburg, led by {site.doctor.name} with {site.gp.name}.
          </p>
          <p className="mt-4 text-sm text-white/60">
            MP No: {site.doctor.mp} &nbsp;|&nbsp; PR No: {site.doctor.pr}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#1faa53]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${site.emails[0]}`}
              aria-label="Email the practice"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-orange"
            >
              <Mail className="h-4 w-4" />
            </a>
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-green hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Explore</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {[...nav, { href: "/book-now", label: "Book Now" }, { href: "/privacy", label: "Privacy Notice" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-green">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {services.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition hover:text-green">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-green" aria-hidden />
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {fullAddress}
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p.tel} className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-orange" aria-hidden />
                <a href={`tel:${p.tel}`} className="hover:text-white">
                  {p.display}
                </a>
              </li>
            ))}
            {site.emails.map((e) => (
              <li key={e} className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-green" aria-hidden />
                <a href={`mailto:${e}`} className="break-all hover:text-white">
                  {e}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. A division of {site.group}.</p>
          <p>Information on this website is general and does not replace a consultation. In an emergency call 10177 or 112.</p>
        </div>
      </div>
    </footer>
  );
}
