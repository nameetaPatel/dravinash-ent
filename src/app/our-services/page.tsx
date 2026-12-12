import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import ServiceGrid from "@/components/ServiceGrid";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Sinus, tonsillitis, throat, ear, nasal allergy, vertigo, snoring, deviated septum, head & neck surgery and rhinoplasty in Hyderabad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our"
        accent="Services"
        sub="Complete ear, nose, throat, head and neck care under one experienced specialist."
        crumbs={[{ label: "Our Services" }]}
      />

      <section className="section pt-4">
        <div className="container-x">
          <ServiceGrid />
        </div>
      </section>

      <section className="section bg-brand-50/60">
        <div className="container-x">
          <SectionHead eyebrow="In Detail" title="Every treatment," accent="explained" sub="Tap a treatment to see symptoms, how Dr Avinash treats it and when to visit." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 100}>
                <Link href={`/services/${s.slug}`} className="card lift group flex h-full gap-4 p-5">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white`}>
                    <ServiceIcon name={s.icon} size={26} />
                  </span>
                  <span>
                    <span className="block text-base font-extrabold text-ink group-hover:text-brand-700">{s.title}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-slate-600">{s.short}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-accent-600">
                      Read more <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 text-center">
              <h3 className="text-2xl font-extrabold text-ink">Just Book an Appointment &amp; You are Done!</h3>
              <Link href="/book-appointment" className="btn-primary mt-5 !px-7">
                <CalendarCheck size={18} /> Request an appointment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
