import type { Ref } from "react";
import type { Language } from "../copy";
import Timeline from "../timeline";

export default function AboutSection({ sectionRef, backgroundColor, textColor, language, revealProgress }: { sectionRef: Ref<HTMLElement>; backgroundColor: string; textColor: string; language: Language; revealProgress: number }) {
  return <section id="about" ref={sectionRef} className="scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[88px]" style={{ backgroundColor }}><Timeline revealProgress={revealProgress} textColor={textColor} language={language} /></section>;
}
