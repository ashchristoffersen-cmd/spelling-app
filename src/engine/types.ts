export interface Word {
  g: string[];
  extraTiles: string[];
  s: string;
}

export interface Choice {
  word: string;
  hint: string;
  to: string;
}

export interface Page {
  text: string[];
  choices: Choice[];
}

export interface Story {
  id: string;
  title: string;
  topic: string;
  band: string;
  start: string;
  words: Record<string, Word>;
  pages: Record<string, Page>;
}
