// A wire paperclip, in gold or silver. The wire's gradient runs across it, so each leg
// catches the light differently, like bent metal.
const WIRE = "M27 46V96a6 6 0 0 1-12 0V27a10 10 0 0 1 20 0v73a13 13 0 0 1-26 0V40";
const METALS = {
  gold: ["#8f5f10", "#e7bd52", "#fff4c7", "#e0ae3c", "#a9771b", "#f2d273"],
  silver: ["#6f6e6b", "#c9c8c4", "#fafaf8", "#b4b3af", "#7d7c78", "#dddcd8"],
};
const STOPS = [0, 0.22, 0.42, 0.58, 0.8, 1];

export function Paperclip({ metal = "gold" }: { metal?: keyof typeof METALS }) {
  return (
    <svg className="paperclip" viewBox="5 13 34 106" aria-hidden="true">
      <defs>
        <linearGradient id={`clip-${metal}`} gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="38" y2="0">
          {STOPS.map((offset, i) => <stop key={offset} offset={offset} stopColor={METALS[metal][i]} />)}
        </linearGradient>
      </defs>
      <path d={WIRE} fill="none" stroke={`url(#clip-${metal})`} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d={WIRE} fill="none" stroke="#fffdf4" strokeOpacity=".65" strokeWidth=".9" strokeLinecap="round" transform="translate(-.7 0)" />
    </svg>
  );
}
