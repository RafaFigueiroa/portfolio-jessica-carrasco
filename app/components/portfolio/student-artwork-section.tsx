"use client";

import Image from "next/image";
import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "../copy";
import { copy } from "../copy";
import { galleryItems } from "../gallery-data";
import ImageViewer from "./image-viewer";
import WritingTitle from "./writing-title";

const STUDENT_MARQUEE_SPEED = 22;

export default function StudentArtworkSection({ language }: { language: Language }) {
  const text = copy[language];
  const savedArtworks = galleryItems.filter((item) => item.kind === "student");
  // Temporary visual demo cards: duplicates of real student uploads, marked here
  // so they can be removed as a group without changing the CMS records.
  const artworks = [
    ...savedArtworks,
    ...savedArtworks.slice(0, 3).map((item, index) => ({ ...item, id: `${item.id}-demo-${index + 1}`, demo: true as const })),
  ];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const paused = pointerInside || focusInside || userPaused || selectedIndex !== null || reducedMotion;

  const closeViewer = useCallback(() => setSelectedIndex(null), []);
  const previous = useCallback(() => {
    setSelectedIndex((index) => index === null ? null : (index - 1 + artworks.length) % artworks.length);
  }, [artworks.length]);
  const next = useCallback(() => {
    setSelectedIndex((index) => index === null ? null : (index + 1) % artworks.length);
  }, [artworks.length]);
  const selected = selectedIndex === null ? null : artworks[selectedIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);

    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!viewport || !track || !firstSet) return () => media.removeEventListener("change", update);

    let measureFrame = 0;
    const measure = () => {
      const mobile = window.matchMedia("(max-width: 760px)").matches;
      const visibleCards = mobile ? 2 : 4;
      const gap = Number.parseFloat(getComputedStyle(firstSet).columnGap) || (mobile ? 9 : 14);
      const cardWidth = Math.max(120, (viewport.clientWidth - gap * (visibleCards - 1)) / visibleCards);
      viewport.style.setProperty("--student-card-size", `${cardWidth}px`);
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(() => {
        const loopWidth = firstSet.scrollWidth;
        const speed = mobile ? 16 : STUDENT_MARQUEE_SPEED;
        if (loopWidth > 0) track.style.setProperty("--student-marquee-duration", `${loopWidth / speed}s`);
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    window.addEventListener("resize", measure);

    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(measureFrame);
    };
  }, [artworks.length]);

  function manualMove(direction: -1 | 1) {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!viewport || !track || !firstSet) return;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const visibleCards = mobile ? 2 : 4;
    const gap = Number.parseFloat(getComputedStyle(firstSet).columnGap) || (mobile ? 9 : 14);
    const step = (Number.parseFloat(getComputedStyle(viewport).getPropertyValue("--student-card-size")) || 0) + gap;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      viewport.scrollBy({ left: direction * step, behavior: "auto" });
      return;
    }

    const animation = track.getAnimations()[0];
    const duration = (firstSet.scrollWidth / (mobile ? 16 : STUDENT_MARQUEE_SPEED)) * 1000;
    if (!animation || !duration || !step) return;
    animation.pause();
    const currentTime = Number(animation.currentTime ?? 0);
    animation.currentTime = ((currentTime + direction * step / (mobile ? 16 : STUDENT_MARQUEE_SPEED) * 1000) % duration + duration) % duration;
  }

  function keepFocusedCardVisible(event: React.FocusEvent<HTMLButtonElement>) {
    if (reducedMotion) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!viewport || !track || !firstSet) return;
    const viewportBox = viewport.getBoundingClientRect();
    const cardBox = event.currentTarget.getBoundingClientRect();
    const shift = cardBox.left < viewportBox.left ? cardBox.left - viewportBox.left : cardBox.right > viewportBox.right ? cardBox.right - viewportBox.right : 0;
    if (!shift) return;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const duration = (firstSet.scrollWidth / (mobile ? 16 : STUDENT_MARQUEE_SPEED)) * 1000;
    const animation = track.getAnimations()[0];
    if (!animation || !duration) return;
    animation.pause();
    const currentTime = Number(animation.currentTime ?? 0);
    const delta = shift / (mobile ? 16 : STUDENT_MARQUEE_SPEED) * 1000;
    animation.currentTime = ((currentTime + delta) % duration + duration) % duration;
  }

  function artworkCard(item: (typeof artworks)[number], index: number, duplicate = false) {
    const itemTitle = item.title[language].trim();
    const itemDescription = item.description?.[language]?.trim();
    const itemLabel = `${itemTitle || `${text.studentArtworkItemLabel} ${index + 1}`}, ${text.viewGallery}`;
    return <figure className="student-gallery__card" key={`${duplicate ? "loop-" : ""}${item.id}`} data-demo={"demo" in item || undefined} role="listitem">
      {duplicate ? <div className="student-gallery__image-button" aria-hidden="true"><Image src={item.src} alt="" fill sizes="(max-width: 760px) 46vw, 23vw" className="object-cover" /></div> : <button type="button" className="student-gallery__image-button" aria-label={itemLabel} onFocus={keepFocusedCardVisible} onClick={() => setSelectedIndex(index)}>
        <Image src={item.src} alt={itemTitle} fill sizes="(max-width: 760px) 46vw, 23vw" className="object-cover" />
      </button>}
      {(itemTitle || itemDescription) && <figcaption className="student-gallery__caption">{itemTitle && <h3>{itemTitle}</h3>}{itemDescription && <p>{itemDescription}</p>}</figcaption>}
    </figure>;
  }

  return <section id="student-artwork" className="student-gallery scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="mx-auto max-w-[1360px]">
      <div className="mb-12 flex items-end justify-between gap-8 max-sm:flex-col max-sm:items-start">
        <WritingTitle className="text-[clamp(42px,6vw,82px)] font-normal leading-none tracking-[-.055em]" style={{ color: "var(--gallery-ink, #3a2038)" }}>{text.studentTitle}</WritingTitle>
        <p className="max-w-sm text-sm leading-[1.8]" style={{ color: "var(--gallery-copy, #625462)" }}>{text.studentDescription}</p>
      </div>
      {artworks.length ? <div className="student-gallery__marquee" data-paused={paused} data-viewer-open={selectedIndex !== null} onPointerEnter={(event) => { if (event.pointerType === "mouse") setPointerInside(true); }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setPointerInside(false); }} onFocusCapture={() => setFocusInside(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusInside(false); }}>
        <div className="student-gallery__controls" aria-label={text.studentGridLabel}>
          <button type="button" className="student-gallery__control" aria-label={text.studentPrevious} onClick={() => manualMove(-1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5 8 12l7 7" /></svg></button>
          <button type="button" className="student-gallery__control" aria-label={userPaused ? text.studentResume : text.studentPause} aria-pressed={userPaused} onClick={() => setUserPaused((pausedValue) => !pausedValue)}>{userPaused ? "▶" : "Ⅱ"}</button>
          <button type="button" className="student-gallery__control" aria-label={text.studentNext} onClick={() => manualMove(1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
        </div>
        <div ref={viewportRef} className="student-gallery__viewport" role="region" aria-label={text.studentGridLabel}>
          <div ref={trackRef} className="student-gallery__track">
            <div ref={firstSetRef} className="student-gallery__set" role="list">
              {artworks.map((item, index) => artworkCard(item, index))}
            </div>
            <div className="student-gallery__set student-gallery__set--duplicate" role="list" aria-hidden="true" inert>
              {artworks.map((item, index) => artworkCard(item, index, true))}
            </div>
          </div>
        </div>
      </div> : <>
        <div className="student-gallery__grid" aria-label={text.studentGridLabel}>
          {[ ["01", "#d8c8e2", "#8e719f"], ["02", "#ead0c6", "#bb887b"], ["03", "#d4dfd0", "#82977d"], ["04", "#e8dfb9", "#b4a45d"] ].map(([number, wash, ink]) => <div className="student-gallery__slot" key={number} style={{ "--slot-wash": wash, "--slot-ink": ink } as CSSProperties}><span>{number}</span><div className="student-gallery__mark" aria-hidden="true">✳</div><p>{text.studentPlaceholder}</p></div>)}
        </div>
        <p className="mt-5 text-[10px] tracking-[.04em]" style={{ color: "var(--gallery-copy, #756b76)" }}>{text.studentNote}</p>
      </>}
    </div>
    {selected && <ImageViewer src={selected.src} alt={selected.title[language]} title={selected.title[language] || undefined} description={selected.description?.[language]} closeLabel={text.close} previousLabel={text.imagePrevious} nextLabel={text.imageNext} hasMultipleImages={artworks.length > 1} onClose={closeViewer} onPrevious={previous} onNext={next} />}
  </section>;
}
