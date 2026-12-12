import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, MapPin, Phone, Search, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import CountUp from "@/components/CountUp";
import DoctorVisual from "@/components/DoctorVisual";
import ServiceGrid from "@/components/ServiceGrid";
import ServiceIcon from "@/components/ServiceIcon";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import { FAQS, LOCATIONS, PROMISES, SITE, STEPS, TECHNIQUES } from "@/data/site";

const TONES: Record<string, { bg: string; text: string; bar: string }> = {
  brand: { bg: "bg-brand-50", text: "text-brand-600", bar: "bg-brand-500" },
  accent: { bg: "bg-accent-50", text: "text-accent-600", bar: "bg-accent-500" },
  plum: { bg: "bg-plum-50", text: "text-plum-600", bar: "bg-plum-500" },
};

export default function HomePage() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative -mt-[84px] overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-white pt-[128px] sm:pt-[150px]">
        {/* giant watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-0 right-0 select-none overflow-hidden whitespace-nowrap text-center text-[34vw] font-extrabold leading-none tracking-tighter text-brand-100/70 sm:text-[22vw] lg:text-[15rem]"
        >
          ENT Care
        </div>
        <div className="dots pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-40 h-72 w-72 animate-blob bg-accent-300/30 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 animate-blob bg-plum-400/20 blur-3xl" aria-hidden="true" />

        <div className="container-x relative grid items-center gap-10 pb-16 sm:pb-24 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Reveal>
              <div className="flex flex-wrap gap-2">
                <span className="eyebrow">
                  <Star size={12} fill="currentColor" /> 10+ Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-700 ring-1 ring-accent-100">
                  Head &amp; Neck Surgeon
                </span>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.3rem]">
                Breathe, Hear &amp;
                <br />
                <span className="grad">Live Better.</span>
              </h1>
            </Reveal>
            <Reveal delay={170}>
              <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-accent-500 to-plum-500" />
              <p className="mt-5 text-lg font-bold text-ink sm:text-xl">
                Dr Avinash Nalluri – Best ENT Specialist in Hyderabad
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
                Consultant ENT, Head &amp; Neck, Snoring and Skull Base Surgeon. Advanced diagnosis, honest advice and gentle
                treatment for sinus, throat, ear, nose, vertigo and snoring problems – for you and your family.
              </p>
            </Reveal>
            <Reveal delay={310}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  <CalendarCheck size={18} /> Book Appointment
                </Link>
                <Link href="/our-services" className="btn-ghost">
                  <Search size={17} /> Explore Treatments
                </Link>
                <a href={SITE.phoneHref} className="btn-ghost sm:hidden">
                  <Phone size={17} /> Call Now
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={200}>
            <DoctorVisual />
          </Reveal>
        </div>
      </section>

      {/* ───────────── 3 PROMISES ───────────── */}
      <section className="section bg-gradient-to-b from-brand-50/70 to-white">
        <div className="container-x">
          <SectionHead
            eyebrow="Our Commitment"
            title="The Avinash"
            accent="3 Promises"
            sub="What you can always expect when you choose Dr Avinash Nalluri for your ENT care."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {PROMISES.map((p, i) => {
              const t = TONES[p.tone];
              return (
                <Reveal key={p.n} delay={i * 110}>
                  <div className="card lift relative h-full p-6">
                    <span className="absolute right-5 top-5 rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                      Promise {p.n}
                    </span>
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl ${t.bg} ${t.text}`}>
                      <ServiceIcon name={p.icon} size={26} />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-ink">{p.title}</h3>
                    <div className={`mt-2 h-0.5 w-12 rounded-full ${t.bar}`} />
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── STATS ───────────── */}
      <section className="pb-6 pt-4">
        <div className="container-x">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { to: 10, suffix: "+", label: "Years of experience", icon: "user" },
              { to: 10, suffix: "", label: "ENT conditions treated", icon: "stethoscope" },
              { to: 2, suffix: "", label: "Hyderabad locations", icon: "wind" },
              { to: 5, suffix: "★", label: "Patient reviews", icon: "heart" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 90} variant="zoom">
                <div className="card lift p-5 text-center">
                  <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <ServiceIcon name={s.icon} size={18} />
                  </span>
                  <p className="mt-2 text-3xl font-extrabold text-brand-700">
                    <CountUp to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">{s.label}</p>
                  <div className="mx-auto mt-3 h-0.5 w-10 rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── SERVICES ───────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHead
            eyebrow="Our Specialities"
            title="Treatments &amp;"
            accent="Conditions"
            sub="Complete ear, nose, throat, head and neck care – all with one trusted specialist."
          />
          <ServiceGrid />
          <Reveal>
            <div className="mt-8 text-center">
              <Link href="/our-services" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 underline underline-offset-4 hover:text-accent-600">
                View all services <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── TECHNIQUES ───────────── */}
      <section className="section bg-brand-50/60">
        <div className="container-x">
          <SectionHead
            eyebrow="Advanced ENT Care"
            title="Modern Techniques."
            accent="Personalised Care."
            sub="Advanced diagnostics and minimally invasive options, guided by an experienced surgeon and tailored to your needs."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNIQUES.map((t, i) => (
              <Reveal key={t.title} delay={i * 100}>
                <div className="card lift h-full overflow-hidden">
                  <div className={`relative grid h-36 place-items-center overflow-hidden bg-gradient-to-br ${t.gradient}`}>
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
                    <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/10" />
                    {t.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.image} alt={t.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <ServiceIcon name={t.icon} size={56} strokeWidth={1.3} className="relative text-white drop-shadow-lg" />
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-ink">{t.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── MEET THE EXPERT ───────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHead
            eyebrow="Your Surgeon"
            title="Meet Your"
            accent="Expert"
            sub="One experienced specialist who looks after your ear, nose, throat, head and neck."
          />
          <Reveal>
            <div className="card mx-auto mt-12 grid max-w-4xl items-center gap-8 overflow-hidden p-6 sm:p-8 md:grid-cols-[auto_1fr]">
              <div className="mx-auto grid h-36 w-36 place-items-center rounded-3xl bg-gradient-to-br from-accent-400 via-brand-500 to-plum-500 text-5xl font-extrabold text-white shadow-lg sm:h-44 sm:w-44">
                AN
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-ink">Dr. Avinash Nalluri</h3>
                <p className="mt-1 text-sm font-bold text-accent-600">Consultant ENT, Head &amp; Neck, Snoring &amp; Skull Base Surgeon</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  With over 10 years of experience, Dr Avinash combines advanced diagnostic tools with a calm, patient-first approach to
                  help people breathe, hear and live better.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["10+ Years", "Sinus", "Ear", "Snoring", "Rhinoplasty", "Head & Neck"].map((c) => (
                    <span key={c} className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-700 ring-1 ring-brand-100">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/book-appointment" className="btn-primary !py-2.5">
                    <CalendarCheck size={16} /> Book Appointment
                  </Link>
                  <Link href="/about-doctor" className="btn-ghost !py-2.5">
                    View Profile →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── LOCATIONS ───────────── */}
      <section className="section bg-brand-50/60">
        <div className="container-x">
          <SectionHead eyebrow="Our Locations" title="Care Across" accent="Hyderabad" sub="Visit Dr Avinash at either of two convenient clinics." />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {LOCATIONS.map((l, i) => (
              <Reveal key={l.id} delay={i * 120} variant={i === 0 ? "left" : "right"}>
                <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 p-6 text-white shadow-[0_24px_50px_-22px_rgba(7,82,90,.7)]">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/30 bg-white/10">
                    <MapPin size={22} />
                  </span>
                  <h3 className="relative mt-5 text-lg font-extrabold uppercase tracking-wide">{l.name}</h3>
                  <div className="relative mt-2 h-0.5 w-12 rounded-full bg-accent-400" />
                  <p className="relative mt-3 text-sm leading-relaxed text-brand-50/95">{l.address}</p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    <a href={l.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-brand-700 transition hover:-translate-y-0.5">
                      <MapPin size={15} /> Get Directions
                    </a>
                    <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10">
                      <Phone size={15} /> Call
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── STEPS ───────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Simple Process" title="Just Book an Appointment" accent="& You are Done!" />
          <div className="relative mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-9 hidden h-0.5 bg-gradient-to-r from-brand-200 via-accent-300 to-plum-200 md:block" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 140}>
                <div className="relative text-center">
                  <span className="relative z-10 mx-auto grid h-[72px] w-[72px] place-items-center rounded-full border-4 border-white bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-xl">
                    <ServiceIcon name={s.icon} size={28} />
                    <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-accent-500 text-xs font-extrabold text-white">{i + 1}</span>
                  </span>
                  <h3 className="mt-5 text-base font-extrabold text-ink">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[230px] text-[13.5px] leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 text-center">
              <Link href="/book-appointment" className="btn-primary !px-7 !py-3.5">
                <CalendarCheck size={18} /> Request an Appointment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── GALLERY ───────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Our Work" title="Care in" accent="every moment" sub="From the operating theatre to the consulting room." />
          <Gallery />
        </div>
      </section>

      {/* ───────────── TESTIMONIALS ───────────── */}
      <section className="section overflow-hidden bg-brand-50/60">
        <div className="container-x">
          <SectionHead eyebrow="Patient Stories" title="Loved by" accent="our patients" sub="Real words from real patients." />
        </div>
        <TestimonialMarquee />
        <Reveal>
          <div className="mt-8 text-center">
            <a href={SITE.reviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 underline underline-offset-4 hover:text-accent-600">
              Read more reviews on Google <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Got Questions?" title="Frequently Asked" accent="Questions" sub="Quick answers about Dr Avinash and your ENT care." />
          <Faq items={FAQS} />
          <Reveal>
            <p className="mt-8 text-center text-sm text-slate-500">
              Still have questions? Call us on{" "}
              <a href={SITE.phoneHref} className="font-extrabold text-brand-700">
                {SITE.phone}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section className="px-4 pb-16 sm:px-6">
        <Reveal variant="zoom">
          <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute -left-16 -top-16 h-64 w-64 animate-blob bg-accent-500/30" aria-hidden="true" />
            <div className="absolute -bottom-20 -right-10 h-72 w-72 animate-blob bg-plum-500/30" aria-hidden="true" />
            <div className="relative">
              <Clock size={30} className="mx-auto text-accent-300" />
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
                Do not ignore ear, nose or throat symptoms.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] text-brand-50/90">Early care means faster relief. Book a consultation with Dr Avinash today.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  <CalendarCheck size={18} /> Book Appointment
                </Link>
                <a href={SITE.phoneHref} className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20">
                  <Phone size={17} /> {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
