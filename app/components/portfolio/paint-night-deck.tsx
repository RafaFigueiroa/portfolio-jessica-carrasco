"use client";

import Image from "next/image";
import { PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { copy, Language } from "../copy";
import { galleryItems } from "../gallery-data";
import ImageViewer from "./image-viewer";

const images = galleryItems.filter((item) => item.kind === "paint-night");
const AUTO_ADVANCE_MS = 5200;
const DRAG_THRESHOLD = 90;
const CLICK_THRESHOLD = 8;

type DragStart = { pointerId: number; x: number; y: number; moved: boolean };
type MoveDirection = "next" | "previous";

export default function PaintNightDeck({ language }: { language: Language }) {
  const text = copy[language];
  const [frontIndex, setFrontIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(null);
  const [enterFromLeft, setEnterFromLeft] = useState(false);
  const dragStart = useRef<DragStart | null>(null);
  const suppressClick = useRef(false);
  const pendingDirection = useRef<MoveDirection | null>(null);
  const swipeTimer = useRef<number | null>(null);

  const finishMove = useCallback(() => {
    const direction = pendingDirection.current;
    if (!direction) return;
    if (swipeTimer.current !== null) window.clearTimeout(swipeTimer.current);
    swipeTimer.current = null;
    pendingDirection.current = null;
    setFrontIndex((current) => (current + (direction === "next" ? 1 : -1) + images.length) % images.length);
    setSwipeDirection(null);
    setEnterFromLeft(direction === "previous" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const move = useCallback((direction: MoveDirection) => {
    if (images.length < 2 || selectedIndex !== null || pendingDirection.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrontIndex((current) => (current + (direction === "next" ? 1 : -1) + images.length) % images.length);
      setEnterFromLeft(false);
      return;
    }
    pendingDirection.current = direction;
    setSwipeDirection(direction === "next" ? "left" : "right");
    swipeTimer.current = window.setTimeout(finishMove, 700);
  }, [finishMove, selectedIndex]);

  const advance = useCallback(() => move("next"), [move]);
  const retreat = useCallback(() => move("previous"), [move]);

  useEffect(() => () => {
    if (swipeTimer.current !== null) window.clearTimeout(swipeTimer.current);
  }, []);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (images.length < 2 || reducedMotion || dragging || hovering || focused || selectedIndex !== null) return;
    const timer = window.setInterval(advance, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [advance, dragging, focused, hovering, reducedMotion, selectedIndex]);

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || pendingDirection.current || (event.pointerType === "mouse" && event.button !== 0)) return;
    dragStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    suppressClick.current = false;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > CLICK_THRESHOLD || Math.abs(dy) > CLICK_THRESHOLD) start.moved = true;
    if (start.moved && Math.abs(dx) >= Math.abs(dy)) setDragOffset(dx);
  };

  const finishPointer = (event: PointerEvent<HTMLButtonElement>, cancelled = false) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (cancelled) {
      suppressClick.current = start.moved;
    } else if (Math.abs(dx) >= DRAG_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      if (dx < 0) advance();
      else retreat();
    } else if (start.moved) {
      suppressClick.current = true;
    }
    dragStart.current = null;
    setDragOffset(0);
    setDragging(false);
  };

  const onClick = (index: number) => {
    if (suppressClick.current || pendingDirection.current) {
      suppressClick.current = false;
      return;
    }
    setSelectedIndex(index);
  };

  const selectedItem = selectedIndex === null ? null : images[selectedIndex];
  const closeViewer = useCallback(() => setSelectedIndex(null), []);
  const previousImage = useCallback(() => {
    setSelectedIndex((current) => current === null ? null : (current - 1 + images.length) % images.length);
    setFrontIndex((current) => (current - 1 + images.length) % images.length);
  }, []);
  const nextImage = useCallback(() => {
    setSelectedIndex((current) => current === null ? null : (current + 1) % images.length);
    setFrontIndex((current) => (current + 1) % images.length);
  }, []);

  if (!images.length) return <div className="paint-night__art" aria-hidden="true" />;

  return <>
    <div className="paint-night__art" role="group" aria-label={text.paintNightSectionTitle} onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovering(true); }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovering(false); }} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      <div className={`paint-night-deck${dragging ? " paint-night-deck--dragging" : ""}`}>
        {Array.from({ length: Math.min(3, images.length) }, (_, position) => {
          const index = (frontIndex + position) % images.length;
          const item = images[index];
          const isFront = position === 0;
          const dragStyle = isFront && dragOffset ? { "--drag-x": `${dragOffset}px`, "--drag-angle": `${dragOffset / 24}deg` } as React.CSSProperties : undefined;
            const directionClass = isFront && swipeDirection ? ` paint-night-deck__card--exit-${swipeDirection}` : "";
            const enteringClass = isFront && enterFromLeft ? " paint-night-deck__card--enter-left" : "";
          return <button
            type="button"
            key={item.id}
              className={`paint-night-deck__card paint-night-deck__card--${position}${directionClass}${enteringClass}`}
            style={dragStyle}
            aria-label={`${text.paintNightSectionTitle}: ${text.viewGallery}`}
              tabIndex={isFront && !swipeDirection ? 0 : -1}
              aria-hidden={!isFront || Boolean(swipeDirection)}
            onPointerDown={isFront ? onPointerDown : undefined}
            onPointerMove={isFront ? onPointerMove : undefined}
            onPointerUp={isFront ? (event) => finishPointer(event) : undefined}
            onPointerCancel={isFront ? (event) => finishPointer(event, true) : undefined}
            onLostPointerCapture={isFront ? (event) => finishPointer(event, true) : undefined}
              onClick={() => onClick(index)}
              onTransitionEnd={isFront && swipeDirection ? (event) => { if (event.propertyName === "transform") finishMove(); } : undefined}
              onAnimationEnd={isFront && enterFromLeft ? () => setEnterFromLeft(false) : undefined}
              onKeyDown={isFront && !swipeDirection ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedIndex(index); } } : undefined}
          >
            <Image src={item.src} alt="" fill unoptimized sizes="(max-width: 760px) 75vw, 38vw" draggable={false} className="pointer-events-none select-none object-cover" />
          </button>;
        })}
      </div>
      <span className="sr-only" aria-live="polite">{text.paintNightSectionTitle} {frontIndex + 1} / {images.length}</span>
    </div>
    {selectedItem && <ImageViewer src={selectedItem.src} alt="" title={selectedItem.title[language] || text.paintNightSectionTitle} description={selectedItem.description?.[language] || undefined} closeLabel={text.close} previousLabel={text.imagePrevious} nextLabel={text.imageNext} hasMultipleImages={images.length > 1} onClose={closeViewer} onPrevious={previousImage} onNext={nextImage} />}
  </>;
}
