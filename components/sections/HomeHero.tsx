"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, Sparkles } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Hl } from "@/components/ui/Heading";

const h = content.homeHero;
const INTERVAL = 6500;

export default function HomeHero() {
  const [cur, setCur] = useState(0);
  const go = useCallback((n: number) => setCur((n + h.slides.length) % h.slides.length), []);
  useEffect(() => { const t = setTimeout(() => go(cur + 1), INTERVAL); return () => clearTimeout(t); }, [cur, go]);
  const s = h.slides[cur];

  return (
    <>
    <section className="relative isolate flex items-center overflow-hidden pt-24 text-white sm:min-h-[100svh] sm:pt-28 lg:h-[100svh] lg:min-h-[600px] lg:pt-24">
      {h.slides.map((sl, i) => (
        <div key={sl.eyebrow} aria-hidden className={`absolute inset-0 -z-20 bg-gradient-to-br ${sl.bg} transition-opacity duration-[1400ms] ${i === cur ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div aria-hidden className="bg-dots-w absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute -left-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
      <div aria-hidden className="absolute -bottom-32 right-1/4 -z-10 h-96 w-96 rounded-full bg-ink/20 blur-3xl" />

      <div className="container-x grid grid-cols-1 items-center gap-5 pb-16 sm:gap-8 sm:pb-14 lg:grid-cols-[1fr_minmax(0,1fr)] lg:gap-12 lg:pb-10">
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 36 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-soft sm:px-4 sm:py-2 sm:text-[13px] sm:tracking-[0.14em]"><Sparkles className="h-4 w-4 text-tang" />{s.eyebrow}</span>
              <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)] max-sm:text-[1.55rem]! max-sm:leading-[1.15]! sm:mt-6 [text-wrap:balance]">
                {s.highlight && s.title.includes(s.highlight) ? <>{s.title.split(s.highlight)[0]}<span className="hl-tape text-ink">{s.highlight}</span>{s.title.split(s.highlight)[1]}</> : <Hl text={s.title} />}
              </h1>
              <div className="mt-5 flex sm:mt-7">
                <Button href={s.cta.href} variant="light" className="w-auto">{s.cta.label}</Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative mx-auto mt-2 aspect-square w-full max-w-[15rem] sm:max-w-[20rem] lg:max-w-[25rem]">
          <div aria-hidden className="absolute inset-[6%] animate-spin-slow rounded-full border-2 border-dashed border-white/50" />
          <div aria-hidden className="absolute inset-[16%] rounded-full bg-white/20 backdrop-blur-sm" />
          <AnimatePresence mode="wait">
            <motion.div key={cur} className="absolute inset-0" initial={{ opacity: 0, scale: 0.6, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.7, rotate: 10 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <div className="absolute inset-[8%] overflow-hidden rounded-full ring-8 ring-white/70 shadow-[0_30px_40px_rgba(0,0,0,0.35)]"><Photo kind={s.kind} id={`slide:${cur}`} alt={s.title} sizes="(max-width:1024px) 90vw, 520px" priority={cur === 0} /></div>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={`c${cur}`} className="absolute inset-x-0 -bottom-1 flex justify-center gap-1.5 sm:bottom-0 sm:justify-start sm:gap-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.3 }}>
              {s.chips.map((c) => <span key={c} className="rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-ink shadow-lift sm:px-4 sm:py-2 sm:text-xs">✓ {c}</span>)}
            </motion.div>
          </AnimatePresence>
          <div className="absolute -right-1 bottom-14 hidden h-28 w-28 animate-spin-slow place-items-center rounded-full bg-sun text-ink shadow-lift sm:grid">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full"><defs><path id="c" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs><text fontSize="11.5" fontWeight="800" letterSpacing="2.4" fill="#13203a"><textPath href="#c">FSC® CERTIFIED · PLASTIC-FREE ·</textPath></text></svg>
            <span className="text-2xl">♻</span>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5 z-20">
        <div className="container-x flex justify-end">
          <div role="tablist" aria-label="Slides" className="flex items-center gap-2 rounded-full bg-ink/30 px-3 py-2 backdrop-blur">
            {h.slides.map((sl, i) => (
              <button key={sl.eyebrow} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}`} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all duration-500 ${i === cur ? "w-8 bg-sun" : "w-2.5 bg-white/60 hover:bg-white"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
    <div className="bg-ink text-white">
      <div className="container-x flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center sm:py-6">
        <div className="flex flex-wrap justify-start gap-x-10 gap-y-2 sm:justify-center sm:gap-y-3">
          {h.stats.map((st) => <div key={st.label} className="flex items-baseline gap-2"><span className="font-display text-2xl font-extrabold text-sun sm:text-3xl"><CountUp value={st.value} suffix={st.suffix} /></span><span className="text-sm text-white/80">{st.label}</span></div>)}
        </div>
        <a href="tel:+100000000000" className="flex items-center gap-2 text-sm font-bold"><Phone className="h-4 w-4 text-sun" />{h.phone}</a>
      </div>
    </div>
    </>
  );
}
