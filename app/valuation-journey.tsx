"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {ServiceLink} from "./interactive";
import {useEditorialTransition} from "./editorial-motion";
import {Icon} from "./icons";
import s from "./experience.module.scss";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {nav: "Your piece", title: "What you hold.", file: "campaign", alt: "A hand holding an engraved lotus kada against black", copy: "A bangle, a gift, a piece you have kept. Understanding its value begins with the whole ornament.", detail: "Start with the piece as it is. Ask how its settings, stones and fittings will be considered.", note: "The starting point"},
  {nav: "Weight", title: "Every gram matters.", file: "kada-weight", alt: "The same lotus kada resting on a steel weighing pan", copy: "The weight of a piece and the weight of its gold can be different. Stones and other materials may need to be accounted for.", detail: "Ask to see the weight used in your offer, and which parts of the piece are included.", note: "Whole piece → eligible weight"},
  {nav: "Purity", title: "Beneath the surface.", file: "kada-story", alt: "A close material study of the kada’s carved lotus petals and rope border", copy: "Colour and craftsmanship tell one part of the story. The gold content is another part of its valuation.", detail: "Ask how purity is assessed and what the result means. This material study illustrates the chapter, rather than a testing method.", note: "Material → gold content"},
  {nav: "Value", title: "Understanding value.", file: "kada-loupe", alt: "The lotus kada laid beside a loupe on an ivory inspection surface", copy: "Weight, assessed gold content, the applicable rate and disclosed deductions come together in the offer.", detail: "Ask for the basis of the valuation and a clear explanation of any deductions before agreeing.", note: "Assessment → explained offer"},
  {nav: "Your decision", title: "The decision is yours.", file: "campaign-portrait", alt: "A closer portrait view of the same kada held in a hand", copy: "An assessment gives you information. What happens next is a decision for you to make.", detail: "Take the time to understand the offer. Bring your questions to a conversation with the team.", note: "Understanding → your next step"},
];

export function ValuationJourney() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEditorialTransition(root, active);

  useEffect(() => {
    const context = gsap.context(() => {
      chapters.forEach((_, index) => {
        ScrollTrigger.create({trigger: `#valuation-${index + 1}`, start: () => innerWidth <= 700 ? "top 85%" : "top 58%", end: () => innerWidth <= 700 ? "bottom 85%" : "bottom 58%",
          onEnter: () => setActive(index), onEnterBack: () => setActive(index)});
      });
    }, root);
    return () => context.revert();
  }, []);

  return <section ref={root} id="process" className={s.valuation} aria-labelledby="process-title">
    <div className={s.storyHeading}><h2 id="process-title">From the piece<br/>to the offer.</h2>
      <div><p>One ornament. Five perspectives.<br/>Explore what goes into a valuation.</p><a href="#decision" className={s.quietLink}>Skip the journey<Icon name="arrow" size={15}/></a></div>
    </div>
    <div className={s.storyLayout}>
      <div className={s.sharedStage}>
        <nav className={s.chapterNav} aria-label="Valuation chapters">{chapters.map((chapter, i) => <a key={chapter.nav} href={`#valuation-${i + 1}`}
          aria-current={active === i ? "step" : undefined} aria-label={`Chapter ${i + 1}: ${chapter.nav}`} onClick={() => setActive(i)}>
          <span>0{i + 1}</span><span>{chapter.nav}</span><i aria-hidden="true"/>
        </a>)}</nav>
        <figure className={s.storyCanvas} data-chapter={active + 1}>
          {chapters.map((chapter, i) => <div key={chapter.file} data-frame data-active={active === i} aria-hidden={active !== i} className={s.exposure}>
            <Image src={`/images/${chapter.file}.webp`} alt={chapter.alt} fill sizes="(max-width:700px) 100vw, 59vw"/>
          </div>)}
          <figcaption><span aria-hidden="true">0{active + 1}</span><span>{chapters[active].note}</span></figcaption>
        </figure>
        <p className={s.studyNote}>Illustrative journey · Assessment methods are explained in person.</p>
      </div>
      <div className={s.chapterTrack}>{chapters.map((chapter, i) => <article key={chapter.nav} id={`valuation-${i + 1}`} className={s.chapter} data-active={active === i}>
        <span className={s.chapterIndex} aria-hidden="true">0{i + 1}</span>
        <div data-frame-copy={active === i}>
        <h3>{chapter.title}</h3><p>{chapter.copy}</p>
        <p className={s.chapterDetail}>{chapter.detail}</p>
        {i === 2 && <a className={s.quietLink} href="#factor-purity">Explore purity<Icon name="upRight" size={15}/></a>}
        {i === 4 && <ServiceLink className={s.action} service="Sell Gold">Discuss your piece<Icon name="upRight"/></ServiceLink>}
        </div>
      </article>)}</div>
    </div>
    <a className={s.storyExit} href="#decision">Now, look at the offer.<Icon name="down" size={20}/></a>
  </section>;
}
