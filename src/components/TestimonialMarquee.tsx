import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";

function Card({ name, text, rating = 5 }: { name: string; text: string; rating?: number }) {
  return (
    <figure className="card relative w-[300px] shrink-0 p-5 sm:w-[360px]">
      <Quote size={30} className="absolute right-4 top-4 text-brand-100" aria-hidden="true" />
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-plum-500 text-base font-extrabold text-white">
          {name.charAt(0)}
        </span>
        <figcaption>
          <p className="text-sm font-extrabold text-ink">{name}</p>
          <p className="text-[11px] font-semibold text-slate-500">Google review</p>
        </figcaption>
      </div>
      <div className="mt-3 flex gap-0.5 text-amber-400" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill={i < rating ? "currentColor" : "none"} />
        ))}
      </div>
      <blockquote className="mt-3 text-[13.5px] leading-relaxed text-slate-600">{text}</blockquote>
    </figure>
  );
}

export default function TestimonialMarquee() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  const row2 = [...TESTIMONIALS].reverse();
  const doubled2 = [...row2, ...row2];

  return (
    <div className="marquee-mask mt-12 space-y-5 overflow-hidden">
      <div className="marquee-track flex w-max animate-marquee gap-5">
        {[...row, ...row].map((t, i) => (
          <Card key={`a${i}`} {...t} />
        ))}
      </div>
      <div className="marquee-track flex w-max animate-marquee-rev gap-5">
        {[...doubled2, ...doubled2].map((t, i) => (
          <Card key={`b${i}`} {...t} />
        ))}
      </div>
    </div>
  );
}
