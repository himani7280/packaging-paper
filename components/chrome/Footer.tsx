import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { chrome } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { Art } from "@/components/ui/Art";
import { Social } from "./Social";
import { Loop } from "@/components/ui/Loop";

const f = chrome.footer;
const TORN = "[mask:conic-gradient(from_-45deg_at_top,#0000,#000_1deg_89deg,#0000_90deg)_top/22px_100%_repeat-x] [-webkit-mask:conic-gradient(from_-45deg_at_top,#0000,#000_1deg_89deg,#0000_90deg)_top/22px_100%_repeat-x]";
const BADGE_TONES = ["text-[#f26b2e]", "text-white", "text-[#dc4a12]", "text-[#f26b2e]"];
/** White-ink version of the logo so the navy lettering stays readable on the dark footer. */
const LOGO_ON_DARK = "/packpro-logo-light.webp";

/** Dark footer in the logo's palette: navy base, orange/yellow accents, green highlights. */
export default function Footer() {
  return (
    <footer className="relative mt-8 bg-[#13203a] text-white">
      <div aria-hidden className={`absolute inset-x-0 -top-6 h-7 bg-[#13203a] ${TORN}`} />
      <div className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] relative overflow-hidden">
        <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] absolute inset-0 opacity-30" />
        <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#dc4a12]/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#f26b2e]/15 blur-3xl" />
        <Loop kind="float" className="pointer-events-none absolute -right-10 bottom-6 hidden h-64 w-64 opacity-20 lg:block"><Art kind="box-stack" c1="#ead6b6" c2="#dc4a12" className="block h-full w-full" /></Loop>

        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 relative grid gap-8 pb-8 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${chrome.brandName} — ${chrome.tagline}`} className="inline-block transition-transform duration-300 hover:-translate-y-0.5">
              <Image src={LOGO_ON_DARK} alt={chrome.brandName} width={1200} height={357} className="h-16 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] text-white/70">{f.description}</p>
            <div className="mt-4 flex gap-2.5">{f.socials.map((s) => <Social key={s.platform} {...s} />)}</div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-5">
            {f.columns.map((col, i) => (
              <div key={col.title}>
                <h4 className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-lg font-bold text-white">{col.title}<span className={`mt-1.5 block h-[3px] w-8 rounded-full ${i === 1 ? "bg-[#f26b2e]" : "bg-[#dc4a12]"}`} /></h4>
                <ul className="mt-3 space-y-1.5 text-[15px]">
                  {col.links.map((l) => <li key={l.href}><Link href={l.href} className="group inline-flex items-center gap-2 text-white/70 transition hover:text-white"><span className="h-px w-0 bg-[#f26b2e] transition-all duration-300 group-hover:w-3" />{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-lg font-bold text-white">{f.contactTitle}<span className="mt-1.5 block h-[3px] w-8 rounded-full bg-[#f26b2e]" /></h4>
            <ul className="mt-3 space-y-2 text-[15px] text-white/75">
              <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f26b2e]" />{f.addressLines.join(" ")}</li>
              <li><a href={f.phoneHref} className="flex gap-3 hover:text-white"><Phone className="mt-1 h-4 w-4 shrink-0 text-[#f26b2e]" />{f.phone}</a></li>
              <li><a href={f.emailHref} className="flex gap-3 hover:text-white"><Mail className="mt-1 h-4 w-4 shrink-0 text-[#f26b2e]" />{f.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 relative">
          <ul className="grid grid-cols-2 gap-3 border-y border-white/10 py-4 sm:grid-cols-4">
            {f.badges.map((b, i) => <li key={b.label} className="flex items-center gap-3 text-sm font-semibold text-white/90"><span className={`grid h-10 w-10 place-items-center rounded-2xl border-2 border-dashed border-current bg-white/5 ${BADGE_TONES[i % BADGE_TONES.length]}`}><Icon name={b.icon} className="h-5 w-5" /></span>{b.label}</li>)}
          </ul>
        </div>

        <div className="relative bg-black/25">
          <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-2 py-3.5 text-[13px] text-white/65 md:flex-row">
            <p>{f.copyright} <span className="whitespace-nowrap">· Powered by <a href="https://lestow.com" target="_blank" rel="noopener noreferrer" className="font-bold text-white transition hover:text-[#f26b2e]">Lestow</a></span></p>
            <p className="hidden font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] font-bold md:block"><span className="text-[#f26b2e]">Pack Smart.</span> <span className="text-white">Grow Together.</span></p>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">{f.legalLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-[#f26b2e]">{l.label}</Link></li>)}</ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
