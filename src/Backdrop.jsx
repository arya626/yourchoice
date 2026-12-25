import { useEffect, useRef } from "react";
import { calm } from "./motion.js";

// Soft color blend with large mandala flowers, fixed behind the page.
// Colors come from the style in style.css.

// One ring of petals: how many, where it starts and ends, and how wide.
const RINGS = [
  { count: 32, from: 172, to: 196, width: 15, fill: "--orb2" },
  { count: 16, from: 112, to: 176, width: 36, fill: "--orb1" },
  { count: 16, from: 124, to: 158, width: 17, fill: "--orb3" },
  { count: 16, from: 74, to: 122, width: 25, fill: "--orb2" },
  { count: 8, from: 30, to: 84, width: 32, fill: "--orb1" },
  { count: 8, from: 14, to: 42, width: 15, fill: "--orb3" },
];

function petal({ from, to, width }) {
  const middle = from + (to - from) * 0.45;
  return `M0 ${-from}C${-width / 2} ${-from - 4} ${-width / 2} ${-middle} 0 ${-to}` +
    `C${width / 2} ${-middle} ${width / 2} ${-from - 4} 0 ${-from}Z`;
}

function Mandala({ className }) {
  return (
    <svg className={`mandala ${className}`} viewBox="-200 -200 400 400">
      {RINGS.map((ring, r) => (
        <g key={r} style={{ fill: `var(${ring.fill})` }}>
          {Array.from({ length: ring.count }, (_, i) => (
            <path key={i} d={petal(ring)} transform={`rotate(${((i + (r % 2) / 2) * 360) / ring.count})`} />
          ))}
        </g>
      ))}
      <g fill="none">
        <circle r="172" /><circle r="110" /><circle r="72" /><circle r="13" />
      </g>
      <g className="dots">
        {Array.from({ length: 32 }, (_, i) => (
          <circle key={i} cy="-181" r="1.8" transform={`rotate(${((i + 0.5) * 360) / 32})`} />
        ))}
        <circle r="6" />
      </g>
    </svg>
  );
}

export default function Backdrop() {
  const ref = useRef(null);

  // The mandalas turn slowly as the page is scrolled.
  useEffect(() => {
    if (calm()) return;
    const mandalas = [...ref.current.children];
    let frame = 0;
    function turn() {
      frame = 0;
      mandalas.forEach((m, i) => { m.style.transform = `rotate(${scrollY * (i % 2 ? -0.04 : 0.04)}deg)`; });
    }
    const onScroll = () => { frame ||= requestAnimationFrame(turn); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true" ref={ref}>
      <Mandala className="mandala-right" />
      <Mandala className="mandala-left" />
      <Mandala className="mandala-low" />
    </div>
  );
}
