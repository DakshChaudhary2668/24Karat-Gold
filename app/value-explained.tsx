"use client";

import {useEffect, useLayoutEffect, useRef, useState} from "react";
import gsap from "gsap";
import {Icon} from "./icons";
import {official} from "./content";
import s from "./experience.module.scss";

const factors = [
  {id: "weight", label: "Weight", question: "Which weight is being valued?", answer: "The piece’s total weight may include stones, settings or other materials. Ask which weight is eligible for the gold valuation and how the difference is accounted for.", prompt: "Your offer should make the weight basis clear."},
  {id: "purity", label: "Purity", question: "What gold content was assessed?", answer: "A gold alloy contains gold alongside other metals. The assessed gold content matters to the offer; colour and surface detail cannot establish it.", prompt: "Ask how purity was assessed and what the result means."},
  {id: "rate", label: "Rate basis", question: "Which rate applies to the offer?", answer: "A rate needs a basis and a time. Ask which rate is being applied to your assessed gold and when it applies.", prompt: "Confirm the applicable rate with the team. No live rate is shown here."},
  {id: "deductions", label: "Deductions", question: "What changes the final amount?", answer: "Review the valuation alongside each applicable deduction. Ask what each deduction covers and how it affects the final offer.", prompt: "Understand the final amount before deciding whether to proceed."},
];

export function ValueExplained() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const sync = () => {
      const index = factors.findIndex(factor => location.hash === `#factor-${factor.id}`);
      if (index >= 0) setActive(index);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {window.removeEventListener("hashchange", sync);window.removeEventListener("popstate", sync);};
  }, []);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({defaults: {ease: "power3.out"}})
          .fromTo('[data-diagram-active="true"] [data-material]', {scaleX: 0.82, opacity: 0.35}, {scaleX: 1, opacity: 1, transformOrigin: "left", duration: 0.65, stagger: 0.08})
          .fromTo('[data-factor-copy="true"]', {y: 8, opacity: 0.5}, {y: 0, opacity: 1, duration: 0.45}, 0.12);
      });
    }, root);
    return () => {media.revert();context.revert();};
  }, [active]);

  return <section ref={root} id="decision" className={s.breakdown} aria-labelledby="value-title">
    <div className={s.breakdownHead}><h2 id="value-title">Value has<br/>a basis.</h2><p>Explore the parts of an offer.<br/>Know what to ask before you decide.</p></div>
    <div className={s.factors} role="group" aria-label="Explore valuation factors">{factors.map((factor, i) => <button type="button" key={factor.id} id={`factor-${factor.id}`} aria-expanded={active === i}
      aria-controls={`factor-answer-${factor.id}`} onFocus={() => {if (location.hash === `#factor-${factor.id}`) setActive(i);}} onClick={() => setActive(i)}><span>{factor.label}</span><Icon name={active === i ? "down" : "upRight"} size={20}/></button>)}</div>
    <figure className={s.factorVisual} aria-label={`${factors[active].label}: conceptual explanation`}>
      <div className={s.materialDiagram} data-diagram-active={active === 0} hidden={active !== 0}>
        <div className={s.materialWhole} data-material><span>The whole piece</span></div>
        <div className={s.materialParts}><div data-material>Eligible gold</div><div data-material>Other materials</div></div>
        <p>A whole piece.<br/>An eligible weight.</p>
      </div>
      <div className={s.materialDiagram} data-diagram-active={active === 1} hidden={active !== 1}>
        <div className={s.alloy} data-material><span>Gold</span><span>Other metals</span></div>
        <p>Craft is visible.<br/>Gold content is assessed.</p>
      </div>
      <div className={s.materialDiagram} data-diagram-active={active === 2} hidden={active !== 2}>
        <div className={s.rateBasis}><div data-material><span>The basis</span><strong>Which rate?</strong></div><div data-material><span>The time</span><strong>When applied?</strong></div></div>
        <p>Two questions that put<br/>a rate in context.</p>
      </div>
      <div className={s.materialDiagram} data-diagram-active={active === 3} hidden={active !== 3}>
        <div className={s.offerLedger}><div data-material><span>Assessed value</span><span>Starting point</span></div><div data-material><span>Deductions</span><span>Explained individually</span></div><div data-material><span>Final offer</span><span>Your decision</span></div></div>
      </div>
      <figcaption>Conceptual illustration · Not to scale.</figcaption>
    </figure>
    <div className={s.factorDetail}>{factors.map((factor, i) => <div key={factor.id} id={`factor-answer-${factor.id}`} data-factor-copy={active === i} hidden={active !== i}>
      <h3>{factor.question}</h3><p>{factor.answer}</p><span>{factor.prompt}</span>
    </div>)}<a className={s.quietLink} href={official + "/faqs"}>Company valuation FAQs<Icon name="upRight" size={15}/></a></div>
    <noscript><dl>{factors.map(factor => <div key={factor.id}><dt>{factor.question}</dt><dd>{factor.answer}</dd></div>)}</dl></noscript>
  </section>;
}
