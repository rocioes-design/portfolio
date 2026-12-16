"use client";

import { useEffect, useRef, useState } from "react";

export type Sketch = {
  file: string; // shown in the title bar, like a file name
  title: string; // accessible name for the window and the embedded page
  href: string; // full-screen version
  embed: { src: string; width: number; height: number }; // the page is drawn at this size, then scaled to fit
  poster: string; // a still, shown until the live sketch has loaded
};

// A desktop-style window with a live, clickable sketch inside, scaled down to the window's width.
// Until it is `live` it shows the still, so a covered or moving page doesn't run anything.
export function SketchWindow({ sketch, live }: { sketch: Sketch; live: boolean }) {
  const body = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / sketch.embed.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [sketch.embed.width]);

  return (
    <article className="sketch-window" aria-label={sketch.title}>
      <header className="sketch-window__bar">
        <span className="sketch-window__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="sketch-window__file">{sketch.file}</span>
        <a className="sketch-window__open" href={sketch.href} target="_blank" rel="noreferrer" aria-label={`Open ${sketch.title} full screen`} title="Open full screen">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
        </a>
      </header>
      <div className="sketch-window__body" ref={body} style={{ height: sketch.embed.height * scale || undefined, aspectRatio: scale ? undefined : `${sketch.embed.width} / ${sketch.embed.height}` }}>
        <img className="sketch-window__poster" src={sketch.poster} alt="" />
        {/* On phones the scaled sketch is too small to use, so a tap opens it full screen instead */}
        <a className="sketch-window__tap" href={sketch.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" />
        {live && scale > 0 && <LiveSketch sketch={sketch} scale={scale} />}
      </div>
    </article>
  );
}

// Fades in over the still once it has loaded
function LiveSketch({ sketch, scale }: { sketch: Sketch; scale: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <iframe
      src={sketch.embed.src}
      title={sketch.title}
      width={sketch.embed.width}
      height={sketch.embed.height}
      onLoad={() => setLoaded(true)}
      style={{ transform: `scale(${scale})`, opacity: loaded ? 1 : 0 }}
    />
  );
}
