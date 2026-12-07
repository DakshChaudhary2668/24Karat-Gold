import Image from "next/image";
import {ServiceDiscovery} from "./service-discovery";
import {ValuationJourney} from "./valuation-journey";
import {ValueExplained} from "./value-explained";
import {Header} from "./header";
import {Hero} from "./hero";
import {BranchFinder, Enquiry, Films, ServiceLink} from "./interactive";
import {Icon} from "./icons";
import {email, faqs, official, phone, services, tel} from "./content";
import s from "./home.module.scss";
import e from "./experience.module.scss";

export default function Home() {
  return <>
    <a className={s.skip} href="#main">Skip to main content</a><Header/>
    <main id="main">
      <Hero/>
      <ServiceDiscovery/>
      <ValuationJourney/>
      <ValueExplained/>
      <section id="evidence" className={e.evidence} aria-labelledby="evidence-title">
        <h2 id="evidence-title">Know before<br/>you go.</h2>
        <p className={e.evidenceIntro}>Practical details from the company’s published FAQs, so you can prepare for your visit.</p>
        <div className={e.evidenceAddress}><p>Your piece.<br/>Your ID.<br/>Your questions.</p><a className={e.quietLink} href={official + "/faqs"}>Read the company’s visit guidance <Icon name="upRight" size={15}/></a></div>
        <div className={e.evidenceNotes}>
          <div><h3>What to bring</h3><p>Bring a valid ID with your gold. Purchase bills and related records are helpful if you have them. Confirm any service-specific requirements before visiting.</p></div>
          <div><h3>In-person assessment</h3><p>The company’s FAQs explain that weight and purity are assessed at the branch. Valuation and applicable deductions are explained before you decide.</p><a className={e.quietLink} href={tel}>Confirm your visit <Icon name="upRight" size={15}/></a></div>
        </div>
      </section>

      <section className={s.filmSection} id="films"><div data-chapter className={s.filmLead}><h2>Stories<br/>in motion.</h2><p>The original 24 Karats Gold campaign. Choose a film, then press play.</p></div><Films/></section>
      <section className={s.branches} id="branches"><div><h2>Let’s meet.</h2><p>Find a branch. Search the published office details, get directions or call before you visit.</p></div><BranchFinder/></section>

      <section className={s.faq} id="questions"><h2>Your questions,<br/><em>answered.</em></h2><div>{faqs.map(([q,a])=><details key={q} name="gold-faq"><summary>{q}<span aria-hidden="true"/></summary><div className={s.answer}><p>{a}</p></div></details>)}</div></section>
      <section className={s.enquiry} id="enquiry"><div><h2>Discover the value<br/>of what you hold.</h2><p>Tell the team what you need. Start a conversation about your piece, your pledge or your next step.</p><a className={e.quietLink} href={tel}>Prefer to call? {phone} <Icon name="upRight" size={15}/></a></div><Enquiry/></section>
    </main>
    <footer className={s.footer}><div className={s.footerMain}><a href="#home" aria-label="24 Karats Gold home"><Image src="/images/brand.webp" alt="24 Karats Gold" width={155} height={52} unoptimized/></a>
      <div><h3>Services</h3>{services.map(x=><ServiceLink key={x.id} href={'#service-'+x.id} service={x.name}>{x.name}</ServiceLink>)}</div>
      <div><h3>Contact</h3><a href={tel}>{phone}</a><a href={'mailto:'+email}>{email}</a><a href="#branches">Habsiguda, Hyderabad</a></div>
      <div><h3>Follow us</h3><a href="https://www.instagram.com/24_karatsgold">Instagram <Icon name="upRight" size={12}/></a><a href="https://www.facebook.com/people/24kgold/61584163290950/">Facebook <Icon name="upRight" size={12}/></a></div>
    </div><div className={s.footerBase}><span>© 24 Karats Gold</span><div><a href={official+'/privacy-policy'}>Privacy Policy</a><a href={official+'/terms-and-conditions'}>Terms &amp; Conditions</a></div><a href="#home">Back to top <Icon name="upRight" size={13}/></a></div></footer>
  </>;
}
