"use client";

import { useEffect, useRef, useState } from "react";
import { Ear, Mic, ShieldCheck, Wind } from "lucide-react";

/**
 * Shows the doctor's photo if /public/images/doctor.png exists.
 * Until then it shows an animated illustration built from the three
 * logo panels (ear · nose · throat) so the page never looks empty.
 */
export default function DoctorVisual({ variant = "hero" }: { variant?: "hero" | "portrait" }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasPhoto, setHasPhoto] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setHasPhoto(true);
  }, []);

  const tall = variant === "hero" ? "h-[380px] sm:h-[460px]" : "h-[360px] sm:h-[440px]";

  return (
    <div className={`relative mx-auto w-full max-w-[460px] ${tall}`}>
      {/* optional real photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src="/images/doctor.png"
        alt="Dr Avinash Nalluri"
        onLoad={() => setHasPhoto(true)}
        onError={() => setHasPhoto(false)}
        className={
          hasPhoto
            ? "absolute inset-0 z-10 h-full w-full rounded-[2rem] object-cover object-top shadow-2xl"
            : "pointer-events-none absolute h-0 w-0 opacity-0"
        }
      />

      {!hasPhoto && (
        <>
          <div className="absolute inset-0 flex items-end justify-center gap-3 sm:gap-4">
            <div className="relative h-[78%] w-1/3 animate-float overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-accent-400 to-accent-600 shadow-xl [animation-delay:0s]">
              <Ear className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-white/90 sm:h-24 sm:w-24" strokeWidth={1.3} />
              <span className="absolute bottom-3 left-0 right-0 text-center text-[11px] font-extrabold uppercase tracking-widest text-white/90">Ear</span>
            </div>
            <div className="relative h-[100%] w-1/3 animate-float overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-brand-400 to-brand-700 shadow-xl [animation-delay:.8s]">
              <Wind className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-white/90 sm:h-24 sm:w-24" strokeWidth={1.3} />
              <span className="absolute bottom-3 left-0 right-0 text-center text-[11px] font-extrabold uppercase tracking-widest text-white/90">Nose</span>
            </div>
            <div className="relative h-[86%] w-1/3 animate-float overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-plum-400 to-plum-700 shadow-xl [animation-delay:1.6s]">
              <Mic className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-white/90 sm:h-24 sm:w-24" strokeWidth={1.3} />
              <span className="absolute bottom-3 left-0 right-0 text-center text-[11px] font-extrabold uppercase tracking-widest text-white/90">Throat</span>
            </div>
          </div>
        </>
      )}

      {/* floating info chips */}
      <div className="absolute -left-2 top-6 z-20 animate-float-slow rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(7,82,90,.45)] sm:-left-8">
        <p className="text-2xl font-extrabold leading-none text-brand-700">10+</p>
        <p className="mt-1 text-[11px] font-semibold text-slate-500">Years of experience</p>
      </div>
      <div className="absolute -right-2 bottom-10 z-20 flex animate-float items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(7,82,90,.45)] [animation-delay:1.2s] sm:-right-8">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-50 text-accent-600">
          <ShieldCheck size={18} />
        </span>
        <div>
          <p className="text-[12px] font-extrabold text-ink">Head &amp; Neck Surgeon</p>
          <p className="text-[11px] font-semibold text-slate-500">Skull base trained</p>
        </div>
      </div>
    </div>
  );
}
