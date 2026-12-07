"use client";

import {useLayoutEffect, useRef, type RefObject} from "react";
import gsap from "gsap";

// Keep the outgoing photograph under the incoming mask, including on rapid selection.
export function useEditorialTransition(root: RefObject<HTMLElement | null>, active: number) {
  const previous = useRef(active);
  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = active;
    if (before === active || !root.current) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const frames = root.current!.querySelectorAll<HTMLElement>("[data-frame]");
        const next = frames[active];
        if (!next) return;
        const direction = active > before ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
        const tl = gsap.timeline({defaults: {ease: "power3.inOut", duration: 0.65}});
        tl.set(frames, {opacity: 0, zIndex: 0})
          .set(frames[before], {opacity: 1, zIndex: 1})
          .fromTo(next, {opacity: 1, zIndex: 2, clipPath: direction}, {clipPath: "inset(0% 0% 0% 0%)"}, 0)
          .fromTo(next.querySelector("img"), {scale: 1.045}, {scale: 1, duration: 0.85}, 0)
          .set(frames[before], {opacity: 0}, 0.65);
        const copy = root.current!.querySelector<HTMLElement>('[data-frame-copy="true"]');
        if (copy) tl.fromTo(copy, {y: 16, opacity: 0.3}, {y: 0, opacity: 1, ease: "power3.out", duration: 0.5}, 0.15);
      });
    }, root);
    return () => {media.revert();context.revert();};
  }, [active, root]);
}
