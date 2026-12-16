import { ArrowRight } from "lucide-react";
import { content } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const T: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]", kraft: "bg-[#f0dfc2]" };
const NUM = ["bg-[#8fa0c8]", "bg-[#dc4a12]", "bg-[#2c4276]", "bg-[#6f86b8]", "bg-[#f09a6c]", "bg-[#f26b2e]"];

export function Process({ long }: { long?: boolean }) {
  const p = content.process;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9! relative">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} description={p.description} />
        <ol className={`mt-8 grid gap-6 ${long ? "md:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {p.steps.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 0.08} className="relative">
              <span className={`absolute left-1/2 top-0 z-20 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-sm font-extrabold text-white ring-4 ring-[#fbf5e9] ${NUM[i % NUM.length]}`}>{s.number}</span>
              <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] group relative h-full rounded-3xl p-6 pt-12 text-center ${T[s.tone]} transition-transform duration-500 hover:-translate-y-2`}>
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110"><Icon name={s.icon} className="h-9 w-9 text-[#13203a]" /></span>
                <h3 className="mt-4 text-xl">{s.title}</h3>
                <p className="mt-2 text-[14.5px] text-[#13203a]/65">{s.text}</p>
              </div>
              {!long && i % 3 !== 2 && i < p.steps.length - 1 && <span aria-hidden className="absolute -right-5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white text-[#dc4a12] [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! lg:grid"><ArrowRight className="h-4 w-4" /></span>}
            </Reveal>
          ))}
        </ol>
        {!long && <Reveal className="mt-8 flex justify-center"><Button href={p.cta.href} variant="ink">{p.cta.label}</Button></Reveal>}
      </div>
    </section>
  );
}

export function Timeline() {
  const t = content.timeline;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} />
        <div className="relative mx-auto mt-10 max-w-4xl">
          <div aria-hidden className="absolute bottom-0 left-5 top-0 w-0 border-l-[3px] border-dashed border-[#13203a]/25 md:left-1/2" />
          <ul className="space-y-10">
            {t.items.map((it, i) => (
              <Reveal as="li" key={it.year} dir={i % 2 ? "left" : "right"} className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
                <span className={`absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full bg-[#dc4a12] font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-[11px] font-extrabold text-white ring-4 ring-[#fbf5e9] md:top-2 ${i % 2 ? "md:-left-5" : "md:left-auto md:-right-5"}`}>{it.year.slice(2)}</span>
                <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 rounded-3xl p-6 ${["bg-[#e4e9f3]", "bg-[#fff0e6]", "bg-[#edf0f7]", "bg-[#dfe5f1]", "bg-[#ffe5d6]", "bg-[#ffdcc9]"][i % 6]}`}>
                  <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-3xl font-extrabold text-[#13203a]">{it.year}</p>
                  <h3 className="mt-1 text-xl">{it.title}</h3>
                  <p className="mt-2 text-[#13203a]/70">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Mission() {
  const m = content.mission;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid gap-6 lg:grid-cols-2">
        {[m.mission, m.vision].map((x, i) => (
          <Reveal key={x.title} dir={i ? "left" : "right"}>
            <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(255,255,255,0.38)] -outline-offset-10 relative h-full overflow-hidden rounded-[2rem] p-8 sm:p-12 ${i ? "bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] text-white" : "bg-[#dc4a12] text-white"}`}>
              <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-40" />
              <div className="relative">
                <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">{x.eyebrow}</span>
                <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.8rem)]">{x.title}</h2>
                <p className="mt-4 text-lg text-white/85">{x.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeatureGrid({ head, items, cols = "lg:grid-cols-3" }: { head: React.ReactNode; items: { icon: string; title: string; text: string; tone: string }[]; cols?: string }) {
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {head}
        <Stagger className={`mt-8 grid gap-6 sm:grid-cols-2 ${cols}`} stagger={0.09}>
          {items.map((v, i) => (
            <StaggerItem key={v.title} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] group relative rounded-[1.8rem] p-7 ${T[v.tone]} transition-transform duration-500 hover:-translate-y-2`}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#13203a] text-[#f26b2e] transition-transform duration-500 group-hover:rotate-[-8deg]"><Icon name={v.icon} className="h-7 w-7" /></span>
              <span className="absolute right-6 top-5 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-5xl font-extrabold text-[#13203a]/10">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-2xl">{v.title}</h3>
              <p className="mt-2 text-[#13203a]/70">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Values() {
  const v = content.values;
  return <FeatureGrid head={<SectionHead eyebrow={v.eyebrow} title={v.title} />} items={v.items} />;
}
export function WhyChoose() {
  const w = content.why;
  return <FeatureGrid head={<SectionHead eyebrow={w.eyebrow} title={w.title} highlight={w.highlight} description={w.description} />} items={w.items} />;
}
