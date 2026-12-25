import { useEffect, useRef, useState } from "react";
import Backdrop from "./Backdrop.jsx";
import { COUCHES, PAGE } from "./couches.js";
import CouchCard from "./CouchCard.jsx";
import Confetti from "./Confetti.jsx";
import GiftIntro from "./GiftIntro.jsx";
import { calm } from "./motion.js";
import { STYLES } from "./styles.js";

const { Decorations, confetti } = STYLES[PAGE.style] ?? STYLES.bright;

// The gift is only shown until it has been opened once on this device.
// Add ?gift to the address to see it again.
const KEY = "gift-opened";
function giftWaiting() {
  if (!PAGE.gift || calm()) return false;
  if (new URLSearchParams(location.search).has("gift")) return true;
  try { return !localStorage.getItem(KEY); } catch { return true; }
}
function rememberGift() {
  try { localStorage.setItem(KEY, "yes"); } catch { /* private window: shown again next time */ }
}

export default function App() {
  // "wrapped" -> "opening" (lid flies off) -> "open". Goes straight to "open"
  // when there is no gift to show.
  const [stage, setStage] = useState(() => (giftWaiting() ? "wrapped" : "open"));
  const [burst, setBurst] = useState(null);
  const title = useRef(null);

  useEffect(() => {
    document.title = PAGE.title;
    // Load the first photos while the gift is still wrapped.
    for (const { colors } of COUCHES) if (colors[0].photos?.[0]) new Image().src = colors[0].photos[0];
  }, []);

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = setTimeout(() => setStage("open"), 900);
    return () => clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage === "open" && burst) title.current.focus({ preventScroll: true });
  }, [stage, burst]);

  return (
    <div className="page" data-style={PAGE.style}>
      <Backdrop />
      {stage !== "wrapped" && <Confetti colors={confetti} burst={burst} />}
      {stage !== "open" ? (
        <GiftIntro
          text={PAGE.gift}
          opening={stage === "opening"}
          onOpen={(spot) => { rememberGift(); setBurst(spot); setStage("opening"); }}
        />
      ) : (
        <>
          <div className="top">
            <Decorations />
            <header>
              <h1 ref={title} tabIndex={-1}>{PAGE.title}</h1>
              <p>{PAGE.intro}</p>
            </header>
          </div>
          <main>
            {COUCHES.map((couch) => <CouchCard key={couch.number} couch={couch} />)}
          </main>
        </>
      )}
    </div>
  );
}
