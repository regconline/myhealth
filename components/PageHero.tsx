import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs: { href?: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="cross-pattern absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green/15 blur-3xl" aria-hidden />
      <div className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-orange/10 blur-3xl" aria-hidden />
      <div className="container-x relative py-16 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.href ? (
                  <Link href={c.href} className="hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
              </li>
            ))}
          </ol>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] md:text-5xl lg:text-[56px]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
