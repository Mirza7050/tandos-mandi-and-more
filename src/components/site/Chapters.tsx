import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { orderHref } from "./content";
import { pics } from "./images";
import { CtaLink, Deco, container } from "./ui";

function ChapterCopy({
  number,
  dish,
  title,
  text,
  dark,
}: {
  number: string;
  dish: string;
  title: ReactNode;
  text: string;
  dark?: boolean;
}) {
  return (
    <div data-reveal className="relative z-10 max-w-xl">
      <p className="eyebrow flex items-center gap-3 text-primary">
        <span className="display text-2xl leading-none tracking-normal">{number}</span>
        <span className="h-px w-8 bg-primary" aria-hidden />
        {dish}
      </p>
      <h2 className={cn("display mt-6 text-6xl sm:text-7xl lg:text-[clamp(4.5rem,7.5vw,8rem)]", dark ? "text-ink-foreground" : "text-foreground")}>
        {title}
      </h2>
      <p className={cn("mt-6 max-w-md text-lg leading-relaxed", dark ? "text-ink-muted" : "text-muted-foreground")}>{text}</p>
      <CtaLink href={orderHref} tone={dark ? "redOnDark" : "red"} className="mt-9">
        Order now
      </CtaLink>
    </div>
  );
}

function BigWord({ children, className }: { children: string; className?: string }) {
  return (
    <p
      aria-hidden
      data-xspeed="-12"
      className={cn("display pointer-events-none absolute left-0 top-6 whitespace-nowrap text-[30vw] leading-none lg:text-[22vw]", className)}
    >
      {children}
    </p>
  );
}

const embers = [
  { l: 8, d: 0, x: 30 }, { l: 18, d: 1.4, x: -20 }, { l: 27, d: 2.8, x: 40 }, { l: 36, d: 0.7, x: -30 },
  { l: 45, d: 3.6, x: 16 }, { l: 54, d: 2.1, x: -44 }, { l: 63, d: 0.3, x: 26 }, { l: 72, d: 4.2, x: -14 },
  { l: 81, d: 1.9, x: 36 }, { l: 90, d: 3.1, x: -26 },
];

export function Chapters() {
  return (
    <div id="specialities">
      {/* 01 — Mandi */}
      <section id="mandi" className="chapter relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-36">
        <div className="bg-dots absolute inset-0 text-ink-foreground/[0.06]" aria-hidden />
        <BigWord className="text-ink-foreground/[0.05]">Mandi</BigWord>
        <div className={`${container} relative grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
          <ChapterCopy
            dark
            number="01"
            dish="Chicken Mandi"
            title={
              <>
                The royal <span className="text-primary">feast</span>
              </>
            }
            text="A generous plate built for sharing: flame-grilled chicken over fragrant spiced rice, finished with cool raita and a squeeze of lemon."
          />
          <div className="relative mx-auto w-full max-w-[720px]">
            <div className="flame-pulse absolute inset-[6%] rounded-full bg-primary/25 blur-3xl" aria-hidden />
            <div className="spin-slow pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-ink-foreground/15" aria-hidden />
            <div className="pointer-events-none absolute inset-x-[20%] -top-[8%] z-20 h-[60%]" aria-hidden>
              <span className="steam absolute bottom-0 left-[10%] h-full w-1/3 rounded-full bg-ink-foreground/25 blur-2xl" />
              <span className="steam absolute bottom-0 left-[38%] h-full w-1/3 rounded-full bg-ink-foreground/20 blur-2xl" style={{ animationDelay: "2s" }} />
              <span className="steam absolute bottom-0 left-[62%] h-full w-1/4 rounded-full bg-ink-foreground/20 blur-2xl" style={{ animationDelay: "4s" }} />
            </div>
            <div className="mandi-enter relative">
              <img
                src={pics.mandi.src}
                width={pics.mandi.w}
                height={pics.mandi.h}
                alt="Chicken mandi: grilled chicken on spiced rice with raita, lemon and cucumber"
                loading="lazy"
                className="mandi-plate relative h-auto w-full"
              />
            </div>
            <Deco pic={pics.rice} className="-left-2 top-[4%] w-20 md:w-28" speed={1.4} rotate={-18} />
            <Deco pic={pics.chilliFresh2} className="-right-2 top-0 w-24 md:-right-8 md:w-40" speed={1} rotate={18} delay={1} />
            <Deco pic={pics.peppercorns} className="-bottom-4 left-[8%] w-16 md:w-24" speed={0.7} delay={2} />
            <Deco pic={pics.rice} className="-bottom-6 right-[6%] w-16 md:w-24" speed={1.6} rotate={140} delay={0.6} />
          </div>
        </div>
      </section>

      {/* 02 — Wrap */}
      <section id="wrap" className="chapter relative overflow-hidden bg-background py-24 md:py-36">
        <div className="bg-dots absolute inset-0 text-foreground/[0.06]" aria-hidden />
        <BigWord className="text-foreground/[0.045]">Wrapped</BigWord>
        <div className={`${container} relative grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
          <div className="relative mx-auto aspect-square w-full max-w-[680px] lg:order-none">
            <div className="wrap-disc absolute inset-[8%] rounded-full bg-primary" aria-hidden />
            <div className="spin-slow pointer-events-none absolute inset-[4%] rounded-full border border-dashed border-foreground/20" aria-hidden />
            <div className="absolute inset-[8%] rounded-full border border-foreground/15" style={{ transform: "scale(1.16)" }} aria-hidden />
            <div className="pointer-events-none absolute left-[46%] top-1/2 w-[96%] -translate-x-1/2 -translate-y-1/2">
              <img
                src={pics.wrap.src}
                width={pics.wrap.w}
                height={pics.wrap.h}
                alt="Grilled chicken wrap with lettuce, tomato and garlic sauce"
                loading="lazy"
                className="wrap-img h-auto w-full"
              />
            </div>
            <Deco pic={pics.lettuce} className="-left-4 top-[6%] w-28 md:w-44" speed={1.2} rotate={-25} />
            <Deco pic={pics.tomato} className="right-0 top-[2%] w-24 md:w-36" speed={0.8} rotate={20} delay={1.2} />
            <Deco pic={pics.coriander2} className="bottom-[4%] left-[6%] w-20 md:w-28" speed={1.5} delay={0.4} />
            <Deco pic={pics.jalapeno} className="bottom-0 right-[4%] w-24 md:w-36" speed={1} rotate={-10} delay={2} />
          </div>
          <ChapterCopy
            number="02"
            dish="Chicken Wrap"
            title={
              <>
                Wrapped in <span className="text-primary">flavour</span>
              </>
            }
            text="Charred chicken, crisp lettuce, ripe tomato and creamy sauce, rolled warm in soft flatbread. Everything you want, in one hand."
          />
        </div>
      </section>

      {/* 03 — Shawarma */}
      <section id="shawarma" className="chapter relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-36">
        <div className="bg-dots absolute inset-0 text-ink-foreground/[0.06]" aria-hidden />
        <BigWord className="text-ink-foreground/[0.05]">Shawarma</BigWord>
        <div className={`${container} relative grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]`}>
          <ChapterCopy
            dark
            number="03"
            dish="Chicken Shawarma"
            title={
              <>
                The shawarma <span className="text-primary">experience</span>
              </>
            }
            text="Layer upon layer of marinated chicken, turning slowly by the fire until the edges char — then carved fresh for every order."
          />
          <div className="relative mx-auto h-[560px] w-full max-w-[520px] md:h-[720px]">
            <div className="flame-pulse absolute inset-x-[10%] bottom-0 top-[10%] rounded-full bg-primary/45 blur-3xl" aria-hidden />
            <div className="arch absolute inset-x-[14%] bottom-[6%] top-[8%] border border-primary/60" aria-hidden />
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {embers.map((e) => (
                <span
                  key={e.l}
                  className="ember absolute bottom-[12%] size-1.5 rounded-full bg-primary"
                  style={{ left: `${e.l}%`, animationDelay: `${e.d}s`, ["--ember-x" as string]: `${e.x}px` }}
                />
              ))}
            </div>
            <div className="shawarma-img absolute bottom-0 left-1/2 h-full -translate-x-1/2" style={{ aspectRatio: `${pics.shawarma.w} / ${pics.shawarma.h}` }}>
              <img
                src={pics.shawarma.src}
                width={pics.shawarma.w}
                height={pics.shawarma.h}
                alt="Chicken shawarma roasting on a vertical spit"
                loading="lazy"
                className="size-full"
              />
              <div
                aria-hidden
                className="sheen absolute inset-0 mix-blend-overlay"
                style={{
                  maskImage: `url(${pics.shawarma.src})`,
                  maskSize: "100% 100%",
                  backgroundImage:
                    "linear-gradient(100deg, transparent 38%, color-mix(in oklab, var(--ink-foreground) 55%, transparent) 50%, transparent 62%)",
                  backgroundSize: "260% 100%",
                }}
              />
            </div>
            <Deco pic={pics.chilliFlakes} className="left-0 top-[18%] w-20 md:w-28" speed={1.3} />
            <Deco pic={pics.chilliDried} className="right-0 top-[8%] w-16 md:w-24" speed={0.9} rotate={-30} delay={1} />
            <Deco pic={pics.garlic} className="bottom-[10%] left-[4%] w-14 md:w-20" speed={1.6} rotate={12} delay={2} />
            <Deco pic={pics.coriander} className="bottom-[16%] right-0 w-20 md:w-28" speed={1.1} rotate={20} delay={0.5} />
          </div>
        </div>
      </section>
    </div>
  );
}
