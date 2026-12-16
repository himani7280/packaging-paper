import { content } from "@/lib/content";
import { Img } from "@/components/ui/Img";
import { SectionHead } from "@/components/ui/Heading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
export { Testimonials } from "./Testimonials";

const T = ["tone-sky", "tone-peach", "tone-mint", "tone-lilac", "tone-butter", "tone-rose", "tone-kraft", "tone-sky"];

/** Hang-tag style cards: a punched hole, a string, the portrait, then the name on the tag. */
export function Team({ limit }: { limit?: number }) {
  const t = content.team;
  const members = limit ? t.members.slice(0, limit) : t.members;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} description={t.description} />
        <Stagger className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 min-[520px]:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {members.map((m, i) => (
            <StaggerItem key={m.slug}>
              <div className="group relative mx-auto max-w-[17rem] origin-top transition-transform duration-500 hover:[transform:rotate(-2.5deg)]">
                <span aria-hidden className="absolute -top-9 left-1/2 h-12 w-0.5 -translate-x-1/2 bg-ink/50" />
                <div className="die-cut relative rounded-[1.6rem] bg-white p-3 pt-9 shadow-lift ring-1 ring-ink/5">
                  <span aria-hidden className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full bg-paper shadow-[inset_0_2px_3px_rgba(0,0,0,.25)]" />
                  <div className={`relative aspect-[4/4.4] overflow-hidden rounded-2xl ${T[i % T.length]}`}>
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={m.image} alt={m.name} sizes="(max-width:640px) 80vw, 280px" className="object-top" /></div>
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 p-4 text-[13px] italic text-white transition-transform duration-500 group-hover:translate-y-0">“{m.quote}”</div>
                  </div>
                  <div className="px-1 pb-1 pt-4 text-center">
                    <h3 className="font-display text-xl font-bold">{m.name}</h3>
                    <p className="text-sm font-semibold text-tang">{m.role}</p>
                    <p className="mt-2 text-[13px] text-ink/60">{m.bio}</p>
                    <div aria-hidden className="mt-3 flex justify-center gap-1">{Array.from({ length: 12 }).map((_, k) => <span key={k} className="h-1 w-2 rounded-sm bg-ink/80" style={{ opacity: 0.25 + ((k * 7) % 10) / 14 }} />)}</div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
