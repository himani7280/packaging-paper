"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Heading";

const f = content.faq;
const BADGE = ["bg-tang", "bg-sky", "bg-grass", "bg-lilac"];

export function Faq({ limit }: { limit?: number }) {
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const all = limit ? [{ title: "Popular", items: f.groups.flatMap((g) => g.items).filter((_, i) => i % 3 === 0).slice(0, limit) }] : f.groups;
  const g = all[group];
  return (
    <section className="section-y">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div className="lg:sticky lg:top-32">
          <SectionHead eyebrow={f.eyebrow} title={f.title} highlight={f.highlight} description={f.description} align="left" />
          <div className="die-cut tone-butter relative mt-8 overflow-hidden rounded-[2rem] p-6 pr-32">
            <p className="font-display text-xl font-bold">Still curious?</p>
            <p className="mt-1 text-sm text-ink/70">A packaging expert is a call away.</p>
            <div className="mt-4"><Button href="/contact" small>Talk to us</Button></div>
            <div className="absolute -bottom-3 -right-4 h-32 w-32 animate-wobble overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="mailer" id="misc:faq" alt="Packaging" sizes="240px" /></div>
          </div>
        </div>
        <div>
          {all.length > 1 && <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">{all.map((x, i) => <button key={x.title} onClick={() => { setGroup(i); setOpen(0); }} aria-pressed={group === i} className={`whitespace-nowrap rounded-full border-2 px-5 py-2 text-sm font-bold transition ${group === i ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/70 hover:border-ink"}`}>{x.title}</button>)}</div>}
          <ul className="mt-5 space-y-3">
            {g.items.map((it, i) => {
              const o = open === i;
              return (
                <li key={it.q} className={`overflow-hidden rounded-2xl border-2 transition-colors ${o ? "border-ink bg-tang/10" : "border-transparent bg-white shadow-soft"}`}>
                  <button onClick={() => setOpen(o ? null : i)} aria-expanded={o} className="flex w-full items-center gap-4 p-4 text-left sm:p-5">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display font-extrabold text-white ${BADGE[i % 4]}`}>?</span>
                    <span className="flex-1 font-display text-lg font-bold leading-snug">{it.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${o ? "rotate-180 text-tang" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {o && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 pl-[4.5rem] text-[15.5px] text-ink/70">{it.a}</p></motion.div>}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          {limit && <p className="mt-5 text-center"><Link href="/faqs" className="font-bold text-tang underline-offset-4 hover:underline">See all FAQs →</Link></p>}
        </div>
      </div>
    </section>
  );
}
