import type { Language } from "./copy";

export type Poem = {
  id: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
  image?: string;
};

export const poems: Poem[] = [];
