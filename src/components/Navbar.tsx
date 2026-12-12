"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE } from "@/data/site";
import ServiceIcon from "./ServiceIcon";

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const [acc, setAcc] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    setDrawer(false);
    setMenu(false);
    setAcc(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setDrawer(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  const open = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (timer.current) clearTimeout(timer.current);
    setMenu(true);
  };
  const close = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(false), 140);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 rounded-2xl border px-4 transition-all duration-300 ${
          scrolled
            ? "border-brand-100 bg-white/90 shadow-[0_14px_40px_-16px_rgba(7,82,90,.35)] backdrop-blur-xl"
            : "border-white/60 bg-white/70 backdrop-blur-md"
        }`}
      >
        <Link href="/" aria-label="Dr Avinash Nalluri – Home" className="flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="Dr Avinash Nalluri – Consultant ENT, Head & Neck, Snoring & Skull Base Surgeon" width={1179} height={182} className="h-9 w-auto sm:h-10" />
        </Link>

        {/* desktop links */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) =>
              l.dropdown ? (
                <li key={l.href} ref={wrapRef} className="relative" onPointerEnter={open} onPointerLeave={close}>
                  <button
                    type="button"
                    aria-expanded={menu}
                    aria-haspopup="true"
                    onClick={() => setMenu((v) => !v)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      isActive(l.href) || menu || path.startsWith("/services")
                        ? "bg-brand-50 text-brand-700"
                        : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {l.label}
                    <ChevronDown size={14} className={`transition-transform duration-200 ${menu ? "rotate-180" : ""}`} />
                  </button>
                  {menu && (
                    <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                      <div className="w-[560px] animate-pop-in rounded-2xl border border-brand-100 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(7,82,90,.35)]">
                        <div className="grid grid-cols-2 gap-1">
                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-brand-50"
                            >
                              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${s.gradient} text-white`}>
                                <ServiceIcon name={s.icon} size={17} />
                              </span>
                              <span className="text-[13px] font-semibold text-slate-700 group-hover:text-brand-700">{s.title}</span>
                            </Link>
                          ))}
                        </div>
                        <Link href="/our-services" className="mt-2 flex items-center justify-center rounded-xl bg-brand-50 px-3 py-2 text-[12.5px] font-bold text-brand-700 hover:bg-brand-100">
                          View all services →
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      isActive(l.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE.phoneHref} className="hidden items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-bold text-brand-800 hover:bg-brand-50 2xl:flex">
            <Phone size={15} /> {SITE.phone}
          </a>
          <Link href="/book-appointment" className="btn-primary hidden whitespace-nowrap !px-4 !py-2.5 text-[13px] sm:inline-flex">
            <CalendarCheck size={16} /> Book Appointment
          </Link>
          <button
            type="button"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            onClick={() => setDrawer((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-800 xl:hidden"
          >
            {drawer ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      {drawer && (
        <div className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[1200px] animate-fade-up overflow-y-auto rounded-2xl border border-brand-100 bg-white p-4 shadow-2xl xl:hidden">
          <ul className="divide-y divide-slate-100">
            {NAV_LINKS.map((l) =>
              l.dropdown ? (
                <li key={l.href}>
                  <button
                    type="button"
                    aria-expanded={acc}
                    onClick={() => setAcc((v) => !v)}
                    className="flex w-full items-center justify-between py-3 text-left text-[15px] font-semibold text-slate-700"
                  >
                    {l.label}
                    <ChevronDown size={18} className={`transition-transform ${acc ? "rotate-180 text-brand-600" : "text-slate-400"}`} />
                  </button>
                  {acc && (
                    <div className="grid grid-cols-1 gap-1 pb-3 min-[420px]:grid-cols-2">
                      {SERVICES.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-brand-50">
                          <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${s.gradient} text-white`}>
                            <ServiceIcon name={s.icon} size={15} />
                          </span>
                          <span className="text-[13.5px] font-medium text-slate-700">{s.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={l.href}>
                  <Link href={l.href} className={`block py-3 text-[15px] font-semibold ${isActive(l.href) ? "text-brand-600" : "text-slate-700"}`}>
                    {l.label}
                  </Link>
                </li>
              )
            )}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Link href="/book-appointment" className="btn-primary w-full">
              <CalendarCheck size={16} /> Book Appointment
            </Link>
            <a href={SITE.phoneHref} className="btn-ghost w-full">
              <Phone size={16} /> {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
