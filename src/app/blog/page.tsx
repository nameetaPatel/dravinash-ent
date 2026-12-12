import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { POSTS, SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "ENT health articles and tips from Dr Avinash Nalluri, Hyderabad.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Health"
        accent="Blog"
        sub="Practical ENT health tips and articles from Dr Avinash Nalluri."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section pt-4">
        <div className="container-x">
          {POSTS.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {POSTS.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 90}>
                  <article className="card lift h-full p-6">
                    <p className="text-xs font-bold text-accent-600">{p.date}</p>
                    <h2 className="mt-2 text-lg font-extrabold text-ink">{p.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.excerpt}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal variant="zoom">
              <div className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
                <span className="mx-auto grid h-20 w-20 animate-float place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-xl">
                  <BookOpen size={36} />
                </span>
                <h2 className="mt-6 text-2xl font-extrabold text-ink">Articles coming soon</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  We are preparing helpful guides on sinus, ear, throat, snoring and more. Until then, explore our treatment pages.
                </p>
              </div>
            </Reveal>
          )}

          <div className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2">
            {SERVICES.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 80}>
                <Link href={`/services/${s.slug}`} className="card lift block p-4">
                  <span className="block text-sm font-extrabold text-ink">{s.title}</span>
                  <span className="mt-1 block text-[13px] text-slate-600">{s.short}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
