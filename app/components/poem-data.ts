import type { Language } from "./copy";

export type Poem = {
  id: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
};

// No verified poem text is available in the repository yet.
export const poems: Poem[] = [];
