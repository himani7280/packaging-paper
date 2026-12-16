import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { content, formatDate, getPost } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

type Block = { type: string; text?: string; items?: string[]; cite?: string };

export function BlogDetail({ slug }: { slug: string }) {
  const p = getPost(slug)!;
  const more = content.blog.items.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem]">
        <article className="mx-auto w-full max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-ink/60"><span className="rounded-full bg-tang px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-white">{p.category}</span><span>{formatDate(p.date)}</span><span className="flex items-center gap-1"><Clock className="h-4 w-4" />{p.read}</span><span>By {p.author}</span></div>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
            {(p.body as Block[]).map((b, i) => {
              if (b.type === "h") return <Reveal key={i}><h2 className="pt-4 text-3xl">{b.text}</h2></Reveal>;
              if (b.type === "list") return <Reveal key={i}><ul className="space-y-2">{b.items!.map((it) => <li key={it} className="flex gap-3"><span className="mt-2.5 h-2.5 w-2.5 shrink-0 rotate-45 rounded-[3px] bg-tang" />{it}</li>)}</ul></Reveal>;
              if (b.type === "quote") return <Reveal key={i}><blockquote className="die-cut stitch my-6 rounded-3xl tone-butter p-7 font-display text-2xl font-semibold text-ink">“{b.text}”<footer className="mt-3 font-sans text-sm font-semibold text-ink/60">— {b.cite}</footer></blockquote></Reveal>;
              return <Reveal key={i}><p>{b.text}</p></Reveal>;
            })}
          </div>
        </article>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="die-cut tone-peach relative overflow-hidden rounded-3xl p-6">
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl"><Photo kind={p.kind} id={`blog:${p.slug}`} alt={p.title} sizes="320px" /></div>
            <p className="mt-2 text-center font-display text-lg font-bold">Need this for your pack?</p>
            <Link href="/getQuote" className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-bold text-white hover:bg-tang">Get a Quote <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ink/5"><h4 className="font-display text-xl">More to read</h4>
            <ul className="mt-3 space-y-3">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`} className="block font-bold leading-snug hover:text-tang">{m.title}<span className="mt-0.5 block text-xs font-semibold text-ink/50">{m.read} read</span></Link></li>)}</ul></div>
        </aside>
      </div>
    </section>
  );
}
