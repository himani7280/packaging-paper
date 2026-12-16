import { Check } from "lucide-react";
import { content, getProduct } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "./Catalog";
import { toneClass } from "@/lib/tones";
import { twoLines } from "@/lib/text";

const p = content.products;

export function ProductDetail({ slug }: { slug: string }) {
  const it = getProduct(slug)!;
  const related = p.items.filter((x) => x.category === it.category && x.slug !== it.slug).slice(0, 4);
  return (
    <>
      <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal dir="right" className="lg:sticky lg:top-32">
            <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 relative aspect-square overflow-hidden rounded-[2.5rem] ${toneClass(it.tone)}`}>
              <Photo kind={it.kind} id={`product:${it.slug}`} alt={it.name} sizes="(max-width:1024px) 100vw, 50vw" priority />
              <span className="absolute left-5 top-5 rounded-full bg-[#13203a] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white">{it.category} · {it.sub}</span>
            </div>
          </Reveal>
          <div>
            <Reveal><p className="text-lg text-[#13203a]/70">{it.description}</p></Reveal>
            <Reveal delay={0.05}>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {[["Min. order", it.moq], ["Lead time", it.lead], ["Starting price", it.price]].map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-4 [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5"><dt className="text-[11px] font-extrabold uppercase tracking-widest text-[#13203a]/50">{k}</dt><dd className="mt-1 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-bold leading-snug text-[#dc4a12]">{twoLines(v).map((ln, n) => <span key={n} className="block">{ln}</span>)}</dd></div>)}
                <div className="rounded-2xl bg-[#13203a] p-4 text-white"><dt className="text-[11px] font-extrabold uppercase tracking-widest text-[#f26b2e]">Free with order</dt><dd className="mt-1 font-bold">Dieline + digital proof</dd></div>
              </dl>
            </Reveal>
            <Reveal delay={0.08} className="mt-7 flex flex-wrap gap-3"><Button href="/getQuote">Get a Quote</Button><Button href="/sampleKit" variant="outline">Free Sample Kit</Button></Reveal>

            <Reveal className="mt-10"><h3 className="text-2xl">Key features</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">{it.features.map((f) => <li key={f} className="flex items-start gap-3 rounded-xl bg-white p-3.5 text-[15px] font-semibold [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2c4276] text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{f}</li>)}</ul>
            </Reveal>

            <Reveal className="mt-10"><h3 className="text-2xl">Specifications</h3>
              <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[#13203a]">
                {it.specs.map(([k, v], i) => <div key={k} className={`grid grid-cols-[9rem_1fr] gap-3 px-4 py-3 text-[15px] sm:grid-cols-[12rem_1fr] ${i % 2 ? "bg-[#f3e8d2]" : "bg-white"}`}><span className="font-extrabold text-[#13203a]">{k}</span><span className="text-[#13203a]/75">{v}</span></div>)}
              </div>
            </Reveal>

            <Reveal className="mt-8 grid gap-6 sm:grid-cols-2">
              <div><h3 className="text-2xl">Materials</h3><div className="mt-3 flex flex-wrap gap-2">{it.materials.map((m) => <span key={m} className="rounded-full bg-[#ead6b6] px-4 py-1.5 text-sm font-bold">{m}</span>)}</div></div>
              <div><h3 className="text-2xl">Great for</h3><ul className="mt-3 space-y-2">{it.uses.map((u) => <li key={u} className="flex items-center gap-2 font-semibold"><Icon name="Sparkles" className="h-4 w-4 text-[#dc4a12]" />{u}</li>)}</ul></div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-3xl">More {it.category.toLowerCase()} you may like</h3>
          <div className="mt-8 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">{related.map((r, i) => <ProductCard key={r.slug} item={r} i={i} />)}</div>
        </div>
      </section>
    </>
  );
}
