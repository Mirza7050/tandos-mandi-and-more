import { orderHref } from "./content";
import { pics, type Pic } from "./images";
import { CtaLink, container } from "./ui";

// Bottom-to-top stacking order. w/top place the layer in the assembled burger (% of the stage);
// ex/ey/er are how far it is thrown when the burger is apart (% of the layer's own size, degrees).
const layers: { key: string; label: string; pic: Pic; w: number; top: number; ex: number; ey: number; er: number }[] = [
  { key: "bottom-bun", label: "Toasted bun", pic: pics.bottomBun, w: 84, top: 67, ex: 0, ey: 190, er: 3 },
  { key: "chicken", label: "Flame-grilled chicken", pic: pics.chicken, w: 90, top: 43, ex: 5, ey: 72, er: -3 },
  { key: "tomato", label: "Tomato", pic: pics.tomato, w: 78, top: 43, ex: -8, ey: -4, er: 4 },
  { key: "jalapeno", label: "Jalapeños", pic: pics.jalapeno, w: 80, top: 44, ex: 9, ey: -95, er: -4 },
  { key: "lettuce", label: "Crisp lettuce", pic: pics.lettuce, w: 94, top: 30, ex: -6, ey: -118, er: 5 },
  { key: "top-bun", label: "Sesame bun", pic: pics.topBun, w: 84, top: 8, ex: 0, ey: -172, er: -7 },
];

export function Hero() {
  return (
    <section id="home" className="hero relative h-svh min-h-[620px] overflow-hidden bg-background">
      <div className="bg-dots absolute inset-0 text-foreground/[0.07]" aria-hidden />
      <p
        aria-hidden
        className="hero-word display pointer-events-none absolute -bottom-[0.12em] left-0 whitespace-nowrap text-[26vw] text-foreground/[0.05] lg:text-[19vw]"
      >
        Flame grilled
      </p>

      <div className={`${container} relative flex h-full flex-col pt-20 md:pt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10`}>
        <div className="hero-copy relative z-10 pt-4 lg:pt-0">
          <p className="eyebrow flex items-center gap-3 text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden />
            Hyderabad
          </p>
          <h1 className="mt-4 lg:mt-6">
            <span className="display block text-[22vw] text-foreground sm:text-[9rem] lg:text-[clamp(7rem,12.5vw,13rem)]">
              Tando&rsquo;s
            </span>
            <span className="display mt-1 block text-[7.4vw] text-primary sm:text-5xl lg:text-[clamp(2.2rem,4.1vw,4.3rem)]">
              Flame grilled chicken
            </span>
          </h1>
          <p className="mt-4 font-serif text-2xl italic text-foreground lg:mt-7 lg:text-4xl">
            &ldquo;Big Flavour. Real Fire. Tando&rsquo;s.&rdquo;
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-9">
            <CtaLink href={orderHref}>Order now</CtaLink>
            <CtaLink href="#menu" tone="outline" className="hidden sm:inline-flex">
              See the menu
            </CtaLink>
          </div>

          <ol className="mt-12 hidden max-w-md grid-cols-2 gap-x-8 gap-y-2 xl:grid" aria-label="What goes into the burger">
            {layers.map((l, i) => (
              <li key={l.key} className="hero-step flex items-baseline gap-3 border-t border-border py-2 text-sm font-semibold text-foreground">
                <span className="eyebrow text-primary">0{i + 1}</span>
                {l.label}
              </li>
            ))}
          </ol>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center lg:h-full">
          <div className="burger-stage relative aspect-square w-[min(68vw,36svh)] lg:w-[min(36vw,52svh)]">
            <div className="burger-scale absolute inset-0">
              <div className="burger-disc absolute inset-[4%] rounded-full bg-primary" aria-hidden />
              {layers.map((l, i) => (
                <div
                  key={l.key}
                  className="burger-layer absolute"
                  data-ex={l.ex}
                  data-ey={l.ey}
                  data-er={l.er}
                  style={{ left: `${(100 - l.w) / 2}%`, top: `${l.top}%`, width: `${l.w}%`, zIndex: i + 1 }}
                >
                  <img
                    src={l.pic.src}
                    width={l.pic.w}
                    height={l.pic.h}
                    alt=""
                    fetchPriority={l.key === "chicken" ? "high" : "auto"}
                    className="h-auto w-full will-change-transform"
                  />
                </div>
              ))}
            </div>
            <p className="sr-only">
              A Tando&rsquo;s flame-grilled chicken burger: bun, lettuce, jalapeños, tomato and grilled chicken.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-hint eyebrow absolute bottom-6 right-5 z-10 flex items-center gap-3 text-foreground md:right-10" aria-hidden>
        Scroll to build
        <span className="block h-10 w-px bg-primary" />
      </div>
    </section>
  );
}
