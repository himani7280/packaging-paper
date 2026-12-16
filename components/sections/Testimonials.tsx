"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { Img } from "@/components/ui/Img";
import { SectionHead } from "@/components/ui/Heading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const t = content.testimonials;
const Stars = ({ n }: { n: number }) => <div className="flex gap-1 text-[#f26b2e]" aria-label={`${n} out of 5`}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < n ? "fill-current" : "opacity-30"}`} />)}</div>;
const TONES = ["bg-[#e4e9f3]", "bg-[#ffe5d6]", "bg-[#edf0f7]", "bg-[#dfe5f1]", "bg-[#fff0e6]", "bg-[#ffdcc9]"];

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
      <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {items.map((x, k) => (
              <StaggerItem key={x.name} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative flex flex-col rounded-[1.8rem] p-7 ${TONES[k % 6]} transition-transform duration-500 hover:-translate-y-2`}>
                <Quote className="h-9 w-9 fill-[#13203a] text-[#13203a]" />
                <p className="mt-4 flex-1 text-[17px] leading-relaxed text-[#13203a]/85">{x.quote}</p>
                <div className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-[#13203a]/20 pt-4">
                  <div className="relative aspect-square h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white"><Img src={x.image} alt={x.name} sizes="48px" className="object-top" /></div>
                  <div className="min-w-0 flex-1"><p className="truncate font-bold leading-tight">{x.name}</p><p className="truncate text-xs text-[#13203a]/60">{x.role}</p><div className="mt-1.5"><Stars n={x.rating} /></div></div>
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
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative overflow-hidden rounded-3xl p-3 text-white sm:rounded-[2.5rem] sm:p-12">
          <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-40" />
          <div className="relative grid items-center gap-5 sm:gap-10 lg:grid-cols-[0.9fr_1.4fr]">
            <div>
              <SectionHead eyebrow="Valuable feedback" title={t.title} highlight={t.highlight} light align="left" />
              <div className="mt-4 flex items-center gap-3 sm:mt-8">
                <button aria-label="Previous" onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/30 transition hover:bg-[#dc4a12] hover:text-white hover:ring-[#dc4a12] sm:h-12 sm:w-12"><ArrowLeft className="h-5 w-5" /></button>
                <button aria-label="Next" onClick={() => setI((i + 1) % items.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/30 transition hover:bg-[#dc4a12] hover:text-white hover:ring-[#dc4a12] sm:h-12 sm:w-12"><ArrowRight className="h-5 w-5" /></button>
                <div className="ml-3 flex gap-2">{items.map((it, d) => <button key={it.name} aria-label={`Show ${it.name}`} onClick={() => setI(d)} className={`h-2.5 rounded-full transition-all ${d === i ? "w-8 bg-[#f26b2e]" : "w-2.5 bg-white/40"}`} />)}</div>
              </div>
            </div>
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl bg-white/10 sm:translate-x-3 sm:translate-y-3 sm:rounded-[2rem]" />
              <AnimatePresence mode="wait">
                <motion.figure key={cur.name} initial={{ opacity: 0, x: 40, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -40, rotate: -1.5 }} transition={{ duration: 0.5 }}
                  className="relative grid grid-cols-[4.5rem_1fr] items-start gap-x-3 gap-y-2.5 rounded-3xl bg-white p-3.5 text-[#13203a] sm:grid-cols-[11rem_1fr] sm:items-stretch sm:gap-6 sm:rounded-[2rem] sm:p-8">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#ffe5d6] sm:rounded-2xl"><Img src={cur.image} alt={cur.name} sizes="180px" className="object-top" />
                    <span className="absolute bottom-1 left-1 grid h-6 w-6 place-items-center rounded-full bg-[#dc4a12] text-white sm:bottom-2 sm:left-2 sm:h-10 sm:w-10"><Quote className="h-3 w-3 fill-current sm:h-4 sm:w-4" /></span></div>
                  <div className="contents sm:flex sm:flex-col sm:justify-center">
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3"><div className="min-w-0"><p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-base font-bold leading-tight sm:text-xl">{cur.name}</p><p className="text-xs text-[#13203a]/60 sm:text-sm">{cur.role}</p></div><div className="sm:shrink-0"><Stars n={cur.rating} /></div></div>
                    <blockquote className="col-span-2 text-sm leading-snug text-[#13203a]/80 sm:mt-4 sm:text-lg sm:leading-relaxed">“{cur.quote}”</blockquote>
                    <span className="mt-2 hidden self-start rounded-full sm:mt-4 sm:inline-block bg-[#dc4a12]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#dc4a12]">Amazing service</span>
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
