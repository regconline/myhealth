import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CalendarCheck, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="cross-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" aria-hidden />
      <div className="container-x relative flex flex-col items-center text-center">
        <Image src="/images/myhealth-icon.png" alt="" width={96} height={98} />
        <p className="mt-8 font-display text-7xl font-extrabold text-orange md:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">This page could not be found</h1>
        <p className="mt-4 max-w-md text-lg text-ink-2">
          The page may have moved or the link may be incorrect. Try one of the pages below, or contact the practice.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-dark">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </Link>
          <Link href="/book-now" className="btn-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden /> Book now
          </Link>
          <a href={`tel:${site.phones[0].tel}`} className="btn-outline">
            <Phone className="h-4 w-4" aria-hidden /> {site.phones[0].display}
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="text-muted underline-offset-4 hover:text-ink hover:underline">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
