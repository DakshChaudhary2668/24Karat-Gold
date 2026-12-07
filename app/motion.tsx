"use client";

import {useEffect, useRef, type ReactNode} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import s from "./hero.module.scss";

gsap.registerPlugin(ScrollTrigger);

export function HeroMotion({children}: {children: ReactNode}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!;
        const canvas = stage.querySelector<HTMLElement>("[data-hero-canvas]")!;
        const mediaLayer = canvas.querySelector("[data-hero-media]");
        const entrance = gsap.timeline({defaults: {ease: "power3.out"}});
        entrance.from("[data-hero-line]", {yPercent: 105, duration: 0.85, stagger: 0.09, delay: 0.1})
          .from("[data-hero-support]", {y: 12, opacity: 0.4, duration: 0.55}, 0.35);
        const timeline = gsap.timeline({
          defaults: {ease: "none"},
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => "+=" + Math.max(1, stage.clientHeight - canvas.clientHeight),
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        timeline.fromTo(canvas, {scale: 1, y: 0}, {
          scale: () => innerWidth <= 700 ? 0.975 : 0.88,
          y: () => innerWidth <= 700 ? 0 : Math.max(0, parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) - canvas.clientHeight * 0.06 + 8),
        }, 0);
        timeline.fromTo(mediaLayer, {scale: 1}, {scale: () => innerWidth <= 700 ? 1.006 : 1.025}, 0);
        timeline.to(canvas.querySelector("h1"), {yPercent: -3}, 0);
      });
    }, root);
    return () => {media.revert();context.revert();};
  }, []);

  return <section ref={root} id="home" data-hero-stage aria-labelledby="hero-title" className={s.stage}>{children}</section>;
}
