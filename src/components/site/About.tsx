import { about } from "./content";
import { pics } from "./images";
import { Deco, container } from "./ui";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-background py-24 md:py-36">
      <div className={`${container} relative`}>
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow flex items-center gap-3 text-primary">
              <span className="h-px w-8 bg-primary" aria-hidden />
              About Tando&rsquo;s
            </p>
            <h2 className="display mt-6 text-6xl text-foreground sm:text-7xl lg:text-[clamp(4.5rem,8vw,8.5rem)]">
              More than just <span className="text-primary">flame grilled</span> chicken
            </h2>
          </div>
          <div data-reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:pb-3">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="relative pb-6 pr-3 md:pr-6">
            <div className="absolute -left-5 -top-5 h-2/3 w-2/3 bg-primary md:-left-8 md:-top-8" aria-hidden />
            <div data-img-reveal className="relative aspect-[4/5] overflow-hidden bg-ink shadow-xl lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <img
                src={pics.shop.src}
                width={pics.shop.w}
                height={pics.shop.h}
                alt="Tando's flame grilled chicken storefront in Hyderabad"
                loading="lazy"
                className="size-full object-cover object-top"
              />
            </div>
            <div
              data-speed="0.25"
              className="absolute bottom-0 right-0 z-10 w-[40%] max-w-[200px] overflow-hidden border-4 border-background bg-ink shadow-2xl md:-bottom-4 md:-right-2"
            >
              <div data-img-reveal className="aspect-[4/5] overflow-hidden">
                <img
                  src={pics.grill.src}
                  width={pics.grill.w}
                  height={pics.grill.h}
                  alt="Flames rising around chicken on the grill"
                  loading="lazy"
                  className="size-full object-cover object-bottom"
                />
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden bg-ink p-8 text-ink-foreground md:p-14">
            <div className="bg-dots absolute inset-0 text-ink-foreground/[0.06]" aria-hidden />
            <Deco pic={pics.chilliFresh2} className="-right-8 -top-6 w-36 md:w-52" rotate={160} speed={0.6} />
            <ol className="relative">
              {about.pillars.map((p, i) => (
                <li
                  key={p.title}
                  data-reveal
                  data-reveal-delay={i * 0.1}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-6 border-b border-ink-foreground/15 py-8 transition-colors duration-300 first:pt-0 last:border-0 last:pb-0 hover:border-primary/60 md:gap-10"
                >
                  <span className="display text-5xl text-primary transition-transform duration-300 group-hover:scale-110 md:text-7xl">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="display text-3xl transition-colors duration-300 group-hover:text-primary md:text-5xl">{p.title}</h3>
                    <p className="mt-3 text-base text-ink-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
