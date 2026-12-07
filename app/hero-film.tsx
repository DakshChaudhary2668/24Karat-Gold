"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";
import s from "./hero.module.scss";

export function HeroFilm({children}: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = film.current!;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = window.matchMedia("(orientation: portrait)");
    const bounds = root.current!.getBoundingClientRect();
    let visible = bounds.bottom > 0 && bounds.top < innerHeight;

    function sync() {
      setReduced(preference.matches);
      if (preference.matches) {
        video.pause();
        video.removeAttribute("src");
        video.load();
        setReady(false);
        return;
      }
      const source = portrait.matches ? "/films/hero-exchange-mobile.mp4" : "/films/hero-exchange-desktop.mp4";
      if (video.getAttribute("src") !== source) {
        setReady(false);
        setFailed(false);
        video.src = source;
        video.load();
      }
      if (visible && !document.hidden) {
        video.play().catch(() => setReady(false));
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    });
    observer.observe(root.current!.closest("[data-hero-canvas]")!);
    preference.addEventListener("change", sync);
    portrait.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      portrait.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return <div ref={root} data-hero-media className={s.photograph}>
      {children}
      <video ref={film} className={s.film} data-ready={ready && !failed && !reduced}
        muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onLoadedData={() => setReady(true)}
        onError={() => {setFailed(true);setReady(false);}}/>
  </div>;
}
