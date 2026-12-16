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
const T: Record<string, string> = { sky: "tone-sky", peach: "tone-peach", mint: "tone-mint", butter: "tone-butter", lilac: "tone-lilac", rose: "tone-rose" };

export function Blog() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? b.items : b.items.filter((x) => x.category === cat);
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={b.eyebrow} title={b.title} highlight={b.highlight} />
        <FilterBar options={b.categories} value={cat} onChange={setCat} />
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article key={p.slug} layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}>
                <Link href={`/blog/${p.slug}`} className="group die-cut flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-soft ring-1 ring-ink/5 transition-transform duration-500 hover:-translate-y-2">
                  <div className={`relative grid aspect-[16/10] place-items-center ${T[p.tone]}`}>
                    <div aria-hidden className="bg-dots absolute inset-0 opacity-30" />
                    <Photo kind={p.kind} id={`blog:${p.slug}`} alt={p.title} sizes="(max-width:768px) 100vw, 33vw" className="transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-3 text-xs font-semibold text-ink/50"><span>{formatDate(p.date)}</span><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.read}</span></p>
                    <h3 className="mt-2 text-[1.35rem] leading-snug">{p.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] text-ink/65">{p.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-tang">{b.readMore}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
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
