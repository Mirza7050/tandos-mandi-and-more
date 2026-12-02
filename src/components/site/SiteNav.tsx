import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, orderHref, orderIsExternal } from "./content";
import { pics } from "./images";
import { container } from "./ui";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between gap-6 md:h-20`}>
        <a href="#home" className="shrink-0" aria-label="Tando's — home">
          <img
            src={pics.logo.src}
            width={pics.logo.w}
            height={pics.logo.h}
            alt="Tando's Flame Grilled Chicken"
            className="h-12 w-auto md:h-16"
          />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow relative py-2 text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={orderHref}
            {...(orderIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="eyebrow bg-primary px-5 py-3 text-primary-foreground transition-colors duration-300 hover:bg-ink md:px-7 md:py-3.5"
          >
            Order now
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center border border-foreground text-foreground lg:hidden"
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
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className={`${container} flex flex-col py-4`}>
            {navLinks.map((l, i) => (
              <li key={l.href} className="border-b border-border last:border-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display flex items-baseline gap-4 py-4 text-3xl text-foreground"
                >
                  <span className="eyebrow text-primary">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
