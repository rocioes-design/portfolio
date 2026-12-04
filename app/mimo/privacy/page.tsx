import { Geist, Newsreader } from "next/font/google";
import "./privacy.css";

// Mimo's privacy policy, the public page Google Play links to. The text comes from the Mimo repo
// (src/i18n/en.json, privacyPolicy), which is also what the app shows. Keep the two the same.

export const metadata = { title: "Mimo privacy policy" };

const newsreader = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-newsreader" });
const geist = Geist({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist" });

type Section = { h?: string; p?: string[]; li?: string[] };

const sections: Section[] = [
  { p: ["The short version: what you log in Mimo stays on your phone. You don’t need an account, and there are no ads or tracking."] },
  { h: "Who makes Mimo", p: ["Mimo is made by Derny Software, Argentina. Questions: dernysoftware@gmail.com."] },
  {
    h: "What Mimo keeps on your phone",
    p: [
      "Your list of medications and vitamins, the times you log them, skipped doses, mood notes if you use them, and your settings. This stays on your phone and is removed if you uninstall Mimo.",
      "If you add people you look after, their names, emoji and medication stay on your phone too.",
    ],
  },
  {
    h: "What you can choose to send from your phone",
    li: [
      "Encrypted backups: a locked file saved where you choose, such as your phone’s Files. Only your password opens it.",
      "Sync between devices: your data is locked on your phone before it is saved to a folder you choose.",
      "The doctor PDF: made on your phone. It goes only where you send it.",
      "Tips: paid through Google Play under Google’s privacy policy. We receive only whether the payment went through.",
    ],
  },
  { h: "What Mimo never does", p: ["No advertising, no analytics, no selling or sharing your data, no account, no location."] },
  {
    h: "Permissions and why",
    li: [
      "Notifications: to remind you at your dose times.",
      "Alarms & reminders: so reminders arrive on time.",
      "Start when your phone turns on: so your reminders come back after a restart.",
      "Vibration: so a reminder can buzz.",
      "Google Play purchases: only if you leave a tip. Google handles the payment, and Mimo never sees your payment details.",
    ],
  },
  { h: "Your choices", p: ["You can edit or delete anything in the app, turn off reminders at any time, and delete everything by uninstalling Mimo."] },
  { h: "Children", p: ["Mimo is not directed at children under 13."] },
  { h: "Medical note", p: ["Mimo doesn’t give medical advice."] },
  { h: "Changes", p: ["If this policy changes, the date above changes and the app will tell you about anything important."] },
];

export default function MimoPrivacy() {
  return (
    <main className={`mp ${newsreader.variable} ${geist.variable}`}>
      <article className="mp-page">
        <h1>Mimo privacy policy</h1>
        <p className="mp-date">Last updated: 4 December 2026</p>
        {sections.map((s, i) => (
          <section key={i}>
            {s.h && <h2>{s.h}</h2>}
            {s.p?.map((t) => <p key={t}>{t}</p>)}
            {s.li && <ul>{s.li.map((t) => <li key={t}>{t}</li>)}</ul>}
          </section>
        ))}
      </article>
    </main>
  );
}
