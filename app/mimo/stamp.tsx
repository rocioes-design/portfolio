"use client";

import { useState } from "react";

// The Today stamp card, playable: stamp the evening dose and the butterfly is printed in ink.
// Copy and numbers follow the Mimo boards TodayDoses and ButterflyPrint ("4 of 7", "Not yet · 9:00 pm").
// The round Taken stamp from the ReminderScreen board: a white disc with 30 perforations around its edge.
const perfs = Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * Math.PI * 2;
  return [64 + 64 * Math.cos(a), 64 + 64 * Math.sin(a)];
});
function StampDisc() {
  return <svg className="mi-press__disc" viewBox="0 0 128 128" aria-hidden="true">
    <defs><mask id="mi-stamp-perf"><rect width="128" height="128" fill="#fff" />{perfs.map(([x, y], i) => <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r="4.2" fill="#000" />)}</mask></defs>
    <circle cx="64" cy="64" r="62" fill="#FFFFFF" mask="url(#mi-stamp-perf)" />
  </svg>;
}

export function Stamp() {
  const [taken, setTaken] = useState(false);
  const count = taken ? 5 : 4;
  return <div className={`mi-stamp${taken ? " is-taken" : ""}`}>
    <div className="mi-card">
      <div>
        <p className="mi-card__label">Logged today</p>
        <p className="mi-card__count" aria-live="polite"><span key={count}>{count}</span> of 7</p>
        <div className="mi-dots" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <span key={i} className={i < count ? "on" : ""} />)}</div>
      </div>
      <img className="mi-card__fly" src="/media/mimo/butterfly-day.webp" alt="" />
    </div>

    <div className="mi-row">
      <span className="mi-row__check" aria-hidden="true">{taken && <svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" /></svg>}</span>
      <span className="mi-row__text"><b>Evening medication</b><small>{taken ? "Taken at 9:02 pm" : "Not yet · 9:00 pm"}</small></span>
    </div>

    <button type="button" className="mi-press" aria-pressed={taken} onClick={() => setTaken((t) => !t)}>
      <StampDisc />
      <span className="mi-press__print" aria-hidden="true" />
      <span className="mi-press__text"><b>Taken</b><small>{taken ? "Tap to undo" : "Tap to stamp"}</small></span>
    </button>
    <p className="mi-stamp__hint">{taken ? "One butterfly in History for today. Tap again to undo." : "Try it. This is how every dose gets logged."}</p>
  </div>;
}
