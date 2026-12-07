"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import {services} from "./content";
import {useEditorialTransition} from "./editorial-motion";
import {Icon} from "./icons";
import s from "./experience.module.scss";

const guidance = [
  {title: "A piece you own.\nA choice you make.", action: "Discuss selling your gold", next: "Explore the valuation", destination: "process"},
  {title: "Gold pledged.\nPossibilities open.", action: "Discuss your pledged gold", next: "Prepare for the conversation", destination: "process"},
  {title: "A different material.\nThe same clarity.", action: "Ask about your jewellery", next: "Explore your next step", destination: "process"},
];

export function ServiceDiscovery() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? selected;
  const root = useRef<HTMLElement>(null);
  useEditorialTransition(root, active, "service");
  useEffect(() => {
    const select = (event: Event) => {
      const index = services.findIndex(service => service.name === (event as CustomEvent<string>).detail);
      if (index >= 0) {setSelected(index);setPreview(null);}
    };
    window.addEventListener("select-service", select);
    return () => window.removeEventListener("select-service", select);
  }, []);

  function choose(index: number) {
    setSelected(index);
    setPreview(null);
    window.dispatchEvent(new CustomEvent("select-service", {detail: services[index].name}));
  }

  return <section ref={root} id="journey" className={s.discovery} aria-labelledby="services-title">
    <div id="services" className={s.discoveryHead}>
      <h2 id="services-title">What brings<br/>you here?</h2>
      <p>Start with what you need.<br/>We’ll help you understand the next step.</p>
    </div>
    <div className={s.discoveryBody}>
      <div className={s.serviceCanvas} data-service={services[active].id}>
        {services.map((service, i) => <div key={service.id} data-frame data-active={active === i} aria-hidden={active !== i} className={s.exposure}>
          <Image src={`/images/${service.image}.webp`} alt={service.alt} fill sizes="(max-width:700px) 90vw, 48vw"/>
        </div>)}
        <span className={s.canvasCaption}>Material study · {services[active].name}</span>
      </div>
      <div className={s.serviceChoices} onPointerLeave={() => setPreview(null)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null);
      }}>
        <div className={s.choices} role="group" aria-label="Choose a service">
          {services.map((service, i) => <button key={service.id} id={`service-${service.id}`} type="button" aria-pressed={selected === i}
            aria-controls="service-guidance" data-preview={active === i} onClick={() => choose(i)}
            onPointerEnter={event => {if (event.pointerType === "mouse") setPreview(i);}}
            onFocus={() => setPreview(i)} onKeyDown={event => {
              const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
              if (!direction) return;
              event.preventDefault();
              const buttons = event.currentTarget.parentElement!.querySelectorAll("button");
              buttons[(i + direction + services.length) % services.length].focus();
            }}>
            <span className={s.choiceNumber}>0{i + 1}</span><span>{service.name}</span><Icon name="upRight" size={22}/>
          </button>)}
        </div>
        <div id="service-guidance" className={s.serviceGuidance}>
          {services.map((service, i) => <div key={service.id} data-frame-copy={active === i} hidden={active !== i}>
            <h3>{guidance[i].title}</h3><p>{service.copy}</p>
            <a href="#enquiry" className={s.action} onClick={() => choose(i)}>{guidance[i].action}<Icon name="upRight"/></a>
            <a className={s.quietLink} href={`#${guidance[i].destination}`}>{guidance[i].next}<Icon name="arrow" size={15}/></a>
          </div>)}
        </div>
        <p className={s.selectionStatus} role="status">Selected for your enquiry: {services[selected].name}</p>
      </div>
    </div>
    <noscript><div className={s.fallback}>{services.map(service => <div key={service.id}><h3>{service.name}</h3><p>{service.copy}</p><a href="#enquiry">Enquire about {service.name}</a></div>)}</div></noscript>
  </section>;
}
