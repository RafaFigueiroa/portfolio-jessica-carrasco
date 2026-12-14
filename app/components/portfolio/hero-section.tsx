import Image from "next/image";
import type { Ref } from "react";
import type { Language } from "../copy";
import { copy } from "../copy";
import { defaultHeroImage, heroImage } from "../hero-image";

export default function HeroSection({ sectionRef, progress, language }: { sectionRef: Ref<HTMLElement>; progress: number; language: Language }) {
  const text = copy[language];
  const revealProgress = Math.max(0, Math.min(1, progress / 0.7));
  const reveal = Math.max(0, Math.min(1, (revealProgress - 0.4) / 0.6));
  const backgroundImage = heroImage || defaultHeroImage;
  return (
    <section id="home" ref={sectionRef} className="relative h-[285svh] bg-white">
      <div className="sticky top-6 mx-6 grid h-[calc(100svh-48px)] min-h-[480px] place-items-center overflow-hidden rounded-[24px] text-center">
        <Image src={backgroundImage} alt="" fill priority className="object-cover object-[center_42%]" style={{ opacity: 1 - revealProgress, transform: `scale(${1.03 - revealProgress * 0.03})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#17131b20] to-[#17131b55]" style={{ opacity: 1 - revealProgress }} />
        <div className="relative z-10 flex w-[min(calc(100%-32px),1500px)] flex-col items-center justify-center px-4">
          <p className="mb-6 text-[clamp(9px,1vw,12px)] font-medium uppercase tracking-[.2em]" style={{ opacity: reveal, color: revealProgress > .35 ? "#211e1e" : "#fff" }}>{text.visualArtist}</p>
          <h1 className="relative top-[clamp(24px,4vh,48px)] grid justify-items-center whitespace-nowrap px-[.12em] text-center font-[var(--font-hero)] text-[clamp(44px,9vw,150px)] font-normal leading-[1.15] tracking-normal">
            <span className="col-start-1 row-start-1 text-white title-write" style={{ opacity: 1 - revealProgress }}>Jessica Carrasco</span>
            <span className="photo-text col-start-1 row-start-1 title-write" style={{ opacity: revealProgress, backgroundImage: `url("${backgroundImage}")` }}>Jessica Carrasco</span>
          </h1>
          <p className="mt-6 text-[clamp(16px,1.5vw,21px)] leading-relaxed" style={{ opacity: reveal, color: revealProgress > .35 ? "#211e1e" : "#fff" }}>{text.intro}</p>
          <span className="mt-[clamp(42px,7vh,80px)] flex flex-col items-center gap-3 text-[11px] tracking-[.18em]" style={{ opacity: reveal, color: revealProgress > .35 ? "#211e1e" : "#fff" }}>{text.scroll}<i className="h-10 w-px bg-current opacity-60" /></span>
        </div>
      </div>
    </section>
  );
}
