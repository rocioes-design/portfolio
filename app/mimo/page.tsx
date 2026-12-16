import type { ReactNode } from "react";
import { Geist, Newsreader } from "next/font/google";
import { Footer, Header } from "../components";
import { Stamp } from "./stamp";
import { PdfDemo, SyncDemo } from "./data-demos";
import "./mimo.css";

// Mimo case study. Calm paper pages, like the app: Newsreader for headings, Geist for the rest, one painted butterfly.
// Facts, copy and screens come from the Mimo repo: design/ (canvas boards, copy deck), docs/roadmap.md, docs/pipeline.md.
// Media is made by drafts/make-mimo-media.mjs.

export const metadata = { title: "Mimo case study — Rocío Espinosa" };

const newsreader = Newsreader({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-newsreader" });
const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-geist" });

const m = (f: string) => `/media/mimo/${f}`;
const shot = (f: string) => `/media/mimo/screens/${f}.webp`;

const meta = [
  ["Project", "Self-initiated, real product"],
  ["Role", "Product designer & builder, with a team of AI agents"],
  ["Platform", "Android first, iOS soon"],
  ["Year", "2026"],
  ["Disciplines", "Product design · Brand · UX writing · Illustration direction"],
  ["Tools", "Figma, Claude, Claude Code"],
  ["Stack", "TypeScript, React Native and Expo, Expo Router, SQLite, Zustand, Reanimated · tested with Jest and Maestro"],
];

const principles = [
  ["A calm voice", "A late dose is “Not yet”. Mimo keeps no streaks or scores, because taking medication is already hard enough on some days.", "#FFE2CB"],
  ["Private by design", "Everything stays on the phone, and Mimo has no account or server to send it to. The only thing that can leave is an encrypted backup the person makes themselves.", "#E4ECF8"],
  ["Logging is a small stamp", "Logging a dose should feel like a small, finished moment. You stamp it, and the butterfly is printed on the day.", "#FFFCF6"],
];

// Research: desk research in mimo/research_notes/Medication tracking app benchmark (November 2026).
const findings = [
  ["Few apps answer “did I take it?”", "The leading apps are built around the scheduled “time to take it”. Knowing what’s already done is a by-product, and the small apps that focus on it put it behind a paywall.", "Mimo opens on what’s already taken: the stamp card, the times, the History."],
  ["Paywalls on the basics drive people away.", "Medisafe became fully paid outside the US in January 2026. Reviewers say they deleted it, and that charging for a safety feature hurts the people who need it most.", "Logging and reminders stay free, and Mimo is supported by optional tips through the store."],
  ["Health data leaks through advertising.", "The FTC’s cases against GoodRx, BetterHelp, Premom and Cerebral were all about health data sent to advertising platforms, against the apps’ own promises.", "Mimo runs without a server, an account, ads or analytics, so the data stays on the phone."],
  ["Streaks can backfire.", "People engage less after a streak breaks, more so when they blame themselves. With medication, a streak is also a reason to log a dose that wasn’t taken.", "Mimo keeps no streaks or scores, and a late dose says “Not yet”."],
  ["Small details decide if the log is trusted.", "Reviews complain about the alarm time saved instead of the real time, having to open the app to skip, and an accidental swipe unmarking a dose.", "Each stamp saves the real minute, like “Taken at 8:12”, and can be undone. Doses can be logged or snoozed from the notification."],
  ["Logging has to take seconds.", "All-in-one trackers ask for check-ins two or three times a day. One reviewer gave up and now texts their medication updates instead.", "Logging a dose takes one tap, and the mood check-in is optional."],
];
const tintsR = ["#FFFCF6", "#FFE9D8", "#E4ECF8", "#FFFCF6", "#FFE9D8", "#E4ECF8"];
const benchmark = ["Medisafe", "MyTherapy", "Apple Health Medications", "Drugs.com", "Bearable", "CareClinic", "DoseDone", "Pill Daily"];

const say = ["Not yet", "Skipped today", "Taken at 8:12"];

const palette = [["Blue", "#0D57B7", "Actions, the logo"], ["Paper", "#F7F1E6", "Background"], ["Peach", "#FFD2B8", "Taken"], ["Ink", "#23242C", "All text"], ["Grey", "#5C5F6B", "Secondary text"], ["White", "#FFFFFF", "Cards"]];

const pipeline = [
  ["Figma & canvas", "I design every screen, state and dark twin in Figma and on one canvas. The canvas is the source of truth.", "me"],
  ["Spec", "A planner agent turns the next roadmap item into a spec: boards, copy, rules, open questions.", "gate"],
  ["Build", "A builder agent writes the code, unit tests and end-to-end flows that screenshot each board.", "agent"],
  ["Review", "A reviewer checks the spec, privacy and accessibility. A design-QA agent compares screenshots with the canvas.", "agent"],
  ["Screenshots", "I compare the real app with my boards and approve, or send it back with comments.", "gate"],
];


const doubts = ["Did I take it this morning?", "Or was that yesterday?", "Should I take another one?", "I’ll just wait and see…"];
const rules = ["The canvas always wins.", "Never invent copy. Ask me.", "No network calls, ever.", "Every screen has a dark twin.", "Text sets the height."];

// The four-color Google Play triangle for the store button, cut to a soft-cornered outline.
function PlayMark() {
  return <svg className="mi-store__mark" viewBox="0 0 24 26" aria-hidden="true">
    <defs>
      <clipPath id="mi-play-shape"><path d="M2 2.4C2 1 3.4.3 4.6 1l17.6 10.4c1.2.7 1.2 2.5 0 3.2L4.6 25C3.4 25.7 2 25 2 23.6Z" /></clipPath>
      <linearGradient id="mi-play-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00A0FF" /><stop offset="1" stopColor="#00E3FF" /></linearGradient>
      <linearGradient id="mi-play-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#32A071" /><stop offset="1" stopColor="#00F076" /></linearGradient>
      <linearGradient id="mi-play-yellow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFE000" /><stop offset="1" stopColor="#FFBD00" /></linearGradient>
      <linearGradient id="mi-play-red" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF3A44" /><stop offset="1" stopColor="#C31162" /></linearGradient>
    </defs>
    <g clipPath="url(#mi-play-shape)">
      <path d="M0 0L14 13 0 26Z" fill="url(#mi-play-blue)" />
      <path d="M0 0H6L18 9.3 14 13Z" fill="url(#mi-play-green)" />
      <path d="M0 26H6L18 16.7 14 13Z" fill="url(#mi-play-red)" />
      <path d="M18 9.3L24 13 18 16.7 14 13Z" fill="url(#mi-play-yellow)" />
    </g>
  </svg>;
}

// An Android phone: rounded screen, a thin dark bezel and a punch-hole camera over the real screenshot.
function Phone({ src, alt, className = "", dark = false }: { src: string; alt: string; className?: string; dark?: boolean }) {
  return <figure className={`mi-phone${dark ? " is-dark" : ""} ${className}`}>
    <img src={src} alt={alt} loading="lazy" />
    <span className="mi-phone__cam" aria-hidden="true" />
  </figure>;
}

// A ruled note torn from a notebook, paper-clipped onto two sheets of coloured paper. Each item sits on a line.
function PaperNote({ title, items, className = "", children }: { title?: string; items?: string[]; className?: string; children?: ReactNode }) {
  return <figure className={`mi-note-paper ${className}`}>
    <span className="mi-note-paper__back" aria-hidden="true" />
    <span className="mi-note-paper__under" aria-hidden="true" />
    <div className="mi-note-paper__sheet">
      {title && <figcaption>{title}</figcaption>}
      {items && <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>}
      {children}
    </div>
    <svg className="mi-note-paper__clip" viewBox="0 0 34 92" aria-hidden="true"><path d="M23 30V12a8.5 8.5 0 0 0-17 0v58a11 11 0 0 0 22 0V22" /></svg>
  </figure>;
}

// The logo: "mimo" with a painted butterfly in place of the i's dot.
function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`mi-logo ${className}`} role="img" aria-label="mimo">
    <span aria-hidden="true">m<span className="mi-logo__i">ı<img src={m("butterfly-day.webp")} alt="" /></span>mo</span>
  </span>;
}

export default function MimoPage() {
  return <main className={`mi ${newsreader.variable} ${geist.variable}`}>
    <div className="page-shell"><Header crumb="Mimo" /></div>

    {/* HERO */}
    <section className="mi-hero" aria-labelledby="mi-title">
      <img className="mi-leaf mi-leaf--1" src={m("leaf-1.webp")} alt="" />
      <img className="mi-leaf mi-leaf--2" src={m("leaf-2.webp")} alt="" />
      <img className="mi-leaf mi-leaf--3" src={m("leaf-3.webp")} alt="" />
      <div className="mi-wide mi-hero__inner">
        <p className="mi-kicker">Case study · 2026</p>
        <h1 id="mi-title"><Wordmark /></h1>
        <p className="mi-hero__tag">Taken <em>care of.</em></p>
        <p className="mi-hero__sub">A calm, private daily log for medication and vitamins, so you always know what you’ve already taken.</p>
      </div>
      <img className="mi-hero__fly" src={m("butterfly-day.webp")} alt="The painted Mimo butterfly: blue wings with peach tips" />
    </section>

    <section className="mi-meta">
      <PaperNote className="mi-meta__note tilt-l"><dl>{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></PaperNote>
      <div>
        <p className="mi-lead">Mimo feels like a paper notebook that remembers what you’ve already taken.</p>
        <p>You stamp each dose when you take it, and Mimo shows <b>what’s done and what’s next</b> for the day. Gentle reminders at the times you choose, a calendar where every day gets its mark, and nothing ever leaves the phone.</p>
      </div>
    </section>

    {/* 01 THE PROBLEM */}
    <section className="mi-panel mi-peach" aria-labelledby="problem-title">
      <div className="mi-wide">
        <p className="mi-kicker">01 · The problem</p>
        <h2 id="problem-title" className="mi-quote">“Did I already <em>take it?</em>”</h2>
        <div className="mi-problem">
          <div className="mi-problem__text">
          <p>When you take something every day, the days blur. Was that this morning or yesterday? Taking it twice can be as much of a problem as forgetting it, and the doubt is tiring on its own.</p>
          <p>The tools that help often make it heavier: red alerts, streaks that break, accounts to create, and health data sent to a server. Mimo answers one question, calmly and privately: <b>what have I already taken today?</b></p>
          </div>
          <PaperNote title="Every morning" items={doubts} className="tilt-r" />
        </div>
      </div>
    </section>

    {/* 02 RESEARCH */}
    <section className="mi-panel mi-research" aria-labelledby="research-title">
      <div className="mi-wide">
        <p className="mi-kicker">02 · Research</p>
        <h2 id="research-title" className="mi-h2">Taking a dose twice is the most common <em>reported mistake.</em></h2>
        <p className="mi-big">I started with desk research: a benchmark of medication and mood-tracking apps, their store reviews, published studies and US poison-centre data. The numbers that stood out were about not knowing whether a dose was already taken.</p>
        <div className="mi-stats">
          <div><b>54%</b><span>of children’s ADHD medication errors were a dose taken or given twice</span></div>
          <div><b>56%</b><span>of errors with blood thinners were double doses, mostly in people over 60</span></div>
        </div>
        <p className="mi-note">US poison-centre reports, 2000–2021 (Pediatrics, 2023; a study of antithrombotic errors). They count only the errors that were reported. The authors of both point to better ways of tracking what was taken.</p>

        <div className="mi-bench">
          <h3>Benchmark</h3>
          <ul>{benchmark.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>

        <div className="mi-findings">
          {findings.map(([t, why, so], i) => <article key={t} style={{ background: tintsR[i] }}>
            <span className="mi-principles__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{t}</h3>
            <p>{why}</p>
            <p className="mi-findings__so">→ {so}</p>
          </article>)}
        </div>
        <p className="mi-note">Desk research, November 2026.</p>
      </div>
    </section>

    {/* 03 PRINCIPLES */}
    <section className="mi-panel" aria-labelledby="principles-title">
      <div className="mi-wide">
        <p className="mi-kicker">03 · Principles</p>
        <h2 id="principles-title" className="mi-h2">Three rules behind <em>every screen.</em></h2>
        <div className="mi-principles">
          {principles.map(([t, d, c], i) => <article key={t} style={{ background: c }}>
            <span className="mi-principles__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>)}
        </div>
        <div className="mi-voice" aria-label="Voice">
          <div><h3>How Mimo talks about a dose</h3><ul>{say.map((s) => <li key={s}>{s}</li>)}</ul></div>
        </div>
      </div>
    </section>

    {/* 03 TODAY + STAMP */}
    <section className="mi-panel mi-cream" aria-labelledby="today-title">
      <div className="mi-wide mi-split">
        <div>
          <p className="mi-kicker">04 · The app · Today</p>
          <h2 id="today-title" className="mi-h2">Your day <em>at a glance.</em></h2>
          <p className="mi-big">Today groups doses by morning, afternoon and evening. A stamp card on top counts what’s logged, “4 of 7”, and each row says when it was taken, to the minute.</p>
          <p className="mi-big">Late doses can still be logged, a skipped one just says “Skipped”, and every stamp can be edited or undone.</p>
        </div>
        <Stamp />
      </div>
    </section>

    <section className="mi-panel" aria-labelledby="screens-title">
      <div className="mi-wide">
        <h2 id="screens-title" className="mi-h2">Four tabs and one <em>center button.</em></h2>
        <p className="mi-big">Today, History, My list and Settings, with a + in the middle to add a medication or vitamin from anywhere. Every heading is a sentence.</p>
      </div>
      <ol className="mi-screens">
        <li><Phone src={shot("today")} alt="Today: Your morning is taken care of. Logged today 4 of 7, four morning doses taken, an antibiotic not yet due at 2:00 pm" /><b>Today</b><span>Know what you’ve already taken</span></li>
        <li><Phone src={shot("history")} alt="History: a month calendar with a butterfly on each day, and the doses for Friday, 23 October" className="is-down" /><b>History</b><span>Every day gets its mark</span></li>
        <li><Phone src={shot("my-list")} alt="My list: Your list, kept with care. Medication and vitamins with their doses, times and reminder switches" /><b>My list</b><span>All your doses, in one calm list</span></li>
        <li><Phone src={shot("settings")} alt="Settings: Make Mimo yours. Reminders, theme, encrypted backup and a PDF for your doctor" className="is-down" /><b>Settings</b><span>Private by design</span></li>
      </ol>
    </section>

    {/* REMINDER */}
    <section className="mi-panel mi-blue" aria-labelledby="reminder-title">
      <div className="mi-wide mi-split mi-split--rev">
        <Phone src={shot("reminder")} alt="Reminder: A moment for your evening medication. The dose card, 1 tablet around 9:00 pm, a round Taken stamp, In 15 minutes and Skip today" className="tilt-l" />
        <div>
          <p className="mi-kicker">Reminders</p>
          <h2 id="reminder-title" className="mi-h2">A gentle nudge, <em>a stamp when done.</em></h2>
          <p className="mi-big">The reminder isn’t an alarm: the name, the dose, and one round stamp to press. “In 15 minutes” and “Skip today” are always there, without judgement.</p>
          <p className="mi-big">If a dose isn’t logged, Mimo asks once more 15 minutes later, then lets it be. Mimo only asks for notification permission when you turn reminders on, after explaining why.</p>
        </div>
      </div>
    </section>

    {/* PEOPLE */}
    <section className="mi-panel" aria-labelledby="people-title">
      <div className="mi-wide mi-people">
        <div>
          <p className="mi-kicker">For the people you look after</p>
          <h2 id="people-title" className="mi-h2">“For you, Mia <em>and Luna.</em>”</h2>
          <p className="mi-big">Many people give medication to someone else: a child, a parent, a pet. Mimo can keep a list for each of them, with their own count, and one reminder names everyone. A dose for someone else is logged as “Given”.</p>
          <p className="mi-big"><b>The rule: with only “You”, Mimo looks exactly as it does without this feature.</b> Nobody pays in complexity for something they don’t use.</p>
        </div>
        <ul className="mi-people__list" aria-label="Example notification">
          <li><span>🙂</span><b>You</b><small>Vitamin D · Taken at 8:12 am</small></li>
          <li><span>👧</span><b>Mia</b><small>Syrup, 5 ml · Given at 2:03 pm</small></li>
          <li><span>🐶</span><b>Luna</b><small>Drops · Not yet · 9:00 pm</small></li>
        </ul>
      </div>
    </section>

    {/* YOUR DATA: doctor PDF and sync */}
    <section className="mi-panel mi-cream" aria-labelledby="data-title">
      <div className="mi-wide">
        <p className="mi-kicker">Your data</p>
        <h2 id="data-title" className="mi-h2">Your log, <em>your terms.</em></h2>
        <p className="mi-big">With no account and no server, the log only leaves the phone when the person sends it. Two features help the person share it when they choose to.</p>

        <div className="mi-pdf">
          <div className="mi-pdf__text">
            <h3>Share with your doctor</h3>
            <p>A two-page PDF made on the phone, to print or send before an appointment. It answers what a doctor actually asks: was it taken, and when.</p>
            <ul className="mi-ticks mi-ticks--light">
              <li>The numbers that matter first: 116 of 123 doses logged</li>
              <li>A mark for every dose, day by day, that still reads in black and white</li>
              <li>When doses were taken against the scheduled time, plus skipped and as-needed doses</li>
              <li>Room for notes, and a plain line saying it’s the patient’s own log</li>
            </ul>
          </div>
          <PdfDemo />
        </div>

        <div className="mi-sync">
          <div>
            <h3>Sync without a Mimo server</h3>
            <p>For people with two phones, or a phone and a tablet. Mimo encrypts the log on the phone and keeps it in the person’s own Google Drive or iCloud folder. Only their password opens it, and Mimo never sees it. It’s off by default, and asks for nothing until it’s turned on.</p>
            <p className="mi-sync__line">Log on one device and it shows on the other.</p>
          </div>
          <SyncDemo />
        </div>
      </div>
    </section>

    {/* DARK + ACCESSIBILITY */}
    <section className="mi-panel mi-night" aria-labelledby="dark-title">
      <div className="mi-wide mi-split">
        <div>
          <p className="mi-kicker">Dark mode & large text</p>
          <h2 id="dark-title" className="mi-h2">Easy on the eyes <em>at night.</em></h2>
          <p className="mi-big">Evening doses happen in the dark, so every screen has a dark twin, drawn on the canvas. Selected states use light paper with dark orange.</p>
          <ul className="mi-ticks">
            <li>Text sets the height: at 200% text on a small 360dp phone, every word wraps and stays readable, including long medication names</li>
            <li>Above 130% text, the tab bar shows icons only</li>
            <li>Tap targets of 44dp or more, real roles and labels for screen readers</li>
            <li>With Reduce Motion on, the butterfly stays still</li>
          </ul>
        </div>
        <Phone src={shot("today-dark")} alt="Today in dark mode: deep ink background, light paper text, the same butterfly and stamp card" dark className="tilt-r" />
      </div>
    </section>

    {/* 04 BRAND */}
    <section className="mi-panel mi-cream mi-brand" aria-labelledby="brand-title">
      <div className="mi-wide">
        <p className="mi-kicker">05 · Brand</p>
        <h2 id="brand-title" className="mi-h2">Paper, ink <em>and one butterfly.</em></h2>
        <p className="mi-big">Mimo means “a little pampering” in Spanish. The brand borrows from postage stamps and paper notebooks: a soft paper grain, perforated cards, and a painted butterfly that lands on each day you look after yourself. It replaces the dot on the i.</p>
        <div className="mi-brand__grid">
          <div className="mi-brand__logo"><Wordmark /><p>Taken <em>care of.</em></p></div>
          <div className="mi-type">
            <p className="mi-type__serif">Newsreader<small>Headings, counts, the logo</small></p>
            <p className="mi-type__sans">Geist<small>Everything else, small text and buttons</small></p>
          </div>
        </div>
      </div>
    </section>

    <section className="mi-palette" aria-label="Color palette">
      {palette.map(([n, hex, use]) => <div key={n} style={{ background: hex, color: n === "Ink" || n === "Blue" || n === "Grey" ? "#FFFCF6" : "#23242C" }}><b>{n}</b><span>{hex}</span><small>{use}</small></div>)}
    </section>

    {/* 05 HOW IT'S BUILT */}
    <section className="mi-panel mi-paper2" aria-labelledby="built-title">
      <div className="mi-wide">
        <p className="mi-kicker">06 · How it’s built</p>
        <h2 id="built-title" className="mi-h2">I approve specs <em>and screenshots.</em></h2>
        <p className="mi-big">Mimo is built by a small team of AI agents working in pull requests. I stay where a designer adds the most: the canvas, the rules and the final look. Agents plan, build, test and review; I hold the two gates.</p>
        <ol className="mi-flow">
          {pipeline.map(([t, d, who], i) => <li key={t} className={`is-${who}`}>
            <span className="mi-flow__n">{i + 1}</span>
            <b>{t}</b>
            <p>{d}</p>
            <small>{who === "me" ? "Me" : who === "gate" ? "My approval" : "Agents"}</small>
          </li>)}
        </ol>
        <div className="mi-rules">
          <PaperNote title="Rules every agent follows" items={rules} className="tilt-l" />
          <p className="mi-big">The canvas always wins over the code. When something is missing from it, agents write an open question and wait for my answer. Privacy is checked on every change too: no network calls are allowed in the app’s code.</p>
        </div>
      </div>
    </section>

    {/* 06 WHAT'S NEXT */}
    <section className="mi-panel mi-end" aria-labelledby="next-title">
      <img className="mi-end__fly" src={m("butterfly-night.webp")} alt="" />
      <div className="mi-wide">
        <p className="mi-kicker">07 · What’s next</p>
        <h2 id="next-title" className="mi-h1">Live on Android.<br /><em>iOS soon after.</em></h2>
        <p className="mi-big">Mimo is on Google Play. Next comes the iPhone version.</p>
        <a className="mi-store" href="https://play.google.com/store/apps/details?id=com.rocioes.mimo" target="_blank" rel="noreferrer"><PlayMark /><span className="mi-store__text"><small>Get it on</small><b>Google Play</b></span></a>
        <dl className="mi-credits">
          <div><dt>Product, design, brand and copy</dt><dd>Rocío Espinosa</dd></div>
          <div><dt>Code, tests and reviews</dt><dd>AI agents (Claude Code), directed and approved by me</dd></div>
          <div><dt>Desk research</dt><dd>AI-assisted, reviewed by me</dd></div>
          <div><dt>Butterfly and leaves</dt><dd>AI-assisted, chosen and refined by me</dd></div>
        </dl>
      </div>
    </section>

    <div className="page-shell"><Footer /></div>
  </main>;
}
