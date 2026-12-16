"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { useState } from "react";
import { content, formatDate } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/Heading";
import { FilterBar } from "@/components/ui/FilterBar";

const b = content.blog;
const T: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]" };

export function Blog() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? b.items : b.items.filter((x) => x.category === cat);
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={b.eyebrow} title={b.title} highlight={b.highlight} />
        <FilterBar options={b.categories} value={cat} onChange={setCat} />
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article key={p.slug} layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}>
                <Link href={`/blog/${p.slug}`} className="group die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5 transition-transform duration-500 hover:-translate-y-2">
                  <div className={`relative grid aspect-[16/10] place-items-center ${T[p.tone]}`}>
                    <div aria-hidden className="bg-[image:radial-gradient(rgba(19,32,58,.14)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-30" />
                    <Photo kind={p.kind} id={`blog:${p.slug}`} alt={p.title} sizes="(max-width:768px) 100vw, 33vw" className="transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#13203a] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-3 text-xs font-semibold text-[#13203a]/50"><span>{formatDate(p.date)}</span><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.read}</span></p>
                    <h3 className="mt-2 text-[1.35rem] leading-snug">{p.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] text-[#13203a]/65">{p.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#dc4a12]">{b.readMore}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
