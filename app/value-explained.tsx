"use client";

import {useState} from "react";
import {Icon} from "./icons";
import {official} from "./content";
import s from "./experience.module.scss";

const factors = [
  {id: "weight", label: "Weight", question: "Which weight is being valued?", answer: "Ask for the eligible gold weight, including how stones, settings and other materials are treated.", prompt: "The piece’s total weight may differ from its eligible gold weight."},
  {id: "purity", label: "Purity", question: "What gold content was assessed?", answer: "Ask how the result was established and how it affects the valuation of your piece.", prompt: "Understand the assessed gold content, beyond the appearance of the piece."},
  {id: "rate", label: "Rate basis", question: "Which rate applies to the offer?", answer: "Ask which market rate is being used and when it applies. No live rate is quoted on this website.", prompt: "A rate has a basis and a time. Ask the team to explain both."},
  {id: "deductions", label: "Deductions", question: "What changes the final amount?", answer: "Review each applicable deduction and the final amount before deciding whether to proceed.", prompt: "The amount you agree to should come with an explanation."},
];

export function ValueExplained() {
  const [active, setActive] = useState(0);
  return <section id="decision" className={s.breakdown} aria-labelledby="value-title">
    <div className={s.breakdownHead}><h2 id="value-title">The offer,<br/>made clear.</h2><p>Four things to understand.<br/>Select a factor to see what to ask.</p></div>
    <div className={s.factors} role="group" aria-label="Explore valuation factors">{factors.map((factor, i) => <button type="button" key={factor.id} id={`factor-${factor.id}`} aria-expanded={active === i}
      aria-controls={`factor-answer-${factor.id}`} onFocus={() => {if (location.hash === `#factor-${factor.id}`) setActive(i);}} onClick={() => setActive(i)}><span>{factor.label}</span><Icon name={active === i ? "down" : "upRight"} size={25}/></button>)}</div>
    <div className={s.factorDetail}>{factors.map((factor, i) => <div key={factor.id} id={`factor-answer-${factor.id}`} hidden={active !== i}>
      <h3>{factor.question}</h3><p>{factor.answer}</p><span>{factor.prompt}</span>
    </div>)}<a className={s.quietLink} href={official + "/faqs"}>Company valuation FAQs<Icon name="upRight" size={15}/></a></div>
    <noscript><dl>{factors.map(factor => <div key={factor.id}><dt>{factor.question}</dt><dd>{factor.answer}</dd></div>)}</dl></noscript>
  </section>;
}
