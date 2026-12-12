import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { LOCATIONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Dr Avinash Nalluri – clinics at Chanda Nagar and Hafeezpet (Miyapur), Hyderabad. Call +91 79936 42525.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        accent="Us"
        sub="Please call us and we will be happy to assist you."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="section pt-4">
        <div className="container-x">
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            <Reveal variant="left">
              <a href={SITE.phoneHref} className="card lift flex h-full items-center gap-4 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                  <Phone size={24} />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Call us</span>
                  <span className="block text-xl font-extrabold text-ink">{SITE.phone}</span>
                </span>
              </a>
            </Reveal>
            <Reveal variant="right">
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card lift flex h-full items-center gap-4 p-6"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white">
                  <WhatsAppIcon size={24} />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">WhatsApp</span>
                  <span className="block text-xl font-extrabold text-ink">Chat with us</span>
                </span>
              </a>
            </Reveal>
          </div>

          <div className="mx-auto mt-6 grid max-w-4xl gap-5 md:grid-cols-2">
            {LOCATIONS.map((l, i) => (
              <Reveal key={l.id} delay={i * 100}>
                <div className="card lift h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-600">
                    <MapPin size={22} />
                  </span>
                  <h2 className="mt-4 text-lg font-extrabold text-ink">{l.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{l.address}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a href={l.directions} target="_blank" rel="noopener noreferrer" className="btn-brand !py-2.5">
                      <MapPin size={15} /> Get Directions
                    </a>
                    <a href={SITE.phoneHref} className="btn-ghost !py-2.5">
                      <Phone size={15} /> Call
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {LOCATIONS[0].embed && (
            <Reveal variant="zoom">
              <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-slate-100 shadow-[0_24px_50px_-24px_rgba(7,82,90,.4)]">
                <iframe
                  title="Clinic location map"
                  src={LOCATIONS[0].embed}
                  className="h-[380px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="mt-12 text-center">
              <h3 className="text-2xl font-extrabold text-ink">Consult Now</h3>
              <p className="mt-2 text-sm text-slate-600">Please call or message us, we will be happy to assist you.</p>
              <Link href="/book-appointment" className="btn-primary mt-5 !px-7">
                <CalendarCheck size={18} /> Book Appointment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
