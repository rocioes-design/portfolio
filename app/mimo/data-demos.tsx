"use client";

import { useEffect, useRef, useState } from "react";

// Two small looping phone demos for the "Your data" section. Copy comes from the Mimo boards:
// the share sheet on Settings ("Share with your doctor", "Create PDF", "Your PDF is ready"), and
// "Log on one device and it shows on the other" from the sync sheet. They play only while on screen,
// and with Reduce Motion they rest on their last step.

function useSteps(count: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(count - 1); return; }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) timer = setInterval(() => setStep((s) => (s + 1) % count), ms);
      if (!e.isIntersecting && timer) { clearInterval(timer); timer = undefined; }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [count, ms]);
  return [ref, step] as const;
}

const Switch = () => <span className="md-sw" aria-hidden="true"><i /></span>;

// Share with your doctor: the sheet, "Creating…", the PDF is ready, then Share sends page 1 out of the phone.
export function PdfDemo() {
  const [ref, step] = useSteps(5, 1700);
  const ready = step >= 2;
  return <div ref={ref} className={`md-pdf is-step-${step}`} role="img" aria-label="Animation: in Settings, Share with your doctor opens a sheet. Create PDF makes it on the phone, then Share sends the two-page record.">
    <div className="md-phone">
      <img className="md-bg" src="/media/mimo/screens/settings.webp" alt="" />
      <span className="md-scrim" />
      <div className="md-sheet">
        {!ready ? <div className="md-stage">
          <h4>Share with your doctor</h4>
          <p className="md-sub">A simple PDF of what you’ve taken and when.</p>
          <span className="md-label">Period</span>
          <div className="md-seg"><span className="on">Last month</span><span>3 months</span><span>6 months</span></div>
          <span className="md-label">Include</span>
          <div className="md-row"><span>Medication</span><Switch /></div>
          <div className="md-row"><span>Vitamins and supplements</span><Switch /></div>
          <div className="md-row"><span>Mood notes</span><span className="md-sw is-off"><i /></span></div>
          <div className="md-pv"><span className="md-doc" /><span><b>6 Oct – 5 Nov 2026</b><small>4 items · 31 days</small></span></div>
          <p className="md-note">The PDF is made on your phone. Mimo never sends it anywhere.</p>
          <span className={`md-btn${step === 1 ? " is-busy" : ""}`}>{step === 1 ? "Creating…" : "Create PDF"}</span>
        </div> : <div className="md-stage">
          <h4>Your PDF is ready</h4>
          <div className="md-file"><span className="md-doc" /><span><b>Mimo record, 6 Oct – 5 Nov 2026.pdf</b><small>PDF · 54 KB</small></span></div>
          <span className={`md-btn${step === 3 ? " is-pressed" : ""}`}>Share</span>
          <span className="md-plain">Done</span>
        </div>}
      </div>
      <span className="md-cam" />
    </div>
    <img className="md-paper" src="/media/mimo/doctor-pdf-1.webp" alt="" />
  </div>;
}

function TodayScreen({ taken }: { taken: boolean }) {
  return <div className="md-today">
    <div className="md-top"><span className="md-logo">mimo</span><span>Thursday, 5 November</span></div>
    <p className="md-h">Your afternoon is<br /><em>taken care of</em></p>
    {/* The stamp card from the TodayDoses board: 352 × 176, perforated on all sides, dots and the painted butterfly */}
    <div className="md-stampwrap"><div className="md-stamp">
      <span className="md-stamp__label">Logged today</span>
      <b className="md-stamp__count" key={String(taken)}>{taken ? 5 : 4} of 7</b>
      <span className="md-stamp__dots">{Array.from({ length: 7 }, (_, i) => <i key={i} className={i < (taken ? 5 : 4) ? "on" : ""} />)}</span>
      <img src="/media/mimo/butterfly-day.webp" alt="" />
    </div></div>
    <span className="md-group">Morning</span>
    <div className="md-dose is-done"><span className="md-check" /><span><b>Morning medication</b></span><small>8:12 am</small></div>
    <div className="md-dose is-done"><span className="md-check" /><span><b>Vitamin D</b></span><small>8:14 am</small></div>
    <span className="md-group">Afternoon</span>
    <div className={`md-dose${taken ? " is-done is-new" : ""}`}>
      <span className="md-check" />
      <span><b>Antibiotic</b><small className="md-when">{taken ? "Taken at 2:01 pm" : "Not yet · 2:00 pm"}</small></span>
      {!taken && <span className="md-log">Log</span>}
    </div>
    <span className="md-group">Evening</span>
    <div className="md-dose"><span className="md-check" /><span><b>Evening medication</b><small className="md-when">Not yet · 9:00 pm</small></span></div>
    {/* The tab bar from the TodayDoses board: a frosted dock, the white pill on Today, icons over labels, the + above */}
    <div className="md-dock" aria-hidden="true">
      <span className="md-tab on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>Today</span>
      <span className="md-tab"><svg viewBox="0 0 24 24"><path d="M8 2v4M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></svg>History</span>
      <span />
      <span className="md-tab"><svg viewBox="0 0 24 24"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" /><path d="m8.5 8.5 7 7" /></svg>My list</span>
      <span className="md-tab"><svg viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>Settings</span>
    </div>
    <span className="md-add" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
  </div>;
}

// Sync: a dose logged on one phone travels as a locked file through the person's own cloud folder to the other.
export function SyncDemo() {
  const [ref, step] = useSteps(5, 1500);
  return <div ref={ref} className={`md-sync is-step-${step}`} role="img" aria-label="Animation: a dose logged on one phone travels as a locked file through your own cloud folder, and shows as taken on your other device.">
    <div className="md-phone md-phone--a"><TodayScreen taken={step >= 1} /><span className="md-cam" /></div>
    <div className="md-cloud" aria-hidden="true">
      <svg viewBox="0 0 64 44"><path d="M18 40h30a12 12 0 0 0 1-24 16 16 0 0 0-31-2A13 13 0 0 0 18 40Z" /></svg>
      <span>Your cloud folder</span>
      <i className="md-lock"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></i>
    </div>
    <div className="md-phone md-phone--b"><TodayScreen taken={step >= 4} /><span className="md-cam" /></div>
  </div>;
}
