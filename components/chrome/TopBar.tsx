"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { chrome } from "@/lib/content";
import { useScrolled } from "./useScrolled";
import { Loop } from "@/components/ui/Loop";

/** Slim announcement bar above the navbar. Collapses once the page is scrolled. */
export default function TopBar() {
  const scrolled = useScrolled();
  const a = chrome.announcement;
  return (
    <div className={`hidden overflow-hidden bg-[#13203a] text-[13px] text-white transition-all duration-500 md:block ${scrolled ? "max-h-0" : "max-h-10"}`}>
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex h-10 items-center justify-between gap-4">
        <a href={chrome.phoneHref} className="hidden items-center gap-2 text-white/80 hover:text-white md:flex"><Phone className="h-3.5 w-3.5 text-[#f26b2e]" />{chrome.phone}</a>
        <p className="mx-auto flex items-center gap-2 text-center md:mx-0"><Loop kind="pop" tag="span" className="h-2 w-2 shrink-0 rounded-full bg-[#f26b2e]" />{a.text} <Link href={a.href} className="font-bold text-[#f26b2e] hover:underline">{a.cta}</Link></p>
        <span className="hidden font-semibold text-[#f26b2e] lg:block">{a.right}</span>
      </div>
    </div>
  );
}
