"use client";

import SectionCurve from "./section-curve";
import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Language } from "../copy";
import { copy } from "../copy";
import { poems as publishedPoems, type Poem } from "../poem-data";
import WritingTitle from "./writing-title";

type PoemsCarouselProps = {
  language: Language;
  items?: Poem[];
  emptyText?: ReactNode;
  imageSource?: (poem: Poem) => string | undefined;
  autoAdvance?: boolean;
};

export function PoemsCarousel({ language, items = publishedPoems, emptyText, imageSource, autoAdvance = true }: PoemsCarouselProps) {
  const text = copy[language];
  const visiblePoems = useMemo(() => items.filter((poem) => poem.image?.trim() && poem.body[language].trim()), [items, language]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvance || reducedMotion || hovered || focused || userPaused || !inView || visiblePoems.length < 2) return;
    const timer = window.setTimeout(() => setActiveIndex((index) => (index + 1) % visiblePoems.length), 22000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoAdvance, focused, hovered, inView, reducedMotion, userPaused, visiblePoems.length]);

  useEffect(() => setActiveIndex((index) => Math.min(index, Math.max(visiblePoems.length - 1, 0))), [visiblePoems.length]);

  const move = (direction: -1 | 1) => {
    setUserPaused(true);
    setActiveIndex((index) => (index + direction + visiblePoems.length) % visiblePoems.length);
  };

  if (!visiblePoems.length) return <p className="poems-section__empty mt-6">{emptyText ?? text.poemsEmpty}</p>;

  const poem = visiblePoems[activeIndex] ?? visiblePoems[0];
  const title = poem.title[language].trim();
  const body = poem.body[language].trim();
  const customImage = imageSource?.(poem) ?? poem.image?.trim() ?? "";

  return <div ref={carouselRef} className="poems-carousel" role="region" aria-roledescription="carousel" aria-label={text.poemCarouselLabel} onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
    <article className="poems-carousel__slide" role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} / ${visiblePoems.length}`} key={poem.id}>
      <div className="poems-carousel__visual">
        {customImage && <Image src={customImage} alt={title || text.poemImageAlt} fill unoptimized sizes="(max-width: 760px) 88vw, 43vw" className="object-contain" />}
      </div>
      <div className="poems-carousel__copy">
        {title && <h3>{title}</h3>}
        <p className="poems-carousel__body">{body}</p>
      </div>
    </article>
    <div className="poems-carousel__controls">
      {visiblePoems.length > 1 && <>
        <button type="button" className="poems-carousel__control" aria-label={text.poemPrevious} onClick={() => move(-1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg></button>
        <span className="poems-carousel__counter" aria-hidden="true">{activeIndex + 1} / {visiblePoems.length}</span>
        <button type="button" className="poems-carousel__control" aria-label={text.poemNext} onClick={() => move(1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
      </>}
      {autoAdvance && visiblePoems.length > 1 && !reducedMotion && <button type="button" className="poems-carousel__toggle" aria-pressed={userPaused} onClick={() => setUserPaused((paused) => !paused)}>{userPaused ? text.poemResume : text.poemPause}</button>}
    </div>
  </div>;
}

export default function PoemsSection({ language }: { language: Language }) {
  const text = copy[language];
  return <section id="poems" className="poems-section relative scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <SectionCurve edge="top" fill="#55052d" />
    <div className="poems-section__inner mx-auto max-w-[1360px]">
      <WritingTitle className="text-[clamp(48px,7vw,94px)] font-normal leading-[.96] tracking-[-.055em]">{text.poemsTitle}</WritingTitle>
      <div className="mt-10"><PoemsCarousel language={language} /></div>
    </div>
  </section>;
}
