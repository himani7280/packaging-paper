import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function CategoryDuo() {
  const d = content.duo;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={d.eyebrow} title={d.title} highlight={d.highlight} />
        <Stagger className="mt-8 grid gap-6 md:grid-cols-2" stagger={0.14}>
          {d.cards.map((c) => (
            <StaggerItem key={c.title}>
              <Link href={c.href} className={`group die-cut stitch relative block overflow-hidden rounded-[2rem] p-4 sm:p-10 tone-${c.tone} transition-transform duration-500 hover:-translate-y-2`}>
                <div className="relative z-10 max-w-[16rem]">
                  <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">{c.count}</span>
                  <h3 className="mt-3 text-4xl sm:mt-4 sm:text-5xl">{c.title}</h3>
                  <p className="mt-2 text-sm text-ink/70 sm:mt-3 sm:text-base">{c.text}</p>
                  <span className="mt-3 inline-flex items-center gap-3 font-bold text-ink sm:mt-6">Explore<span className="grid h-10 w-10 place-items-center rounded-full bg-tang text-white transition-transform duration-300 group-hover:-rotate-45"><ArrowUpRight className="h-4 w-4" /></span></span>
                </div>
                <div className="relative z-0 mt-3 flex h-24 w-full items-end justify-end sm:absolute sm:-bottom-4 sm:right-0 sm:mt-0 sm:h-72 sm:w-[62%]">
                  {c.kinds.map(([k], i) => (
                    <div key={k + i} className={`absolute h-20 w-20 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift transition-transform duration-500 sm:h-44 sm:w-44 ${["right-20 bottom-1 group-hover:-translate-x-3 group-hover:-rotate-6 sm:right-24 sm:bottom-6", "right-0 bottom-0 group-hover:translate-x-2 group-hover:rotate-6 sm:bottom-2", "right-10 top-0 group-hover:-translate-y-3 sm:right-12 sm:-top-2"][i]}`}><Photo kind={k} id={`duo:${c.title}:${i}`} alt={c.title} sizes="180px" /></div>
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
    <section className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal dir="right" className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[5/4]">
            <div aria-hidden className="absolute inset-0 rotate-3 rounded-[2.5rem] tone-lilac" />
            <div className="die-cut stitch absolute inset-0 -rotate-2 rounded-[2.5rem] tone-butter" />
            <div className="absolute left-[14%] top-[2%] h-[78%] w-[62%] overflow-hidden rounded-3xl ring-4 ring-white shadow-lift animate-float"><Photo kind={a.kinds[0][0]} id="about:0" alt="Our packaging" sizes="(max-width:1024px) 60vw, 340px" /></div>
            <div className="absolute -left-[4%] bottom-[-6%] h-[44%] w-[34%] overflow-hidden rounded-2xl ring-4 ring-white shadow-lift animate-wobble"><Photo kind={a.kinds[1][0]} id="about:1" alt="Mailer packaging" sizes="200px" /></div>
            <div className="absolute -right-[2%] bottom-[2%] h-[42%] w-[32%] overflow-hidden rounded-2xl ring-4 ring-white shadow-lift animate-wobble [animation-delay:-2s]"><Photo kind={a.kinds[2][0]} id="about:2" alt="Label packaging" sizes="200px" /></div>
            <div className="absolute -right-3 top-6 rotate-6 rounded-2xl bg-ink px-5 py-4 text-white shadow-lift">
              <p className="font-display text-4xl font-extrabold text-sun"><CountUp value={20} suffix="+" /></p>
              <p className="text-xs text-white/75">Years of craft</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal><span className="inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.2em] text-ink/70"><span className="h-[3px] w-8 rounded-full bg-tang" />{a.eyebrow}</span></Reveal>
          <Reveal delay={0.06}><h2 className="mt-4 text-[clamp(2rem,4.2vw,3.2rem)]">Your trusted partner in <span className="text-tang">custom packaging &amp; paper</span></h2></Reveal>
          {a.paragraphs.slice(0, page ? 2 : 1).map((p, i) => <Reveal key={i} delay={0.1}><p className="mt-5 text-lg text-ink/70">{p}</p></Reveal>)}
          <Stagger className="mt-7 grid gap-3 sm:grid-cols-3" stagger={0.1}>
            {a.points.map((p, i) => (
              <StaggerItem key={p.title} className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-ink/5">
                <span className={`grid h-11 w-11 place-items-center rounded-xl text-ink ${["tone-sky", "tone-rose", "tone-butter"][i]}`}><Icon name={p.icon} className="h-5 w-5" /></span>
                <p className="mt-3 text-[15px] font-bold leading-tight">{p.title}</p>
                <p className="mt-1 text-[13px] text-ink/60">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6">
            {!page && <Button href={a.cta.href}>{a.cta.label}</Button>}
            <div className="grid w-full min-w-0 grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border-2 border-dashed border-ink/20 p-4 sm:w-auto sm:min-w-[18rem] sm:flex-1 sm:gap-x-6 lg:grid-cols-4">
              {a.stats.map((s) => <div key={s.label} className="min-w-0"><p className="font-display text-xl font-extrabold sm:text-2xl text-tang"><CountUp value={s.value} suffix={s.suffix} /></p><p className="text-[11px] font-semibold uppercase tracking-wide text-ink/60">{s.label}</p></div>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  const t = ["tone-sky", "tone-peach", "tone-mint", "tone-lilac"];
  return (
    <section className="section-y">
      <div className="container-x">
        <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
          {content.stats.items.map((s, i) => (
            <StaggerItem key={s.label} className={`die-cut relative rounded-3xl p-6 text-center ${t[i]}`}>
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-ink text-sun"><Icon name={s.icon} className="h-6 w-6" /></span>
              <p className="mt-3 font-display text-4xl font-extrabold sm:text-5xl"><CountUp value={s.value} decimals={"decimals" in s ? (s.decimals as number) : 0} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm font-semibold text-ink/65">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
