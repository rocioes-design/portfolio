import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sketches — Rocío Espinosa",
  description: "Standalone components and concept experiments by Rocío Espinosa.",
};

// What is on this paper lives in app/sketches/sketches-view.tsx
export default function Sketches() {
  return <div aria-hidden="true" />; // the top of the page, see layout.tsx
}
