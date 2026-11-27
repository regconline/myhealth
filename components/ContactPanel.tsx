import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { directionsUrl, fullAddress, mapEmbedUrl, site, whatsappLink } from "@/lib/site";

export function HoursList({ dark = false }: { dark?: boolean }) {
  return (
    <div>
      <ul className="space-y-2">
        {site.hours.map((h) => (
          <li key={h.days} className={`flex justify-between gap-4 text-[15px] ${dark ? "text-white/80" : "text-ink-2"}`}>
            <span>{h.days}</span>
            <span className={`font-medium ${dark ? "text-white" : "text-ink"}`}>{h.time}</span>
          </li>
        ))}
      </ul>
      {!site.hoursConfirmed && (
        <p className={`mt-3 text-xs ${dark ? "text-white/50" : "text-muted"}`}>
          Hours subject to confirmation — please call ahead, especially on public holidays.
        </p>
      )}
    </div>
  );
}

export function ContactDetails() {
  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-green-soft text-green-ink">
          <MapPin className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-muted">Address</p>
          <p className="mt-1 text-[15px] leading-6">{fullAddress}</p>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-ink hover:underline">
            <Navigation className="h-3.5 w-3.5" aria-hidden /> Get directions
          </a>
        </div>
      </div>
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-soft text-orange-ink">
          <Phone className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-muted">Telephone</p>
          <ul className="mt-1 space-y-1">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="text-[15px] font-medium hover:text-orange-ink">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e8f8ee] text-[#178a43]">
          <WhatsAppIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-muted">WhatsApp</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1 block text-[15px] font-medium hover:text-[#178a43]">
            {site.whatsapp.display}
          </a>
        </div>
      </div>
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-green-soft text-green-ink">
          <Mail className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-muted">Email</p>
          <ul className="mt-1 space-y-1">
            {site.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="break-all text-[15px] font-medium hover:text-green-ink">
                  {e}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-paper text-ink">
          <Clock className="h-5 w-5" aria-hidden />
        </span>
        <div className="flex-1">
          <p className="mb-2 text-sm font-semibold text-muted">Operating hours</p>
          <HoursList />
        </div>
      </div>
    </div>
  );
}

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-line bg-paper ${className}`}>
      <iframe
        title="Map showing MyHealth Medical Centre, 219 Hoosen Haffajee Street, Pietermaritzburg"
        src={mapEmbedUrl}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary absolute bottom-4 left-4 shadow-lift"
      >
        <Navigation className="h-4 w-4" aria-hidden /> Get Directions
      </a>
    </div>
  );
}
