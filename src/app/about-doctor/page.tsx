import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import DoctorVisual from "@/components/DoctorVisual";
import CountUp from "@/components/CountUp";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About Doctor",
  description: "Meet Dr Avinash Nalluri, Consultant ENT, Head & Neck, Snoring and Skull Base Surgeon in Hyderabad with 10+ years of experience.",
};

const VALUES = [
  { icon: "stethoscope", title: "Precise diagnosis", text: "Advanced diagnostic tools and careful examination to find the real cause of your symptoms." },
  { icon: "heart", title: "Patient comfort", text: "A calm, approachable manner that puts you and your family at ease from the first minute." },
  { icon: "shield", title: "Honest guidance", text: "Medicines where they work, surgery only when it is truly needed – always with clear options." },
];

export default function AboutDoctorPage() {
  return (
    <>
      <PageHero
        title="About"
        accent="Doctor"
        sub="ENT Specialist & Head and Neck Surgeon dedicated to helping you breathe, hear and live better."
        crumbs={[{ label: "About Doctor" }]}
      />

      <section className="section pt-4">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal variant="left">
            <DoctorVisual variant="portrait" />
          </Reveal>
          <div>
            <Reveal>
              <span className="eyebrow">Meet the surgeon</span>
              <h2 className="h2 mt-4">
                Dr. Avinash <span className="grad">Nalluri</span>
              </h2>
              <p className="mt-2 text-sm font-bold text-accent-600">Consultant ENT, Head &amp; Neck, Snoring &amp; Skull Base Surgeon</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-600">
                <p>
                  Dr. Avinash Nalluri is a highly experienced ENT Specialist and Head &amp; Neck Surgeon with over 10 years of expertise in
                  diagnosing and treating a wide range of ear, nose and throat conditions. With a commitment to excellence and patient
                  comfort, he combines advanced diagnostic tools and state-of-the-art technology to deliver precise and effective
                  treatments.
                </p>
                <p>
                  He specialises in the management of sinus infections, tonsillitis, throat disorders, ear pain and discharge, nasal
                  allergies, vertigo, snoring and deviated nasal septum, and also performs complex head and neck surgeries and
                  rhinoplasty procedures.
                </p>
                <p>
                  Dr. Avinash is dedicated to providing comprehensive ENT care that restores health, enhances quality of life, and helps
                  patients breathe, hear and live better.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  <CalendarCheck size={18} /> Book Appointment
                </Link>
                <a href={SITE.phoneHref} className="btn-ghost">
                  Call {SITE.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="pb-4">
        <div className="container-x">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { to: 10, s: "+", l: "Years of experience" },
              { to: 10, s: "", l: "Conditions treated" },
              { to: 2, s: "", l: "Clinic locations" },
              { to: 5, s: "★", l: "Patient reviews" },
            ].map((x, i) => (
              <Reveal key={x.l} delay={i * 80} variant="zoom">
                <div className="card lift p-5 text-center">
                  <p className="text-3xl font-extrabold text-brand-700">
                    <CountUp to={x.to} suffix={x.s} />
                  </p>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">{x.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Our Approach" title="How Dr Avinash" accent="cares for you" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 110}>
                <div className="card lift h-full p-6">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                    <ServiceIcon name={v.icon} size={26} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-50/60">
        <div className="container-x">
          <SectionHead eyebrow="Areas of Expertise" title="What Dr Avinash" accent="treats" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 80}>
                <Link href={`/services/${s.slug}`} className="card lift flex items-center gap-3 p-4">
                  <CheckCircle2 size={20} className="shrink-0 text-brand-500" />
                  <span className="text-sm font-bold text-ink">{s.title}</span>
                  <span className="ml-auto text-xs font-bold text-accent-600">Details →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
