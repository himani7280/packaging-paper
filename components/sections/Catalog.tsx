"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { content, type Product } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { toneClass } from "@/lib/tones";
import { FilterBar } from "@/components/ui/FilterBar";

const p = content.products;

export function ProductCard({ item, i }: { item: Product; i: number }) {
  return (
    <Link href={`/product/${item.slug}`} className={`group die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative block overflow-hidden rounded-[1.6rem] ${toneClass(item.tone)} p-3 transition-transform duration-500 hover:-translate-y-2`}>
      <span className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-xl bg-white font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-lg font-extrabold text-[#13203a] [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!">{String(i + 1).padStart(2, "0")}</span>
      <span className="absolute left-4 top-4 z-10 rounded-full bg-[#13203a]/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">{item.sub}</span>
      <div className="relative mb-3 aspect-[1/0.92] overflow-hidden rounded-2xl">
        <Photo kind={item.kind} id={`product:${item.slug}`} alt={item.name} sizes="(max-width:520px) 100vw, 25vw" className="transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#13203a] px-4 py-3 text-white [box-shadow:0_6px_0_0_rgba(19,32,58,1)]!">
        <span className="min-w-0"><span className="block truncate font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-[17px] font-bold">{item.name}</span><span className="block truncate text-[11px] font-semibold text-[#f26b2e]">{item.price}</span></span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#dc4a12] transition-transform duration-300 group-hover:-rotate-45"><ArrowRight className="h-4 w-4" /></span>
      </div>
    </Link>
  );
}

export function Products({ category, featured, limit, filters }: { category?: string; featured?: boolean; limit?: number; filters?: boolean }) {
  let list = category ? p.items.filter((x) => x.category === category) : p.items;
  if (featured) list = [p.items[0], p.items[1], p.items[2], p.items[4], p.items[11], p.items[13], p.items[5], p.items[12]];
  if (limit) list = list.slice(0, limit);
  const subs = ["All", ...Array.from(new Set(list.map((x) => x.sub)))];
  const [sub, setSub] = useState("All");
  const shown = sub === "All" ? list : list.filter((x) => x.sub === sub);

  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={category ? `${category} range` : p.eyebrow} title={category ? `Our ${category.toLowerCase()} products` : p.title} highlight={category ? category.toLowerCase() : p.highlight} description={p.description} />
        {filters && subs.length > 2 && (
          <FilterBar options={subs} value={sub} onChange={setSub} />
        )}
        <motion.div layout className={`mt-8 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 ${filters ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          <AnimatePresence mode="popLayout">
            {shown.map((it, i) => (
              <motion.div key={it.slug} layout initial={{ opacity: 0, y: 30, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.55, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                <ProductCard item={it} i={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {featured && <Reveal className="mt-8 flex justify-center"><Button href={p.cta.href} variant="ink">{p.cta.label}</Button></Reveal>}
      </div>
    </section>
  );
}
