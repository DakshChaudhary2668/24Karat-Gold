"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {services} from "./content";
import {ServiceLink} from "./interactive";
import {useEditorialTransition} from "./editorial-motion";
import {Icon} from "./icons";
import s from "./experience.module.scss";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {nav: "Your piece", title: "Begin with your piece.", file: "piece-held", alt: "The engraved bangle from the opening film held in a hand", copy: "A bangle, a gift, a piece you have kept. Understanding its value begins with the whole ornament.", detail: "Start with the piece as it is. Ask how its settings, stones and fittings will be considered.", note: "The whole ornament", lens: "Look at the details", factor: "weight"},
  {nav: "Weight", title: "Which weight counts?", file: "piece-detail", alt: "The same engraved bangle turned in the hand", copy: "The whole piece and its eligible gold weight can be different. Stones and other materials may need to be accounted for.", detail: "See how the whole piece, non-gold materials and eligible gold relate below. Ask which weight is used in your offer.", note: "Whole piece → eligible gold", lens: "Inspect the piece", factor: "weight"},
  {nav: "Purity", title: "Beyond the surface.", file: "piece-detail", alt: "A closer view of the film bangle’s engraved surface", copy: "An intricate surface tells you about craftsmanship. It cannot establish the gold content on its own.", detail: "Purity needs an assessment. Ask how the result was established and what it means for your valuation.", note: "Appearance ≠ assessed gold content", lens: "Look at the engraving", factor: "purity"},
  {nav: "Value", title: "Bring it together.", file: "piece-exchange", alt: "The same bangle being passed between two hands", copy: "Eligible weight, assessed gold content, the rate basis and any deductions inform the offer.", detail: "Explore each factor below. A clear offer explains the basis of the amount, so you can decide with understanding.", note: "Assessment → explained offer", lens: "Inspect the ornament", factor: "rate"},
  {nav: "Your decision", title: "Your gold. Your choice.", file: "piece-exchange", alt: "The opening film’s bangle held by the receiving hand", copy: "An assessment gives you information. What happens next is a decision for you to make.", detail: "Take the time to understand the offer. Bring your questions to a conversation with the team.", note: "Understanding → your next step", lens: "Look at the details", factor: "deductions"},
];

const preparation = {
  release: {title: "Start with your pledge.", intro: "The right next step depends on your existing pledge. A conversation helps you understand what applies to your situation.", steps: [
    ["Have the details ready.", "Keep your pledge records and lender details available for the conversation."],
    ["Understand the next steps.", "Ask the team to explain documentation and the release process for your particular pledge."],
    ["Decide with clarity.", "Confirm applicable amounts, charges and responsibilities before agreeing to proceed."],
  ]},
  silver: {title: "Start with the material.", intro: "Silver pieces and diamond jewellery need a conversation relevant to their material. Confirm what can be assessed before you visit.", steps: [
    ["Describe your jewellery.", "Tell the team whether you have silver pieces, diamond jewellery or a combination of materials."],
    ["Ask about assessment.", "Confirm eligibility, what to bring and how your particular piece will be considered."],
    ["Understand the offer.", "Ask for the assessment basis and any applicable deductions before making your decision."],
  ]},
};

export function ValuationJourney() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [close, setClose] = useState(false);
  const [service, setService] = useState(services[0].name);
  const selected = services.find(item => item.name === service) ?? services[0];
  useEditorialTransition(root, active, "focus");

  useEffect(() => {
    const select = (event: Event) => setService((event as CustomEvent<string>).detail);
    window.addEventListener("select-service", select);
    return () => window.removeEventListener("select-service", select);
  }, []);

  useEffect(() => {
    setClose(false);
    if (selected.id !== "sell") {ScrollTrigger.refresh(); return;}
    const context = gsap.context(() => {
      chapters.forEach((_, index) => {
        ScrollTrigger.create({trigger: `#valuation-${index + 1}`, start: () => innerWidth <= 700 ? "top 85%" : "top 58%", end: () => innerWidth <= 700 ? "bottom 85%" : "bottom 58%",
          onEnter: () => setActive(index), onEnterBack: () => setActive(index)});
      });
    }, root);
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [selected.id]);

  useEffect(() => {setClose(false);}, [active]);

  if (selected.id !== "sell") {
    const guide = preparation[selected.id as keyof typeof preparation];
    return <section ref={root} id="process" className={s.preparation} aria-labelledby="process-title">
      <div className={s.preparationImage}><Image src={`/images/${selected.image}.webp`} alt={selected.alt} fill sizes="(max-width:700px) 100vw, 42vw"/></div>
      <div className={s.preparationContent}><h2 id="process-title">{guide.title}</h2><p>{guide.intro}</p>
        <ol>{guide.steps.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        <ServiceLink service={selected.name} className={s.action}>Discuss {selected.id === "release" ? "your pledge" : "your jewellery"}<Icon name="upRight"/></ServiceLink>
        <a href="#journey" className={s.quietLink}>Explore another service<Icon name="arrow" size={15}/></a>
      </div>
    </section>;
  }

  return <section ref={root} id="process" className={s.valuation} aria-labelledby="process-title">
    <div className={s.storyHeading}><h2 id="process-title">A piece.<br/>A perspective.</h2>
      <div><p>Follow the ornament from the opening film.<br/>Discover what appearance alone cannot tell you.</p><a href="#decision" className={s.quietLink}>Skip to the offer<Icon name="arrow" size={15}/></a></div>
    </div>
    <div className={s.storyLayout}>
      <div className={s.sharedStage}>
        <nav className={s.chapterNav} aria-label="Valuation chapters">{chapters.map((chapter, i) => <a key={chapter.nav} href={`#valuation-${i + 1}`}
          aria-current={active === i ? "step" : undefined} aria-label={`Chapter ${i + 1}: ${chapter.nav}`} onClick={() => setActive(i)}>
          <span>0{i + 1}</span><span>{chapter.nav}</span><i aria-hidden="true"/>
        </a>)}</nav>
        <figure className={s.storyCanvas} data-chapter={active + 1} data-close={close}>
          <div className={s.inspectionCamera}>
            {chapters.map((chapter, i) => <div key={chapter.nav} data-frame data-active={active === i} aria-hidden={active !== i} className={s.exposure}>
              <Image src={`/images/${chapter.file}.webp`} alt={chapter.alt} fill sizes="(max-width:700px) 100vw, 59vw"/>
            </div>)}
          </div>
          <figcaption><span aria-hidden="true">0{active + 1}</span><span>{chapters[active].note}</span></figcaption>
        </figure>
        <div className={s.inspectionTools}><p>Film study · Explore the same piece.</p><button type="button" aria-pressed={close} onClick={() => setClose(!close)}>{close ? "Return to full view" : chapters[active].lens}<Icon name={close ? "arrow" : "upRight"} size={15}/></button></div>
      </div>
      <div className={s.chapterTrack}>{chapters.map((chapter, i) => <article key={chapter.nav} id={`valuation-${i + 1}`} className={s.chapter} data-active={active === i}>
        <span className={s.chapterIndex} aria-hidden="true">0{i + 1}</span>
        <div data-frame-copy={active === i}>
          <h3>{chapter.title}</h3><p>{chapter.copy}</p><p className={s.chapterDetail}>{chapter.detail}</p>
          {i > 0 && i < 4 && <a className={s.quietLink} href={`#factor-${chapter.factor}`}>Explore {chapter.factor === "rate" ? "the offer" : chapter.factor}<Icon name="upRight" size={15}/></a>}
          {i === 4 && <ServiceLink className={s.action} service="Sell Gold">Discuss your piece<Icon name="upRight"/></ServiceLink>}
        </div>
      </article>)}</div>
    </div>
    <a className={s.storyExit} href="#decision">From the piece to the offer.<Icon name="down" size={20}/></a>
  </section>;
}
