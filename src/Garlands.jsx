// Marigold garlands. Colors are set in style.css.
const SWAGS = 12; // enough for very wide screens; the extra is cut off
const FLOWERS_PER_SWAG = 18;

// A ring of rounded petals around 0,0.
function petals(count, radius) {
  const point = (i) => {
    const a = (i / count) * Math.PI * 2;
    return `${(Math.cos(a) * radius).toFixed(2)} ${(Math.sin(a) * radius).toFixed(2)}`;
  };
  const bump = (radius * Math.PI) / count;
  let path = `M${point(0)}`;
  for (let i = 1; i <= count; i++) path += `A${bump} ${bump} 0 0 1 ${point(i)}`;
  return path + "Z";
}

// Drawn once here, then reused by every garland on the page.
function FlowerShapes() {
  return (
    <svg className="shapes" width="0" height="0">
      <defs>
        {["orange", "yellow"].map((color) => (
          <g key={color} id={`marigold-${color}`}>
            <path d={petals(12, 12)} fill={`var(--${color}-deep)`} />
            <path d={petals(10, 8.6)} fill={`var(--${color})`} />
            <path d={petals(8, 5.4)} fill={`var(--${color}-deep)`} opacity=".75" />
            <path d={petals(6, 2.8)} fill={`var(--${color})`} />
          </g>
        ))}
        <g id="leaf">
          <path d="M0 0C10 10 9 26 0 38C-9 26 -10 10 0 0Z" fill="var(--leaf)" />
          <path d="M0 3V32" stroke="#fff" strokeOpacity=".35" />
        </g>
      </defs>
    </svg>
  );
}

function Flower({ x, y, i }) {
  const color = Math.floor(i / 3) % 2 ? "yellow" : "orange";
  return <use href={`#marigold-${color}`} transform={`translate(${x} ${y}) rotate(${i * 47})`} />;
}

function Strand({ x, count, delay = 0 }) {
  const end = count * 20 + 2;
  return (
    <g className="strand" style={{ transformOrigin: `${x}px 0`, animationDelay: `${delay}s` }}>
      {[-32, 32, 0].map((angle) => (
        <use key={angle} href="#leaf" transform={`translate(${x} ${end - 8}) rotate(${angle})`} />
      ))}
      {Array.from({ length: count }, (_, i) => <Flower key={i} x={x} y={12 + i * 20} i={i} />)}
    </g>
  );
}

function Swag() {
  // Flowers follow the curve M0 12 Q180 92 360 12
  const along = (t) => [360 * t, 12 + 160 * t * (1 - t)];
  return (
    <svg viewBox="0 0 360 130">
      {[0.17, 0.33, 0.5, 0.67, 0.83].map((t) => {
        const [x, y] = along(t);
        return <use key={t} href="#leaf" transform={`translate(${x} ${y + 4})`} />;
      })}
      {Array.from({ length: FLOWERS_PER_SWAG }, (_, i) => {
        const [x, y] = along(i / FLOWERS_PER_SWAG);
        return <Flower key={i} x={x} y={y} i={i} />;
      })}
      <Strand x={0} count={4} />
    </svg>
  );
}

export default function Garlands() {
  return (
    <div className="garlands" aria-hidden="true">
      <FlowerShapes />
      <div className="swags">
        {Array.from({ length: SWAGS }, (_, i) => <Swag key={i} />)}
      </div>
      <svg className="strands strands-right" viewBox="0 0 160 380">
        <Strand x={20} count={10} delay={-1} />
        <Strand x={60} count={13} delay={-3} />
        <Strand x={100} count={16} delay={-2} />
        <Strand x={140} count={12} delay={-4} />
      </svg>
      <svg className="strands strands-left" viewBox="0 0 40 380">
        <Strand x={20} count={15} delay={-2.5} />
      </svg>
    </div>
  );
}
