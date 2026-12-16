"use client";
import { useId, useLayoutEffect, useRef, useState } from "react";
import "./engraved-border.css";

// A fine engraved border for a sheet of paper, after old plaster-moulding catalogues:
// fine mitred rules turning each corner, and a run of acanthus scrolls from a small rose to a
// shell in the middle of every side.
// It is drawn to the sheet's real size (measured), so the ornaments never stretch: only the
// plain rules get longer or shorter. One arm is drawn, then mirrored and turned.

type P = [number, number];
const n = (v: number) => v.toFixed(2);
const pt = (p: P) => `${n(p[0])} ${n(p[1])}`;
const cubic = ([a, b, c, d]: P[], t: number): P => {
  const u = 1 - t;
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [a[0] * k[0] + b[0] * k[1] + c[0] * k[2] + d[0] * k[3], a[1] * k[0] + b[1] * k[1] + c[1] * k[2] + d[1] * k[3]];
};
const steps = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / count);

// A ribbon that follows a line and changes width along it
function ribbon(line: P[], width: (t: number) => number) {
  const left: P[] = [], right: P[] = [], shade: P[] = [];
  line.forEach((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const s: P = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    const w = width(i / (line.length - 1)) / 2;
    left.push([p[0] + s[0] * w, p[1] + s[1] * w]);
    right.push([p[0] - s[0] * w, p[1] - s[1] * w]);
    shade.push([p[0] + s[0] * w * 0.35, p[1] + s[1] * w * 0.35]);
  });
  return { body: `M${[...left, ...right.reverse()].map(pt).join("L")}Z`, shade: `M${shade.map(pt).join("L")}` };
}

// A small curling acanthus lobe growing from `base` in the direction `deg`
function lobe(base: P, deg: number, len: number, curl: number) {
  const a = (deg * Math.PI) / 180;
  const at = (x: number, y: number): P => [base[0] + Math.cos(a) * x * len - Math.sin(a) * y * len * curl, base[1] + Math.sin(a) * x * len + Math.cos(a) * y * len * curl];
  return {
    body: `M${pt(base)}C${pt(at(0.2, -0.42))} ${pt(at(0.75, -0.5))} ${pt(at(1, 0.12))}C${pt(at(0.72, -0.04))} ${pt(at(0.4, 0.3))} ${pt(base)}Z`,
    vein: `M${pt(at(0.14, -0.06))}Q${pt(at(0.5, -0.26))} ${pt(at(0.84, -0.06))}`,
  };
}

// One arm of scrollwork. x runs from the middle of a side (0) out to the rose, y points into the page.
const SHELL = 25; // half width of the shell
const ROSE_X = 118; // where the scrolls end and the rules begin
const ARM = (() => {
  const X = (u: number) => ROSE_X - u;
  const bodies: string[] = [], lines: string[] = [];
  const leaf = (base: P, deg: number, len: number, curl = 1) => { const l = lobe(base, deg, len, curl); bodies.push(l.body); lines.push(l.vein); };
  const add = (line: P[], width: (t: number) => number) => { const r = ribbon(line, width); bodies.push(r.body); lines.push(r.shade); };

  // First scroll: rises from the rose and winds into a round volute
  const c1: P = [X(42), 1], r1 = 8;
  const rise: P[] = [[X(3), 3], [X(14), 6], [X(26), c1[1] - r1], [c1[0], c1[1] - r1]];
  for (const [t, deg, len] of [[0.2, 232, 8], [0.4, 222, 8.5], [0.6, 212, 8], [0.8, 202, 6.5]]) leaf(cubic(rise, t), deg, len, -1);
  for (const [t, deg, len] of [[0.34, 140, 7], [0.56, 150, 7]]) leaf(cubic(rise, t), deg, len);
  const volute1 = steps(46).slice(1).map((t): P => { const a = t * Math.PI * 3.5, r = r1 * (1 - 0.82 * t); return [c1[0] - Math.sin(a) * r, c1[1] - Math.cos(a) * r]; });
  add([...steps(16).map((t) => cubic(rise, t)), ...volute1], (t) => 1 + 2.4 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.12)));

  // Second scroll: springs from under the volute and curls the other way
  const c2: P = [X(74), 0], r2 = 5.6;
  const sweep: P[] = [[X(51), 2], [X(56), 9], [X(66), c2[1] + r2 + 0.6], [c2[0], c2[1] + r2]];
  for (const [t, deg, len] of [[0.3, 128, 7], [0.55, 146, 7], [0.8, 160, 6]]) leaf(cubic(sweep, t), deg, len);
  for (const [t, deg, len] of [[0.15, 236, 8], [0.42, 218, 7]]) leaf(cubic(sweep, t), deg, len, -1);
  const volute2 = steps(36).slice(1).map((t): P => { const a = t * Math.PI * 3.1, r = r2 * (1 - 0.8 * t); return [c2[0] - Math.sin(a) * r, c2[1] + Math.cos(a) * r]; });
  add([...steps(14).map((t) => cubic(sweep, t)), ...volute2], (t) => 0.8 + 1.9 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.1)));
  // and a last leaf reaching for the shell
  leaf([X(80), -2], 196, 13, -0.8);
  leaf([X(80), 1], 168, 10, 0.8);
  // Seed buds where the scrolls part
  const dots: P[] = [[X(48.5), -7.5], [X(51.5), -5.2], [X(54.5), -7]];
  return { bodies, lines, dots };
})();

// The shell, pointing into the page, cradled by two C scrolls with a drop at the tip
const SHELL_ART = (() => {
  const bodies: string[] = [], lines: string[] = [];
  for (const s of [1, -1]) {
    const c: P = [s * 17, 2];
    const line = [
      ...steps(18).map((t) => cubic([[s * 2.5, 25], [s * 8, 19], [s * 24, 16], [s * 23.4, 2]], t)),
      ...steps(26).slice(1).map((t): P => { const a = t * Math.PI * 2.6, r = 6.4 * (1 - 0.78 * t); return [c[0] + s * Math.cos(a) * r, c[1] - Math.sin(a) * r]; }),
    ];
    const r = ribbon(line, (t) => 0.9 + 2 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.08)));
    bodies.push(r.body);
    lines.push(r.shade);
    for (const [x, y, deg, len] of [[18.5, 14.6, 62, 6.5], [13, 17.4, 80, 6], [8, 20, 96, 5]]) {
      const l = lobe([s * x, y], s > 0 ? deg : 180 - deg, len, s);
      bodies.push(l.body);
      lines.push(l.vein);
    }
  }
  // Seven ribs, longest in the middle
  for (const k of [-3, 3, -2, 2, -1, 1, 0]) {
    const a = (k * 23 * Math.PI) / 180, len = 15.5 - Math.abs(k) * 1.5, w = 2.1;
    const at = (d: number, o: number): P => [Math.sin(a) * d + Math.cos(a) * o, -2 + Math.cos(a) * d - Math.sin(a) * o];
    bodies.push(`M${pt(at(0, 0))}C${pt(at(len * 0.5, -0.7))} ${pt(at(len * 0.75, -w))} ${pt(at(len * 0.9, -w))}C${pt(at(len * 1.08, -w))} ${pt(at(len * 1.08, w))} ${pt(at(len * 0.9, w))}C${pt(at(len * 0.75, w))} ${pt(at(len * 0.5, 0.7))} ${pt(at(0, 0))}Z`);
    lines.push(`M${pt(at(3, 0))}L${pt(at(len * 0.82, 0))}`);
  }
  return { bodies, lines };
})();
// Hangs from the top and bottom shells only: on the sides it would poke into the text
const DROP = "M0 24C3 27 2.2 30.4 0 31.6C-2.2 30.4 -3 27 0 24ZM0 32C1.3 34 1 36.4 0 39C-1 36.4 -1.3 34 0 32Z";

// A little engraved rose: five wide petals, five smaller ones between them, and a cupped heart
const petal = (r: number) => `M0 ${n(-r * 0.12)}C${n(r * 0.62)} ${n(-r * 0.18)} ${n(r * 0.72)} ${n(-r * 0.92)} ${n(r * 0.24)} ${n(-r)}Q0 ${n(-r * 0.84)} ${n(-r * 0.24)} ${n(-r)}C${n(-r * 0.72)} ${n(-r * 0.92)} ${n(-r * 0.62)} ${n(-r * 0.18)} 0 ${n(-r * 0.12)}Z`;
function Rose({ c, r }: { c: P; r: number }) {
  return (
    <g transform={`translate(${pt(c)})`}>
      {[{ size: r, turn: 20 }, { size: r * 0.64, turn: 56 }].map(({ size, turn }) => [0, 72, 144, 216, 288].map((a) => (
        <g key={`${size}-${a}`} transform={`rotate(${a + turn})`}>
          <path className="engraved__body" d={petal(size)} />
          <path className="engraved__line" d={`M0 ${n(-size * 0.45)}V${n(-size * 0.72)}`} />
        </g>
      )))}
      <circle className="engraved__body" r={n(r * 0.27)} />
      <path className="engraved__line" d={`M${n(-r * 0.15)} 0Q0 ${n(-r * 0.2)} ${n(r * 0.15)} 0`} />
    </g>
  );
}

export function EngravedBorder() {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 620, h: 660 });

  useLayoutEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  const small = w < 460;
  const k = small ? 0.62 : 1; // ornaments shrink on phones
  const rail = small ? 21 : 35; // centre line of the rules and the scrolls
  const rules = [-5, -2, 5].map((y) => y * k); // a close pair outside, a single line inside

  const sides = [
    { half: w / 2, x: w / 2, y: rail, turn: 0 },
    { half: h / 2, x: w - rail, y: h / 2, turn: 90 },
    { half: w / 2, x: w / 2, y: h - rail, turn: 180 },
    { half: h / 2, x: rail, y: h / 2, turn: 270 },
  ];
  // From each rose to the corner: the outer rules run further, so they meet on the mitre
  const stop = ROSE_X * k + 2;
  const run = (half: number) => rules.map((y) => `M${n(stop)} ${n(y)}H${n(half - rail - y)}`).join("");
  const mitre = (half: number) => `M${n(half - rail - rules[0])} ${n(rules[0])}L${n(half - rail - rules[2])} ${n(rules[2])}`;

  return (
    <svg ref={ref} className="engraved" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <g id={`${id}-arm`}>
          {ARM.bodies.map((d, j) => <path key={j} className="engraved__body" d={d} />)}
          <path className="engraved__line" d={ARM.lines.join("")} />
          {ARM.dots.map((p) => <circle key={p[0]} className="engraved__body" cx={n(p[0])} cy={n(p[1])} r="1.3" />)}
          {[[128, 5], [52, 5.5], [200, -5]].map(([deg, y]) => { const l = lobe([ROSE_X, y * 0.7], deg, 10, 1); return <g key={deg}><path className="engraved__body" d={l.body} /><path className="engraved__line" d={l.vein} /></g>; })}
          <Rose c={[ROSE_X + 1, 0]} r={7.4} />
          <Rose c={[ROSE_X - 8, 5.4]} r={4.6} />
        </g>
        <g id={`${id}-shell`}>
          {SHELL_ART.bodies.map((d, j) => <path key={j} className="engraved__body" d={d} />)}
          <path className="engraved__line" d={SHELL_ART.lines.join("")} />
        </g>
      </defs>
      {sides.map(({ half, x, y, turn }) => (
        <g key={turn} transform={`translate(${n(x)} ${n(y)}) rotate(${turn})`}>
          <path className="engraved__rule" d={mitre(half)} />
          {[1, -1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              <path className="engraved__rule" d={run(half)} />
              <use href={`#${id}-arm`} transform={`scale(${k})`} />
            </g>
          ))}
          <g transform={`scale(${n(k * 0.82)})`}>
            <use href={`#${id}-shell`} />
            {turn % 180 === 0 && <path className="engraved__body" d={DROP} />}
          </g>
        </g>
      ))}
    </svg>
  );
}
