import Image from "next/image";
import type { PaperView } from "../desk";
import { prata } from "../paper-fonts";

// The ruled page from the pile, opening with an illuminated initial (made with INITIĀLIS)
export const aboutView: PaperView = {
  head: (
    <>
      <h1 className={`open-sheet__title ${prata.className}`}>About me</h1>
      <p className="about-sheet__meta"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.6 5-8.5a5 5 0 0 0-10 0C3 10.4 8 15 8 15Z" /><circle cx="8" cy="6.5" r="1.8" /></svg>Buenos Aires, Argentina</p>
      <div className="about-sheet__text">
      <p><Image className="about-sheet__initial" src="/media/about/initial-i.png" alt="I" width={600} height={600} sizes="(max-width: 700px) 72px, 108px" loading="eager" />’m focused on practical, user-centered interfaces. I started learning front-end (HTML, CSS and a bit of JavaScript), which helps me design with implementation and handoff in mind. Over time I moved into product design and Figma, where I can iterate fast and solve interaction problems clearly—auto-layout and components are my favorite tools for that.</p>
      <p>I’ve spent 4+ years designing web and mobile products, most recently at Napsis, where I redesigned the navigation for 10,000+ users and built the design system the team ships with. Before that I designed event invitations and RSVPs at Janos Eventos, client products at KonstantKreative, and a lot of freelance work in between.</p>
      </div>
    </>
  ),
};
