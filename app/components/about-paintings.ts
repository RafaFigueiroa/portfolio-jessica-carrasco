import type { Language } from "./copy";

export type AboutPainting = { id: string; src: string; alt: Record<Language, string> };

export const defaultAboutPaintings: AboutPainting[] = [
  {
    "id": "about-default-1",
    "src": "/assets/about/img01.jpeg",
    "alt": {
      "en": "Portrait painted by Jessica, with dark hair and an expressive gaze",
      "pt": "Retrato pintado por Jessica, com cabelos escuros e olhar expressivo",
      "es": "Retrato pintado por Jessica, con cabello oscuro y mirada expresiva"
    }
  },
  {
    "id": "about-default-2",
    "src": "/assets/about/img02.jpeg",
    "alt": {
      "en": "Painting of two faces in earthy tones",
      "pt": "Pintura de dois rostos em tons terrosos",
      "es": "Pintura de dos rostros en tonos tierra"
    }
  },
  {
    "id": "about-default-3",
    "src": "/assets/about/img03.jpeg",
    "alt": {
      "en": "Portrait painted by Jessica, with a braid and light background",
      "pt": "Retrato pintado por Jessica, com trança e fundo claro",
      "es": "Retrato pintado por Jessica, con trenza y fondo claro"
    }
  }
];

export const aboutPaintingIds = ["about-default-1","about-default-2","about-default-3"];
