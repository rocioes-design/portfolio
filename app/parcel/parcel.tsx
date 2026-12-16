import Image from "next/image";
import { useId, type ReactNode } from "react";
import { courier, marker } from "../paper-fonts";
import "./parcel.css";

// What is on the front of the parcel. Drawn in units of the parcel's width, so the small one in the
// pile and the large one that opens are the same picture.
function Front() {
  const ring = useId();
  return (
    <div className="parcel__front">
      <svg className="parcel__folds parcel__folds--tl" viewBox="0 0 60 40"><path d="M2 27C14 20 26 11 45 5M5 16l17 1M9 30C16 22 24 17 31 14" /></svg>
      <svg className="parcel__folds parcel__folds--tr" viewBox="0 0 60 40"><path d="M2 27C14 20 26 11 45 5M9 30C16 22 24 17 31 14" /></svg>
      <svg className="parcel__folds parcel__folds--bl" viewBox="0 0 60 40"><path d="M2 27C14 20 26 11 45 5M5 16l17 1" /></svg>
      <svg className="parcel__folds parcel__folds--br" viewBox="0 0 60 40"><path d="M2 27C14 20 26 11 45 5M5 16l17 1M9 30C16 22 24 17 31 14" /></svg>
      <span className={`parcel__title ${marker.className}`}>Bits and pieces</span>
      <span className="parcel__stamp"><span className="parcel__stamp-paper"><Image src="/media/home/swallow.webp" alt="" width={300} height={333} sizes="120px" /></span></span>
      <svg className={`parcel__postmark ${courier.className}`} viewBox="0 0 250 150">
        <path d="M4 14c22-11 43-11 65 0s43 11 65 0 34-9 46-5M4 28c22-11 43-11 65 0s43 11 65 0 30-8 40-6M4 42c22-11 43-11 65 0s43 11 65 0 24-8 32-7M4 56c22-11 43-11 65 0s43 11 65 0 18-7 24-7" />
        <circle cx="194" cy="92" r="50" /><circle cx="194" cy="92" r="30" />
        <path d="M194 75v34M177 92h34M182 80l24 24M206 80l-24 24" />
        <path id={ring} d="M194 127a35 35 0 1 1 .1 0" stroke="none" />
        <text><textPath href={`#${ring}`}>BUENOS AIRES · ARGENTINA ·</textPath></text>
      </svg>
    </div>
  );
}

function Twine() {
  return (
    <div className="parcel__twine">
      <i className="parcel__run parcel__run--left" /><i className="parcel__run parcel__run--right" />
      <i className="parcel__run parcel__run--top" /><i className="parcel__run parcel__run--bottom" />
      <img className="parcel__bow" src="/media/home/parcel/bow.svg" alt="" />
    </div>
  );
}

// The parcel as it lies in the pile
export function Parcel() {
  return <div className="parcel" aria-hidden="true"><Front /><Twine /></div>;
}

// The same parcel in front, and the sheet it is wrapped in. The sheet is twice as wide and twice as high:
// its top and bottom flaps fold over the middle first, then the two side ones, which meet under the
// twine. --lid goes from 1 (wrapped) to 0 (flat on the desk); see parcel.css.
export function OpenParcel({ children }: { children: ReactNode }) {
  return (
    <div className="unwrap">
      <div className="unwrap__middle" aria-hidden="true" />
      <div className="unwrap__flap unwrap__flap--top" aria-hidden="true"><i /><i /></div>
      <div className="unwrap__flap unwrap__flap--bottom" aria-hidden="true"><i /><i /></div>
      {children}
      <div className="parcel" aria-hidden="true">
        <div className="parcel__side parcel__side--left"><i /><div><Front /></div></div>
        <div className="parcel__side parcel__side--right"><i /><div><Front /></div></div>
        <Twine />
      </div>
    </div>
  );
}
