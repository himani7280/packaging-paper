import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { content, getService } from "@/lib/content";
import { Art, type ArtKind } from "@/components/ui/Art";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const s = content.services;
const T: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]", kraft: "bg-[#f0dfc2]" };

export function Services({ limit }: { limit?: number }) {
  const items = limit ? s.items.slice(0, limit) : s.items;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} description={s.description} />
        <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {items.map((it, i) => (
            <StaggerItem key={it.slug}>
              <Link href={`/service/${it.slug}`} className={`group die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative flex h-full flex-col overflow-hidden rounded-[1.8rem] p-6 pb-5 ${T[it.tone]} transition-transform duration-500 hover:-translate-y-2`}>
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#13203a] text-[#f26b2e] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon name={it.icon} className="h-7 w-7" /></span>
                  <span className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-5xl font-extrabold text-[#13203a]/10">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-[1.7rem] max-sm:whitespace-nowrap max-sm:text-[clamp(.95rem,4.6vw,1.4rem)]!">{it.title}</h3>
                <p className="mt-2 flex-1 text-[#13203a]/70">{it.short}</p>
                <div className="relative mt-4 flex items-end justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold">{s.readMore}<span className="grid h-8 w-8 place-items-center rounded-full bg-[#dc4a12] text-white transition-transform duration-300 group-hover:-rotate-45"><ArrowUpRight className="h-4 w-4" /></span></span>
                  <div className="relative h-24 w-28 overflow-hidden rounded-2xl ring-2 ring-white"><Photo kind={it.kind} id={`service:${it.slug}`} alt={it.title} sizes="112px" className="transition-transform duration-700 group-hover:scale-110" /></div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        {limit && <Reveal className="mt-8 flex justify-center"><Button href={s.cta.href} variant="ink">{s.cta.label}</Button></Reveal>}
      </div>
    </section>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const it = getService(slug)!;
  const others = s.items.filter((x) => x.slug !== it.slug);
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-[2rem] ${T[it.tone]}`}>
            <Photo kind={it.kind} id={`service:${it.slug}`} alt={it.title} sizes="(max-width:1024px) 100vw, 60vw" priority />
          </div>
          <div className="mt-8 space-y-4 text-lg text-[#13203a]/75">{it.description.map((d, i) => <Reveal key={i}><p>{d}</p></Reveal>)}</div>
          <h3 className="mt-10 text-3xl">Why it works</h3>
          <Stagger className="mt-5 grid gap-3 sm:grid-cols-2" stagger={0.08}>
            {it.benefits.map((b) => <StaggerItem key={b} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-bold [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2c4276] text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>{b}</StaggerItem>)}
          </Stagger>
          <h3 className="mt-10 text-3xl">What is included</h3>
          <div className="mt-5 flex flex-wrap gap-2.5">{it.includes.map((x) => <span key={x} className="rounded-full border-2 border-[#13203a] px-5 py-2 text-sm font-extrabold">{x}</span>)}</div>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] rounded-[2rem] p-7 text-white">
            <h4 className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-2xl">Start this service</h4>
            <p className="mt-2 text-sm text-white/70">Tell us about your pack and we will reply within a working day.</p>
            <div className="mt-5"><Button href="/getQuote" variant="sun">Get a Quote</Button></div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5">
            <h4 className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl">Other services</h4>
            <ul className="mt-4 space-y-1">{others.map((o) => <li key={o.slug}><Link href={`/service/${o.slug}`} className="flex items-center justify-between rounded-xl px-3 py-2.5 font-bold transition hover:bg-[#f3e8d2]"><span className="flex items-center gap-3"><Icon name={o.icon} className="h-4 w-4 text-[#dc4a12]" />{o.title}</span><ArrowUpRight className="h-4 w-4 opacity-40" /></Link></li>)}</ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
