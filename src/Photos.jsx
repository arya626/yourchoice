import { useRef, useState } from "react";
import CouchDrawing from "./CouchDrawing.jsx";

function Chevron({ d }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Photos({ label, photos = [], hex }) {
  const strip = useRef(null);
  const [index, setIndex] = useState(0);

  if (!photos.length) {
    return <div className="photos"><CouchDrawing color={hex} /></div>;
  }

  const many = photos.length > 1;
  const last = photos.length - 1;

  function onScroll() {
    const { scrollLeft, clientWidth } = strip.current;
    setIndex(Math.min(last, Math.round(scrollLeft / clientWidth)));
  }
  function go(to) {
    strip.current.scrollTo({ left: to * strip.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <div className="gallery">
      <div
        className="photos"
        ref={strip}
        onScroll={onScroll}
        {...(many && { tabIndex: 0, role: "group", "aria-label": `Photos of ${label}` })}
      >
        {photos.map((src, i) => (
          <img key={src} src={src} alt={`${label}, photo ${i + 1}`} loading="lazy" />
        ))}
      </div>
      {many && (
        <div className="controls">
          <span>{index + 1} / {photos.length}</span>
          <button type="button" aria-label={`Previous photo of ${label}`} aria-disabled={index === 0}
            onClick={() => go(Math.max(0, index - 1))}><Chevron d="M12 4l-6 6 6 6" /></button>
          <button type="button" aria-label={`Next photo of ${label}`} aria-disabled={index === last}
            onClick={() => go(Math.min(last, index + 1))}><Chevron d="M8 4l6 6-6 6" /></button>
        </div>
      )}
    </div>
  );
}
