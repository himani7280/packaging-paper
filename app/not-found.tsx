import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-[image:radial-gradient(70%_60%_at_90%_0%,rgba(220,74,18,.28),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(111,134,184,.25),transparent_60%),linear-gradient(160deg,#1d2f55_0%,#13203a_60%,#0d172b_100%)] pt-28 text-white">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid items-center gap-8 text-center lg:grid-cols-2 lg:text-left">
        <div>
          <p className="font-[family-name:var(--ff-display),ui-sans-serif,system-ui,sans-serif] text-[clamp(6rem,22vw,15rem)] font-extrabold leading-none text-[#f26b2e]">404</p>
          <h1 className="-mt-2 text-4xl sm:text-5xl">This box is <span className="text-[#dc4a12]">empty</span>.</h1>
          <p className="mt-4 max-w-md text-white/70 lg:max-w-lg">The page you are looking for was moved, folded away or never shipped. Let&apos;s get you back to something that is in stock.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start"><Button href="/">Back to Home</Button><Button href="/packaging" variant="light">Browse Packaging</Button></div>
        </div>
        <div className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-3xl ring-4 ring-white [box-shadow:0_24px_50px_-18px_rgba(19,32,58,0.35)]!"><Photo kind="shipping-box" id="misc:404" alt="Empty box" sizes="240px" /></div>
      </div>
    </section>
  );
}
