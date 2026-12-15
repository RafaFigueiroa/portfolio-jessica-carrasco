import type { Language } from "./copy";

export type Poem = {
  id: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
  image?: string;
};

export const poems: Poem[] = [
  {
    "id": "poem-0e5fb220-c8d3-41d4-89ab-65ddafdfe2b4",
    "title": {
      "en": "teste",
      "pt": "",
      "es": ""
    },
    "body": {
      "en": "teste",
      "pt": "",
      "es": ""
    }
  }
];
