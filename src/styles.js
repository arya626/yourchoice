import Garlands from "./Garlands.jsx";
import Party from "./Party.jsx";

// The looks PAGE.style in couches.js can pick from.
// Their decoration colors are in style.css under [data-style="..."].
export const STYLES = {
  bright: { Decorations: Party, confetti: ["#ffc62b", "#ee3d52", "#2d7ff0", "#1fa971", "#ff7eb0"] },
  blush: { Decorations: Party, confetti: ["#efb3b3", "#d4838d", "#c9a04a", "#e6cd97", "#e9dcc3"] },
  marigold: { Decorations: Garlands, confetti: ["#f08a1d", "#f7bd2a", "#d9650f", "#e7a21a", "#4c8a45"] },
};
