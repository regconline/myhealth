import Image from "next/image";
import { site } from "@/lib/site";

// Shows the doctor's photograph once `site.doctor.photo` is set; until then an
// elegant branded portrait frame is displayed (no stock photo of another person).
export function DoctorPhoto({ className = "" }: { className?: string }) {
  const photo = site.doctor.photo;
  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper ${className}`}>
      {photo ? (
        <Image
          src={photo}
          alt={`${site.doctor.name}, ${site.doctor.titles[0]}`}
          fill
          sizes="(min-width: 1024px) 420px, 90vw"
          className="object-cover"
        />
      ) : (
        <div className="cross-pattern absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-green-soft via-white to-orange-soft text-center">
          <Image src="/images/myhealth-icon.png" alt="" width={120} height={122} className="opacity-90" />
          <p className="mt-6 font-display text-2xl font-bold text-ink">{site.doctor.name}</p>
          <p className="mt-1 text-sm text-muted">{site.doctor.titles[0]}</p>
        </div>
      )}
      <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-card backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Registration numbers</p>
        <p className="mt-1 font-display text-[15px] font-bold">
          MP {site.doctor.mp} <span className="mx-1.5 text-line">|</span> PR {site.doctor.pr}
        </p>
      </div>
    </div>
  );
}
