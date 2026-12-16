import Link from "next/link";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

function Legal({ d }: { d: { title: string; updated: string; blocks: { heading: string; text: string }[] } }) {
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-7 [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! ring-1 ring-[#13203a]/5 sm:p-12">
          <p className="text-sm font-bold text-[#dc4a12]">Last updated: {d.updated}</p>
          <div className="mt-6 space-y-7">{d.blocks.map((b) => <Reveal key={b.heading}><h2 className="text-2xl">{b.heading}</h2><p className="mt-2 text-[#13203a]/70">{b.text}</p></Reveal>)}</div>
        </div>
      </div>
    </section>
  );
}
export const Privacy = () => <Legal d={content.privacy} />;
export const Terms = () => <Legal d={content.terms} />;

export function Sitemap() {
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {content.sitemap.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] h-full rounded-3xl p-6 ${["bg-[#e4e9f3]", "bg-[#ffe5d6]", "bg-[#edf0f7]", "bg-[#dfe5f1]"][i]}`}>
              <h2 className="text-2xl">{g.title}</h2>
              <ul className="mt-4 space-y-2">{g.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center gap-2 text-[15px] font-semibold text-[#13203a]/80 hover:text-[#dc4a12]"><span className="h-px w-3 bg-[#13203a]/40 transition-all group-hover:w-5 group-hover:bg-[#dc4a12]" />{l.label}</Link></li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ThankYou() {
  const t = content.thankYou;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="gift-box" id="misc:thanks" alt="Gift box" sizes="240px" /></div>
        <h2 className="mt-4 text-5xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-[#13203a]/70">{t.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4"><Button href={t.cta.href}>{t.cta.label}</Button></div>
      </div>
    </section>
  );
}
