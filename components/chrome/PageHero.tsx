import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import type { HeroData } from "@/lib/content";

const CUT = "lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]";

/** Inner-page banner: navy panel with the title on the left, diagonal photo with an orange edge on the right. */
export default function PageHero({ title, parent, kind }: HeroData) {
  return (
    <section className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] relative isolate overflow-hidden text-white lg:flex lg:min-h-[25rem] lg:items-stretch">
      <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 -z-10 opacity-30" />
      <div aria-hidden className="absolute -left-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#dc4a12]/25 blur-3xl" />

      <div aria-hidden className={`absolute inset-y-0 right-0 top-[7.5rem] hidden w-[53%] bg-[#dc4a12] lg:block ${CUT}`} />
      <div className={`relative mt-[4.75rem] h-36 overflow-hidden rounded-b-[2rem] sm:mt-20 sm:h-48 lg:absolute lg:inset-y-0 lg:right-0 lg:top-[7.5rem] lg:mt-0 lg:h-auto lg:w-1/2 lg:rounded-none ${CUT}`}>
        <Photo kind={kind} id={`hero:${title}`} alt={title} sizes="(max-width:1024px) 100vw, 50vw" priority />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#13203a]/40 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 relative z-10 py-7 sm:py-9 lg:flex lg:items-center lg:py-0 lg:pb-12 lg:pt-44">
        <div className="lg:w-[calc(50%-1rem)]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f26b2e] sm:text-xs">
            <span aria-hidden className="mr-1 h-[3px] w-7 rounded-full bg-[#dc4a12]" />
            <Link href="/" className="hover:text-white">Home</Link>
            {parent && <><span className="text-white/50">/</span><Link href={parent.href} className="hover:text-white">{parent.label}</Link></>}
          </nav>
          <h1 className="mt-3 text-white sm:mt-4">{title}</h1>
          <div aria-hidden className="mt-4 h-2.5 w-32 rounded-sm bg-[#dc4a12] [clip-path:polygon(0_0,100%_0,96%_50%,100%_100%,0_100%,4%_50%)] sm:mt-5" />
        </div>
      </div>
    </section>
  );
}
