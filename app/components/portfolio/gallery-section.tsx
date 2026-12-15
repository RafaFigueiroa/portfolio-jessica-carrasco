"use client";

import Image from "next/image";
import { CSSProperties, Ref, memo, useCallback, useEffect, useState } from "react";
import { copy, Language } from "../copy";
import { galleryItems, GalleryItem } from "../gallery-data";
import ImageViewer from "./image-viewer";
import SectionCurve from "./section-curve";
import WritingTitle from "./writing-title";

function RollingColumn({ items, language, reverse = false, delay = "0s", onSelect, srcForItem = (item) => item.src }: { items: GalleryItem[]; language: Language; reverse?: boolean; delay?: string; onSelect?: (item: GalleryItem) => void; srcForItem?: (item: GalleryItem) => string }) {
  return <div className="gallery-fade h-full overflow-hidden"><div className={reverse ? "gallery-roll gallery-roll-reverse" : "gallery-roll"} style={{ "--delay": delay, animationDuration: `${(reverse ? 56 : 48) * items.length / 3}s` } as CSSProperties}>
    {[...items, ...items].map((item, index) => <figure className="group relative h-[clamp(210px,27vw,360px)] shrink-0 overflow-hidden rounded-[12px] bg-[#ddd2e6]" key={`${item.id}-${index}`} aria-hidden={index >= items.length}>
      {onSelect ? <button type="button" disabled={index >= items.length} aria-label={`${item.title[language]}, ${language === "en" ? "view image" : language === "es" ? "ver imagen" : "ver imagem"}`} onClick={() => onSelect(item)} className="absolute inset-0 cursor-zoom-in border-0 bg-transparent p-0 text-left">
        <Image src={srcForItem(item)} alt={index < items.length ? item.title[language] : ""} fill sizes="25vw" className="object-cover saturate-[.86] transition duration-500 group-hover:scale-[1.025] group-hover:saturate-100" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241123cc] to-transparent px-3 pb-3 pt-10 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100">{item.title[language]}</span>
      </button> : <div className="absolute inset-0">
        <Image src={srcForItem(item)} alt={index < items.length ? item.title[language] : ""} fill sizes="25vw" className="object-cover saturate-[.86] transition duration-500 group-hover:scale-[1.025] group-hover:saturate-100" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241123cc] to-transparent px-3 pb-3 pt-10 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100">{item.title[language]}</span>
      </div>}
    </figure>)}
  </div></div>;
}

export function GalleryColumns({ items, language, onSelect, srcForItem }: { items: GalleryItem[]; language: Language; onSelect?: (item: GalleryItem) => void; srcForItem?: (item: GalleryItem) => string }) {
  const arts = items.filter((item) => item.kind === "art");
  const illustrations = items.filter((item) => item.kind === "illustration");
  const columns = [arts.filter((_, i) => i % 2 === 0), illustrations.filter((_, i) => i % 2 === 0), arts.filter((_, i) => i % 2 === 1), illustrations.filter((_, i) => i % 2 === 1)];
  return <div className="col-span-4 grid min-h-0 grid-cols-4 gap-2 p-0 max-lg:col-span-2 max-lg:grid-cols-2 max-sm:col-span-2 max-sm:grid-cols-2">
    <RollingColumn items={columns[0]} language={language} onSelect={onSelect} srcForItem={srcForItem} />
    <RollingColumn items={columns[1]} language={language} reverse delay="-7s" onSelect={onSelect} srcForItem={srcForItem} />
    <RollingColumn items={columns[2]} language={language} delay="-13s" onSelect={onSelect} srcForItem={srcForItem} />
    <RollingColumn items={columns[3]} language={language} reverse delay="-19s" onSelect={onSelect} srcForItem={srcForItem} />
  </div>;
}

function GallerySection({ backgroundColor, textColor, copyColor, language, sectionRef }: { backgroundColor: string; textColor: string; copyColor: string; language: Language; sectionRef: Ref<HTMLElement> }) {
  const text = copy[language];
  const displayItems = galleryItems.filter((item) => item.kind === "art" || item.kind === "illustration");
  const [expanded, setExpanded] = useState(false);
  const [activeKind, setActiveKind] = useState<"art" | "illustration">("art");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const activeItems = displayItems.filter((item) => item.kind === activeKind);
  const selectedItem = selectedIndex === null ? null : activeItems[selectedIndex];
  const closeViewer = useCallback(() => setSelectedIndex(null), []);
  const previousImage = useCallback(() => setSelectedIndex((current) => current === null ? null : (current - 1 + activeItems.length) % activeItems.length), [activeItems.length]);
  const nextImage = useCallback(() => setSelectedIndex((current) => current === null ? null : (current + 1) % activeItems.length), [activeItems.length]);
  const selectImage = useCallback((item: GalleryItem) => { setActiveKind(item.kind === "illustration" ? "illustration" : "art"); setExpanded(false); const group = displayItems.filter((entry) => entry.kind === item.kind); setSelectedIndex(group.findIndex((entry) => entry.id === item.id)); }, [displayItems]);
  const chooseKind = (kind: "art" | "illustration") => setActiveKind(kind);

  useEffect(() => {
    if (!expanded) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setExpanded(false);
    window.addEventListener("keydown", close);
    document.body.classList.add("overflow-hidden");
    return () => { window.removeEventListener("keydown", close); document.body.classList.remove("overflow-hidden"); };
  }, [expanded]);

  return <section id="gallery" ref={sectionRef} className="relative isolate scroll-mt-20 overflow-hidden px-[clamp(24px,6vw,100px)] py-[88px]" style={{ backgroundColor }}>
    <SectionCurve edge="bottom" fill="#f5f0f6" />
    <div className="relative left-1/2 z-10 grid h-[min(82vw,980px)] min-h-[680px] w-screen -translate-x-1/2 grid-cols-[35%_16.25%_16.25%_16.25%_16.25%] gap-2 overflow-hidden py-2 pl-2 pr-[clamp(24px,4vw,64px)] max-lg:grid-cols-[35%_32.5%_32.5%] max-sm:left-0 max-sm:h-[620px] max-sm:min-h-0 max-sm:w-full max-sm:translate-x-0 max-sm:grid-cols-2 max-sm:gap-2 max-sm:pr-5" style={{ backgroundColor }}>
      <div className="flex flex-col justify-center rounded-[12px] p-[clamp(22px,4vw,58px)] max-sm:col-span-2 max-sm:min-h-[210px] max-sm:p-6" style={{ color: textColor }}>
        <WritingTitle className="text-[clamp(42px,5.8vw,82px)] font-normal leading-none tracking-[-.055em]" style={{ color: textColor }}>{text.gallery}</WritingTitle>
        <p className="mb-8 mt-6 text-base" style={{ color: copyColor }}>{text.galleryDescription}</p>
        <button className="w-fit border-b py-2 text-[10px] font-medium uppercase" style={{ borderColor: copyColor, color: textColor }} onClick={() => setExpanded(true)}>{text.viewGallery} ↗</button>
      </div>
      <GalleryColumns items={displayItems} language={language} onSelect={selectImage} />
    </div>
    {expanded && <div className="fixed inset-0 z-50 overflow-auto px-[clamp(24px,4vw,68px)] pb-16 pt-6 max-sm:px-3" style={{ backgroundColor, color: textColor }} role="dialog" aria-modal="true" aria-label={text.viewGallery}>
      <div className="mb-[clamp(70px,12vh,150px)] flex items-center justify-between text-[10px] font-medium"><span>Jessica Carrasco</span><button className="uppercase" onClick={() => setExpanded(false)}>{text.close} ×</button></div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label={text.viewGallery}>
        {(["art", "illustration"] as const).map((kind) => <button key={kind} id={`gallery-filter-${kind}`} data-gallery-filter={kind} type="button" role="tab" aria-selected={activeKind === kind} aria-controls="gallery-dialog-content" tabIndex={activeKind === kind ? 0 : -1} onClick={() => chooseKind(kind)} onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home" && event.key !== "End") return;
          event.preventDefault();
          const next = event.key === "Home" ? "art" : event.key === "End" ? "illustration" : activeKind === "art" ? "illustration" : "art";
          chooseKind(next);
          document.querySelector<HTMLButtonElement>(`[data-gallery-filter="${next}"]`)?.focus();
        }} className={`rounded-full px-4 py-2 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${activeKind === kind ? "bg-[#55052d] text-white" : "border border-current bg-transparent"}`}>{kind === "art" ? text.galleryArts : text.galleryIllustrations}<span className="ml-2 opacity-70">{displayItems.filter((item) => item.kind === kind).length}</span></button>)}
      </div>
      <div id="gallery-dialog-content" role="tabpanel" aria-labelledby={`gallery-filter-${activeKind}`} className="grid grid-cols-4 gap-0.5 max-sm:grid-cols-2">{activeItems.map((item, index) => <figure className="group relative aspect-[1.18] overflow-hidden rounded-[12px] bg-[#f3eff7] max-sm:aspect-square" key={item.id}>
        <button type="button" className="absolute inset-0 cursor-zoom-in border-0 bg-transparent p-0 text-left" aria-label={`${item.title[language]}, ${language === "en" ? "view image" : language === "es" ? "ver imagen" : "ver imagem"}`} onClick={() => selectImage(item)}>
          <Image src={item.src} alt={item.title[language]} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover saturate-[.88] transition duration-500 group-hover:scale-[1.025] group-hover:saturate-100" />
          <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#241123c9] to-transparent px-3 pb-3 pt-8 text-xs font-medium text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100"><small className="mb-1 block text-[8px]">{String(index + 1).padStart(2, "0")}</small>{item.title[language]}</span>
        </button>
      </figure>)}</div>
    </div>}
    {selectedItem && <ImageViewer src={selectedItem.src} alt={selectedItem.title[language]} title={selectedItem.title[language]} description={selectedItem.description?.[language]} closeLabel={text.close} previousLabel={text.imagePrevious} nextLabel={text.imageNext} hasMultipleImages={activeItems.length > 1} onClose={closeViewer} onPrevious={previousImage} onNext={nextImage} />}
  </section>;
}

export default memo(GallerySection);
