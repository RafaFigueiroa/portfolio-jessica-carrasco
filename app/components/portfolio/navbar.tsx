"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Language, copy } from "../copy";

type NavbarProps = { language: Language; setLanguage: (language: Language) => void; visible: boolean; onLightBackground: boolean };

export default function PortfolioNavbar({ language, setLanguage, visible, onLightBackground }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopWidth, setDesktopWidth] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const languageFrameRef = useRef<number | null>(null);
  const text = copy[language];
  const linkLabels = [text.about, text.gallery, text.studentArtworkNav, text.paintNightNav, text.booksNav, text.poemsNav, text.contact];
  const links = ["about", "gallery", "student-artwork", "paint-night", "books", "poems", "contact"];
  const shouldShow = visible || menuOpen;
  const flowerFilter = onLightBackground
    ? "brightness(0) saturate(100%) invert(10%) sepia(65%) saturate(3342%) hue-rotate(306deg) brightness(75%) contrast(112%)"
    : "brightness(0) invert(1)";

  function closeMenu() { setMenuOpen(false); }

  function changeLanguage(nextLanguage: Language) {
    if (nextLanguage === language) return;
    const header = headerRef.current;
    if (!header || !window.matchMedia("(min-width: 1280px)").matches) {
      setLanguage(nextLanguage);
      return;
    }

    const currentWidth = header.getBoundingClientRect().width;
    header.style.width = `${currentWidth}px`;
    setDesktopWidth(currentWidth);
    if (languageFrameRef.current !== null) window.cancelAnimationFrame(languageFrameRef.current);
    languageFrameRef.current = window.requestAnimationFrame(() => {
      languageFrameRef.current = null;
      setLanguage(nextLanguage);
    });
  }

  function measureDesktopWidth() {
    const header = headerRef.current;
    if (!header) return;
    if (!window.matchMedia("(min-width: 1280px)").matches) {
      setDesktopWidth(null);
      return;
    }

    const currentWidth = header.style.width;
    header.style.width = "max-content";
    const nextWidth = Math.ceil(header.getBoundingClientRect().width);
    header.style.width = currentWidth;
    setDesktopWidth(nextWidth);
  }

  useLayoutEffect(() => {
    measureDesktopWidth();
  }, [language]);

  useLayoutEffect(() => {
    window.addEventListener("resize", measureDesktopWidth);
    return () => {
      window.removeEventListener("resize", measureDesktopWidth);
      if (languageFrameRef.current !== null) window.cancelAnimationFrame(languageFrameRef.current);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed left-1/2 top-4 z-40 flex w-[min(calc(100%-32px),1000px)] -translate-x-1/2 items-center gap-3 rounded-3xl border px-4 py-2 shadow-lg shadow-black/10 transition-[transform,opacity,background-color,width] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:top-6 sm:px-6 xl:top-9 xl:gap-4 xl:rounded-full xl:w-fit xl:max-w-[calc(100vw-32px)] ${shouldShow ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[calc(100%+48px)] opacity-0"}`}
      style={{ width: desktopWidth === null ? undefined : `${desktopWidth}px`, color: onLightBackground ? "#55052d" : "#fff", backgroundColor: onLightBackground ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.24)", borderColor: onLightBackground ? "rgba(85,5,45,.16)" : "rgba(255,255,255,.45)" }}
    >
      <a className="grid h-10 w-10 shrink-0 place-items-center" href="#home" aria-label="Jessica Carrasco — início" onClick={closeMenu}>
        <Image src="/assets/jessica-flower-logo.svg" alt="" width={40} height={40} style={{ filter: flowerFilter }} />
      </a>
      <span aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-current/30 xl:block" />

      <button
        type="button"
        className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full text-xl outline-offset-2 focus-visible:outline focus-visible:outline-2 xl:hidden"
        aria-label={menuOpen ? (language === "en" ? "Close menu" : language === "es" ? "Cerrar menú" : "Fechar menu") : (language === "en" ? "Open menu" : language === "es" ? "Abrir menú" : "Abrir menu")}
        aria-expanded={menuOpen}
        aria-controls="portfolio-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >{menuOpen ? "×" : "☰"}</button>

      <nav id="portfolio-navigation" aria-label={language === "en" ? "Main navigation" : language === "es" ? "Navegación principal" : "Navegação principal"}
        className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-[calc(100%+8px)] flex-col gap-5 rounded-3xl border border-[#55052d20] bg-white p-5 text-[#55052d] shadow-lg xl:static xl:flex xl:flex-none xl:flex-row xl:items-center xl:justify-between xl:gap-4 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:text-inherit xl:shadow-none`}>
        <div className="flex flex-col items-stretch gap-1 text-[11px] font-medium tracking-[.06em] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5 sm:gap-y-2 xl:flex-none xl:flex-nowrap xl:items-center xl:justify-center xl:gap-3">
          {links.map((id, index) => <a key={id} href={`#${id}`} onClick={closeMenu} className="rounded px-2 py-2 text-center outline-offset-2 hover:bg-[#55052d0d] focus-visible:outline focus-visible:outline-2 xl:whitespace-nowrap">{linkLabels[index]}</a>)}
        </div>
        <span aria-hidden="true" className="h-px w-full shrink-0 bg-current/20 xl:h-6 xl:w-px" />
        <div className="flex items-center justify-center gap-4 text-[12px] tracking-[.06em]" role="group" aria-label={language === "en" ? "Choose language" : language === "es" ? "Elegir idioma" : "Escolher idioma"}>
          {([ ["en", "EN"], ["pt", "PT"], ["es", "ES"] ] as const).map(([code, label]) => <button key={code} type="button" aria-pressed={language === code} onClick={() => changeLanguage(code)} className={`rounded px-1 py-2 outline-offset-2 focus-visible:outline focus-visible:outline-2 ${language === code ? "font-bold opacity-100" : "opacity-60 hover:opacity-100"}`}>{label}</button>)}
        </div>
      </nav>
    </header>
  );
}
