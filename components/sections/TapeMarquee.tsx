import { ArrowUpRight } from "lucide-react";
import { content } from "@/lib/content";

const rows = content.tape.rows;

const Strip = ({ items, className, rev = false }: { items: string[]; className: string; rev?: boolean }) => (
  <div className={`absolute inset-x-[-5%] flex w-[110%] overflow-hidden py-3 shadow-lift ${className}`}>
    <div className={`flex shrink-0 whitespace-nowrap ${rev ? "animate-marquee-rev" : "animate-marquee"}`} style={{ width: "max-content" }}>
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-4 px-5 font-display text-lg font-extrabold uppercase tracking-wide sm:text-2xl"><ArrowUpRight className="h-5 w-5 shrink-0" />{t}</span>
      ))}
    </div>
  </div>
);

/** Two crossing strips of packing tape */
export default function TapeMarquee() {
  return (
    <div aria-hidden className="relative my-0 h-32 overflow-hidden sm:h-36">
      <Strip items={rows[1]} rev className="top-1/2 -translate-y-1/2 rotate-[2.2deg] bg-sun text-ink" />
      <Strip items={rows[0]} className="top-1/2 -translate-y-1/2 -rotate-[2.2deg] bg-tang text-white" />
    </div>
  );
}
