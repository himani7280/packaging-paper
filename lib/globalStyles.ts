/**
 * Site-wide styles written as Tailwind utilities (no custom CSS).
 * Every class below is a literal string so Tailwind can detect it.
 * Arbitrary variants like `[&_h1]:` target descendants of <body>.
 */

/** Page base: colours, body font size, background glow, text selection. */
export const BODY_BASE = [
  "bg-[#fbf5e9] text-[#13203a] text-[16px] leading-[1.6] antialiased overflow-x-clip bg-fixed",
  "bg-[image:radial-gradient(circle_at_12%_8%,rgba(143,160,200,0.2),transparent_34%),radial-gradient(circle_at_92%_22%,rgba(242,107,46,0.16),transparent_32%),radial-gradient(circle_at_20%_90%,rgba(220,74,18,0.1),transparent_36%)]",
  "selection:bg-[#dc4a12] selection:text-white",
].join(" ");

/** One heading scale for the whole site: each heading is capped at 3 lines on phones and 2 lines from 640px. */
export const HEADINGS = [
  "[&_:is(h1,h2,h3,h4)]:font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif]",
  "[&_:is(h1,h2,h3,h4)]:font-bold",
  "[&_:is(h1,h2,h3,h4)]:tracking-[-0.02em]",
  "[&_:is(h1,h2,h3,h4)]:[text-wrap:balance]",
  "[&_h1]:text-[clamp(1.9rem,3.8vw,3rem)]",
  "[&_h1]:leading-[1.15]",
  "[&_h2]:text-[clamp(1.7rem,3.2vw,2.4rem)]",
  "[&_h2]:leading-[1.15]",
  "[&_h3]:text-[clamp(1.2rem,1.7vw,1.5rem)]",
  "[&_h3]:leading-[1.2]",
  "[&_h4]:text-[1.1rem]",
  "[&_h4]:leading-[1.25]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[display:-webkit-box]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-box-orient:vertical]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-line-clamp:3]",
  "sm:[&_:is(h1,h2,h3):not([class*=flex])]:[-webkit-line-clamp:2]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[line-clamp:3]",
  "sm:[&_:is(h1,h2,h3):not([class*=flex])]:[line-clamp:2]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:overflow-hidden",
  "[&_:is(h1,h2,h3):not([class*=flex])]:py-[.08em]",
  "[&_:is(h1,h2,h3):not([class*=flex])]:[margin-block-end:calc(-0.08em)]",
].join(" ");

/** Hover motion for lucide icons and icon tiles (the wiggle itself lives in IconMotion). */
export const ICON_MOTION = [
  "[&_svg.lucide]:[transition:transform_.35s_cubic-bezier(.34,1.56,.64,1)]",
  "[&_svg.lucide]:origin-center",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transition:transform_.4s_cubic-bezier(.34,1.56,.64,1),box-shadow_.3s_ease,background-color_.3s_ease]",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[transform:translateY(-3px)_scale(1.12)_rotate(-6deg)]",
  "[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[box-shadow:0_10px_22px_rgba(19,32,58,.22)]",
  "[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transform:translateY(-3px)_scale(1.12)_rotate(-6deg)]",
  "[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[box-shadow:0_10px_22px_rgba(19,32,58,.22)]",
].join(" ");

/** Switches the motion above off for people who ask for reduced motion. */
export const REDUCED_MOTION = [
  "motion-reduce:[animation-duration:.01ms]!",
  "motion-reduce:[animation-iteration-count:1]!",
  "motion-reduce:[transition-duration:.01ms]!",
  "motion-reduce:[&_*]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*]:[transition-duration:.01ms]!",
  "motion-reduce:[&_*::before]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*::before]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*::before]:[transition-duration:.01ms]!",
  "motion-reduce:[&_*::after]:[animation-duration:.01ms]!",
  "motion-reduce:[&_*::after]:[animation-iteration-count:1]!",
  "motion-reduce:[&_*::after]:[transition-duration:.01ms]!",
  "motion-reduce:[&_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover]):hover]:[transform:none]!",
  "motion-reduce:[&_:is(.group,.die-cut,li,article,a,button,h1,h2,h3,h4,p):hover_:is(span,div):has(>svg.lucide):is(.grid,.inline-grid)[class*=rounded]:not([class*=group-hover])]:[transform:none]!",
].join(" ");

/** Classes for the <html> element. */
export const HTML_CLASS = "scroll-smooth scroll-pt-[110px] motion-reduce:scroll-auto";

/** Classes for the <body> element. */
export const BODY_CLASS = ["flex min-h-screen flex-col font-[family-name:var(--ff-body),ui-sans-serif,system-ui,sans-serif]", BODY_BASE, HEADINGS, ICON_MOTION, REDUCED_MOTION].join(" ");
