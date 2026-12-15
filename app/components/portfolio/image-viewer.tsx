"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { PointerEvent, useEffect, useRef } from "react";

type ImageViewerProps = {
  src: string;
  alt: string;
  title?: string;
  description?: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  hasMultipleImages: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ImageViewer({ src, alt, title, description, closeLabel, previousLabel, nextLabel, hasMultipleImages, onClose, onPrevious, onNext }: ImageViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backdropGesture = useRef<{ pointerId: number; x: number; y: number; isBackdrop: boolean; moved: boolean } | null>(null);
  const callbacks = useRef({ onClose, onPrevious, onNext });
  callbacks.current = { onClose, onPrevious, onNext };
  const cleanTitle = title?.trim() || "";
  const cleanDescription = description?.trim() || "";
  const hasDescription = Boolean(cleanDescription);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.classList.add("image-viewer-open");
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); callbacks.current.onClose(); return; }
      if (hasMultipleImages && event.key === "ArrowLeft") { event.preventDefault(); callbacks.current.onPrevious(); return; }
      if (hasMultipleImages && event.key === "ArrowRight") { event.preventDefault(); callbacks.current.onNext(); return; }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) { event.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.documentElement.classList.remove("image-viewer-open");
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) previousFocus.focus();
      else document.querySelector<HTMLElement>("#gallery button")?.focus();
    };
  }, [hasMultipleImages]);

  function trackPointerDown(event: PointerEvent<HTMLDivElement>) {
    backdropGesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, isBackdrop: event.target === event.currentTarget, moved: false };
  }

  function trackPointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = backdropGesture.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 8) gesture.moved = true;
  }

  function closeOnBackdrop(event: React.MouseEvent<HTMLDivElement>) {
    const gesture = backdropGesture.current;
    const shouldClose = event.target === event.currentTarget && Boolean(gesture?.isBackdrop && !gesture.moved);
    backdropGesture.current = null;
    if (shouldClose) onClose();
  }

  const glassButton = "border border-white/30 bg-white/10 text-white shadow-[0_8px_32px_rgba(10,4,14,.22)] backdrop-blur-xl transition-colors hover:bg-white/20 active:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
  const content = <div ref={dialogRef} onPointerDownCapture={trackPointerDown} onPointerMoveCapture={trackPointerMove} onPointerCancelCapture={() => { backdropGesture.current = null; }} onClick={closeOnBackdrop} className={`image-viewer fixed inset-0 z-[9999] flex h-[100dvh] w-screen flex-col gap-3 overflow-hidden bg-[#180f19ed] p-3 text-white sm:gap-5 sm:p-6 md:gap-10 md:p-[clamp(32px,6vw,88px)] ${hasDescription ? "md:flex-row md:items-stretch" : "md:items-center"}`} role="dialog" aria-modal="true" aria-label={cleanTitle || alt} aria-describedby={hasDescription ? "image-viewer-description" : undefined}>
    <button ref={closeRef} type="button" onClick={onClose} className={`absolute right-3 top-3 z-30 min-h-11 rounded-full px-4 py-2 text-sm sm:right-6 sm:top-5 ${glassButton}`} aria-label={closeLabel}>{closeLabel} ×</button>
    <div className={`relative flex min-h-0 min-w-0 items-center justify-center px-8 pb-2 pt-12 sm:px-12 md:p-2 ${hasDescription ? "flex-1" : "flex-1 md:w-[min(90vw,1520px)] md:flex-[1_1_auto]"}`}>
      <Image src={src} alt={alt} fill unoptimized sizes="(max-width: 768px) 100vw, 72vw" className="object-contain" />
    </div>
    {(cleanTitle || cleanDescription) && <div tabIndex={cleanDescription ? 0 : undefined} onPointerDown={(event) => event.stopPropagation()} onClick={(event) => event.stopPropagation()} className={`image-viewer__caption max-h-[24dvh] shrink-0 overflow-y-auto overflow-x-hidden px-3 pb-[max(12px,env(safe-area-inset-bottom))] text-left text-sm text-white/90 sm:px-8 ${hasDescription ? "md:my-auto md:max-h-[72dvh] md:w-[min(32vw,420px)] md:shrink-0 md:px-4 md:pb-0 md:pr-2" : "text-center md:w-[min(90vw,1520px)] md:px-4 md:pb-0"}`}>
      {cleanTitle && <h2 className="w-full text-center text-lg font-medium leading-snug sm:text-xl">{cleanTitle}</h2>}{cleanDescription && <p id="image-viewer-description" className={`${cleanTitle ? "mt-3" : ""} max-w-prose whitespace-pre-line text-white/80 leading-relaxed ${hasDescription ? "" : "mx-auto"}`}>{cleanDescription}</p>}
    </div>}
    {hasMultipleImages && <>
      <button type="button" onClick={onPrevious} aria-label={previousLabel} title={previousLabel} className={`absolute left-2 top-1/2 z-20 grid min-h-12 min-w-12 -translate-y-1/2 place-items-center rounded-full p-0 sm:left-5 sm:min-h-14 sm:min-w-14 ${glassButton}`} aria-keyshortcuts="ArrowLeft"><svg aria-hidden="true" viewBox="0 0 24 24" className="block h-5 w-5" fill="none"><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      <button type="button" onClick={onNext} aria-label={nextLabel} title={nextLabel} className={`absolute right-2 top-1/2 z-20 grid min-h-12 min-w-12 -translate-y-1/2 place-items-center rounded-full p-0 sm:right-5 sm:min-h-14 sm:min-w-14 ${glassButton}`} aria-keyshortcuts="ArrowRight"><svg aria-hidden="true" viewBox="0 0 24 24" className="block h-5 w-5" fill="none"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
    </>}
  </div>;

  return typeof document === "undefined" ? null : createPortal(content, document.body);
}
