import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work — Rocío Espinosa",
  description: "Personal projects by Rocío Espinosa, with case studies, prototypes and design systems.",
};

// What is on this paper lives in app/work/work-view.tsx
export default function Work() {
  return <div aria-hidden="true" />; // the top of the page, see layout.tsx
}
