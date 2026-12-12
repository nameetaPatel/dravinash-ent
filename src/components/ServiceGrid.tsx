"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SERVICES } from "@/data/site";
import ServiceIcon from "./ServiceIcon";
import Reveal from "./Reveal";

export default function ServiceGrid({ searchable = true }: { searchable?: boolean }) {
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return SERVICES;
    return SERVICES.filter((s) => `${s.title} ${s.short} ${s.keywords}`.toLowerCase().includes(t));
  }, [q]);

  return (
    <div>
      {searchable && (
        <Reveal>
          <label className="relative mx-auto mt-8 block max-w-xl">
            <span className="sr-only">Search treatments or symptoms</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search treatments or symptoms (e.g. snoring, ear pain)"
              className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-5 pr-12 text-sm shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
            />
            <Search size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-brand-600" />
          </label>
        </Reveal>
      )}

      {list.length === 0 ? (
        <p className="mt-10 text-center text-sm text-slate-500">
          No treatment matches &ldquo;{q}&rdquo;. Please call us on the number above and we will guide you.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {list.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 5) * 70} variant="zoom">
              <Link
                href={`/services/${s.slug}`}
                className={`group relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${s.gradient} p-4 text-white shadow-[0_14px_30px_-16px_rgba(7,82,90,.55)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-16px_rgba(7,82,90,.6)] sm:h-44 sm:p-5`}
              >
                {s.image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
                  </>
                ) : (
                  <ServiceIcon
                    name={s.icon}
                    strokeWidth={1.2}
                    className="pointer-events-none absolute -bottom-4 -right-3 h-28 w-28 text-white/25 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                  />
                )}
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <ServiceIcon name={s.icon} size={20} />
                </span>
                <span className="relative">
                  <span className="block text-[15px] font-extrabold leading-tight">{s.title}</span>
                  <span className="mt-1 inline-block text-[11px] font-semibold text-white/85 transition-transform group-hover:translate-x-1">
                    Learn more →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
