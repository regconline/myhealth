import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BlogBrowser } from "@/components/BlogBrowser";

export const metadata: Metadata = {
  title: "Health Articles",
  description:
    "Educational health articles from MyHealth Medical Centre, Pietermaritzburg — blood pressure, diabetes, emergencies, IV therapy, travel health and preventive care.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Health library"
        title="Health articles & practical guidance"
        intro="General, educational health information. Articles do not replace a consultation — please speak to your doctor about your own situation."
        crumbs={[{ href: "/", label: "Home" }, { label: "Health Articles" }]}
      />
      <section className="py-16 md:py-20">
        <div className="container-x">
          <BlogBrowser />
        </div>
      </section>
    </>
  );
}
