import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES, SITE } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.title} Treatment in Hyderabad`,
    description: `${s.short} Consult Dr Avinash Nalluri, ENT specialist and head & neck surgeon in Hyderabad.`,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <PageHero title={s.title} accent="Treatment" sub={s.short} crumbs={[{ label: "Our Services", href: "/our-services" }, { label: s.title }]} />

      <section className="section pt-4">
        <div className="container-x grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <Reveal>
              <div className="card overflow-hidden p-6 sm:p-8">
                {s.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.image} alt={s.title} className="mb-6 aspect-video w-full rounded-2xl object-cover" />
                )}
                <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white`}>
                  <ServiceIcon name={s.icon} size={26} />
                </span>
                <h2 className="mt-5 text-2xl font-extrabold text-ink">Understanding {s.title.toLowerCase()}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{s.overview}</p>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              <Reveal delay={80}>
                <div className="card h-full p-6">
                  <h3 className="text-base font-extrabold text-ink">Common symptoms</h3>
                  <ul className="mt-4 space-y-3">
                    {s.symptoms.map((x) => (
                      <li key={x} className="flex gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-500" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="card h-full p-6">
                  <h3 className="text-base font-extrabold text-ink">How we treat it</h3>
                  <ul className="mt-4 space-y-3">
                    {s.care.map((x) => (
                      <li key={x} className="flex gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-500" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="rounded-3xl border border-accent-100 bg-accent-50 p-6">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-accent-700">
                  <AlertCircle size={20} /> When to see the doctor
                </h3>
                <ul className="mt-3 space-y-2">
                  {s.seeDoctor.map((x) => (
                    <li key={x} className="text-sm text-slate-700">
                      • {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <p className="text-xs text-slate-500">
              This page is for general awareness and is not a substitute for a medical consultation. Every patient is different – please
              book an appointment for personal advice.
            </p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal variant="right">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white">
                <div className="absolute -right-10 -top-10 h-40 w-40 animate-blob bg-accent-500/30" aria-hidden="true" />
                <h3 className="relative text-xl font-extrabold">Need help with {s.title.toLowerCase()}?</h3>
                <p className="relative mt-2 text-sm text-brand-50/90">Book a consultation with Dr Avinash Nalluri.</p>
                <div className="relative mt-5 space-y-2">
                  <Link href="/book-appointment" className="btn-primary w-full">
                    <CalendarCheck size={17} /> Book Appointment
                  </Link>
                  <a href={SITE.phoneHref} className="btn w-full border border-white/30 bg-white/10 text-white hover:bg-white/20">
                    <Phone size={16} /> {SITE.phone}
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal variant="right" delay={100}>
              <div className="card p-5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">Other services</h3>
                <ul className="mt-3 space-y-1">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/services/${o.slug}`} className="flex items-center gap-3 rounded-xl p-2 text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700">
                        <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${o.gradient} text-white`}>
                          <ServiceIcon name={o.icon} size={15} />
                        </span>
                        {o.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
