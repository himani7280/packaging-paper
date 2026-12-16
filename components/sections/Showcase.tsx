import { ArrowRight } from "lucide-react";
import { content } from "@/lib/content";
import { Art, type ArtKind } from "@/components/ui/Art";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { twoLines } from "@/lib/text";

const T: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]", kraft: "bg-[#f0dfc2]" };

export function Materials({ limit }: { limit?: number }) {
  const m = content.materials;
  const items = limit ? m.items.slice(0, limit) : m.items;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={m.eyebrow} title={m.title} highlight={m.highlight} description={m.description} />
        <Stagger className={`mt-12 grid gap-6 sm:grid-cols-2 ${limit ? "lg:grid-cols-4" : "lg:grid-cols-4"}`} stagger={0.08}>
          {items.map((x) => (
            <StaggerItem key={x.name} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] group relative flex flex-col rounded-[1.8rem] p-4 ${T[x.tone]} transition-transform duration-500 hover:-translate-y-2`}>
              <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-2xl"><Photo kind={x.kind} id={`material:${x.name}`} alt={x.name} sizes="(max-width:640px) 100vw, 25vw" className="transition-transform duration-700 group-hover:scale-110" /></div>
              <h3 className="mt-3 flex items-start gap-2 text-lg leading-snug lg:text-base xl:text-lg"><Icon name={x.icon} className="mt-0.5 h-5 w-5 shrink-0 text-[#dc4a12]" /><span className="min-w-0">{x.name}</span></h3>
              <p className="mt-1.5 flex-1 text-sm leading-snug text-[#13203a]/70">{x.desc}</p>
              <p className="mt-2 text-[12px] font-semibold text-[#13203a]/60">Best for: {x.uses}</p>
            </StaggerItem>
          ))}
        </Stagger>
        {limit && <Reveal className="mt-8 flex justify-center"><Button href="/materials" variant="ink">Full Materials Guide</Button></Reveal>}
      </div>
    </section>
  );
}

export function Industries() {
  const d = content.industries;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={d.eyebrow} title={d.title} highlight={d.highlight} description={d.description} />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {d.items.map((x) => (
            <StaggerItem key={x.name} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] group relative flex flex-col overflow-hidden rounded-[1.8rem] p-6 ${T[x.tone]} transition-transform duration-500 hover:-translate-y-2`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!"><Icon name={x.icon} className="h-6 w-6 text-[#13203a]" /></span>
              <h3 className="mt-4 text-[1.35rem]">{x.name}</h3>
              <p className="mt-2 flex-1 text-sm text-[#13203a]/70">{x.text}</p>
              <div className="relative mt-5 h-28 shrink-0 overflow-hidden rounded-2xl ring-2 ring-white"><Photo kind={x.kind} id={`industry:${x.name}`} alt={x.name} sizes="(max-width:640px) 90vw, 22vw" className="transition-transform duration-700 group-hover:scale-110" /></div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Sustainability({ compact }: { compact?: boolean }) {
  const s = content.sustainability;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative overflow-hidden rounded-[2.5rem] p-6 text-white sm:p-12">
          <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-40" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Reveal><span className="inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#f26b2e]"><span className="h-[3px] w-8 rounded-full bg-[#f26b2e]" />{s.eyebrow}</span></Reveal>
              <Reveal delay={0.06}><h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)]">Packaging that goes <span className="text-[#f26b2e]">back to being paper</span></h2></Reveal>
              <Reveal delay={0.1}><p className="mt-5 max-w-xl text-lg text-white/75">{s.text}</p></Reveal>
              <Stagger className="mt-7 grid grid-cols-2 gap-3" stagger={0.08}>
                {s.stats.map((x) => <StaggerItem key={x.label} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15"><p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-3xl font-extrabold text-[#f26b2e]"><CountUp value={x.value} suffix={x.suffix} /></p><p className="mt-0.5 text-[13px] text-white/70">{x.label}</p></StaggerItem>)}
              </Stagger>
              <Reveal delay={0.1} className="mt-7"><Button href={s.cta.href} variant="sun">{s.cta.label}</Button></Reveal>
            </div>
            <Reveal dir="left" className="relative mx-auto aspect-square w-full max-w-sm">
              <div aria-hidden className="absolute inset-[14%] animate-[spin_26s_linear_infinite] rounded-full border-[3px] border-dashed border-[#f26b2e]/60" />
              <div className="absolute inset-[26%] grid place-items-center rounded-full bg-white/10 text-center ring-1 ring-white/20"><div><span className="text-4xl sm:text-5xl">♻</span><p className="mt-1 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-base font-bold sm:text-lg">Closed loop</p></div></div>
              {s.loop.map((l, i) => {
                const a = (i / s.loop.length) * Math.PI * 2 - Math.PI / 2;
                return <span key={l} className="absolute grid h-14 w-14 place-items-center rounded-full bg-[#f26b2e] text-center text-[10px] sm:h-16 sm:w-16 sm:text-[11px] font-extrabold uppercase leading-tight text-[#13203a] [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!" style={{ left: `${50 + 36 * Math.cos(a)}%`, top: `${50 + 36 * Math.sin(a)}%`, transform: "translate(-50%,-50%)" }}>{l}</span>;
              })}
            </Reveal>
          </div>
        </div>
        {!compact && (
          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
            {s.pledges.map((p, i) => (
              <StaggerItem key={p.title} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] rounded-3xl p-6 ${["bg-[#edf0f7]", "bg-[#e4e9f3]", "bg-[#fff0e6]", "bg-[#dfe5f1]"][i]}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#13203a] text-[#f26b2e]"><Icon name={p.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 text-xl">{p.title}</h3><p className="mt-2 text-sm text-[#13203a]/70">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}

export function CaseStudies({ limit }: { limit?: number }) {
  const c = content.cases;
  const items = limit ? c.items.slice(0, limit) : c.items;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={c.description} />
        <div className="mt-12 space-y-8">
          {items.map((x, i) => (
            <Reveal key={x.slug}>
              <article className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] grid overflow-hidden rounded-[2rem] bg-white [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5 lg:grid-cols-2 ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className={`relative grid min-h-[16rem] place-items-center p-8 ${T[x.tone]}`}>
                  <Photo kind={x.kind} id={`case:${x.slug}`} alt={x.industry} sizes="(max-width:1024px) 100vw, 50vw" />
                  <span className="absolute left-5 top-5 rounded-full bg-[#13203a] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white">{x.industry}</span>
                </div>
                <div className="p-7 sm:p-10">
                  <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-lg font-bold text-[#dc4a12]">{x.brand}</p>
                  <h3 className="mt-1 text-[clamp(1.5rem,2.4vw,2.1rem)]">{x.title}</h3>
                  <p className="mt-4 text-[15px] text-[#13203a]/70"><b className="text-[#13203a]">Challenge: </b>{x.challenge}</p>
                  <p className="mt-2 text-[15px] text-[#13203a]/70"><b className="text-[#13203a]">Solution: </b>{x.solution}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">{x.stats.map(([v, l]) => <div key={l} className="flex min-w-0 flex-col items-center rounded-2xl bg-[#f3e8d2] px-1.5 py-3 text-center sm:px-3"><dt className="whitespace-nowrap font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-extrabold text-[#dc4a12] sm:text-2xl">{v}</dt><dd className="mt-1 flex min-h-[2.2em] flex-col items-center justify-start text-[10px] font-bold uppercase leading-tight tracking-wide text-[#13203a]/60 [text-wrap:balance] sm:text-[11px]">{twoLines(l).map((ln, n) => <span key={n} className="block">{ln}</span>)}</dd></div>)}</dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {limit && <Reveal className="mt-8 flex justify-center"><Button href="/caseStudies" variant="ink">All Case Studies</Button></Reveal>}
      </div>
    </section>
  );
}

export function Awards() {
  const a = content.awards;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={a.eyebrow} title={a.title} highlight={a.highlight} description={a.description} />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {a.items.map((x) => (
            <StaggerItem key={x.title} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 group relative flex items-center gap-5 rounded-[1.8rem] p-6 ${T[x.tone]} transition-transform duration-500 hover:-translate-y-2`}>
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border-4 border-dashed border-[#13203a]/40 bg-white transition-transform duration-700 group-hover:rotate-[360deg]"><Icon name={x.icon} className="h-9 w-9 text-[#13203a]" /></span>
              <span><span className="block font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-bold leading-tight">{x.title}</span><span className="mt-1 block text-sm text-[#13203a]/65">{x.org}</span><span className="mt-2 inline-block rounded-full bg-[#13203a] px-3 py-0.5 text-xs font-extrabold text-[#f26b2e]">{x.year}</span></span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
