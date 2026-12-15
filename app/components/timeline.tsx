"use client";

import Image from "next/image";
import { CSSProperties, useCallback, useState } from "react";
import { copy, Language } from "./copy";
import { aboutPaintingIds, defaultAboutPaintings } from "./about-paintings";
import { galleryItems } from "./gallery-data";
import ImageViewer from "./portfolio/image-viewer";
import WritingTitle from "./portfolio/writing-title";

export default function Timeline({ revealProgress, textColor, language }: { revealProgress: number; textColor: string; language: Language }) {
  const text = copy[language];
  const paintings = aboutPaintingIds.map((id, index) => {
    const galleryPainting = galleryItems.find((item) => item.id === id);
    return galleryPainting
      ? { src: galleryPainting.src, alt: galleryPainting.title[language], title: galleryPainting.title[language], description: galleryPainting.description?.[language] }
      : { ...(defaultAboutPaintings.find((painting) => painting.id === id) ?? defaultAboutPaintings[index]), alt: (defaultAboutPaintings.find((painting) => painting.id === id) ?? defaultAboutPaintings[index]).alt[language], title: text.paintings, description: (defaultAboutPaintings.find((painting) => painting.id === id) ?? defaultAboutPaintings[index]).alt[language] };
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPainting = selectedIndex === null ? null : paintings[selectedIndex];
  const closeViewer = useCallback(() => setSelectedIndex(null), []);
  const previousPainting = useCallback(() => setSelectedIndex((current) => current === null ? null : (current - 1 + paintings.length) % paintings.length), [paintings.length]);
  const nextPainting = useCallback(() => setSelectedIndex((current) => current === null ? null : (current + 1) % paintings.length), [paintings.length]);
  const storyStyle = {
    clipPath: `inset(0 ${(1 - revealProgress) * 100}% 0 0)`,
  } as CSSProperties;

  return (
    <div className="about-composition">
      <WritingTitle active={revealProgress > .02} className="about-title" style={{ color: textColor }}>{text.aboutJessica}</WritingTitle>
      <div className="about-paintings" aria-label={text.paintings}>
        {paintings.map((painting, index) => (
          <figure className={`about-painting about-painting--${index + 1}`} key={painting.src}>
            <button type="button" className="about-painting__image cursor-zoom-in" aria-label={`${text.paintings}: ${painting.title}`} onClick={() => setSelectedIndex(index)}>
              <Image src={painting.src} alt={painting.alt} fill sizes="(max-width: 640px) 50vw, 26vw" />
            </button>
          </figure>
        ))}
      </div>
      <p className="about-story" style={{ ...storyStyle, color: textColor }}>{text.story}</p>
      {selectedPainting && <ImageViewer src={selectedPainting.src} alt={selectedPainting.alt} title={selectedPainting.title} description={selectedPainting.description} closeLabel={text.close} previousLabel={text.imagePrevious} nextLabel={text.imageNext} hasMultipleImages={paintings.length > 1} onClose={closeViewer} onPrevious={previousPainting} onNext={nextPainting} />}
    </div>
  );
}
