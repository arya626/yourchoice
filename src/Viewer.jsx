import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Chevron } from "./Photos.jsx";
import { calm } from "./motion.js";

// Full screen photos. Opens at one photo; onClose gets the last one looked at.
export default function Viewer({ label, photos, start, onClose }) {
  const dialog = useRef(null);
  const strip = useRef(null);
  const [index, setIndex] = useState(start);
  const [zoomed, setZoomed] = useState(false);
  const last = photos.length - 1;

  useEffect(() => {
    const box = dialog.current;
    if (!box.open) box.showModal();
    strip.current.scrollLeft = start * strip.current.clientWidth;
    return () => box.close();
  }, [start]);

  // Zooms in on the spot that was tapped; tapping again zooms back out.
  function toggleZoom(event) {
    const img = event.currentTarget;
    const slide = img.parentElement;
    const box = img.getBoundingClientRect();
    const x = event.detail ? (event.clientX - box.left) / box.width : 0.5;
    const y = event.detail ? (event.clientY - box.top) / box.height : 0.5;
    flushSync(() => setZoomed(!zoomed));
    if (zoomed) return;
    slide.scrollLeft = x * img.offsetWidth - slide.clientWidth / 2;
    slide.scrollTop = y * img.offsetHeight - slide.clientHeight / 2;
  }
  function go(to) {
    flushSync(() => setZoomed(false));
    strip.current.scrollTo({
      left: Math.max(0, Math.min(last, to)) * strip.current.clientWidth,
      behavior: calm() ? "auto" : "smooth",
    });
  }
  function onScroll() {
    const { scrollLeft, clientWidth } = strip.current;
    setIndex(Math.min(last, Math.round(scrollLeft / clientWidth)));
  }
  function onKeyDown(event) {
    if (event.key === "ArrowRight") go(index + 1);
    else if (event.key === "ArrowLeft") go(index - 1);
    else return;
    event.preventDefault();
  }

  return (
    <dialog
      ref={dialog}
      className={zoomed ? "viewer zoomed" : "viewer"}
      aria-label={`Photos of ${label}`}
      onCancel={(event) => { event.preventDefault(); onClose(index); }}
      onKeyDown={onKeyDown}
    >
      <div className="viewer-strip" ref={strip} onScroll={onScroll}>
        {photos.map((src, i) => (
          // Tapping beside the photo closes the viewer.
          <div key={src} onClick={(event) => event.target === event.currentTarget && onClose(index)}>
            <img onClick={toggleZoom} src={src} alt={`${label}, photo ${i + 1}`} loading={Math.abs(i - start) < 2 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <button type="button" className="viewer-close" aria-label="Close" onClick={() => onClose(index)}>
        <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 4l12 12M16 4L4 16" />
        </svg>
      </button>
      {last > 0 && (
        <div className="controls">
          <span>{index + 1} / {photos.length}</span>
          <span className="zoom-hint">{zoomed ? "Drag to look around" : "Tap photo to zoom"}</span>
          <button type="button" aria-label="Previous photo" aria-disabled={index === 0} onClick={() => go(index - 1)}>
            <Chevron d="M12 4l-6 6 6 6" />
          </button>
          <button type="button" aria-label="Next photo" aria-disabled={index === last} onClick={() => go(index + 1)}>
            <Chevron d="M8 4l6 6-6 6" />
          </button>
        </div>
      )}
    </dialog>
  );
}
