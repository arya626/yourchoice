import { useEffect, useRef, useState } from "react";
import { calm } from "./motion.js";
import Photos from "./Photos.jsx";

function Row({ label, children }) {
  return <><dt>{label}</dt><dd>{children}</dd></>;
}

// "183 W × 79 D × 81 H cm" -> "6′0″ W × 2′7″ D × 2′8″ H"
function inFeet(dimensions) {
  if (!dimensions.endsWith("cm")) return null;
  return [...dimensions.matchAll(/([\d.]+) ([WDH])/g)].map(([, cm, side]) => {
    const inches = Math.round(cm / 2.54);
    return `${Math.floor(inches / 12)}′${inches % 12}″ ${side}`;
  }).join(" × ");
}

function ColorPicker({ couch, color, onPick }) {
  return (
    <fieldset className="colors">
      <legend>Color: <strong>{color.name}</strong></legend>
      {couch.colors.length > 1 && couch.colors.map((option) => (
        <label key={option.name} title={option.name}>
          <input
            type="radio"
            name={`color-${couch.number}`}
            aria-label={option.name}
            checked={option === color}
            onChange={() => onPick(option)}
          />
          <i style={{ background: option.hex }} />
        </label>
      ))}
    </fieldset>
  );
}

export default function CouchCard({ couch }) {
  const { number, name, notes, link } = couch;
  const [color, setColor] = useState(couch.colors[0]);
  const [leaving, setLeaving] = useState(null); // old photo, fading out
  const [arrived, setArrived] = useState(calm);
  const card = useRef(null);
  const old = useRef(null);
  const type = color.type ?? couch.type;

  // Rise into place the first time the card scrolls into view.
  useEffect(() => {
    if (arrived) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setArrived(true);
    }, { threshold: 0.12 });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, [arrived]);

  // Keep the old photo on top until the new one has loaded, then fade it out.
  useEffect(() => {
    if (!leaving) return;
    let current = true;
    const next = new Image();
    next.src = leaving.next;
    next.decode().catch(() => {}).then(() => {
      if (!current) return;
      old.current.animate({ opacity: [1, 0] }, { duration: calm() ? 0 : 450, easing: "ease-in-out", fill: "forwards" })
        .finished.then(() => current && setLeaving(null), () => {});
    });
    return () => { current = false; };
  }, [leaving]);

  function pick(option) {
    const strip = card.current.querySelector(".photos");
    const shown = strip.querySelectorAll("img")[Math.round(strip.scrollLeft / strip.clientWidth)]?.src;
    const next = option.photos?.[0];
    setLeaving(shown && next ? { shown, next } : null);
    setColor(option);
  }

  return (
    <article
      ref={card}
      className={arrived ? undefined : "waiting"}
      style={{ "--sofa": color.hex }}
    >
      <p className="number"><span className="sr-only">Couch </span>{number}</p>
      <div className="frame">
        <Photos key={color.name} label={`${name}, ${color.name}`} photos={color.photos} hex={color.hex} />
        {leaving && <img key={leaving.next} ref={old} className="leaving" src={leaving.shown} alt="" />}
      </div>
      <div className="info">
        <h2>{name}</h2>
        <ColorPicker couch={couch} color={color} onPick={pick} />
        <dl>
          {type && <Row label="Type">{type}</Row>}
          {couch.seats && <Row label="Seats">{couch.seats}</Row>}
          {couch.dimensions && <Row label="Size">{couch.dimensions}<br />{inFeet(couch.dimensions)}</Row>}
          {couch.finish && <Row label="Finish">{couch.finish}</Row>}
        </dl>
        {notes && <p className="notes">{notes}</p>}
        {link && (
          <a className="link" href={link} target="_blank" rel="noopener noreferrer">
            See it at the store
          </a>
        )}
      </div>
    </article>
  );
}
