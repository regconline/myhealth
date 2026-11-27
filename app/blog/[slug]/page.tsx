import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, CalendarCheck, Clock } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { WhatsAppIcon } from "@/components/Icons";
import { formatDate, posts, readingTime } from "@/lib/posts";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, images: [{ url: post.image }] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: post.image,
    url: `${site.url}/blog/${post.slug}`,
    publisher: { "@type": "MedicalClinic", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="border-b border-line bg-paper">
          <div className="container-x max-w-4xl py-14 md:py-20">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All articles
            </Link>
            <span className="mt-6 block w-fit rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-green-ink">{post.category}</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] md:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-8 text-ink-2">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
              <span>By {site.name}</span>
              <span className="h-1 w-1 rounded-full bg-line" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="h-1 w-1 rounded-full bg-line" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden /> {readingTime(post)} min read
              </span>
            </div>
          </div>
        </header>

        <div className="container-x max-w-4xl">
          <div className="relative -mt-0 mt-10 aspect-[16/8] overflow-hidden rounded-[2rem]">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width:1024px) 900px, 92vw" className="object-cover" />
          </div>

          <div className="prose-article mx-auto max-w-3xl py-12">
            {post.content.map((b, i) => {
              if (b.type === "p") return <p key={i}>{b.text}</p>;
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <div key={i} className="my-8 flex gap-3 rounded-2xl border border-orange/30 bg-orange-soft p-5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-orange-ink" aria-hidden />
                  <p className="!mb-0 !text-[16px] !leading-7 !text-ink">{b.text}</p>
                </div>
              );
            })}

            <div className="mt-12 rounded-2xl bg-paper p-6 text-sm leading-6 text-muted">
              This article provides general health information only and is not a substitute for professional medical advice,
              diagnosis or treatment. Always consult a qualified healthcare provider about your own health.
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-now" className="btn-primary">
                <CalendarCheck className="h-4 w-4" aria-hidden /> Book an appointment
              </Link>
              <a href={whatsappLink(`Hello MyHealth Medical Centre, I read your article "${post.title}" and would like to make an enquiry.`)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <WhatsAppIcon className="h-4 w-4 text-[#1faa53]" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-paper py-20">
        <div className="container-x">
          <h2 className="mb-10 text-3xl font-extrabold">Related articles</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
