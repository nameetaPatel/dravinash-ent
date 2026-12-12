import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LOCATIONS, SERVICES, SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-brand-800 text-brand-50">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-blob bg-accent-500/20" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 animate-blob bg-plum-500/20" aria-hidden="true" />

      <div className="container-x relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.6fr]">
        <div>
          <Link href="/" className="inline-block rounded-2xl bg-white px-4 py-3" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="Dr Avinash Nalluri" width={1179} height={182} className="h-9 w-auto" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-brand-100/90">
            Patient-first ENT, Head &amp; Neck care in Hyderabad. Clear diagnosis, honest advice and comfortable treatment – so you can
            breathe, hear and live better.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">Treatments</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-brand-100/90 transition-colors hover:text-accent-300">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["Home", "/"],
              ["About Doctor", "/about-doctor"],
              ["Our Services", "/our-services"],
              ["Doctor Talks", "/doctor-talks"],
              ["Blog", "/blog"],
              ["Contact Us", "/contact-us"],
              ["Book Appointment", "/book-appointment"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-brand-100/90 transition-colors hover:text-accent-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">Contact Us</h3>
          <ul className="mt-4 space-y-4 text-sm text-brand-100/90">
            {LOCATIONS.map((l) => (
              <li key={l.id} className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent-300" />
                <span>
                  {l.address}
                  <a href={l.directions} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs font-bold text-accent-300 hover:underline">
                    Get directions →
                  </a>
                </span>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-accent-300" />
              <a href={SITE.phoneHref} className="font-semibold text-white hover:text-accent-300">
                {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-100/80 sm:flex-row">
          <p>© 2026 Dr Avinash Nalluri. All rights reserved.</p>
          <p>Information on this website is for awareness and does not replace a medical consultation.</p>
        </div>
      </div>
    </footer>
  );
}
