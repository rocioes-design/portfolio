import type { Metadata } from "next";
import { MagicCursor } from "../components/ui/magic-cursor";
import { MotionProvider } from "../components/ui/motion-provider";
import { SiteAnalytics } from "../components/ui/site-analytics";
import { courier, oranienbaum, prata } from "./paper-fonts";
import "./globals.css";
import "./framer-home.css";

export const metadata: Metadata = {
  title: "Rocío Espinosa — Product Designer",
  description: "Portfolio of Rocío Espinosa, a designer building interfaces, experiences and systems in Buenos Aires.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${prata.variable} ${oranienbaum.variable} ${courier.variable}`}><body><MotionProvider>{children}</MotionProvider><MagicCursor /><SiteAnalytics /></body></html>;
}
