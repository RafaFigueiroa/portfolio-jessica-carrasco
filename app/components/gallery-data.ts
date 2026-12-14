import type { Language } from "./copy";

export type GalleryItem = {
  id: string;
  kind: "art" | "illustration" | "student" | "paint-night" | "book" | "about";
  src: string;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  link?: string;
};

const arts: GalleryItem[] = Array.from({ length: 85 }, (_, index) => {
  const number = index + 1;
  const extension = number >= 42 && number <= 44 ? "png" : "jpg";
  const label = String(number).padStart(2, "0");
  return {
    id: `art-${label}`,
    kind: "art",
    src: `/assets/arts/img${label}.${extension}`,
    title: { en: `Artwork ${label}`, pt: `Obra ${label}`, es: `Obra ${label}` },
  };
});

const illustrations: GalleryItem[] = Array.from({ length: 74 }, (_, index) => {
  const number = index + 1;
  const extension = number === 13 || number === 17 || number === 68 ? "png" : "jpg";
  const label = String(number).padStart(2, "0");
  return {
    id: `illustration-${label}`,
    kind: "illustration",
    src: `/assets/ilustrations/img${label}.${extension}`,
    title: { en: `Illustration ${label}`, pt: `Ilustração ${label}`, es: `Ilustración ${label}` },
  };
});

const studentArtworks: GalleryItem[] = Array.from({ length: 4 }, (_, index) => {
  const label = String(index + 1).padStart(2, "0");
  return {
    id: `student-${label}`,
    kind: "student",
    src: `/assets/students-artwork/img${label}.jpg`,
    title: { en: "", pt: "", es: "" },
    description: { en: "", pt: "", es: "" },
  };
});

const paintNightImages: GalleryItem[] = Array.from({ length: 6 }, (_, index) => {
  const label = String(index + 1).padStart(2, "0");
  return {
    id: `paint-night-${label}`,
    kind: "paint-night",
    src: `/assets/paint-nights/img${label}.jpg`,
    title: { en: "", pt: "", es: "" },
    description: { en: "", pt: "", es: "" },
  };
});

export const galleryItems: GalleryItem[] = [...arts, ...illustrations, ...studentArtworks, ...paintNightImages];
