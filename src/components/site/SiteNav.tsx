import { useState } from "react";
import { Menu, X } from "lucide-react";
import { brand, navLinks, orderHref, orderIsExternal } from "./content";
import { pics } from "./images";
import { container } from "./ui";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-foreground/10 bg-ink/85 text-ink-foreground backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between gap-6 md:h-20`}>
        <a
          href="#home"
          className="shrink-0 rounded-md bg-ink-foreground px-2.5 py-1 transition-transform duration-300 hover:scale-[1.03]"
          aria-label={`${brand.name} — home`}
        >
          <img
            src={pics.logo.src}
            width={pics.logo.w}
            height={pics.logo.h}
            alt={`${brand.name} ${brand.tagline}`}
            className="h-10 w-auto md:h-13"
          />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow relative py-2 text-ink-foreground/85 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-ink-foreground hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={orderHref}
            {...(orderIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="eyebrow bg-primary px-5 py-3 text-primary-foreground transition-all duration-300 hover:bg-ink-foreground hover:text-ink md:px-7 md:py-3.5"
          >
            Order now
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center border border-ink-foreground/30 text-ink-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ink-foreground/10 bg-ink lg:hidden"
        >
          <ul className={`${container} flex flex-col py-4`}>
            {navLinks.map((l, i) => (
              <li key={l.href} className="border-b border-ink-foreground/10 last:border-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display flex items-baseline gap-4 py-4 text-3xl text-ink-foreground transition-colors hover:text-primary"
                >
                  <span className="eyebrow text-primary">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div
        className="nav-progress pointer-events-none h-[2px] w-full origin-left scale-x-0 bg-primary"
        aria-hidden
      />
    </header>
  );
}
