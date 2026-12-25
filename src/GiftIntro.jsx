import { useRef } from "react";

// The wrapped gift shown first. onOpen gets the spot the confetti should burst from.
export default function GiftIntro({ text, opening, onOpen }) {
  const box = useRef(null);

  function open() {
    if (opening) return;
    const { x, y, width, height } = box.current.querySelector("svg").getBoundingClientRect();
    onOpen({ x: x + width / 2, y: y + height * 0.4 });
  }

  return (
    <button ref={box} type="button" className={opening ? "gift opening" : "gift"} onClick={open}>
      <span className="gift-title">{text}</span>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <ellipse cx="120" cy="226" rx="88" ry="9" fill="#7a2e0a" opacity=".16" />
        <g>
          <path d="M34 106h172v104a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14z" fill="#fff3dc" />
          <path d="M34 106h172v16H34z" fill="#7a2e0a" opacity=".1" />
          <path d="M103 106h34v118h-34z" fill="#d42a4c" />
        </g>
        <g className="lid">
          <rect x="20" y="70" width="200" height="42" rx="9" fill="#fff" />
          <path d="M103 70h34v42h-34z" fill="#d42a4c" />
          <path d="M120 70C102 14 44 12 48 44C52 68 88 71 120 70C152 71 188 68 192 44C196 12 138 14 120 70Z"
            fill="none" stroke="#d42a4c" strokeWidth="15" strokeLinejoin="round" />
        </g>
      </svg>
      <span className="gift-hint">Tap to open</span>
    </button>
  );
}
