"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapAnimations(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-scroll",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.35,
          invalidateOnRefresh: true,
        },
      });

      heroTimeline
        .to(".layer-mountains", { xPercent: -2, yPercent: -15, scale: 1.12, ease: "none" }, 0)
        .to(".layer-tree-left", { xPercent: -14, yPercent: -13, scale: 1.13, ease: "none" }, 0)
        .to(".layer-tree-right", { xPercent: 15, yPercent: -15, scale: 1.12, ease: "none" }, 0)
        .to(".layer-palms", { yPercent: -15, scale: 1.12, ease: "none" }, 0)
        .to(".layer-temple", { yPercent: -23, scale: 1.23, transformOrigin: "50% 88%", ease: "none" }, 0)
        .to(".layer-mandapam", { yPercent: -30, scale: 1.17, ease: "none" }, 0)
        .to(".layer-path", { yPercent: -42, scale: 1.22, ease: "none" }, 0)
        .to(".layer-flowers", { yPercent: -24, scale: 1.1, ease: "none" }, 0)
        .to(".layer-birds", { xPercent: 65, yPercent: -22, opacity: 0.15, ease: "none" }, 0)
        .to(".hero-copy", { yPercent: -22, opacity: 0, ease: "none" }, 0.28)
        .to(".hero-scroll-cue", { opacity: 0, y: 18, ease: "none" }, 0.12);
      gsap.to(".hero-sun-glow", { opacity: 0.68, scale: 1.12, duration: 4.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".event-garland, .wedding-garland, .closing-garlands", { rotation: 0.45, transformOrigin: "50% 0%", duration: 5.4, ease: "sine.inOut", yoyo: true, repeat: -1 });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>(".depth-art").forEach((el) => {
        gsap.fromTo(el, { y: 28, scale: 0.985 }, { y: -22, scale: 1.035, ease: "none", scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      });

      gsap.utils.toArray<HTMLElement>(".event-petal").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 36 : -28, x: i % 2 ? -12 : 16, rotation: i % 2 ? 28 : -22, duration: 5.2 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    }, root);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => {
      window.clearTimeout(refresh);
      context.revert();
    };
  }, [rootRef]);
}
