import type { Metadata } from "next";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import { LOCATIONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book an appointment with Dr Avinash Nalluri, ENT specialist in Hyderabad, at Chanda Nagar or Hafeezpet.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHero
        title="Book an"
        accent="Appointment"
        sub="Just book an appointment & you are done! Tell us your preferred clinic and date and our team will confirm your slot."
        crumbs={[{ label: "Book Appointment" }]}
      />

      <section className="section pt-4">
        <div className="container-x grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal variant="left">
            <BookingForm />
          </Reveal>

          <div className="space-y-5">
            <Reveal variant="right">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white">
                <div className="absolute -right-10 -top-10 h-40 w-40 animate-blob bg-accent-500/30" aria-hidden="true" />
                <h2 className="relative text-xl font-extrabold">Prefer to talk?</h2>
                <p className="relative mt-2 text-sm text-brand-50/90">Call the clinic and we will help you find a suitable time.</p>
                <a href={SITE.phoneHref} className="btn-primary relative mt-5 w-full">
                  <Phone size={17} /> {SITE.phone}
                </a>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="card p-6">
                <h3 className="text-base font-extrabold text-ink">What happens next</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {[
                    "Your request opens in WhatsApp, ready to send.",
                    "Our team confirms the date and time with you.",
                    "Visit the clinic and meet Dr Avinash.",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-500" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {LOCATIONS.map((l, i) => (
              <Reveal key={l.id} variant="right" delay={160 + i * 80}>
                <div className="card flex gap-3 p-5">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-accent-500" />
                  <div>
                    <p className="text-sm font-extrabold text-ink">{l.name}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{l.address}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
