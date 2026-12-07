"use client";

import {useLayoutEffect, useRef, type RefObject} from "react";
import gsap from "gsap";

// Keep the outgoing photograph under the incoming mask, including on rapid selection.
export function useEditorialTransition(root: RefObject<HTMLElement | null>, active: number, treatment: "curtain" | "service" | "focus" = "curtain") {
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
        const direction = treatment === "service"
          ? active > before ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)"
          : active > before ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
        const tl = gsap.timeline({defaults: {ease: "power3.inOut", duration: 0.65}});
        tl.set(frames, {opacity: 0, zIndex: 0})
          .set(frames[before], {opacity: 1, zIndex: 1})
          .fromTo(next, {opacity: treatment === "focus" ? 0 : 1, zIndex: 2, clipPath: treatment === "focus" ? "inset(0%)" : direction}, {opacity: 1, clipPath: "inset(0% 0% 0% 0%)"}, 0)
          .fromTo(next.querySelector("img"), {scale: treatment === "focus" ? 1.08 : 1.025}, {scale: 1, duration: 0.85}, 0)
          .set(frames[before], {opacity: 0}, 0.65);
        const copy = root.current!.querySelector<HTMLElement>('[data-frame-copy="true"]');
        if (copy) tl.fromTo(copy, {y: 16, opacity: 0.3}, {y: 0, opacity: 1, ease: "power3.out", duration: 0.5}, 0.15);
      });
    }, root);
    return () => {media.revert();context.revert();};
  }, [active, root, treatment]);
}
