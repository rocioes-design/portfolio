import { prata } from "../paper-fonts";
import "./cover.css";

export type Leather = "brown" | "crimson";

// The outside of a closed notebook. It is drawn in units of its own width, so the small one in the pile
// and the large one that opens are the same picture.
export function Cover({ title, leather, className = "" }: { title: string; leather: Leather; className?: string }) {
  return (
    <div className={`book-cover ${className}`} data-leather={leather} aria-hidden="true">
      <div className="book-cover__leather">
        <span className="book-cover__strap" />
        <span className={`book-cover__title ${prata.className}`}>{title}</span>
      </div>
    </div>
  );
}
