import { useState } from "react";
import Photos from "./Photos.jsx";

function Row({ label, children }) {
  return <><dt>{label}</dt><dd>{children}</dd></>;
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
  const type = color.type ?? couch.type;

  return (
    <article style={{ "--sofa": color.hex }}>
      <p className="number"><span className="sr-only">Couch </span>{number}</p>
      <Photos key={color.name} label={`${name}, ${color.name}`} photos={color.photos} hex={color.hex} />
      <div className="info">
        <h2>{name}</h2>
        <ColorPicker couch={couch} color={color} onPick={setColor} />
        <dl>
          {type && <Row label="Type">{type}</Row>}
          {couch.seats && <Row label="Seats">{couch.seats}</Row>}
          {couch.dimensions && <Row label="Size">{couch.dimensions}</Row>}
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
