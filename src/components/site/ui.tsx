import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Pic } from "./images";

export const container = "mx-auto w-full max-w-[1400px] px-5 md:px-10";

const tones = {
  red: "bg-primary text-primary-foreground hover:bg-ink",
  redOnDark: "bg-primary text-primary-foreground hover:bg-ink-foreground hover:text-ink",
  ink: "bg-ink text-ink-foreground hover:bg-ink-foreground hover:text-ink",
  outline: "border border-foreground text-foreground hover:bg-foreground hover:text-background",
  outlineOnDark:
    "border border-ink-foreground/30 text-ink-foreground hover:border-ink-foreground hover:bg-ink-foreground hover:text-ink",
} as const;

export function CtaLink({
  href,
  children,
  tone = "red",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "eyebrow group/cta inline-flex items-center gap-3 px-7 py-4 transition-colors duration-300",
        tones[tone],
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden />
    </a>
  );
}

/** Decorative floating ingredient. The wrapper is moved on scroll, the image drifts on its own. */
export function Deco({
  pic,
  className,
  speed = 0.5,
  rotate = 0,
  drift = true,
  delay = 0,
}: {
  pic: Pic;
  className?: string;
  speed?: number;
  rotate?: number;
  drift?: boolean;
  delay?: number;
}) {
  return (
    <div
      aria-hidden
      data-speed={speed}
      className={cn("pointer-events-none absolute select-none", className)}
    >
      <div style={{ transform: `rotate(${rotate}deg)` }}>
        <img
          src={pic.src}
          width={pic.w}
          height={pic.h}
          alt=""
          loading="lazy"
          className={cn("h-auto w-full", drift && "drift")}
          style={{ animationDelay: `${delay}s` }}
        />
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div data-reveal className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-3xl")}>
      <p className={cn("eyebrow flex items-center gap-3 text-primary", align === "center" && "justify-center")}>
        <span className="h-px w-8 bg-primary" aria-hidden />
        {eyebrow}
        {align === "center" && <span className="h-px w-8 bg-primary" aria-hidden />}
      </p>
      <h2 className={cn("display mt-5 text-5xl sm:text-6xl lg:text-7xl", dark ? "text-ink-foreground" : "text-foreground")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 font-serif text-2xl italic sm:text-3xl", dark ? "text-ink-muted" : "text-muted-foreground")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
