"use client";
import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let mounted = true;

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({autoRaf: false, lerp: 0.12});
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Own the same-page jump so the native fragment scroll cannot race Lenis.
      function navigate(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
        if (!link || link.target || link.hasAttribute("download")) return;
        const destination = document.getElementById(link.hash.slice(1));
        if (!destination) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        destination.tabIndex = -1;
        destination.focus({preventScroll: true});
        lenis.scrollTo(destination, {duration: 0.85, easing: t => 1 - (1 - t) ** 4});
      }
      document.addEventListener("click", navigate);

      const stage = document.querySelector<HTMLElement>("[data-hero-stage]")!;
      const canvas = document.querySelector<HTMLElement>("[data-hero-canvas]")!;
      const hero = gsap.timeline({
        defaults: {ease: "none"},
        scrollTrigger: {
          trigger: stage, start: "top top", scrub: true, invalidateOnRefresh: true,
          end: () => "+=" + Math.max(1, stage.clientHeight - canvas.clientHeight - parseFloat(getComputedStyle(stage).paddingTop)),
        },
      });
      hero.fromTo(canvas, {scale: 1}, {scale: () => innerWidth <= 700 ? 0.975 : 0.88}, 0)
        .fromTo(canvas.querySelector("picture"), {scale: 1}, {scale: () => innerWidth <= 700 ? 1.008 : 1.025}, 0);

      gsap.fromTo("[data-services-heading]", {y: 12}, {
        y: 0, ease: "none",
        scrollTrigger: {trigger: "#services", start: "top bottom", end: "top 82%", scrub: true},
      });
      return () => {
        document.removeEventListener("click", navigate);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => { mounted = false; media.revert(); };
  }, []);
  return null;
}
