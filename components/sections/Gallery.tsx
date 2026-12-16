"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/Heading";
import { FilterBar } from "@/components/ui/FilterBar";

const g = content.gallery;
const T: Record<string, string> = { sky: "tone-sky", peach: "tone-peach", mint: "tone-mint", butter: "tone-butter", lilac: "tone-lilac", rose: "tone-rose", kraft: "tone-kraft" };
const entries = [
  { initial: { opacity: 0, y: 70 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, x: -70, rotate: -6 }, animate: { opacity: 1, x: 0, rotate: 0 } },
  { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 } },
  { initial: { opacity: 0, x: 70, rotate: 6 }, animate: { opacity: 1, x: 0, rotate: 0 } },
  { initial: { opacity: 0, rotateX: 55, y: 40 }, animate: { opacity: 1, rotateX: 0, y: 0 } },
  { initial: { opacity: 0, rotateY: -70, scale: 0.85 }, animate: { opacity: 1, rotateY: 0, scale: 1 } },
];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<number | null>(null);
  const list = cat === "All" ? g.items : g.items.filter((i) => i.category === cat);
  const move = useCallback((d: number) => setSel((s) => (s === null ? s : (s + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (sel === null) return;
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") setSel(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", on); document.body.style.overflow = ""; };
  }, [sel, move]);
  const cur = sel !== null ? list[sel] : null;

  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={g.eyebrow} title={g.title} highlight={g.highlight} description={g.description} />
        <FilterBar options={g.categories} value={cat} onChange={setCat} />
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((it, i) => (
              <motion.button key={it.title} layout initial={entries[i % 6].initial} whileInView={entries[i % 6].animate} viewport={{ once: true, amount: 0.2 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 800 }}
                onClick={() => setSel(i)} aria-label={`Open ${it.title}`} className={`group die-cut relative block aspect-[4/3] w-full overflow-hidden rounded-[1.8rem] text-left ${T[it.tone]}`}>
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Photo kind={it.kind} id={`gallery:${it.title}`} alt={it.title} sizes="(max-width:520px) 100vw, 33vw" /></div>
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 -skew-x-12 bg-white/50 opacity-0 blur-md transition-all duration-[900ms] group-hover:left-[130%] group-hover:opacity-100" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-ink px-4 py-2.5 text-white">
                  <span><span className="block text-[10px] font-extrabold uppercase tracking-widest text-sun">{it.category}</span><span className="font-display text-lg font-bold">{it.title}</span></span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-tang"><Expand className="h-4 w-4" /></span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md" onClick={() => setSel(null)} role="dialog" aria-modal="true">
            <button aria-label="Close" onClick={() => setSel(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X className="h-5 w-5" /></button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-tang sm:left-8"><ChevronLeft className="h-6 w-6" /></button>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-tang sm:right-8"><ChevronRight className="h-6 w-6" /></button>
            <AnimatePresence mode="wait">
              <motion.figure key={cur.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-xl">
                <div className="die-cut relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[2rem]"><Photo kind={cur.kind} id={`gallery:${cur.title}`} alt={cur.title} sizes="576px" priority /></div>
                <figcaption className="mt-4 text-center text-white"><span className="text-xs font-extrabold uppercase tracking-widest text-sun">{cur.category}</span><p className="font-display text-2xl">{cur.title}</p></figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
