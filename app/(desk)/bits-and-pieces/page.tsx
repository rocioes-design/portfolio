import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bits and pieces — Rocío Espinosa",
  description: "A parcel of stamps, books and small things Rocío Espinosa likes.",
};

// What is in the parcel lives in app/parcel/bits-view.tsx
export default function BitsAndPieces() {
  return <div aria-hidden="true" />; // the top of the page, see layout.tsx
}
