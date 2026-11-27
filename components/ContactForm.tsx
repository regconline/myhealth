"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

type Errors = Partial<Record<"name" | "phone" | "email" | "subject" | "message" | "consent", string>>;

const subjects = [
  "General enquiry",
  "Appointment enquiry",
  ...services.map((s) => s.title),
  "Navitas portal / booking help",
  "Other",
];

export function ContactForm({ defaultSubject = "", compact = false }: { defaultSubject?: string; compact?: boolean }) {
  if (!subjects.includes(defaultSubject)) defaultSubject = "";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "").trim();
    if (name.length < 2) e.name = "Please enter your full name.";
    if (!/^(\+?27|0)\d{9}$/.test(phone)) e.phone = "Please enter a valid South African number, e.g. 072 853 8585.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email address.";
    if (!subject) e.subject = "Please choose a subject.";
    if (message.length < 10) e.message = "Please tell us a little more (at least 10 characters).";
    if (!data.get("consent")) e.consent = "Please confirm that you agree to the privacy notice.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // bot trap
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.formEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: data.get("name"),
          Phone: data.get("phone"),
          Email: data.get("email"),
          Subject: data.get("subject"),
          Message: data.get("message"),
          "Privacy consent": "Yes",
          _subject: `Website enquiry: ${data.get("subject")}`,
          _replyto: data.get("email"),
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error("send failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-green/40 bg-green-soft p-8">
        <CheckCircle2 className="h-10 w-10 text-green-ink" aria-hidden />
        <h3 className="text-2xl font-bold">Thank you — your enquiry has been sent.</h3>
        <p className="text-ink-2">
          The practice will get back to you as soon as possible during operating hours. For urgent matters please call{" "}
          <a className="font-semibold underline" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-orange-ink">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Patient enquiry form">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Full name *</label>
          <input id="name" name="name" autoComplete="name" className="field" placeholder="Your full name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Contact number *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" placeholder="e.g. 072 853 8585" {...aria("phone")} />
          {err("phone")}
        </div>
      </div>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email address *</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">Enquiry subject *</label>
          <select id="subject" name="subject" defaultValue={defaultSubject} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23151515%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10" {...aria("subject")}>
            <option value="" disabled>Select a subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {err("subject")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message *</label>
        <textarea id="message" name="message" rows={compact ? 4 : 5} className="field resize-y" placeholder="How can we help? Please don't include detailed medical history here." {...aria("message")} />
        {err("message")}
        <p className="mt-1.5 text-xs text-muted">
          For your privacy, please do not share detailed medical history, results or ID numbers through this form.
        </p>
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-ink-2">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-[#3f8a1f]" {...aria("consent")} />
          <span>
            I consent to MyHealth Medical Centre processing the information above to respond to my enquiry, as described in the{" "}
            <Link href="/privacy" className="font-medium text-ink underline underline-offset-2">privacy notice</Link>. *
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-xl border border-orange/40 bg-orange-soft p-4 text-sm text-ink">
          <AlertCircle className="h-5 w-5 shrink-0 text-orange-ink" aria-hidden />
          <p>
            Sorry, your enquiry could not be sent right now. Please try again, call{" "}
            <a className="font-semibold underline" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a> or{" "}
            <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
          </p>
        </div>
      )}

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden /> Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
