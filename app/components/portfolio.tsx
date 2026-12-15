"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { Language } from "./copy";
import AboutSection from "./portfolio/about-section";
import ContactSection from "./portfolio/contact-section";
import GallerySection from "./portfolio/gallery-section";
import HeroSection from "./portfolio/hero-section";
import PaintNightSection from "./portfolio/paint-night-section";
import PortfolioFooter from "./portfolio/portfolio-footer";
import PortfolioNavbar from "./portfolio/navbar";
import PoemsSection from "./portfolio/poems-section";
import StudentArtworkSection from "./portfolio/student-artwork-section";

const galleryPurple = "#55052d";

export default function Portfolio() {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const previousScrollY = useRef(0);
  const hasTrackedScroll = useRef(false);
  const [progress, setProgress] = useState(0);
  const [navVisible, setNavVisible] = useState(true);
  const [language, setLanguage] = useState<Language>("en");
  const [aboutReveal, setAboutReveal] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY;
      const about = aboutRef.current;
      const heroIsActive = about ? about.getBoundingClientRect().top > window.innerHeight : false;
      if (heroIsActive) setNavVisible(true);
      else if (hasTrackedScroll.current && Math.abs(scrollY - previousScrollY.current) > 2) setNavVisible(scrollY < 32 || scrollY < previousScrollY.current);
      previousScrollY.current = scrollY;
      hasTrackedScroll.current = true;

      const viewportHeight = Math.max(1, window.innerHeight);
      if (about) setAboutReveal(Math.max(0, Math.min(1, (viewportHeight - about.getBoundingClientRect().top) / (viewportHeight * .72))));
      const gallery = galleryRef.current;
      if (gallery && portfolioRef.current) {
        const galleryProgress = Math.max(0, Math.min(1, (viewportHeight - gallery.getBoundingClientRect().top) / viewportHeight));
        portfolioRef.current.style.setProperty("--gallery-from", `${(1 - galleryProgress) * 100}%`);
        portfolioRef.current.style.setProperty("--gallery-to", `${galleryProgress * 100}%`);
      }
      const hero = heroRef.current;
      if (!hero) return;
      setProgress(Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - window.innerHeight))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => { document.documentElement.lang = language === "pt" ? "pt-BR" : language; }, [language]);

  const transitionBackground = `color-mix(in srgb, #ffffff var(--gallery-from), ${galleryPurple} var(--gallery-to))`;
  const aboutInk = "color-mix(in srgb, #55052d var(--gallery-from), #ffffff var(--gallery-to))";
  const galleryCopyColor = "color-mix(in srgb, #716175 var(--gallery-from), #ffffff var(--gallery-to))";

  return <div ref={portfolioRef} className="bg-white font-[Montserrat,Helvetica,Arial,sans-serif] text-[#301b30]" style={{ "--gallery-from": "100%", "--gallery-to": "0%" } as CSSProperties}>
    <PortfolioNavbar language={language} setLanguage={setLanguage} visible={navVisible} onLightBackground={progress > .4} />
    <main>
      <HeroSection sectionRef={heroRef} progress={progress} language={language} />
      <AboutSection sectionRef={aboutRef} backgroundColor={transitionBackground} textColor={aboutInk} language={language} revealProgress={aboutReveal} />
      <div style={{ backgroundColor: transitionBackground, "--gallery-ink": aboutInk, "--gallery-copy": galleryCopyColor } as CSSProperties}>
        <GallerySection sectionRef={galleryRef} backgroundColor={transitionBackground} textColor={aboutInk} copyColor={galleryCopyColor} language={language} />
        <StudentArtworkSection language={language} />
        <PaintNightSection language={language} />
      </div>
      <PoemsSection language={language} />
      <ContactSection language={language} />
    </main>
    <PortfolioFooter language={language} />
  </div>;
}
