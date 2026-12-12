import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  accent,
  sub,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="h2 mt-4">
          {title} {accent && <span className="grad">{accent}</span>}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={150}>
          <p className={`mt-4 ${align === "center" ? "lead" : "max-w-2xl text-[15px] leading-relaxed text-slate-600"}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
