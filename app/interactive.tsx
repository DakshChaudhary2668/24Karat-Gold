"use client";
import Image from "next/image";
import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {address, directions, email, official, phone, services, tel, whatsapp} from "./content";
import {Icon} from "./icons";
import {useEditorialTransition} from "./editorial-motion";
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
  const gallery = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  const posterBounds = useRef<DOMRect | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEditorialTransition(gallery, selected);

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
    <div ref={gallery} className={s.filmGallery}>
      <div className={s.featuredFilm}>
        {films.map(([id], i) => <div key={id} data-frame data-active={selected === i} aria-hidden={selected !== i} className={s.filmExposure}>
          <Image sizes="(max-width:700px) 80vw, 32vw" src={`/images/film-${id}.jpg`} alt="" fill/>
        </div>)}
        <button className={s.featuredPlay} type="button" aria-label={`Play campaign film ${selected + 1}`} onClick={event => play(selected, event.currentTarget)}>
          <span className={s.filmPlayText}>Play film <Icon name="arrow" size={20}/></span>
        </button>
      </div>
      <div className={s.filmSelector}>
        <p className={s.filmCount} aria-hidden="true">0{selected + 1}<span>/ 03</span></p>
        <p className={s.filmCaption}>24 Karats Gold<br/>The campaign collection.</p>
        <div role="group" aria-label="Choose a campaign film">{films.map(([id,time],i) => <button key={id} type="button" aria-pressed={selected === i} aria-label={`Preview campaign film ${i+1}`} onClick={() => setSelected(i)}><span>Film 0{i+1}</span><small>{time}</small><Icon name="upRight" size={16}/></button>)}</div>
        <p className={s.filmHint}>Select a film to preview.<br/>Sound begins only when you press play.</p>
        <noscript>{films.map(([id], i) => <p key={id}><a href={`/films/film-${id}.mp4`}>Watch campaign film {i+1}</a></p>)}</noscript>
      </div>
    </div>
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

export function ServiceLink({service, children, className, href = "#enquiry"}: {service: string; children: React.ReactNode; className?: string; href?: string}) {
  return <a href={href} className={className} aria-label={"Enquire about "+service} onClick={()=>window.dispatchEvent(new CustomEvent("select-service", {detail: service}))}>{children}</a>;
}

export function Enquiry() {
  const [ready, setReady] = useState(false);
  const [service, setService] = useState(services[0].name);
  useEffect(() => {
    setReady(true);
    const select = (event: Event) => {setService((event as CustomEvent<string>).detail); setDraft("");};
    window.addEventListener("select-service", select);
    return () => window.removeEventListener("select-service", select);
  }, []);
  const [draft, setDraft] = useState("");
  const [draftChannel, setDraftChannel] = useState("email");
  const [errors, setErrors] = useState<Record<string, string>>({});
  return <form className={s.form} action="#enquiry" onChange={event => {
    setDraft("");
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
    if (field.name) setErrors(current => ({...current, [field.name]: ""}));
  }} onInvalid={event => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
    const messages: Record<string, string> = {
      name: "Enter your name.",
      phone: "Enter a 10-digit Indian mobile number.",
      service: "Choose the service you want to discuss.",
      consent: "Confirm that the team may contact you about this request.",
    };
    setErrors(current => ({...current, [field.name]: messages[field.name] || field.validationMessage}));
  }} onSubmit={e=>{
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nameField = e.currentTarget.elements.namedItem("name") as HTMLInputElement;
    if (!nameField.value.trim()) {nameField.setCustomValidity("Enter your name."); nameField.reportValidity(); return;}
    const body = ["Please call me about " + data.get("service") + ".", "", "Name: " + nameField.value.trim(), "Phone: " + data.get("phone"), "Preferred office: " + (data.get("branch") || "No preference"), "I agree to be contacted about this enquiry."].join("\n");
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "WhatsApp";
    const url = channel === "email"
      ? "mailto:" + email + "?subject=" + encodeURIComponent("Callback request — " + data.get("service")) + "&body=" + encodeURIComponent(body)
      : whatsapp + "?text=" + encodeURIComponent(body);
    setDraft(url);
    setDraftChannel(channel);
    if (channel === "email") window.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  }}>
    <div className={s.fieldPair}><label>Your name<input autoComplete="name" name="name" aria-invalid={!!errors.name} aria-describedby="name-error" required maxLength={100} placeholder="Full name" onInput={e=>e.currentTarget.setCustomValidity("")}/><span className={s.fieldError} id="name-error">{errors.name}</span></label>
      <label>Phone number<input autoComplete="tel" type="tel" name="phone" aria-invalid={!!errors.phone} aria-describedby="phone-error" required pattern="(\+91[ ]?)?[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number, optionally starting with +91." placeholder="10-digit mobile number"/><span className={s.fieldError} id="phone-error">{errors.phone}</span></label></div>
    <div className={s.fieldPair}><label>Service<select name="service" aria-invalid={!!errors.service} aria-describedby="service-error" required value={service} onChange={e=>setService(e.target.value)}><option disabled value="">Select a service</option>{services.map(x=><option key={x.id}>{x.name}</option>)}</select><span className={s.fieldError} id="service-error">{errors.service}</span></label>
      <label>Branch preference <span>(optional)</span><select name="branch" defaultValue=""><option value="">No preference</option><option>Habsiguda, Hyderabad</option></select></label></div>
    <label className={s.consent}><input type="checkbox" required name="consent" aria-invalid={!!errors.consent} aria-describedby="consent-error"/>I agree to be contacted by 24 Karats Gold about this enquiry.</label>
    <p className={s.fieldError} id="consent-error">{errors.consent}</p>
    <p className={s.formNote}>WhatsApp will open with your request. Review and send it to ask the team for a callback.</p>
    <div className={s.requestActions}>
      <button className={s.goldButton} disabled={!ready} type="submit" name="channel" value="whatsapp">Request a Callback <Icon name="upRight"/></button>
      <button className={s.textLink} disabled={!ready} type="submit" name="channel" value="email">Use email instead <Icon name="arrow"/></button>
    </div>
    <p role="status">{draft && <>Your request is ready in {draftChannel}. If it didn’t open, <a href={draft} target={draftChannel === "WhatsApp" ? "_blank" : undefined} rel="noopener noreferrer">open the draft</a> or <a href={tel}>call {phone}</a>.</>}</p>
    <noscript>Please email <a href={'mailto:'+email}>{email}</a> to request a callback.</noscript>
  </form>;
}
