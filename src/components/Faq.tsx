"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <Reveal key={f.q} delay={i * 50}>
            <div className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${on ? "border-brand-200 shadow-[0_14px_34px_-18px_rgba(7,82,90,.4)]" : "border-slate-100 shadow-sm"}`}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className={`text-[14.5px] font-bold ${on ? "text-brand-700" : "text-ink"}`}>{f.q}</span>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all duration-300 ${on ? "rotate-45 bg-accent-500 text-white" : "bg-brand-50 text-brand-600"}`}>
                  <Plus size={16} />
                </span>
              </button>
              <div id={`faq-${i}`} className={`grid transition-all duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
