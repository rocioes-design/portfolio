import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Footer, Header } from "../components";
import { EngravedBorder } from "../../components/ui/engraved-border";
import { Swallow, SwallowLogo } from "../../components/ui/swallow-logo";
import { Paperclip } from "../about/paperclip";
import { BackLink } from "../back-link";
import { Cover } from "../notebook/cover";
import { courier, marker, oranienbaum, prata } from "../paper-fonts";
import { Parcel } from "../parcel/parcel";
import { CatDoodle, CoffeeSticker, MateSticker } from "../parcel/stickers";
import { Swatch, UnwrapDemo, WindowDemo } from "./demos";
import { MobileToc, RailToc, type TocItem } from "./rail-toc";
import "../../components/ui/media-carousel.css";
import "../../components/ui/project-window.css";
import "../desk.css";
import "../home-papers.css";
import "../notebook/notebook.css";
import "./design-system.css";

export const metadata: Metadata = {
  title: "Design System — Rocío Espinosa",
  description: "The papers, colors, type, motion and components behind Rocío Espinosa's portfolio.",
};

type Tag = "core" | "one-off" | "proposed";
const TAG_LABEL: Record<Tag, string> = { core: "Core", "one-off": "One-off", proposed: "Proposed" };

// The sidebar and the page are built from this one outline
const toc: TocItem[] = [
  { id: "desk", label: "The desk" },
  { id: "objects", label: "Objects", depth: 1 },
  { id: "pile-rules", label: "Rules of the pile", depth: 1 },
  { id: "color", label: "Color" },
  { id: "inks", label: "Inks", depth: 1 },
  { id: "surfaces", label: "Papers and leathers", depth: 1 },
  { id: "primary", label: "Page neutrals", depth: 1 },
  { id: "accent", label: "Accent", depth: 1 },
  { id: "illustration", label: "Illustration" },
  { id: "engraved", label: "Engraved style", depth: 1 },
  { id: "ornaments", label: "Ornaments", depth: 1 },
  { id: "components", label: "Components" },
  { id: "buttons", label: "Buttons", depth: 1 },
  { id: "cards", label: "Cards", depth: 1 },
  { id: "dividers", label: "Dividers", depth: 1 },
  { id: "inputs", label: "Inputs", depth: 1 },
  { id: "loaders", label: "Loaders", depth: 1 },
  { id: "navigation", label: "Navigation", depth: 1 },
  { id: "pills", label: "Pills", depth: 1 },
  { id: "iconography", label: "Iconography" },
  { id: "borders", label: "Borders" },
  { id: "radius", label: "Radius", depth: 1 },
  { id: "focus", label: "Focus states", depth: 1 },
  { id: "border-styles", label: "Styles", depth: 1 },
  { id: "motion", label: "Motion" },
  { id: "animations", label: "Animations", depth: 1 },
  { id: "durations", label: "Duration scale", depth: 1 },
  { id: "shadows", label: "Shadows" },
  { id: "spacing", label: "Spacing" },
  { id: "gaps", label: "Gap scale", depth: 1 },
  { id: "widths", label: "Layout widths", depth: 1 },
  { id: "typography", label: "Typography" },
  { id: "families", label: "Families", depth: 1 },
  { id: "type-properties", label: "Properties", depth: 1 },
  { id: "materials", label: "Materials" },
];

function TagChip({ tag }: { tag: Tag }) {
  return <span className={`ds-tag ds-tag--${tag}`}>{TAG_LABEL[tag]}</span>;
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="ds-section" aria-labelledby={id}>
      <h2 id={id} className={prata.className}>{title}</h2>
      {intro && <p className="ds-intro">{intro}</p>}
      {children}
    </section>
  );
}

function Sub({ id, title, tag, note, children }: { id: string; title: string; tag?: Tag; note?: string; children: ReactNode }) {
  return (
    <div className="ds-sub">
      <div className="ds-sub__head">
        <h3 id={id}>{title}</h3>
        {tag && <TagChip tag={tag} />}
      </div>
      {note && <p className="ds-note">{note}</p>}
      {children}
    </div>
  );
}

function Specimen({ label, tag, children, wide }: { label: string; tag?: Tag; children: ReactNode; wide?: boolean }) {
  return (
    <figure className={`ds-specimen${wide ? " ds-specimen--wide" : ""}`}>
      <div className="ds-specimen__stage">{children}</div>
      <figcaption>{label}{tag && <TagChip tag={tag} />}</figcaption>
    </figure>
  );
}

// What lies on the desk, and how it behaves
const deskRules = [
  { rule: "Always there", detail: "The pile never leaves. Opening a page only changes which thing lies in front" },
  { rule: "One way in", detail: "Everything opens from where it lies, and goes back to the same place" },
  { rule: "Half hidden", detail: "Things are tilted a few degrees and overlap, but each shows enough to be recognized" },
  { rule: "Make room", detail: "When something opens, the rest slides aside so it still looks out from underneath" },
  { rule: "Real text", detail: "What is written on a paper is live text, never a picture of it" },
  { rule: "Phones", detail: "The same pile, gathered in: one notebook page at a time, and a narrower parcel" },
];

const inks = [
  { name: "Title red", token: "title", hex: "#B9451D", usage: "Titles, and links under the pointer (5:1 on the sheet)" },
  { name: "Brown", token: "brown", hex: "#4a3a2e", usage: "Links, text and engravings on paper (8.3:1 on ruled paper)" },
  { name: "Ink", token: "ink", hex: "#181818", usage: "Handwriting, and text outside the papers" },
  { name: "Gold", token: "gold", hex: "#D9B673", usage: "Titles stamped on leather (5:1 on crimson), sparkles" },
];
const surfaces = [
  { name: "Main sheet", hex: "#FCF8EF", usage: "The worn card with the name on it" },
  { name: "Ruled paper", hex: "#EAE0CB", usage: "About" },
  { name: "Notebook page", hex: "#FBF8F1", usage: "Work and Sketches" },
  { name: "Ticket stub", hex: "#D9822B", usage: "The tear-off end of My Apps" },
  { name: "Brown leather", hex: "#452920", usage: "The Work notebook" },
  { name: "Crimson leather", hex: "#861423", usage: "The Sketches notebook" },
  { name: "Parcel", hex: "#98AAD0", usage: "Bits and pieces, wrapped" },
  { name: "Parcel, inside", hex: "#C9D3E7", usage: "The same paper, unfolded" },
];
const neutrals = [
  { name: "Muted", token: "muted", hex: "#6b6b6b", usage: "Secondary text (4.7:1 on paper)" },
  { name: "Line", token: "line", hex: "#ddd2be", usage: "Borders, dividers, quiet dots" },
  { name: "Soft", token: "soft", hex: "#eee6d6", usage: "Backgrounds behind media" },
  { name: "Paper", token: "paper", hex: "#F6F0E4", usage: "The desk: the page background" },
  { name: "Surface", token: "surface", hex: "#ffffff", usage: "Windows" },
];
const accents = [
  { name: "Accent", token: "accent", hex: "#BF6806", usage: "Focus rings, active dots, the cursor’s sparkles (3.6:1 on paper)" },
  { name: "Accent deep", token: "accent-deep", hex: "#A35408", usage: "Fills behind white text (passes AA)" },
];
const radii = [
  { value: "2px", usage: "Book spines" },
  { value: "4px", usage: "Focus outlines on text links, the Back tab" },
  { value: "7px", usage: "Notebook pages" },
  { value: "10px", usage: "The ticket, sketch windows" },
  { value: "14px", usage: "Carousels" },
  { value: "16px", usage: "Notebook covers, project window" },
  { value: "999px", usage: "Pills, dots, round buttons" },
];

// Three tiers carry the interface (--dur-* in CSS); things that cross the desk have their own (see desk.tsx)
const durations = [
  { ms: 125, exit: 90, name: "Fast", token: "--dur-fast", usage: "Hover, focus, color changes, the gliding highlight" },
  { ms: 200, exit: 150, name: "Moderate", token: "--dur-moderate", usage: "A paper nudging out under the pointer" },
  { ms: 275, exit: 200, name: "Slow", token: "--dur-slow", usage: "Project windows" },
  { ms: 400, exit: 340, name: "To the front", usage: "A paper or a notebook coming over the pile" },
  { ms: 400, name: "Page turn", usage: "One sheet in a notebook; several follow 60ms apart" },
  { ms: 540, name: "Parcel", usage: "Its trip to the front, still wrapped" },
  { ms: 1200, exit: 760, name: "Unwrapping", usage: "String, sides, top and bottom, then the stamps" },
];

const shadows = [
  { name: "Sheet", value: "drop-shadow", filter: "drop-shadow(0 1px 1px rgba(70,50,25,.2)) drop-shadow(0 8px 14px rgba(70,50,25,.13))", usage: "The main sheet and the photo" },
  { name: "Paper", value: "0 1px 2px rgba(70,50,25,.24), 0 8px 28px rgba(70,50,25,.17)", usage: "About and the ticket" },
  { name: "Leather", value: "0 2px 3px rgba(50,30,15,.35), 0 10px 24px rgba(60,38,18,.28)", usage: "Closed notebooks" },
  { name: "Parcel", value: "0 2px 3px rgba(60,42,22,.32), 0 12px 26px rgba(60,42,22,.28)", usage: "The wrapped parcel" },
  { name: "Floating", value: "0 4px 14px rgba(30,40,50,.12), 0 1px 3px rgba(30,40,50,.08)", usage: "Carousel arrows" },
  { name: "Window", value: "0 1px 2px rgba(0,0,0,.04), 0 16px 40px -20px rgba(0,0,0,.2)", usage: "Sketch windows" },
  { name: "Modal", value: "0 40px 90px rgba(20,20,30,.28), 0 8px 24px rgba(20,20,30,.12)", usage: "Project window" },
];

const gaps = [4, 6, 8, 12, 16, 24, 32, 48, 72, 88];
const widths = [
  { px: 420, usage: "The pile on phones, at most" },
  { px: 560, usage: "The pile on tablets, at most" },
  { px: 720, usage: "The main sheet and About" },
  { px: 1140, usage: "An open notebook, the unfolded parcel" },
  { px: 1180, usage: "Project window" },
  { px: 1240, usage: "Page shell (30px sides, 18px on phones)" },
];

const typeScale = [
  { name: "Title", sample: "Rocío Espinosa", css: "37–40px/1.2 Prata, 0.15em, uppercase", className: `ds-type--name ${prata.className}`, usage: "The name, About, Work, Sketches · 29–31px on phones" },
  { name: "Main link", sample: "Sketches", css: "32px/1 Oranienbaum", className: `ds-type--link ${oranienbaum.className}`, usage: "The three links on the main sheet · 27px on phones" },
  { name: "Handwriting", sample: "Bits and pieces", css: "Homemade Apple, tilted −2°", className: `ds-type--hand ${marker.className}`, usage: "The parcel and the ticket, sized to the paper it is on" },
  { name: "Typewriter", sample: "A designer, maker and curious mind.", css: "17px/30px Courier Prime", className: `ds-type--typewriter ${courier.className}`, usage: "Everything that reads as text on paper · 15px on phones" },
  { name: "Small typewriter", sample: "LinkedIn   E-mail   Resume", css: "15px/1.5 Courier Prime", className: `ds-type--typewriter-small ${courier.className}`, usage: "Contact links, the way back, notebook contents · 12px for file names" },
  { name: "Lead", sample: "The papers behind this site.", css: "--text-lead · 18px/1.65 Segoe UI", className: "ds-type--lead", usage: "Intros outside the desk, like this page" },
  { name: "Body", sample: "A time-off tool for small teams.", css: "--text-body · 16px/1.6 Segoe UI", className: "ds-type--body", usage: "Descriptions in project windows" },
  { name: "UI", sample: "Try the prototype", css: "--text-ui · 15px/1.4 Segoe UI, −0.01em", className: "ds-type--ui", usage: "Links and captions" },
  { name: "Small", sample: "Product Designer", css: "--text-small · 14px/1.4 Segoe UI", className: "ds-type--small", usage: "The header, facts, footer" },
  { name: "Caption", sample: "Core", css: "--text-caption · 500 12px Segoe UI", className: "ds-type--caption", usage: "Tags, small buttons, code values" },
];

const engraved = [
  { rule: "One bird", detail: "The swallow is the only full illustration: on the main sheet, on the parcel’s stamp, and as the site’s mark" },
  { rule: "Fine lines", detail: "The border is drawn in one sepia ink, 0.4–0.6px, light enough to stay behind the text" },
  { rule: "Never stretched", detail: "It follows the sheet’s real size: only the plain rules get longer, the ornaments keep their shape" },
  { rule: "Decoration only", detail: "Ornaments never carry meaning on their own, so they’re hidden from screen readers" },
];

export default function DesignSystem() {
  return <div className="page-shell"><Header />
    <main>
    <div className="ds-layout">
      <aside className="ds-aside"><div className={`open-sheet__back ds-way-back ${courier.className}`}><BackLink /></div><RailToc items={toc} /></aside>

      <article className="ds-content">
        <MobileToc items={toc} />
        <div className={`open-sheet__back ds-way-back ds-way-back--phone ${courier.className}`}><BackLink /></div>
        <header className="ds-hero" id="overview">
          <h1 className={prata.className}>Design System</h1>
          <p className="ds-hero__sub">Rocío Espinosa’s portfolio</p>
          <p className="ds-intro">The papers, colors, type, motion and components behind this site. Every specimen here uses the site’s own styles, so it changes when they do.</p>
          <dl className="ds-legend">
            <div><dt><TagChip tag="core" /></dt><dd>Used across the site</dd></div>
            <div><dt><TagChip tag="one-off" /></dt><dd>Used once, on purpose</dd></div>
            <div><dt><TagChip tag="proposed" /></dt><dd>Designed to fit, not live yet</dd></div>
          </dl>
        </header>

        <Section id="desk" title="The desk" intro="The site is a pile of papers on a desk. Each page is a thing you could hold, and opening it brings it to the front.">
          <Sub id="objects" title="Objects" tag="core">
            <div className="ds-grid ds-grid--desk">
              <Specimen label="Main sheet · home">
                <div className="paper--sheet ds-sheet"><EngravedBorder /><span className={`ds-sheet__name ${prata.className}`}>Rocío Espinosa</span><Swallow className="ds-sheet__bird" /></div>
              </Specimen>
              <Specimen label="Ruled paper · About">
                <div className="paper--ledger ds-ledger">
                  <div className="face face--about" />
                  <div className={`ds-ledger__text ${courier.className}`}><span className={`ds-ledger__title ${prata.className}`}>About me</span>The writing always sits on the ruled lines.</div>
                </div>
              </Specimen>
              <Specimen label="Brown notebook · Work"><div className="ds-book"><Cover title="Work" leather="brown" /></div></Specimen>
              <Specimen label="Crimson notebook · Sketches"><div className="ds-book"><Cover title="Sketches" leather="crimson" /></div></Specimen>
              <Specimen label="Parcel · Bits and pieces"><div className="paper--parcel ds-parcel"><Parcel /></div></Specimen>
              <Specimen label="Ticket · My Apps">
                <div className="paper--ticket ds-ticket">
                  <div className="face face--ticket"><span className="face__stub" /><span className="face__barcode" /><span className="face__wear" /></div>
                  <span className={`ds-ticket__title ${marker.className}`}>My Apps</span>
                </div>
              </Specimen>
              <Specimen label="Photo · clipped to the sheet" wide>
                <div className="paper--photo ds-photo"><Image src="/media/about/rocio-bw.webp" alt="Rocío Espinosa in front of a bookshelf" width={665} height={905} sizes="150px" /><Paperclip metal="silver" /></div>
              </Specimen>
            </div>
          </Sub>
          <Sub id="pile-rules" title="Rules of the pile" tag="core">
            <ul className="ds-easings ds-rules">{deskRules.map((r) => <li key={r.rule}><code>{r.rule}</code><span>{r.detail}</span></li>)}</ul>
          </Sub>
        </Section>

        <Section id="color" title="Color" intro="Colors come from the things on the desk: old paper, leather, blue wrapping paper. Text is brown ink, and one red does the pointing. Click a swatch to copy it.">
          <Sub id="inks" title="Inks" tag="core">
            <ul className="ds-swatches">{inks.map((c) => <Swatch key={c.name} {...c} />)}</ul>
          </Sub>
          <Sub id="surfaces" title="Papers and leathers" tag="core" note="The base color under each texture.">
            <ul className="ds-swatches">{surfaces.map((c) => <Swatch key={c.name} {...c} />)}</ul>
          </Sub>
          <Sub id="primary" title="Page neutrals" tag="core" note="For everything that isn’t a paper: the desk itself, the header and windows.">
            <ul className="ds-swatches">{neutrals.map((c) => <Swatch key={c.token} {...c} />)}</ul>
          </Sub>
          <Sub id="accent" title="Accent" tag="core" note="Orange marks where you are: focus rings and active dots. Fills behind white text use the deeper one so it stays readable.">
            <ul className="ds-swatches">{accents.map((c) => <Swatch key={c.name} {...c} />)}</ul>
          </Sub>
        </Section>

        <Section id="illustration" title="Illustration" intro="Ornaments in the style of old engravings and postcards, with a few stickers for fun.">
          <Sub id="engraved" title="Engraved style" tag="core">
            <ul className="ds-easings ds-rules ds-rules--two">{engraved.map((h) => <li key={h.rule}><code>{h.rule}</code><span>{h.detail}</span></li>)}</ul>
          </Sub>
          <Sub id="ornaments" title="Ornaments" tag="core">
            <div className="ds-grid">
              <Specimen label="Engraved border · main sheet" wide><div className="ds-border"><EngravedBorder /></div></Specimen>
              <Specimen label="Swallow · the site’s mark"><Image className="ds-swallow" src="/media/home/swallow.webp" alt="A swallow in flight" width={300} height={333} sizes="120px" /></Specimen>
              <Specimen label="Drop cap · INITIĀLIS" tag="one-off"><img className="ds-ornament--initial" src="/media/about/initial-i.png" alt="An illuminated letter I with vines and flowers" /></Specimen>
              <Specimen label="Paperclip" tag="one-off"><span className="ds-clip"><Paperclip metal="silver" /></span></Specimen>
              <Specimen label="Stickers · inside the parcel" wide><span className="ds-stickers"><MateSticker /><CoffeeSticker /><CatDoodle /></span></Specimen>
            </div>
          </Sub>
        </Section>

        <Section id="components" title="Components" intro="Small set, used everywhere.">
          <Sub id="buttons" title="Buttons" tag="core">
            <div className="ds-grid">
              <Specimen label="Main link"><span className={`home-sheet__pages ds-main-link ${oranienbaum.className}`}><a href="#buttons">Sketches</a></span></Specimen>
              <Specimen label="Contact link"><span className={`home-sheet__contact ds-contact-link ${courier.className}`}><a href="#buttons">LinkedIn</a></span></Specimen>
              <Specimen label="Back · a tab on the paper"><span className={`open-sheet__back ds-back ${courier.className}`}><a href="#buttons"><svg viewBox="0 0 26 18" aria-hidden="true"><path d="M24 9.6C17 7.8 10 8.2 2.4 9.2M9 2.4C7.4 5.4 5.2 7.8 2.2 9.2c3 1 5.6 3 7.4 6" /></svg><b>Back</b></a></span></Specimen>
              <Specimen label="Pill · in project windows"><a className="pw__link" href="#buttons">Try the prototype <span aria-hidden="true">↗</span></a></Specimen>
              <Specimen label="Icon · round, floating">
                <button type="button" className="media-carousel__arrow ds-static" aria-label="Next"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg></button>
              </Specimen>
              <Specimen label="Icon · small, quiet">
                <a className="sketch-window__open" href="#buttons" aria-label="Open full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a>
              </Specimen>
            </div>
          </Sub>

          <Sub id="cards" title="Cards" tag="core">
            <div className="ds-grid">
              <Specimen label="Stamp photo">
                <figure className="about-card ds-card-stamp"><div className="about-stamp__paper"><img src="/media/about/leia.jpg" alt="Leia, a tabby and white cat" /><figcaption style={courier.style}>My cat Leia</figcaption></div></figure>
              </Specimen>
              <Specimen label="Book" tag="one-off">
                <figure className="about-card ds-card-book"><div className="about-book"><img src="/media/about/the-aleph.jpg" alt="Cover of The Aleph by Jorge Luis Borges" /></div></figure>
              </Specimen>
              <Specimen label="Sketch window" wide>
                <div className="sketch-window ds-window">
                  <div className="sketch-window__bar"><span className="sketch-window__dots" aria-hidden="true"><i /><i /><i /></span><span className="sketch-window__file">ascii-card.tsx</span><span /></div>
                  <div className="sketch-window__body ds-window__body"><img src="/media/sketches/card.webp" alt="The ASCII card sketch" /></div>
                </div>
              </Specimen>
            </div>
          </Sub>

          <Sub id="dividers" title="Dividers" tag="core" note="Paper does most of the dividing. Lines are for lists and windows.">
            <div className="ds-dividers">
              <div><span>Dotted leader · notebook contents</span><hr className="ds-hr ds-hr--dotted" /></div>
              <div><span>Ruling · one per line of text on About</span><hr className="ds-hr ds-hr--ruling" /></div>
              <div><span>Hairline · in windows and on this page</span><hr className="ds-hr" /></div>
            </div>
          </Sub>

          <Sub id="inputs" title="Inputs" tag="proposed" note="A soft field, with an orange ring on focus.">
            <div className="ds-inputs">
              <label className="ds-field"><span>Default</span><input placeholder="Your email" /></label>
              <label className="ds-field"><span>Focus</span><input className="is-focus" placeholder="Your email" /></label>
              <label className="ds-field"><span>Filled</span><input defaultValue="hello@studio.com" /></label>
              <label className="ds-field"><span>Disabled</span><input disabled placeholder="Your email" /></label>
              <label className="ds-field ds-field--error"><span>Error</span><input defaultValue="hello@studio" aria-invalid="true" aria-describedby="ds-error" /><small id="ds-error">Add the end of the address, like .com</small></label>
              <label className="ds-field ds-field--area"><span>Message</span><textarea rows={3} placeholder="Tell me about the project" /></label>
            </div>
          </Sub>

          <Sub id="loaders" title="Loaders" tag="proposed" note="The swallow glides in place while something loads.">
            <div className="ds-grid">
              <Specimen label="Swallow"><span className="ds-loader-bird" role="status" aria-label="Loading"><Swallow /></span></Specimen>
              <Specimen label="Dots"><span className="ds-loader-dots" role="status" aria-label="Loading"><i /><i /><i /></span></Specimen>
              <Specimen label="Skeleton"><span className="ds-skeleton" aria-hidden="true"><i /><i /><i /></span></Specimen>
            </div>
          </Sub>

          <Sub id="navigation" title="Navigation" tag="core" note="There is no menu on the desk: the main sheet lists the pages, and the things in the pile open themselves. Case studies have a way back to Work in the header, and the swallow in the corner leads to this page, which has the Back tab.">
            <div className="ds-grid">
              <Specimen label="Contents · first page of a notebook" wide>
                <ol className={`notebook__contents ds-contents ${courier.className}`}>
                  {["Mimo", "Daywell", "Whether"].map((name, i) => <li key={name}><button type="button"><span>{name}</span><i aria-hidden="true" /><span>{i + 2}</span></button></li>)}
                </ol>
              </Specimen>
              <Specimen label="Divider tabs · notebook"><span className={`ds-tabs ${courier.className}`}><b>1</b><i>2</i><i>3</i></span></Specimen>
              <Specimen label="Carousel dots">
                <div className="media-carousel__dots"><span className="media-carousel__dot" /><span className="media-carousel__dot" aria-current="true" /><span className="media-carousel__dot" /></div>
              </Specimen>
              <Specimen label="Rail · this sidebar" tag="one-off"><span className="ds-mini-rail"><i className="is-reached" /><Swallow /><i /><i /></span></Specimen>
            </div>
          </Sub>

          <Sub id="pills" title="Pills" tag="core">
            <div className="ds-row">
              <span className="media-carousel__hint ds-static-hint">Expand</span>
              <span className="ds-pill">Product Designer</span>
              <span className="ds-pill ds-pill--accent">New</span>
              <TagChip tag="core" /><TagChip tag="one-off" /><TagChip tag="proposed" />
            </div>
          </Sub>
        </Section>

        <Section id="iconography" title="Iconography" intro="Three kinds, each with one job.">
          <div className="ds-grid">
            <Specimen label="Swallow · header, browser tab">
              <span className="ds-icons ds-icons--bird"><Swallow /><Swallow /><Swallow /></span>
            </Specimen>
            <Specimen label="Pen arrows · on paper">
              <span className="ds-icons ds-icons--pen">
                <svg viewBox="0 0 26 18" aria-hidden="true"><path d="M24 9.6C17 7.8 10 8.2 2.4 9.2M9 2.4C7.4 5.4 5.2 7.8 2.2 9.2c3 1 5.6 3 7.4 6" /></svg>
                <svg viewBox="0 0 26 18" aria-hidden="true"><path d="M2 9.6C9 7.8 16 8.2 23.6 9.2M17 2.4c1.6 3 3.8 5.4 6.8 6.8-3 1-5.6 3-7.4 6" /></svg>
              </span>
            </Specimen>
            <Specimen label="Line · windows and carousels">
              <span className="ds-icons ds-icons--line">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h8M2 12h10" /></svg>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
              </span>
            </Specimen>
          </div>
        </Section>

        <Section id="borders" title="Borders">
          <Sub id="radius" title="Radius" tag="core" note="Paper has almost none: its edges are worn or torn instead. Windows and controls are rounder.">
            <ul className="ds-radii">{radii.map((r) => <li key={r.value}><span style={{ borderRadius: r.value }} /><strong>{r.value}</strong><small>{r.usage}</small></li>)}</ul>
          </Sub>
          <Sub id="focus" title="Focus states" tag="core" note="2px orange outline (#BF6806), 2px away from the edge, at least 3:1 on paper. Media gets it inset so it isn’t clipped.">
            <div className="ds-row">
              <span className="ds-focus-link">Read the case study</span>
              <span className="ds-focus-inset">Media</span>
            </div>
          </Sub>
          <Sub id="border-styles" title="Styles" tag="core">
            <ul className="ds-border-styles">
              <li><span className="ds-bs ds-bs--line" /><strong>1px line</strong><small>Windows, and dividers inside them</small></li>
              <li><span className="ds-bs ds-bs--edge" /><strong>1px black 8%</strong><small>Project window edge</small></li>
              <li><span className="ds-bs ds-bs--stitch" data-leather="brown" /><strong>Running stitch</strong><small>Around the leather covers</small></li>
            </ul>
          </Sub>
        </Section>

        <Section id="motion" title="Motion" intro="Three speeds carry the interface, all under 300ms. Things that cross the desk take 340–400ms, like a page transition. The more often you see something, the less it moves, so only the parcel takes its time. Going back is quicker than opening, and with reduced motion things simply change places.">
          <Sub id="animations" title="Animations" tag="core">
            <div className="ds-grid">
              <Specimen label="Unwrapping · Bits and pieces" wide><UnwrapDemo /></Specimen>
              <Specimen label="Swallow · hover it"><span className="ds-bird-hover"><SwallowLogo /></span></Specimen>
              <Specimen label="Window open"><WindowDemo /></Specimen>
            </div>
          </Sub>
          <Sub id="durations" title="Duration scale" tag="core">
            <ul className="ds-durations">
              {durations.map((d) => (
                <li key={d.name}>
                  <span className="ds-durations__name">{d.name}{d.token && <code className="ds-durations__token">{d.token} · exit {d.exit}ms</code>}{!d.token && d.exit && <code className="ds-durations__token">back {d.exit}ms</code>}<small>{d.usage}</small></span>
                  <span className="ds-durations__bar"><i style={{ width: `${(d.ms / 1200) * 100}%` }} /></span>
                  <code>{d.ms}ms</code>
                </li>
              ))}
            </ul>
            <ul className="ds-easings">
              <li><code>cubic-bezier(.2,.8,.2,1)</code><span>Standard (--ease): quick out, soft landing</span></li>
              <li><code>cubic-bezier(.4,0,1,1)</code><span>Exit (--ease-exit): speeds up as it leaves</span></li>
              <li><code>cubic-bezier(.3,.7,.2,1)</code><span>The pile: papers making room</span></li>
              <li><code>cubic-bezier(.45,.05,.55,.95)</code><span>Folding: a page turn, wrapping the parcel</span></li>
            </ul>
          </Sub>
        </Section>

        <Section id="shadows" title="Shadows" intro="Warm and soft, as if one lamp lit the desk. The thicker the thing, the deeper its shadow.">
          <ul className="ds-shadows">
            {shadows.map((s) => (
              <li key={s.name}>
                <span className="ds-shadows__tile" style={s.filter ? { filter: s.filter } : { boxShadow: s.value }} />
                <strong>{s.name}</strong>
                <small>{s.usage}</small>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="spacing" title="Spacing">
          <Sub id="gaps" title="Gap scale" tag="core" note="Mostly multiples of 4, with 6 and 14 for tight UI.">
            <ul className="ds-gaps">{gaps.map((g) => <li key={g}><span style={{ width: g }} /><code>{g}</code></li>)}</ul>
          </Sub>
          <Sub id="widths" title="Layout widths" tag="core" note="The pile is gathered in at 1120px and again at 700px. Notebooks show one page at a time from 900px down.">
            <ul className="ds-widths">{widths.map((w) => <li key={w.px}><span style={{ width: `${(w.px / 1240) * 100}%` }}><code>{w.px}</code></span><small>{w.usage}</small></li>)}</ul>
          </Sub>
        </Section>

        <Section id="typography" title="Typography">
          <Sub id="families" title="Families" tag="core">
            <div className="ds-families">
              <div><span className={`ds-families__aa ${prata.className}`}>Aa</span><strong>Prata</strong><small>Titles, on paper and in windows.</small></div>
              <div><span className={`ds-families__aa ${oranienbaum.className}`}>Aa</span><strong>Oranienbaum</strong><small>Links and project names.</small></div>
              <div><span className={`ds-families__aa ${courier.className}`}>Aa</span><strong>Courier Prime</strong><small>Text on paper, and file names.</small></div>
              <div><span className={`ds-families__aa ds-families__aa--hand ${marker.className}`}>Aa</span><strong>Homemade Apple</strong><small>Written by hand: the parcel and the ticket.</small></div>
              <div><span className="ds-families__aa ds-type--sans">Aa</span><strong>Segoe UI</strong><small>Interface text: header, windows, this page.</small></div>
            </div>
            <p className="ds-note ds-note--after">The footer signature is drawn with Custom-Script, a single-stroke pen font (SIL Open Font License), so it can write itself in.</p>
          </Sub>
          <Sub id="type-properties" title="Properties" tag="core">
            <ul className="ds-typescale">
              {typeScale.map((t) => (
                <li key={t.name}>
                  <span className={`ds-typescale__sample ${t.className}`}>{t.sample}</span>
                  <span className="ds-typescale__meta"><strong>{t.name}</strong><code>{t.css}</code><small>{t.usage}</small></span>
                </li>
              ))}
            </ul>
          </Sub>
        </Section>

        <Section id="materials" title="Materials" intro="Every surface has its own texture, worn a little where hands would touch it.">
          <div className="ds-grid">
            <Specimen label="Worn card · main sheet"><span className="ds-material ds-material--sheet" /></Specimen>
            <Specimen label="Ruled paper · About"><span className="ds-material ds-material--ruled" /></Specimen>
            <Specimen label="Ticket stock · also in Work"><span className="ds-material ds-material--ticket" /></Specimen>
            <Specimen label="Graph paper · Sketches"><span className="ds-material ds-material--graph" /></Specimen>
            <Specimen label="Brown leather"><span className="ds-material ds-material--leather" data-leather="brown" /></Specimen>
            <Specimen label="Crimson leather"><span className="ds-material ds-material--leather" data-leather="crimson" /></Specimen>
            <Specimen label="Wrapping paper · crumpled"><span className="ds-material ds-material--outside" /></Specimen>
            <Specimen label="Wrapping paper · inside"><span className="ds-material ds-material--inside" /></Specimen>
            <Specimen label="Stamp paper · scalloped edge"><span className="ds-stamp"><span className="about-stamp__paper" style={courier.style}><span>Me</span></span></span></Specimen>
          </div>
        </Section>
      </article>
    </div>
    </main>
    <Footer />
  </div>;
}
