"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useScrolled } from "./useScrolled";
import { chrome } from "@/lib/content";
import { Button } from "@/components/ui/Button";

type Item = { label: string; href: string; children?: { label: string; href: string; text: string }[] };
const nav = chrome.nav as Item[];

/** Main navigation bar (logo, links, CTA) plus the mobile menu overlay. */
export default function Navbar() {
  const path = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => { setOpen(false); setSub(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  const active = (i: Item) => (i.href === "/" ? path === "/" : path === i.href || path.startsWith(i.href + "/") || i.children?.some((c) => path === c.href));

  return (
    <>
      <header>
        <div className={`transition-all duration-500 ${scrolled ? "bg-[#fbf5e9]/95 [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]! backdrop-blur-xl" : "bg-[#fbf5e9]"}`}>
          <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-all duration-500 xl:gap-4 ${scrolled ? "h-[4.2rem]" : "h-20"}`}>
            <Link href="/" className="flex shrink-0 items-center" aria-label={`${chrome.brandName} — ${chrome.tagline}`}>
              <Image src={chrome.logo} alt={chrome.brandName} width={1200} height={357} priority className={`w-auto transition-all duration-500 hover:scale-105 ${scrolled ? "h-9 xl:h-11" : "h-11 xl:h-[3.25rem]"}`} />
            </Link>

            <nav className="hidden min-w-0 items-center gap-0 lg:flex xl:gap-1" aria-label="Main">
              {nav.map((it) => (
                <div key={it.label} className="group relative">
                  <Link href={it.href} className={`relative isolate flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-bold transition-colors xl:px-4 xl:py-2.5 xl:text-[15px] ${active(it) ? "text-white" : "text-[#13203a]/80 hover:text-[#13203a]"}`}>
                    {active(it) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-[#13203a]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                    {it.label}
                    {it.children && <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />}
                  </Link>
                  {it.children && (
                    <div className="invisible absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="die-cut [-webkit-mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] [mask:radial-gradient(circle_14px_at_0_0,#0000_98%,#000)_top_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_0,#0000_98%,#000)_top_right/51%_51%_no-repeat,radial-gradient(circle_14px_at_0_100%,#0000_98%,#000)_bottom_left/51%_51%_no-repeat,radial-gradient(circle_14px_at_100%_100%,#0000_98%,#000)_bottom_right/51%_51%_no-repeat] rounded-2xl border-2 border-[#13203a] bg-white p-2 [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!">
                        {it.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="group/i flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#f3e8d2]">
                            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 rounded-[3px] bg-[#dc4a12] transition-transform group-hover/i:rotate-[135deg]" />
                            <span><span className="block text-[15px] font-bold text-[#13203a]">{c.label}</span><span className="block text-xs text-[#13203a]/55">{c.text}</span></span>
                          </Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <div className="hidden sm:block"><Button href={chrome.headerCta.href} small>{chrome.headerCta.label}</Button></div>
              <button aria-label="Open menu" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-2xl bg-[#13203a] text-white lg:hidden"><Menu className="h-5 w-5" /></button>
            </div>
          </div>
          <div aria-hidden className="h-[5px] w-full bg-[repeating-linear-gradient(135deg,#dc4a12_0_14px,#f0773a_14px_28px,#13203a_28px_42px)] opacity-90" />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[150] lg:hidden">
          <motion.button aria-label="Close menu" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0 h-full w-full bg-black/55 backdrop-blur-[2px]" />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] absolute inset-y-0 right-0 w-[82%] max-w-sm overflow-y-auto text-white shadow-2xl">
            <div aria-hidden className="bg-[image:radial-gradient(rgba(255,255,255,.18)_1.4px,transparent_1.4px)] bg-[size:18px_18px] pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative flex min-h-full flex-col px-5 pb-6 pt-4">
              <div className="flex items-center justify-between">
                <Image src="/packpro-logo-light.webp" alt={chrome.brandName} width={1200} height={357} className="h-10 w-auto" />
                <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f26b2e] text-[#13203a]"><X className="h-5 w-5" /></button>
              </div>
              <nav className="mt-6 flex-1" aria-label="Mobile">
                <ul>
                  {nav.map((it, i) => (
                    <motion.li key={it.label} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }} className="border-b border-white/10">
                      <div className="flex items-center justify-between">
                        <Link href={it.href} className={`flex flex-1 items-baseline gap-3 py-3.5 font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-2xl font-bold leading-none ${active(it) ? "text-[#f26b2e]" : ""}`}><span className="text-xs font-bold text-[#dc4a12]">{String(i + 1).padStart(2, "0")}</span>{it.label}</Link>
                        {it.children && <button aria-label={`Toggle ${it.label}`} onClick={() => setSub(sub === it.label ? null : it.label)} className={`grid h-9 w-9 place-items-center rounded-full bg-white/10 transition ${sub === it.label ? "rotate-45 bg-[#dc4a12]" : ""}`}>+</button>}
                      </div>
                      <AnimatePresence initial={false}>
                        {it.children && sub === it.label && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="flex flex-wrap gap-2 pb-4">{it.children.map((c) => <Link key={c.href} href={c.href} className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-[#13203a]">{c.label}</Link>)}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-6 flex flex-col gap-4">
                <Button href={chrome.headerCta.href} variant="sun">{chrome.headerCta.label}</Button>
                <a href={chrome.phoneHref} className="flex items-center gap-2 text-white/80"><Phone className="h-4 w-4 text-[#f26b2e]" />{chrome.phone}</a>
              </div>
            </div>
          </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
