"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type FilterBarProps = { options: string[]; value: string; onChange: (next: string) => void; label?: string; align?: "center" | "left"; className?: string };

const CHIP = "whitespace-nowrap rounded-full border-2 px-5 py-2 text-sm font-bold transition";
const CHIP_ON = "border-[#13203a] bg-[#13203a] text-white";
const CHIP_OFF = "border-[#13203a]/15 bg-white text-[#13203a]/70 hover:border-[#13203a]";

/** Filter chips on larger screens, a compact dropdown on phones. */
export function FilterBar({ options, value, onChange, label = "Filter", align = "center", className = "mt-8" }: FilterBarProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div className={className}>
      <div ref={root} className={`relative max-w-sm sm:hidden ${align === "center" ? "mx-auto" : ""}`}>
        <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-3 rounded-full border-2 border-[#13203a] bg-white px-5 py-2.5 text-sm font-bold text-[#13203a] [box-shadow:0_12px_30px_-14px_rgba(19,32,58,0.25)]!">
          <span><span className="font-semibold text-[#13203a]/55">{label}: </span>{value}</span>
          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <ul role="listbox" aria-label={label} className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border-2 border-[#13203a] bg-white p-1.5 [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!">
            {options.map((o) => (
              <li key={o} role="option" aria-selected={o === value}>
                <button type="button" onClick={() => { onChange(o); setOpen(false); }}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-bold transition ${o === value ? "bg-[#13203a] text-white" : "text-[#13203a]/80 hover:bg-[#f3e8d2]"}`}>
                  {o}{o === value && <span aria-hidden className="h-2 w-2 rounded-full bg-[#f26b2e]" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className={`hidden flex-wrap gap-2 sm:flex ${align === "center" ? "justify-center" : "justify-start"}`}>
        {options.map((o) => <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={value === o} className={`${CHIP} ${value === o ? CHIP_ON : CHIP_OFF}`}>{o}</button>)}
      </div>
    </div>
  );
}
