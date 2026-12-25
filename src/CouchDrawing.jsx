// Shown until a couch has photos.
export default function CouchDrawing({ color = "#9aa39d" }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Drawing of a couch, photo not added yet">
      <g fill="#6b5844">
        <rect x="88" y="212" width="8" height="24" />
        <rect x="304" y="212" width="8" height="24" />
      </g>
      <g fill={color} stroke="rgb(0 0 0 / .22)" strokeWidth="1.5">
        <rect x="84" y="104" width="232" height="90" rx="16" />
        <rect x="60" y="138" width="44" height="78" rx="14" />
        <rect x="296" y="138" width="44" height="78" rx="14" />
        <rect x="98" y="164" width="101" height="34" rx="8" />
        <rect x="201" y="164" width="101" height="34" rx="8" />
        <rect x="90" y="196" width="220" height="20" rx="4" />
      </g>
    </svg>
  );
}
