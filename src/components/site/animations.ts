import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const num = (el: Element, key: string, fallback = 0) => {
  const v = Number((el as HTMLElement).dataset[key]);
  return Number.isFinite(v) ? v : fallback;
};

/** Wires up smooth scrolling and every scroll-driven animation. Returns a cleanup function. */
export function initSite(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const stage = root.querySelector<HTMLElement>(".burger-stage");
  const preloader = root.querySelector<HTMLElement>(".site-preloader");
  // The stage stays hidden until here so the built burger never flashes before it is pulled apart.
  stage?.classList.add("is-ready");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (preloader) preloader.style.display = "none";
    return () => {};
  }

  let disposed = false;
  let heroEntrance: gsap.core.Timeline | undefined;
  let loaderTimer: number | undefined;

  if (preloader && preloader.dataset["done"] !== "true") {
    preloader.classList.add("is-active");
    const core = preloader.querySelector<HTMLElement>(".preloader-core");
    const bar = preloader.querySelector<HTMLElement>(".preloader-bar");
    const heroImgs = Array.from(root.querySelectorAll<HTMLImageElement>(".hero img, .site-preloader img"));

    const waitImg = (img: HTMLImageElement) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          });

    const minDelay = new Promise<void>((resolve) => {
      loaderTimer = window.setTimeout(resolve, 780);
    });
    const maxCap = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1600);
    });

    if (bar) {
      gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.72, ease: "power2.inOut" });
    }

    Promise.all([minDelay, Promise.race([Promise.all(heroImgs.map(waitImg)), maxCap])]).then(() => {
      if (disposed) return;
      const exit = gsap.timeline({
        onComplete: () => {
          preloader.dataset["done"] = "true";
          preloader.style.display = "none";
          ScrollTrigger.refresh();
        },
      });
      if (core) {
        exit.to(core, { y: -24, opacity: 0, duration: 0.28, ease: "power2.in" }, 0);
      }
      exit.to(preloader, { yPercent: -100, duration: 0.65, ease: "power4.inOut" }, 0.16);
      exit.call(() => heroEntrance?.play(0), undefined, 0.34);
    });
  }

  const lenis = new Lenis({ duration: 1.1, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const mm = gsap.matchMedia(root);

  mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023.98px)" }, (ctx) => {
    const mobile = Boolean(ctx.conditions?.["mobile"]);
    const q = gsap.utils.selector(root);
    const hero = root.querySelector<HTMLElement>(".hero");

    /* ---------- Global scroll progress bar ---------- */
    gsap.to(q(".nav-progress"), {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
    });

    /* ---------- Hero: the burger builds itself fast as you scroll ---------- */
    if (hero && stage) {
      const layers = gsap.utils.toArray<HTMLElement>(q(".burger-layer"));
      const spread = mobile ? 0.8 : 1;
      const apartScale = mobile ? 0.62 : 0.68;
      const waitingForLoader = Boolean(preloader && preloader.dataset["done"] !== "true");

      // Entrance, on the wrappers so it never fights the scroll animation on the images.
      heroEntrance = gsap.timeline({ paused: waitingForLoader });
      heroEntrance
        .from(layers, { yPercent: -50, opacity: 0, duration: 0.65, ease: "power3.out", stagger: 0.045 }, 0.05)
        .from(q(".hero-copy > *"), { y: 28, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.05 }, 0);

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => `+=${window.innerHeight * (mobile ? 0.55 : 0.9)}`,
          pin: true,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(q(".burger-scale"), { scale: apartScale }, { scale: 1, duration: 1, ease: "none" }, 0);
      tl.fromTo(q(".burger-disc"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)" }, 0.38);
      tl.fromTo(q(".hero-word"), { xPercent: 4 }, { xPercent: -24, duration: 1, ease: "none" }, 0);
      tl.to(q(".hero-hint"), { opacity: 0, duration: 0.12 }, 0.03);

      const steps = gsap.utils.toArray<HTMLElement>(q(".hero-step"));
      gsap.set(steps, { opacity: 0.35 });
      layers.forEach((layer, i) => {
        const img = layer.querySelector("img");
        if (!img) return;
        const at = i * 0.1;
        tl.fromTo(
          img,
          { xPercent: num(layer, "ex") * spread, yPercent: num(layer, "ey") * spread, rotation: num(layer, "er"), scale: 1.08 },
          { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 0.28 },
          at,
        );
        const step = steps[i];
        if (step) tl.to(step, { opacity: 1, duration: 0.08 }, at + 0.18);
      });

      // Impact pulse ring + quick settle bounce once the top bun lands.
      tl.fromTo(q(".burger-ring"), { scale: 0.92, opacity: 0.85 }, { scale: 1.24, opacity: 0, duration: 0.2, ease: "power2.out" }, 0.82);
      tl.to(q(".burger-scale"), { scaleY: 0.96, duration: 0.04, ease: "power1.out" }, 0.9);
      tl.to(q(".burger-scale"), { scaleY: 1, duration: 0.05, ease: "back.out(2)" }, 0.94);
    }

    /* ---------- Generic reveals ---------- */
    gsap.utils.toArray<HTMLElement>(q("[data-reveal]")).forEach((el) => {
      gsap.from(el, {
        y: 56,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: num(el, "revealDelay"),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>(q("[data-img-reveal]")).forEach((el) => {
      const img = el.querySelector("img");
      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } },
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    });

    /* ---------- Parallax: floating ingredients and the oversized words ---------- */
    gsap.utils.toArray<HTMLElement>(q("[data-speed]")).forEach((el) => {
      const distance = num(el, "speed", 0.5) * (mobile ? 70 : 140);
      gsap.fromTo(
        el,
        { y: distance },
        { y: -distance, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    gsap.utils.toArray<HTMLElement>(q("[data-xspeed]")).forEach((el) => {
      gsap.fromTo(
        el,
        { xPercent: 0 },
        { xPercent: num(el, "xspeed"), ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    gsap.utils.toArray<HTMLElement>(q("[data-rotate-scroll]")).forEach((el) => {
      gsap.fromTo(
        el,
        { rotation: -16 },
        { rotation: 16, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    /* ---------- Chapters ---------- */
    const mandi = root.querySelector("#mandi");
    if (mandi) {
      gsap.fromTo(
        q(".mandi-enter"),
        { scale: 0.55, yPercent: 30, opacity: 0 },
        { scale: 1, yPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: mandi, start: "top 85%", end: "top 15%", scrub: 0.4 } },
      );
      gsap.fromTo(
        q(".mandi-plate"),
        { rotation: -70 },
        { rotation: 20, ease: "none", scrollTrigger: { trigger: mandi, start: "top bottom", end: "bottom top", scrub: 0.4 } },
      );
    }

    const wrap = root.querySelector("#wrap");
    if (wrap) {
      gsap.fromTo(
        q(".wrap-disc"),
        { scale: 0.4 },
        { scale: 1, ease: "power2.out", scrollTrigger: { trigger: wrap, start: "top 85%", end: "top 20%", scrub: 0.4 } },
      );
      gsap.fromTo(
        q(".wrap-img"),
        { rotation: -50, xPercent: mobile ? -30 : -45, opacity: 0 },
        { rotation: -8, xPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: wrap, start: "top 85%", end: "top 15%", scrub: 0.4 } },
      );
      gsap.fromTo(
        q(".wrap-img"),
        { rotation: -8 },
        { rotation: 8, ease: "none", immediateRender: false, scrollTrigger: { trigger: wrap, start: "top 15%", end: "bottom top", scrub: 0.4 } },
      );
    }

    const shawarma = root.querySelector("#shawarma");
    if (shawarma) {
      gsap.fromTo(
        q(".shawarma-img"),
        { yPercent: 28, opacity: 0, scale: 0.85 },
        { yPercent: 0, opacity: 1, scale: 1, ease: "power2.out", scrollTrigger: { trigger: shawarma, start: "top 85%", end: "top 15%", scrub: 0.4 } },
      );
      gsap.fromTo(
        q(".shawarma-img img"),
        { rotation: -5 },
        { rotation: 5, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: shawarma, start: "top bottom", end: "bottom top", scrub: 0.4 } },
      );
    }

    const cta = root.querySelector(".cta");
    if (cta) {
      gsap.fromTo(
        q(".cta-title"),
        { scale: 0.78, opacity: 0.2 },
        { scale: 1, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: cta, start: "top 90%", end: "top 25%", scrub: 0.4 } },
      );
    }
  });

  // Images further down arrive late and change section heights.
  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);
  const lazy = Array.from(root.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'));
  let pending: number | undefined;
  const onImg = () => {
    window.clearTimeout(pending);
    pending = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  };
  lazy.forEach((img) => img.complete || img.addEventListener("load", onImg, { once: true }));

  return () => {
    disposed = true;
    window.clearTimeout(loaderTimer);
    window.removeEventListener("load", onLoad);
    window.clearTimeout(pending);
    lazy.forEach((img) => img.removeEventListener("load", onImg));
    mm.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
