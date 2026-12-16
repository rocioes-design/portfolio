"use client";
import { useEffect, useRef, useState } from "react";
import { VideoToggle } from "./video-toggle";
import "./media-carousel.css";

export type CarouselMedia = { type: "image" | "video"; src: string; alt: string };

// Swipeable, snap-scrolling carousel. Videos play only while they are on screen,
// and not at all (controls instead) for visitors who prefer reduced motion.
// `aspectRatio` (e.g. "1916 / 898") overrides the default 16:10 frame to fit unusually shaped media.
// `idle` keeps the videos still while the carousel is covered by something else.
// With `onSelect`, each slide is a button (e.g. to open the project in a window at that slide).
export function MediaCarousel({ media, label, aspectRatio, onSelect, selectLabel = "View project", idle = false }: {
  media: CarouselMedia[]; label: string; aspectRatio?: string; onSelect?: (index: number) => void; selectLabel?: string; idle?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false); // read by the observer, which outlives each render

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => setIndex(Math.round(track.scrollLeft / track.clientWidth));
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion || idle) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => {
        const video = target as HTMLVideoElement;
        if (isIntersecting && !pausedRef.current) video.play().catch(() => {});
        else video.pause();
      }),
      { threshold: 0.6 },
    );
    track.querySelectorAll("video").forEach((video) => observer.observe(video));
    return () => { observer.disconnect(); track.querySelectorAll("video").forEach((video) => video.pause()); };
  }, [reducedMotion, idle]);

  const togglePaused = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    const track = trackRef.current;
    if (next) track?.querySelectorAll("video").forEach((video) => video.pause());
    else track?.children[index]?.querySelector("video")?.play().catch(() => {});
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: i * track.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="media-carousel" role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="media-carousel__track" ref={trackRef}>
        {media.map((item, i) => (
          <div className="media-carousel__slide" key={item.src} style={aspectRatio ? { aspectRatio } : undefined} aria-roledescription="slide" aria-label={`${i + 1} of ${media.length}`}>
            {item.type === "video"
              ? <video src={item.src} aria-label={item.alt} muted loop playsInline preload="metadata" controls={reducedMotion && !onSelect} />
              : <img src={item.src} alt={item.alt} loading="lazy" />}
            {onSelect && (
              <button type="button" className="media-carousel__open" onClick={() => onSelect(i)} aria-label={`${selectLabel}: ${item.alt}`}>
                <span className="media-carousel__hint" aria-hidden="true">{selectLabel}</span>
              </button>
            )}
          </div>
        ))}
      </div>
      {media[index]?.type === "video" && !reducedMotion && <VideoToggle paused={paused} onToggle={togglePaused} />}
      {media.length > 1 && <>
        <button className="media-carousel__arrow media-carousel__arrow--prev" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous slide">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <button className="media-carousel__arrow media-carousel__arrow--next" onClick={() => goTo(index + 1)} disabled={index === media.length - 1} aria-label="Next slide">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
        </button>
        <div className="media-carousel__dots">
          {media.map((item, i) => (
            <button key={item.src} className="media-carousel__dot" aria-label={`Go to slide ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      </>}
    </div>
  );
}
