import Image from "next/image";
import type { CSSProperties } from "react";
import type { ParcelView } from "../desk";
import { courier, marker } from "../paper-fonts";
import { CatDoodle, CoffeeSticker, MateSticker } from "./stickers";

// Where each thing lies on the unfolded paper: x, y and width, in parts of a 1140×740 sheet, or of a
// 360×640 one on phones (see parcel.css). Later items lie over earlier ones.
type Place = [x: number, y: number, w: number];
type Bit = { wide: Place; phone: Place; tilt: number } & (
  | { kind: "stamp"; src: string; alt: string; caption?: string; landscape?: boolean }
  | { kind: "book"; src: string; alt: string }
  | { kind: "sticker"; sticker: "mate" | "coffee" | "cat" }
);

const bits: Bit[] = [
  { kind: "book", src: "/media/about/the-aleph.jpg", alt: "Cover of The Aleph and Other Stories by Jorge Luis Borges", wide: [88, 176, 158], phone: [16, 84, 92], tilt: -4 },
  { kind: "book", src: "/media/about/infinite-jest.png", alt: "Cover of Infinite Jest by David Foster Wallace", wide: [498, 48, 152], phone: [250, 72, 92], tilt: 5 },
  { kind: "stamp", src: "/media/about/balcony-cat.png", alt: "A man holding a tabby and white cat on a sunny balcony", caption: "My boyfriend with my cat", wide: [706, 22, 200], phone: [236, 190, 116], tilt: 4 },
  { kind: "stamp", src: "/media/about/stardew-valley.png", alt: "Stardew Valley title art with a farm and a barn", caption: "My favorite game", landscape: true, wide: [48, 420, 270], phone: [6, 230, 126], tilt: -7 },
  { kind: "stamp", src: "/media/about/me.webp", alt: "Rocío standing in front of a bookshelf", caption: "Me", wide: [276, 168, 216], phone: [116, 92, 120], tilt: 3 },
  { kind: "stamp", src: "/media/about/workspace.jpg", alt: "A desk with a monitor and an office chair by a window", caption: "My workspace", wide: [908, 262, 208], phone: [234, 394, 116], tilt: -5 },
  { kind: "stamp", src: "/media/about/leia.jpg", alt: "Leia, a tabby and white cat, sitting in the sun", caption: "My cat Leia", wide: [500, 338, 212], phone: [118, 336, 112], tilt: -3 },
  { kind: "stamp", src: "/media/about/cactus.png", alt: "A tall cactus under a blue sky with clouds", wide: [734, 404, 184], phone: [8, 396, 104], tilt: 6 },
  { kind: "sticker", sticker: "mate", wide: [348, 506, 140], phone: [140, 516, 74], tilt: -8 },
  { kind: "sticker", sticker: "coffee", wide: [950, 106, 130], phone: [32, 556, 74], tilt: 8 },
  { kind: "sticker", sticker: "cat", wide: [946, 588, 120], phone: [246, 574, 80], tilt: -4 },
];

const STICKERS = { mate: MateSticker, coffee: CoffeeSticker, cat: CatDoodle };

function BitCard({ bit, order }: { bit: Bit; order: number }) {
  const [x, y, w] = bit.wide, [px, py, pw] = bit.phone;
  const style = { "--x": x, "--y": y, "--w": w, "--px": px, "--py": py, "--pw": pw, "--tilt": `${bit.tilt}deg`, "--i": order } as CSSProperties;
  if (bit.kind === "sticker") {
    const Sticker = STICKERS[bit.sticker];
    return <div className="bit bit--sticker" style={style} aria-hidden="true"><Sticker /></div>;
  }
  const image = <Image src={bit.src} alt={bit.alt} width={540} height={720} sizes="(max-width: 700px) 150px, 270px" loading="eager" />;
  return (
    <figure className={`bit bit--${bit.kind}${bit.kind === "stamp" && bit.landscape ? " bit--landscape" : ""}`} style={style}>
      {bit.kind === "book"
        ? <div className="about-book">{image}</div>
        : <div className="about-stamp__paper">{image}{bit.caption && <figcaption>{bit.caption}</figcaption>}</div>}
    </figure>
  );
}

export const Bits = () => bits.map((bit, i) => <BitCard key={i} bit={bit} order={i} />);

export const bitsView: ParcelView = {
  contents: (
    <div className={`bits ${courier.className}`}>
      <h1 className={`bits__title ${marker.className}`}>Bits and pieces</h1>
      <Bits />
    </div>
  ),
};
