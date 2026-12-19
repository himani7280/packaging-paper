"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, Sparkles } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { content } from "@/data/site";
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
    <section className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] relative isolate overflow-hidden text-white lg:flex lg:min-h-[620px] lg:items-stretch">
      <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 -z-10 opacity-30" />
      <div aria-hidden className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#dc4a12]/25 blur-3xl" />

      <div aria-hidden className="absolute inset-y-0 right-0 top-[7.5rem] hidden w-[59%] bg-[#dc4a12] lg:block [clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]" />
      <div className="relative mt-[4.75rem] h-60 overflow-hidden rounded-b-[2rem] sm:mt-20 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:top-[7.5rem] lg:mt-0 lg:h-auto lg:w-[56%] lg:rounded-none lg:[clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]">
        {h.slides.map((sl, i) => (
          <div key={sl.eyebrow} aria-hidden className={`absolute inset-0 transition-opacity duration-[1200ms] ${i === cur ? "opacity-100" : "opacity-0"}`}>
            <div className={`absolute inset-0 transition-transform ease-out ${i === cur ? "scale-100 duration-[7000ms]" : "scale-110 duration-0"}`}>
              <Photo kind={sl.kind} id={`slide:${i}`} alt="" sizes="(max-width:1024px) 100vw, 56vw" priority={i === 0} />
            </div>
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#13203a]/50 via-transparent to-transparent" />
        <AnimatePresence mode="wait">
          <motion.ul key={cur} className="absolute bottom-4 left-4 hidden flex-col gap-2 sm:flex lg:bottom-8 lg:left-[20%]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
            {s.chips.slice(0, 3).map((c) => <li key={c} className="rounded-2xl bg-white px-4 py-2 text-xs font-extrabold text-[#13203a] [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><span className="mr-1.5 text-[#dc4a12]">✓</span>{c}</li>)}
          </motion.ul>
        </AnimatePresence>
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 relative z-10 py-8 sm:py-10 lg:flex lg:items-center lg:py-0 lg:pb-12 lg:pt-44">
        <div className="lg:w-[46%]">
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <span className="inline-flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#f26b2e] sm:text-[13px]"><span className="h-[3px] w-8 rounded-full bg-[#dc4a12]" />{s.eyebrow}</span>
              <h1 className="mt-3 text-white max-sm:text-[1.75rem]! max-sm:leading-[1.15]! sm:mt-4 lg:text-[3.2rem]! lg:leading-[1.08]! [text-wrap:balance]">
                {s.highlight && s.title.includes(s.highlight) ? <>{s.title.split(s.highlight)[0]}<span className="relative inline-block z-0 before:absolute before:content-[''] before:inset-[8%_-4%_2%_-4%] before:-z-10 before:bg-[#f26b2e] before:-rotate-[1.6deg] before:rounded-[4px] before:opacity-90 text-white">{s.highlight}</span>{s.title.split(s.highlight)[1]}</> : <Hl text={s.title} />}
              </h1>
              <div className="mt-5 sm:mt-7"><Button href={s.cta.href} variant="tang" className="w-auto">{s.cta.label}</Button></div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-4 sm:mt-8">
            <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-sm font-bold tracking-widest text-white/70"><span className="text-lg text-[#f26b2e]">{String(cur + 1).padStart(2, "0")}</span> / {String(h.slides.length).padStart(2, "0")}</p>
            <div role="tablist" aria-label="Slides" className="flex items-center gap-2">
              {h.slides.map((sl, i) => (
                <button key={sl.eyebrow} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}`} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all duration-500 ${i === cur ? "w-10 bg-[#dc4a12]" : "w-2.5 bg-white/40 hover:bg-white"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    <div className="bg-[#13203a] text-white">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center sm:py-6">
        <div className="flex flex-wrap justify-start gap-x-10 gap-y-2 sm:justify-center sm:gap-y-3">
          {h.stats.map((st) => <div key={st.label} className="flex items-baseline gap-2"><span className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-2xl font-extrabold text-[#f26b2e] sm:text-3xl"><CountUp value={st.value} suffix={st.suffix} /></span><span className="text-sm text-white/80">{st.label}</span></div>)}
        </div>
        <a href="tel:+100000000000" className="flex items-center gap-2 text-sm font-bold"><Phone className="h-4 w-4 text-[#f26b2e]" />{h.phone}</a>
      </div>
    </div>
    </>
  );
}
