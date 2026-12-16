"use client";

// The site's mark: the swallow from the home page, small.
export function Swallow({ className }: { className?: string }) {
  return <img className={className} src="/media/home/swallow-mark.webp" alt="" width={112} height={112} />;
}

const FLIT: Keyframe[] = [
  { transform: "none", easing: "cubic-bezier(.3,.7,.4,1)" },
  { transform: "translate(5px, -5px) rotate(-12deg)", offset: 0.45, easing: "cubic-bezier(.4,0,.3,1)" },
  { transform: "none" },
];

// Darts up and glides back each time the pointer moves onto it.
// It's a small, occasional delight, so it can run a little longer than regular UI motion.
export function SwallowLogo() {
  return (
    <span
      className="swallow-logo"
      aria-hidden="true"
      onPointerEnter={(e) => {
        const bird = e.currentTarget.firstElementChild!;
        if (bird.getAnimations().length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        bird.animate(FLIT, 560);
      }}
    >
      <Swallow />
    </span>
  );
}
