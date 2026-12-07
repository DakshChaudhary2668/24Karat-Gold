import {getImageProps} from "next/image";
import {HeroMotion} from "./motion";
import {HeroFilm} from "./hero-film";
import {Icon} from "./icons";
import {tel} from "./content";
import s from "./hero.module.scss";

export function Hero() {
  const options = {
    alt: "A hand gently turning an engraved gold bangle against a black background",
    quality: 85,
    sizes: "100vw",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };
  const desktop = getImageProps({...options, src: "/images/hero-exchange-desktop.webp", width: 1920, height: 1080}).props;
  const portrait = getImageProps({...options, src: "/images/hero-exchange-mobile.webp", width: 960, height: 540}).props;

  return <HeroMotion>
    <div className={s.sticky}>
      <div data-hero-canvas className={s.canvas}>
        <HeroFilm><picture>
          <source media="(orientation: portrait)" srcSet={portrait.srcSet} sizes={portrait.sizes}/>
          <img {...desktop} alt={options.alt}/>
        </picture></HeroFilm>
        <div className={s.shade}/>
        <div className={s.content}>
          <h1 id="hero-title"><span className={s.line}><span data-hero-line>Know what</span></span><span className={s.line}><span data-hero-line>your gold</span></span><span className={s.line}><span data-hero-line>is <em>worth.</em></span></span></h1>
          <div data-hero-support className={s.description}>
            <p>Gold selling. Pledged-gold support.<br/>Silver &amp; diamond jewellery services.</p>
            <div className={s.actions}>
              <a href="#enquiry" className={s.primary}>Request a Valuation <Icon name="upRight" size={17}/></a>
              <a href="#branches" className={s.secondary}>Find a Branch <Icon name="arrow" size={17}/></a>
            </div>
          </div>
        </div>
        <div className={s.foot}>
          <a href="#journey">From gold to value <Icon name="down" size={16}/></a>
          <a href={tel}>Talk to the team <Icon name="upRight" size={15}/></a>
        </div>
      </div>
    </div>
  </HeroMotion>;
}
