"use client";
import Image from "next/image";
import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {address, directions, email, official, phone, services, tel} from "./content";
import {Icon} from "./icons";
import s from "./home.module.scss";

export function BranchFinder() {
  const [query, setQuery] = useState("");
  const match = address.toLowerCase().includes(query.trim().toLowerCase());
  return <div className={s.finder}>
    <label className={s.search}><Icon name="search"/><input type="search" aria-label="Search by city or locality" placeholder="Search by city or locality" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <div aria-live="polite">{match ? <article className={s.office}><p className={s.small}>Hyderabad, Telangana</p><h3>Habsiguda office</h3><address>{address}</address>
      <div className={s.linkRow}><a className={s.textLink} href={directions}>Get directions <Icon name="upRight"/></a><a className={s.textLink} href={tel}>Call the office <Icon name="arrow"/></a></div>
    </article> : <div className={s.empty}><p>No published office matches your search.</p><button className={s.textLink} onClick={()=>setQuery("")}>Show all locations <Icon/></button></div>}</div>
  </div>;
}

const films = [["60s", "1:00"], ["30s-a", "0:30"], ["30s-b", "0:32"]];

export function Films() {
  const player = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  const posterBounds = useRef<DOMRect | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const source = posterBounds.current;
    posterBounds.current = null;
    const video = videoRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!source || !video || preference.matches) return;

    const target = video.getBoundingClientRect();
    if (!target.width || !target.height) return;
    const x = source.left - target.left;
    const y = source.top - target.top;
    const travel = video.animate([
      {transform: `translate(${x}px, ${y}px) scale(${source.width / target.width}, ${source.height / target.height})`},
      {transform: "none"},
    ], {duration: 340, easing: "cubic-bezier(.22,.72,.24,1)"});
    const cancel = () => travel.cancel();
    window.addEventListener("resize", cancel);
    preference.addEventListener("change", cancel);
    return () => {
      cancel();
      window.removeEventListener("resize", cancel);
      preference.removeEventListener("change", cancel);
    };
  }, [active]);

  function play(index: number, poster?: HTMLButtonElement) {
    posterBounds.current = poster?.getBoundingClientRect() ?? null;
    setFailed(false);
    setActive(index);
    if (!player.current?.open) player.current?.showModal();
  }

  return <>
    <div className={s.films}>{films.map(([id, time], i) => <figure key={id}>
      <div className={s.screen}>
        <button className={s.poster} type="button" aria-label={`Play campaign film ${i+1}`} onClick={event => play(i, event.currentTarget)}>
          <Image sizes="(max-width:700px) 66vw, 30vw" src={`/images/film-${id}.jpg`} alt="" width="1080" height="1920"/>
          <span className={s.play}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="m5 2 10 7-10 7Z" fill="currentColor"/></svg></span>
        </button>
      </div>
      <figcaption>Campaign film {String(i+1).padStart(2,"0")} <span>{time}</span></figcaption>
      <noscript><a href={`/films/film-${id}.mp4`}>Watch film</a></noscript>
    </figure>)}</div>
    <dialog ref={player} className={s.player} aria-label="Brand film player" data-lenis-prevent
      onClose={() => setActive(null)} onClick={event => { if (event.target === player.current) player.current.close(); }}>
      <div className={s.playerPanel}>
        <div className={s.playerHeader}>
          <span>24 Karats Gold</span>
          <button type="button" autoFocus onClick={() => player.current?.close()}>Close <Icon name="close" size={16}/></button>
        </div>
        <div className={s.playerBody}>
          <div className={s.projection}>
            {active !== null && (failed
              ? <a className={s.filmError} href={official}>Visit the original film gallery <Icon name="upRight"/></a>
              : <video ref={videoRef} key={films[active][0]} autoPlay controls playsInline preload="none" poster={`/images/film-${films[active][0]}.jpg`}
                  src={`/films/film-${films[active][0]}.mp4`} aria-label={`Campaign film ${active+1}`} onError={() => setFailed(true)}/>)}
          </div>
          <div className={s.playlist}>
            <h3>Brand <em>films.</em></h3>
            {films.map(([id, time], i) => <button key={id} type="button" aria-pressed={active === i}
              aria-label={`Select campaign film ${i+1}`} onClick={() => play(i)}>
              <span>Film {String(i+1).padStart(2,"0")}</span><small>{time}</small>
            </button>)}
          </div>
        </div>
      </div>
    </dialog>
  </>;
}

export function ServiceLink({service, children, className}: {service: string; children: React.ReactNode; className?: string}) {
  return <a href="#enquiry" className={className} aria-label={"Enquire about "+service} onClick={()=>window.dispatchEvent(new CustomEvent("select-service", {detail: service}))}>{children}</a>;
}

export function Enquiry() {
  const [ready, setReady] = useState(false);
  const [service, setService] = useState("");
  useEffect(() => {
    setReady(true);
    const select = (event: Event) => {setService((event as CustomEvent<string>).detail); setDraft("");};
    window.addEventListener("select-service", select);
    return () => window.removeEventListener("select-service", select);
  }, []);
  const [draft,setDraft] = useState("");
  return <form className={s.form} action="#enquiry" onChange={()=>setDraft("")} onSubmit={e=>{
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nameField = e.currentTarget.elements.namedItem("name") as HTMLInputElement;
    if (!nameField.value.trim()) {nameField.setCustomValidity("Enter your name."); nameField.reportValidity(); return;}
    const body = ["Please call me about " + data.get("service") + ".", "", "Name: " + nameField.value.trim(), "Phone: " + data.get("phone"), "Preferred office: " + (data.get("branch") || "No preference"), "I agree to be contacted about this enquiry."].join("\n");
    const url = "mailto:"+email+"?subject="+encodeURIComponent("Callback request — "+data.get("service"))+"&body="+encodeURIComponent(body);
    setDraft(url);
    window.location.href=url;
  }}>
    <div className={s.fieldPair}><label>Your name<input autoComplete="name" name="name" required maxLength={100} placeholder="Full name" onInput={e=>e.currentTarget.setCustomValidity("")}/></label>
      <label>Phone number<input autoComplete="tel" type="tel" name="phone" required pattern="(\+91[ ]?)?[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number, optionally starting with +91." placeholder="10-digit mobile number"/></label></div>
    <div className={s.fieldPair}><label>Service<select name="service" required value={service} onChange={e=>setService(e.target.value)}><option disabled value="">Select a service</option>{services.map(x=><option key={x.id}>{x.name}</option>)}</select></label>
      <label>Branch preference <span>(optional)</span><select name="branch" defaultValue=""><option value="">No preference</option><option>Habsiguda, Hyderabad</option></select></label></div>
    <label className={s.consent}><input type="checkbox" required name="consent"/>I agree to be contacted by 24 Karats Gold about this enquiry.</label>
    <p className={s.formNote}>Your email app will open with your request. Send the email there to request a callback.</p>
    <button className={s.goldButton} disabled={!ready} type="submit">Request a Callback <Icon name="upRight"/></button>
    <p role="status">{draft && <>Your draft is ready. If your email app didn’t open, <a href={draft}>open the draft</a> or <a href={tel}>call {phone}</a>.</>}</p>
    <noscript>Please email <a href={'mailto:'+email}>{email}</a> to request a callback.</noscript>
  </form>;
}
