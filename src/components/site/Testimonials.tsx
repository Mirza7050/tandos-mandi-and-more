import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { testimonials } from "./content";
import { pics } from "./images";
import { Deco, SectionHeading, container } from "./ui";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const current = testimonials[index] ?? testimonials[0];

  return (
    <section id="reviews" className="relative overflow-hidden bg-paper py-24 md:py-36">
      <div className={`${container} grid items-center gap-16 lg:grid-cols-2 lg:gap-24`}>
        <div className="relative mx-auto w-full max-w-[560px]">
          <div data-img-reveal className="arch relative aspect-[4/5] overflow-hidden bg-ink">
            <img
              src={pics.platter.src}
              width={pics.platter.w}
              height={pics.platter.h}
              alt="Sliced flame-grilled chicken with chillies and garlic sauce"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div
            data-rotate-scroll
            className="absolute -bottom-6 -right-3 grid size-28 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl md:-right-8 md:size-36"
            aria-hidden
          >
            <Quote className="size-10 fill-current md:size-14" />
          </div>
          <Deco pic={pics.chilliFresh} className="-left-8 top-[30%] w-28 md:-left-16 md:w-44" rotate={-30} speed={1.2} />
          <Deco pic={pics.coriander2} className="-right-6 top-[6%] w-20 md:-right-12 md:w-32" rotate={15} speed={0.8} delay={1} />
          <Deco pic={pics.peppercorns} className="-bottom-8 left-[10%] w-16 md:w-24" speed={1.5} delay={2} />
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Reviews"
            title={
              <>
                What our <span className="text-primary">customers</span> say
              </>
            }
            subtitle="Good food. Great memories."
          />

          <div data-reveal className="mt-12 border-t border-foreground pt-10">
            <figure aria-live="polite" key={index} className="animate-in fade-in slide-in-from-right-4 duration-500">
              <blockquote className="font-serif text-3xl leading-snug text-foreground md:text-4xl">
                <span className="text-primary">&ldquo;</span>
                {current.text}
                <span className="text-primary">&rdquo;</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="display grid size-14 shrink-0 place-items-center rounded-full bg-ink text-xl text-ink-foreground" aria-hidden>
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-bold uppercase tracking-wider text-foreground">{current.name}</span>
                  <span className="block text-sm text-muted-foreground">{current.detail}</span>
                </span>
              </figcaption>
            </figure>

            <div className="mt-10 flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className="grid h-8 place-items-center px-1"
                  >
                    <span className={cn("block h-1 transition-all duration-300", i === index ? "w-10 bg-primary" : "w-5 bg-foreground/25")} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => go(-1)}
                  className="grid size-12 place-items-center border border-foreground text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => go(1)}
                  className="grid size-12 place-items-center bg-primary text-primary-foreground transition-colors hover:bg-ink"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
