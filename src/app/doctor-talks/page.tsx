import type { Metadata } from "next";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES, TALKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Doctor Talks",
  description: "Videos and talks by Dr Avinash Nalluri on ear, nose, throat and head & neck health.",
};

export default function DoctorTalksPage() {
  return (
    <>
      <PageHero
        title="Doctor"
        accent="Talks"
        sub="Simple, practical explanations from Dr Avinash on common ear, nose and throat problems."
        crumbs={[{ label: "Doctor Talks" }]}
      />

      <section className="section pt-4">
        <div className="container-x">
          {TALKS.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TALKS.map((t, i) => (
                <Reveal key={t.id} delay={(i % 3) * 90}>
                  <div className="card lift overflow-hidden">
                    <div className="aspect-video">
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${t.id}`}
                        title={t.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <p className="p-4 text-sm font-bold text-ink">{t.title}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal variant="zoom">
              <div className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
                <span className="mx-auto grid h-20 w-20 animate-float place-items-center rounded-full bg-gradient-to-br from-accent-400 to-plum-500 text-white shadow-xl">
                  <PlayCircle size={40} />
                </span>
                <h2 className="mt-6 text-2xl font-extrabold text-ink">Talks are on the way</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  New videos from Dr Avinash will be posted here soon. Meanwhile, you can read about each condition or book a consultation.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/our-services" className="btn-brand">
                    Browse services
                  </Link>
                  <Link href="/book-appointment" className="btn-primary">
                    Book Appointment
                  </Link>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mx-auto mt-16 max-w-4xl">
            <Reveal>
              <h3 className="text-center text-lg font-extrabold text-ink">Topics you may want to learn about</h3>
            </Reveal>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 5) * 60} variant="zoom">
                  <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700">
                    <ServiceIcon name={s.icon} size={15} className="text-brand-600" /> {s.title}
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
