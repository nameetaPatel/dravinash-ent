"use client";

import { Phone } from "lucide-react";
import { SITE } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:right-6">
      <a
        href={SITE.phoneHref}
        aria-label="Call the clinic"
        className="grid h-12 w-12 place-items-center rounded-full bg-brand-700 text-white shadow-lg transition-transform hover:scale-110"
      >
        <Phone size={20} />
      </a>
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello Dr Avinash, I would like to book an appointment.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden="true" />
        <WhatsAppIcon size={30} className="relative" />
      </a>
    </div>
  );
}
