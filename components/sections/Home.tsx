import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/lib/content";
import { toneClass } from "@/lib/tones";
import { Loop } from "@/components/ui/Loop";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { twoLines } from "@/lib/text";

export function CategoryDuo() {
  const d = content.duo;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={d.eyebrow} title={d.title} highlight={d.highlight} />
        <Stagger className="mt-8 grid gap-6 md:grid-cols-2" stagger={0.14}>
          {d.cards.map((c) => (
            <StaggerItem key={c.title}>
              <Link href={c.href} className={`group die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 relative block overflow-hidden rounded-[2rem] p-4 sm:p-10 ${toneClass(c.tone)} transition-transform duration-500 hover:-translate-y-2`}>
                <div className="relative z-10 max-w-[16rem]">
                  <span className="rounded-full bg-[#13203a] px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">{c.count}</span>
                  <h3 className="mt-3 text-4xl sm:mt-4 sm:text-5xl">{c.title}</h3>
                  <p className="mt-2 text-sm text-[#13203a]/70 sm:mt-3 sm:text-base">{c.text}</p>
                  <span className="mt-3 inline-flex items-center gap-3 font-bold text-[#13203a] sm:mt-6">Explore<span className="grid h-10 w-10 place-items-center rounded-full bg-[#dc4a12] text-white transition-transform duration-300 group-hover:-rotate-45"><ArrowUpRight className="h-4 w-4" /></span></span>
                </div>
                <div className="relative z-0 mt-3 flex h-24 w-full items-end justify-end sm:absolute sm:-bottom-4 sm:right-0 sm:mt-0 sm:h-72 sm:w-[62%]">
                  {c.kinds.map(([k], i) => (
                    <div key={k + i} className={`absolute h-20 w-20 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]! transition-transform duration-500 sm:h-44 sm:w-44 ${["right-20 bottom-1 group-hover:-translate-x-3 group-hover:-rotate-6 sm:right-24 sm:bottom-6", "right-0 bottom-0 group-hover:translate-x-2 group-hover:rotate-6 sm:bottom-2", "right-10 top-0 group-hover:-translate-y-3 sm:right-12 sm:-top-2"][i]}`}><Photo kind={k} id={`duo:${c.title}:${i}`} alt={c.title} sizes="180px" /></div>
                  ))}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function About({ page = false }: { page?: boolean }) {
  const a = content.about;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal dir="right" className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[5/4]">
            <div aria-hidden className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-[#dfe5f1]" />
            <div className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 absolute inset-0 -rotate-2 rounded-[2.5rem] bg-[#fff0e6]" />
            <Loop kind="float" className="absolute left-[14%] top-[2%] h-[78%] w-[62%] overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind={a.kinds[0][0]} id="about:0" alt="Our packaging" sizes="(max-width:1024px) 60vw, 340px" /></Loop>
            <Loop kind="wobble" className="absolute -left-[4%] bottom-[-6%] h-[44%] w-[34%] overflow-hidden rounded-2xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind={a.kinds[1][0]} id="about:1" alt="Mailer packaging" sizes="200px" /></Loop>
            <Loop kind="wobble" delay={-2} className="absolute -right-[2%] bottom-[2%] h-[42%] w-[32%] overflow-hidden rounded-2xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind={a.kinds[2][0]} id="about:2" alt="Label packaging" sizes="200px" /></Loop>
            <div className="absolute -right-3 top-6 rotate-6 rounded-2xl bg-[#13203a] px-5 py-4 text-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!">
              <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-4xl font-extrabold text-[#f26b2e]"><CountUp value={20} suffix="+" /></p>
              <p className="text-xs text-white/75">Years of craft</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal><span className="inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#13203a]/70"><span className="h-[3px] w-8 rounded-full bg-[#dc4a12]" />{a.eyebrow}</span></Reveal>
          <Reveal delay={0.06}><h2 className="mt-4 text-[clamp(2rem,4.2vw,3.2rem)]">Your trusted partner in <span className="text-[#dc4a12]">custom packaging &amp; paper</span></h2></Reveal>
          {a.paragraphs.slice(0, page ? 2 : 1).map((p, i) => <Reveal key={i} delay={0.1}><p className="mt-5 text-lg text-[#13203a]/70">{p}</p></Reveal>)}
          <Stagger className="mt-7 grid gap-3 sm:grid-cols-3" stagger={0.1}>
            {a.points.map((p, i) => (
              <StaggerItem key={p.title} className="rounded-2xl bg-white p-4 [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5">
                <span className={`grid h-11 w-11 place-items-center rounded-xl text-[#13203a] ${["bg-[#e4e9f3]", "bg-[#ffdcc9]", "bg-[#fff0e6]"][i]}`}><Icon name={p.icon} className="h-5 w-5" /></span>
                <p className="mt-3 text-[15px] font-bold leading-tight">{p.title}</p>
                <p className="mt-1 text-[13px] text-[#13203a]/60">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6">
            {!page && <Button href={a.cta.href}>{a.cta.label}</Button>}
            <div className="grid w-full min-w-0 grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border-2 border-dashed border-[#13203a]/20 p-4 sm:w-auto sm:min-w-[18rem] sm:flex-1 sm:gap-x-6 lg:grid-cols-4">
              {a.stats.map((s) => <div key={s.label} className="min-w-0"><p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-extrabold sm:text-2xl text-[#dc4a12]"><CountUp value={s.value} suffix={s.suffix} /></p><p className="text-[11px] font-semibold uppercase tracking-wide text-[#13203a]/60">{s.label}</p></div>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  const t = ["bg-[#e4e9f3]", "bg-[#ffe5d6]", "bg-[#edf0f7]", "bg-[#dfe5f1]"];
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
          {content.stats.items.map((s, i) => (
            <StaggerItem key={s.label} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative rounded-3xl p-6 text-center ${t[i]}`}>
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#13203a] text-[#f26b2e]"><Icon name={s.icon} className="h-6 w-6" /></span>
              <p className="mt-3 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-4xl font-extrabold sm:text-5xl"><CountUp value={s.value} decimals={"decimals" in s ? (s.decimals as number) : 0} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm font-semibold leading-snug text-[#13203a]/65">{twoLines(s.label).map((ln, n) => <span key={n} className="block">{ln}</span>)}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
