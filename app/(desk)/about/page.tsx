import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Rocío Espinosa",
  description: "Rocío Espinosa, a product designer based in Buenos Aires, Argentina.",
};

// What is on this paper lives in app/about/about-view.tsx
export default function About() {
  return <div aria-hidden="true" />; // the top of the page, see layout.tsx
}
