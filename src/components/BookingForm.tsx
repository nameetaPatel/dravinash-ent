"use client";

import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { LOCATIONS, SERVICES, SITE } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

export default function BookingForm() {
  const today = new Date().toISOString().split("T")[0];
  const [f, setF] = useState({ name: "", phone: "", location: LOCATIONS[0].name, date: "", concern: "", message: "" });
  const [err, setErr] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 10) {
      setErr("Please enter your name and a valid 10-digit mobile number.");
      return;
    }
    setErr("");
    const lines = [
      "Hello Dr Avinash, I would like to book an appointment.",
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Clinic: ${f.location}`,
      f.date && `Preferred date: ${f.date}`,
      f.concern && `Concern: ${f.concern}`,
      f.message && `Message: ${f.message}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-600">Full name *</span>
          <input className={field} value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-600">Mobile number *</span>
          <input className={field} value={f.phone} onChange={set("phone")} placeholder="10-digit mobile" inputMode="tel" autoComplete="tel" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-600">Clinic</span>
          <select className={field} value={f.location} onChange={set("location")}>
            {LOCATIONS.map((l) => (
              <option key={l.id}>{l.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-600">Preferred date</span>
          <input type="date" min={today} className={field} value={f.date} onChange={set("date")} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-bold text-slate-600">What do you need help with?</span>
        <select className={field} value={f.concern} onChange={set("concern")}>
          <option value="">Select a concern (optional)</option>
          {SERVICES.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Not sure / other</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-bold text-slate-600">Message</span>
        <textarea className={`${field} min-h-[96px] resize-y`} value={f.message} onChange={set("message")} placeholder="Briefly describe your symptoms (optional)" />
      </label>

      {err && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
          {err}
        </p>
      )}

      <button type="submit" className="btn-primary w-full !py-3.5">
        <WhatsAppIcon size={18} /> Send request on WhatsApp
      </button>
      <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
        <CalendarCheck size={14} className="text-brand-600" /> Our team will confirm your slot. Prefer a call? {SITE.phone}
      </p>
    </form>
  );
}
