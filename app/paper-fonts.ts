import { Courier_Prime, Homemade_Apple, Oranienbaum, Prata } from "next/font/google";

// The site's type, with the system's sans for the interface: Prata for names and titles, Oranienbaum for the main links and project
// names, Courier Prime, a typewriter face, for everything that reads as text, and Homemade Apple for
// what is written by hand on the parcel.
export const prata = Prata({ weight: "400", subsets: ["latin"], variable: "--font-prata" });
export const oranienbaum = Oranienbaum({ weight: "400", subsets: ["latin"], variable: "--font-oranienbaum" });
export const courier = Courier_Prime({ weight: "400", subsets: ["latin"], variable: "--font-courier" });
export const marker = Homemade_Apple({ weight: "400", subsets: ["latin"] });
