import { content } from "@/lib/content";
import { Img } from "@/components/ui/Img";
import { SectionHead } from "@/components/ui/Heading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
export { Testimonials } from "./Testimonials";

const T = ["bg-[#e4e9f3]", "bg-[#ffe5d6]", "bg-[#edf0f7]", "bg-[#dfe5f1]", "bg-[#fff0e6]", "bg-[#ffdcc9]", "bg-[#f0dfc2]", "bg-[#e4e9f3]"];

/** Hang-tag style cards: a punched hole, a string, the portrait, then the name on the tag. */
export function Team({ limit }: { limit?: number }) {
  const t = content.team;
  const members = limit ? t.members.slice(0, limit) : t.members;
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} description={t.description} />
        <Stagger className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 min-[520px]:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {members.map((m, i) => (
            <StaggerItem key={m.slug}>
              <div className="group relative mx-auto max-w-[17rem] origin-top transition-transform duration-500 hover:[transform:rotate(-2.5deg)]">
                <span aria-hidden className="absolute -top-9 left-1/2 h-12 w-0.5 -translate-x-1/2 bg-[#13203a]/50" />
                <div className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative rounded-[1.6rem] bg-white p-3 pt-9 [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]! ring-1 ring-[#13203a]/5">
                  <span aria-hidden className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full bg-[#fbf5e9] shadow-[inset_0_2px_3px_rgba(0,0,0,.25)]" />
                  <div className={`relative aspect-[4/4.4] overflow-hidden rounded-2xl ${T[i % T.length]}`}>
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={m.image} alt={m.name} sizes="(max-width:640px) 80vw, 280px" className="object-top" /></div>
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#13203a]/90 p-4 text-[13px] italic text-white transition-transform duration-500 group-hover:translate-y-0">“{m.quote}”</div>
                  </div>
                  <div className="px-1 pb-1 pt-4 text-center">
                    <h3 className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-xl font-bold">{m.name}</h3>
                    <p className="text-sm font-semibold text-[#dc4a12]">{m.role}</p>
                    <p className="mt-2 text-[13px] text-[#13203a]/60">{m.bio}</p>
                    <div aria-hidden className="mt-3 flex justify-center gap-1">{Array.from({ length: 12 }).map((_, k) => <span key={k} className="h-1 w-2 rounded-sm bg-[#13203a]/80" style={{ opacity: 0.25 + ((k * 7) % 10) / 14 }} />)}</div>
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
