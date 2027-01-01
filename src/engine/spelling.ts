import type { Word } from './types';

/** Every tile once, in random order. `random` is injected so tests can fix it. */
export function makeTiles(word: Word, random: () => number): string[] {
  const tiles = [...new Set([...word.g, ...word.extraTiles])];
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

/** Positions of the boxes that do not match. Empty means correct. */
export function wrongBoxes(attempt: (string | null)[], target: string[]): number[] {
  return target.flatMap((unit, i) => (attempt[i] === unit ? [] : [i]));
}

const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];

export function praise(word: Word): string {
  return `You got all ${NUMBERS[word.g.length] ?? word.g.length} sounds.`;
}

/** The word inside a token of story text, without punctuation. */
export function bareWord(token: string): string {
  return token.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
}
