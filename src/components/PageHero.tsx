import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({
  title,
  accent,
  sub,
  crumbs,
}: {
  title: string;
  accent?: string;
  sub?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="relative -mt-[84px] overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pb-14 pt-[140px] sm:pb-20 sm:pt-[160px]">
      <div className="dots pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 animate-blob bg-accent-300/30 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 animate-blob bg-brand-300/30 blur-2xl" aria-hidden="true" />
      <div className="container-x relative text-center">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center justify-center gap-1 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight size={13} />
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand-600">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-brand-700">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title} {accent && <span className="grad">{accent}</span>}
          </h1>
        </Reveal>
        {sub && (
          <Reveal delay={160}>
            <p className="lead mt-5">{sub}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
