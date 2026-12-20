import { AtSign, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, contact, navLinks, orderHref } from "./content";
import { pics } from "./images";
import { CtaLink, Deco, container } from "./ui";

const icons = {
  location: MapPin,
  phone: Phone,
  whatsapp: MessageCircle,
  social: AtSign,
  hours: Clock,
} as const;

const ctaEmbers = [
  { l: 12, d: 0.4, x: 20 },
  { l: 29, d: 2.1, x: -25 },
  { l: 48, d: 1.2, x: 18 },
  { l: 67, d: 3.0, x: -20 },
  { l: 85, d: 0.8, x: 26 },
];

export function ContactCta() {
  return (
    <>
      <section className="cta relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-40">
        <div className="bg-dots absolute inset-0 text-primary-foreground/10" aria-hidden />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {ctaEmbers.map((e) => (
            <span
              key={e.l}
              className="ember absolute bottom-[6%] size-1.5 rounded-full bg-primary-foreground/75"
              style={{
                left: `${e.l}%`,
                animationDelay: `${e.d}s`,
                ["--ember-x" as string]: `${e.x}px`,
              }}
            />
          ))}
        </div>
        <Deco
          pic={pics.topBun}
          className="-left-16 -top-10 w-56 md:w-96"
          rotate={-18}
          speed={1.2}
        />
        <Deco
          pic={pics.chicken}
          className="-bottom-12 -right-16 w-60 md:w-[26rem]"
          rotate={14}
          speed={0.9}
          delay={1}
        />
        <div className={`${container} relative text-center`}>
          <p className="eyebrow">{brand.slogan}</p>
          <h2 className="cta-title display mx-auto mt-6 max-w-5xl text-[17vw] sm:text-8xl lg:text-[clamp(6rem,11vw,12rem)]">
            Ready to taste <span className="text-ink">the fire?</span>
          </h2>
          <CtaLink href={orderHref} tone="ink" className="mt-10 px-10 py-5">
            Order now
          </CtaLink>
        </div>
      </section>

      <section id="contact" className="relative bg-ink py-20 text-ink-foreground md:py-28">
        <div className={container}>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-5xl md:text-7xl">
              Find <span className="text-primary">{brand.name}</span>
            </h2>
            <p className="font-serif text-2xl italic text-ink-muted">
              Flame grilled chicken, fresh off the fire.
            </p>
          </div>
          <dl className="mt-12 grid border-t border-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-5">
            {contact.map((c) => {
              const Icon = icons[c.key];
              return (
                <div
                  key={c.key}
                  data-reveal
                  className="border-b border-ink-foreground/15 py-8 sm:px-6 sm:odd:pl-0 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0 lg:odd:pl-6"
                >
                  <Icon className="size-6 text-primary" aria-hidden />
                  <dt className="eyebrow mt-5 text-ink-foreground">{c.label}</dt>
                  <dd className="mt-2 text-base text-ink-muted">{c.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <footer className="bg-ink pb-10 text-ink-foreground">
        <div
          className={`${container} flex flex-col items-center gap-8 border-t border-ink-foreground/15 pt-10 md:flex-row md:justify-between`}
        >
          <a
            href="#home"
            className="rounded-md bg-ink-foreground px-4 py-3"
            aria-label={`${brand.name} — back to top`}
          >
            <img
              src={pics.logo.src}
              width={pics.logo.w}
              height={pics.logo.h}
              alt={`${brand.name} ${brand.tagline}`}
              loading="lazy"
              className="h-16 w-auto"
            />
          </a>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="eyebrow text-ink-muted transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-ink-muted">&copy; {brand.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
