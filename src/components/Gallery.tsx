import Reveal from "@/components/Reveal";
import { GALLERY } from "@/data/site";

export default function Gallery() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {GALLERY.map((photo, i) => (
        <Reveal key={photo.src} delay={(i % 3) * 80} variant="zoom">
          <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-50 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.position }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white">
              {photo.caption}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
