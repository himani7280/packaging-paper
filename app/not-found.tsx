import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink-grad pt-28 text-white">
      <div className="container-x grid items-center gap-8 text-center lg:grid-cols-2 lg:text-left">
        <div>
          <p className="font-display text-[clamp(6rem,22vw,15rem)] font-extrabold leading-none text-sun">404</p>
          <h1 className="-mt-2 text-4xl sm:text-5xl">This box is <span className="text-tang">empty</span>.</h1>
          <p className="mt-4 max-w-md text-white/70 lg:max-w-lg">The page you are looking for was moved, folded away or never shipped. Let&apos;s get you back to something that is in stock.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start"><Button href="/">Back to Home</Button><Button href="/packaging" variant="light">Browse Packaging</Button></div>
        </div>
        <div className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-3xl ring-4 ring-white shadow-lift"><Photo kind="shipping-box" id="misc:404" alt="Empty box" sizes="240px" /></div>
      </div>
    </section>
  );
}
