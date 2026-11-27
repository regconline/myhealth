"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, FlaskConical, RotateCcw, User } from "lucide-react";

const visitTypes = [
  "General consultation",
  "Chronic medication review",
  "IV Drip Lounge assessment",
  "Internal medicine assessment",
];
const slots = ["08:30", "09:15", "10:00", "11:30", "13:45", "14:30", "15:15"];

// Entirely fictional details — the demo never asks for or stores real information.
const demoPatient = {
  name: "Demo Patient (fictional)",
  dob: "01 January 1990",
  phone: "000 000 0000",
  email: "demo.patient@example.com",
  medicalAid: "Example Medical Scheme — DEMO-0000",
};

function nextWeekdays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
  }
  return out;
}

export function BookingDemo({ portalUrl }: { portalUrl: string }) {
  const [step, setStep] = useState(0);
  const [visit, setVisit] = useState(visitTypes[0]);
  const days = useMemo(() => nextWeekdays(5), []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(slots[2]);

  const steps = ["Visit type", "Date & time", "Patient details", "Confirmation"];
  const dateLabel = days[day]?.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="overflow-hidden rounded-[2rem] border-2 border-dashed border-orange/50 bg-white">
      <div className="flex items-center gap-3 bg-orange px-5 py-3 text-sm font-semibold text-white">
        <FlaskConical className="h-4 w-4 shrink-0" aria-hidden />
        DEMONSTRATION ONLY — no real appointment is made and no information is stored or sent.
      </div>

      <div className="p-6 sm:p-8">
        <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Demo progress">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-col gap-2">
              <span className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-green" : "bg-line"}`} />
              <span className={`hidden text-xs font-medium sm:block ${i === step ? "text-ink" : "text-muted"}`}>{s}</span>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="min-h-[300px]"
          >
            {step === 0 && (
              <fieldset>
                <legend className="font-display text-xl font-bold">1. Choose a visit type</legend>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {visitTypes.map((v) => (
                    <label
                      key={v}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                        visit === v ? "border-green-ink bg-green-soft" : "border-line hover:border-ink/30"
                      }`}
                    >
                      <input type="radio" name="visit" value={v} checked={visit === v} onChange={() => setVisit(v)} className="accent-[#3f8a1f]" />
                      <span className="text-[15px] font-medium">{v}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h3 className="font-display text-xl font-bold">2. Pick a date and time</h3>
                <p className="mt-1 text-sm text-muted">Sample availability for illustration only.</p>
                <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
                  {days.map((d, i) => (
                    <button
                      key={d.toISOString()}
                      type="button"
                      onClick={() => setDay(i)}
                      className={`flex min-w-[76px] flex-col items-center rounded-2xl border px-3 py-3 transition ${
                        day === i ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30"
                      }`}
                    >
                      <span className="text-xs uppercase">{d.toLocaleDateString("en-ZA", { weekday: "short" })}</span>
                      <span className="font-display text-xl font-bold">{d.getDate()}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                        slot === s ? "border-orange bg-orange text-white" : "border-line hover:border-ink/30"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-display text-xl font-bold">3. Patient details</h3>
                <p className="mt-1 text-sm text-muted">
                  In Navitas, existing patients log in and new patients register securely. This demo uses fictional details only.
                </p>
                <dl className="mt-5 divide-y divide-line rounded-2xl border border-line">
                  {Object.entries({
                    "Full name": demoPatient.name,
                    "Date of birth": demoPatient.dob,
                    "Contact number": demoPatient.phone,
                    Email: demoPatient.email,
                    "Medical aid": demoPatient.medicalAid,
                  }).map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-sm text-muted">{k}</dt>
                      <dd className="text-[15px] font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {step === 3 && (
              <div className="text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-green-ink" aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-bold">Demo booking summary</h3>
                <div className="mx-auto mt-5 max-w-md space-y-2 rounded-2xl bg-paper p-5 text-left text-[15px]">
                  <p className="flex items-center gap-2"><User className="h-4 w-4 text-muted" aria-hidden /> {demoPatient.name}</p>
                  <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-muted" aria-hidden /> {dateLabel} at {slot}</p>
                  <p className="pl-6 text-ink-2">{visit} with Dr. Mehmood Badat</p>
                  <p className="pl-6 text-xs text-muted">Reference: DEMO-ONLY — not a real booking</p>
                </div>
                <p className="mx-auto mt-5 max-w-md text-sm text-ink-2">
                  This was a demonstration. To make a real appointment, use the Navitas patient portal or call the practice.
                </p>
                <a href={portalUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                  Go to the real Navitas portal <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
          {step > 0 && step < 3 ? (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="btn-outline">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
          ) : step === 3 ? (
            <button type="button" onClick={() => setStep(0)} className="btn-outline">
              <RotateCcw className="h-4 w-4" aria-hidden /> Restart demo
            </button>
          ) : (
            <span />
          )}
          {step < 3 && (
            <button type="button" onClick={() => setStep((s) => s + 1)} className="btn-dark">
              {step === 2 ? "Confirm (demo)" : "Continue"} <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
