"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type WritingTitleProps = { children: ReactNode; className?: string; active?: boolean; style?: CSSProperties };

export default function WritingTitle({ children, className = "", active, style }: WritingTitleProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (active !== undefined) { setEntered(active); return; }
    const node = triggerRef.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) { setEntered(true); return; }
    if (typeof IntersectionObserver === "undefined") { setEntered(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return <div ref={triggerRef} className="writing-title__trigger"><h2 style={style} className={`writing-title${entered ? " writing-title--visible" : ""}${className ? ` ${className}` : ""}`}>{children}</h2></div>;
}
