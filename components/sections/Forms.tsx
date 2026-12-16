import { content } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { EnvForm, type FieldSpec } from "@/components/ui/Form";
import { SectionHead } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const T: Record<string, string> = { sky: "tone-sky", peach: "tone-peach", mint: "tone-mint", butter: "tone-butter", lilac: "tone-lilac", rose: "tone-rose" };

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
    <section className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="die-cut relative rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-ink/5 sm:p-10">
            <SectionHead eyebrow={q.eyebrow} title={q.title} highlight={q.highlight} description={q.text} align="left" />
            <EnvForm fields={fields} submit={q.form.submit} errors={q.form.errors} className="mt-8" />
          </div>
        </Reveal>
        <div className="space-y-6">
          <div className="bg-ink-grad die-cut relative overflow-hidden rounded-[2rem] p-7 text-white">
            <div aria-hidden className="bg-dots-w absolute inset-0 opacity-40" />
            <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="shipping-box" id="misc:quote" alt="Shipping box" sizes="240px" /></div>
            <h3 className="relative mt-2 text-center text-2xl">What happens next?</h3>
            <ul className="relative mt-5 space-y-3">{q.perks.map((p) => <li key={p.label} className="flex items-center gap-3 font-bold"><span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-ink"><Icon name={p.icon} className="h-5 w-5" /></span>{p.label}</li>)}</ul>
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
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} description={s.text} />
        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
          {s.includes.map((x, i) => (
            <StaggerItem key={x.title} className={`die-cut stitch rounded-3xl p-6 ${["tone-sky", "tone-peach", "tone-mint", "tone-lilac"][i]}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-sun"><Icon name={x.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 text-xl">{x.title}</h3><p className="mt-2 text-sm text-ink/70">{x.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10">
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2.2rem] bg-white shadow-lift ring-1 ring-ink/5 lg:grid-cols-[0.9fr_1.3fr]">
            <div className="kraft-bg relative grid place-items-center p-8">
              <div aria-hidden className="stitch absolute inset-4 rounded-2xl" />
              <div className="relative text-center">
                <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="box-stack" id="misc:sample" alt="Sample kit" sizes="240px" /></div>
                <p className="mt-2 font-display text-3xl font-extrabold text-ink">100% free</p>
                <p className="text-sm font-semibold text-ink/70">Delivered in 3–5 working days</p>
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
    <section className="section-y">
      <div className="container-x">
        <Stagger className="grid gap-4 md:grid-cols-3" stagger={0.1}>
          {c.cards.map((x) => (
            <StaggerItem key={x.title}>
              {(() => {
                const inner = (<><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-sun transition-transform duration-500 group-hover:rotate-[-10deg]"><Icon name={x.icon} className="h-6 w-6" /></span><span><span className="block font-display text-lg font-bold text-tang">{x.title}</span><span className="block font-bold leading-snug">{x.text}</span>{x.sub && <span className="block text-sm text-ink/60">{x.sub}</span>}</span></>);
                const cls = `group die-cut flex h-full items-center gap-4 rounded-3xl p-5 ${T[x.tone]} transition-transform duration-500 hover:-translate-y-1.5`;
                return x.href ? <a href={x.href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>;
              })()}
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="die-cut rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-ink/5 sm:p-10">
              <SectionHead eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={c.text} align="left" />
              <EnvForm fields={fields} submit={c.form.submit} errors={c.form.errors} className="mt-8" />
            </div>
          </Reveal>
          <Reveal dir="left">
            <div className="bg-ink-grad die-cut relative h-full overflow-hidden rounded-[2rem] p-7 text-white">
              <div aria-hidden className="bg-dots-w absolute inset-0 opacity-40" />
              <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="mailer" id="misc:contact" alt="Mailer box" sizes="240px" /></div>
              <h3 className="relative mt-2 text-2xl">Why contact us?</h3>
              <ul className="relative mt-5 space-y-4">{c.why.map((w) => <li key={w.title} className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tang"><Icon name={w.icon} className="h-5 w-5" /></span><span><span className="block font-bold">{w.title}</span><span className="text-sm text-white/70">{w.text}</span></span></li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
