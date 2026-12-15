import type { Language } from "../copy";
import { copy } from "../copy";
import PaintNightDeck from "./paint-night-deck";
import SectionCurve from "./section-curve";
import WritingTitle from "./writing-title";

export default function PaintNightSection({ language }: { language: Language }) {
  const text = copy[language];
  return <section id="paint-night" className="paint-night relative scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <SectionCurve edge="top" fill="#f5f0f6" />
    <SectionCurve edge="bottom" fill="#ffffff" />
    <div className="paint-night__inner relative z-10 mx-auto grid max-w-[1360px] grid-cols-[1fr_.85fr] items-center gap-16 max-md:grid-cols-1 max-md:gap-10">
      <div><WritingTitle className="max-w-[720px] text-[clamp(52px,8vw,112px)] font-normal leading-[.92] tracking-[-.06em] text-[#fff8f1]">{text.paintNightSectionTitle}<span className="text-[#e7a9c8]">.</span></WritingTitle><p className="mt-8 max-w-xl text-base leading-[1.85] text-[#eadce5]">{text.paintNightSectionDescription}</p><a className="mt-9 inline-flex border-b border-[#f4dbe9aa] pb-2 text-[10px] font-medium uppercase tracking-[.1em] text-white" href="https://www.jessicacarrasco.com/paint-nights" target="_blank" rel="noreferrer">{text.paintNightSectionLink} ↗</a></div>
      <PaintNightDeck language={language} />
    </div>
  </section>;
}
