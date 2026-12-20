import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { brand, dishes } from "./content";
import { pics } from "./images";
import { Deco, SectionHeading, container } from "./ui";

const art = {
  mandi: { pic: pics.mandi, panel: "bg-ink text-ink-foreground", img: "bottom-[2%] w-[98%]" },
  wrap: {
    pic: pics.wrap,
    panel: "bg-primary text-primary-foreground",
    img: "bottom-[10%] w-[112%] -rotate-12",
  },
  shawarma: { pic: pics.shawarma, panel: "bg-ink text-ink-foreground", img: "bottom-[4%] w-[31%]" },
} as const;

const marqueeItems = [
  "Flame grilled chicken",
  "Real fire",
  "Chicken Mandi",
  "Chicken Wrap",
  "Chicken Shawarma",
  brand.city,
];

export function MenuSection() {
  return (
    <section id="menu" className="relative overflow-hidden bg-paper pb-24 md:pb-36">
      <div className="border-y border-ink/15 bg-primary py-3.5 text-primary-foreground" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="eyebrow flex items-center gap-8">
              <span>{item}</span>
              <span className="size-1.5 rounded-full bg-primary-foreground/80" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative pt-24 md:pt-36">
        <Deco
          pic={pics.chilliFresh}
          className="-left-8 top-3 w-24 md:left-6 md:top-16 md:w-44"
          rotate={-20}
          speed={0.8}
        />
        <Deco
          pic={pics.coriander}
          className="-right-6 top-4 w-20 md:right-10 md:top-28 md:w-36"
          rotate={24}
          speed={0.5}
          delay={1}
        />
        <Deco
          pic={pics.peppercorns}
          className="left-[12%] top-[46%] hidden w-20 lg:block"
          speed={1.1}
          delay={2}
        />
        <Deco
          pic={pics.chilliDried}
          className="-right-6 bottom-24 w-20 md:right-8 md:w-28"
          rotate={30}
          speed={0.9}
          delay={0.5}
        />
        <Deco
          pic={pics.garlic}
          className="bottom-10 left-4 w-14 md:left-16 md:w-20"
          rotate={-12}
          speed={0.6}
          delay={1.5}
        />

        <div className={`${container} relative`}>
          <SectionHeading
            eyebrow="The menu"
            title={
              <>
                What&rsquo;s on <span className="text-primary">our plate</span>
              </>
            }
            subtitle="Big cravings. Bold flavours."
          />

          <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-14">
            {dishes.map((d, i) => {
              const a = art[d.id];
              return (
                <article
                  key={d.id}
                  data-reveal
                  data-reveal-delay={i * 0.12}
                  className={cn(
                    "group transition-transform duration-500 ease-out hover:-translate-y-2",
                    i === 1 && "md:mt-16",
                  )}
                >
                  <a
                    href={`#${d.id}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <div className="relative mx-auto aspect-[4/5] max-w-sm">
                      <div
                        className={cn(
                          "arch absolute inset-x-[7%] bottom-[8%] top-0 overflow-hidden transition-shadow duration-500 group-hover:shadow-2xl",
                          a.panel,
                        )}
                      >
                        <div className="bg-dots absolute inset-0 opacity-15" aria-hidden />
                        <div
                          className="flame-glow pointer-events-none absolute -bottom-1/4 left-1/2 size-full -translate-x-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          aria-hidden
                        />
                        <span
                          className="display absolute left-1/2 top-[9%] -translate-x-1/2 text-5xl opacity-30 transition-all duration-500 group-hover:top-[7%] group-hover:opacity-60 lg:text-6xl"
                          aria-hidden
                        >
                          0{i + 1}
                        </span>
                      </div>
                      <img
                        src={a.pic.src}
                        width={a.pic.w}
                        height={a.pic.h}
                        alt={d.name}
                        loading="lazy"
                        className={cn(
                          "absolute left-1/2 h-auto -translate-x-1/2 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.08]",
                          a.img,
                        )}
                      />
                    </div>
                    <div className="mt-8 text-center">
                      <h3 className="display text-3xl text-foreground transition-colors duration-300 group-hover:text-primary lg:text-4xl">
                        {d.name}
                      </h3>
                      <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-muted-foreground">
                        {d.description}
                      </p>
                      <span className="eyebrow mt-6 inline-flex items-center gap-3 text-foreground transition-colors duration-300 group-hover:text-primary">
                        Discover
                        <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:rotate-45">
                          <ArrowUpRight className="size-4" aria-hidden />
                        </span>
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
