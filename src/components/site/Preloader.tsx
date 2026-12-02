import { pics } from "./images";

const loaderEmbers = [
  { l: 22, d: 0, x: 18 },
  { l: 38, d: 0.6, x: -20 },
  { l: 50, d: 0.2, x: 14 },
  { l: 64, d: 0.9, x: -16 },
  { l: 78, d: 0.4, x: 22 },
];

/** Full-screen opening curtain that lifts once the hero assets are ready. */
export function Preloader() {
  return (
    <div
      aria-hidden
      className="site-preloader fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink text-ink-foreground"
    >
      <div className="bg-dots absolute inset-0 text-ink-foreground/[0.06]" />
      <div className="flame-glow flame-pulse pointer-events-none absolute size-[75vw] max-w-[620px] rounded-full blur-3xl" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {loaderEmbers.map((e) => (
          <span
            key={e.l}
            className="ember absolute bottom-[18%] size-1.5 rounded-full bg-primary"
            style={{ left: `${e.l}%`, animationDelay: `${e.d}s`, ["--ember-x" as string]: `${e.x}px` }}
          />
        ))}
      </div>

      <div className="preloader-core relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative grid size-44 place-items-center sm:size-52">
          <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-primary/55" />
          <div className="flame-pulse absolute inset-3 rounded-full border border-ink-foreground/15" />
          <div className="relative rounded-xl bg-ink-foreground px-5 py-3.5 shadow-2xl">
            <img
              src={pics.logo.src}
              width={pics.logo.w}
              height={pics.logo.h}
              alt=""
              fetchPriority="high"
              className="h-20 w-auto sm:h-24"
            />
          </div>
        </div>

        <p className="eyebrow mt-8 flex items-center gap-3 text-primary">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          Igniting the grill
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
        </p>

        <div className="mt-4 h-1 w-52 overflow-hidden rounded-full bg-ink-foreground/15 sm:w-64">
          <div className="preloader-bar h-full w-full origin-left scale-x-0 bg-primary" />
        </div>

        <p className="mt-4 font-serif text-lg italic text-ink-muted">
          Big Flavour. Real Fire.
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
    </div>
  );
}
