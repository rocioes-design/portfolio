"use client";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { MediaCarousel, type CarouselMedia } from "../../components/ui/media-carousel";
import { ProjectWindow, type ProjectWindowData } from "../../components/ui/project-window";
import { ScribbleText } from "../../components/ui/scribble-text";
import { courier, prata } from "../paper-fonts";
import { SketchWindow, type Sketch } from "../sketches/sketch-window";
import { Cover, type Leather } from "./cover";
import "./notebook.css";

// One page: a gallery (`media`) or a live `sketch`, with a description and a link.
// An entry with `window` opens in a project window ("View project") instead of linking out.
export type Entry = {
  title: string;
  description: string;
  link?: { href: string; label: string; external?: boolean };
  media?: CarouselMedia[];
  aspectRatio?: string;
  sketch?: Sketch;
  hidden?: boolean;
  window?: ProjectWindowData;
};
export type NotebookData = { title: string; leather: Leather; grid?: boolean; intro: string; entries: Entry[] };

// A page turn is a page transition (300–400ms); several at once follow each other closely
const TURN = 400, STAGGER = 60;
const SINGLE = "(max-width: 900px)"; // one page at a time (see notebook.css)
const spreadOf = (page: number) => Math.floor(page / 2);

// Work and Sketches: a ring binder with one entry per page. Every leaf is one sheet with a front and a
// back, and turning it rotates the sheet around the rings. Small screens show one page of the same
// binder at a time and slide across to the other. While --lid goes from 0 to 1 the left half folds over
// the right one and the binder is shut (see desk.tsx, which carries it to and from the pile).
// `still` means it is on its way in: videos and live sketches wait until it has landed.
export function Notebook({ title, leather, grid, intro, entries: projects, still }: NotebookData & { still: boolean }) {
  const pages = projects.length + 1; // the first page holds the introduction and the contents
  const spreads = Math.ceil(pages / 2);
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null);
  const spread = spreadOf(page);

  // The page number is kept in the address, so coming back from a case study opens the same page
  useEffect(() => {
    const read = () => {
      const saved = Number(window.location.hash.match(/^#page-(\d+)$/)?.[1]) - 1;
      if (saved > 0 && saved < pages) setPage(saved);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pages]);

  useEffect(() => {
    if (!turn) return;
    const id = setTimeout(() => setTurn(null), TURN + STAGGER * Math.abs(turn.to - turn.from));
    return () => clearTimeout(id);
  }, [turn]);

  // A button on a page goes out of sight with it; the new page takes over the focus
  const root = useRef<HTMLDivElement>(null);
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    root.current?.querySelector<HTMLElement>(`[data-page="${page}"]`)?.focus({ preventScroll: true });
  }, [page]);

  const open = (to: number) => {
    if (to === page || to < 0 || to >= pages) return;
    follow.current = !!document.activeElement?.closest(".notebook__leaf, .notebook__page");
    if (spreadOf(to) !== spread) setTurn({ from: spread, to: spreadOf(to) });
    setPage(to);
    window.history.replaceState(null, "", to ? `#page-${to + 1}` : window.location.pathname);
  };
  const step = (by: 1 | -1) => open(window.matchMedia(SINGLE).matches ? page + by : (spread + by) * 2);

  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.target as Element).closest("dialog, video") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent) => {
    const free = e.touches.length === 1 && !(e.target as Element).closest(".media-carousel, dialog");
    touch.current = free ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const between = (n: number) => !!turn && n >= Math.min(turn.from, turn.to) && n <= Math.max(turn.from, turn.to);

  const face = (n: number, side: "front" | "back" | "still"): ReactNode => {
    const here = spreadOf(n) === spread;
    const project = projects[n - 1];
    return (
      <div className={`notebook__page notebook__page--${n % 2 ? "right" : "left"} notebook__page--${side}`} key={n}>
        {/* Focus can reach the page that is off screen on a phone, so the binder follows it there */}
        <div className={`notebook__content ${courier.className}`} data-page={n} tabIndex={-1} inert={!here || undefined} onFocus={() => here && n !== page && window.matchMedia(SINGLE).matches && setPage(n)}>
          {n === 0 ? (
            <>
              <h1 className={`notebook__title ${prata.className}`}>{title}</h1>
              <p className="notebook__intro">{intro}</p>
              <nav aria-label="Contents"><ol className="notebook__contents" data-long={projects.length > 8 || undefined}>
                {projects.map((entry, i) => (
                  <li key={entry.title}><button type="button" onClick={() => open(i + 1)}>
                    <span>{entry.title}</span><i aria-hidden="true" /><span><span className="notebook__sr">page </span>{i + 2}</span>
                  </button></li>
                ))}
              </ol></nav>
            </>
          ) : project && <EntryPage entry={project} current={here && !turn && !still} live={!still && spreadOf(n) === (turn ? turn.from : spread)} near={Math.abs(spreadOf(n) - spread) <= 1 || between(spreadOf(n))} />}
        </div>
        <span className={`notebook__number ${courier.className}`} aria-hidden="true">{n < pages ? n + 1 : ""}</span>
        {side !== "still" && <span className="notebook__shade" aria-hidden="true" />}
      </div>
    );
  };

  const tab = (i: number, side: "front" | "back") => {
    const turned = i < spread;
    const names = [projects[i * 2 - 1]?.title ?? "Contents", projects[i * 2]?.title].filter(Boolean).join(" and ");
    return (
      <button type="button" className={`notebook__tab notebook__tab--${side} ${courier.className}`} onClick={() => open(i * 2)} aria-label={`Go to ${names}`} aria-current={i === spread || undefined} inert={turned !== (side === "back") || undefined}>
        {i + 1}
      </button>
    );
  };

  return (
    <div className="notebook" ref={root} data-leather={leather} data-grid={grid || undefined} data-side={page % 2 ? "right" : "left"} data-turning={!!turn || undefined} onKeyDown={onKeyDown} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ "--tabs": Math.max(5, spreads) } as CSSProperties}>
      <div className="notebook__binder">
        <div className="notebook__cover notebook__cover--left" aria-hidden="true" />
        <div className="notebook__cover notebook__cover--right" aria-hidden="true" />
        <div className="notebook__stack notebook__stack--left" aria-hidden="true" />
        <div className="notebook__stack notebook__stack--right" aria-hidden="true" />
        {face(0, "still")}
        {Array.from({ length: spreads }, (_, i) => {
          const turned = i < spread;
          const turning = !!turn && i >= Math.min(turn.from, turn.to) && i < Math.max(turn.from, turn.to);
          const order = turning ? (turn.to > turn.from ? i - turn.from : turn.from - 1 - i) : 0;
          return (
            <div className="notebook__leaf" key={i} data-turned={turned || undefined} data-turning={turning || undefined} data-top={i === spread || undefined} data-last={i === spreads - 1 || undefined}
              style={{ zIndex: turned ? i + 1 : spreads - i, "--tab": i, "--delay": `${order * STAGGER}ms` } as CSSProperties}>
              {tab(i, "front")}
              {tab(i, "back")}
              {face(i * 2 + 1, "front")}
              {i < spreads - 1 && face(i * 2 + 2, "back")}
            </div>
          );
        })}
        <div className="notebook__spine" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
        <Cover className="notebook__lid" title={title} leather={leather} />
      </div>
      <div className={`notebook__turn ${courier.className}`}>
        <button type="button" onClick={() => step(-1)} disabled={page === 0} aria-label="Previous page">
          <svg viewBox="0 0 26 18" aria-hidden="true"><path d="M24 9.6C17 7.8 10 8.2 2.4 9.2M9 2.4C7.4 5.4 5.2 7.8 2.2 9.2c3 1 5.6 3 7.4 6" /></svg>
          Previous
        </button>
        <NextButton page={page} pages={pages} onClick={() => step(1)} />
      </div>
      <p className="notebook__sr" aria-live="polite">{page === 0 ? "Contents" : `Page ${page + 1} of ${pages}: ${projects[page - 1].title}`}</p>
    </div>
  );
}

// On a wide screen the last spread is the end; on a small one, the last page is
function NextButton({ page, pages, onClick }: { page: number; pages: number; onClick: () => void }) {
  return (
    <button type="button" className="notebook__next" onClick={onClick} disabled={page === pages - 1} data-last-spread={spreadOf(page) === spreadOf(pages - 1) || undefined} aria-label="Next page">
      Next
      <svg viewBox="0 0 26 18" aria-hidden="true"><path d="M2 9.6C9 7.8 16 8.2 23.6 9.2M17 2.4c1.6 3 3.8 5.4 6.8 6.8-3 1-5.6 3-7.4 6" /></svg>
    </button>
  );
}

// Far pages wait with an empty frame, so opening the notebook doesn't load everything at once
function EntryPage({ entry: project, current, live, near }: { entry: Entry; current: boolean; live: boolean; near: boolean }) {
  const { title, description, link, media, sketch, aspectRatio } = project;
  const [windowOpen, setWindowOpen] = useState(false);
  const [start, setStart] = useState(0);
  const openAt = (i: number) => { setStart(i); setWindowOpen(true); };
  return (
    <section className="notebook__project" aria-label={title}>
      <h2>{title}</h2>
      <div className="notebook__preview">
        {sketch && <SketchWindow sketch={sketch} live={live} />}
        {media && near && <MediaCarousel media={media} label={`${title} gallery`} aspectRatio={aspectRatio} idle={!current} onSelect={project.window && openAt} />}
      </div>
      <p>{description}</p>
      {link && (
        <a href={link.href} aria-label={`${link.label}: ${title}`} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}>
          <ScribbleText>{link.label}</ScribbleText> <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.window && <>
        <button type="button" className="notebook__open" onClick={() => openAt(0)} aria-haspopup="dialog" aria-label={`View project: ${title}`}>
          <ScribbleText>View project</ScribbleText> <span aria-hidden="true">↗</span>
        </button>
        <ProjectWindow project={project.window} open={windowOpen} start={start} onClose={() => setWindowOpen(false)} />
      </>}
    </section>
  );
}
