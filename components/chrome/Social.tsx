import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const map = { instagram: FaInstagram, facebook: FaFacebookF, linkedin: FaLinkedinIn, youtube: FaYoutube } as const;

export function Social({ platform, href, tone = "dark" }: { platform: string; href: string; tone?: "dark" | "light" }) {
  const I = map[platform as keyof typeof map] ?? FaInstagram;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={platform} className={`grid h-10 w-10 place-items-center rounded-full transition hover:-translate-y-1 hover:bg-[#dc4a12] hover:text-white ${tone === "light" ? "bg-[#13203a] text-white" : "bg-white/10 text-white"}`}><I className="h-4 w-4" /></a>
  );
}
