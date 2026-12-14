"use client";

import Image from "next/image";
import { CSSProperties, useCallback, useState } from "react";
import type { Language } from "../copy";
import { copy } from "../copy";
import { galleryItems } from "../gallery-data";
import ImageViewer from "./image-viewer";

export default function StudentArtworkSection({ language }: { language: Language }) {
  const text = copy[language];
  const artworks = galleryItems.filter((item) => item.kind === "student");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeViewer = useCallback(() => setSelectedIndex(null), []);
  const previous = useCallback(() => {
    setSelectedIndex((index) => index === null ? null : (index - 1 + artworks.length) % artworks.length);
  }, [artworks.length]);
  const next = useCallback(() => {
    setSelectedIndex((index) => index === null ? null : (index + 1) % artworks.length);
  }, [artworks.length]);
  const selected = selectedIndex === null ? null : artworks[selectedIndex];

  return <section id="student-artwork" className="student-gallery scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="mx-auto max-w-[1360px]">
      <div className="mb-12 flex items-end justify-between gap-8 max-sm:flex-col max-sm:items-start">
        <h2 className="text-[clamp(42px,6vw,82px)] font-normal leading-none tracking-[-.055em] text-[#3a2038]">{text.studentTitle}</h2>
        <p className="max-w-sm text-sm leading-[1.8] text-[#625462]">{text.studentDescription}</p>
      </div>
      {artworks.length ? <div className="student-gallery__rail" role="region" aria-label={text.studentGridLabel} tabIndex={0}>
        {artworks.map((item, index) => {
          const itemTitle = item.title[language].trim();
          const itemDescription = item.description?.[language]?.trim();
          const itemLabel = `${itemTitle || `${text.studentArtworkItemLabel} ${index + 1}`}, ${text.viewGallery}`;
          return <figure className="student-gallery__card" key={item.id}>
            <button type="button" className="student-gallery__image-button" aria-label={itemLabel} onClick={() => setSelectedIndex(index)}>
              <Image src={item.src} alt={itemTitle} fill sizes="(max-width: 760px) 74vw, 24vw" className="object-cover" />
            </button>
            {(itemTitle || itemDescription) && <figcaption className="student-gallery__caption">{itemTitle && <h3>{itemTitle}</h3>}{itemDescription && <p>{itemDescription}</p>}</figcaption>}
          </figure>;
        })}
      </div> : <>
        <div className="student-gallery__grid" aria-label={text.studentGridLabel}>
        {[ ["01", "#d8c8e2", "#8e719f"], ["02", "#ead0c6", "#bb887b"], ["03", "#d4dfd0", "#82977d"], ["04", "#e8dfb9", "#b4a45d"] ].map(([number, wash, ink]) => <div className="student-gallery__slot" key={number} style={{ "--slot-wash": wash, "--slot-ink": ink } as CSSProperties}><span>{number}</span><div className="student-gallery__mark" aria-hidden="true">✳</div><p>{text.studentPlaceholder}</p></div>)}
        </div>
        <p className="mt-5 text-[10px] tracking-[.04em] text-[#756b76]">{text.studentNote}</p>
      </>}
    </div>
    {selected && <ImageViewer src={selected.src} alt={selected.title[language]} title={selected.title[language] || undefined} description={selected.description?.[language]} closeLabel={text.close} previousLabel={text.imagePrevious} nextLabel={text.imageNext} hasMultipleImages={artworks.length > 1} onClose={closeViewer} onPrevious={previous} onNext={next} />}
  </section>;
}
