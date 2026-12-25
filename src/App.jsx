import { useEffect } from "react";
import { COUCHES, PAGE } from "./couches.js";
import CouchCard from "./CouchCard.jsx";

export default function App() {
  useEffect(() => { document.title = PAGE.title; }, []);

  return (
    <>
      <header>
        <h1>{PAGE.title}</h1>
        <p>{PAGE.intro}</p>
      </header>
      <main>
        {COUCHES.map((couch) => <CouchCard key={couch.number} couch={couch} />)}
      </main>
    </>
  );
}
