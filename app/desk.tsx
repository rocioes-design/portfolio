"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { EngravedBorder } from "../components/ui/engraved-border";
import { Paperclip } from "./about/paperclip";
import { Cover } from "./notebook/cover";
import { Notebook, type NotebookData } from "./notebook/notebook";
import { BackLink } from "./back-link";
import { courier, oranienbaum, prata } from "./paper-fonts";
import { OpenParcel, Parcel } from "./parcel/parcel";
import "./home-papers.css";
import "./desk.css";

// Three kinds of things lie in the pile. A paper grows into the open page: `head` is what is written on
// it. A notebook lies there closed, and opens on its way to the front; `ticket` is written on the ticket
// that leads to the same place. The parcel comes to the front first, and then unwraps into its `contents`.
export type PaperView = { head: ReactNode };
export type BookView = { book: NotebookData; ticket?: ReactNode };
export type ParcelView = { contents: ReactNode };
type BookId = "work" | "sketches";
type ThingId = BookId | "bits-and-pieces"; // things that open, rather than grow
type ViewId = "about" | ThingId;
type Views = { about: PaperView; work: BookView; sketches: BookView; "bits-and-pieces": ParcelView };
const THINGS: ThingId[] = ["work", "sketches", "bits-and-pieces"];
const isThing = (id: ViewId | null): id is ThingId => THINGS.includes(id as ThingId);

// Every page has the address of its id. The parcel is not listed on the main sheet: it is there to be found.
const PAGES: { id: ViewId; label: string; unlisted?: boolean }[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "sketches", label: "Sketches" },
  { id: "bits-and-pieces", label: "Bits and pieces", unlisted: true },
];

// Page transitions run 300–400ms; going back is a step quicker
const FLY_IN = 400, FLY_OUT = 340;
// The parcel is a small surprise, seen once or twice, so it takes its time: it flies, and then unwraps
const PARCEL_FLY = 540, UNWRAP = 1200, WRAP = 760;
const SLIDE = "cubic-bezier(.45,0,.55,1)", GLIDE = "cubic-bezier(.3,.7,.2,1)";

// What a paper's own measures grow from and to while it travels (see desk.css)
const MEASURES = ["--ruling", "--rule"];
const measures = (el: Element) => {
  const style = getComputedStyle(el);
  return Object.fromEntries(MEASURES.map((name) => [name, style.getPropertyValue(name)]));
};

type DeskState = {
  view: ViewId | null; // what the address says
  shown: ViewId | null; // what lies in front; outlives `view` while it travels back to the pile
  leaving: ViewId | null; // what it takes over from, when going straight from one to another
  phase: "home" | "opening" | "open" | "closing";
};

export function Desk({ views }: { views: Views }) {
  const pathname = usePathname();
  const router = useRouter();
  const view = PAGES.find((page) => pathname === `/${page.id}`)?.id ?? null;
  const [desk, setDesk] = useState<DeskState>({ view, shown: view, leaving: null, phase: view ? "open" : "home" });
  if (desk.view !== view) {
    setDesk(view
      ? { view, shown: view, leaving: desk.shown === view ? null : desk.shown, phase: "opening" }
      : { view, shown: desk.shown, leaving: null, phase: "closing" });
  }
  const { shown, leaving, phase } = desk;

  const pile = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const things = useRef<Partial<Record<ThingId, HTMLElement | null>>>({}); // the large ones, that open
  const back = useRef<HTMLAnchorElement>(null);
  const aboutFront = useRef<{ height: number; measures: Keyframe } | null>(null);
  const interrupted = useRef(new Map<ViewId, Keyframe[]>()); // where each part was when its flight was cut short

  useLayoutEffect(() => {
    const desktop = pile.current;
    if (!shown || !desktop || phase === "home") return;
    // How the About paper looks in front, for when it has to travel back from there
    if (shown === "about" && sheet.current) aboutFront.current = { height: sheet.current.offsetHeight, measures: measures(sheet.current) };
    if (phase === "open") return;

    const land = () => setDesk((d) => (d.phase === phase && d.shown === shown
      ? { ...d, leaving: null, ...(phase === "opening" ? { phase: "open" } : { phase: "home", shown: null }) }
      : d));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(land);
      return () => cancelAnimationFrame(id);
    }

    // Everything here lies under the main sheet, so it slides clear of it first, and only then comes over
    // the top. Coming back it does the same in reverse.
    const route = (inPile: Keyframe, beside: Keyframe, inFront: Keyframe, [under, over]: [number, number], toFront: boolean, from?: Keyframe): Keyframe[] => {
      const turn = { ...beside, offset: toFront ? 0.36 : 0.64, easing: GLIDE };
      return toFront
        ? [{ ...inPile, zIndex: under, ...from, easing: SLIDE }, { ...turn, zIndex: under }, { ...turn, zIndex: over }, { ...inFront, zIndex: over }]
        : [{ ...inFront, zIndex: over, ...from, easing: SLIDE }, { ...turn, zIndex: over }, { ...turn, zIndex: under }, { ...inPile, zIndex: under }];
    };

    const flyPaper = (toFront: boolean) => {
      const paper = desktop.querySelector<HTMLElement>('[data-paper="about"]')!;
      const writing = paper.querySelector<HTMLElement>(".peek")!;
      const place = (left: number, top: number, width: number, height: number, transform: string): Keyframe =>
        ({ left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`, transform });
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = paper;
      const tilt = getComputedStyle(paper).transform;
      const small = measures(paper), wrote = { transform: getComputedStyle(writing).transform }, large = aboutFront.current!;
      const [paperFrom, writingFrom] = interrupted.current.get("about") ?? [];
      const timing = { duration: phase === "opening" ? FLY_IN : FLY_OUT, fill: "both" as const };
      const levels: [number, number] = [0, toFront ? 4 : 2]; // a paper that makes room stays under the one coming in
      const moves = [
        paper.animate(route({ ...place(x, y, w, h, tilt), ...small }, { ...place(-w - 8, y, w, h, tilt), ...small }, { ...place(0, 0, desktop.offsetWidth, large.height, "none"), ...large.measures }, levels, toFront, paperFrom), timing),
        writing.animate(route(wrote, wrote, { transform: "none" }, [0, 0], toFront, writingFrom), timing),
      ];
      const where = (): Keyframe[] => {
        const now = getComputedStyle(paper);
        return [
          { left: now.left, top: now.top, width: now.width, height: now.height, transform: now.transform, zIndex: now.zIndex, ...measures(paper) },
          { transform: getComputedStyle(writing).transform },
        ];
      };
      return { moves, where };
    };

    // The large thing takes the place of the small one: shut, and drawn at its size and tilt. Then it
    // grows into its place while it opens (--lid).
    const flyThing = (id: ThingId, toFront: boolean) => {
      const large = things.current[id], small = desktop.querySelector<HTMLElement>(`[data-thing="${id}"]`);
      if (!large || !small) return null;
      const lid = large.querySelector<HTMLElement>(".notebook__lid, .parcel")!, whole = lid.parentElement!; // `lid` is all that shows when it is shut
      const slide = parseFloat(getComputedStyle(whole).translate) || 0; // small screens look at one half of a notebook
      const cx = slide + lid.offsetLeft + lid.offsetWidth / 2, cy = lid.offsetTop + lid.offsetHeight / 2;
      large.style.transformOrigin = `${cx}px ${cy}px`;
      const tilt = new DOMMatrix(getComputedStyle(small).transform);
      const turn = Math.atan2(tilt.b, tilt.a), sx = small.offsetWidth / lid.offsetWidth, sy = small.offsetHeight / lid.offsetHeight;
      const at = (x: number, y: number): Keyframe => ({
        transform: `translate(${x + small.offsetWidth / 2 - large.offsetLeft - cx}px, ${y + small.offsetHeight / 2 - large.offsetTop - cy}px) rotate(${turn}rad) scale(${sx}, ${sy})`,
      });
      const { offsetLeft: x, offsetTop: y } = small;
      // Out to the nearest side
      const clear = x > desktop.offsetWidth / 2 ? at(desktop.offsetWidth + 20, y) : at(x, desktop.offsetHeight + 20);
      const [thingFrom, lidFrom] = interrupted.current.get(id) ?? [];
      const inFront = { transform: "translate(0px, 0px) rotate(0rad) scale(1, 1)" };
      const shut = { "--lid": 1 } as Keyframe, open = { "--lid": 0 } as Keyframe;
      const fill = "both" as const;
      let moves: Animation[];
      if (id === "bits-and-pieces") {
        // The parcel arrives wrapped, so it can be seen whole, and is wrapped again before it leaves. If it
        // was turned around on the way, only what had come open still has to close.
        const lidNow = Number((lidFrom as Record<string, string> | undefined)?.["--lid"] ?? (toFront ? 1 : 0));
        const start = { "--lid": lidNow } as Keyframe;
        const wrapping = (leaving === id ? WRAP / 2 : WRAP) * (1 - lidNow);
        moves = toFront
          ? [
            large.animate([start, open], { duration: UNWRAP, delay: PARCEL_FLY - 40, easing: "cubic-bezier(.4,.12,.45,.96)", fill }),
            large.animate(route(at(x, y), clear, inFront, [-1, 7], true, thingFrom), { duration: PARCEL_FLY, fill }),
          ]
          : [
            large.animate(route(at(x, y), clear, inFront, [-1, 6], false, thingFrom), { duration: PARCEL_FLY, delay: wrapping * 0.9, fill }),
            large.animate([start, shut], { duration: wrapping, easing: "cubic-bezier(.45,.05,.55,.95)", fill }),
          ];
      } else {
        // A notebook opens while it comes over the top
        const timing = { duration: toFront || leaving === id ? FLY_IN : FLY_OUT, fill };
        moves = [
          large.animate(route(at(x, y), clear, inFront, [-1, toFront ? 7 : 6], toFront, thingFrom), timing),
          large.animate(toFront
            ? [{ ...shut, ...lidFrom, easing: "linear" }, { ...shut, ...lidFrom, offset: 0.36, easing: "cubic-bezier(.4,.1,.4,1)" }, open]
            : [{ ...open, ...lidFrom, easing: "cubic-bezier(.5,0,.6,.9)" }, { ...shut, offset: 0.64 }, shut], timing),
        ];
      }
      const where = (): Keyframe[] => {
        const now = getComputedStyle(large);
        return [{ transform: now.transform, zIndex: now.zIndex }, { "--lid": now.getPropertyValue("--lid") } as Keyframe];
      };
      return { moves, where };
    };

    const going = new Map<ViewId, boolean>([[shown, phase === "opening"]]);
    if (leaving) going.set(leaving, false);
    for (const id of interrupted.current.keys()) if (!going.has(id)) going.set(id, false);
    const flights = [...going].flatMap(([id, toFront]) => {
      const flight = isThing(id) ? flyThing(id, toFront) : flyPaper(toFront);
      return flight ? { id, ...flight } : [];
    });
    interrupted.current.clear();
    // moves[0] is the last of each flight to end, and the slowest flight decides when everything has landed
    const ends = (move: Animation) => Number(move.effect!.getComputedTiming().endTime);
    flights.map(({ moves }) => moves[0]).reduce((a, b) => (ends(b) > ends(a) ? b : a)).onfinish = land;
    return () => {
      // Turned around mid-flight: remember where everything was, so it goes on from there
      for (const { id, moves, where } of flights) if (moves[0].playState === "running") interrupted.current.set(id, where());
      for (const { moves } of flights) moves.forEach((move) => move.cancel());
    };
  }, [phase, shown, leaving]);

  // Keyboard and screen-reader users move with the paper
  const last = useRef({ phase, shown });
  useEffect(() => {
    const before = last.current;
    last.current = { phase, shown };
    if (phase === "open" && before.phase === "opening") back.current?.focus({ preventScroll: true });
    if (phase === "home" && before.phase === "closing") pile.current?.querySelector<HTMLElement>(`a[href="/${before.shown}"]:not([tabindex])`)?.focus({ preventScroll: true });
  }, [phase, shown]);

  // Clicking beside the thing in front puts it back, like the Back tab does. The rest of the pile has links
  // of its own. A press that starts inside and ends outside (selecting text) doesn't count.
  useEffect(() => {
    if (phase !== "open") return;
    let pressedOutside = false;
    const outside = (target: EventTarget | null) => target instanceof Element && target.isConnected
      && !target.closest('.desk__thing, .open-sheet, .desk[data-front="paper"] .paper--photo, a, button, dialog');
    const onDown = (e: PointerEvent) => { pressedOutside = outside(e.target); };
    const onClick = (e: MouseEvent) => { if (pressedOutside && outside(e.target)) router.push("/", { scroll: false }); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("click", onClick);
    };
  }, [phase, router]);

  // Clicking anything in the pile brings it to the front. On the home page the links on the main sheet
  // already do that for keyboards and screen readers, so there it is mouse-only, except for the parcel.
  const home = phase === "home";
  const lifted = (id: ViewId) => (!home && (shown === id || leaving === id && isThing(id))) || undefined;
  const link = (id: ViewId, hidden = home) => (
    <Link className="paper__link" href={`/${id}`} scroll={false} aria-label={PAGES.find((page) => page.id === id)!.label} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} />
  );
  const closedBook = (id: BookId) => (
    <div className={`paper paper--book paper--${id}`} data-thing={id} data-lifted={lifted(id)}>
      <Cover title={views[id].book.title} leather={views[id].book.leather} />
      {link(id)}
    </div>
  );

  return (
    <div className="desk" data-phase={phase} data-front={view ? (isThing(view) ? "thing" : "paper") : undefined}>
      <div className="framer-home"><section className="papers-section">
        <div className="papers">
          {/* The pile never leaves: opening a page only changes which thing lies in front */}
          <div className="papers__pile" ref={pile}>
            <div className="paper paper--ledger" data-paper="about" data-lifted={lifted("about")}>
              <div className="face face--about" aria-hidden="true">
                <div className="peek open-sheet--about" inert>
                  <div className={`open-sheet__content ${courier.className}`}>
                    <div className="open-sheet__photo-gap" />
                    {views.about.head}
                  </div>
                </div>
              </div>
              {link("about")}
            </div>
            <div className="paper paper--parcel" data-thing="bits-and-pieces" data-lifted={lifted("bits-and-pieces")}>
              <Parcel />
              {link("bits-and-pieces", false)}
            </div>
            {closedBook("work")}
            {closedBook("sketches")}

            <div className="paper paper--sheet">
              <div className="paper__face home-sheet" inert={!home}>
                <EngravedBorder />
                <h1 className={`home-sheet__title ${prata.className}`}>Rocío Espinosa</h1>
                <p className={`home-sheet__intro ${courier.className}`}>A designer, maker and curious mind. I&nbsp;turn ideas into digital experiences, and occasionally get carried away with little experiments.</p>
                <nav className={`home-sheet__pages ${oranienbaum.className}`} aria-label="Pages">
                  <ul>{PAGES.filter((page) => !page.unlisted).map((page) => <li key={page.id}><Link href={`/${page.id}`} scroll={false}>{page.label}</Link></li>)}</ul>
                </nav>
                <div className={`home-sheet__contact ${courier.className}`}>
                  <a href="https://www.linkedin.com/in/rocioanahiespinosa" target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href="mailto:rocio.anahi.esp@gmail.com?subject=Portfolio%20Inquiry">E-mail</a>
                  <a href="/media/rocio-espinosa-product-designer-resume.pdf" download="Rocio Espinosa - UX UI & Product Designer - Resume.pdf">Resume</a>
                </div>
                <Image className="home-sheet__bird" src="/media/home/swallow.webp" alt="" width={1200} height={1333} sizes="(max-width: 700px) 138px, 250px" />
              </div>
              {/* Same as the Back tab, so it is mouse-only */}
              {!home && <Link className="paper__link" href="/" scroll={false} aria-hidden="true" tabIndex={-1} />}
            </div>

            <div className="paper paper--ticket">
              <div className="face face--ticket" aria-hidden="true"><span className="face__stub" /><span className="face__barcode" /><span className="face__wear" /></div>
              {link("work", true)}
              <div className="peek peek--over">{views.work.ticket}</div>
            </div>

            <figure className="paper paper--photo">
              <Image src="/media/about/rocio-bw.webp" alt="Rocío Espinosa in front of a bookshelf, wearing large glasses and a knitted top" width={665} height={905} sizes="(max-width: 700px) 128px, 262px" preload />
              <Paperclip metal="silver" />
            </figure>
          </div>

          {THINGS.map((id) => (shown === id || leaving === id) && (
            <article className={`desk__thing desk__thing--${id}`} key={id} ref={(el) => { things.current[id] = el; }} inert={shown !== id || phase === "closing"}>
              <div className={`open-sheet__back ${courier.className}`}><BackLink scroll={false} ref={shown === id ? back : undefined} /></div>
              {id === "bits-and-pieces"
                ? <OpenParcel>{views[id].contents}</OpenParcel>
                : <Notebook {...views[id].book} still={shown === id && phase === "opening"} />}
            </article>
          ))}
          {shown === "about" && (
            <article className="open-sheet open-sheet--about" ref={sheet} inert={phase === "closing"}>
              <div className="face face--about" aria-hidden="true" />
              <div className={`open-sheet__back ${courier.className}`}><BackLink scroll={false} ref={back} /></div>
              <div className={`open-sheet__content ${courier.className}`}>
                {/* Keeps the writing clear of the photo, which stays clipped to the corner */}
                <div className="open-sheet__photo-gap" aria-hidden="true" />
                {views.about.head}
              </div>
            </article>
          )}
        </div>
      </section></div>
    </div>
  );
}
