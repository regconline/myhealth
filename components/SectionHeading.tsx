import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal
      className={`mb-12 flex flex-col gap-6 ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <span className={`eyebrow ${dark ? "!text-green" : ""}`}>{eyebrow}</span>
        <h2 className={`mt-4 text-3xl font-extrabold leading-tight md:text-[42px] md:leading-[1.1] ${dark ? "!text-white" : ""}`}>
          {title}
        </h2>
        {intro && <p className={`mt-4 text-lg leading-8 ${dark ? "text-white/70" : "text-ink-2"}`}>{intro}</p>}
      </div>
      {action}
    </Reveal>
  );
}
