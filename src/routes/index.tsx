import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Chapters } from "@/components/site/Chapters";
import { ContactCta } from "@/components/site/ContactCta";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/MenuSection";
import { Preloader } from "@/components/site/Preloader";
import { SiteNav } from "@/components/site/SiteNav";
import { Testimonials } from "@/components/site/Testimonials";
import { initSite } from "@/components/site/animations";

const title = "Tando's — Flame Grilled Chicken, Hyderabad";
const description =
  "Big Flavour. Real Fire. Tando's. Flame grilled chicken, mandi, wraps and shawarma in Hyderabad.";

// No og:image here: hosting supplies the share preview for the home page.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    return initSite(root.current);
  }, []);

  return (
    <div ref={root}>
      <Preloader />
      <SiteNav />
      <main>
        <Hero />
        <MenuSection />
        <Chapters />
        <Testimonials />
        <About />
        <ContactCta />
      </main>
    </div>
  );
}
