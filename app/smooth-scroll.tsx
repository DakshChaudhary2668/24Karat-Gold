"use client";

import {useEffect, useRef, type ReactNode} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({children}: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    let mounted = true;
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({autoRaf: false, lerp: 0.12});
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      function navigate(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
        if (!link || link.target || link.hasAttribute("download")) return;
        const destination = document.getElementById(link.hash.slice(1));
        if (!destination) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        // Native focus/anchor scrolling can occur between Lenis ticks.
        lenis.scrollTo(window.scrollY, {immediate: true, force: true});
        destination.tabIndex = -1;
        destination.focus({preventScroll: true});
        lenis.scrollTo(destination, {duration: 0.85, easing: t => 1 - (1 - t) ** 4});
      }

      document.addEventListener("click", navigate);
      return () => {
        document.removeEventListener("click", navigate);
        lenis.off("scroll", ScrollTrigger.update);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    const refresh = () => {if (mounted) ScrollTrigger.refresh();};
    const observer = new ResizeObserver(refresh);
    if (root.current) observer.observe(root.current);
    document.fonts.ready.then(refresh);
    return () => {
      mounted = false;
      observer.disconnect();
      media.revert();
    };
  }, []);

  return <div ref={root} data-scroll-root>{children}</div>;
}
