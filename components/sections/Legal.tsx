import Link from "next/link";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

function Legal({ d }: { d: { title: string; updated: string; blocks: { heading: string; text: string }[] } }) {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-ink/5 sm:p-12">
          <p className="text-sm font-bold text-tang">Last updated: {d.updated}</p>
          <div className="mt-6 space-y-7">{d.blocks.map((b) => <Reveal key={b.heading}><h2 className="text-2xl">{b.heading}</h2><p className="mt-2 text-ink/70">{b.text}</p></Reveal>)}</div>
        </div>
      </div>
    </section>
  );
}
export const Privacy = () => <Legal d={content.privacy} />;
export const Terms = () => <Legal d={content.terms} />;

export function Sitemap() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {content.sitemap.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className={`die-cut h-full rounded-3xl p-6 ${["tone-sky", "tone-peach", "tone-mint", "tone-lilac"][i]}`}>
              <h2 className="text-2xl">{g.title}</h2>
              <ul className="mt-4 space-y-2">{g.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center gap-2 text-[15px] font-semibold text-ink/80 hover:text-tang"><span className="h-px w-3 bg-ink/40 transition-all group-hover:w-5 group-hover:bg-tang" />{l.label}</Link></li>)}</ul>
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
    <section className="section-y">
      <div className="container-x text-center">
        <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="gift-box" id="misc:thanks" alt="Gift box" sizes="240px" /></div>
        <h2 className="mt-4 text-5xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink/70">{t.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4"><Button href={t.cta.href}>{t.cta.label}</Button></div>
      </div>
    </section>
  );
}
