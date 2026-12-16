"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { Img } from "@/components/ui/Img";
import { SectionHead } from "@/components/ui/Heading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const t = content.testimonials;
const Stars = ({ n }: { n: number }) => <div className="flex gap-1 text-sun" aria-label={`${n} out of 5`}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < n ? "fill-current" : "opacity-30"}`} />)}</div>;
const TONES = ["tone-sky", "tone-peach", "tone-mint", "tone-lilac", "tone-butter", "tone-rose"];

export function Testimonials({ grid, limit }: { grid?: boolean; limit?: number }) {
  const items = limit ? t.items.slice(0, limit) : t.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (grid || paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 6500);
    return () => clearInterval(id);
  }, [grid, paused, items.length]);

  if (grid || limit) {
    return (
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {items.map((x, k) => (
              <StaggerItem key={x.name} className={`die-cut relative flex flex-col rounded-[1.8rem] p-7 ${TONES[k % 6]} transition-transform duration-500 hover:-translate-y-2`}>
                <Quote className="h-9 w-9 fill-ink text-ink" />
                <p className="mt-4 flex-1 text-[17px] leading-relaxed text-ink/85">{x.quote}</p>
                <div className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-ink/20 pt-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white"><Img src={x.image} alt={x.name} sizes="48px" className="object-top" /></div>
                  <div><p className="font-bold">{x.name}</p><p className="text-xs text-ink/60">{x.role}</p></div>
                  <div className="ml-auto"><Stars n={x.rating} /></div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    );
  }

  const cur = items[i];
  return (
    <section className="section-y" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x">
        <div className="bg-ink-grad die-cut relative overflow-hidden rounded-[2.5rem] p-4 text-white sm:p-10">
          <div aria-hidden className="bg-dots-w absolute inset-0 opacity-40" />
          <div className="relative grid items-center gap-5 sm:gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-10">
            <div>
              <SectionHead eyebrow="Valuable feedback" title={t.title} highlight={t.highlight} light align="left" />
              <div className="mt-4 flex items-center gap-3 sm:mt-8">
                <button aria-label="Previous" onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/30 transition hover:bg-tang hover:text-white hover:ring-tang sm:h-12 sm:w-12"><ArrowLeft className="h-5 w-5" /></button>
                <button aria-label="Next" onClick={() => setI((i + 1) % items.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/30 transition hover:bg-tang hover:text-white hover:ring-tang sm:h-12 sm:w-12"><ArrowRight className="h-5 w-5" /></button>
                <div className="ml-3 flex gap-2">{items.map((it, d) => <button key={it.name} aria-label={`Show ${it.name}`} onClick={() => setI(d)} className={`h-2.5 rounded-full transition-all ${d === i ? "w-8 bg-sun" : "w-2.5 bg-white/40"}`} />)}</div>
              </div>
            </div>
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-white/10" />
              <AnimatePresence mode="wait">
                <motion.figure key={cur.name} initial={{ opacity: 0, x: 40, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -40, rotate: -1.5 }} transition={{ duration: 0.5 }}
                  className="relative grid gap-4 rounded-[2rem] bg-white p-4 text-ink sm:grid-cols-[10rem_1fr] sm:gap-6 sm:p-6">
                  <div className="relative mx-auto aspect-[4/5] w-24 overflow-hidden rounded-2xl tone-peach sm:w-full"><Img src={cur.image} alt={cur.name} sizes="180px" className="object-top" />
                    <span className="absolute bottom-2 left-2 grid h-10 w-10 place-items-center rounded-full bg-tang text-white"><Quote className="h-4 w-4 fill-current" /></span></div>
                  <div className="flex flex-col justify-center">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3"><div className="order-2 min-w-0 sm:order-1"><p className="font-display text-xl font-bold">{cur.name}</p><p className="text-sm text-ink/60">{cur.role}</p></div><div className="order-1 sm:order-2 sm:shrink-0"><Stars n={cur.rating} /></div></div>
                    <blockquote className="mt-2 text-[15px] leading-snug text-ink/80 sm:mt-3 sm:text-lg sm:leading-relaxed">“{cur.quote}”</blockquote>
                    <span className="mt-2 inline-block self-start rounded-full bg-tang/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-tang">Amazing service</span>
                  </div>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
