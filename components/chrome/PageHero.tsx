import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import type { HeroData } from "@/lib/content";

export default function PageHero({ title, parent, kind, c1, c2 }: HeroData) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-grad pb-12 pt-24 text-white sm:pb-14 sm:pt-32 lg:pb-[4.5rem] lg:pt-40 2xl:pb-20 2xl:pt-44">
      <div aria-hidden className="bg-dots-w absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-tang/30 blur-3xl" />
      <div aria-hidden className="absolute -left-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-sky/20 blur-3xl" />
      <div className="container-x grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-2 rounded-full bg-tang px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em]">
            <Link href="/" className="hover:underline">Home</Link>
            {parent && <><span>·</span><Link href={parent.href} className="hover:underline">{parent.label}</Link></>}
            <span>·</span><span className="max-w-[40ch] truncate opacity-90">{title}</span>
          </nav>
          <h1 className="mt-5 text-[clamp(2.1rem,5vw,3.75rem)]">{title}</h1>
          <div aria-hidden className="mt-5 h-3 w-40 rounded-sm bg-sun [clip-path:polygon(0_0,100%_0,96%_50%,100%_100%,0_100%,4%_50%)]" />
        </div>
        <div className="relative hidden justify-self-end lg:block">
          <div aria-hidden className="absolute inset-4 rotate-6 rounded-[2rem] bg-white/10" />
          <div className="relative h-52 w-52 overflow-hidden rounded-[2rem] ring-4 ring-white/70 shadow-2xl"><Photo kind={kind} id={`hero:${title}`} alt={title} sizes="208px" priority /></div>
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-6 w-full text-paper sm:h-8"><path fill="currentColor" d="M0 40V20l30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10 30-12 30 12 30-10 30 10V40Z" /></svg>
    </section>
  );
}
