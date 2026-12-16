import Link from "next/link";
import type { Ref } from "react";

// The way back to the pile: a drawn arrow on a tab of paper (.open-sheet__back in desk.css). On the desk the
// page must not jump while a paper goes back, so it passes scroll={false}.
export function BackLink({ ref, scroll }: { ref?: Ref<HTMLAnchorElement>; scroll?: boolean }) {
  return (
    <Link ref={ref} href="/" scroll={scroll}>
      <svg viewBox="0 0 26 18" aria-hidden="true"><path d="M24 9.6C17 7.8 10 8.2 2.4 9.2M9 2.4C7.4 5.4 5.2 7.8 2.2 9.2c3 1 5.6 3 7.4 6" /></svg>
      <span>Back</span>
    </Link>
  );
}
