"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Heading";
import { Loop } from "@/components/ui/Loop";
import { FilterBar } from "@/components/ui/FilterBar";

const f = content.faq;
const BADGE = ["bg-[#dc4a12]", "bg-[#8fa0c8]", "bg-[#2c4276]", "bg-[#6f86b8]"];

export function Faq({ limit }: { limit?: number }) {
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const all = limit ? [{ title: "Popular", items: f.groups.flatMap((g) => g.items).filter((_, i) => i % 3 === 0).slice(0, limit) }] : f.groups;
  const g = all[group];
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid items-start gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-12">
        <div className="lg:sticky lg:top-32">
          <SectionHead eyebrow={f.eyebrow} title={f.title} highlight={f.highlight} description={f.description} align="left" />
          <div className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] bg-[#fff0e6] relative mt-6 overflow-hidden rounded-[2rem] p-5 pr-28 sm:mt-8 sm:p-6 sm:pr-32">
            <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-bold">Still curious?</p>
            <p className="mt-1 text-sm text-[#13203a]/70">A packaging expert is a call away.</p>
            <div className="mt-4"><Button href="/contact" small>Talk to us</Button></div>
            <Loop kind="wobble" className="absolute -bottom-3 -right-4 h-24 w-24 overflow-hidden rounded-3xl sm:h-32 sm:w-32 ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="mailer" id="misc:faq" alt="Packaging" sizes="240px" /></Loop>
          </div>
        </div>
        <div>
          {all.length > 1 && <FilterBar className="" align="left" label="Topic" options={all.map((x) => x.title)} value={g.title} onChange={(t) => { setGroup(all.findIndex((x) => x.title === t)); setOpen(0); }} />}
          <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
            {g.items.map((it, i) => {
              const o = open === i;
              return (
                <li key={it.q} className={`overflow-hidden rounded-2xl border-2 transition-colors ${o ? "border-[#13203a] bg-[#dc4a12]/10" : "border-transparent bg-white [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!"}`}>
                  <button onClick={() => setOpen(o ? null : i)} aria-expanded={o} className="flex w-full items-center gap-3 p-3.5 text-left sm:gap-4 sm:p-5">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm sm:h-9 sm:w-9 sm:text-base font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] font-extrabold text-white ${BADGE[i % 4]}`}>?</span>
                    <span className="min-w-0 flex-1 break-words font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-base font-bold leading-snug sm:text-lg">{it.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${o ? "rotate-180 text-[#dc4a12]" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {o && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-4 pb-4 text-sm leading-relaxed text-[#13203a]/70 sm:px-5 sm:pb-5 sm:pl-[4.5rem] sm:text-[15.5px]">{it.a}</p></motion.div>}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          {limit && <p className="mt-5 text-center"><Link href="/faqs" className="font-bold text-[#dc4a12] underline-offset-4 hover:underline">See all FAQs →</Link></p>}
        </div>
      </div>
    </section>
  );
}
