import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Hl({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [a, b] = text.split(highlight);
  return <>{a}<span className="text-[#dc4a12]">{highlight}</span>{b}</>;
}

export function Eyebrow({ children, light = false, center = true }: { children: ReactNode; light?: boolean; center?: boolean }) {
  const line = <span className={`h-[3px] w-5 shrink-0 rounded-full sm:w-8 ${light ? "bg-[#f26b2e]" : "bg-[#dc4a12]"}`} />;
  return (
    <span className={`inline-flex max-w-full items-center gap-2 text-center text-[11px] font-extrabold uppercase leading-snug tracking-[0.12em] sm:gap-3 sm:text-[13px] sm:tracking-[0.2em] ${light ? "text-[#f26b2e]" : "text-[#13203a]/70"}`}>
      {center && line}{children}{line}
    </span>
  );
}

export function SectionHead({
  eyebrow, title, highlight, description, light = false, align = "center", className = "",
}: { eyebrow?: string; title: string; highlight?: string; description?: string; light?: boolean; align?: "center" | "left"; className?: string }) {
  const c = align === "center";
  return (
    <div className={`${c ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Reveal distance={14}><Eyebrow light={light} center={c}>{eyebrow}</Eyebrow></Reveal>}
      <Reveal delay={0.06}>
        <h2 className={`mt-4 text-[clamp(2rem,4.6vw,3.5rem)] ${light ? "text-white" : "text-[#13203a]"}`}><Hl text={title} highlight={highlight} /></h2>
      </Reveal>
      {description && <Reveal delay={0.12}><p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-[#13203a]/65"} ${c ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{description}</p></Reveal>}
    </div>
  );
}
