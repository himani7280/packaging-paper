import type { ReactNode } from "react";

/**
 * Hand-built isometric product illustrations (inline SVG) — every pack, bag and paper product on the
 * site is drawn from these, so colours can be themed per product and they animate crisply at any size.
 */
export type ArtKind =
  | "shipping-box" | "mailer" | "gift-box" | "pizza-box" | "paper-bag" | "pouch" | "tube" | "paper-roll"
  | "notebook" | "envelope" | "stickers" | "cup" | "box-stack" | "ream" | "folder" | "carton";

type P = { c1: string; c2: string; label?: string };

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

/** isometric cuboid: top-rhombus centre (cx,cy), half-width hw, height h */
function Cuboid({ cx, cy, hw, h, color, tape, children }: { cx: number; cy: number; hw: number; h: number; color: string; tape?: string; children?: ReactNode }) {
  const hd = hw * 0.577;
  const top = `${cx},${cy - hd} ${cx + hw},${cy} ${cx},${cy + hd} ${cx - hw},${cy}`;
  const left = `${cx - hw},${cy} ${cx},${cy + hd} ${cx},${cy + hd + h} ${cx - hw},${cy + h}`;
  const right = `${cx},${cy + hd} ${cx + hw},${cy} ${cx + hw},${cy + h} ${cx},${cy + hd + h}`;
  return (
    <g>
      <polygon points={left} fill={shade(color, -34)} />
      <polygon points={right} fill={shade(color, -62)} />
      <polygon points={top} fill={shade(color, 18)} />
      <polyline points={`${cx - hw},${cy} ${cx},${cy + hd} ${cx + hw},${cy}`} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
      {tape && (
        <>
          <polygon points={`${cx - 7},${cy - hd + 4} ${cx + 7},${cy - hd + 11.6} ${cx + 7},${cy + hd - 3.4} ${cx - 7},${cy + hd - 11}`} fill={tape} opacity=".92" />
          <polygon points={`${cx - 7},${cy + hd - 11} ${cx + 7},${cy + hd - 3.4} ${cx + 7},${cy + hd + h * 0.45} ${cx - 7},${cy + hd + h * 0.45 - 7.6}`} fill={tape} opacity=".92" />
        </>
      )}
      {children}
    </g>
  );
}

const Shadow = ({ cx = 120, cy = 214, rx = 78 }: { cx?: number; cy?: number; rx?: number }) => <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.2} fill="#000" opacity=".14" />;

const LeftLabel = ({ x, y, w, h, fill, text, color = "#fff" }: { x: number; y: number; w: number; h: number; fill: string; text?: string; color?: string }) => (
  <g transform={`translate(${x} ${y}) skewY(30)`}>
    <rect width={w} height={h} rx="3" fill={fill} />
    {text && <text x={w / 2} y={h / 2 + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={color} fontFamily="var(--ff-display), system-ui" letterSpacing=".5">{text}</text>}
  </g>
);
const RightLabel = ({ x, y, w, h, fill, text, color = "#fff" }: { x: number; y: number; w: number; h: number; fill: string; text?: string; color?: string }) => (
  <g transform={`translate(${x} ${y}) skewY(-30)`}>
    <rect width={w} height={h} rx="3" fill={fill} />
    {text && <text x={w / 2} y={h / 2 + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={color} fontFamily="var(--ff-display), system-ui" letterSpacing=".5">{text}</text>}
  </g>
);

function Scene({ kind, c1, c2, label }: { kind: ArtKind } & P) {
  switch (kind) {
    case "shipping-box":
      return (
        <>
          <Shadow />
          <Cuboid cx={120} cy={96} hw={70} h={86} color={c1} tape={c2}>
            <LeftLabel x={58} y={158} w={50} h={26} fill="#fff" text={label ?? "THIS WAY UP"} color={c2} />
            <RightLabel x={134} y={128} w={46} h={34} fill={c2} text="♻" />
          </Cuboid>
        </>
      );
    case "mailer":
      return (
        <>
          <Shadow rx={90} />
          <Cuboid cx={120} cy={124} hw={86} h={38} color={c1}>
            <polygon points="120,150 206,124 206,138 120,164" fill="none" />
            <RightLabel x={126} y={156} w={70} h={20} fill={c2} text={label ?? "MAILER"} />
          </Cuboid>
          <path d="M34 124 L120 94 L206 124" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
          <circle cx="120" cy="124" r="9" fill={c2} />
        </>
      );
    case "gift-box":
      return (
        <>
          <Shadow />
          <Cuboid cx={120} cy={110} hw={66} h={70} color={c1} />
          <Cuboid cx={120} cy={92} hw={72} h={22} color={shade(c1, 14)}>
            <polygon points="113,66 127,66 127,126 113,126" fill="none" />
          </Cuboid>
          <polygon points={`113,${92 - 42} 127,${92 - 42 + 8} 127,${92 + 42 - 8} 113,${92 + 42 - 16}`} fill={c2} opacity=".95" />
          <path d="M120 50c-22-24-46-4-28 10 10 8 28-2 28-10zM120 50c22-24 46-4 28 10-10 8-28-2-28-10z" fill={c2} />
          <circle cx="120" cy="52" r="7" fill={shade(c2, -30)} />
        </>
      );
    case "pizza-box":
      return (
        <>
          <Shadow rx={92} />
          <Cuboid cx={120} cy={138} hw={90} h={24} color={c1}>
            <LeftLabel x={44} y={166} w={68} h={14} fill={c2} text={label ?? "HOT & FRESH"} />
          </Cuboid>
          <circle cx="120" cy="138" r="26" fill={c2} opacity=".9" transform="translate(0 0) scale(1 .577)" style={{ transformOrigin: "120px 138px" }} />
          <text x="120" y="141" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="var(--ff-display), system-ui">PIZZA</text>
        </>
      );
    case "paper-bag":
      return (
        <>
          <Shadow rx={64} />
          <path d="M82 70 Q82 34 120 34 Q158 34 158 70" fill="none" stroke={shade(c1, -50)} strokeWidth="5" strokeLinecap="round" />
          <polygon points="66,68 174,68 182,208 58,208" fill={c1} />
          <polygon points="66,68 174,68 170,84 70,84" fill={shade(c1, 24)} />
          <polygon points="150,68 174,68 182,208 158,208" fill={shade(c1, -30)} opacity=".55" />
          <rect x="82" y="104" width="76" height="62" rx="8" fill="#fff" opacity=".92" />
          <text x="120" y="132" textAnchor="middle" fontSize="13" fontWeight="800" fill={c2} fontFamily="var(--ff-display), system-ui">{label ?? "PackPro"}</text>
          <path d="M96 148h48" stroke={c2} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "pouch":
      return (
        <>
          <Shadow rx={60} />
          <path d="M70 52 H170 L178 200 Q120 216 62 200 Z" fill={c1} />
          <path d="M70 52 H170 L172 70 H68 Z" fill={shade(c1, 22)} />
          <path d="M72 78 H168" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" strokeDasharray="4 4" />
          <rect x="84" y="102" width="72" height="56" rx="28" fill="#fff" opacity=".9" />
          <text x="120" y="135" textAnchor="middle" fontSize="12" fontWeight="800" fill={c2} fontFamily="var(--ff-display), system-ui">{label ?? "FRESH"}</text>
          <path d="M70 52 L62 200" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
        </>
      );
    case "tube":
      return (
        <>
          <Shadow rx={48} />
          <path d="M80 62 V186 A40 12 0 0 0 160 186 V62 Z" fill={shade(c1, -30)} />
          <path d="M80 62 V186 A40 12 0 0 0 120 198 V62 Z" fill={c1} />
          <ellipse cx="120" cy="62" rx="40" ry="12" fill={shade(c1, 26)} />
          <ellipse cx="120" cy="62" rx="30" ry="8" fill={shade(c1, -18)} />
          <rect x="80" y="104" width="80" height="44" fill={c2} opacity=".95" />
          <text x="120" y="131" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="var(--ff-display), system-ui">{label ?? "TUBE"}</text>
        </>
      );
    case "paper-roll":
      return (
        <>
          <Shadow rx={86} />
          <rect x="52" y="80" width="130" height="104" fill={c1} />
          <ellipse cx="182" cy="132" rx="26" ry="52" fill={shade(c1, -40)} />
          <ellipse cx="52" cy="132" rx="26" ry="52" fill={shade(c1, 20)} />
          <ellipse cx="52" cy="132" rx="18" ry="36" fill="none" stroke={shade(c1, -36)} strokeWidth="2" />
          <ellipse cx="52" cy="132" rx="9" ry="18" fill={c2} />
          <rect x="72" y="120" width="86" height="26" fill="#fff" opacity=".9" />
          <text x="115" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill={c2} fontFamily="var(--ff-display), system-ui">{label ?? "KRAFT 80GSM"}</text>
        </>
      );
    case "notebook":
      return (
        <>
          <Shadow rx={70} />
          <g transform="rotate(-8 120 120)">
            <rect x="62" y="34" width="116" height="164" rx="10" fill={c1} />
            <rect x="62" y="34" width="16" height="164" rx="6" fill={shade(c1, -34)} />
            {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx="70" cy={52 + i * 18} r="3.4" fill="#fff" opacity=".85" />)}
            <rect x="94" y="62" width="64" height="44" rx="6" fill="#fff" opacity=".92" />
            <text x="126" y="90" textAnchor="middle" fontSize="12" fontWeight="800" fill={c2} fontFamily="var(--ff-display), system-ui">{label ?? "NOTES"}</text>
            <rect x="94" y="122" width="64" height="5" rx="2.5" fill={c2} opacity=".8" />
            <rect x="94" y="134" width="44" height="5" rx="2.5" fill="#fff" opacity=".6" />
          </g>
          <g transform="rotate(32 188 160)"><rect x="182" y="82" width="9" height="104" rx="4" fill={c2} /><polygon points="182,186 191,186 186.5,200" fill="#f1d9b5" /></g>
        </>
      );
    case "envelope":
      return (
        <>
          <Shadow rx={84} cy={200} />
          <g transform="rotate(-6 120 120)">
            <rect x="36" y="64" width="168" height="112" rx="8" fill={c1} />
            <path d="M36 72 L120 132 L204 72" fill="none" stroke={shade(c1, -50)} strokeWidth="2.5" />
            <path d="M36 172 L96 114 M204 172 L144 114" stroke={shade(c1, -40)} strokeWidth="2" />
            <circle cx="120" cy="130" r="14" fill={c2} /><text x="120" y="135" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="var(--ff-display), system-ui">F</text>
          </g>
        </>
      );
    case "stickers":
      return (
        <>
          <Shadow rx={70} />
          <circle cx="92" cy="104" r="46" fill="#fff" /><circle cx="92" cy="104" r="40" fill={c1} />
          <text x="92" y="109" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="var(--ff-display), system-ui">{label ?? "LABEL"}</text>
          <circle cx="160" cy="84" r="34" fill="#fff" /><circle cx="160" cy="84" r="29" fill={c2} />
          <path d="M146 84l10 10 18-20" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="96" y="152" width="84" height="40" rx="8" fill="#fff" /><rect x="104" y="162" width="68" height="6" rx="3" fill={c1} /><rect x="104" y="174" width="46" height="6" rx="3" fill={c2} opacity=".7" />
        </>
      );
    case "cup":
      return (
        <>
          <Shadow rx={50} />
          <polygon points="70,60 170,60 150,200 90,200" fill={c1} />
          <polygon points="150,60 170,60 150,200 134,200" fill={shade(c1, -30)} opacity=".5" />
          <rect x="64" y="46" width="112" height="16" rx="8" fill={shade(c1, 24)} />
          <polygon points="76,108 164,108 158,150 82,150" fill={c2} />
          <text x="120" y="135" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="var(--ff-display), system-ui">{label ?? "BREW"}</text>
        </>
      );
    case "box-stack":
      return (
        <>
          <Shadow rx={90} />
          <Cuboid cx={120} cy={150} hw={72} h={34} color={shade(c1, -6)} tape={c2} />
          <Cuboid cx={120} cy={112} hw={58} h={32} color={c1} tape={c2} />
          <Cuboid cx={124} cy={78} hw={42} h={28} color={shade(c1, 12)} tape={c2} />
          <RightLabel x={128} y={154} w={36} h={16} fill="#fff" text="♻" color={c2} />
        </>
      );
    case "ream":
      return (
        <>
          <Shadow rx={86} />
          <Cuboid cx={120} cy={124} hw={78} h={52} color="#fffaf0">
            <LeftLabel x={44} y={150} w={66} h={32} fill={c1} text={label ?? "A4 80 GSM"} />
          </Cuboid>
          <polygon points="120,116 198,124 198,130 120,122" fill="none" />
          <RightLabel x={126} y={160} w={64} h={14} fill={c2} text="500 SHEETS" />
        </>
      );
    case "folder":
      return (
        <>
          <Shadow rx={80} />
          <g transform="rotate(-5 120 120)">
            <rect x="48" y="52" width="76" height="148" rx="6" fill={shade(c1, -20)} />
            <rect x="116" y="52" width="76" height="148" rx="6" fill={c1} />
            <rect x="130" y="72" width="48" height="30" rx="4" fill="#fff" opacity=".92" />
            <text x="154" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill={c2} fontFamily="var(--ff-display), system-ui">{label ?? "BROCHURE"}</text>
            <rect x="130" y="120" width="48" height="5" rx="2.5" fill="#fff" opacity=".7" /><rect x="130" y="132" width="34" height="5" rx="2.5" fill="#fff" opacity=".5" />
            <rect x="60" y="70" width="52" height="64" rx="4" fill={c2} opacity=".85" />
          </g>
        </>
      );
    case "carton":
    default:
      return (
        <>
          <Shadow />
          <polygon points="120,34 174,56 120,76 66,56" fill={shade(c1, 26)} />
          <polygon points="66,56 120,76 120,206 66,184" fill={shade(c1, -34)} />
          <polygon points="120,76 174,56 174,184 120,206" fill={shade(c1, -62)} />
          <polygon points="120,34 150,46 96,66 66,56" fill={shade(c1, 40)} />
          <LeftLabel x={74} y={118} w={40} h={44} fill={c2} text={label ?? "MILK"} />
          <circle cx="146" cy="126" r="14" fill="#fff" opacity=".9" />
        </>
      );
  }
}

export function Art({ kind, c1 = "#c89a62", c2 = "#dc4a12", label, className = "" }: { kind: ArtKind; c1?: string; c2?: string; label?: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label={label ?? kind} className={className}>
      <Scene kind={kind} c1={c1} c2={c2} label={label} />
    </svg>
  );
}
