import type { Entry } from "../notebook/notebook";
import type { BookView } from "../desk";

// Every sketch is drawn at this shape, so the windows on the pages match
const sketch = (slug: string, file: string, title: string, width = 760): Pick<Entry, "title" | "link" | "sketch"> => ({
  title,
  link: { href: `/sketches/${slug}`, label: "Open full screen", external: true },
  sketch: { file, title, href: `/sketches/${slug}`, poster: `/media/sketches/${slug}.webp`, embed: { src: `/sketches/${slug}`, width, height: Math.round((width * 560) / 760) } },
});

// Newest first
const entries: Entry[] = [
  { ...sketch("farm-toggle", "farm-toggle.tsx", "Farm toggle"), description: "A day and night toggle with a pixel-art farm inside. Slide the glass knob and the sun sets." },
  { ...sketch("card", "ascii-card.tsx", "ASCII card"), description: "A payment card that builds itself out of characters, then comes apart into its layers." },
  { ...sketch("roles-permissions", "roles-permissions.tsx", "Roles & permissions", 1040), description: "A clickable modal for deciding what each role can see and change." },
];

export const sketchesView: BookView = {
  book: {
    title: "Sketches",
    leather: "crimson",
    grid: true,
    intro: "Here are some sketches: standalone components and concept experiments I enjoyed creating. It’s my space for inspiration and discovery.",
    entries,
  },
};
