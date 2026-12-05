"use client";
import {useEffect, useRef, useState} from "react";
import Image from "next/image";
import {Icon} from "./icons";
import s from "./home.module.scss";

const links = [["Our Services","services"],["The Process","process"],["Brand Films","films"],["Branches","branches"]];

export function Header() {
  const [section, setSection] = useState("");
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setSection(entry.target.id);
    }, {rootMargin: "-22% 0px -77% 0px"});
    document.querySelectorAll("main > section, footer").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus({preventScroll:true});
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width:701px)");
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  return <header ref={header} className={[s.header, open ? s.open : ""].join(" ")}
    onKeyDown={e=>{if(e.key==="Escape" && open){setOpen(false);toggle.current?.focus();}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false);}}>
    <div className={s.navbar}>
      <a href="#home" aria-label="24 Karats Gold home" onClick={()=>setOpen(false)}><Image className={s.logo} src="/images/brand.webp" alt="24 Karats Gold" width={554} height={186} priority unoptimized/></a>
      <nav id="site-nav" aria-label="Main navigation">{links.map(([label,id])=><a key={id} aria-current={section===id ? "location" : undefined} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
      <a href="#enquiry" className={s.navAction} onClick={()=>setOpen(false)}>Enquire Now <Icon name="upRight" size={14}/></a>
      <button type="button" aria-expanded={open} aria-controls="site-nav" aria-label={open?"Close menu":"Open menu"} ref={toggle} className={s.menuToggle} onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"}/></button>
    </div>
  </header>;
}
