"use client";

import Image from "next/image";
import { CSSProperties } from "react";

const paintings = [
  { src: "/assets/jessica-pintura-retrato-1.jpeg", alt: "Retrato pintado por Jessica, com cabelos escuros e olhar expressivo" },
  { src: "/assets/jessica-pintura-retrato-2.jpeg", alt: "Pintura de dois rostos em tons terrosos" },
  { src: "/assets/jessica-pintura-retrato-3.jpeg", alt: "Retrato pintado por Jessica, com trança e fundo claro" },
];

const story = "Jessica nasceu em Cerro Navia, Santiago, no Chile. Desde pequena, adorava desenhar, mas sua paixão foi sufocada por um sistema escolar rígido. Em 2005, mudou-se para o Canadá e, em uma nova terra, reconectou-se com a arte e encontrou espaço para continuar criando. Hoje é mãe de uma filha adolescente, artista visual, escritora e professora de arte. Publicou três livros infantis e um livro de poesia.";

export default function Timeline({ revealProgress, textColor }: { revealProgress: number; textColor: string }) {
  const storyStyle = {
    clipPath: `inset(0 ${(1 - revealProgress) * 100}% 0 0)`,
  } as CSSProperties;

  return (
    <div className="about-composition">
      <h2 className={`about-title${revealProgress > .02 ? " about-title--visible" : ""}`} style={{ color: textColor }}>Sobre Jessica</h2>
      <div className="about-paintings" aria-label="Pinturas de Jessica Carrasco">
        {paintings.map((painting, index) => (
          <figure className={`about-painting about-painting--${index + 1}`} key={painting.src}>
            <div className="about-painting__image">
              <Image src={painting.src} alt={painting.alt} fill sizes="(max-width: 640px) 50vw, 26vw" />
            </div>
          </figure>
        ))}
      </div>
      <p className="about-story" style={{ ...storyStyle, color: textColor }}>{story}</p>
    </div>
  );
}
