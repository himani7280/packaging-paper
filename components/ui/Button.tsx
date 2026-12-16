import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "tang" | "ink" | "light" | "outline" | "sun";

const styles: Record<Variant, { btn: string; dot: string }> = {
  tang: { btn: "bg-tang text-white hover:bg-tang-dark", dot: "bg-white text-tang" },
  ink: { btn: "bg-ink text-white hover:bg-ink-3", dot: "bg-tang text-white" },
  light: { btn: "bg-white text-ink hover:bg-paper-2", dot: "bg-tang text-white" },
  sun: { btn: "bg-sun text-ink hover:bg-white", dot: "bg-ink text-white" },
  outline: { btn: "border-2 border-ink/80 text-ink hover:bg-ink hover:text-white", dot: "bg-ink text-white" },
};

export function Button({
  href, children, variant = "tang", className = "", type, small = false,
}: { href?: string; children: ReactNode; variant?: Variant; className?: string; type?: "button" | "submit"; small?: boolean }) {
  const s = styles[variant];
  const cls = `group inline-flex items-center gap-3 rounded-full ${small ? "py-1.5 pl-5 pr-1.5 text-[13px]" : "py-1.5 pl-5 pr-1.5 text-[13px] sm:py-2 sm:pl-6 sm:pr-2 sm:text-sm"} max-w-full whitespace-nowrap font-bold transition-all duration-300 active:scale-[0.97] ${s.btn} ${className}`;
  const dot = <span className={`grid ${small ? "h-8 w-8" : "h-10 w-10"} shrink-0 place-items-center rounded-full ${s.dot} transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45`}><ArrowRight className="h-4 w-4" /></span>;
  if (href) return <Link href={href} className={cls}>{children}{dot}</Link>;
  return <button type={type ?? "button"} className={cls}>{children}{dot}</button>;
}
