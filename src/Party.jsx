// Bunting and balloons. The colors (--c1 to --c5) come from the style in style.css.
const FLAGS_PER_SWAG = 8;
const SWAGS = 12; // enough for very wide screens; the extra is cut off

function Swag({ start }) {
  return (
    <svg viewBox="0 0 360 100">
      {Array.from({ length: FLAGS_PER_SWAG }, (_, i) => {
        // Follow the curve of the string: M0 6 Q180 76 360 6
        const t = (i + 0.5) / FLAGS_PER_SWAG;
        const y = 6 + 140 * t * (1 - t);
        const angle = (Math.atan2(140 * (1 - 2 * t), 360) * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${360 * t} ${y}) rotate(${angle})`}>
            <path
              className="flag"
              d="M-18 0H18L0 46Z"
              style={{ fill: `var(--c${((start + i) % 5) + 1})`, animationDelay: `${-i * 0.45}s` }}
            />
          </g>
        );
      })}
      <path d="M0 6Q180 76 360 6" fill="none" stroke="var(--string)" strokeWidth="2.5" />
    </svg>
  );
}

const BALLOONS = [
  { x: 72, y: 92, color: 5 },
  { x: 168, y: 88, color: 4 },
  { x: 120, y: 58, color: 1 },
  { x: 92, y: 136, color: 2 },
  { x: 150, y: 138, color: 3 },
];

function Balloons() {
  return (
    <svg className="balloons" viewBox="24 0 192 290">
      {BALLOONS.map(({ x, y, color }, i) => (
        <g key={color} className="balloon" style={{ animationDelay: `${-i * 1.1}s` }}>
          <path d={`M${x} ${y + 56}Q${x} ${y + 100} 120 252`} fill="none" stroke="var(--string)" strokeWidth="1.5" />
          <path d={`M${x} ${y + 47}l-6 10h12z`} fill={`var(--c${color})`} stroke="rgb(60 40 30 / .25)" />
          <ellipse cx={x} cy={y} rx="40" ry="49" fill={`var(--c${color})`} stroke="rgb(60 40 30 / .18)" />
          <ellipse cx={x - 15} cy={y - 20} rx="7" ry="13" fill="#fff" opacity=".55"
            transform={`rotate(24 ${x - 15} ${y - 20})`} />
        </g>
      ))}
      <g fill="var(--string)">
        <path d="M120 252C104 234 90 240 92 252S106 268 120 252Z" />
        <path d="M120 252C136 234 150 240 148 252S134 268 120 252Z" />
        <path d="M118 252L104 284L113 281L121 254ZM122 252L136 284L127 281L119 254Z" />
        <circle cx="120" cy="252" r="5" />
      </g>
    </svg>
  );
}

export default function Party() {
  return (
    <div className="garlands" aria-hidden="true">
      <div className="swags">
        {Array.from({ length: SWAGS }, (_, i) => <Swag key={i} start={i * FLAGS_PER_SWAG} />)}
      </div>
      <Balloons />
    </div>
  );
}
