import { useEffect, useRef } from "react";

// Settings to play with
const POUR_SECONDS = 4; // how long new pieces keep coming after the page opens
const FALL_SPEED = [170, 300]; // pixels per second, slowest and fastest
const piecesPerSecond = (width) => Math.max(20, width / 24);
const BURST = 90; // extra pieces that fly out of the gift
const PUFF = 520; // how hard scrolling lifts the pile
const GRAVITY = 350; // lower floats longer
const AIR = [4.5, 7.5]; // air resistance; higher drifts down more slowly

const COLUMN = 12; // width of each stack in the pile
const LAYER = 6; // height each landed piece adds

const random = (min, max) => min + Math.random() * (max - min);

// Falls once when the page opens and stays piled up at the bottom of the
// screen. Scrolling puffs the pile up, and it flutters back down like paper.
// Skipped for people who turn off animations.
export default function Confetti({ colors, burst }) {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const scale = Math.min(devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let owed = 0;
    let elapsed = 0;
    let lastScroll = scrollY;
    let falling = [];
    let landed = [];
    let stacks = new Map(); // column number -> how many pieces are in it

    function newPiece(spot) {
      return {
        x: spot ? spot.x : random(0, width), y: spot ? spot.y : -20,
        // Pieces from the gift shoot up and out, then slow to their normal fall.
        pushX: spot ? random(-1, 1) * Math.min(1100, width * 1.3) : 0,
        pushY: spot ? random(-1700, -500) : 0,
        fall: random(...FALL_SPEED),
        size: random(8, 13),
        sway: random(10, 35), phase: random(0, 6.3),
        angle: random(0, 6.3), spin: random(-2.5, 2.5),
        tumble: random(0, 6.3),
        color: colors[Math.floor(Math.random() * colors.length)],
        round: Math.random() < 0.25,
      };
    }

    // Adds a piece to the pile at x.
    function land(p, x) {
      const column = Math.floor(x / COLUMN);
      const below = stacks.get(column) ?? 0;
      stacks.set(column, below + 1);
      p.x = x;
      p.base = LAYER * (below + 0.5); // resting height above the bottom
      landed.push(p);
    }

    function paint(p, x, y, angle, flat) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(1, flat);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.round) ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      else ctx.rect(-p.size / 2, -p.size / 3, p.size, p.size / 1.5);
      ctx.fill();
      ctx.restore();
    }

    const swayed = (p) => p.x + Math.sin(p.phase + p.y / 70) * p.sway;

    function draw() {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const p of landed) {
        // Flutter fades out near the pile, so each piece returns to its own spot.
        const loose = Math.min(1, p.up / 14);
        const wave = p.phase + p.air * p.flutter;
        paint(p,
          p.x + p.up * p.drift + loose * Math.sin(wave) * p.sway * 0.5,
          height - p.base - p.up,
          p.angle + p.up * p.turn + loose * Math.cos(wave) * 0.5,
          p.flat + loose * (Math.cos(wave * 1.7) - p.flat));
      }
      for (const p of falling) paint(p, swayed(p), p.y, p.angle, Math.cos(p.tumble));
    }

    function tick(now) {
      // Capped so a tab left in the background doesn't jump ahead.
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      elapsed += dt;

      const pouring = elapsed < POUR_SECONDS;
      if (pouring) {
        for (owed += dt * piecesPerSecond(width); owed >= 1; owed--) falling.push(newPiece());
      }

      falling = falling.filter((p) => {
        p.x = Math.max(4, Math.min(width - 4, p.x + p.pushX * dt));
        p.y += (p.fall + p.pushY) * dt;
        p.pushX *= Math.exp(-2.4 * dt);
        p.pushY *= Math.exp(-2.4 * dt);
        p.angle += p.spin * dt;
        p.tumble += 5 * dt;
        const x = swayed(p);
        const below = stacks.get(Math.floor(x / COLUMN)) ?? 0;
        if (p.y < height - LAYER * (below + 0.5)) return true;
        Object.assign(p, {
          angle: random(-0.5, 0.5), flat: random(0.6, 1),
          up: 0, speed: 0, air: 0,
          drift: random(-0.4, 0.4), turn: random(-0.03, 0.03), power: random(0.45, 1),
          drag: random(...AIR), flutter: random(4, 7),
        });
        land(p, x);
        return false;
      });

      let hopping = false;
      for (const p of landed) {
        if (!p.up && !p.speed) continue;
        p.speed -= (GRAVITY + p.drag * p.speed) * dt;
        p.up += p.speed * dt;
        p.air += dt;
        if (p.up <= 0) p.up = p.speed = p.air = 0; // lands softly, no bounce
        else hopping = true;
      }

      draw();
      frame = pouring || falling.length || hopping ? requestAnimationFrame(tick) : 0;
    }

    function start() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    }

    function onScroll() {
      const distance = Math.abs(scrollY - lastScroll);
      lastScroll = scrollY;
      if (distance < 2 || !landed.length) return;
      const puff = PUFF * Math.min(1, 0.35 + distance / 90);
      for (const p of landed) {
        // A few pieces lift at a time, so the pile ripples instead of jumping as one.
        if (!p.up && !p.speed) {
          if (Math.random() < 0.3) p.speed = puff * p.power;
        } else if (p.speed < 0 && p.up < 30 && Math.random() < 0.08) {
          p.speed = puff * p.power * 0.5; // caught by another breath of air
        }
      }
      start();
    }

    function resize() {
      const before = width;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      if (before && before !== width) {
        // Spread the pile over the new width, for example after rotating a phone.
        const pile = landed;
        landed = [];
        stacks = new Map();
        for (const p of pile) land(p, (p.x * width) / before);
      }
      draw();
    }

    resize();
    if (burst) falling = Array.from({ length: BURST }, () => newPiece(burst));
    start();
    addEventListener("resize", resize);
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("scroll", onScroll);
    };
  }, [colors, burst]);

  return <canvas ref={ref} className="confetti" aria-hidden="true" />;
}
