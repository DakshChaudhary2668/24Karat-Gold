"use client";

import Image from "next/image";
import {useState} from "react";
import {steps} from "./content";
import {Icon} from "./icons";
import {ServiceLink} from "./interactive";
import s from "./home.module.scss";

const photographs = [
  {file: "campaign", alt: "The whole lotus kada held gently between two fingers", caption: "Begin with the whole piece."},
  {file: "kada-weight", alt: "The lotus kada resting on a brushed steel weighing pan", caption: "Establish the gold weight."},
  {file: "kada-loupe", alt: "The carved band of the kada beside a jeweller’s loupe", caption: "Look closer at the material."},
  {file: "kada-story", alt: "Raised lotus petals and rope borders on the kada", caption: "Bring the assessment together."},
];

export function Assessment() {
  const [active, setActive] = useState(0);

  return <div className={s.assessment}>
    <figure className={s.assessmentFigure}>
      <div className={s.assessmentImage}>
        {photographs.map((photo, index) => <div key={photo.file} className={s.assessmentExposure} data-active={index === active} aria-hidden={index !== active}>
          <Image src={`/images/${photo.file}.webp`} alt={photo.alt} fill sizes="(max-width:700px) 90vw, 48vw"/>
        </div>)}
      </div>
      <figcaption aria-live="polite">{photographs[active].caption}</figcaption>
      <p className={s.illustrationNote}>An illustrated assessment journey. Your piece is assessed in person.</p>
    </figure>
    <div>
      <ol className={s.assessmentSteps}>
        {steps.map(([title, copy], index) => <li key={title} data-selected={active === index}>
          <h3><button type="button" aria-pressed={active === index} aria-label={`View ${title.toLowerCase()} photograph`} onClick={() => setActive(index)}>
            <span aria-hidden="true">0{index + 1}</span>{title}<Icon name="arrow" size={19}/>
          </button></h3>
          <p>{copy}</p>
        </li>)}
      </ol>
      <ServiceLink className={s.textLink} service="Sell Gold">Discuss your piece <Icon name="upRight"/></ServiceLink>
    </div>
  </div>;
}
