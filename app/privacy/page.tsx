import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice (POPIA)",
  description: "How MyHealth Medical Centre & Clinic collects and protects personal information submitted through this website, in line with POPIA.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Website privacy notice"
        intro="How we handle personal information submitted through this website, in line with the Protection of Personal Information Act (POPIA)."
        crumbs={[{ href: "/", label: "Home" }, { label: "Privacy Notice" }]}
      />
      <section className="py-16">
        <div className="container-x prose-article max-w-3xl">
          <h2>Who we are</h2>
          <p>
            {site.name} is a division of {site.group}, located at {site.address.line1}, {site.address.city}. For privacy queries,
            email <a className="underline" href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>.
          </p>
          <h2>What we collect</h2>
          <p>
            When you use the enquiry form we collect your name, contact number, email address, enquiry subject and message. We do not
            ask for medical history, test results or identity numbers through the website, and we ask that you do not include them.
          </p>
          <h2>Why we collect it</h2>
          <p>We use this information only to respond to your enquiry and, where relevant, to help you arrange an appointment.</p>
          <h2>How it is processed</h2>
          <ul>
            <li>Form submissions are delivered to the practice by email through a third-party form service (FormSubmit).</li>
            <li>The website itself does not store enquiries in a database.</li>
            <li>Appointments and patient records are managed in the Navitas practice management system, which has its own privacy terms.</li>
            <li>WhatsApp conversations are subject to WhatsApp&apos;s terms and privacy policy.</li>
            <li>The map on the contact page is provided by Google Maps.</li>
          </ul>
          <h2>Your rights</h2>
          <p>
            Under POPIA you may ask to access, correct or delete personal information we hold about you, and you may object to its
            processing. You may also lodge a complaint with the Information Regulator of South Africa.
          </p>
          <h2>Medical information</h2>
          <p>
            Clinical information is collected and kept confidential during consultations in accordance with HPCSA ethical rules and
            applicable law — not through this website.
          </p>
        </div>
      </section>
    </>
  );
}
