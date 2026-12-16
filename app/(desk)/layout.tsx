import { aboutView } from "../about/about-view";
import { Footer, Header } from "../components";
import { Desk } from "../desk";
import { bitsView } from "../parcel/bits-view";
import { sketchesView } from "../sketches/sketches-view";
import { workView } from "../work/work-view";

// Home, About, Work, Sketches and Bits and pieces are one screen: a pile of papers on a desk. This layout stays put
// while the address changes between them, so a paper can come to the front and go back again.
// The pages inside only carry their address, title and description, and an empty line at the very top: it is what
// Next.js scrolls to when you arrive from further down a long page.
export default function DeskLayout({ children }: { children: React.ReactNode }) {
  return <>
    {children}
    <div className="page-shell"><Header /></div>
    <main><Desk views={{ about: aboutView, work: workView, sketches: sketchesView, "bits-and-pieces": bitsView }} /></main>
    <div className="framer-home desk-footer"><Footer /></div>
  </>;
}
