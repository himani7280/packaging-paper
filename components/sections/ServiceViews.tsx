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
const T: Record<string, string> = { sky: "tone-sky", peach: "tone-peach", mint: "tone-mint", butter: "tone-butter", lilac: "tone-lilac", rose: "tone-rose", kraft: "tone-kraft" };

export function Services({ limit }: { limit?: number }) {
  const items = limit ? s.items.slice(0, limit) : s.items;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} description={s.description} />
        <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {items.map((it, i) => (
            <StaggerItem key={it.slug}>
              <Link href={`/service/${it.slug}`} className={`group die-cut relative flex h-full flex-col overflow-hidden rounded-[1.8rem] p-6 pb-5 ${T[it.tone]} transition-transform duration-500 hover:-translate-y-2`}>
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-sun transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon name={it.icon} className="h-7 w-7" /></span>
                  <span className="font-display text-5xl font-extrabold text-ink/10">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-[1.7rem]">{it.title}</h3>
                <p className="mt-2 flex-1 text-ink/70">{it.short}</p>
                <div className="relative mt-4 flex items-end justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold">{s.readMore}<span className="grid h-8 w-8 place-items-center rounded-full bg-tang text-white transition-transform duration-300 group-hover:-rotate-45"><ArrowUpRight className="h-4 w-4" /></span></span>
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
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className={`die-cut stitch relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-[2rem] ${T[it.tone]}`}>
            <Photo kind={it.kind} id={`service:${it.slug}`} alt={it.title} sizes="(max-width:1024px) 100vw, 60vw" priority />
          </div>
          <div className="mt-8 space-y-4 text-lg text-ink/75">{it.description.map((d, i) => <Reveal key={i}><p>{d}</p></Reveal>)}</div>
          <h3 className="mt-10 text-3xl">Why it works</h3>
          <Stagger className="mt-5 grid gap-3 sm:grid-cols-2" stagger={0.08}>
            {it.benefits.map((b) => <StaggerItem key={b} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-bold shadow-soft"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-grass text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>{b}</StaggerItem>)}
          </Stagger>
          <h3 className="mt-10 text-3xl">What is included</h3>
          <div className="mt-5 flex flex-wrap gap-2.5">{it.includes.map((x) => <span key={x} className="rounded-full border-2 border-ink px-5 py-2 text-sm font-extrabold">{x}</span>)}</div>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="bg-ink-grad rounded-[2rem] p-7 text-white">
            <h4 className="font-display text-2xl">Start this service</h4>
            <p className="mt-2 text-sm text-white/70">Tell us about your pack and we will reply within a working day.</p>
            <div className="mt-5"><Button href="/getQuote" variant="sun">Get a Quote</Button></div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/5">
            <h4 className="font-display text-xl">Other services</h4>
            <ul className="mt-4 space-y-1">{others.map((o) => <li key={o.slug}><Link href={`/service/${o.slug}`} className="flex items-center justify-between rounded-xl px-3 py-2.5 font-bold transition hover:bg-paper-2"><span className="flex items-center gap-3"><Icon name={o.icon} className="h-4 w-4 text-tang" />{o.title}</span><ArrowUpRight className="h-4 w-4 opacity-40" /></Link></li>)}</ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
