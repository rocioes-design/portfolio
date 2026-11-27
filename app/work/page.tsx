import type { Metadata } from "next";
import { Footer, Header } from "../components";
import { FloralCorner } from "../../components/ui/floral-frame";
import { MediaCarousel, type CarouselMedia } from "../../components/ui/media-carousel";
import type { ProjectWindowData } from "../../components/ui/project-window";
import { ScribbleText } from "../../components/ui/scribble-text";
import { Showcase } from "./showcase";

export const metadata: Metadata = {
  title: "Work — Rocío Espinosa",
  description: "Personal projects by Rocío Espinosa, with case studies, prototypes and design systems.",
};

// Set `hidden: true` to take a project off the page without deleting it.
// A project with `window` opens in a project window ("View project") instead of linking out.
type Project = { title: string; link?: { href: string; label: string; external?: boolean }; media: CarouselMedia[]; aspectRatio?: string; hidden?: boolean; window?: ProjectWindowData };

const DAYWELL_CLIPS = [
  { src: "/media/daywell/signin.mp4", label: "Sign in", alt: "Daywell prototype: signing in with an email and a 6-digit code" },
  { src: "/media/daywell/request.mp4", label: "Request time off", alt: "Daywell prototype: requesting Dec 22–26 off, with the balance and the Christmas holiday worked out" },
  { src: "/media/daywell/approve.mp4", label: "Approve a request", alt: "Daywell prototype: a manager approving a request after checking who else on the team is off" },
  { src: "/media/daywell/bulk.mp4", label: "Bulk approve", alt: "Daywell prototype: a manager approving three requests at once" },
];

// Projects and media carried over from the old Framer site's Design Lab page, newest first.
const projects: Project[] = [
  {
    title: "Mimo",
    link: { href: "/mimo", label: "Read the case study" },
    media: [
      { type: "image", src: "/media/work/mimo-1.webp", alt: "Mimo Today screen: Your morning is taken care of, 4 of 7 doses logged, with the painted butterfly" },
      { type: "image", src: "/media/work/mimo-2.webp", alt: "Mimo reminder: A moment for your evening medication, with a round Taken stamp" },
      { type: "image", src: "/media/work/mimo-3.webp", alt: "Mimo History calendar with a butterfly on each day, and My list with medication and vitamins" },
      { type: "image", src: "/media/work/mimo-4.webp", alt: "Mimo Today in dark mode next to Settings, with reminders, theme and encrypted backup" },
    ],
  },
  {
    title: "Daywell",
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
    title: "Whether",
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
    title: "Loopline",
    link: { href: "/loopline", label: "Read the case study" },
    media: [
      { type: "image", src: "/media/loopline/overview.webp", alt: "Loopline operations overview with downtime, empty belt time and a facility timeline" },
      { type: "video", src: "/media/loopline/prototype-holiday.mp4", alt: "Prototype: adding a holiday exception and previewing the shifts it removes" },
      { type: "image", src: "/media/loopline/schedule.webp", alt: "Loopline plant schedule with shifts, breaks and a late start exception" },
      { type: "video", src: "/media/loopline/prototype-late-start.mp4", alt: "Prototype: moving tomorrow's first shift an hour later" },
    ],
  },
  {
    title: "The Game Shelf",
    link: { href: "https://thegameshelf.vercel.app/", label: "Visit the site", external: true },
    media: [{ type: "video", src: "/media/work/the-game-shelf.mp4", alt: "Screen recording of The Game Shelf website" }],
    aspectRatio: "1918 / 910",
    hidden: true, // Rocío is still working on it; remove this line to publish again.
  },
  {
    title: "Subsure",
    link: { href: "/casestudy", label: "Read the case study" },
    media: [{ type: "image", src: "/media/folder/subsure.png", alt: "Subsure welcome screen: all your subscriptions, in one view" }],
  },
  {
    title: "My digital library",
    link: { href: "https://my-digital-library.framer.website/", label: "Visit the site", external: true },
    media: [{ type: "image", src: "/media/work/my-digital-library.webp", alt: "My digital library: a personal library with a genre filter and a grid of book covers" }],
  },
  {
    title: "Design System",
    link: { href: "https://www.behance.net/gallery/236629161/Design-System-Foundations-components", label: "See it on Behance", external: true },
    media: [
      { type: "image", src: "/media/work/design-system-1.png", alt: "Design system pages for toggles and button groups" },
      { type: "image", src: "/media/work/design-system-2.png", alt: "Design system pages for buttons and badges" },
    ],
  },
  {
    title: "Seed catalogs, 1880–1930",
    link: { href: "/seeds", label: "Browse the collection" },
    media: [
      { type: "image", src: "/media/work/seeds-1.webp", alt: "Seed catalogs archive: the title with a leafy branch, a timeline of catalogs per year, a contents list of plant types and a wall of stamped covers" },
      { type: "image", src: "/media/work/seeds-2.webp", alt: "The wall of seed catalog covers with the 1918 Yokohama Nursery catalogue open in a side panel" },
      { type: "image", src: "/media/work/seeds-3.webp", alt: "The full scan of the 1918 Yokohama Nursery catalogue cover, with pink double cherry blossoms" },
    ],
  },
  {
    title: "Deel redesign",
    link: { href: "https://www.behance.net/gallery/236255871/Deel-Redesign", label: "See it on Behance", external: true },
    media: [
      { type: "image", src: "/media/work/deel-1.png", alt: "Deel dashboard redesign with balance, withdrawals and contracts" },
      { type: "image", src: "/media/work/deel-2.png", alt: "Another screen from the Deel redesign" },
    ],
  },
];

const slug = (title: string) => `work-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function Work() {
  return <div className="page-shell"><Header />
    <main className="has-corners">
    {/* Flowering sprays in the top corners, from the About page frame */}
    <FloralCorner className="page-corner page-corner--left" />
    <FloralCorner className="page-corner page-corner--right" />
    <section className="work-intro">
      <h1>Work</h1>
      <p>My client work at Napsis and Janos Eventos is under NDA, so here are personal projects made with the same process: research, iteration and a design system behind every screen.</p>
    </section>
    <div className="work-projects">
      {projects.filter((project) => !project.hidden).map((project) => (
        <section className="work-project" key={project.title} aria-labelledby={slug(project.title)}>
          {project.window ? <Showcase id={slug(project.title)} title={project.title} media={project.media} project={project.window} /> : <>
          <header className="work-project__header">
            <h2 id={slug(project.title)}>{project.title}</h2>
            {project.link && (
              <a href={project.link.href} aria-label={`${project.link.label}: ${project.title}`} {...(project.link.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                <ScribbleText>{project.link.label}</ScribbleText> <span aria-hidden="true">↗</span>
              </a>
            )}
          </header>
          <MediaCarousel media={project.media} label={`${project.title} gallery`} aspectRatio={project.aspectRatio} />
          </>}
        </section>
      ))}
    </div>
    </main>
    <Footer />
  </div>;
}
