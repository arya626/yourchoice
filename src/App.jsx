import { useEffect } from "react";
import { COUCHES, PAGE } from "./couches.js";
import CouchCard from "./CouchCard.jsx";
import Confetti from "./Confetti.jsx";
import { STYLES } from "./styles.js";

const { Decorations, confetti } = STYLES[PAGE.style] ?? STYLES.bright;

export default function App() {
  useEffect(() => { document.title = PAGE.title; }, []);

  return (
    <>
      <Confetti colors={confetti} />
      <div className="top" data-style={PAGE.style}>
        <Decorations />
        <header>
          <h1>{PAGE.title}</h1>
          <p>{PAGE.intro}</p>
        </header>
      </div>
      <main>
        {COUCHES.map((couch) => <CouchCard key={couch.number} couch={couch} />)}
      </main>
    </>
  );
}
