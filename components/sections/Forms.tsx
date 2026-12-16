import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { EnvForm, type FieldSpec } from "@/components/ui/Form";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const T: Record<string, string> = { sky: "bg-[#e4e9f3]", peach: "bg-[#ffe5d6]", mint: "bg-[#edf0f7]", butter: "bg-[#fff0e6]", lilac: "bg-[#dfe5f1]", rose: "bg-[#ffdcc9]" };

export function QuoteForm() {
  const q = content.quote;
  const f = q.form.fields;
  const fields: FieldSpec[] = [
    { name: "name", label: f.name, required: true },
    { name: "email", label: f.email, type: "email", required: true },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "company", label: f.company },
    { name: "product", label: f.product, type: "select", options: q.products, required: true },
    { name: "qty", label: f.qty, type: "number", required: true },
    { name: "size", label: f.size, full: true },
    { name: "message", label: f.message, type: "textarea" },
  ];
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative rounded-[2rem] bg-white p-6 [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]! ring-1 ring-[#13203a]/5 sm:p-10">
            <SectionHead eyebrow={q.eyebrow} title={q.title} highlight={q.highlight} description={q.text} align="left" />
            <EnvForm fields={fields} submit={q.form.submit} errors={q.form.errors} className="mt-8" />
          </div>
        </Reveal>
        <div className="space-y-6">
          <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative overflow-hidden rounded-[2rem] p-7 text-white">
            <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-40" />
            <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="shipping-box" id="misc:quote" alt="Shipping box" sizes="240px" /></div>
            <h3 className="relative mt-2 text-center text-2xl">What happens next?</h3>
            <ul className="relative mt-5 space-y-3">{q.perks.map((p) => <li key={p.label} className="flex items-center gap-3 font-bold"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#f26b2e] text-[#13203a]"><Icon name={p.icon} className="h-5 w-5" /></span>{p.label}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SampleKit() {
  const s = content.sample;
  const f = s.form.fields;
  const fields: FieldSpec[] = [
    { name: "name", label: f.name, required: true },
    { name: "email", label: f.email, type: "email", required: true },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "industry", label: f.industry, type: "select", options: s.industries },
    { name: "address", label: f.address, type: "textarea", required: true },
  ];
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} description={s.text} />
        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
          {s.includes.map((x, i) => (
            <StaggerItem key={x.title} className={`die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 rounded-3xl p-6 ${["bg-[#e4e9f3]", "bg-[#ffe5d6]", "bg-[#edf0f7]", "bg-[#dfe5f1]"][i]}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#13203a] text-[#f26b2e]"><Icon name={x.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 text-xl">{x.title}</h3><p className="mt-2 text-sm text-[#13203a]/70">{x.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10">
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2.2rem] bg-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]! ring-1 ring-[#13203a]/5 lg:grid-cols-[0.9fr_1.3fr]">
            <div className="bg-[#d4a972] bg-[image:repeating-linear-gradient(90deg,rgba(120,80,30,.08)_0_2px,transparent_2px_6px),radial-gradient(circle_at_20%_20%,rgba(255,255,255,.18),transparent_50%)] relative grid place-items-center p-8">
              <div aria-hidden className="outline-2 outline-dashed outline-[rgba(19,32,58,0.22)] -outline-offset-10 absolute inset-4 rounded-2xl" />
              <div className="relative text-center">
                <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="box-stack" id="misc:sample" alt="Sample kit" sizes="240px" /></div>
                <p className="mt-2 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-3xl font-extrabold text-[#13203a]">100% free</p>
                <p className="text-sm font-semibold text-[#13203a]/70">Delivered in 3–5 working days</p>
              </div>
            </div>
            <div className="p-6 sm:p-10"><h3 className="text-3xl">Where should we send it?</h3><EnvForm fields={fields} submit={s.form.submit} errors={s.form.errors} className="mt-6" /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactForm() {
  const c = content.contact;
  const f = c.form.fields;
  const fields: FieldSpec[] = [
    { name: "name", label: f.name, required: true },
    { name: "email", label: f.email, type: "email", required: true },
    { name: "phone", label: f.phone, type: "tel" },
    { name: "service", label: f.service, type: "select", options: c.form.services },
    { name: "message", label: f.message, type: "textarea", required: true },
  ];
  return (
    <section className="py-6 sm:py-9 lg:py-12 xl:py-15 2xl:py-18 [@media(min-width:1024px)_and_(max-height:760px)]:py-9!">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Stagger className="grid gap-4 md:grid-cols-3" stagger={0.1}>
          {c.cards.map((x) => (
            <StaggerItem key={x.title}>
              {(() => {
                const inner = (<><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#13203a] text-[#f26b2e] transition-transform duration-500 group-hover:rotate-[-10deg]"><Icon name={x.icon} className="h-6 w-6" /></span><span><span className="block font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-lg font-bold text-[#dc4a12]">{x.title}</span><span className="block font-bold leading-snug">{x.text}</span>{x.sub && <span className="block text-sm text-[#13203a]/60">{x.sub}</span>}</span></>);
                const cls = `group die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] flex h-full items-center gap-4 rounded-3xl p-5 ${T[x.tone]} transition-transform duration-500 hover:-translate-y-1.5`;
                return x.href ? <a href={x.href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>;
              })()}
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] rounded-[2rem] bg-white p-6 [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]! ring-1 ring-[#13203a]/5 sm:p-10">
              <SectionHead eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={c.text} align="left" />
              <EnvForm fields={fields} submit={c.form.submit} errors={c.form.errors} className="mt-8" />
            </div>
          </Reveal>
          <Reveal dir="left">
            <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] relative h-full overflow-hidden rounded-[2rem] p-7 text-white">
              <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-40" />
              <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="mailer" id="misc:contact" alt="Mailer box" sizes="240px" /></div>
              <h3 className="relative mt-2 text-2xl">Why contact us?</h3>
              <ul className="relative mt-5 space-y-4">{c.why.map((w) => <li key={w.title} className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dc4a12]"><Icon name={w.icon} className="h-5 w-5" /></span><span><span className="block font-bold">{w.title}</span><span className="text-sm text-white/70">{w.text}</span></span></li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
