import Image from "next/image";
import type { BookView } from "../desk";
import { courier, marker } from "../paper-fonts";
import type { Entry } from "../notebook/notebook";



// The two apps on the ticket in the pile
const APPS = [
  { name: "Whether", icon: "/media/home/app-whether.webp", store: "https://play.google.com/store/apps/details?id=com.rocioes.whether" },
  { name: "Mimo", icon: "/media/home/app-mimo.webp", store: "https://play.google.com/store/apps/details?id=com.rocioes.mimo" },
];

const DAYWELL_CLIPS = [
  { src: "/media/daywell/signin.mp4", label: "Sign in", alt: "Daywell prototype: signing in with an email and a 6-digit code" },
  { src: "/media/daywell/request.mp4", label: "Request time off", alt: "Daywell prototype: requesting Dec 22–26 off, with the balance and the Christmas holiday worked out" },
  { src: "/media/daywell/approve.mp4", label: "Approve a request", alt: "Daywell prototype: a manager approving a request after checking who else on the team is off" },
  { src: "/media/daywell/bulk.mp4", label: "Bulk approve", alt: "Daywell prototype: a manager approving three requests at once" },
];

// In the order Rocío chose. Set `hidden: true` to take a project out of the notebook without deleting it.
const projects: Entry[] = [
  {
    title: "Mimo",
    description: "A calm, private daily log for medication and vitamins, so you always know what you’ve already taken.",
    link: { href: "/mimo", label: "Read the case study" },
    media: [
      { type: "image", src: "/media/work/mimo-1.webp", alt: "Mimo Today screen: Your morning is taken care of, 4 of 7 doses logged, with the painted butterfly" },
      { type: "image", src: "/media/work/mimo-2.webp", alt: "Mimo reminder: A moment for your evening medication, with a round Taken stamp" },
      { type: "image", src: "/media/work/mimo-3.webp", alt: "Mimo History calendar with a butterfly on each day, and My list with medication and vitamins" },
      { type: "image", src: "/media/work/mimo-4.webp", alt: "Mimo Today in dark mode next to Settings, with reminders, theme and encrypted backup" },
    ],
  },
  {
    title: "Whether",
    description: "What to wear, whatever the weather. A phone app that turns the forecast into one clear answer for the whole day.",
    link: { href: "/whether", label: "Read the case study" },
    media: [
      { type: "image", src: "/media/work/whether-1.webp", alt: "Whether Today screens for rain, sun and a cold night, with Drip the raindrop mascot" },
      { type: "image", src: "/media/work/whether-2.webp", alt: "Whether onboarding: how you feel the cold, the welcome screen and all set" },
      { type: "image", src: "/media/work/whether-3.webp", alt: "Whether heading out sheet and the Today screen while you’re out" },
      { type: "image", src: "/media/work/whether-4.webp", alt: "Whether trip to Madrid: typical weather, an early forecast and the real forecast" },
      { type: "image", src: "/media/work/whether-5.webp", alt: "Whether home-screen widgets and the app icon in light and dark" },
    ],
  },
  {
    title: "Honey Studio",
    description: "I designed and built the website for Honey Studio, an independent product design studio, in English and Spanish.",
    link: { href: "https://honeystudio.com.ar/", label: "Visit the site", external: true },
    media: [
      { type: "image", src: "/media/work/honey-1.webp", alt: "Honey Studio home page: Thoughtful digital experiences, made for people, over a honeycomb pattern that glows purple under the cursor, with a Start a project button" },
      { type: "image", src: "/media/work/honey-2.webp", alt: "Honey Studio services: app design and build, website design and build, and UX audits, each with a small interface illustration" },
      { type: "image", src: "/media/work/honey-3.webp", alt: "Honey Studio process: five illustrated steps, from getting to know you to launch" },
      { type: "image", src: "/media/work/honey-4.webp", alt: "Honey Studio approach: Human ideas. Thoughtful design. AI as a tool, not a shortcut" },
    ],
  },
  {
    title: "Daywell",
    description: "A time-off tool for small teams. Employees see what they have left and ask for days off in a few clicks, with weekends and holidays worked out for them.",
    media: DAYWELL_CLIPS.map(({ src, alt }) => ({ type: "video", src, alt })),
    window: {
      domain: "daywell.app",
      title: "Daywell",
      facts: [["Role", "Product Designer"], ["Platform", "Desktop web app"], ["Tools", "Figma, Claude Code"]],
      description: "A time-off tool for small teams. Employees see what they have left and ask for days off in a few clicks, with weekends and holidays worked out for them. Managers approve or decline with a team-coverage check, one request at a time or several at once.",
      clips: DAYWELL_CLIPS,
      link: { href: "/daywell/prototype", label: "Try the prototype" },
    },
  },
  {
    title: "Loopline",
    description: "Turning schedule input into downtime data you can trust. A concept for recycling operations managers.",
    link: { href: "/loopline", label: "Read the case study" },
    media: [
      { type: "image", src: "/media/loopline/overview.webp", alt: "Loopline operations overview with downtime, empty belt time and a facility timeline" },
      { type: "video", src: "/media/loopline/prototype-holiday.mp4", alt: "Prototype: adding a holiday exception and previewing the shifts it removes" },
      { type: "image", src: "/media/loopline/schedule.webp", alt: "Loopline plant schedule with shifts, breaks and a late start exception" },
      { type: "video", src: "/media/loopline/prototype-late-start.mp4", alt: "Prototype: moving tomorrow's first shift an hour later" },
    ],
  },
  {
    title: "Subsure",
    description: "All your subscriptions, in one view. A mobile-first concept that helps people manage recurring payments in one place.",
    link: { href: "/casestudy", label: "Read the case study" },
    media: [{ type: "image", src: "/media/folder/subsure.png", alt: "Subsure welcome screen: all your subscriptions, in one view" }],
  },
  {
    title: "Design System",
    description: "Foundations and components, from buttons and badges to toggles and button groups.",
    link: { href: "https://www.behance.net/gallery/236629161/Design-System-Foundations-components", label: "See it on Behance", external: true },
    media: [
      { type: "image", src: "/media/work/design-system-1.png", alt: "Design system pages for toggles and button groups" },
      { type: "image", src: "/media/work/design-system-2.png", alt: "Design system pages for buttons and badges" },
    ],
  },
  {
    title: "The Game Shelf",
    description: "",
    link: { href: "https://thegameshelf.vercel.app/", label: "Visit the site", external: true },
    media: [{ type: "video", src: "/media/work/the-game-shelf.mp4", alt: "Screen recording of The Game Shelf website" }],
    aspectRatio: "1918 / 910",
    hidden: true, // Rocío is still working on it; remove this line to publish again.
  },
  {
    title: "My digital library",
    description: "A personal library with a genre filter and a grid of book covers.",
    link: { href: "https://my-digital-library.framer.website/", label: "Visit the site", external: true },
    media: [{ type: "image", src: "/media/work/my-digital-library.webp", alt: "My digital library: a personal library with a genre filter and a grid of book covers" }],
    hidden: true, // Replaced by Honey Studio. Remove this line to show it again.
  },
  {
    title: "Seed catalogs, 1880–1930",
    description: "A browsable wall of American seed catalog covers from 1880 to 1930.",
    link: { href: "/seeds", label: "Browse the collection" },
    media: [
      { type: "image", src: "/media/work/seeds-1.webp", alt: "Seed catalogs archive: the title with a leafy branch, a timeline of catalogs per year, a contents list of plant types and a wall of stamped covers" },
      { type: "image", src: "/media/work/seeds-2.webp", alt: "The wall of seed catalog covers with the 1918 Yokohama Nursery catalogue open in a side panel" },
      { type: "image", src: "/media/work/seeds-3.webp", alt: "The full scan of the 1918 Yokohama Nursery catalogue cover, with pink double cherry blossoms" },
    ],
    hidden: true,
  },
  {
    title: "Deel redesign",
    description: "A redesign of the Deel dashboard, with the balance, withdrawals and contracts.",
    link: { href: "https://www.behance.net/gallery/236255871/Deel-Redesign", label: "See it on Behance", external: true },
    media: [
      { type: "image", src: "/media/work/deel-1.png", alt: "Deel dashboard redesign with balance, withdrawals and contracts" },
      { type: "image", src: "/media/work/deel-2.png", alt: "Another screen from the Deel redesign" },
    ],
    hidden: true,
  },
];

export const workView: BookView = {
  book: {
    title: "Work",
    leather: "brown",
    intro: "My client work at Napsis and Janos Eventos is under NDA, so here are personal projects made with the same process: research, iteration and a design system behind every screen.",
    entries: projects.filter((project) => !project.hidden),
  },
  // The ticket lies on the pile and leads to the same notebook
  ticket: (
    <>
      <h2 className={`ticket__title ${marker.className}`}>My Apps</h2>
      <div className={`work-peek ${courier.className}`}>
        <p>Check out my two apps live on Google Play</p>
        {APPS.map(({ name, icon, store }) => (
          <a key={name} href={store} target="_blank" rel="noreferrer" aria-label={`${name} on Google Play`}>
            <Image src={icon} alt="" width={192} height={192} sizes="48px" />
          </a>
        ))}
      </div>
    </>
  ),
};
