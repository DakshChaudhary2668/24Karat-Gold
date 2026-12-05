import Image, {getImageProps} from "next/image";
import {Assessment} from "./assessment";
import {Header} from "./header";
import {Motion} from "./motion";
import {BranchFinder, Enquiry, Films, ServiceLink} from "./interactive";
import {Icon} from "./icons";
import {email, faqs, official, phone, services, tel} from "./content";
import s from "./home.module.scss";

function Photo({file,alt,sizes}: {file:string;alt:string;sizes:string}) {
  return <Image src={'/images/'+file+'.webp'} alt={alt} fill sizes={sizes}/>;
}

export default function Home() {
  const imageOptions = {
    alt: "A hand holding a gold kada with carved lotus flowers and rope borders",
    quality: 85,
    sizes: "100vw",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };
  const desktop = getImageProps({...imageOptions, src: "/images/campaign.webp", width: 1920, height: 1080}).props;
  const portrait = getImageProps({...imageOptions, src: "/images/campaign-portrait.webp", width: 1080, height: 1920}).props;
  return <>
    <a className={s.skip} href="#main">Skip to main content</a><Header/><Motion/>
    <main id="main">
      <section aria-labelledby="hero-title" id="home" data-hero-stage className={s.heroStage}>
        <div className={s.heroStick}><div data-hero-canvas className={s.hero}>
          <picture className={s.heroImage}>
            <source media="(orientation: portrait)" srcSet={portrait.srcSet} sizes={portrait.sizes}/>
            <img {...desktop} alt={imageOptions.alt}/>
          </picture>
          <div className={s.shade}/>
          <div className={s.heroCopy}>
            <span className={s.campaignLabel}>The reveal of value</span>
            <h1 id="hero-title">Every gram.<br/><em>Made clear.</em></h1>
            <p>Sell your gold. Understand its value.<br/>Decide with confidence.</p>
            <div className={s.heroActions}><a className={s.goldButton} href="#enquiry">Request a Valuation <Icon name="upRight" size={16}/></a>
              <a className={s.branchLink} href="#branches">Find a Branch <Icon name="arrow" size={16}/></a></div>
          </div>
          <div className={s.heroFoot}>
            <div className={s.heroRoutes}><a href="#service-sell">Gold selling</a><i aria-hidden="true"/><a href="#service-release">Pledged-gold support</a></div>
            <a href="#services" className={s.scrollLink}><span>Explore services</span><Icon name="down" size={15}/></a>
          </div>
        </div></div>
      </section>

      <section className={s.services} id="services"><div data-services-heading className={s.sectionHead}><h2>Our <em>services.</em></h2><a className={s.textLink} href="#enquiry">Ask about your piece <Icon name="upRight"/></a></div>
        <div className={s.serviceGrid}>{services.map(x=><article key={x.id} className={s.service} id={'service-'+x.id}>
          <ServiceLink className={s.serviceLink} service={x.name}>
            <div className={s.servicePhoto}><Photo file={x.image} alt={x.alt} sizes="(max-width:700px) 90vw, 36vw"/></div>
            <div className={s.serviceTitle}><h3>{x.name}</h3><span aria-hidden="true"><Icon name="upRight" size={22}/></span></div>
            <p>{x.copy}</p>
          </ServiceLink>
        </article>)}</div>
      </section>

      <section id="introduction" data-chapter className={s.intro}>
        <figure className={s.ornamentStudy}>
          <div className={s.introPhoto} aria-hidden="true">
            <Photo file="campaign" alt="" sizes="(max-width:700px) 100vw, 54vw"/>
            <div className={s.engraving}><Photo file="kada-story" alt="" sizes="(max-width:700px) 100vw, 54vw"/></div>
          </div>
          <fieldset className={s.studyControls}>
            <legend className={s.visuallyHidden}>View the lotus kada</legend>
            <label><input type="radio" name="kada-view" value="whole" defaultChecked/><span>Whole bangle</span></label>
            <label><input type="radio" name="kada-view" value="detail"/><span>Engraving</span></label>
          </fieldset>
          <figcaption className={s.visuallyHidden}>A gold kada with a repeating band of raised lotus petals between two twisted rope borders.</figcaption>
        </figure>
        <div><h2>The story behind<br/><em>your gold.</em></h2>
          <p>The edge of a bangle softens where it touches the wrist. Its weight can be measured. What it has meant to the person wearing it is theirs alone.</p>
          <a className={s.textLink} href="#process">Follow the assessment <Icon/></a>
        </div>
      </section>

      <section className={s.process} id="process"><div className={s.processHead}><h2>How valuation<br/><em>works.</em></h2><p>Follow the lotus kada from the weighing tray to the offer.</p></div>
        <Assessment/>
      </section>

      <section id="decision" data-chapter className={s.trust}>
        <div className={s.decisionLead}><h2>From the piece<br/>to the <em>offer.</em></h2>
          <p>You’ve seen the kada’s weight and material examined. These are the details to review when your own piece is valued.</p>
          <div className={s.decisionImage}><Photo file="kada-loupe" alt="The engraved kada, ready for a closer assessment" sizes="(max-width:700px) 90vw, 40vw"/></div>
        </div>
        <div><dl>
          <div><dt>The gold weight</dt><dd>Ask which parts of the piece are included, especially if it has stones or other fittings.</dd></div>
          <div><dt>The rate and purity</dt><dd>Ask which market rate was used and how the assessed gold content affects the offer.</dd></div>
          <div><dt>The final amount</dt><dd>Review any applicable deductions before you agree to sell.</dd></div>
        </dl><a className={s.textLink} href={official+"/faqs"}>Read the company’s valuation FAQs <Icon name="upRight"/></a></div>
      </section>

      <section className={s.filmSection} id="films"><div data-chapter className={s.filmLead}><h2>Brand <em>films.</em></h2><p>Three short films from the 24 Karats Gold campaign on selling and releasing pledged gold.</p></div><Films/></section>
      <section className={s.branches} id="branches"><div><h2>Find a branch.</h2><p>Meet the team in person. Call ahead to discuss your jewellery and what to bring.</p></div><BranchFinder/></section>

      <section className={s.faq} id="questions"><h2>Your questions,<br/><em>answered.</em></h2><div>{faqs.map(([q,a])=><details key={q} name="gold-faq"><summary>{q}<span aria-hidden="true"/></summary><div className={s.answer}><p>{a}</p></div></details>)}</div></section>
      <section className={s.enquiry} id="enquiry"><div data-chapter><div className={s.enquiryImage}><Photo file="campaign" alt="A hand holding the same lotus kada that opened the story" sizes="(max-width:700px) 90vw, 45vw"/></div><h2>Discover the value<br/>of <em>your gold.</em></h2><p>Every piece has its own story. Bring yours to a conversation with the team.</p></div><Enquiry/></section>
    </main>
    <footer className={s.footer}><div className={s.footerMain}><a href="#home" aria-label="24 Karats Gold home"><Image src="/images/brand.webp" alt="24 Karats Gold" width={155} height={52} unoptimized/></a>
      <div><h3>Services</h3>{services.map(x=><a key={x.id} href={'#service-'+x.id}>{x.name}</a>)}</div>
      <div><h3>Contact</h3><a href={tel}>{phone}</a><a href={'mailto:'+email}>{email}</a><a href="#branches">Habsiguda, Hyderabad</a></div>
      <div><h3>Follow us</h3><a href="https://www.instagram.com/24_karatsgold">Instagram <Icon name="upRight" size={12}/></a><a href="https://www.facebook.com/people/24kgold/61584163290950/">Facebook <Icon name="upRight" size={12}/></a></div>
    </div><div className={s.footerBase}><span>© 24 Karats Gold</span><div><a href={official+'/privacy-policy'}>Privacy Policy</a><a href={official+'/terms-and-conditions'}>Terms &amp; Conditions</a></div><a href="#home">Back to top <Icon name="upRight" size={13}/></a></div></footer>
  </>;
}
